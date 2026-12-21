import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { GitHub, LinkedIn, Instagram, Facebook, YouTube } from '../ui/SocialIcons';
import Container from '../ui/Container';
import BrandLogo from '../ui/BrandLogo';
import GradientText from '../ui/GradientText';
import GlowEffect from '../ui/GlowEffect';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { getLatestPosts } from '../../pages/blog/latest.js';
import { useLocalizedPath } from '../../utils/useLocalizedPath';
import { SOCIAL_LINKS, WHATSAPP_URL } from '../../config/site';

const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook, youtube: YouTube, linkedin: LinkedIn, github: GitHub };
const SOCIAL = SOCIAL_LINKS.map(({ key, href }) => ({
  href,
  icon: SOCIAL_ICONS[key],
  key: `layout.social.${key}`,
}));

const Footer = () => {
  const { t, i18n } = useTranslation();
  const path = useLocalizedPath();
  const latestPosts = getLatestPosts(i18n.language);
  return (
    <footer className="relative isolate overflow-hidden border-t border-border/40 mt-8 md:mt-12">
      <GlowEffect intensity="xl" color="primary" className="-bottom-40 left-1/2 -translate-x-1/2 opacity-40" />
      <Container size="lg" className="relative py-10 md:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center" aria-label="JVS Software - João Victor Souza">
              <BrandLogo className="h-12 w-24 shrink-0" />
            </Link>
            <p className="mt-6 max-w-md text-muted-foreground text-balance">
              {t('layout.footer.description')}
            </p>
            <Link
              to={path('contact')}
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/60 px-5 py-3 text-sm font-medium text-foreground backdrop-blur-xl transition-colors hover:border-foreground/30"
            >
              <GradientText>{t('layout.footer.cta')}</GradientText>
              <ArrowUpRight size={16} className="text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-eyebrow uppercase text-muted-foreground mb-5">
              {t('layout.footer.quickNav')}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to={path('service', 'whatsapp-cloud-api')} className="text-foreground/80 hover:text-foreground transition-colors">
                  WhatsApp Cloud API
                </Link>
              </li>
              <li>
                <Link to={path('service', 'meta-ads-e-integracoes')} className="text-foreground/80 hover:text-foreground transition-colors">
                  Meta Pixel + CAPI
                </Link>
              </li>
              <li>
                <Link to={path('post', 'guia-whatsapp-cloud-api')} className="text-foreground/80 hover:text-foreground transition-colors">
                  {t('layout.footer.mainGuide')}
                </Link>
              </li>
              <li>
                <Link to={path('cases')} className="text-foreground/80 hover:text-foreground transition-colors">
                  {t('layout.footer.viewAllCases')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 min-w-0">
            <h2 className="font-mono text-eyebrow uppercase text-muted-foreground mb-5">
              {t('layout.footer.latestPosts')}
            </h2>
            <ul className="space-y-3 text-sm">
              {latestPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    to={path('post', post.slug)}
                    className="text-foreground/80 hover:text-foreground transition-colors line-clamp-2"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="font-mono text-eyebrow uppercase text-muted-foreground mt-10 mb-5">
              {t('menu.contact')}
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href="mailto:web@joaovictorsouza.dev"
                className="inline-flex max-w-full [overflow-wrap:anywhere] items-center gap-2 text-foreground/80 hover:text-foreground transition-colors"
              >
                web@joaovictorsouza.dev
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-foreground/80 hover:text-foreground transition-colors"
              >
                {t('layout.footer.whatsappDirect')}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {SOCIAL.map(({ href, icon: Icon, key }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(key)}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border/60 bg-surface/40 text-foreground/70 backdrop-blur transition-all hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5"
                >
                  <Icon size={16} />
                </a>
              ))}
              <LanguageSwitcher className="ml-auto" placement="above" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border/40 pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} JVS Software · João Victor Souza</p>
          <p className="flex flex-wrap items-center gap-3">
            <Link to="/" className="hover:text-foreground transition-colors">{t('menu.home')}</Link>
            <span className="text-foreground/20">/</span>
            <Link to={path('services')} className="hover:text-foreground transition-colors">{t('menu.services')}</Link>
            <span className="text-foreground/20">/</span>
            <Link to={path('blog')} className="hover:text-foreground transition-colors">{t('menu.blog')}</Link>
            <span className="text-foreground/20">/</span>
            <Link to={path('projects')} className="hover:text-foreground transition-colors">{t('menu.projects')}</Link>
            <span className="text-foreground/20">/</span>
            <Link to={path('products')} className="hover:text-foreground transition-colors">{t('menu.products')}</Link>
            <span className="text-foreground/20">/</span>
            <Link to={path('links')} className="hover:text-foreground transition-colors">{t('menu.links')}</Link>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
