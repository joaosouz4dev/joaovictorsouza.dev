import { toBaseLanguage } from '../../utils/i18n.js';
import { localizedPath } from '../../config/routes.js';

// Produtos proprios da JVS Software: servicos no ar, repositorios publicos mantidos
// por joaosouz4dev ou paginas deste proprio site. Sem JSX: tambem e lido pelo prerender.
const productDefinitions = [
  {
    slug: 'wppconnect-cloud',
    repository: 'https://cloud.wppconnect.io',
    content: {
      pt: {
        name: 'WPPConnect Cloud',
        kind: 'API gerenciada, por assinatura',
        tagline: 'O servidor do WPPConnect hospedado para você: pareie o número por QR code e integre por HTTP.',
        audience: 'Para devs e empresas que já usam o WPPConnect e não querem manter servidor, atualização e sessão no ar.',
        highlights: [
          'Envio de mensagens por HTTP e eventos do WhatsApp no seu webhook',
          'Chaves de API com escopos, que você troca e revoga quando precisar',
          'A partir de US$ 9,99 por conexão ao mês, com cobrança em dólar',
          'Usa o WhatsApp Web, não a API oficial da Meta: avalie o risco antes de usar em produção',
        ],
        cta: 'Conhecer o WPPConnect Cloud',
      },
      en: {
        name: 'WPPConnect Cloud',
        kind: 'Managed API, by subscription',
        tagline: 'The WPPConnect server hosted for you: pair the number by QR code and integrate over HTTP.',
        audience: 'For developers and companies already using WPPConnect who do not want to run servers, updates and sessions.',
        highlights: [
          'Send messages over HTTP and receive WhatsApp events on your webhook',
          'Scoped API keys that you can rotate and revoke whenever you need',
          'From USD 9.99 per connection per month',
          'Built on WhatsApp Web, not the official Meta API: weigh the risk before production use',
        ],
        cta: 'See WPPConnect Cloud',
      },
      es: {
        name: 'WPPConnect Cloud',
        kind: 'API gestionada, por suscripción',
        tagline: 'El servidor de WPPConnect alojado para ti: vincula el número por código QR e integra por HTTP.',
        audience: 'Para devs y empresas que ya usan WPPConnect y no quieren mantener servidores, actualizaciones y sesiones.',
        highlights: [
          'Envío de mensajes por HTTP y eventos de WhatsApp en tu webhook',
          'Claves de API con alcances, que puedes rotar y revocar cuando quieras',
          'Desde USD 9,99 por conexión al mes',
          'Usa WhatsApp Web, no la API oficial de Meta: evalúa el riesgo antes de usarlo en producción',
        ],
        cta: 'Conocer WPPConnect Cloud',
      },
    },
  },
  {
    slug: 'cam-fx',
    repository: 'https://github.com/joaosouz4dev/cam-fx',
    content: {
      pt: {
        name: 'CamFX',
        kind: 'App para Windows 11',
        tagline: 'Blur de fundo e auto-framing na webcam, sem mexer no seu áudio.',
        audience: 'Para quem faz videochamadas no Windows 11 e quer uma alternativa leve ao NVIDIA Broadcast.',
        highlights: [
          'Câmera virtual que funciona no Meet, Teams, Zoom, Discord e OBS',
          'Acelerado por GPU via DirectML, em qualquer placa recente',
          'Gratuito e de código aberto, sem conta e sem telemetria',
        ],
        cta: 'Ver no GitHub',
      },
      en: {
        name: 'CamFX',
        kind: 'Windows 11 app',
        tagline: 'Background blur and auto-framing for your webcam, without touching your audio.',
        audience: 'For anyone on video calls in Windows 11 who wants a lightweight alternative to NVIDIA Broadcast.',
        highlights: [
          'Virtual camera that works in Meet, Teams, Zoom, Discord and OBS',
          'GPU accelerated through DirectML, on any recent graphics card',
          'Free and open source, no account and no telemetry',
        ],
        cta: 'View on GitHub',
      },
      es: {
        name: 'CamFX',
        kind: 'App para Windows 11',
        tagline: 'Desenfoque de fondo y auto-framing en la webcam, sin tocar tu audio.',
        audience: 'Para quien hace videollamadas en Windows 11 y quiere una alternativa liviana a NVIDIA Broadcast.',
        highlights: [
          'Cámara virtual que funciona en Meet, Teams, Zoom, Discord y OBS',
          'Acelerada por GPU con DirectML, en cualquier placa reciente',
          'Gratis y de código abierto, sin cuenta y sin telemetría',
        ],
        cta: 'Ver en GitHub',
      },
    },
  },
  {
    slug: 'lifelog',
    repository: 'https://github.com/joaosouz4dev/lifelog',
    content: {
      pt: {
        name: 'Lifelog',
        kind: 'App para Windows',
        tagline: 'Diário de áudio que transcreve tudo no seu computador e resume o seu dia.',
        audience: 'Para quem passa o dia em reuniões e chamadas e quer buscar depois o que foi dito.',
        highlights: [
          'Grava microfone e áudio do sistema e transcreve localmente com Whisper',
          'Separa reunião de entretenimento, então a Netflix não entra no relatório',
          'Pausa a qualquer momento e apaga o áudio após o prazo que você definir',
        ],
        cta: 'Ver no GitHub',
      },
      en: {
        name: 'Lifelog',
        kind: 'Windows app',
        tagline: 'An audio journal that transcribes everything on your computer and summarizes your day.',
        audience: 'For people who spend the day in meetings and calls and want to search what was said later.',
        highlights: [
          'Records microphone and system audio and transcribes locally with Whisper',
          'Tells meetings from entertainment, so Netflix stays out of the report',
          'Pause any time and delete the audio after the period you choose',
        ],
        cta: 'View on GitHub',
      },
      es: {
        name: 'Lifelog',
        kind: 'App para Windows',
        tagline: 'Diario de audio que transcribe todo en tu computadora y resume tu día.',
        audience: 'Para quien pasa el día en reuniones y llamadas y quiere buscar después lo que se dijo.',
        highlights: [
          'Graba micrófono y audio del sistema y transcribe localmente con Whisper',
          'Distingue reunión de entretenimiento, así Netflix no entra en el informe',
          'Pausa cuando quieras y borra el audio después del plazo que definas',
        ],
        cta: 'Ver en GitHub',
      },
    },
  },
  {
    slug: 'mornio-extension',
    repository: 'https://github.com/joaosouz4dev/mornio-extension',
    content: {
      pt: {
        name: 'Mornio',
        kind: 'Extensão para Chrome',
        tagline: 'Uma nova guia calma, com relógio, clima, tarefas e notas.',
        audience: 'Para quem abre dezenas de abas por dia e quer um começo mais organizado.',
        highlights: [
          'Fusos horários, clima, tarefas e notas na mesma tela',
          'Foto de fundo nova a cada dia, sem propaganda',
          'Dados salvos no navegador, em Chrome, Edge e Brave',
        ],
        cta: 'Ver no GitHub',
      },
      en: {
        name: 'Mornio',
        kind: 'Chrome extension',
        tagline: 'A calm new tab with a clock, weather, tasks and notes.',
        audience: 'For people who open dozens of tabs a day and want a more organized start.',
        highlights: [
          'Time zones, weather, tasks and notes on one screen',
          'A new background photo every day, with no ads',
          'Data saved in the browser, on Chrome, Edge and Brave',
        ],
        cta: 'View on GitHub',
      },
      es: {
        name: 'Mornio',
        kind: 'Extensión para Chrome',
        tagline: 'Una nueva pestaña tranquila, con reloj, clima, tareas y notas.',
        audience: 'Para quien abre decenas de pestañas al día y quiere un comienzo más ordenado.',
        highlights: [
          'Husos horarios, clima, tareas y notas en la misma pantalla',
          'Foto de fondo nueva cada día, sin publicidad',
          'Datos guardados en el navegador, en Chrome, Edge y Brave',
        ],
        cta: 'Ver en GitHub',
      },
    },
  },
  {
    slug: 'lume-piano',
    route: 'piano',
    content: {
      pt: {
        name: 'Lume Piano',
        kind: 'App web',
        tagline: 'Um piano virtual para tocar no navegador, sem anúncios.',
        audience: 'Para quem quer tocar, estudar uma melodia ou só relaxar, no computador ou no celular.',
        highlights: [
          'Três timbres, sustain e metrônomo',
          'Melodias para acompanhar',
          'Gravação local, tocando pelo teclado, mouse ou tela de toque',
        ],
        cta: 'Abrir o Lume Piano',
      },
      en: {
        name: 'Lume Piano',
        kind: 'Web app',
        tagline: 'A virtual piano you play in the browser, with no ads.',
        audience: 'For anyone who wants to play, practice a melody or just unwind, on desktop or phone.',
        highlights: [
          'Three tones, sustain and a metronome',
          'Melodies to follow along',
          'Local recording, played with keyboard, mouse or touchscreen',
        ],
        cta: 'Open Lume Piano',
      },
      es: {
        name: 'Lume Piano',
        kind: 'App web',
        tagline: 'Un piano virtual para tocar en el navegador, sin anuncios.',
        audience: 'Para quien quiere tocar, practicar una melodía o simplemente relajarse, en computadora o celular.',
        highlights: [
          'Tres timbres, sustain y metrónomo',
          'Melodías para acompañar',
          'Grabación local, tocando con teclado, ratón o pantalla táctil',
        ],
        cta: 'Abrir Lume Piano',
      },
    },
  },
];

export const getProducts = (language = 'pt') => {
  const lang = toBaseLanguage(language);
  return productDefinitions.map(({ slug, repository, route, content }) => ({
    slug,
    ...(content[lang] || content.en),
    external: !route,
    href: route ? localizedPath(route, language) : repository,
  }));
};
