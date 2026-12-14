import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ContactChannels from '../../components/sections/ContactChannels';
import './hero.css';
import {
  MessageSquare,
  BrainCircuit,
  Network,
  Sparkles,
  ArrowUpRight,
  MessagesSquare,
  ChevronDown,
} from 'lucide-react';
import { LinkedIn } from '../../components/ui/SocialIcons';
import SiteLayout from '../../components/siteLayout';
import Seo from '../../components/seo';
import Container from '../../components/ui/Container';
import Section from '../../components/ui/Section';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import GradientText from '../../components/ui/GradientText';
import Spotlight from '../../components/ui/Spotlight';
import GlowEffect from '../../components/ui/GlowEffect';
import NoiseTexture from '../../components/ui/NoiseTexture';
import { RevealOnScroll, RevealGroup, RevealItem } from '../../components/ui/RevealOnScroll';
import TiltCard from '../../components/ui/TiltCard';
import MagneticCursor from '../../components/ui/MagneticCursor';
import GlitchText from '../../components/ui/GlitchText';
import PortfolioGrid from '../../components/sections/PortfolioGrid';
import { useLocalizedPath } from '../../utils/useLocalizedPath';

const ANO_INICIAL = 2015;

const homeSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'João Victor Souza',
    url: 'https://joaovictorsouza.dev/',
    sameAs: ['https://www.linkedin.com/in/joaosouz4dev', 'https://github.com/joaosouz4dev'],
    jobTitle: 'Especialista em WhatsApp Cloud API, Meta CAPI e Chatbots com IA',
    knowsAbout: ['WhatsApp Cloud API', 'Meta Pixel', 'Conversions API', 'Chatbots com IA'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'João Victor Souza',
    url: 'https://joaovictorsouza.dev/',
  },
];

// ----------------- Hero -----------------
function Hero() {
  const { t } = useTranslation();
  const path = useLocalizedPath();
  return (
    <section className="portfolio-hero relative isolate flex items-center overflow-hidden pt-24 pb-10 md:pt-28 md:pb-14 lg:pt-32 lg:pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 hero-ambient" />
      <Container size="lg" className="relative">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.12fr_1fr] lg:gap-16 items-center">
          <div className="min-w-0">
            <p className="hero-specialty">{t('homeExtra.heroBadge')}</p>
            <h1 className="hero-name">
              <GlitchText text="João Victor" pixel trigger="hover" className="block" />{' '}
              <span className="hero-signature font-pixel">Souza</span>
            </h1>
            <p className="max-w-[52ch] text-base leading-relaxed text-foreground/80 lg:text-lg">
              {t('homeExtra.heroIntro')}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 md:mt-8">
              <Button
                href="https://wa.me/5531998587817"
                variant="secondary"
                leftIcon={<MessageSquare size={17} aria-hidden="true" />}
                className="spectrum-action min-h-12 h-auto px-5 py-3"
              >
                {t('homeExtra.talkWhatsApp')}
              </Button>
              <Link
                to={path('services')}
                className="inline-flex min-h-12 items-center gap-2 text-sm font-medium hover:underline"
              >
                {t('menu.services')} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <a
              href="#portfolio"
              className="mt-5 hidden min-h-11 items-center gap-2 rounded-md font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground md:inline-flex lg:mt-8"
            >
              <ChevronDown size={16} aria-hidden />
              {t('homeExtra.explore')}
            </a>
          </div>
          <div className="portrait-frame relative mx-auto w-full max-w-md md:mr-0 md:max-w-none">
            <div className="hero-portrait relative overflow-hidden rounded-2xl border border-border/60 lg:rounded-[2rem]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay opacity-30"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 4px)',
                }}
              />
              <div className="relative aspect-[3/2] overflow-hidden md:aspect-[4/5]">
                <img
                  src="/assets/images/new/hero-portrait.webp"
                  alt="João Victor Souza"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  width="1200"
                  height="2150"
                  className="h-full w-full object-cover object-[50%_13%] md:object-[50%_18%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-foreground/10" />
              </div>
              <div className="hero-caption">
                <span>{t('banner.location')}</span>
                <span className="flex items-center gap-2">
                  <i aria-hidden="true" />
                  {t('homeExtra.available')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// ----------------- About resumido -----------------
function AboutSection() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const anos = year - ANO_INICIAL;
  const stats = [
    { value: `${anos}+`, label: t('homeExtra.statYears') },
    { value: '9', label: t('homeExtra.statProjects') },
    { value: '3', label: t('homeExtra.statLanguages') },
  ];
  return (
    <Section id="about" bordered>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <RevealOnScroll>
            <TiltCard className="relative overflow-hidden rounded-3xl">
              <GlowEffect intensity="lg" color="primary" className="-top-10 -left-10 opacity-60" />
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-border/60 bg-surface/40">
                <img
                  src="/assets/images/new/foto.webp"
                  alt="João Victor Souza"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
            </TiltCard>
          </RevealOnScroll>
        </div>
        <div className="md:col-span-7 flex flex-col justify-center">
          <RevealOnScroll>
            <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-4">{t('about.title')}</p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-display text-h1 font-medium tracking-tight text-balance">
              {t('homeExtra.aboutTitleStart')}{' '}
              <GradientText>{t('homeExtra.aboutTitleHighlight')}</GradientText>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mt-6 text-lg text-muted-foreground text-balance">{t('about.description')}</p>
          </RevealOnScroll>
          <RevealGroup className="mt-10 grid grid-cols-3 gap-2 sm:gap-4" stagger={0.08}>
            {stats.map((s) => (
              <RevealItem
                key={s.label}
                className="rounded-2xl border border-border/60 bg-surface/40 p-2.5 sm:p-5 backdrop-blur"
              >
                <div className="font-display text-3xl font-medium tracking-tight">
                  <GradientText>{s.value}</GradientText>
                </div>
                <div className="mt-1 break-words text-xs text-muted-foreground">{s.label}</div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}

// ----------------- Skills (3 cards) -----------------
function SkillsSection() {
  const { t } = useTranslation();
  const cards = [
    { Icon: MessageSquare, key: 'card1', accent: 'from-violet-500 to-fuchsia-500' },
    { Icon: BrainCircuit, key: 'card2', accent: 'from-fuchsia-500 to-cyan-400' },
    { Icon: Network, key: 'card3', accent: 'from-cyan-400 to-violet-500' },
  ];
  return (
    <Section
      eyebrow={t('skills.title')}
      title={
        <>
          {t('homeExtra.skillsTitle')}
          <GradientText>.</GradientText>
        </>
      }
      bordered
    >
      <RevealGroup className="grid grid-cols-1 gap-5 lg:grid-cols-3" stagger={0.1}>
        {cards.map(({ Icon, key, accent }) => (
          <RevealItem key={key}>
            <TiltCard>
              <Card spotlight className="h-full p-8">
                <div
                  className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-glow`}
                >
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight">
                  {t(`skills.${key}.title`)}
                </h3>
                <p className="mt-3 text-muted-foreground">{t(`skills.${key}.description`)}</p>
              </Card>
            </TiltCard>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

// ----------------- Tecnologias -----------------
function Technologies() {
  const { t } = useTranslation();
  const stacks = [
    'TypeScript',
    'React',
    'Next.js',
    'React Native',
    'Node.js',
    'PHP',
    'MongoDB',
    'WhatsApp Cloud API',
    'Meta CAPI',
    'OpenAI',
    'AWS',
    'Webhooks',
  ];
  return (
    <section className="py-8 md:py-10 border-t border-border/40">
      <Container>
        <h2 className="mb-6 text-center font-display text-xl font-medium">{t('homeExtra.stack')}</h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {stacks.map((name) => (
            <li
              key={name}
              className="rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-muted-foreground"
            >
              {name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// ----------------- Experience timeline (scroll storytelling) -----------------
function ExperienceSection() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const anos = year - ANO_INICIAL;

  const timeline = [
    {
      year: '2015',
      title: t('timeline.start.title'),
      description: t('timeline.start.description'),
    },
    {
      year: '2018',
      title: t('timeline.javascript.title'),
      description: t('timeline.javascript.description'),
    },
    {
      year: '2021',
      title: t('timeline.wppconnect.title'),
      description: t('timeline.wppconnect.description'),
    },
    {
      year: '2024',
      title: t('timeline.cloudApi.title'),
      description: t('timeline.cloudApi.description'),
    },
  ];

  return (
    <Section bordered id="experience" innerClassName="relative">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <RevealOnScroll>
              <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-4">
                {t('experiences.since')} {ANO_INICIAL}
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <h2 className="font-display text-h1 font-medium tracking-tight text-balance">
                <GradientText>
                  {anos}+ {t('homeExtra.yearsSuffix')}
                </GradientText>{' '}
                {t('experiences.title')}
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <p className="mt-6 text-muted-foreground text-balance">{t('experiences.description')}</p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.3}>
              <Button
                href="https://www.linkedin.com/in/joaosouz4dev"
                variant="outline"
                size="md"
                leftIcon={<LinkedIn size={16} />}
                className="mt-8"
              >
                LinkedIn
              </Button>
            </RevealOnScroll>
          </div>
        </div>
        <div className="md:col-span-7 space-y-4">
          {timeline.map((it, i) => (
            <RevealOnScroll key={it.year} delay={i * 0.05} preset="up">
              <Card spotlight className="p-6 md:p-8">
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:gap-6">
                  <div className="font-mono text-eyebrow uppercase text-muted-foreground">{it.year}</div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-medium tracking-tight">{it.title}</h3>
                    <p className="mt-2 text-muted-foreground">{it.description}</p>
                  </div>
                </div>
              </Card>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ----------------- CTA / Quote -----------------
function CtaSection() {
  const { t } = useTranslation();
  const path = useLocalizedPath();
  const year = new Date().getFullYear();
  const anos = year - ANO_INICIAL;
  return (
    <section className="relative isolate overflow-hidden py-16 md:py-24 border-t border-border/40">
      <Spotlight fill="rgba(217,70,239,0.25)" />
      <NoiseTexture />
      <Container size="default" className="relative text-center">
        <RevealOnScroll>
          <Badge variant="gradient" withDot>
            {t('quates.badge')}
          </Badge>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <h2 className="mt-6 font-display text-hero font-medium tracking-tight text-balance">
            {t('quates.title').split('?')[0]}
            <GradientText>?</GradientText>
          </h2>
        </RevealOnScroll>
        <RevealOnScroll delay={0.2}>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
            {t('quates.description', { anos })}
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <MagneticCursor>
              <Button
                href="https://wa.me/5531998587817"
                size="lg"
                leftIcon={<MessagesSquare size={18} />}
                rightIcon={<ArrowUpRight size={18} />}
              >
                {t('quates.whatsapp')}
              </Button>
            </MagneticCursor>
            <Button to={path('contact')} variant="outline" size="lg">
              {t('quates.channels')}
            </Button>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}

// ----------------- Home Seo cards -----------------
function HomeSeoCards() {
  const { t } = useTranslation();
  const path = useLocalizedPath();
  const cards = [
    { key: 'whatsapp', to: path('service', 'whatsapp-cloud-api'), icon: <MessageSquare size={20} /> },
    { key: 'meta', to: path('service', 'meta-ads-e-integracoes'), icon: <Sparkles size={20} /> },
    { key: 'blog', to: path('blog'), icon: <BrainCircuit size={20} /> },
    { key: 'cases', to: path('cases'), icon: <Network size={20} /> },
  ];
  return (
    <Section eyebrow={t('homeSeo.title')} title={t('homeSeo.description')} bordered>
      <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
        {cards.map(({ key, to, icon }) => (
          <RevealItem key={key}>
            <Link to={to} className="block h-full">
              <Card spotlight interactive className="h-full p-6">
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-surface/60 text-foreground">
                  {icon}
                </div>
                <h3 className="font-display text-lg font-medium tracking-tight">
                  {t(`homeSeo.cards.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(`homeSeo.cards.${key}.description`)}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-foreground/80">
                  {t(`homeSeo.cards.${key}.cta`)}
                  <ArrowUpRight size={12} />
                </span>
              </Card>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

// ----------------- Contato compacto -----------------
function ContactSection() {
  const { t } = useTranslation();
  return (
    <Section eyebrow={t('menu.contact')} title={t('homeExtra.contactTitle')} align="center" bordered>
      <ContactChannels />
    </Section>
  );
}

const Home = () => {
  const { t } = useTranslation();
  return (
    <SiteLayout>
      <Seo
        title={t('seo.homeTitle')}
        description={t('seo.homeDescription')}
        canonical="/"
        schema={homeSchema}
      />
      <Hero />
      <PortfolioGrid />
      <AboutSection />
      <SkillsSection />
      <Technologies />
      <ExperienceSection />
      <CtaSection />
      <HomeSeoCards />
      <ContactSection />
    </SiteLayout>
  );
};

export default Home;
