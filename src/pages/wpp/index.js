import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle } from 'lucide-react';
import Seo from '../../components/seo';
import Button from '../../components/ui/Button';
import { whatsappLink } from '../../components/WhatsAppForm/link';

const Wpp = () => {
  const { t } = useTranslation();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const url = whatsappLink(params.get('phone') ?? '5531998587817', params.get('message'));

  useEffect(() => {
    if (!url) return undefined;
    const timer = window.setTimeout(() => window.location.replace(url), 300);
    return () => window.clearTimeout(timer);
  }, [url]);

  return (
    <main>
      <Seo
        title={t('seo.whatsappRedirectTitle')}
        description={t('seo.whatsappRedirectDescription')}
        canonical="/whatsapp"
        robots="noindex,follow"
      />
      <section className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background px-5 text-center">
        <MessageCircle aria-hidden size={40} />
        <h1 className="font-display text-3xl font-medium tracking-tight sm:text-5xl">
          {url ? t('whatsapp.redirecting') : 'WhatsApp'}
        </h1>
        <p role="status" className="text-muted-foreground">
          {url ? '+' + new URL(url).pathname.slice(1) : t('tools.invalid')}
        </p>
        {url && <Button href={url} target="_self">{t('tools.open')}</Button>}
        <Button to="/wpp" variant="outline">{t('whatsapp.pageTitle')}</Button>
      </section>
    </main>
  );
};

export default Wpp;
