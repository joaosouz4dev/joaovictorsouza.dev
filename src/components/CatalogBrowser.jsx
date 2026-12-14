import React, { useLayoutEffect, useRef } from 'react';
import { useNavigationType, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { cn } from '../lib/cn';

const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const filterKey = (text) => normalize(text).replace(/\s+/g, '-');

const field =
  'min-h-12 rounded-xl border border-foreground/50 bg-background px-4 text-base text-foreground';
const pageButton =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-border px-3 enabled:hover:bg-foreground/10 disabled:opacity-40';

function Pagination({ page, pages, onPage }) {
  const { t } = useTranslation();
  return (
    <nav
      aria-label={t('catalog.pagination')}
      className="mt-8 flex items-center justify-between gap-2 text-sm"
    >
      <button type="button" className={pageButton} disabled={page <= 1} onClick={() => onPage(page - 1)}>
        <ChevronLeft size={16} aria-hidden />
        <span className="max-sm:sr-only">{t('catalog.previous')}</span>
      </button>
      <label className="flex items-center gap-2">
        <span className="max-sm:sr-only">{t('catalog.page')}</span>
        <select
          name="page"
          value={page}
          onChange={(e) => onPage(Number(e.target.value))}
          className={cn(field, 'px-2')}
        >
          {Array.from({ length: pages }, (_, i) => (
            <option key={i}>{i + 1}</option>
          ))}
        </select>
        {t('catalog.of', { total: pages })}
      </label>
      <button
        type="button"
        className={pageButton}
        disabled={page >= pages}
        onClick={() => onPage(page + 1)}
      >
        <span className="max-sm:sr-only">{t('catalog.next')}</span>
        <ChevronRight size={16} aria-hidden />
      </button>
    </nav>
  );
}

// A URL guarda a seleção para recarregar, compartilhar e voltar de um detalhe.
// O identificador de categoria é estável mesmo ao trocar o idioma do site.
export default function CatalogBrowser({ items, kind, children }) {
  const { t, i18n } = useTranslation();
  const [params, setParams] = useSearchParams();
  const search = useRef(null);
  const top = useRef(null);
  const chips = kind === 'cases';
  const projects = kind === 'projects';
  const pageSize = chips ? items.length || 1 : projects ? 9 : 10;
  const filterOptions = new Map();
  for (const item of items) {
    if (projects) {
      for (const tech of item.stack) filterOptions.set(filterKey(tech), tech);
    } else {
      filterOptions.set(filterKey(item.categoryId), item.category);
    }
  }

  const selected = params.get('filter');
  const filter = filterOptions.has(selected) ? selected : '';
  const query = chips ? '' : params.get('q') || '';
  // React Router aplica a URL em transição. Controlar o valor só pela URL
  // perderia caracteres durante digitação rápida. Sincronize ao navegar no histórico.
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    if (search.current && navigation === 'POP') search.current.value = query;
  }, [navigation, query]);

  const terms = normalize(query.trim()).split(/\s+/);
  const matches = items.filter((item) => {
    if (
      filter &&
      !(projects
        ? item.stack.some((tech) => filterKey(tech) === filter)
        : filterKey(item.categoryId) === filter)
    )
      return false;
    if (!query) return true;
    const text = normalize(
      [item.title, item.summary, item.excerpt, item.category, item.keywords, item.stack].join(' '),
    );
    return terms.every((term) => text.includes(term));
  });
  const pages = Math.ceil(matches.length / pageSize);
  const requested = Number(params.get('page'));
  const page = Number.isInteger(requested) && requested >= 1 && requested <= pages ? requested : 1;
  const start = (page - 1) * pageSize;
  const searchLabel = t(projects ? 'catalog.searchProjects' : 'catalog.searchBlog');
  const allLabel = t(projects ? 'catalog.technologies' : 'catalog.categories');

  function update({ q = search.current?.value ?? query, category = filter, target }) {
    const next = new URLSearchParams(params);
    for (const [key, value] of [
      ['q', q],
      ['filter', category],
      ['page', target > 1 ? target : ''],
    ]) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next, { replace: target === undefined, preventScrollReset: true });
  }

  function goToPage(target) {
    update({ target });
    top.current.focus({ preventScroll: true });
    top.current.scrollIntoView({ block: 'start' });
  }

  return (
    <div ref={top} tabIndex={-1} className="scroll-mt-28">
      {chips ? (
        <fieldset>
          <legend className="mb-3 font-mono text-eyebrow uppercase text-muted-foreground">
            {t('casesPage.filterTitle')}
          </legend>
          <div className="flex flex-wrap gap-2">
            {[['', t('casesPage.allFilter')], ...filterOptions].map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => update({ category: key })}
                className={cn(
                  'min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  filter === key
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <div role="search" className="flex flex-col gap-3 lg:flex-row">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">{searchLabel}</span>
            <Search
              size={18}
              aria-hidden
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              ref={search}
              type="search"
              name="q"
              placeholder={searchLabel}
              className={cn(field, 'w-full pl-11 placeholder:text-muted-foreground')}
              defaultValue={query}
              onChange={(e) => update({ q: e.target.value })}
            />
          </label>
          <select
            name="filter"
            aria-label={allLabel}
            value={filter}
            onChange={(e) => update({ category: e.target.value })}
            className={cn(field, 'lg:max-w-[42%]')}
          >
            <option value="">{allLabel}</option>
            {[...filterOptions]
              .sort((a, b) => a[1].localeCompare(b[1], i18n.resolvedLanguage))
              .map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
          </select>
        </div>
      )}

      <div className="my-3 flex min-h-11 flex-wrap items-center justify-between gap-2 text-sm">
        <p role="status" aria-atomic="true" className="text-muted-foreground">
          {matches.length ? t('catalog.results', { count: matches.length }) : t('catalog.empty')}
        </p>
        {!chips && (query || filter) && (
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 hover:underline"
            onClick={() => {
              search.current.value = '';
              update({ q: '', category: '' });
              search.current.focus();
            }}
          >
            <X size={16} aria-hidden /> {t('catalog.clear')}
          </button>
        )}
      </div>

      {matches.length > 0 && children(matches.slice(start, start + pageSize))}
      {pages > 1 && <Pagination page={page} pages={pages} onPage={goToPage} />}
    </div>
  );
}
