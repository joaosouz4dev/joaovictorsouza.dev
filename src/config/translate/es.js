const es = {
  routeLoad: {
    loading: 'Cargando página…',
    title: 'No se pudo abrir esta página.',
    description: 'Comprueba tu conexión e intenta cargar la página de nuevo.',
    retry: 'Volver a intentar',
  },
  menu: {
    home: 'Inicio',
    about: 'Sobre mí',
    services: 'Servicios',
    cases: 'Casos',
    blog: 'Blog',
    projects: 'Proyectos',
    skills: 'Habilidades',
    experiences: 'Experiencias',
    portfolio: 'Portafolio',
    contact: 'Contactos',
    links: 'Enlaces',
    products: 'Productos',
  },
  layout: {
    footer: {
      description:
        'Software a medida para empresas. Sitios, apps, automatizaciones e integraciones con IA, con João Victor Souza como fundador y desarrollador.',
      cta: 'Hablar sobre el proyecto',
      quickNav: 'Navegación rápida',
      mainGuide: 'Guía técnica principal',
      viewAllCases: 'Ver todos los casos',
      specialties: 'Especialidades',
      latestPosts: 'Últimos posts',
      whatsappDirect: 'WhatsApp directo',
    },
    social: {
      github: 'Abrir GitHub de Joao Victor Souza',
      linkedin: 'Abrir LinkedIn de Joao Victor Souza',
      instagram: 'Abrir Instagram de JVS Software',
      facebook: 'Abrir Facebook de JVS Software',
      youtube: 'Abrir YouTube de João Victor Souza',
    },
  },
  banner: {
    title: 'Hola, ¿Todo bien?',
    profession: 'Desarrollador de Software',
    location: 'Minas Gerais, Brasil',
  },
  about: {
    title: 'Sobre Mí',
    description:
      'Soy el fundador de JVS Software y sigo programando. JVS hace software a medida para empresas: sitios, apps, automatizaciones e integraciones con IA, con atención especial a WhatsApp, Meta y sistemas que necesitan conversar entre sí.',
  },
  skills: {
    title: '¿Qué sé hacer?',
    card1: {
      title: 'Diseño UI/UX',
      description:
        'Estudié artes durante años y luego me enfoqué en el Diseño de Interfaces. Creo sitios web, identidades visuales, diseño gráfico y comunicación visual siguiendo conceptos de diseño, gestalt y teorías del color.',
    },
    card2: {
      title: 'Desarrollo Web',
      description:
        'Puedo desarrollar sitios web de manera rápida y segura, aplicando siempre las mejores prácticas y dándoles un aspecto moderno. ¡Sitios, sistemas y más serán únicos!',
    },
    card3: {
      title: 'Desarrollo de Apps',
      description:
        'Creo aplicaciones utilizando desarrollo multiplataforma con el framework React-Native, mantenido por Facebook, exportándolas a las principales plataformas del mercado.',
    },
    title2: 'Habilidades Técnicas',
    title3: 'Habilidades Profesionales',
    words: {
      communication: 'Comunicación',
      teamwork: 'Trabajo en Equipo',
      management: 'Gestión de Proyectos',
      proactivity: 'Proactividad',
    },
  },
  experiences: {
    since: 'Desde',
    title: 'trabajando con desarrollo',
    description: 'Consulta mi LinkedIn para obtener más información sobre mi experiencia profesional.',
  },
  portfolio: {
    title: 'Portafolio reciente',
    words: {
      all: 'Todos',
      site: 'Sitio Web',
      app: 'App',
      system: 'Sistema',
      ecommerce: 'E-Commerce',
    },
    btn: 'Ver más',
    descriptions: {
      desc1: `Sitio único para fotógrafos, mostrando fotos de eventos y recibiendo contactos de posibles clientes.`,
      desc2: `La plataforma de gestión completa para empresas de energía solar facilita desde el primer contacto con el cliente hasta el posventa. Permite un mayor control sobre las etapas del proyecto: captación de clientes, instalación de paneles solares y seguimiento posventa.`,
      desc3: `Sitio único para empresas que instalan sistemas de energía fotovoltaica.`,
      desc4: `Sitio completo con blog, desarrollado para una empresa que vende su sistema web y aplicaciones a usuarios.`,
      desc5: `Sistema web para que las empresas muestren ofertas online.`,
      desc6: `E-Commerce y app creados para una empresa que vende productos online.`,
      desc7: `Proyecto de código abierto creado para facilitar la manipulación de WhatsApp Web, permitiendo la creación de chatbots, chats de comunicación y más.`,
      desc8: `Sistema y app enfocados en médicos y unidades de salud, ofreciendo varios productos.`,
      desc9: `E-Commerce creado para una empresa que vende productos online.`,
    },
  },
  quates: {
    title: '¿Trabajamos juntos?',
    description:
      'Desarrollador, diseñador y proactivo. Con {{anos}} años programando, João Victor Souza hace de la programación profesión y pasión.',
    badge: 'Disponible para proyectos',
    whatsapp: 'WhatsApp directo',
    channels: 'Ver todos los canales',
  },
  homeSeo: {
    title: 'Especialidades y Contenido Técnico',
    description:
      'Páginas enfocadas en servicios, casos y artículos para integración de Meta, WhatsApp e IA.',
    cards: {
      whatsapp: {
        title: 'Servicio WhatsApp Cloud API',
        description: 'Webhooks, plantillas, colas y handoff humano.',
        cta: 'Abrir página',
      },
      meta: {
        title: 'Servicio Meta Pixel + CAPI',
        description: 'Medición server-side con deduplicación de eventos.',
        cta: 'Abrir página',
      },
      blog: {
        title: 'Blog técnico',
        description: 'Guías prácticas de arquitectura, integraciones e IA.',
        cta: 'Leer artículos',
      },
      cases: {
        title: 'Casos',
        description: 'Estudios de caso con soluciones y aprendizajes.',
        cta: 'Ver casos',
      },
    },
  },
  aboutPage: {
    seoTitle: 'Sobre JVS Software y João Victor Souza',
    seoDescription:
      'JVS Software hace software a medida para empresas. João Victor Souza, fundador y desarrollador, trabaja con sitios, apps, automatizaciones e integraciones con IA.',
    heroTitle: 'JVS Software: software a medida para tu empresa',
    heroDescription:
      'Soy João Victor Souza, fundador de JVS Software y desarrollador. JVS entrega sitios, apps, automatizaciones e integraciones con IA, con experiencia en backend, WhatsApp Cloud API y Meta CAPI.',
    specialtiesTitle: 'Especialidades',
    specialties: [
      'WhatsApp Business Platform / Cloud API',
      'Meta Pixel + Conversions API (CAPI)',
      'Chatbots con IA (RAG, enrutamiento, handoff)',
      'Integración CRM/ERP y automatización de procesos',
    ],
    stackTitle: 'Stack técnico',
    stack: [
      'Java, Spring Boot, Node.js, TypeScript',
      'React, APIs REST, Webhooks',
      'AWS, observabilidad y buenas prácticas de despliegue',
      'MySQL y modelado orientado al negocio',
    ],
    processTitle: 'Como conduzco proyectos',
    process: [
      'Diagnostico tecnico del escenario actual y objetivos de negocio.',
      'Plan de implementacion por fases con prioridades claras.',
      'Entrega incremental con pruebas y monitoreo.',
      'Acompanamiento post go-live para estabilizacion.',
    ],
    principlesTitle: 'Principios de trabajo',
    principles: [
      'Arquitectura simple, robusta y documentada.',
      'Datos confiables para decisiones operativas.',
      'Automatizacion con fallback y control de riesgo.',
      'Comunicacion directa enfocada en resultados.',
    ],
    ctaTitle: 'Quieres evolucionar tu operacion con base tecnica fuerte?',
    ctaDescription:
      'Si ya tienes un desafio claro o quieres mapear oportunidades, puedo ayudar con un diagnostico objetivo.',
    ctaButton: 'Hablar sobre el proyecto',
    socialTitle: 'Sigue a JVS Software en las redes',
  },
  linksPage: {
    bio: 'Software a medida para empresas. Sitios, apps, automatizaciones e integraciones con IA.',
    seoTitle: 'Enlaces | JVS Software',
    seoDescription: 'Software a medida para empresas. Sitios, apps, automatizaciones e integraciones con IA. Habla por WhatsApp, mira servicios, casos y las redes de JVS Software.',
    eyebrow: 'Tarjeta de presentación digital',
    founder: 'Fundador: João Victor Souza',
    whatsapp: 'Hablar por WhatsApp',
    whatsappHint: 'Respuesta directa, sin formulario',
    services: 'Servicios',
    cases: 'Casos',
    blog: 'Blog',
    projects: 'Proyectos',
    products: 'Productos',
    cloud: 'WPPConnect Cloud: API de WhatsApp gestionada',
    socialTitle: 'Redes',
    siteLabel: 'Ver el sitio completo',
    navTitle: 'Conoce el trabajo',
  },
  servicesPage: {
    seoTitle: 'Servicios de Integración WhatsApp, Meta e IA | Joao Victor Souza',
    seoDescription:
      'Servicios de integración de WhatsApp Cloud API, Meta Pixel/CAPI, chatbots con IA y automatización de procesos orientados a resultados.',
    seoKeywords:
      'servicios whatsapp cloud api, meta capi, chatbot ia, automatizacion integraciones',
    whatsappInterest: '¡Hola! Estoy interesado en {{service}}.',
    heroTitle: 'Soluciones técnicas para crecimiento y operación digital',
    heroDescription:
      'Actúo en la implementación de integraciones y automatizaciones con foco en desempeño operativo, confiabilidad de datos y aumento de conversión.',
    viewDetails: 'Ver detalles',
    talkOnWhatsapp: 'Hablar por WhatsApp',
  },
  servicePage: {
    notFoundSeoTitle: 'Servicio no encontrado | Joao Victor Souza',
    notFoundSeoDescription: 'La página de servicio solicitada no fue encontrada.',
    notFoundTitle: 'Servicio no encontrado',
    notFoundDescription: 'Este servicio no existe. Vuelve a la página de',
    kicker: 'Servicio',
    howItWorks: 'Cómo funciona',
    deliverables: 'Qué entrego',
    faq: 'FAQ',
    readyTitle: '¿Listo para implementar?',
    readyDescription:
      'Si quieres evolucionar tu operación con una arquitectura robusta, ponte en contacto para un diagnóstico técnico.',
    requestDiagnosis: 'Solicitar diagnóstico',
  },
  casesPage: {
    seoTitle: 'Casos de WhatsApp, Meta CAPI e IA | Joao Victor Souza',
    seoDescription:
      'Estudios de caso con arquitectura, stack y aprendizajes en proyectos de integración, medición y chatbots con IA.',
    schemaName: 'Casos de Integraciones e IA',
    heroTitle: 'Casos técnicos enfocados en resultado operativo',
    heroDescription:
      'Cada caso describe contexto, solución técnica y aprendizajes reutilizables en nuevos proyectos.',
    filterTitle: 'Filtrar por categoría',
    allFilter: 'Todos',
    categoryLabel: 'Categoría',
    demoLabel: 'Demo',
    viewFullCase: 'Ver caso completo',
  },
  casePage: {
    notFoundSeoTitle: 'Caso no encontrado | Joao Victor Souza',
    notFoundSeoDescription: 'La página de caso solicitada no fue encontrada.',
    notFoundTitle: 'Caso no encontrado',
    notFoundDescription: 'Vuelve a',
    notFoundDescriptionEnd: 'para ver otros proyectos.',
    kicker: 'Caso',
    scenarioTitle: 'Escenario',
    solutionTitle: 'Solución implementada',
    resultsTitle: 'Resultados observados',
    stackTitle: 'Stack técnico',
    demoLabel: 'Demo',
    repositoryLabel: 'Repositorio',
    cta: 'Quiero un proyecto similar',
  },
  blogPage: {
    schemaName: 'Blog técnico de integraciones e IA',
    schemaDescription:
      'Contenidos sobre WhatsApp Cloud API, Meta CAPI, chatbots con IA y arquitectura de integraciones.',
    seoTitle: 'Blog: WhatsApp API, Meta CAPI y Chatbots IA | Joao Victor Souza',
    seoDescription:
      'Artículos técnicos sobre integraciones de WhatsApp Cloud API, Meta Pixel/CAPI, chatbots con IA, arquitectura y performance.',
    heroTitle: 'Contenido técnico para escalar atención, datos y conversión',
    heroDescription:
      'Publicaciones orientadas a implementación real en backend, integraciones y automatización con IA.',
    readArticle: 'Leer artículo',
    upcomingTitle: 'Próximos artículos del calendario editorial',
  },
  blogPostPage: {
    notFoundSeoTitle: 'Artículo no encontrado | Joao Victor Souza',
    notFoundSeoDescription: 'El artículo solicitado no fue encontrado.',
    notFoundTitle: 'Artículo no encontrado',
    notFoundDescription: 'Vuelve a',
    notFoundDescriptionEnd: 'y consulta los contenidos publicados.',
    kicker: 'Artículo',
    metaPrefix: 'Publicado en',
    metaCategory: 'Categoría',
    metaReadTime: 'Tiempo de lectura',
    faqTitle: 'Preguntas frecuentes',
    repoLabel: 'Repositorio del artículo',
    relatedLinksTitle: 'Links internos recomendados',
  },
  productsPage: {
    schemaName: 'Productos de JVS Software',
    seoTitle: 'Productos | JVS Software',
    seoDescription:
      'Productos de JVS Software: WPPConnect Cloud, JVS Clínicas y JVS Sites, productos nuevos en validación como PisoCerto y GlosaZero, y apps gratuitas como CamFX y Lume Piano.',
    heroTitle: 'Productos propios de JVS Software',
    heroDescription:
      'Servicios por suscripción, productos nuevos en validación y apps gratuitas. Todo hecho con el mismo cuidado que los proyectos para clientes.',
    highlightsLabel: 'Destacados',
    groups: {
      services: {
        title: 'Servicios y suscripciones',
        description: 'Lo que JVS Software vende y mantiene en línea.',
      },
      validation: {
        title: 'En validación',
        description:
          'Productos nuevos, en línea para las primeras pruebas. Todavía estamos hablando con los primeros clientes, así que precio y alcance pueden cambiar.',
      },
      free: {
        title: 'Gratuitos',
        description: 'Apps pequeñas que hicimos para uso propio y dejamos abiertas para quien quiera usarlas.',
      },
    },
    ctaTitle: '¿Necesitas algo a medida?',
    ctaDescription:
      'Si ninguno de estos resuelve tu caso, JVS Software desarrolla sitios, apps, automatizaciones e integraciones con IA para tu empresa.',
    ctaButton: 'Hablar por WhatsApp',
  },
  projectsPage: {
    schemaName: 'Proyectos técnicos',
    seoTitle: 'Proyectos de Integración, WhatsApp e IA | Joao Victor Souza',
    seoDescription:
      'Proyectos técnicos con foco en integración de APIs, WhatsApp Cloud API, Meta CAPI y chatbots con IA.',
    heroTitle: 'Implementaciones y experimentos técnicos',
    heroDescription:
      'Colección de proyectos orientados a integración, automatización y arquitectura escalable.',
    viewProject: 'Ver proyecto',
  },
  projectPage: {
    notFoundSeoTitle: 'Proyecto no encontrado | Joao Victor Souza',
    notFoundSeoDescription: 'Proyecto no encontrado.',
    notFoundTitle: 'Proyecto no encontrado',
    notFoundDescription: 'Vuelve a',
    kicker: 'Proyecto',
    stackTitle: 'Stack',
    repositoryTitle: 'Repositorio',
    cta: 'Hablar sobre una implementación similar',
  },
  contactPage: {
    seoTitle: 'Contacto | Integraciones WhatsApp, Meta e IA',
    seoDescription:
      'Habla con Joao Victor Souza para proyectos de WhatsApp Cloud API, Meta CAPI, chatbots con IA y automatización de integraciones.',
    heroTitle: 'Vamos a diseñar tu arquitectura de integración',
    heroDescription:
      'Comparte tu contexto técnico y objetivo de negocio para recibir un diagnóstico inicial.',
    emailTitle: 'Email',
    linkedinTitle: 'LinkedIn',
    whatsappTitle: 'WhatsApp',
    linkedinAria: 'Abrir perfil en LinkedIn',
    whatsappAria: 'Abrir contacto rápido en WhatsApp',
    whatsappCta: 'Abrir contacto rápido',
    scopeTitle: 'Tipos de proyecto que atiendo',
    scopeItems: [
      'WhatsApp Cloud API y automatizacion de atencion.',
      'Meta Pixel + CAPI con calidad de medicion.',
      'Integraciones CRM/ERP y flujos operativos.',
      'Chatbots con IA y handoff humano.',
    ],
    responseTitle: 'Como funciona el primer contacto',
    responseItems: [
      'Revision del contexto tecnico y objetivo de negocio.',
      'Respuesta inicial con direccion de arquitectura y proximos pasos.',
      'Definicion del alcance inicial para empezar rapido.',
    ],
    finalCtaTitle: 'Listo para sacar tu proyecto del papel?',
    finalCtaDescription:
      'Escribeme por WhatsApp para alinear prioridad tecnica, plazo y estrategia de ejecucion.',
    finalCtaButton: 'Iniciar conversacion en WhatsApp',
  },
  contact: {
    title: 'Mis Contactos',
    address: {
      title: 'Dirección',
      description: 'Minas Gerais, Brasil',
    },
    email: {
      title: 'Email',
    },
    phone: {
      title: 'Teléfono',
    },
  },
  whatsapp: {
    title: 'Enviar Mensaje WhatsApp Sin Salvar Contacto',
    phonePlaceholder: 'Número de teléfono (con código de país)',
    messagePlaceholder: 'Escribe tu mensaje aquí...',
    sendButton: 'Enviar Mensaje',
    redirecting: 'Redirigiendo...',
    formIntroStart: 'Genera un enlace',
    formIntroEnd: 'para iniciar una conversación sin guardar el contacto.',
    phoneLabel: 'Teléfono',
    messageLabel: 'Mensaje',
    redirectingHint: 'Serás redirigido en unos instantes.',
    pageEyebrow: 'Herramienta',
    pageTitle: 'Generador de enlaces wa.me',
    pageDescription:
      'Pega el número con código de país y área y escribe un mensaje inicial. Generamos un enlace de WhatsApp listo para abrir.',
  },
  homeExtra: {
    explore: 'Ver portafolio',
    results: 'Proyectos mostrados',
    stack: 'Tecnologías',
    heroIntro:
      'Soy João Victor Souza, fundador de JVS Software. Desarrollo sitios, apps, automatizaciones e integraciones con IA a medida para empresas.',
    talkWhatsApp: 'Hablar por WhatsApp',
    heroBadge: 'JVS Software · Software a medida',
    heroProfessionSuffix:
      'Ingeniería de integraciones WhatsApp Cloud API, Meta CAPI y chatbots con IA.',
    available: 'Disponible',
    scroll: 'Desplazar',
    statYears: 'años programando',
    statProjects: 'proyectos entregados',
    statLanguages: 'idiomas',
    aboutTitleStart: 'Ingeniería de integraciones para',
    aboutTitleHighlight: 'operación y crecimiento.',
    skillsTitle: 'Lo que construyo',
    yearsSuffix: 'años',
    contactTitle: 'Hablemos.',
    open: 'Abrir',
  },
  timeline: {
    start: {
      title: 'Inicio en la programación',
      description: 'Primeros proyectos con PHP, WordPress y front-end.',
    },
    javascript: {
      title: 'Stack JavaScript moderna',
      description: 'React, Node.js, integración de APIs y arquitectura backend.',
    },
    wppconnect: {
      title: 'WppConnect y WhatsApp',
      description: 'Contribución open source que impulsó la experiencia en WhatsApp.',
    },
    cloudApi: {
      title: 'Cloud API + Meta CAPI + IA',
      description: 'Enfoque en integraciones premium, chatbots con IA y Meta Conversions API.',
    },
  },
  notFound: {
    seoTitle: '404 | Página no encontrada',
    seoDescription: 'Página no encontrada.',
    eyebrow: 'Error 404',
    description: 'Esta página no existe. Puede que se haya movido o que el enlace esté desactualizado.',
    backHome: 'Volver al inicio',
    contact: 'Hablar conmigo',
  },
  privacy: {
    seoTitle: 'Política de Privacidad',
    seoDescription:
      'Política de privacidad de las apps y juegos de João Victor Souza: no se recopila, envía ni comparte ningún dato personal.',
    eyebrow: 'Privacidad',
    title: 'Política de Privacidad',
    description: 'Lo que las apps recopilan (nada) y lo que queda guardado solo en tu dispositivo.',
    appFallback: 'esta app',
    updatedLabel: 'Última actualización:',
    updatedDate: '6 de noviembre de 2026',
    intro:
      'Esta política se aplica a {{app}}, publicada por João Victor Souza. La app fue hecha para funcionar sin recopilar ninguna información de quien la usa.',
    collectTitle: 'Qué recopila la app',
    collectText:
      'Nada. La app no recopila, no envía y no comparte datos personales ni datos de uso. No pide nombre, edad, correo, foto, ubicación ni ninguna otra información.',
    deviceTitle: 'Qué se guarda en el dispositivo',
    deviceText:
      'Para que puedas continuar donde lo dejaste, la app puede guardar en el propio dispositivo el progreso y las preferencias (por ejemplo, avance, logros y ajustes de sonido). Esta información:',
    deviceItems: [
      'nunca sale del dispositivo;',
      'no está vinculada a ninguna persona ni cuenta;',
      'se borra al desinstalar la app o al borrar los datos de la app en los ajustes del dispositivo.',
    ],
    networkTitle: 'Internet, anuncios y compras',
    networkItems: [
      'La app funciona sin internet y no se conecta a servidores.',
      'No tiene anuncios.',
      'No tiene compras dentro de la app.',
      'No tiene chat, redes sociales ni enlaces fuera de la app.',
      'No usa herramientas de análisis, rastreo ni publicidad de terceros.',
    ],
    permissionsTitle: 'Permisos',
    permissionsText:
      'La app no pide ningún permiso especial del dispositivo (cámara, micrófono, ubicación, contactos ni archivos).',
    childrenTitle: 'Niños',
    childrenText:
      'Como no se recopila ningún dato, la app puede ser usada por niños sin que se trate ninguna información suya. Cuando hay un área de ajustes para padres, está protegida por un pequeño desafío para adultos, para que el niño no cambie nada sin querer.',
    changesTitle: 'Cambios en esta política',
    changesText:
      'Si esta política cambia, la nueva versión se publicará en esta misma dirección, con la fecha actualizada.',
    contactTitle: 'Contacto',
    contactText: 'Las dudas sobre esta política pueden enviarse a',
  },
  portfolioCards: {
    sendeasy: {
      headline: 'Atención 24/7 que vende sola',
      pitch: 'Plataforma con WhatsApp Cloud API, chatbot con IA y handoff humano.',
      description:
        'Plataforma de envío automatizado de mensajes por WhatsApp con integración Cloud API, flujos, plantillas y chatbot con IA.',
    },
    creditoSemanal: {
      headline: 'Crédito instantáneo directo al PIX',
      pitch: 'Aprobación al instante, hasta 4 cuotas y sin tarjeta.',
      description:
        'Aplicación para solicitar y gestionar crédito semanal con onboarding digital e integración financiera.',
    },
    wppconnect: {
      headline: 'Open source adoptado por la comunidad dev',
      pitch: 'Librería Node.js para automatización de WhatsApp con más de 10k estrellas en GitHub.',
    },
    mapp: {
      headline: 'Operación de entregas en tiempo real',
      pitch: 'Plataforma usada por más de 300 empresas para ruteo y gestión de flota.',
    },
    dujuca: {
      headline: 'E-commerce que escala campañas',
      pitch: 'Tienda online y app con checkout en 12 cuotas y promociones automáticas integradas.',
    },
    folhetos: {
      headline: 'Menú digital con pedidos por WhatsApp',
      pitch: 'Sistema de pedidos integrado con WhatsApp para restaurantes y mercados.',
    },
  },
  seo: {
    homeTitle: 'JVS Software | Software a medida, automatización e IA para empresas',
    homeDescription:
      'Software a medida para empresas: sitios web, apps, automatizaciones e integraciones con IA. JVS Software, fundada por João Victor Souza, desarrollador.',
    whatsappToolTitle: 'Generador de enlaces WhatsApp | João Victor Souza',
    whatsappToolDescription: 'Herramienta utilitaria para iniciar una conversación en WhatsApp.',
    whatsappRedirectTitle: 'Redirigiendo a WhatsApp | João Victor Souza',
    whatsappRedirectDescription: 'Página utilitaria de redirección a WhatsApp.',
    projectSuffix: 'Proyecto técnico',
    matrixTitle: 'Matrix Demo | João Victor Souza',
    matrixDescription: 'Página utilitaria visual.',
    avatarLabTitle: 'Avatar Lab | João Victor Souza',
    avatarLabDescription: 'Experimento visual: avatar holográfico generado a partir de una foto, con síntesis de voz en el navegador.',
  },
  avatarLab: {
    eyebrow: 'Experimento visual',
    title: 'Avatar Lab',
    uploadLabel: 'Foto',
    uploadButton: 'Subir foto',
    resetButton: 'Quitar',
    uploadHint: 'Procesado 100% en tu navegador. Nada se envía a un servidor.',
    cameraButton: 'Usar cámara',
    snapshotButton: 'Capturar foto',
    stopCameraButton: 'Cerrar cámara',
    cameraDenied: 'No se pudo acceder a la cámara. Verifica los permisos del navegador.',
    voiceLabel: 'Síntesis de voz',
    otherVoices: 'Otras',
    textPlaceholder: 'Escribe un texto para que el avatar hable...',
    speakButton: 'Hablar',
    stopButton: 'Detener',
    unsupported: 'Tu navegador no soporta la Web Speech API.',
    telemetryLabel: 'Telemetría',
    statusIdle: 'ESPERANDO ENTRADA',
    statusScanning: 'ESCANEANDO...',
    statusOnline: 'EN LÍNEA',
    statusLive: 'CÁMARA EN VIVO',
    statusSpeaking: 'HABLANDO',
    statusNoFace: 'ROSTRO NO DETECTADO',
    statusError: 'FALLO AL CARGAR EL MODELO',
    emptyState: 'Sube una foto o usa la cámara para materializar el rostro en la nube de puntos',
    disclaimer: 'Efecto visual generado localmente. Sin IA generativa, sin recolección de datos.',
  },
  a11y: {
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    close: 'Cerrar',
    mainNav: 'Navegación principal',
    selectLanguage: 'Seleccionar idioma',
    lightMode: 'Activar modo claro',
    darkMode: 'Activar modo oscuro',
  },
};

export default es;
