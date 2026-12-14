import React from 'react';
import { useTranslation } from 'react-i18next';
import WhatsAppForm from '../../components/WhatsAppForm';
import Seo from '../../components/seo';
import SiteLayout from '../../components/siteLayout';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';

const WhatsAppPage = () => {
  const { t } = useTranslation();
  return (
    <SiteLayout>
      <Seo
        title={t('seo.whatsappToolTitle')}
        description={t('seo.whatsappToolDescription')}
        canonical="/wpp"
      />

      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <PageHero
          eyebrow={t('whatsapp.pageEyebrow')}
          title={t('whatsapp.pageTitle')}
          description={t('whatsapp.pageDescription')}
        />
        <Section className="pt-0 md:pt-0 lg:pt-3">
          <WhatsAppForm />
        </Section>
      </div>
    </SiteLayout>
  );
};

export default WhatsAppPage;
