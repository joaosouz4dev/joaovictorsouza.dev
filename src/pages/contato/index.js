import React from 'react';
import { useTranslation } from 'react-i18next';
import { MessagesSquare, ArrowUpRight, Clock, CheckCircle2 } from 'lucide-react';
import ContactChannels from '../../components/sections/ContactChannels';
import Seo from '../../components/seo';
import SiteLayout from '../../components/siteLayout';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import Container from '../../components/ui/Container';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import GradientText from '../../components/ui/GradientText';
import Spotlight from '../../components/ui/Spotlight';
import { RevealOnScroll } from '../../components/ui/RevealOnScroll';

const Contato = () => {
  const { t } = useTranslation();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `${t('menu.contact')} - João Victor Souza`,
    url: 'https://joaovictorsouza.dev/contato',
  };

  return (
    <SiteLayout>
      <Seo
        title={t('contactPage.seoTitle')}
        description={t('contactPage.seoDescription')}
        canonical="/contato"
        schema={schema}
      />

      <PageHero
        eyebrow={t('menu.contact')}
        title={t('contactPage.heroTitle')}
        description={t('contactPage.heroDescription')}
      />

      <Section bordered>
        <ContactChannels />
      </Section>

      <Section bordered>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <RevealOnScroll>
            <Card className="h-full p-5 sm:p-8">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border/80 bg-surface/60 text-foreground">
                <CheckCircle2 size={18} />
              </div>
              <h2 className="font-display text-xl font-medium tracking-tight">
                {t('contactPage.scopeTitle')}
              </h2>
              <ul className="mt-5 space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <li key={i} className="flex gap-3 text-foreground/90">
                    <span className="mt-2.5 inline-block h-1 w-1 rounded-full bg-primary-400 shrink-0" />
                    <span>{t(`contactPage.scopeItems.${i}`)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <Card className="h-full p-5 sm:p-8">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border/80 bg-surface/60 text-foreground">
                <Clock size={18} />
              </div>
              <h2 className="font-display text-xl font-medium tracking-tight">
                {t('contactPage.responseTitle')}
              </h2>
              <ul className="mt-5 space-y-3">
                {[0, 1, 2].map((i) => (
                  <li key={i} className="flex gap-3 text-foreground/90">
                    <span className="mt-2.5 inline-block h-1 w-1 rounded-full bg-cyan-400 shrink-0" />
                    <span>{t(`contactPage.responseItems.${i}`)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </RevealOnScroll>
        </div>
      </Section>

      <section className="relative isolate overflow-hidden py-24 border-t border-border/40">
        <Spotlight fill="rgba(34,211,238,0.2)" />
        <Container size="default" className="text-center">
          <RevealOnScroll>
            <h2 className="font-display text-h1 font-medium tracking-tight text-balance">
              <GradientText>{t('contactPage.finalCtaTitle')}</GradientText>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
              {t('contactPage.finalCtaDescription')}
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <Button
              href="https://wa.me/5531998587817"
              size="lg"
              leftIcon={<MessagesSquare size={18} />}
              rightIcon={<ArrowUpRight size={18} />}
              className="mt-10"
            >
              {t('contactPage.finalCtaButton')}
            </Button>
          </RevealOnScroll>
        </Container>
      </section>
    </SiteLayout>
  );
};

export default Contato;
