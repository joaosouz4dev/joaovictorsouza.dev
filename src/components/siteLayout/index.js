import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, User, Briefcase, FolderKanban, BookOpen, Mail, Sparkles, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';
import LenisProvider from '../ui/LenisProvider';
import ScrollProgress from '../ui/ScrollProgress';
import Dock from '../ui/Dock';
import MobileMenu from '../ui/MobileMenu';
import ThemeToggle from '../ui/ThemeToggle';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import Footer from '../footer/Footer';
import { routeKeyFromPath } from '../../config/routes';
import { useLocalizedPath } from '../../utils/useLocalizedPath';

// A rotulagem do breadcrumb usa a chave logica da rota, entao funciona igual
// para /servicos, /services e /servicios.
const BREADCRUMB_LABEL_KEYS = {
  about: 'menu.about',
  services: 'menu.services',
  cases: 'menu.cases',
  blog: 'menu.blog',
  projects: 'menu.projects',
  contact: 'menu.contact',
};

const NAV_ITEMS = (t, path) => [
  { to: '/', label: t('menu.home'), icon: <Home size={16} /> },
  { to: path('about'), label: t('menu.about'), icon: <User size={16} /> },
  { to: path('services'), label: t('menu.services'), icon: <Briefcase size={16} /> },
  { to: path('cases'), label: t('menu.cases'), icon: <Sparkles size={16} /> },
  { to: path('blog'), label: t('menu.blog'), icon: <BookOpen size={16} /> },
  { to: path('projects'), label: t('menu.projects'), icon: <FolderKanban size={16} /> },
  { to: path('contact'), label: t('menu.contact'), icon: <Mail size={16} /> },
];

const SiteLayout = ({ children }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const path = useLocalizedPath();
  const pathname = location.pathname || '/';
  const navItems = useMemo(() => NAV_ITEMS(t, path), [path, t]);

  const breadcrumbItems = pathname
    .split('/')
    .filter(Boolean)
    .map((segment, index, array) => {
      const href = `/${array.slice(0, index + 1).join('/')}`;
      const routeKey = index === 0 ? routeKeyFromPath(href) : null;
      const labelKey = routeKey && BREADCRUMB_LABEL_KEYS[routeKey];

      return {
        href,
        label:
          (labelKey && t(labelKey)) ||
          decodeURIComponent(segment)
            .replace(/-/g, ' ')
            .replace(/^\w/, (c) => c.toUpperCase()),
      };
    });

  return (
    <LenisProvider>
      <ScrollProgress />
      <div className="relative isolate min-h-screen flex flex-col">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-50 grid-bg opacity-30" />

        <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-background px-5 py-2 lg:top-6 lg:border-0 lg:bg-transparent lg:px-4 lg:py-0">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <Link
              to="/"
              aria-label="João Victor Souza"
              className="inline-flex min-h-12 items-center gap-2 text-sm font-display font-medium tracking-tight lg:min-h-0 lg:rounded-full lg:border lg:border-border/60 lg:bg-surface/70 lg:px-3 lg:py-2 lg:backdrop-blur-2xl"
            >
              <img
                src="/assets/images/Logo.svg"
                alt=""
                aria-hidden="true"
                width="28"
                height="28"
                className="h-7 w-7 object-contain"
              />
              <span>joaovictorsouza.dev</span>
            </Link>

            <div className="hidden lg:block">
              <Dock items={navItems} />
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher className="hidden lg:block" />
              <ThemeToggle className="size-12 lg:size-10" />
              <MobileMenu items={navItems} className="lg:hidden" />
            </div>
          </div>
        </header>

        <main className="relative flex-1">
          {pathname !== '/' && breadcrumbItems.length > 0 && (
            <Container size="lg" className="pt-20 md:pt-32">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 break-words text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground">
                <Link to="/" className="hover:text-foreground transition-colors">
                  {t('menu.home')}
                </Link>
                {breadcrumbItems.map((item, i) => (
                  <React.Fragment key={`${item.href}-${i}`}>
                    <ChevronRight size={12} className="text-foreground/30" />
                    <Link to={item.href} className="hover:text-foreground transition-colors">
                      {item.label}
                    </Link>
                  </React.Fragment>
                ))}
              </nav>
            </Container>
          )}
          {children}
        </main>

        <Footer />
      </div>
    </LenisProvider>
  );
};

export default SiteLayout;
