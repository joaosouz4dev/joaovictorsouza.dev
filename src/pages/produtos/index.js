import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import Seo from '../../components/seo';
import SiteLayout from '../../components/siteLayout';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { RevealGroup, RevealItem } from '../../components/ui/RevealOnScroll';
import { SITE_URL, WHATSAPP_URL } from '../../config/site';
import { getProductGroups } from './data';

const Produtos = () => {
  const { t, i18n } = useTranslation();
  const groups = getProductGroups(i18n.resolvedLanguage);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('productsPage.schemaName'),
    url: `${SITE_URL}/produtos`,
  };

  return (
    <SiteLayout>
      <Seo
        title={t('productsPage.seoTitle')}
        description={t('productsPage.seoDescription')}
        canonical="/produtos"
        schema={schema}
      />

      <PageHero
        eyebrow={t('menu.products')}
        title={t('productsPage.heroTitle')}
        description={t('productsPage.heroDescription')}
      />

      {groups.map((group) => (
        <Section
          key={group.key}
          bordered
          className="py-7 md:py-10"
          title={t(`productsPage.groups.${group.key}.title`)}
          description={t(`productsPage.groups.${group.key}.description`)}
        >
          <RevealGroup className="grid grid-cols-1 gap-5 md:grid-cols-2" stagger={0.06}>
            {group.products.map((product) => {
              return (
                <RevealItem key={product.slug}>
                  <Card className="flex h-full flex-col p-5 sm:p-7 [overflow-wrap:anywhere]">
                    <p className="font-mono text-eyebrow uppercase text-muted-foreground">{product.kind}</p>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-tight">{product.name}</h3>
                    <p className="mt-3 text-foreground/90">{product.tagline}</p>
                    <p className="mt-4 text-sm text-muted-foreground">
                      {product.audience}
                    </p>
                    <p className="mt-5 font-mono text-eyebrow uppercase text-muted-foreground">
                      {t('productsPage.highlightsLabel')}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <Button
                        {...(product.external ? { href: product.href } : { to: product.href })}
                        variant="outline"
                        rightIcon={<ArrowUpRight size={16} />}
                      >
                        {product.cta}
                      </Button>
                    </div>
                  </Card>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Section>
      ))}

      <Section bordered className="py-9 md:py-14">
        <Card className="p-6 text-center sm:p-10">
          <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
            {t('productsPage.ctaTitle')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{t('productsPage.ctaDescription')}</p>
          <div className="mt-6 flex justify-center">
            <Button
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              leftIcon={<MessageSquare size={18} />}
            >
              {t('productsPage.ctaButton')}
            </Button>
          </div>
        </Card>
      </Section>
    </SiteLayout>
  );
};

export default Produtos;
