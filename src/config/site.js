// Dados de marca e redes oficiais, compartilhados por rodape, home, sobre,
// pagina /links e dados estruturados. Sem JSX: tambem e lido pelo prerender.

export const SITE_URL = 'https://joaovictorsouza.dev';
export const WHATSAPP_URL = 'https://wa.me/5531998587817';
export const BRAND_NAME = 'JVS Software';
export const FOUNDER_NAME = 'João Victor Souza';

// key e o sufixo da chave de traducao (layout.social.<key>) e do id do icone.
export const SOCIAL_LINKS = [
  { key: 'instagram', href: 'https://www.instagram.com/jvs.software/' },
  { key: 'facebook', href: 'https://www.facebook.com/jvs.software' },
  { key: 'youtube', href: 'https://www.youtube.com/@joaosouz4dev' },
  { key: 'linkedin', href: 'https://www.linkedin.com/in/joaosouz4dev/' },
  { key: 'github', href: 'https://github.com/joaosouz4dev' },
];

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#person`;

const ORGANIZATION_DESCRIPTION = {
  pt: 'Software sob medida para empresas. Sites, apps, automações e integrações com IA.',
  en: 'Custom software for businesses. Websites, apps, automations and AI integrations.',
  es: 'Software a medida para empresas. Sitios, apps, automatizaciones e integraciones con IA.',
};

const FOUNDER_JOB_TITLE = {
  pt: 'Fundador da JVS Software e desenvolvedor',
  en: 'Founder of JVS Software and software developer',
  es: 'Fundador de JVS Software y desarrollador',
};

// Organization (JVS Software) e Person (fundador) ligados por @id.
export const brandSchemas = (language = 'pt', personUrl = `${SITE_URL}/`) => [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: BRAND_NAME,
    url: `${SITE_URL}/`,
    description: ORGANIZATION_DESCRIPTION[language] || ORGANIZATION_DESCRIPTION.pt,
    foundingDate: '2021',
    founder: { '@id': PERSON_ID },
    sameAs: SOCIAL_LINKS.map(({ href }) => href),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: FOUNDER_NAME,
    url: personUrl,
    jobTitle: FOUNDER_JOB_TITLE[language] || FOUNDER_JOB_TITLE.pt,
    worksFor: { '@id': ORGANIZATION_ID },
    sameAs: [
      'https://www.linkedin.com/in/joaosouz4dev/',
      'https://github.com/joaosouz4dev',
      'https://www.youtube.com/@joaosouz4dev',
    ],
    knowsAbout: ['WhatsApp Cloud API', 'Meta Pixel', 'Conversions API', 'Chatbots com IA'],
  },
];
