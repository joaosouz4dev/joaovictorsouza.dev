import React, { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { ArrowUpRight, ChevronRight, ExternalLink, X } from 'lucide-react';
import Container from '../ui/Container';
import { RevealOnScroll } from '../ui/RevealOnScroll';
import { cn } from '../../lib/cn';

const PROJECTS = (t) => [
  {
    categories: ['sistema', 'app'],
    img: '/assets/images/portfolio/sendeasy.svg',
    title: 'Sendeasy',
    subTitle: `${t('portfolio.words.system')}, ${t('portfolio.words.app')}`,
    headline: t('portfolioCards.sendeasy.headline'),
    pitch: t('portfolioCards.sendeasy.pitch'),
    link: 'https://sendeasy.app/',
    descricao: t('portfolioCards.sendeasy.description'),
    tecnologias: ['React', 'Node.js', 'WhatsApp Cloud API', 'TypeScript'],
  },
  {
    categories: ['app', 'sistema'],
    img: '/assets/images/portfolio/credito-semanal.svg',
    title: 'Crédito Semanal',
    subTitle: `${t('portfolio.words.app')}, ${t('portfolio.words.system')}`,
    headline: t('portfolioCards.creditoSemanal.headline'),
    pitch: t('portfolioCards.creditoSemanal.pitch'),
    link: 'https://app.creditosemanal.com.br/',
    descricao: t('portfolioCards.creditoSemanal.description'),
    tecnologias: ['React Native', 'Node.js', 'TypeScript'],
  },
  {
    categories: ['sistema'],
    img: '/assets/images/portfolio/wppconnect.svg',
    title: 'WppConnect',
    subTitle: t('portfolio.words.system'),
    headline: t('portfolioCards.wppconnect.headline'),
    pitch: t('portfolioCards.wppconnect.pitch'),
    link: 'https://wppconnect.io/',
    descricao: t('portfolio.descriptions.desc7'),
    tecnologias: ['React', 'Node.js', 'JavaScript'],
  },
  {
    categories: ['site', 'app'],
    img: '/assets/images/portfolio/mapp.svg',
    title: 'Mapp Sistemas',
    subTitle: `${t('portfolio.words.site')}, ${t('portfolio.words.app')}`,
    headline: t('portfolioCards.mapp.headline'),
    pitch: t('portfolioCards.mapp.pitch'),
    link: 'https://mappsistemas.com.br/',
    descricao: t('portfolio.descriptions.desc4'),
    tecnologias: ['React Native', 'WordPress', 'PHP', 'JavaScript'],
  },
  {
    categories: ['ecommerce', 'app'],
    img: '/assets/images/portfolio/dujuca.svg',
    title: 'Dujuca',
    subTitle: `${t('portfolio.words.ecommerce')}, ${t('portfolio.words.app')}`,
    headline: t('portfolioCards.dujuca.headline'),
    pitch: t('portfolioCards.dujuca.pitch'),
    link: 'https://dujuca.com/',
    descricao: t('portfolio.descriptions.desc6'),
    tecnologias: ['React', 'React Native', 'WordPress'],
  },
  {
    categories: ['sistema'],
    img: '/assets/images/portfolio/folhetos.svg',
    title: 'Folhetos.app',
    subTitle: t('portfolio.words.system'),
    headline: t('portfolioCards.folhetos.headline'),
    pitch: t('portfolioCards.folhetos.pitch'),
    link: 'https://folhetos.app/',
    descricao: t('portfolio.descriptions.desc5'),
    tecnologias: ['PHP', 'JavaScript', 'HTML', 'CSS'],
  },
];

export function PortfolioGrid() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const trigger = useRef(null);
  const [selected, setSelected] = useState(null);

  const items = useMemo(() => PROJECTS(t), [t]);
  const filters = [
    { key: 'all', label: t('portfolio.words.all') },
    { key: 'site', label: t('portfolio.words.site') },
    { key: 'app', label: t('portfolio.words.app') },
    { key: 'sistema', label: t('portfolio.words.system') },
    { key: 'ecommerce', label: t('portfolio.words.ecommerce') },
  ];
  const filtered = filter === 'all' ? items : items.filter((i) => i.categories.includes(filter));

  return (
    <section
      id="portfolio"
      tabIndex={-1}
      aria-labelledby="portfolio-title"
      className="relative border-y border-border/70 py-9 md:py-14"
    >
      <Container size="lg">
        <RevealOnScroll>
          <div className="mb-5 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2
                id="portfolio-title"
                className="font-display text-h1 font-medium tracking-tight text-balance"
              >
                {t('portfolio.title')}
              </h2>
            </div>
            <div
              role="group"
              aria-label={t('casesPage.filterTitle')}
              className="flex flex-wrap gap-1 sm:gap-2"
            >
              {filters.map((f) => {
                const isActive = filter === f.key;

                return (
                  <button
                    key={f.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(f.key)}
                    className={cn(
                      'min-h-11 rounded-full border px-2 py-2 text-xs font-medium sm:px-4 sm:text-sm transition-colors',
                      isActive
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-border/60 text-muted-foreground hover:border-foreground/20 hover:text-foreground',
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        <p className="sr-only" role="status" aria-atomic="true">
          {t('homeExtra.results')} · {filtered.length} · {filters.find((f) => f.key === filter).label}
        </p>
        <div className="grid grid-cols-1 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.title}
              aria-haspopup="dialog"
              aria-label={item.title + ' · ' + item.headline}
              type="button"
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setSelected(item);
              }}
              className="project-tile group relative isolate grid grid-cols-[28%_minmax(0,1fr)_1rem] items-center gap-3 overflow-hidden rounded-2xl border border-border/60 bg-surface/40 pr-3 text-left transition-colors hover:border-foreground/30 sm:block sm:rounded-3xl sm:p-0"
            >
              <div className="project-art relative min-h-24 self-stretch overflow-hidden sm:min-h-0 sm:aspect-[1/1.1]">
                <img
                  src={item.img}
                  alt=""
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 hidden sm:block bg-gradient-to-t from-background via-background/85 to-background/0" />
                <div className="absolute inset-x-0 top-0 p-5 hidden sm:flex items-start justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-foreground/80 backdrop-blur">
                    {item.subTitle}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/60 text-foreground/80 backdrop-blur transition-colors group-hover:text-foreground">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>

              <div className="project-copy py-3 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-5 xl:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                  {item.title}
                </p>
                <h3 className="font-display text-base sm:text-xl xl:text-2xl font-medium tracking-tight text-balance leading-[1.15]">
                  {item.headline}
                </h3>
                <p className="mt-3 hidden text-sm text-muted-foreground text-balance sm:line-clamp-2">
                  {item.pitch}
                </p>
              </div>
              <ChevronRight size={16} aria-hidden="true" className="text-muted-foreground sm:hidden" />
            </button>
          ))}
        </div>
      </Container>

      {selected && (
        <Modal
          returnFocusRef={trigger}
          label={selected.title}
          onClose={() => setSelected(null)}
          className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-border bg-elevated text-foreground shadow-elevated backdrop:bg-black/70"
        >
          <button
            onClick={() => setSelected(null)}
            aria-label={t('a11y.close')}
            className="absolute right-3 top-3 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/80 bg-surface/80 text-foreground backdrop-blur-xl transition-colors hover:border-foreground/30"
          >
            <X size={16} />
          </button>
          <div className="relative isolate flex min-h-48 items-end overflow-hidden sm:min-h-64">
            <img src={selected.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-elevated via-elevated/80 to-transparent" />
            <div className="relative px-5 pb-4 pt-16 sm:p-8">
              <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-2">
                {selected.title} · {selected.subTitle}
              </p>
              <h3 className="font-display text-h2 font-medium tracking-tight text-balance">
                {selected.headline}
              </h3>
            </div>
          </div>
          <div className="p-5 sm:p-8">
            <p className="text-base text-foreground/90">{selected.pitch}</p>
            <p className="mt-4 text-muted-foreground">{selected.descricao}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {selected.tecnologias.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border/60 bg-surface/40 px-3 py-1 text-xs text-foreground/70"
                >
                  {tech}
                </span>
              ))}
            </div>
            <Button href={selected.link} className="mt-6" rightIcon={<ExternalLink size={14} aria-hidden />}>
              {t('portfolio.btn')}
            </Button>
          </div>
        </Modal>
      )}
    </section>
  );
}

export default PortfolioGrid;
