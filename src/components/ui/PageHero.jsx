import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import { routeKeyFromPath } from '../../config/routes';
import { useLocalizedPath } from '../../utils/useLocalizedPath';
import Container from './Container';
import { AnimatedText } from './AnimatedText';
import { RevealOnScroll } from './RevealOnScroll';
import { GradientText } from './GradientText';
import { Spotlight } from './Spotlight';
import { GlowEffect } from './GlowEffect';
import { cn } from '../../lib/cn';

// O título curto vem da tela. Nunca exiba slugs longos nem decodifique URLs arbitrárias.
const PARENTS = ['services', 'cases', 'blog', 'projects'];

function Breadcrumb({ current }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const path = useLocalizedPath();
  const parent = routeKeyFromPath(pathname);
  const detail = PARENTS.includes(parent) && pathname.split('/').filter(Boolean).length > 1;
  return (
    <nav aria-label={t('shell.breadcrumb')} className="mb-5 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground md:mb-8">
      <Link to="/" className="py-1 hover:text-foreground hover:underline">{t('menu.home')}</Link>
      <ChevronRight aria-hidden="true" size={14} />
      {detail && (
        <>
          <Link to={path(parent)} className="py-1 hover:text-foreground hover:underline">
            {t(`menu.${parent}`)}
          </Link>
          <ChevronRight aria-hidden="true" size={14} />
        </>
      )}
      <span aria-current="page" className="font-medium text-foreground">{current}</span>
    </nav>
  );
}

export function PageHero({ eyebrow, title, gradient, description, children, className }) {
  return (
    <header
      className={cn(
        'relative pt-1 pb-8 md:pt-3 md:pb-12',
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -top-44 md:-top-48 -z-10 overflow-hidden">
        <Spotlight className="z-0" glowClassName="h-[150%] w-[200%]" fill="rgba(168,85,247,0.23)" />
        <GlowEffect
          intensity="xl"
          color="primary"
          className="left-1/2 top-32 md:top-40 -translate-x-1/2 opacity-30"
        />
      </div>
      <Container size="lg">
        {eyebrow && <Breadcrumb current={eyebrow} />}
        <div className="max-w-4xl">
          <AnimatedText
            as="h1"
            text={title}
            className="font-display font-medium tracking-tight md:text-balance text-2xl sm:text-3xl md:text-5xl lg:text-6xl leading-[1.15] md:leading-[1.05] [overflow-wrap:break-word]"
          />
          {gradient && (
            <RevealOnScroll delay={0.2}>
              <GradientText
                as="span"
                className="block font-display font-medium tracking-tight text-2xl sm:text-3xl md:text-5xl lg:text-6xl leading-[1.15] md:leading-[1.05] [overflow-wrap:break-word]"
              >
                {gradient}
              </GradientText>
            </RevealOnScroll>
          )}
          {description && (
            <RevealOnScroll delay={0.3}>
              <p className="mt-5 max-w-3xl text-base text-muted-foreground leading-relaxed md:text-lg">
                {description}
              </p>
            </RevealOnScroll>
          )}
          {children && (
            <RevealOnScroll delay={0.4}>
              <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>
            </RevealOnScroll>
          )}
        </div>
      </Container>
    </header>
  );
}

export default PageHero;
