import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import CatalogBrowser from '../../components/CatalogBrowser';
import Seo from '../../components/seo';
import SiteLayout from '../../components/siteLayout';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import { RevealGroup, RevealItem } from '../../components/ui/RevealOnScroll';
import { getCases } from './data';
import { useLocalizedPath } from '../../utils/useLocalizedPath';

const Cases = () => {
  const { t, i18n } = useTranslation();
  const path = useLocalizedPath();
  const cases = getCases(i18n.resolvedLanguage);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('casesPage.schemaName'),
    url: 'https://joaovictorsouza.dev/cases',
  };

  return (
    <SiteLayout>
      <Seo
        title={t('casesPage.seoTitle')}
        description={t('casesPage.seoDescription')}
        canonical="/cases"
        schema={schema}
      />

      <PageHero
        eyebrow={t('menu.cases')}
        title={t('casesPage.heroTitle')}
        description={t('casesPage.heroDescription')}
      />

      <Section bordered className="py-7 md:py-10">
        <CatalogBrowser items={cases} kind="cases">
          {(visible) => (
            <RevealGroup className="grid grid-cols-1 gap-5 md:grid-cols-2" stagger={0.06}>
              {visible.map((c) => (
                <RevealItem key={c.slug}>
                  <Link to={path('case', c.slug)} className="block h-full">
                    <Card spotlight interactive className="h-full p-6 md:p-8">
                      <div className="flex items-start justify-between gap-3">
                        <span className="rounded-full border border-border/80 bg-surface/60 px-3 py-1 text-[10px] md:text-xs font-mono uppercase tracking-[0.16em] text-foreground/80 break-words">
                          {c.category}
                        </span>
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/80 bg-surface/40 text-foreground/80">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                      <h2 className="mt-6 font-display text-lg md:text-2xl font-medium tracking-tight break-words">
                        {c.title}
                      </h2>
                      <p className="mt-3 text-muted-foreground">{c.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-foreground/80">
                        {t('casesPage.viewFullCase')}
                      </span>
                    </Card>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </CatalogBrowser>
      </Section>
    </SiteLayout>
  );
};

export default Cases;
