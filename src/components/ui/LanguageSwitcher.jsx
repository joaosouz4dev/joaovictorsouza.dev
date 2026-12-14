import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Languages, Check } from 'lucide-react';
import { cn } from '../../lib/cn';
import { translatePath } from '../../config/routes';

const LANGS = [
  { code: 'pt', label: 'Português' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
];

export function LanguageSwitcher({ className, placement = 'below' }) {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const id = useId();
  const root = useRef(null);
  const trigger = useRef(null);
  const [cursor, setCursor] = useState(null);
  const open = cursor !== null;
  const selected = Math.max(0, LANGS.findIndex(({ code }) => i18n.resolvedLanguage?.startsWith(code)));
  const current = LANGS[selected];
  const label = t('a11y.selectLanguage');

  useLayoutEffect(() => {
    if (open) root.current.querySelector('[tabindex="0"]')?.focus();
  }, [open, cursor]);

  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (!root.current?.contains(e.target)) setCursor(null);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const dismiss = () => {
    setCursor(null);
    trigger.current.focus({ preventScroll: true });
  };

  const choose = (code) => {
    dismiss();
    const pathname = translatePath(location.pathname, code);
    const params = new URLSearchParams(location.search);
    const explicit = params.has('lng') && params.get('lng') !== code;
    if (explicit) params.set('lng', code);
    i18n.changeLanguage(code);
    if (pathname !== location.pathname || explicit) {
      navigate({ pathname, search: explicit ? params.toString() : location.search, hash: location.hash });
    }
  };

  const navigateOptions = (event) => {
    switch (event.key) {
      case 'ArrowDown':
        setCursor(open ? (cursor + 1) % LANGS.length : selected);
        break;
      case 'ArrowUp':
        setCursor(open ? (cursor + LANGS.length - 1) % LANGS.length : selected);
        break;
      case 'Home':
        if (!open) return;
        setCursor(0);
        break;
      case 'End':
        if (!open) return;
        setCursor(LANGS.length - 1);
        break;
      case 'Escape':
        if (!open) return;
        dismiss();
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  return (
    <div
      ref={root}
      className={cn('relative', className)}
      onKeyDown={navigateOptions}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setCursor(null);
      }}
    >
      <button
        ref={trigger}
        type="button"
        onClick={() => setCursor(open ? null : selected)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${label} · ${current.label} (${current.code.toUpperCase()})`}
        className="inline-flex h-12 lg:h-11 items-center gap-2 rounded-full border border-border bg-surface/60 px-3 text-xs font-mono uppercase tracking-wider text-foreground/90 transition-colors hover:text-foreground hover:border-foreground/30"
      >
        <Languages size={16} aria-hidden="true" />
        <span>{current.code}</span>
      </button>
      {open && (
        <div
          role="listbox"
          aria-label={label}
          id={id}
          className={cn(
            'absolute right-0 z-50 w-44 max-h-[55dvh] overflow-y-auto rounded-2xl border border-border bg-elevated p-1 shadow-elevated',
            placement === 'above' ? 'bottom-full mb-2' : 'top-full mt-2',
          )}
          data-lenis-prevent=""
        >
          {LANGS.map(({ code, label: name }, index) => (
            <button
              key={code}
              type="button"
              role="option"
              lang={code}
              aria-selected={index === selected}
              tabIndex={cursor === index ? 0 : -1}
              onClick={() => choose(code)}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-foreground/5 aria-selected:bg-foreground/10"
            >
              <span className="font-mono text-xs uppercase text-muted-foreground">{code}</span>
              {name}
              {index === selected && <Check size={15} className="ml-auto" aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
