import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';
import { cn } from '../../lib/cn';
import LanguageSwitcher from './LanguageSwitcher';
import Modal from './Modal';

export function MobileMenu({ items, className }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const { pathname } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open]);

  return (
    <>
      <button type="button" ref={trigger} onClick={() => setOpen(true)} aria-label={t('a11y.openMenu')}
        aria-haspopup="dialog" aria-expanded={open}
        className={cn('inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-foreground', className)}>
        <Menu size={21} aria-hidden="true" />
      </button>
      {open && (
        <Modal returnFocusRef={trigger} label={t('a11y.mainNav')} onClose={() => setOpen(false)}
          className="mobile-nav fixed inset-0 m-0 h-full max-h-full w-full max-w-none overflow-y-auto bg-background text-foreground">
          <div className="mx-auto max-w-lg">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <span className="font-display font-medium">joaovictorsouza.dev</span>
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <button type="button" autoFocus onClick={() => setOpen(false)} aria-label={t('a11y.closeMenu')}
                  className="grid size-12 place-items-center rounded-full border border-border">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
            <nav aria-label={t('a11y.mainNav')} className="my-4">
              {items.map(({ to, label, icon }) => (
                <Link key={to} to={to} onClick={() => setOpen(false)}
                  aria-current={(to === '/' ? pathname === '/' : pathname.startsWith(to)) ? 'page' : undefined}
                  className="flex min-h-12 items-center gap-4 rounded-xl px-3 py-2 text-lg aria-[current=page]:bg-gradient-accent-soft aria-[current=page]:font-semibold">
                  <span aria-hidden="true" className="text-muted-foreground">{icon}</span>
                  {label}
                </Link>
              ))}
            </nav>
            <a href="https://wa.me/5531998587817" className="flex min-h-12 items-center gap-3 spectrum-action rounded-xl px-4 py-3 font-medium">
              <MessageSquare size={18} aria-hidden="true" />{t('homeExtra.talkWhatsApp')}<ArrowUpRight size={18} aria-hidden="true" className="ml-auto" />
            </a>
          </div>
        </Modal>
      )}
    </>
  );
}

export default MobileMenu;
