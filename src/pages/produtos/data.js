import { toBaseLanguage } from '../../utils/i18n.js';
import { localizedPath } from '../../config/routes.js';

// Produtos proprios da JVS Software: servicos no ar, repositorios publicos mantidos
// por joaosouz4dev ou paginas deste proprio site. Sem JSX: tambem e lido pelo prerender.
// Cada produto entra em um grupo, e a pagina mostra os grupos nesta ordem. "validation"
// e para produto novo, no ar para os primeiros testes e ainda sem cliente pagante.
export const PRODUCT_GROUPS = ['services', 'validation', 'free'];

const productDefinitions = [
  {
    slug: 'wppconnect-cloud',
    group: 'services',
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
    slug: 'jvs-clinicas',
    group: 'services',
    repository: 'https://clinicas.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'JVS Clínicas',
        kind: 'Serviço mensal para consultórios',
        tagline: 'Perfil no Google, avaliações, artigos e WhatsApp do consultório, feitos por nós. O médico só aprova.',
        audience: 'Para consultórios médicos com boas avaliações e pouca presença na busca, sem ninguém para cuidar disso.',
        highlights: [
          'Perfil no Google arrumado, pedido de avaliação por link e QR e rascunho de resposta para cada avaliação nova',
          'Nos planos Agenda: 4 artigos por mês assinados pelo médico e atendente no WhatsApp para agenda, preço e endereço',
          'Nada é publicado sem aprovação por escrito, seguindo a Resolução CFM 2.336/2023',
          'A partir de R$ 297 por mês, com implantação de R$ 497. Serviço novo: os 3 primeiros consultórios entram com condição de fundador',
        ],
        cta: 'Conhecer o JVS Clínicas',
      },
      en: {
        name: 'JVS Clínicas',
        kind: 'Monthly service for doctors, Brazil',
        tagline: 'Google profile, reviews, articles and the practice WhatsApp, done by us. The doctor only approves.',
        audience: 'For Brazilian medical practices with good reviews, little search presence and nobody to look after it.',
        highlights: [
          'Google profile kept in order, review requests by link and QR code, and a draft reply for every new review',
          'On the Agenda plans: 4 articles a month signed by the doctor and a WhatsApp assistant for scheduling, prices and address',
          'Nothing is published without written approval, following CFM Resolution 2.336/2023',
          'From BRL 297 per month, with a BRL 497 setup fee. New service: the first 3 practices join on founder terms',
        ],
        cta: 'See JVS Clínicas',
      },
      es: {
        name: 'JVS Clínicas',
        kind: 'Servicio para consultorios, Brasil',
        tagline: 'Perfil en Google, reseñas, artículos y WhatsApp del consultorio, hechos por nosotros. El médico solo aprueba.',
        audience: 'Para consultorios médicos brasileños con buenas reseñas, poca presencia en la búsqueda y nadie que se ocupe de eso.',
        highlights: [
          'Perfil en Google ordenado, pedido de reseña por enlace y QR y borrador de respuesta para cada reseña nueva',
          'En los planes Agenda: 4 artículos al mes firmados por el médico y asistente en WhatsApp para agenda, precio y dirección',
          'Nada se publica sin aprobación por escrito, siguiendo la Resolución CFM 2.336/2023',
          'Desde BRL 297 al mes, con implantación de BRL 497. Servicio nuevo: los 3 primeros consultorios entran con condición de fundador',
        ],
        cta: 'Conocer JVS Clínicas',
      },
    },
  },
  {
    slug: 'jvs-sites',
    group: 'services',
    repository: 'https://sites.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'JVS Sites',
        kind: 'Site por assinatura',
        tagline: 'Site profissional para pequenos negócios, criado, publicado e mantido por nós, no ar em 7 dias.',
        audience: 'Para clínicas, prestadores de serviço e comércios locais que precisam de um site e não querem cuidar de domínio, hospedagem e manutenção.',
        highlights: [
          'Até 5 páginas, com domínio, hospedagem e certificado de segurança',
          'Uma alteração de conteúdo por mês incluída',
          'Três modelos com demonstração aberta: clínica, vitrine e serviço em campo',
          'R$ 497 de entrada e R$ 147 por mês, em contrato de 12 meses',
        ],
        cta: 'Conhecer o JVS Sites',
      },
      en: {
        name: 'JVS Sites',
        kind: 'Website by subscription, in Brazil',
        tagline: 'A professional website for small businesses, built, published and maintained by us, live in 7 days.',
        audience: 'For Brazilian clinics, service providers and local shops that need a website and do not want to handle domain, hosting and maintenance.',
        highlights: [
          'Up to 5 pages, with domain, hosting and security certificate',
          'One content change per month included',
          'Three templates with an open demo: clinic, storefront and field service',
          'BRL 497 upfront and BRL 147 per month, on a 12-month contract',
        ],
        cta: 'See JVS Sites',
      },
      es: {
        name: 'JVS Sites',
        kind: 'Sitio por suscripción, en Brasil',
        tagline: 'Sitio profesional para pequeños negocios, creado, publicado y mantenido por nosotros, en línea en 7 días.',
        audience: 'Para clínicas, prestadores de servicios y comercios locales de Brasil que necesitan un sitio y no quieren ocuparse de dominio, hosting y mantenimiento.',
        highlights: [
          'Hasta 5 páginas, con dominio, hosting y certificado de seguridad',
          'Un cambio de contenido al mes incluido',
          'Tres modelos con demostración abierta: clínica, vitrina y servicio en campo',
          'BRL 497 de entrada y BRL 147 al mes, con contrato de 12 meses',
        ],
        cta: 'Conocer JVS Sites',
      },
    },
  },
  {
    slug: 'pisocerto',
    group: 'validation',
    repository: 'https://pisocerto.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'PisoCerto',
        kind: 'Auditoria de frete rodoviário',
        tagline: 'Confere se cada frete foi pago abaixo do piso mínimo da ANTT e mostra a diferença, viagem por viagem.',
        audience: 'Para transportadoras e embarcadores que contratam frete rodoviário e querem saber o tamanho do passivo.',
        highlights: [
          'Lê os XML de CT-e e MDF-e e aplica a tabela da ANTT que valia na data de cada viagem',
          'Mostra a diferença abaixo do piso, a multa estimada e a indenização máxima',
          'Totais de graça; relatório completo na assinatura',
        ],
        cta: 'Conhecer o PisoCerto',
      },
      en: {
        name: 'PisoCerto',
        kind: 'Road freight audit, Brazil',
        tagline: 'Checks whether each freight was paid below the ANTT minimum floor and shows the gap, trip by trip.',
        audience: 'For Brazilian carriers and shippers who hire road freight and want to know the size of the liability.',
        highlights: [
          'Reads CT-e and MDF-e XML files and applies the ANTT table in force on the date of each trip',
          'Shows the amount below the floor, the estimated fine and the maximum compensation',
          'Totals for free; full report on the subscription',
        ],
        cta: 'See PisoCerto',
      },
      es: {
        name: 'PisoCerto',
        kind: 'Auditoría de fletes, Brasil',
        tagline: 'Verifica si cada flete se pagó por debajo del piso mínimo de la ANTT y muestra la diferencia, viaje por viaje.',
        audience: 'Para transportistas y cargadores de Brasil que contratan flete por carretera y quieren saber el tamaño del pasivo.',
        highlights: [
          'Lee los XML de CT-e y MDF-e y aplica la tabla de la ANTT vigente en la fecha de cada viaje',
          'Muestra la diferencia por debajo del piso, la multa estimada y la indemnización máxima',
          'Totales gratis; informe completo en la suscripción',
        ],
        cta: 'Conocer PisoCerto',
      },
    },
  },
  {
    slug: 'creditocbs',
    group: 'validation',
    repository: 'https://creditocbs.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'CréditoCBS',
        kind: 'Cálculo de crédito de CBS',
        tagline: 'Estima o crédito presumido de CBS sobre o estoque do cliente, item a item, com memória de cálculo.',
        audience: 'Para escritórios contábeis que precisam apurar o crédito do art. 381 da LC 214/2025 para os clientes.',
        highlights: [
          'Recebe as notas de compra e o inventário e aplica a regra a cada item',
          'Entrega o crédito, o motivo de cada decisão e a memória de cálculo',
          'Cobrança por CNPJ, sem mensalidade',
          'O resultado é estimativa a validar pelo contador, e as datas dependem de julgamento no STF',
        ],
        cta: 'Conhecer o CréditoCBS',
      },
      en: {
        name: 'CréditoCBS',
        kind: 'CBS tax credit calculation, Brazil',
        tagline: 'Estimates the presumed CBS tax credit on a client inventory, item by item, with the calculation record.',
        audience: 'For Brazilian accounting firms that need to work out the credit under article 381 of LC 214/2025 for their clients.',
        highlights: [
          'Takes the purchase invoices and the inventory and applies the rule to each item',
          'Delivers the credit, the reason for each decision and the calculation record',
          'Charged per company (CNPJ), with no monthly fee',
          'The result is an estimate to be validated by the accountant, and the dates depend on a Supreme Court ruling',
        ],
        cta: 'See CréditoCBS',
      },
      es: {
        name: 'CréditoCBS',
        kind: 'Cálculo de crédito de CBS, Brasil',
        tagline: 'Estima el crédito presunto de CBS sobre el inventario del cliente, ítem por ítem, con memoria de cálculo.',
        audience: 'Para estudios contables de Brasil que necesitan calcular el crédito del art. 381 de la LC 214/2025 para sus clientes.',
        highlights: [
          'Recibe las facturas de compra y el inventario y aplica la regla a cada ítem',
          'Entrega el crédito, el motivo de cada decisión y la memoria de cálculo',
          'Cobro por empresa (CNPJ), sin mensualidad',
          'El resultado es una estimación que el contador debe validar, y las fechas dependen de un fallo del Supremo',
        ],
        cta: 'Conocer CréditoCBS',
      },
    },
  },
  {
    slug: 'notaaluguel',
    group: 'validation',
    repository: 'https://notaaluguel.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'NotaAluguel',
        kind: 'Nota fiscal de aluguel',
        tagline: 'Você marca o aluguel como pago e o serviço prepara a nota de cada proprietário obrigado, com a parte de cada um.',
        audience: 'Para imobiliárias e proprietários que passam a emitir nota fiscal de aluguel em 2027.',
        highlights: [
          'Importa a planilha de contratos, proprietários e a parte de cada um',
          'Diz quem é obrigado a emitir e mostra o motivo',
          'A emissão real ainda está desligada: hoje o serviço prepara e confere os dados',
        ],
        cta: 'Conhecer o NotaAluguel',
      },
      en: {
        name: 'NotaAluguel',
        kind: 'Rental invoices, Brazil',
        tagline: 'You mark the rent as paid and the service prepares the invoice for each owner required to issue one, with each share.',
        audience: 'For Brazilian real estate agencies and owners who start issuing rental invoices in 2027.',
        highlights: [
          'Imports the spreadsheet of contracts, owners and the share of each one',
          'Tells who is required to issue an invoice and shows why',
          'Real issuing is still switched off: today the service prepares and checks the data',
        ],
        cta: 'See NotaAluguel',
      },
      es: {
        name: 'NotaAluguel',
        kind: 'Factura de alquiler, Brasil',
        tagline: 'Marcas el alquiler como pagado y el servicio prepara la factura de cada propietario obligado, con la parte de cada uno.',
        audience: 'Para inmobiliarias y propietarios de Brasil que empiezan a emitir factura de alquiler en 2027.',
        highlights: [
          'Importa la planilla de contratos, propietarios y la parte de cada uno',
          'Indica quién está obligado a emitir y muestra el motivo',
          'La emisión real todavía está apagada: hoy el servicio prepara y revisa los datos',
        ],
        cta: 'Conocer NotaAluguel',
      },
    },
  },
  {
    slug: 'glosazero',
    group: 'validation',
    repository: 'https://glosazero.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'GlosaZero',
        kind: 'Recurso de glosa para clínicas',
        tagline: 'Mostra quanto a clínica perde em glosa de convênio, com motivo e prazo, e prepara o recurso em XML TISS.',
        audience: 'Para clínicas e faturistas que hoje recorrem de glosa de convênio à mão.',
        highlights: [
          'Lê o demonstrativo no padrão TISS e lista cada glosa com o motivo oficial',
          'Prepara o recurso em XML para você revisar e enviar',
          'Só arquivo anonimizado sai da clínica: o anonimizador roda no computador dela',
          'Teste de 14 dias, sem cartão',
        ],
        cta: 'Conhecer o GlosaZero',
      },
      en: {
        name: 'GlosaZero',
        kind: 'Denial appeals for clinics, Brazil',
        tagline: 'Shows how much a clinic loses to health plan payment denials, with reason and deadline, and prepares the appeal in TISS XML.',
        audience: 'For Brazilian clinics and billing staff who appeal health plan denials by hand today.',
        highlights: [
          'Reads the statement in the TISS standard and lists each denial with its official reason',
          'Prepares the appeal in XML for you to review and send',
          'Only anonymized files leave the clinic: the anonymizer runs on its own computer',
          '14-day trial, no card',
        ],
        cta: 'See GlosaZero',
      },
      es: {
        name: 'GlosaZero',
        kind: 'Recurso de glosa para clínicas, Brasil',
        tagline: 'Muestra cuánto pierde la clínica en glosas de seguros de salud, con motivo y plazo, y prepara el recurso en XML TISS.',
        audience: 'Para clínicas y facturistas de Brasil que hoy recurren las glosas a mano.',
        highlights: [
          'Lee el demostrativo en el estándar TISS y lista cada glosa con el motivo oficial',
          'Prepara el recurso en XML para que lo revises y lo envíes',
          'Solo sale de la clínica el archivo anonimizado: el anonimizador corre en su computadora',
          'Prueba de 14 días, sin tarjeta',
        ],
        cta: 'Conocer GlosaZero',
      },
    },
  },
  {
    slug: 'aimargin',
    group: 'validation',
    repository: 'https://aimargin.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'AIMargin',
        kind: 'Custo de IA por cliente, para SaaS',
        tagline: 'Mostra quanto cada cliente custa em chamadas de OpenAI e Anthropic, ao lado do que ele paga na Stripe.',
        audience: 'Para times de SaaS que cobram preço fixo por plano e pagam IA por uso.',
        highlights: [
          'Uma requisição HTTP depois de cada chamada ao modelo, com o identificador do cliente',
          'Margem por cliente e por plano, com aviso de quem dá prejuízo',
          'Limites e alertas de custo por cliente ou plano',
          'Plano gratuito, sem cartão. O produto está em inglês',
        ],
        cta: 'Conhecer o AIMargin',
      },
      en: {
        name: 'AIMargin',
        kind: 'AI cost per customer, for SaaS',
        tagline: 'Shows what each customer costs you in OpenAI and Anthropic calls, next to what they pay on Stripe.',
        audience: 'For SaaS teams that charge a flat price per plan and pay for AI by usage.',
        highlights: [
          'One HTTP request after each model call, carrying your customer ID',
          'Margin per customer and per plan, flagging who is losing you money',
          'Cost limits and alerts per customer or plan',
          'Free plan, no card',
        ],
        cta: 'See AIMargin',
      },
      es: {
        name: 'AIMargin',
        kind: 'Costo de IA por cliente, para SaaS',
        tagline: 'Muestra cuánto cuesta cada cliente en llamadas a OpenAI y Anthropic, al lado de lo que paga en Stripe.',
        audience: 'Para equipos de SaaS que cobran precio fijo por plan y pagan IA por uso.',
        highlights: [
          'Una solicitud HTTP después de cada llamada al modelo, con el identificador del cliente',
          'Margen por cliente y por plan, con aviso de quién genera pérdida',
          'Límites y alertas de costo por cliente o plan',
          'Plan gratuito, sin tarjeta. El producto está en inglés',
        ],
        cta: 'Conocer AIMargin',
      },
    },
  },
  {
    slug: 'lapela',
    group: 'validation',
    repository: 'https://lapela.joaovictorsouza.dev',
    content: {
      pt: {
        name: 'Lapela',
        kind: 'Gestão para academias de jiu-jitsu',
        tagline: 'Matrícula, mensalidade, chamada e graduação no mesmo sistema que grava o tatame.',
        audience: 'Para academias de jiu-jitsu e artes marciais, do professor que administra sozinho à academia com recepção.',
        highlights: [
          'Pix e boleto pela conta da própria academia, com baixa automática',
          'Chamada pelo celular, que funciona sem internet e envia depois',
          'Câmera do tatame em piloto, liberada academia por academia',
          'As contratações ainda não abriram: por enquanto há uma lista de espera',
        ],
        cta: 'Entrar na lista do Lapela',
      },
      en: {
        name: 'Lapela',
        kind: 'Jiu-jitsu academy management, Brazil',
        tagline: 'Enrollment, monthly fees, attendance and belt promotion in the same system that records the mat.',
        audience: 'For Brazilian jiu-jitsu and martial arts academies, from the coach who runs everything alone to the academy with a front desk.',
        highlights: [
          'Pix and bank slip payments through the academy own account, reconciled automatically',
          'Attendance on the phone, which works offline and syncs later',
          'Mat camera in pilot, enabled academy by academy',
          'Sign-ups are not open yet: for now there is a waiting list',
        ],
        cta: 'Join the Lapela list',
      },
      es: {
        name: 'Lapela',
        kind: 'Gestión para academias de jiu-jitsu, Brasil',
        tagline: 'Matrícula, mensualidad, asistencia y graduación en el mismo sistema que graba el tatami.',
        audience: 'Para academias de jiu-jitsu y artes marciales de Brasil, del profesor que administra solo a la academia con recepción.',
        highlights: [
          'Pix y boleto por la cuenta de la propia academia, con conciliación automática',
          'Asistencia desde el celular, que funciona sin internet y envía después',
          'Cámara del tatami en piloto, habilitada academia por academia',
          'Las contrataciones todavía no abrieron: por ahora hay una lista de espera',
        ],
        cta: 'Entrar en la lista de Lapela',
      },
    },
  },
  {
    slug: 'cam-fx',
    group: 'free',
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
    group: 'free',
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
    group: 'free',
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
    group: 'free',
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
  return productDefinitions.map(({ slug, group, repository, route, content }) => ({
    slug,
    group,
    ...(content[lang] || content.en),
    external: !route,
    href: route ? localizedPath(route, language) : repository,
  }));
};

export const getProductGroups = (language = 'pt') => {
  const products = getProducts(language);
  return PRODUCT_GROUPS.map((key) => ({
    key,
    products: products.filter((product) => product.group === key),
  })).filter((group) => group.products.length > 0);
};
