import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/cn';

export function Dock({ items, className }) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('a11y.mainNav')}
      className={cn('flex items-center gap-1 rounded-full border border-border bg-surface/70 p-1', className)}
    >
      {items.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground aria-[current=page]:bg-gradient-accent-soft aria-[current=page]:font-semibold aria-[current=page]:text-foreground xl:px-4"
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Dock;
