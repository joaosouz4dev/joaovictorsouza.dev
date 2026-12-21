import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { languageFromPath, SUPPORTED_LANGUAGES, uniquePathsFor } from '../config/routes';

// Fontes importadas via JS (nao via @import no CSS) para que o Vite resolva os
// url() relativos e hasheie os woff2. Com o pipeline do Tailwind v4, o @import
// no globals.css deixava esses caminhos sem resolver, gerando 404 em producao.
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource-variable/space-grotesk';
import '@fontsource/press-start-2p/latin-400.css';
import '@fontsource/vt323/latin-400.css';

import '../styles/globals.css';

import Home from '../pages/home';
import RouteLoadBoundary from './RouteLoadBoundary';
import { Analytics } from '@vercel/analytics/react';

const Matrix = lazy(() => import('../pages/matrix'));
const AvatarLab = lazy(() => import('../pages/avatar-lab'));
const Piano = lazy(() => import('../pages/piano'));
const NotFound = lazy(() => import('../pages/404'));
const Wpp = lazy(() => import('../pages/wpp'));
const Privacidade = lazy(() => import('../pages/privacidade'));
const Sobre = lazy(() => import('../pages/sobre'));
const Servicos = lazy(() => import('../pages/servicos'));
const Servico = lazy(() => import('../pages/servico'));
const Cases = lazy(() => import('../pages/cases'));
const Case = lazy(() => import('../pages/case'));
const Blog = lazy(() => import('../pages/blog'));
const BlogPost = lazy(() => import('../pages/blog-post'));
const Projetos = lazy(() => import('../pages/projetos'));
const Projeto = lazy(() => import('../pages/projeto'));
const Produtos = lazy(() => import('../pages/produtos'));
const Contato = lazy(() => import('../pages/contato'));
const Links = lazy(() => import('../pages/links'));
const WhatsAppPage = lazy(() => import('../pages/wpp-new'));

function PageLoader() {
  const { t } = useTranslation();
  return (
    <main className="flex min-h-[70svh] items-center justify-center">
      <p role="status" className="flex items-center gap-3 font-mono text-sm text-muted-foreground">
        <span aria-hidden className="h-3 w-3 bg-gradient-accent motion-safe:animate-pulse" />
        {t('routeLoad.loading')}
      </p>
    </main>
  );
}

// Registra a mesma pagina nas variantes de idioma do caminho (/sobre, /about,
// /acerca-de). Rotas com segmento identico nos tres idiomas geram uma entrada so.
const localizedRoutes = (routeKey, element, slugPattern) =>
  uniquePathsFor(routeKey, slugPattern).map((path) => <Route key={path} path={path} element={element} />);

// O idioma vem do proprio caminho: quem abre /about espera o site em ingles,
// mesmo que o localStorage tenha outro idioma salvo. Caminhos que nao
// identificam idioma (home, /blog, /matrix) mantem o idioma detectado.
const LanguageFromRoute = () => {
  const { pathname, search } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    const query = new URLSearchParams(search).get('lng')?.toLowerCase().split('-')[0];
    const language = languageFromPath(pathname) ?? (SUPPORTED_LANGUAGES.includes(query) ? query : null);
    if (language && i18n.resolvedLanguage !== language) {
      i18n.changeLanguage(language);
    }
  }, [i18n, pathname, search]);

  return null;
};

const AppRoutes = () => {
  const location = useLocation();
  const { t } = useTranslation();
  return (
    <RouteLoadBoundary navigationKey={location.key} t={t}>
      <Suspense fallback={<PageLoader />}>
        <LanguageFromRoute />
        <Routes>
          <Route path="/" element={<Home />} />
          {localizedRoutes('about', <Sobre />)}
          {localizedRoutes('services', <Servicos />)}
          {localizedRoutes('service', <Servico />, ':slug')}
          {localizedRoutes('cases', <Cases />)}
          {localizedRoutes('case', <Case />, ':slug')}
          {localizedRoutes('blog', <Blog />)}
          {localizedRoutes('post', <BlogPost />, ':slug')}
          {localizedRoutes('projects', <Projetos />)}
          {localizedRoutes('project', <Projeto />, ':slug')}
          {localizedRoutes('products', <Produtos />)}
          {localizedRoutes('contact', <Contato />)}
          {localizedRoutes('links', <Links />)}
          {localizedRoutes('privacy', <Privacidade />, ':title?')}
          <Route
            path="/zap"
            element={
              <Navigate
                to={{ pathname: '/whatsapp', search: location.search, hash: location.hash }}
                replace
              />
            }
          />
          {localizedRoutes('whatsapp', <Wpp />)}
          {localizedRoutes('wpp', <WhatsAppPage />)}
          {localizedRoutes('matrix', <Matrix />)}
          <Route path="/avatar-lab" element={<AvatarLab />} />
          {localizedRoutes('piano', <Piano />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </RouteLoadBoundary>
  );
};

const App = () => {
  return (
    <>
      <Analytics />
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </Router>
    </>
  );
};

export default App;
