const pt = {
  intro:
    "A Cloud API oficial do WhatsApp permite iniciar e receber chamadas de voz pela WhatsApp Business Calling API. Um número comercial elegível, inclusive no Brasil, precisa ter o recurso habilitado e, no fluxo padrão, obter permissão do cliente antes de ligar. Um retorno de atendimento pode usar essa API oficial; não exige Baileys. Este artigo explora o baileys-caller como exemplo didático e não oficial, explica a sessão Baileys e seus riscos, sem apresentá-lo como solução pronta para produção.",
  sections: [
    {
      title: "Chamadas oficiais e a abordagem não oficial com Baileys",
      blocks: [
        {
          type: 'paragraph',
          value:
            "A Calling API oferece chamadas iniciadas pela empresa. Verifique elegibilidade, disponibilidade do país do número comercial, habilitação e limites em https://developers.facebook.com/documentation/business-messaging/whatsapp/calling. No fluxo padrão, obtenha permissão do cliente antes de iniciar a chamada: https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/business-initiated-calls. O Brasil é atendido, sujeito a esses requisitos. Callback de atendimento é um caso que pode ser resolvido oficialmente quando as condições forem cumpridas.",
        },
        {
          type: 'paragraph',
          value:
            "Baileys é uma biblioteca Node.js que fala o protocolo do WhatsApp Web via WebSocket usando uma sessão pareada. Não é a Cloud API oficial. O baileys-caller (https://github.com/SheIITear/baileys-caller) explora chamadas nessa sessão; a integração abaixo é ilustrativa, sem suporte da Meta nem garantia de funcionamento.",
        },
        {
          type: 'paragraph',
          value: "Nas chamadas iniciadas pela empresa, a Meta cobra pela duração em pulsos de seis segundos, pelo país do destinatário e pela faixa mensal de volume. Chamadas iniciadas pelo usuário são gratuitas pela Meta; provedores podem ter custos adicionais. Mensagens de solicitação de permissão seguem a precificação de mensagens. Consulte os preços atuais: https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/pricing.",
        },
        {
          type: 'table',
          columns: ['Critério', 'Cloud API oficial', 'Baileys / baileys-caller'],
          rows: [
            ['Oficial', 'Sim, suportada pela Meta', 'Não, biblioteca da comunidade'],
            ['Chamadas de voz', "Inicia e recebe; saída exige elegibilidade, habilitação e permissão no fluxo padrão", 'Inicia chamadas de voz e vídeo'],
            ['Estabilidade', 'Alta, contrato versionado', 'Frágil, quebra quando o protocolo muda'],
            ['Risco de ban', 'Baixo, dentro do ToS', 'Alto, fora do ToS oficial'],
            ['Custo', "Saída: duração, país de destino e faixa de volume; entrada gratuita pela Meta", "Custos próprios de infraestrutura e manutenção"],
            ['Suporte', 'Documentação e suporte Meta', 'Comunidade, sem garantia'],
          ],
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
            'Consentimento do destinatário: só ligue para quem aceitou receber chamadas. Chamadas não solicitadas geram denúncias, que também aceleram o ban.',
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
            "Para produção, avalie primeiro a WhatsApp Business Calling API oficial e seus requisitos. Se ela não atender ao cenário, considere telefonia ou um provedor de voz oficial. Reserve este demo não oficial para estudo e testes consentidos; baixo volume não elimina o risco de banimento nem torna a integração suportada.",
        },
        {
          type: 'list',
          items: [
            "Use para estudo: teste controlado e consentido, com número dedicado e compreensão do risco de perda da sessão ou do número.",
            "Antes de escolher uma integração, confira a elegibilidade e as permissões da Calling API oficial para o caso de uso.",
            'NÃO use se: o fluxo for crítico para receita ou compliance e não puder tolerar indisponibilidade ou perda do número.',
            "NÃO use como substituto da Calling API oficial quando ela atender ao caso de uso.",
            'NÃO use se: você não puder garantir consentimento do destinatário e rate limit responsável.',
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
            'Se a decisão for seguir, contenha o risco com arquitetura. O objetivo é isolar a parte frágil e não oficial do resto do sistema, com fallback claro e observabilidade.',
        },
        {
          type: 'ordered',
          items: [
            'Isole a sessão Baileys em um worker dedicado, separado da sua API principal, com o auth state em armazenamento protegido.',
            'Coloque as chamadas atrás de uma fila, para controlar concorrência, aplicar rate limit e nunca disparar tudo de uma vez.',
            'Defina um fallback explícito: se a sessão Baileys cair ou o número for banido, caia para a Cloud API (mensagem) ou para SMS / telefonia.',
            'Registre logging estruturado de cada chamada (destino mascarado, status, duração, motivo de falha) para auditar e detectar degradação cedo.',
            'Monitore a saúde da sessão (connection.update) e alerte quando o pareamento cair, para reagir antes que a fila acumule.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'baileys-caller é oficial?',
      answer:
        'Não. É um projeto da comunidade baseado em Baileys, que fala o protocolo do WhatsApp Web via WebSocket. Não tem relação, suporte nem garantia da Meta, e opera fora dos termos de uso oficiais do WhatsApp.',
    },
    {
      question: 'Posso usar em produção?',
      answer:
        "Este demo é didático e não é recomendado para produção. Avalie primeiro a Calling API oficial, com número elegível, recurso habilitado e permissões exigidas; se necessário, considere outros canais de voz oficiais.",
    },
    {
      question: 'Qual o risco de ban?',
      answer:
        'Alto e imprevisível. Originar chamadas via Baileys está fora do ToS, então o WhatsApp pode banir o número a qualquer momento, sem aviso. Trate o ban como algo que vai acontecer e use sempre um número descartável, nunca o principal do negócio.',
    },
  ],
  conclusion: {
    title: 'Use o trade-off com os olhos abertos',
    description:
      "A Cloud API oficial permite chamadas de voz iniciadas pela empresa, inclusive no Brasil, respeitando requisitos e permissões. O baileys-caller é uma abordagem não oficial para estudo, com riscos de banimento e manutenção contínua. Para produção e retornos de atendimento, avalie primeiro a Calling API oficial.",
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
    "The official WhatsApp Cloud API supports initiating and receiving voice calls through the WhatsApp Business Calling API. An eligible business number, including in Brazil, must have calling enabled and obtain customer permission in the standard flow before calling. Support callbacks can use this official API and do not require Baileys. This article explores baileys-caller as an educational, unofficial example, explaining the Baileys session and its risks rather than presenting a production-ready solution.",
  sections: [
    {
      title: "Official calling and the unofficial Baileys approach",
      blocks: [
        {
          type: 'paragraph',
          value:
            "The Calling API supports business-initiated calls. Check eligibility, availability for the business number country, enablement and limits at https://developers.facebook.com/documentation/business-messaging/whatsapp/calling. In the standard flow, obtain customer permission before calling: https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/business-initiated-calls. Brazil is supported subject to these requirements. Support callbacks can use the official API when those conditions are met.",
        },
        {
          type: 'paragraph',
          value:
            "Baileys is a Node.js library that speaks the WhatsApp Web protocol over WebSocket using a paired session. It is not the official Cloud API. baileys-caller (https://github.com/SheIITear/baileys-caller) explores calls over that session; the integration below is illustrative, with no Meta support or guarantee that it works.",
        },
        {
          type: 'paragraph',
          value: "Meta charges business-initiated calls by duration in six-second pulses, destination country and monthly volume tier. User-initiated calls are free from Meta; providers may charge separately. Call permission request messages follow messaging pricing. Check current prices: https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/pricing.",
        },
        {
          type: 'table',
          columns: ['Criterion', 'Official Cloud API', 'Baileys / baileys-caller'],
          rows: [
            ['Official', 'Yes, supported by Meta', 'No, community library'],
            ['Voice calls', "Inbound and outbound; outbound requires eligibility, enablement and permission in the standard flow", 'Initiates voice and video calls'],
            ['Stability', 'High, versioned contract', 'Fragile, breaks when protocol changes'],
            ['Ban risk', 'Low, within the ToS', 'High, outside the official ToS'],
            ['Cost', "Outbound: duration, destination country and volume tier; inbound free from Meta", "Own infrastructure and maintenance costs"],
            ['Support', 'Meta docs and support', 'Community, no guarantee'],
          ],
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
            'Recipient consent: only call those who agreed to receive calls. Unsolicited calls generate reports, which also accelerate the ban.',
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
            "For production, evaluate the official WhatsApp Business Calling API and its requirements first. If it does not fit the scenario, consider telephony or an official voice provider. Reserve this unofficial demo for study and consented tests; low volume does not remove ban risk or make the integration supported.",
        },
        {
          type: 'list',
          items: [
            "Use for study: a controlled, consented test with a dedicated number and awareness of the risk of losing the session or number.",
            "Before selecting an integration, check official Calling API eligibility and permissions for the use case.",
            'Do NOT use if: the flow is critical for revenue or compliance and cannot tolerate downtime or loss of the number.',
            "Do NOT use as a replacement for the official Calling API when it meets the use case.",
            'Do NOT use if: you cannot guarantee recipient consent and a responsible rate limit.',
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
            'If the decision is to proceed, contain the risk with architecture. The goal is to isolate the fragile, unofficial part from the rest of the system, with a clear fallback and observability.',
        },
        {
          type: 'ordered',
          items: [
            'Isolate the Baileys session in a dedicated worker, separate from your main API, with the auth state in protected storage.',
            'Put calls behind a queue to control concurrency, apply rate limiting and never fire everything at once.',
            'Define an explicit fallback: if the Baileys session drops or the number is banned, fall back to the Cloud API (message) or to SMS / telephony.',
            'Record structured logging for each call (masked target, status, duration, failure reason) to audit and detect degradation early.',
            'Monitor session health (connection.update) and alert when pairing drops, so you can react before the queue piles up.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is baileys-caller official?',
      answer:
        'No. It is a community project based on Baileys, which speaks the WhatsApp Web protocol over a WebSocket. It has no relationship, support or guarantee from Meta, and it operates outside the official WhatsApp terms of use.',
    },
    {
      question: 'Can I use it in production?',
      answer:
        "This demo is educational and not recommended for production. Evaluate the official Calling API first, with an eligible number, calling enabled and required permissions; consider other official voice channels if necessary.",
    },
    {
      question: 'What is the ban risk?',
      answer:
        'High and unpredictable. Originating calls via Baileys is outside the ToS, so WhatsApp can ban the number at any time, without warning. Treat the ban as something that will happen and always use a disposable number, never the main business one.',
    },
  ],
  conclusion: {
    title: 'Use the trade-off with eyes open',
    description:
      "The official Cloud API supports business-initiated voice calls, including in Brazil, subject to requirements and permissions. baileys-caller is an unofficial approach for study, with ban risks and ongoing maintenance. For production and support callbacks, evaluate the official Calling API first.",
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
    "La Cloud API oficial de WhatsApp permite iniciar y recibir llamadas de voz mediante la WhatsApp Business Calling API. Un número comercial elegible, incluso en Brasil, debe tener la función habilitada y obtener permiso del cliente en el flujo estándar antes de llamar. Una devolución de llamada de atención puede usar esta API oficial; no requiere Baileys. Este artículo explora baileys-caller como ejemplo educativo y no oficial, explica la sesión Baileys y sus riesgos, sin presentarlo como una solución lista para producción.",
  sections: [
    {
      title: "Llamadas oficiales y el enfoque no oficial con Baileys",
      blocks: [
        {
          type: 'paragraph',
          value:
            "La Calling API permite llamadas iniciadas por la empresa. Consulta elegibilidad, disponibilidad del país del número comercial, habilitación y límites en https://developers.facebook.com/documentation/business-messaging/whatsapp/calling. En el flujo estándar, obtén permiso del cliente antes de llamar: https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/business-initiated-calls. Brasil está disponible, sujeto a estos requisitos. Las devoluciones de llamadas de atención pueden usar la API oficial si cumplen esas condiciones.",
        },
        {
          type: 'paragraph',
          value:
            "Baileys es una biblioteca Node.js que habla el protocolo de WhatsApp Web por WebSocket mediante una sesión emparejada. No es la Cloud API oficial. baileys-caller (https://github.com/SheIITear/baileys-caller) explora llamadas sobre esa sesión; la integración siguiente es ilustrativa, sin soporte de Meta ni garantía de funcionamiento.",
        },
        {
          type: 'paragraph',
          value: "Meta cobra las llamadas iniciadas por la empresa según duración en pulsos de seis segundos, país del destinatario y nivel de volumen mensual. Las llamadas iniciadas por el usuario son gratuitas por Meta; los proveedores pueden cobrar aparte. Los mensajes de solicitud de permiso siguen los precios de mensajería. Consulta precios actuales: https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/pricing.",
        },
        {
          type: 'table',
          columns: ['Criterio', 'Cloud API oficial', 'Baileys / baileys-caller'],
          rows: [
            ['Oficial', 'Sí, soportada por Meta', 'No, biblioteca de la comunidad'],
            ['Llamadas de voz', "Entrantes y salientes; salida requiere elegibilidad, habilitación y permiso en el flujo estándar", 'Inicia llamadas de voz y vídeo'],
            ['Estabilidad', 'Alta, contrato versionado', 'Frágil, se rompe al cambiar el protocolo'],
            ['Riesgo de ban', 'Bajo, dentro del ToS', 'Alto, fuera del ToS oficial'],
            ['Costo', "Salida: duración, país de destino y nivel de volumen; entrada gratuita por Meta", "Costos propios de infraestructura y mantenimiento"],
            ['Soporte', 'Documentación y soporte de Meta', 'Comunidad, sin garantía'],
          ],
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
            'Consentimiento del destinatario: solo llama a quien aceptó recibir llamadas. Las llamadas no solicitadas generan denuncias, que también aceleran el ban.',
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
            "Para producción, evalúa primero la WhatsApp Business Calling API oficial y sus requisitos. Si no se ajusta al escenario, considera telefonía o un proveedor de voz oficial. Reserva este demo no oficial para estudio y pruebas consentidas; el bajo volumen no elimina el riesgo de ban ni hace que la integración tenga soporte.",
        },
        {
          type: 'list',
          items: [
            "Usa para estudio: una prueba controlada y consentida, con número dedicado y conocimiento del riesgo de perder la sesión o el número.",
            "Antes de elegir una integración, revisa la elegibilidad y los permisos de la Calling API oficial para el caso de uso.",
            'NO uses si: el flujo es crítico para ingresos o compliance y no puede tolerar indisponibilidad ni la pérdida del número.',
            "NO uses como sustituto de la Calling API oficial cuando atienda el caso de uso.",
            'NO uses si: no puedes garantizar el consentimiento del destinatario y un rate limit responsable.',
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
            'Si la decisión es seguir, contén el riesgo con arquitectura. El objetivo es aislar la parte frágil y no oficial del resto del sistema, con fallback claro y observabilidad.',
        },
        {
          type: 'ordered',
          items: [
            'Aísla la sesión Baileys en un worker dedicado, separado de tu API principal, con el auth state en almacenamiento protegido.',
            'Coloca las llamadas detrás de una cola, para controlar concurrencia, aplicar rate limit y nunca disparar todo de una vez.',
            'Define un fallback explícito: si la sesión Baileys cae o el número es baneado, cae a la Cloud API (mensaje) o a SMS / telefonía.',
            'Registra logging estructurado de cada llamada (destino enmascarado, estado, duración, motivo de falla) para auditar y detectar degradación temprano.',
            'Monitorea la salud de la sesión (connection.update) y alerta cuando el emparejamiento caiga, para reaccionar antes de que la cola se acumule.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿baileys-caller es oficial?',
      answer:
        'No. Es un proyecto de la comunidad basado en Baileys, que habla el protocolo de WhatsApp Web por WebSocket. No tiene relación, soporte ni garantía de Meta, y opera fuera de los términos de uso oficiales de WhatsApp.',
    },
    {
      question: '¿Puedo usarlo en producción?',
      answer:
        "Este demo es educativo y no se recomienda para producción. Evalúa primero la Calling API oficial, con número elegible, función habilitada y permisos exigidos; considera otros canales de voz oficiales si es necesario.",
    },
    {
      question: '¿Cuál es el riesgo de ban?',
      answer:
        'Alto e impredecible. Originar llamadas vía Baileys está fuera del ToS, así que WhatsApp puede banear el número en cualquier momento, sin aviso. Trata el ban como algo que va a pasar y usa siempre un número descartable, nunca el principal del negocio.',
    },
  ],
  conclusion: {
    title: 'Usa el trade-off con los ojos abiertos',
    description:
      "La Cloud API oficial permite llamadas de voz iniciadas por la empresa, incluso en Brasil, respetando requisitos y permisos. baileys-caller es un enfoque no oficial para estudio, con riesgos de ban y mantenimiento continuo. Para producción y devoluciones de llamadas de atención, evalúa primero la Calling API oficial.",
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
