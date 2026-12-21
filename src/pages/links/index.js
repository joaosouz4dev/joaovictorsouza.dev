import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Cloud,
  FolderKanban,
  Package,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import Seo from '../../components/seo';
import BrandLogo from '../../components/ui/BrandLogo';
import Card from '../../components/ui/Card';
import GradientText from '../../components/ui/GradientText';
import SocialButtons from '../../components/sections/SocialButtons';
import LanguageSwitcher from '../../components/ui/LanguageSwitcher';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { brandSchemas, SITE_URL, WHATSAPP_URL } from '../../config/site';
import { useLocalizedPath } from '../../utils/useLocalizedPath';

const rowClass =
  'group flex min-h-16 w-full items-center gap-4 rounded-2xl border border-border/80 bg-surface/50 px-5 py-4 text-left font-medium tracking-tight backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-surface';

// Cartao de visita digital para a bio das redes: uma coluna, alvos grandes,
// sem menu nem rodape para o visitante nao se perder.
const Links = () => {
  const { t, i18n } = useTranslation();
  const path = useLocalizedPath();

  const pages = [
    { key: 'services', to: path('services'), Icon: Briefcase },
    { key: 'cases', to: path('cases'), Icon: Sparkles },
    { key: 'blog', to: path('blog'), Icon: BookOpen },
    { key: 'products', to: path('products'), Icon: Package },
    { key: 'projects', to: path('projects'), Icon: FolderKanban },
  ];

  return (
    <>
      <Seo
        title={t('linksPage.seoTitle')}
        description={t('linksPage.seoDescription')}
        canonical="/links"
        schema={brandSchemas(String(i18n.resolvedLanguage || 'pt').slice(0, 2), `${SITE_URL}/`)}
      />
      <div className="relative isolate min-h-svh overflow-hidden bg-background text-foreground">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-30" />
        <div className="absolute right-4 top-4 flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle className="size-12" />
        </div>

        <main className="mx-auto flex w-full max-w-md flex-col px-5 pb-12 pt-16 sm:pt-20">
          <header className="text-center">
            <Link to="/" aria-label="JVS Software" className="mx-auto inline-flex min-h-12 items-center">
              <BrandLogo className="h-12 w-24 shrink-0" />
            </Link>
            <p className="mt-6 font-mono text-eyebrow uppercase text-muted-foreground">
              {t('linksPage.eyebrow')}
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tight">
              <GradientText>JVS Software</GradientText>
            </h1>
            <p className="mt-4 text-balance text-base leading-relaxed text-foreground/80">
              {t('linksPage.bio')}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{t('linksPage.founder')}</p>
          </header>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="spectrum-action mt-8 flex min-h-16 w-full items-center gap-4 rounded-2xl px-5 py-4 text-left font-medium tracking-tight transition-transform hover:-translate-y-0.5"
          >
            <MessageSquare size={22} aria-hidden="true" className="shrink-0" />
            <span className="min-w-0">
              <span className="block text-base">{t('linksPage.whatsapp')}</span>
              <span className="block text-xs font-normal opacity-80">{t('linksPage.whatsappHint')}</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" className="ml-auto shrink-0" />
          </a>

          <nav aria-label={t('linksPage.navTitle')} className="mt-4 flex flex-col gap-3">
            {pages.map(({ key, to, Icon }) => (
              <Link key={key} to={to} className={rowClass}>
                <Icon size={20} aria-hidden="true" className="shrink-0 text-muted-foreground group-hover:text-foreground" />
                <span>{t(`linksPage.${key}`)}</span>
                <ArrowUpRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-muted-foreground group-hover:text-foreground" />
              </Link>
            ))}
            <a href="https://cloud.wppconnect.io" target="_blank" rel="noopener noreferrer" className={rowClass}>
              <Cloud size={20} aria-hidden="true" className="shrink-0 text-muted-foreground group-hover:text-foreground" />
              <span>{t('linksPage.cloud')}</span>
              <ArrowUpRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-muted-foreground group-hover:text-foreground" />
            </a>
          </nav>

          <Card className="mt-8 p-5">
            <h2 className="font-mono text-eyebrow uppercase text-muted-foreground">
              {t('linksPage.socialTitle')}
            </h2>
            <SocialButtons className="mt-4" buttonClassName="min-h-12 flex-1 basis-[calc(50%-0.375rem)]" />
          </Card>

          <Link
            to="/"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            {t('linksPage.siteLabel')} · joaovictorsouza.dev <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </main>
      </div>
    </>
  );
};

export default Links;
