import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Copy } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { whatsappLink } from './link';

const field = 'mt-2 w-full rounded-xl border border-foreground/40 bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-invalid:border-red-500';

const WhatsAppForm = () => {
  const { t } = useTranslation();
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copyState, setCopyState] = useState(null);
  const url = whatsappLink(phone, message);
  const invalid = touched && !url;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyState({ url, label: 'tools.copied' });
    } catch {
      setCopyState({ url, label: 'tools.manual' });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!url) {
      setTouched(true);
      event.currentTarget.elements.namedItem('phone').focus();
      return;
    }
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card className="mx-auto max-w-xl p-5 sm:p-8">
      <form className="space-y-5" noValidate onSubmit={handleSubmit} onChange={() => { setSubmitted(false); setCopyState(null); }}>
        <div>
          <label className="font-medium" htmlFor="phone">{t('whatsapp.phoneLabel')}</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="off"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="+55 (11) 9XXXX-XXXX"
            required
            aria-invalid={invalid}
            aria-describedby="phone-hint"
            className={field}
          />
          <p id="phone-hint" role="status" className={invalid ? 'mt-2 text-sm font-medium' : 'mt-2 text-sm text-muted-foreground'}>
            {t(invalid ? 'tools.invalid' : 'tools.phone')}
          </p>
        </div>
        <div>
          <label className="font-medium" htmlFor="msg">
            {t('whatsapp.messageLabel')} <span className="text-sm font-normal text-muted-foreground">({t('tools.optional')})</span>
          </label>
          <textarea
            id="msg"
            rows={3}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={t('whatsapp.messagePlaceholder')}
            className={field}
          />
        </div>
        <Button type="submit" size="lg" rightIcon={<ArrowUpRight aria-hidden size={18} />} className="w-full">
          {t('tools.open')}
        </Button>
        {url && (
          <Button type="button" variant="outline" onClick={copy} leftIcon={<Copy size={16} aria-hidden />} className="w-full">
            {t('tools.copy')}
          </Button>
        )}
        <div role="status" className="text-center text-sm empty:hidden">
          {url && copyState?.url === url && (
            <p>
              {t(copyState.label)}
              {copyState.label === 'tools.manual' && (
                <input value={url} readOnly aria-label={t('tools.copy')} onFocus={(e) => e.target.select()} className={field} />
              )}
            </p>
          )}
          {submitted && url && (
            <a href={url} rel="noreferrer" className="block py-2 text-center underline underline-offset-4">
              {t('tools.retry')} · +{new URL(url).pathname.slice(1)}
            </a>
          )}
        </div>
      </form>
    </Card>
  );
};

export default WhatsAppForm;
