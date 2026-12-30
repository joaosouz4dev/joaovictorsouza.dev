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
            'A sessão precisa ser persistida (o chamado auth state) para não exigir um novo pareamento a cada reinício. Os eventos mais relevantes são connection.update (estado da conexão), messages.upsert (mensagens) e call, que avisa sobre chamadas recebidas. O Baileys sozinho não origina ligações com áudio. O baileys-caller não estende o evento call: ele usa o socket do Baileys para a sinalização, roda o módulo de voz (WASM) do próprio WhatsApp Web dentro do Node.js e expõe eventos próprios em cada chamada originada.',
        },
      ],
    },
    {
      title: 'Setup básico: instalar, parear e iniciar uma chamada',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O exemplo abaixo usa a API documentada no README do baileys-caller (https://github.com/SheIITear/baileys-caller), consultado em 30 de dezembro de 2026. É um ponto de partida para laboratório, não código de produção. Antes de começar, confira os requisitos:',
        },
        {
          type: 'list',
          items: [
            'Node.js 20 ou superior.',
            'ffmpeg disponível no PATH, usado para decodificar e converter o áudio.',
            'Uma conta de WhatsApp para parear por QR code na primeira execução. Use um número dedicado.',
            'Instalação via git, porque o pacote não está publicado no npm. O @whiskeysockets/baileys é uma peer dependency e entra no mesmo comando.',
          ],
        },
        {
          type: 'code',
          value: `# O baileys-caller vem do GitHub; o Baileys vem do npm
npm install "git+https://github.com/SheIITear/baileys-caller.git" "@whiskeysockets/baileys@^7.0.0-rc11"`,
        },
        {
          type: 'paragraph',
          value:
            'O pacote é só ESM, então use um arquivo .mjs ou "type": "module" no package.json. A classe VoipClient cuida do socket do Baileys e do auth state, e você não precisa montar a conexão à mão:',
        },
        {
          type: 'code',
          value: `// ligar.mjs
import { VoipClient } from 'baileys-caller';

// authDir guarda as chaves da sessão: trate como uma credencial.
const client = new VoipClient({ authDir: './auth' });

// Na primeira execução, mostra um QR code no terminal.
// Leia em WhatsApp > Dispositivos conectados. Depois, a sessão é reutilizada.
await client.connect();`,
        },
        {
          type: 'paragraph',
          value:
            'Com a sessão ativa, client.call recebe o número só com dígitos, incluindo o código do país, e devolve a chamada. O audioSource aceita um arquivo MP3 ou WAV, e o durationMs desliga sozinho após o tempo definido (o padrão é 120 segundos):',
        },
        {
          type: 'code',
          value: `// ligar.mjs (continuação)
const limiteMs = 45_000;

const call = await client.call('5511988888888', {
  audioSource: './aviso.mp3',
  durationMs: limiteMs,
});

let atendida = false;

call.on('ringing', () => console.log('Tocando no destino...'));
call.on('connected', () => {
  atendida = true;
  console.log('Chamada atendida.');
});
call.on('audio', (pcm) => {
  // Áudio do destinatário: Float32Array, 16 kHz, mono.
});
call.on('ended', (motivo) => console.log('Chamada encerrada:', motivo));
call.on('error', (erro) => console.error('Erro na chamada:', erro));

// Para desligar antes do limite: call.end();

// Limite próprio, para o processo não ficar preso (veja abaixo).
const limite = new Promise((resolve) => setTimeout(resolve, limiteMs + 2_000));
await Promise.race([call.waitForEnd(), limite]);

console.log('Foi atendida?', atendida);
client.disconnect();
process.exit(0);`,
        },
        {
          type: 'paragraph',
          value:
            'O limite próprio existe por um motivo. No código publicado até a data da consulta, call.end() e o durationMs desligam a chamada sem emitir ended, e waitForEnd() nunca termina. Há uma correção proposta e ainda aberta (https://github.com/SheIITear/baileys-caller/pull/5), que também relata erro 405 ao parear uma conta nova. O README lista os motivos hangup, timeout e rejected para o evento ended, mas o código não os emite. Por isso, use connected para saber se alguém atendeu. Falhas de conexão ou de número chegam como exceção em connect() e call(), então trate com try/catch.',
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
            'The session must be persisted (the so-called auth state) so it does not require a new pairing on every restart. The most relevant events are connection.update (connection state), messages.upsert (messages) and call, which reports incoming calls. Baileys alone does not place calls with audio. baileys-caller does not extend the call event: it uses the Baileys socket for signaling, runs the voice module (WASM) from WhatsApp Web itself inside Node.js and exposes its own events on each call it places.',
        },
      ],
    },
    {
      title: 'Basic setup: install, pair and start a call',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The example below uses the API documented in the baileys-caller README (https://github.com/SheIITear/baileys-caller), checked on December 30, 2026. It is a starting point for a lab, not production code. Before you start, check the requirements:',
        },
        {
          type: 'list',
          items: [
            'Node.js 20 or later.',
            'ffmpeg available on the PATH, used to decode and convert the audio.',
            'A WhatsApp account to pair by QR code on the first run. Use a dedicated number.',
            'Installation from git, because the package is not published on npm. @whiskeysockets/baileys is a peer dependency and goes in the same command.',
          ],
        },
        {
          type: 'code',
          value: `# baileys-caller comes from GitHub; Baileys comes from npm
npm install "git+https://github.com/SheIITear/baileys-caller.git" "@whiskeysockets/baileys@^7.0.0-rc11"`,
        },
        {
          type: 'paragraph',
          value:
            'The package is ESM only, so use an .mjs file or "type": "module" in package.json. The VoipClient class handles the Baileys socket and the auth state, so you do not have to build the connection by hand:',
        },
        {
          type: 'code',
          value: `// call.mjs
import { VoipClient } from 'baileys-caller';

// authDir stores the session keys: treat it like a credential.
const client = new VoipClient({ authDir: './auth' });

// On the first run, it prints a QR code in the terminal.
// Scan it in WhatsApp > Linked devices. After that, the session is reused.
await client.connect();`,
        },
        {
          type: 'paragraph',
          value:
            'With the session active, client.call takes the number as digits only, including the country code, and returns the call. audioSource accepts an MP3 or WAV file, and durationMs hangs up automatically after the time you set (the default is 120 seconds):',
        },
        {
          type: 'code',
          value: `// call.mjs (continued)
const limitMs = 45_000;

const call = await client.call('5511988888888', {
  audioSource: './notice.mp3',
  durationMs: limitMs,
});

let answered = false;

call.on('ringing', () => console.log('Ringing...'));
call.on('connected', () => {
  answered = true;
  console.log('Call answered.');
});
call.on('audio', (pcm) => {
  // Audio from the recipient: Float32Array, 16 kHz, mono.
});
call.on('ended', (reason) => console.log('Call ended:', reason));
call.on('error', (error) => console.error('Call error:', error));

// To hang up before the limit: call.end();

// Our own limit, so the process does not hang (see below).
const limit = new Promise((resolve) => setTimeout(resolve, limitMs + 2_000));
await Promise.race([call.waitForEnd(), limit]);

console.log('Was it answered?', answered);
client.disconnect();
process.exit(0);`,
        },
        {
          type: 'paragraph',
          value:
            'There is a reason for that extra limit. In the code published as of the date above, call.end() and durationMs hang up without emitting ended, and waitForEnd() never finishes. A proposed fix is still open (https://github.com/SheIITear/baileys-caller/pull/5), and it also reports a 405 error when pairing a new account. The README lists hangup, timeout and rejected as reasons for the ended event, but the code does not emit them. So use connected to know whether someone answered. Connection or number failures arrive as exceptions from connect() and call(), so handle them with try/catch.',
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
            'La sesión debe persistirse (el llamado auth state) para no exigir un nuevo emparejamiento en cada reinicio. Los eventos más relevantes son connection.update (estado de la conexión), messages.upsert (mensajes) y call, que avisa de las llamadas recibidas. Baileys por sí solo no origina llamadas con audio. baileys-caller no extiende el evento call: usa el socket de Baileys para la señalización, ejecuta el módulo de voz (WASM) del propio WhatsApp Web dentro de Node.js y expone eventos propios en cada llamada originada.',
        },
      ],
    },
    {
      title: 'Setup básico: instalar, emparejar e iniciar una llamada',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El ejemplo de abajo usa la API documentada en el README de baileys-caller (https://github.com/SheIITear/baileys-caller), consultado el 30 de diciembre de 2026. Es un punto de partida para laboratorio, no código de producción. Antes de empezar, revisa los requisitos:',
        },
        {
          type: 'list',
          items: [
            'Node.js 20 o superior.',
            'ffmpeg disponible en el PATH, que se usa para decodificar y convertir el audio.',
            'Una cuenta de WhatsApp para emparejar por código QR en la primera ejecución. Usa un número dedicado.',
            'Instalación vía git, porque el paquete no está publicado en npm. @whiskeysockets/baileys es una peer dependency y va en el mismo comando.',
          ],
        },
        {
          type: 'code',
          value: `# baileys-caller viene de GitHub; Baileys viene de npm
npm install "git+https://github.com/SheIITear/baileys-caller.git" "@whiskeysockets/baileys@^7.0.0-rc11"`,
        },
        {
          type: 'paragraph',
          value:
            'El paquete es solo ESM, así que usa un archivo .mjs o "type": "module" en el package.json. La clase VoipClient se encarga del socket de Baileys y del auth state, y no necesitas armar la conexión a mano:',
        },
        {
          type: 'code',
          value: `// llamar.mjs
import { VoipClient } from 'baileys-caller';

// authDir guarda las claves de la sesión: trátalo como una credencial.
const client = new VoipClient({ authDir: './auth' });

// En la primera ejecución, muestra un código QR en la terminal.
// Escanéalo en WhatsApp > Dispositivos vinculados.
// Después, la sesión se reutiliza.
await client.connect();`,
        },
        {
          type: 'paragraph',
          value:
            'Con la sesión activa, client.call recibe el número solo con dígitos, incluido el código de país, y devuelve la llamada. audioSource acepta un archivo MP3 o WAV, y durationMs cuelga automáticamente tras el tiempo definido (por defecto, 120 segundos):',
        },
        {
          type: 'code',
          value: `// llamar.mjs (continuación)
const limiteMs = 45_000;

const call = await client.call('5511988888888', {
  audioSource: './aviso.mp3',
  durationMs: limiteMs,
});

let atendida = false;

call.on('ringing', () => console.log('Sonando en el destino...'));
call.on('connected', () => {
  atendida = true;
  console.log('Llamada atendida.');
});
call.on('audio', (pcm) => {
  // Audio del destinatario: Float32Array, 16 kHz, mono.
});
call.on('ended', (motivo) => console.log('Llamada finalizada:', motivo));
call.on('error', (error) => console.error('Error en la llamada:', error));

// Para colgar antes del límite: call.end();

// Límite propio, para que el proceso no quede bloqueado (ver abajo).
const limite = new Promise((resolve) => setTimeout(resolve, limiteMs + 2_000));
await Promise.race([call.waitForEnd(), limite]);

console.log('¿Fue atendida?', atendida);
client.disconnect();
process.exit(0);`,
        },
        {
          type: 'paragraph',
          value:
            'El límite propio tiene un motivo. En el código publicado hasta la fecha de la consulta, call.end() y durationMs cuelgan la llamada sin emitir ended, y waitForEnd() nunca termina. Hay una corrección propuesta y todavía abierta (https://github.com/SheIITear/baileys-caller/pull/5), que también reporta un error 405 al emparejar una cuenta nueva. El README lista los motivos hangup, timeout y rejected para el evento ended, pero el código no los emite. Por eso, usa connected para saber si alguien atendió. Los fallos de conexión o de número llegan como excepción en connect() y call(), así que manéjalos con try/catch.',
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
