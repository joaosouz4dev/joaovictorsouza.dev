import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

const getInitialTheme = () => {
  // O script no head já aplicou a preferência salva ou o tema padrão.
  return typeof document === 'undefined' || document.documentElement.classList.contains('dark')
    ? 'dark'
    : 'light';
};

export function ThemeToggle({ className }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const reduce = useReducedMotion();
  const { t } = useTranslation();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('theme', theme);
      localStorage.setItem('darkmode', theme === 'dark' ? 'true' : 'false');
    } catch {
      // Em WebViews com armazenamento restrito, o tema vale para esta sessão.
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? t('a11y.lightMode') : t('a11y.darkMode')}
      className={cn(
        'relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-surface/60 backdrop-blur-xl text-foreground/80 transition-colors hover:text-foreground hover:border-foreground/30',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: reduce ? 0 : 0.18, ease: 'easeOut' }}
          className="inline-flex"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default ThemeToggle;
