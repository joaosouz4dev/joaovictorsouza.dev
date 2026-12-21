import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, User, Briefcase, FolderKanban, BookOpen, Mail, Package, Sparkles } from 'lucide-react';
import Container from '../ui/Container';
import BrandLogo from '../ui/BrandLogo';
import LenisProvider from '../ui/LenisProvider';
import ScrollProgress from '../ui/ScrollProgress';
import Dock from '../ui/Dock';
import MobileMenu from '../ui/MobileMenu';
import ThemeToggle from '../ui/ThemeToggle';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import Footer from '../footer/Footer';
import { useLocalizedPath } from '../../utils/useLocalizedPath';

const NAV_ITEMS = (t, path) => [
  { to: '/', label: t('menu.home'), icon: <Home size={16} /> },
  { to: path('about'), label: t('menu.about'), icon: <User size={16} /> },
  { to: path('services'), label: t('menu.services'), icon: <Briefcase size={16} /> },
  { to: path('cases'), label: t('menu.cases'), icon: <Sparkles size={16} /> },
  { to: path('blog'), label: t('menu.blog'), icon: <BookOpen size={16} /> },
  { to: path('projects'), label: t('menu.projects'), icon: <FolderKanban size={16} /> },
  { to: path('products'), label: t('menu.products'), icon: <Package size={16} /> },
  { to: path('contact'), label: t('menu.contact'), icon: <Mail size={16} /> },
];

const SiteLayout = ({ children }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const path = useLocalizedPath();
  const pathname = location.pathname || '/';
  const navItems = useMemo(() => NAV_ITEMS(t, path), [path, t]);

  return (
    <LenisProvider>
      <ScrollProgress />
      <div className="relative isolate min-h-screen flex flex-col">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-50 grid-bg opacity-30" />

        <a href="#main-content" className="fixed top-2 left-4 z-[70] -translate-y-[150%] rounded-lg bg-foreground px-4 py-3 text-background focus:translate-y-0">
          {t('shell.skip')}
        </a>
        <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 py-2 backdrop-blur-xl lg:py-3.5">
          <Container size="lg" className="flex items-center justify-between gap-3">
            <Link
              to="/"
              aria-label={`João Victor Souza · ${t('menu.home')}`}
              className="inline-flex min-h-12 items-center"
            >
              <BrandLogo className="h-10 w-20 shrink-0" />
            </Link>

            <div className="hidden lg:block">
              <Dock items={navItems} />
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher className="hidden lg:block" />
              <ThemeToggle className="size-12 lg:size-11" />
              <MobileMenu items={navItems} className="lg:hidden" />
            </div>
          </Container>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className={pathname === '/' ? 'relative flex-1' : 'relative flex-1 pt-20 lg:pt-24'}
        >
          {children}
        </main>

        <Footer />
      </div>
    </LenisProvider>
  );
};

export default SiteLayout;
