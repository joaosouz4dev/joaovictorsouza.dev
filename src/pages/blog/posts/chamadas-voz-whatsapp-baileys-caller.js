const pt = {
  intro:
    'A WhatsApp Cloud API oficial faz e recebe chamadas de voz. Com a Calling API, o seu sistema liga para o cliente pelo mesmo número das mensagens, desde que ele tenha dado permissão, e isso vale para números do Brasil. Por isso, bibliotecas não oficiais baseadas em Baileys, como o baileys-caller, deixaram de ser o caminho padrão para um callback, uma confirmação ou um alerta por voz. Este artigo mostra o que o canal oficial exige, como o baileys-caller funciona por baixo dos panos e em quais casos restritos ele ainda faz sentido.',
  sections: [
    {
      title: 'A Cloud API oficial também origina chamadas de voz',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Além de mensagens, templates, mídias e webhooks, a Cloud API tem a Calling API, com dois tipos de chamada: as iniciadas pelo usuário, que liga para a empresa, e as iniciadas pela empresa, em que o seu backend liga para o usuário. Confirmar uma entrega por voz, retornar um atendimento ou disparar um alerta que toca como ligação cabem no canal oficial. O que ele não permite é ligar para qualquer número sem autorização: no Brasil, o usuário precisa aceitar antes.',
        },
        {
          type: 'paragraph',
          value:
            'Baileys é uma biblioteca Node.js que fala o protocolo do WhatsApp Web via WebSocket. Ela não é a Cloud API oficial: roda em cima de uma sessão pareada (como se fosse o seu WhatsApp Web), sem passar pelos requisitos da Meta, mas com riscos que a API oficial não tem. O baileys-caller (https://github.com/SheIITear/baileys-caller) é um projeto focado em originar chamadas de voz individuais em cima dessa sessão. Pelo README do projeto, ele não faz vídeo, não liga para grupos e não recebe chamadas.',
        },
        {
          type: 'table',
          columns: ['Critério', 'Cloud API oficial', 'Baileys / baileys-caller'],
          rows: [
            ['Oficial', 'Sim, suportada pela Meta', 'Não, biblioteca da comunidade'],
            ['Chamadas de voz', 'Recebe e origina, com permissão do usuário', 'Só origina chamadas de voz individuais'],
            ['Países', 'Inclui o Brasil; números de EUA, Canadá, Egito, Vietnã e Nigéria só recebem', 'Qualquer conta pareada, sem garantia de funcionar'],
            ['Estabilidade', 'Alta, contrato versionado', 'Frágil, quebra quando o protocolo muda'],
            ['Risco de ban', 'Baixo, dentro do ToS', 'Alto, fora do ToS oficial'],
            ['Custo', 'Por mensagem entregue; chamadas têm tarifa própria', 'Infra própria, sem taxa por chamada'],
            ['Suporte', 'Documentação e suporte Meta', 'Comunidade, sem garantia'],
          ],
        },
      ],
    },
    {
      title: 'Como ligar pela Calling API: requisitos, permissão e limites',
      blocks: [
        {
          type: 'paragraph',
          value:
            'As regras abaixo são da documentação da Meta (https://developers.facebook.com/documentation/business-messaging/whatsapp/calling), consultada em 30 de dezembro de 2026. Para originar chamadas pelo canal oficial, o número da empresa precisa cumprir estes pontos:',
        },
        {
          type: 'list',
          items: [
            'Número em uso na Cloud API, e não no aplicativo WhatsApp Business.',
            'Limite de mensagens de pelo menos 2.000 destinatários únicos por dia. Portfólios novos começam em 250. Números públicos de teste dispensam esse mínimo.',
            'Recurso de chamadas ativado no número (vem desligado), app inscrito no webhook calls, a menos que você use SIP, e forma de pagamento válida.',
            'País do número da empresa: chamadas iniciadas pela empresa funcionam onde a Cloud API existe, exceto para números dos Estados Unidos, Canadá, Egito, Vietnã e Nigéria. O Brasil não está entre as exceções, então um número +55 pode ligar.',
            'Permissão do usuário: ele autoriza por 7 dias ou de forma permanente, e pode revogar quando quiser. Você pede por mensagem, livre ou template. Ele também pode autorizar pelo perfil da empresa ou ao ligar para você, se a opção de retorno estiver ativa.',
            'Limites por usuário: 1 pedido de permissão a cada 24 horas e 2 a cada 7 dias, até 100 chamadas atendidas a cada 24 horas. Quatro chamadas seguidas sem resposta revogam a permissão.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Há uma exceção à permissão prévia: números elegíveis da Colômbia e do México entram em um modelo baseado em qualidade, que começa em 1.000 tentativas por dia para usuários que ainda não autorizaram. No Brasil, a permissão continua obrigatória. O fluxo básico tem duas requisições:',
        },
        {
          type: 'code',
          value: `// 1. Pede permissão (mensagem livre, dentro da janela de 24 horas)
// POST /<PHONE_NUMBER_ID>/messages
{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "5511988888888",
  "type": "interactive",
  "interactive": {
    "type": "call_permission_request",
    "action": { "name": "call_permission_request" },
    "body": { "text": "Podemos ligar para confirmar a sua entrega?" }
  }
}

// 2. Depois do aceite, origina a chamada
// POST /<PHONE_NUMBER_ID>/calls
{
  "messaging_product": "whatsapp",
  "to": "5511988888888",
  "action": "connect",
  "session": { "sdp_type": "offer", "sdp": "<SDP RFC 8866>" }
}`,
        },
        {
          type: 'paragraph',
          value:
            'A resposta SDP chega pelo webhook calls, e o áudio trafega por WebRTC. Se você já tem um PABX ou uma central, pode usar SIP no lugar da Graph API. Sem permissão, a API devolve o erro 138006. No custo, chamadas recebidas são gratuitas. As iniciadas pela empresa são cobradas em blocos de seis segundos, conforme o país do destinatário e a faixa de volume do mês, e o pedido de permissão é cobrado como mensagem. Quem fatura em reais tem tabela em BRL desde 1º de julho de 2026.',
        },
      ],
    },
    {
      title: 'Como o Baileys funciona em alto nível',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O Baileys não usa HTTP REST como a Cloud API. Ele abre um WebSocket contra a infraestrutura do WhatsApp Web e mantém uma sessão autenticada, exatamente como o aplicativo WhatsApp Web faz no navegador. O pareamento acontece via QR code ou via pairing code (um código numérico digitado no celular). A partir daí, mensagens e eventos chegam por um fluxo de eventos assíncrono.',
        },
        {
          type: 'diagram',
          value: `Seu backend (Node.js)
        |
   [Baileys socket]  <== WebSocket ==>  WhatsApp Web infra
        |                                       |
   credenciais da sessão                   celular pareado
   (auth state salvo)                       (QR / pairing code)
        |
   eventos: connection.update, messages.upsert, call`,
        },
        {
          type: 'paragraph',
          value:
            'A sessão precisa ser persistida (o chamado auth state) para não exigir um novo pareamento a cada reinício. Os eventos mais relevantes são connection.update (estado da conexão), messages.upsert (mensagens) e os eventos de chamada, que são justamente o que o baileys-caller estende para permitir originar a ligação, e não apenas observá-la.',
        },
      ],
    },
    {
      title: 'Setup ilustrativo: conectar, parear e iniciar uma chamada',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O código abaixo é ilustrativo. Ele mostra o padrão geral de conexão com Baileys, autenticação via pairing code e a ideia de iniciar uma chamada com o baileys-caller. Os nomes exatos de funções podem diferir da versão real do projeto, consulte sempre o repositório (https://github.com/SheIITear/baileys-caller) antes de usar em qualquer ambiente.',
        },
        {
          type: 'code',
          value: `// ILUSTRATIVO: a API real pode diferir. Verifique o repo.
// https://github.com/SheIITear/baileys-caller
const { makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
// Import ilustrativo do helper de chamadas:
const { makeCaller } = require('baileys-caller');

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth');

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  sock.ev.on('creds.update', saveCreds);

  // Pareamento via pairing code (sem QR), informe o numero do bot:
  if (!sock.authState.creds.registered) {
    const code = await sock.requestPairingCode('5511999999999');
    console.log('Digite este codigo no WhatsApp do celular:', code);
  }

  // Camada de chamadas (ilustrativa):
  const caller = makeCaller(sock);

  return { sock, caller };
}`,
        },
        {
          type: 'paragraph',
          value:
            'Com a sessão ativa, você inicia a chamada e trata os eventos de ciclo de vida. De novo, os nomes são ilustrativos: o importante é o padrão de tratar ringing, accepted, rejected e timeout.',
        },
        {
          type: 'code',
          value: `// ILUSTRATIVO: nomes de metodos/eventos podem variar.
async function ligar(caller, destino) {
  // destino no formato JID do WhatsApp, ex: '5511988888888@s.whatsapp.net'
  const call = await caller.offerCall(destino, { video: false });

  call.on('ringing', () => console.log('Tocando no destino...'));
  call.on('accepted', () => console.log('Chamada aceita.'));
  call.on('rejected', () => console.log('Chamada rejeitada.'));
  call.on('timeout', () => console.log('Sem resposta (timeout).'));

  // Encerrar apos um limite, evitando chamada pendurada:
  setTimeout(() => call.hangup().catch(() => {}), 45000);
}`,
        },
      ],
    },
    {
      title: 'Riscos e mitigação',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Usar uma biblioteca não oficial não é gratuito em termos de risco. O ponto mais importante: o WhatsApp pode banir o número usado, sem aviso e sem recurso prático. Trate isso como uma certeza eventual, não como uma possibilidade remota, e desenhe o sistema para sobreviver a ela.',
        },
        {
          type: 'list',
          items: [
            'ToS do WhatsApp: originar chamadas via Baileys está fora dos termos de uso oficiais. Avalie o risco jurídico e de marca antes de seguir.',
            'Risco de ban do número: use um número dedicado e descartável, nunca o número principal do negócio ou um número pessoal.',
            'Instabilidade do protocolo: quando o WhatsApp muda o protocolo do Web, a biblioteca pode parar de funcionar até ser atualizada. Tenha um plano para indisponibilidade.',
            'Rate limit próprio: limite a frequência de chamadas (por minuto e por destino) para não parecer comportamento automatizado abusivo, que acelera o ban.',
            'Consentimento do destinatário: só ligue para quem aceitou receber chamadas. A biblioteca não tem o controle de permissão da Calling API, então pedir e registrar o aceite fica por sua conta. Chamadas não solicitadas geram denúncias, que também aceleram o ban.',
            'Sessão isolada: rode a sessão Baileys isolada, com auth state protegido, para conter o impacto se a credencial vazar.',
          ],
        },
      ],
    },
    {
      title: 'Quando usar e quando NÃO usar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A regra prática é simples: comece pela Calling API. Ela atende a maioria dos casos que antes levavam ao baileys-caller, sem colocar o número em risco. A biblioteca não oficial fica para situações em que o canal oficial não está disponível e perder o número não causa prejuízo.',
        },
        {
          type: 'list',
          items: [
            'Use a Calling API se: o número da empresa é do Brasil ou de outro país atendido, está na Cloud API e o cliente pode autorizar a chamada. Vale para callback, confirmação, alerta e agente de voz.',
            'Considere o baileys-caller se: for estudo, laboratório ou piloto interno de baixo volume, com número dedicado, pessoas que concordaram em receber a chamada e tolerância explícita a quedas e ban.',
            'Considere com cautela se: o número da empresa é de um país sem chamadas iniciadas pela empresa, como os Estados Unidos. Antes, compare com telefonia ou com um botão para o próprio cliente ligar, que funciona nesses países.',
            'NÃO use baileys-caller se: o fluxo for crítico para receita ou compliance e não puder tolerar indisponibilidade ou perda do número.',
            'NÃO use baileys-caller se: a intenção for escapar do pedido de permissão ou dos limites da Meta. Ligar sem consentimento é justamente o que gera denúncia e ban.',
          ],
        },
      ],
    },
    {
      title: 'Arquitetura responsável',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Se a decisão for seguir com o baileys-caller, contenha o risco com arquitetura. O objetivo é isolar a parte frágil e não oficial do resto do sistema, com fallback claro e observabilidade.',
        },
        {
          type: 'ordered',
          items: [
            'Isole a sessão Baileys em um worker dedicado, separado da sua API principal, com o auth state em armazenamento protegido.',
            'Coloque as chamadas atrás de uma fila, para controlar concorrência, aplicar rate limit e nunca disparar tudo de uma vez.',
            'Defina um fallback explícito: se a sessão Baileys cair ou o número for banido, caia para a Calling API em outro número, para uma mensagem pela Cloud API ou para SMS / telefonia.',
            'Registre logging estruturado de cada chamada (destino mascarado, status, duração, motivo de falha) para auditar e detectar degradação cedo.',
            'Monitore a saúde da sessão (connection.update) e alerte quando o pareamento cair, para reagir antes que a fila acumule.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'A WhatsApp Cloud API oficial faz chamadas de voz?',
      answer:
        'Sim. A Calling API recebe chamadas de usuários e também origina chamadas da empresa para o usuário. Para originar, o número precisa estar na Cloud API, ter limite de pelo menos 2.000 destinatários por dia e contar com a permissão de quem vai receber a ligação.',
    },
    {
      question: 'Funciona com número do Brasil?',
      answer:
        'Sim. O Brasil não está na lista de países sem chamadas iniciadas pela empresa, que hoje reúne Estados Unidos, Canadá, Egito, Vietnã e Nigéria. A restrição considera o país do número da empresa, não o do cliente.',
    },
    {
      question: 'Quanto custa ligar pela Calling API?',
      answer:
        'Chamadas iniciadas pelo usuário são gratuitas. As iniciadas pela empresa são cobradas por duração, em blocos de seis segundos, com valor definido pelo país do destinatário e pelo volume do mês. Consulte a tabela vigente da Meta antes de estimar.',
    },
    {
      question: 'baileys-caller é oficial?',
      answer:
        'Não. É um projeto da comunidade baseado em Baileys, que fala o protocolo do WhatsApp Web via WebSocket. Não tem relação, suporte nem garantia da Meta, e opera fora dos termos de uso oficiais do WhatsApp.',
    },
    {
      question: 'Posso usar em produção?',
      answer:
        'Tecnicamente sim, mas com ressalvas sérias. Para produção, prefira a Calling API da Cloud API ou telefonia. Se mesmo assim usar, faça com número dedicado, fila, rate limit, consentimento do destinatário e fallback para um canal oficial.',
    },
    {
      question: 'Qual o risco de ban?',
      answer:
        'Alto e imprevisível. Originar chamadas via Baileys está fora do ToS, então o WhatsApp pode banir o número a qualquer momento, sem aviso. Trate o ban como algo que vai acontecer e use sempre um número descartável, nunca o principal do negócio.',
    },
  ],
  conclusion: {
    title: 'Comece pelo canal oficial',
    description:
      'A Cloud API já origina chamadas de voz, inclusive de números do Brasil, com permissão do usuário e tarifa por duração. O baileys-caller fica para estudo e pilotos em que perder o número é aceitável. Se seguir com ele, isole a sessão, tenha fallback e trate a solução como não oficial.',
    cta: 'Quer avaliar se chamadas de voz no WhatsApp fazem sentido no seu caso? Vamos conversar.',
  },
  related: [
    { label: 'Guia do WhatsApp Cloud API', to: '/blog/guia-whatsapp-cloud-api' },
    { label: 'Segurança em integrações Meta e WhatsApp', to: '/blog/seguranca-integracoes-meta-whatsapp' },
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
  ],
  repo: {
    name: 'baileys-caller-demo',
    description: 'Exemplo ilustrativo de chamadas de voz no WhatsApp com Baileys, fila e fallback.',
    url: 'https://github.com/joaosouz4dev/baileys-caller-demo',
  },
};

const en = {
  intro:
    'The official WhatsApp Cloud API places and receives voice calls. With the Calling API, your system calls customers from the same number you use for messages, as long as they have granted permission, and that includes Brazilian numbers. So unofficial libraries based on Baileys, such as baileys-caller, are no longer the default path for a callback, a confirmation or a voice alert. This article shows what the official channel requires, how baileys-caller works under the hood and the narrow cases where it still makes sense.',
  sections: [
    {
      title: 'The official Cloud API can place voice calls too',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Besides messages, templates, media and webhooks, the Cloud API includes the Calling API, with two kinds of call: user-initiated, where the customer calls the business, and business-initiated, where your backend calls the customer. Confirming a delivery by voice, returning a support request or firing an alert that rings like a phone call all fit the official channel. What it does not allow is calling any number without authorization: in Brazil, the user has to accept first.',
        },
        {
          type: 'paragraph',
          value:
            'Baileys is a Node.js library that speaks the WhatsApp Web protocol over a WebSocket. It is not the official Cloud API: it runs on top of a paired session (as if it were your WhatsApp Web), without going through Meta requirements, but with risks the official API does not have. baileys-caller (https://github.com/SheIITear/baileys-caller) is a project focused on placing one-to-one voice calls on top of that session. According to the project README, it does not support video, group calls or incoming calls.',
        },
        {
          type: 'table',
          columns: ['Criterion', 'Official Cloud API', 'Baileys / baileys-caller'],
          rows: [
            ['Official', 'Yes, supported by Meta', 'No, community library'],
            ['Voice calls', 'Receives and places calls, with user permission', 'Only places one-to-one voice calls'],
            ['Countries', 'Includes Brazil; numbers from the US, Canada, Egypt, Vietnam and Nigeria can only receive', 'Any paired account, with no guarantee it works'],
            ['Stability', 'High, versioned contract', 'Fragile, breaks when protocol changes'],
            ['Ban risk', 'Low, within the ToS', 'High, outside the official ToS'],
            ['Cost', 'Per delivered message; calls are priced separately', 'Own infra, no per-call fee'],
            ['Support', 'Meta docs and support', 'Community, no guarantee'],
          ],
        },
      ],
    },
    {
      title: 'Calling through the Calling API: requirements, permission and limits',
      blocks: [
        {
          type: 'paragraph',
          value:
            "The rules below come from Meta's documentation (https://developers.facebook.com/documentation/business-messaging/whatsapp/calling), checked on December 30, 2026. To originate calls through the official channel, the business number has to meet these points:",
        },
        {
          type: 'list',
          items: [
            'The number is in use on the Cloud API, not on the WhatsApp Business app.',
            'A messaging limit of at least 2,000 unique recipients per day. New portfolios start at 250. Public test numbers are exempt from this minimum.',
            'Calling enabled on the number (it is off by default), an app subscribed to the calls webhook, unless you use SIP, and a valid payment method.',
            'Country of the business number: business-initiated calls work wherever the Cloud API is available, except for numbers from the United States, Canada, Egypt, Vietnam and Nigeria. Brazil is not among the exceptions, so a +55 number can place calls.',
            'User permission: the user allows calls for 7 days or permanently, and can revoke that at any time. You ask with a message, free-form or template. The user can also allow calls from the business profile, or by calling you if the callback setting is on.',
            'Limits per user: 1 permission request every 24 hours and 2 every 7 days, and up to 100 connected calls every 24 hours. Four unanswered calls in a row revoke the permission.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'There is one exception to prior permission: eligible numbers from Colombia and Mexico join a quality-based model, which starts at 1,000 call attempts per day to users who have not granted permission yet. In Brazil, permission is still required. The basic flow takes two requests:',
        },
        {
          type: 'code',
          value: `// 1. Ask for permission (free-form message, inside the 24-hour window)
// POST /<PHONE_NUMBER_ID>/messages
{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "5511988888888",
  "type": "interactive",
  "interactive": {
    "type": "call_permission_request",
    "action": { "name": "call_permission_request" },
    "body": { "text": "Can we call you to confirm your delivery?" }
  }
}

// 2. Once accepted, place the call
// POST /<PHONE_NUMBER_ID>/calls
{
  "messaging_product": "whatsapp",
  "to": "5511988888888",
  "action": "connect",
  "session": { "sdp_type": "offer", "sdp": "<SDP RFC 8866>" }
}`,
        },
        {
          type: 'paragraph',
          value:
            'The SDP answer arrives through the calls webhook, and audio flows over WebRTC. If you already run a PBX or a contact center, you can use SIP instead of the Graph API. Without permission, the API returns error 138006. On cost, incoming calls are free. Business-initiated calls are billed in six-second increments, based on the recipient country and the monthly volume tier, and the permission request is billed as a message. Accounts billed in Brazilian reais have had a BRL rate card since July 1, 2026.',
        },
      ],
    },
    {
      title: 'How Baileys works at a high level',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Baileys does not use HTTP REST like the Cloud API. It opens a WebSocket against the WhatsApp Web infrastructure and keeps an authenticated session, exactly like the WhatsApp Web app does in the browser. Pairing happens via QR code or via a pairing code (a numeric code typed into the phone). From there, messages and events arrive through an asynchronous event stream.',
        },
        {
          type: 'diagram',
          value: `Your backend (Node.js)
        |
   [Baileys socket]  <== WebSocket ==>  WhatsApp Web infra
        |                                       |
   session credentials                     paired phone
   (saved auth state)                      (QR / pairing code)
        |
   events: connection.update, messages.upsert, call`,
        },
        {
          type: 'paragraph',
          value:
            'The session must be persisted (the so-called auth state) so it does not require a new pairing on every restart. The most relevant events are connection.update (connection state), messages.upsert (messages) and the call events, which are exactly what baileys-caller extends to allow originating the call, not just observing it.',
        },
      ],
    },
    {
      title: 'Illustrative setup: connect, pair and start a call',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The code below is illustrative. It shows the general pattern of connecting with Baileys, authenticating via pairing code and the idea of starting a call with baileys-caller. The exact function names may differ from the real version of the project, always check the repository (https://github.com/SheIITear/baileys-caller) before using it in any environment.',
        },
        {
          type: 'code',
          value: `// ILLUSTRATIVE: the real API may differ. Check the repo.
// https://github.com/SheIITear/baileys-caller
const { makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
// Illustrative import of the calling helper:
const { makeCaller } = require('baileys-caller');

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth');

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  sock.ev.on('creds.update', saveCreds);

  // Pairing via pairing code (no QR), pass the bot number:
  if (!sock.authState.creds.registered) {
    const code = await sock.requestPairingCode('5511999999999');
    console.log('Type this code in the phone WhatsApp:', code);
  }

  // Calling layer (illustrative):
  const caller = makeCaller(sock);

  return { sock, caller };
}`,
        },
        {
          type: 'paragraph',
          value:
            'With the session active, you start the call and handle the lifecycle events. Again, the names are illustrative: what matters is the pattern of handling ringing, accepted, rejected and timeout.',
        },
        {
          type: 'code',
          value: `// ILLUSTRATIVE: method/event names may vary.
async function call(caller, target) {
  // target in WhatsApp JID format, e.g. '5511988888888@s.whatsapp.net'
  const c = await caller.offerCall(target, { video: false });

  c.on('ringing', () => console.log('Ringing on the target...'));
  c.on('accepted', () => console.log('Call accepted.'));
  c.on('rejected', () => console.log('Call rejected.'));
  c.on('timeout', () => console.log('No answer (timeout).'));

  // Hang up after a limit to avoid a stuck call:
  setTimeout(() => c.hangup().catch(() => {}), 45000);
}`,
        },
      ],
    },
    {
      title: 'Risks and mitigation',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Using an unofficial library is not free in terms of risk. The most important point: WhatsApp can ban the number you use, without warning and without any practical appeal. Treat this as an eventual certainty, not a remote possibility, and design the system to survive it.',
        },
        {
          type: 'list',
          items: [
            'WhatsApp ToS: originating calls via Baileys is outside the official terms of use. Assess the legal and brand risk before proceeding.',
            'Number ban risk: use a dedicated, disposable number, never the main business number or a personal one.',
            'Protocol instability: when WhatsApp changes the Web protocol, the library may stop working until it is updated. Have a plan for downtime.',
            'Your own rate limit: limit call frequency (per minute and per target) so it does not look like abusive automated behavior, which accelerates the ban.',
            'Recipient consent: only call those who agreed to receive calls. The library has nothing like the Calling API permission control, so asking for and recording consent is up to you. Unsolicited calls generate reports, which also accelerate the ban.',
            'Isolated session: run the Baileys session isolated, with protected auth state, to contain the impact if the credential leaks.',
          ],
        },
      ],
    },
    {
      title: 'When to use and when NOT to use',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The practical rule is simple: start with the Calling API. It covers most of the cases that used to lead to baileys-caller, without putting the number at risk. The unofficial library is for situations where the official channel is not available and losing the number does no harm.',
        },
        {
          type: 'list',
          items: [
            'Use the Calling API if: the business number is from Brazil or another supported country, is on the Cloud API and the customer can authorize the call. This covers callbacks, confirmations, alerts and voice agents.',
            'Consider baileys-caller if: it is a study, a lab or a low-volume internal pilot, with a dedicated number, people who agreed to be called and explicit tolerance for outages and bans.',
            'Consider it with caution if: the business number is from a country without business-initiated calls, such as the United States. First compare it with telephony or with a button that lets the customer call you, which works in those countries.',
            'Do NOT use baileys-caller if: the flow is critical for revenue or compliance and cannot tolerate downtime or loss of the number.',
            'Do NOT use baileys-caller if: the goal is to get around the permission request or the Meta limits. Calling without consent is exactly what leads to reports and bans.',
          ],
        },
      ],
    },
    {
      title: 'Responsible architecture',
      blocks: [
        {
          type: 'paragraph',
          value:
            'If you decide to go with baileys-caller, contain the risk with architecture. The goal is to isolate the fragile, unofficial part from the rest of the system, with a clear fallback and observability.',
        },
        {
          type: 'ordered',
          items: [
            'Isolate the Baileys session in a dedicated worker, separate from your main API, with the auth state in protected storage.',
            'Put calls behind a queue to control concurrency, apply rate limiting and never fire everything at once.',
            'Define an explicit fallback: if the Baileys session drops or the number is banned, fall back to the Calling API on another number, to a Cloud API message or to SMS / telephony.',
            'Record structured logging for each call (masked target, status, duration, failure reason) to audit and detect degradation early.',
            'Monitor session health (connection.update) and alert when pairing drops, so you can react before the queue piles up.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does the official WhatsApp Cloud API support voice calls?',
      answer:
        'Yes. The Calling API receives calls from users and also places calls from the business to the user. To place calls, the number must be on the Cloud API, have a messaging limit of at least 2,000 recipients per day and have permission from the person being called.',
    },
    {
      question: 'Does it work with a Brazilian number?',
      answer:
        'Yes. Brazil is not on the list of countries without business-initiated calls, which currently includes the United States, Canada, Egypt, Vietnam and Nigeria. The restriction looks at the country of the business number, not the customer number.',
    },
    {
      question: 'How much does it cost to call through the Calling API?',
      answer:
        'User-initiated calls are free. Business-initiated calls are billed by duration, in six-second increments, at a rate set by the recipient country and the monthly volume. Check the current Meta rate card before estimating.',
    },
    {
      question: 'Is baileys-caller official?',
      answer:
        'No. It is a community project based on Baileys, which speaks the WhatsApp Web protocol over a WebSocket. It has no relationship, support or guarantee from Meta, and it operates outside the official WhatsApp terms of use.',
    },
    {
      question: 'Can I use it in production?',
      answer:
        'Technically yes, but with serious caveats. For production, prefer the Cloud API Calling API or telephony. If you still use it, do so with a dedicated number, a queue, rate limiting, recipient consent and a fallback to an official channel.',
    },
    {
      question: 'What is the ban risk?',
      answer:
        'High and unpredictable. Originating calls via Baileys is outside the ToS, so WhatsApp can ban the number at any time, without warning. Treat the ban as something that will happen and always use a disposable number, never the main business one.',
    },
  ],
  conclusion: {
    title: 'Start with the official channel',
    description:
      'The Cloud API already places voice calls, including from Brazilian numbers, with user permission and duration-based pricing. baileys-caller is left for study and for pilots where losing the number is acceptable. If you go with it, isolate the session, have a fallback and treat it as an unofficial solution.',
    cta: 'Want to assess whether WhatsApp voice calls make sense in your case? Let us talk.',
  },
  related: [
    { label: 'WhatsApp Cloud API guide', to: '/blog/guia-whatsapp-cloud-api' },
    { label: 'Security in Meta and WhatsApp integrations', to: '/blog/seguranca-integracoes-meta-whatsapp' },
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
  ],
  repo: {
    name: 'baileys-caller-demo',
    description: 'Illustrative example of WhatsApp voice calls with Baileys, a queue and fallback.',
    url: 'https://github.com/joaosouz4dev/baileys-caller-demo',
  },
};

const es = {
  intro:
    'La WhatsApp Cloud API oficial hace y recibe llamadas de voz. Con la Calling API, tu sistema llama al cliente desde el mismo número de los mensajes, siempre que haya dado permiso, y eso incluye números de Brasil, México y Colombia. Por eso, las bibliotecas no oficiales basadas en Baileys, como baileys-caller, dejaron de ser el camino por defecto para un callback, una confirmación o una alerta por voz. Este artículo muestra qué exige el canal oficial, cómo funciona baileys-caller por debajo y en qué casos puntuales todavía tiene sentido.',
  sections: [
    {
      title: 'La Cloud API oficial también origina llamadas de voz',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Además de mensajes, plantillas, medios y webhooks, la Cloud API incluye la Calling API, con dos tipos de llamada: las iniciadas por el usuario, que llama a la empresa, y las iniciadas por la empresa, en las que tu backend llama al usuario. Confirmar una entrega por voz, devolver una consulta de atención o disparar una alerta que suena como una llamada caben en el canal oficial. Lo que no permite es llamar a cualquier número sin autorización: salvo en el modelo por calidad de Colombia y México, el usuario tiene que aceptar antes.',
        },
        {
          type: 'paragraph',
          value:
            'Baileys es una biblioteca Node.js que habla el protocolo de WhatsApp Web por WebSocket. No es la Cloud API oficial: corre sobre una sesión emparejada (como si fuera tu WhatsApp Web), sin pasar por los requisitos de Meta, pero con riesgos que la API oficial no tiene. baileys-caller (https://github.com/SheIITear/baileys-caller) es un proyecto enfocado en originar llamadas de voz individuales sobre esa sesión. Según el README del proyecto, no hace vídeo, no llama a grupos y no recibe llamadas.',
        },
        {
          type: 'table',
          columns: ['Criterio', 'Cloud API oficial', 'Baileys / baileys-caller'],
          rows: [
            ['Oficial', 'Sí, soportada por Meta', 'No, biblioteca de la comunidad'],
            ['Llamadas de voz', 'Recibe y origina, con permiso del usuario', 'Solo origina llamadas de voz individuales'],
            ['Países', 'Incluye Brasil; los números de EE. UU., Canadá, Egipto, Vietnam y Nigeria solo reciben', 'Cualquier cuenta emparejada, sin garantía de que funcione'],
            ['Estabilidad', 'Alta, contrato versionado', 'Frágil, se rompe al cambiar el protocolo'],
            ['Riesgo de ban', 'Bajo, dentro del ToS', 'Alto, fuera del ToS oficial'],
            ['Costo', 'Por mensaje entregado; las llamadas tienen tarifa propia', 'Infra propia, sin tarifa por llamada'],
            ['Soporte', 'Documentación y soporte de Meta', 'Comunidad, sin garantía'],
          ],
        },
      ],
    },
    {
      title: 'Cómo llamar con la Calling API: requisitos, permiso y límites',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Las reglas de abajo son de la documentación de Meta (https://developers.facebook.com/documentation/business-messaging/whatsapp/calling), consultada el 30 de diciembre de 2026. Para originar llamadas por el canal oficial, el número de la empresa debe cumplir estos puntos:',
        },
        {
          type: 'list',
          items: [
            'Número en uso en la Cloud API, y no en la aplicación WhatsApp Business.',
            'Límite de mensajes de al menos 2.000 destinatarios únicos por día. Los portafolios nuevos empiezan en 250. Los números públicos de prueba no necesitan ese mínimo.',
            'Llamadas activadas en el número (vienen desactivadas), app suscrita al webhook calls, salvo que uses SIP, y un método de pago válido.',
            'País del número de la empresa: las llamadas iniciadas por la empresa funcionan donde existe la Cloud API, excepto para números de Estados Unidos, Canadá, Egipto, Vietnam y Nigeria. Brasil no está entre las excepciones, así que un número +55 puede llamar.',
            'Permiso del usuario: autoriza por 7 días o de forma permanente, y puede revocarlo cuando quiera. Lo pides por mensaje, libre o con plantilla. También puede autorizar desde el perfil de la empresa o al llamarte, si la opción de devolución de llamada está activa.',
            'Límites por usuario: 1 solicitud de permiso cada 24 horas y 2 cada 7 días, y hasta 100 llamadas atendidas cada 24 horas. Cuatro llamadas seguidas sin respuesta revocan el permiso.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Hay una excepción al permiso previo: los números elegibles de Colombia y México entran en un modelo basado en calidad, que empieza en 1.000 intentos por día a usuarios que aún no autorizaron. En Brasil, el permiso sigue siendo obligatorio. El flujo básico tiene dos solicitudes:',
        },
        {
          type: 'code',
          value: `// 1. Pide permiso (mensaje libre, dentro de la ventana de 24 horas)
// POST /<PHONE_NUMBER_ID>/messages
{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "5511988888888",
  "type": "interactive",
  "interactive": {
    "type": "call_permission_request",
    "action": { "name": "call_permission_request" },
    "body": { "text": "¿Podemos llamarte para confirmar tu entrega?" }
  }
}

// 2. Después de la aceptación, origina la llamada
// POST /<PHONE_NUMBER_ID>/calls
{
  "messaging_product": "whatsapp",
  "to": "5511988888888",
  "action": "connect",
  "session": { "sdp_type": "offer", "sdp": "<SDP RFC 8866>" }
}`,
        },
        {
          type: 'paragraph',
          value:
            'La respuesta SDP llega por el webhook calls, y el audio viaja por WebRTC. Si ya tienes una central telefónica, puedes usar SIP en lugar de la Graph API. Sin permiso, la API devuelve el error 138006. En cuanto al costo, las llamadas recibidas son gratuitas. Las iniciadas por la empresa se cobran en bloques de seis segundos, según el país del destinatario y el tramo de volumen del mes, y la solicitud de permiso se cobra como mensaje. Hay tarifas en pesos mexicanos, colombianos, argentinos y chilenos, y en soles.',
        },
      ],
    },
    {
      title: 'Cómo funciona Baileys a alto nivel',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Baileys no usa HTTP REST como la Cloud API. Abre un WebSocket contra la infraestructura de WhatsApp Web y mantiene una sesión autenticada, exactamente como hace la app de WhatsApp Web en el navegador. El emparejamiento ocurre por código QR o por un pairing code (un código numérico que se escribe en el celular). A partir de ahí, los mensajes y eventos llegan por un flujo de eventos asíncrono.',
        },
        {
          type: 'diagram',
          value: `Tu backend (Node.js)
        |
   [Baileys socket]  <== WebSocket ==>  WhatsApp Web infra
        |                                       |
   credenciales de la sesión               celular emparejado
   (auth state guardado)                   (QR / pairing code)
        |
   eventos: connection.update, messages.upsert, call`,
        },
        {
          type: 'paragraph',
          value:
            'La sesión debe persistirse (el llamado auth state) para no exigir un nuevo emparejamiento en cada reinicio. Los eventos más relevantes son connection.update (estado de la conexión), messages.upsert (mensajes) y los eventos de llamada, que son justamente lo que baileys-caller extiende para permitir originar la llamada, y no solo observarla.',
        },
      ],
    },
    {
      title: 'Setup ilustrativo: conectar, emparejar e iniciar una llamada',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El código de abajo es ilustrativo. Muestra el patrón general de conexión con Baileys, autenticación por pairing code y la idea de iniciar una llamada con baileys-caller. Los nombres exactos de las funciones pueden diferir de la versión real del proyecto, consulta siempre el repositorio (https://github.com/SheIITear/baileys-caller) antes de usarlo en cualquier entorno.',
        },
        {
          type: 'code',
          value: `// ILUSTRATIVO: la API real puede diferir. Revisa el repo.
// https://github.com/SheIITear/baileys-caller
const { makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
// Import ilustrativo del helper de llamadas:
const { makeCaller } = require('baileys-caller');

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth');

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  sock.ev.on('creds.update', saveCreds);

  // Emparejamiento por pairing code (sin QR), pasa el numero del bot:
  if (!sock.authState.creds.registered) {
    const code = await sock.requestPairingCode('5511999999999');
    console.log('Escribe este codigo en el WhatsApp del celular:', code);
  }

  // Capa de llamadas (ilustrativa):
  const caller = makeCaller(sock);

  return { sock, caller };
}`,
        },
        {
          type: 'paragraph',
          value:
            'Con la sesión activa, inicias la llamada y manejas los eventos del ciclo de vida. De nuevo, los nombres son ilustrativos: lo importante es el patrón de manejar ringing, accepted, rejected y timeout.',
        },
        {
          type: 'code',
          value: `// ILUSTRATIVO: los nombres de metodos/eventos pueden variar.
async function llamar(caller, destino) {
  // destino en formato JID de WhatsApp, ej: '5511988888888@s.whatsapp.net'
  const c = await caller.offerCall(destino, { video: false });

  c.on('ringing', () => console.log('Sonando en el destino...'));
  c.on('accepted', () => console.log('Llamada aceptada.'));
  c.on('rejected', () => console.log('Llamada rechazada.'));
  c.on('timeout', () => console.log('Sin respuesta (timeout).'));

  // Colgar tras un limite para evitar una llamada colgada:
  setTimeout(() => c.hangup().catch(() => {}), 45000);
}`,
        },
      ],
    },
    {
      title: 'Riesgos y mitigación',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Usar una biblioteca no oficial no es gratis en términos de riesgo. El punto más importante: WhatsApp puede banear el número que uses, sin aviso y sin recurso práctico. Trata esto como una certeza eventual, no como una posibilidad remota, y diseña el sistema para sobrevivir a ello.',
        },
        {
          type: 'list',
          items: [
            'ToS de WhatsApp: originar llamadas vía Baileys está fuera de los términos de uso oficiales. Evalúa el riesgo jurídico y de marca antes de seguir.',
            'Riesgo de ban del número: usa un número dedicado y descartable, nunca el número principal del negocio ni uno personal.',
            'Inestabilidad del protocolo: cuando WhatsApp cambia el protocolo de Web, la biblioteca puede dejar de funcionar hasta actualizarse. Ten un plan para la indisponibilidad.',
            'Rate limit propio: limita la frecuencia de llamadas (por minuto y por destino) para no parecer comportamiento automatizado abusivo, que acelera el ban.',
            'Consentimiento del destinatario: solo llama a quien aceptó recibir llamadas. La biblioteca no tiene el control de permisos de la Calling API, así que pedir y registrar la aceptación queda de tu lado. Las llamadas no solicitadas generan denuncias, que también aceleran el ban.',
            'Sesión aislada: corre la sesión Baileys aislada, con el auth state protegido, para contener el impacto si la credencial se filtra.',
          ],
        },
      ],
    },
    {
      title: 'Cuándo usar y cuándo NO usar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La regla práctica es simple: empieza por la Calling API. Cubre la mayoría de los casos que antes llevaban a baileys-caller, sin poner el número en riesgo. La biblioteca no oficial queda para situaciones en las que el canal oficial no está disponible y perder el número no causa perjuicio.',
        },
        {
          type: 'list',
          items: [
            'Usa la Calling API si: el número de la empresa es de un país admitido, está en la Cloud API y el cliente puede autorizar la llamada. Sirve para callback, confirmación, alerta y agente de voz.',
            'Considera baileys-caller si: es estudio, laboratorio o un piloto interno de bajo volumen, con número dedicado, personas que aceptaron recibir la llamada y tolerancia explícita a caídas y bans.',
            'Considéralo con cautela si: el número de la empresa es de un país sin llamadas iniciadas por la empresa, como Estados Unidos. Antes, compáralo con telefonía o con un botón para que el propio cliente llame, que funciona en esos países.',
            'NO uses baileys-caller si: el flujo es crítico para ingresos o compliance y no puede tolerar indisponibilidad ni la pérdida del número.',
            'NO uses baileys-caller si: la intención es esquivar la solicitud de permiso o los límites de Meta. Llamar sin consentimiento es justamente lo que genera denuncias y bans.',
          ],
        },
      ],
    },
    {
      title: 'Arquitectura responsable',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Si la decisión es seguir con baileys-caller, contén el riesgo con arquitectura. El objetivo es aislar la parte frágil y no oficial del resto del sistema, con fallback claro y observabilidad.',
        },
        {
          type: 'ordered',
          items: [
            'Aísla la sesión Baileys en un worker dedicado, separado de tu API principal, con el auth state en almacenamiento protegido.',
            'Coloca las llamadas detrás de una cola, para controlar concurrencia, aplicar rate limit y nunca disparar todo de una vez.',
            'Define un fallback explícito: si la sesión Baileys cae o el número es baneado, pasa a la Calling API en otro número, a un mensaje por la Cloud API o a SMS / telefonía.',
            'Registra logging estructurado de cada llamada (destino enmascarado, estado, duración, motivo de falla) para auditar y detectar degradación temprano.',
            'Monitorea la salud de la sesión (connection.update) y alerta cuando el emparejamiento caiga, para reaccionar antes de que la cola se acumule.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿La WhatsApp Cloud API oficial hace llamadas de voz?',
      answer:
        'Sí. La Calling API recibe llamadas de usuarios y también origina llamadas de la empresa al usuario. Para originar, el número debe estar en la Cloud API, tener un límite de al menos 2.000 destinatarios por día y contar con el permiso de quien recibe la llamada, salvo en el modelo por calidad de Colombia y México.',
    },
    {
      question: '¿En qué países funciona?',
      answer:
        'Las llamadas iniciadas por la empresa funcionan donde existe la Cloud API, incluidos Brasil, México y Colombia, excepto para números de Estados Unidos, Canadá, Egipto, Vietnam y Nigeria. La restricción considera el país del número de la empresa, no el del cliente.',
    },
    {
      question: '¿Cuánto cuesta llamar con la Calling API?',
      answer:
        'Las llamadas iniciadas por el usuario son gratuitas. Las iniciadas por la empresa se cobran por duración, en bloques de seis segundos, con un valor definido por el país del destinatario y el volumen del mes. Consulta la tarifa vigente de Meta antes de estimar.',
    },
    {
      question: '¿baileys-caller es oficial?',
      answer:
        'No. Es un proyecto de la comunidad basado en Baileys, que habla el protocolo de WhatsApp Web por WebSocket. No tiene relación, soporte ni garantía de Meta, y opera fuera de los términos de uso oficiales de WhatsApp.',
    },
    {
      question: '¿Puedo usarlo en producción?',
      answer:
        'Técnicamente sí, pero con reservas serias. Para producción, prefiere la Calling API de la Cloud API o telefonía. Si aun así lo usas, hazlo con número dedicado, cola, rate limit, consentimiento del destinatario y fallback a un canal oficial.',
    },
    {
      question: '¿Cuál es el riesgo de ban?',
      answer:
        'Alto e impredecible. Originar llamadas vía Baileys está fuera del ToS, así que WhatsApp puede banear el número en cualquier momento, sin aviso. Trata el ban como algo que va a pasar y usa siempre un número descartable, nunca el principal del negocio.',
    },
  ],
  conclusion: {
    title: 'Empieza por el canal oficial',
    description:
      'La Cloud API ya origina llamadas de voz, incluso desde números de Brasil, México y Colombia, con tarifa por duración y reglas claras de permiso. baileys-caller queda para estudio y pilotos en los que perder el número es aceptable. Si sigues con él, aísla la sesión, ten fallback y trátalo como solución no oficial.',
    cta: '¿Quieres evaluar si las llamadas de voz en WhatsApp tienen sentido en tu caso? Hablemos.',
  },
  related: [
    { label: 'Guía del WhatsApp Cloud API', to: '/blog/guia-whatsapp-cloud-api' },
    { label: 'Seguridad en integraciones Meta y WhatsApp', to: '/blog/seguranca-integracoes-meta-whatsapp' },
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
  ],
  repo: {
    name: 'baileys-caller-demo',
    description: 'Ejemplo ilustrativo de llamadas de voz en WhatsApp con Baileys, cola y fallback.',
    url: 'https://github.com/joaosouz4dev/baileys-caller-demo',
  },
};

export default { pt, en, es };
