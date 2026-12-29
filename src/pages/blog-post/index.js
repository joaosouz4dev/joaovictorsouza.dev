import React, { use } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, Tag, Clock, ArrowUpRight } from 'lucide-react';
import { GitHub } from '../../components/ui/SocialIcons';
import Seo from '../../components/seo';
import SiteLayout from '../../components/siteLayout';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { RevealOnScroll } from '../../components/ui/RevealOnScroll';
import { getPostBySlug } from '../blog/data';
import { translatePath } from '../../config/routes';
import { toBaseLanguage } from '../../utils/i18n';
import { useLocalizedPath } from '../../utils/useLocalizedPath';
import { loadPost } from './loadPost';

const Paragraph = ({ value }) => <p className="text-foreground/90 leading-relaxed">{value}</p>;

const BulletList = ({ items }) => (
  <ul className="space-y-2">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3">
        <span className="mt-2.5 inline-block h-1 w-1 rounded-full bg-primary-400 shrink-0" />
        <span className="text-foreground/90 leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
);

const OrderedList = ({ items }) => (
  <ol className="space-y-2 list-decimal pl-5">
    {items.map((item, i) => (
      <li key={i} className="text-foreground/90 leading-relaxed">
        {item}
      </li>
    ))}
  </ol>
);

function Preformatted({ value, type }) {
  const { t } = useTranslation();
  return (
    <pre
      tabIndex={0}
      role="region"
      aria-label={t(`catalog.${type}`)}
      data-lenis-prevent
      className="overflow-x-auto rounded-2xl border border-border/60 bg-elevated/70 p-4 font-mono text-sm text-foreground leading-relaxed"
    >
      {type === 'code' ? <code>{value}</code> : value}
    </pre>
  );
}

const withBreaks = (parts) =>
  parts.map((part, i) => (
    <React.Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </React.Fragment>
  ));

// Cabecalho de tabela so quebra entre palavras. Para identificadores longos
// (snake_case, metrica@k) entra um <wbr> depois de "_" e antes de "@".
function headerWithBreaks(text) {
  const parts = [];
  let current = '';
  for (const char of String(text)) {
    if (char === '@' && current) {
      parts.push(current);
      current = '';
    }
    current += char;
    if (char === '_') {
      parts.push(current);
      current = '';
    }
  }
  if (current) parts.push(current);
  return withBreaks(parts);
}

// Celula do corpo tambem so quebra entre palavras. Em trechos longos sem espaco
// entra um <wbr> depois de "_" e "/", antes de "@", "(", "->" e "." seguido de
// letra, e no camelCase. Sem lookbehind: Safari anterior ao 16.4 nao aceita.
const LONG_TOKEN = /\S{15,}/g;
const BREAK = '\u200b';

function cellWithBreaks(text) {
  const marked = String(text).replace(LONG_TOKEN, (token) =>
    token
      .replace(/[_/](?=[^_/])/g, `$&${BREAK}`)
      .replace(/([\p{L}\p{N})])(?=@|\(|->|\.\p{L})/gu, `$1${BREAK}`)
      .replace(/(\p{Ll})(?=\p{Lu})/gu, `$1${BREAK}`)
  );
  return withBreaks(marked.split(BREAK));
}

function TableBlock({ columns, rows }) {
  const { t } = useTranslation();
  return (
    <div
      role="region"
      aria-label={t('catalog.table')}
      tabIndex={0}
      data-lenis-prevent
      className="overflow-x-auto rounded-2xl border border-border/60"
    >
      <table className="w-full min-w-[30rem] text-sm">
        <thead className="bg-surface/60">
          <tr>
            {columns.map((col, i) => (
              <th
                scope="col"
                key={i}
                className="text-left p-4 font-mono text-eyebrow uppercase text-muted-foreground [overflow-wrap:normal]"
              >
                {headerWithBreaks(col)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-border/40">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={
                    j === 0
                      ? 'p-4 font-medium text-foreground align-top [overflow-wrap:normal]'
                      : 'p-4 text-muted-foreground align-top [overflow-wrap:normal]'
                  }
                >
                  {cellWithBreaks(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FaqBlock = ({ items }) => (
  <div className="space-y-4">
    {items.map((item, i) => (
      <div key={i} className="rounded-2xl border border-border/60 bg-surface/40 p-5">
        <h3 className="font-display text-base font-medium tracking-tight">{item.question}</h3>
        <p className="mt-2 text-muted-foreground">{item.answer}</p>
      </div>
    ))}
  </div>
);

const Blocks = ({ blocks }) => (
  <div className="mt-5 space-y-4">
    {blocks.map((block, i) => {
      switch (block.type) {
        case 'paragraph':
          return <Paragraph key={i} value={block.value} />;
        case 'list':
          return <BulletList key={i} items={block.items} />;
        case 'ordered':
          return <OrderedList key={i} items={block.items} />;
        case 'code':
        case 'diagram':
          return <Preformatted key={i} value={block.value} type={block.type} />;
        case 'table':
          return <TableBlock key={i} columns={block.columns} rows={block.rows} />;
        case 'faq':
          return <FaqBlock key={i} items={block.items} />;
        default:
          return null;
      }
    })}
  </div>
);

const RepoCallout = ({ repo, label }) => (
  <RevealOnScroll>
    <Card className="mt-5 p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="max-w-xl">
          <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-3">{label}</p>
          <h3 className="font-display text-base font-medium tracking-tight">{repo.name}</h3>
          <p className="mt-2 text-muted-foreground">{repo.description}</p>
        </div>
        <Button href={repo.url} variant="outline" leftIcon={<GitHub size={16} />}>
          GitHub
        </Button>
      </div>
    </Card>
  </RevealOnScroll>
);

const BlogPost = () => {
  const { t, i18n } = useTranslation();
  const path = useLocalizedPath();
  const { slug } = useParams();
  const post = getPostBySlug(slug, i18n.resolvedLanguage);

  if (!post) {
    return (
      <SiteLayout>
        <Seo
          title={t('blogPostPage.notFoundSeoTitle')}
          description={t('blogPostPage.notFoundSeoDescription')}
          canonical="/blog"
          robots="noindex,follow"
        />
        <PageHero eyebrow="404" title={t('blogPostPage.notFoundTitle')} description={t('catalog.missing')}>
          <Button to={path('blog')} variant="outline">
            {t('menu.blog')}
          </Button>
        </PageHero>
      </SiteLayout>
    );
  }

  const translations = use(loadPost(post.slug));
  const content = translations[toBaseLanguage(i18n.resolvedLanguage)] || translations.pt;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      author: { '@type': 'Person', name: 'João Victor Souza' },
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: `https://joaovictorsouza.dev/blog/${post.slug}`,
    },
  ];

  if (content?.faq?.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  const intro = content?.intro || post.excerpt;
  const sections = content?.sections || [];
  const faq = content?.faq || [];
  const conclusion = content?.conclusion;
  const related = content?.related || [];
  const repo = content?.repo;

  return (
    <SiteLayout>
      <Seo
        title={`${post.title} | João Victor Souza`}
        description={post.excerpt}
        canonical={`/blog/${post.slug}`}
        schema={schema}
      />

      <PageHero eyebrow={t('blogPostPage.kicker')} title={post.title} description={intro}>
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={12} /> {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tag size={12} /> {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={12} /> {post.readTime}
          </span>
        </div>
      </PageHero>

      <Section bordered>
        <article className="max-w-3xl mx-auto [overflow-wrap:anywhere]">
          {sections.map((section, i) => (
            <RevealOnScroll key={i}>
              <Card className="mt-5 p-5 sm:p-8">
                <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-3">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 className="font-display text-h2 font-medium tracking-tight">{section.title}</h2>
                <Blocks blocks={section.blocks} />
              </Card>
            </RevealOnScroll>
          ))}

          {faq.length > 0 && (
            <RevealOnScroll>
              <Card className="mt-5 p-5 sm:p-8">
                <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-3">FAQ</p>
                <h2 className="font-display text-h2 font-medium tracking-tight">
                  {t('blogPostPage.faqTitle')}
                </h2>
                <div className="mt-5">
                  <FaqBlock items={faq} />
                </div>
              </Card>
            </RevealOnScroll>
          )}

          {repo && <RepoCallout repo={repo} label={t('blogPostPage.repoLabel')} />}

          {conclusion && (
            <RevealOnScroll>
              <Card spotlight className="mt-5 p-5 sm:p-8">
                <h2 className="font-display text-h2 font-medium tracking-tight">{conclusion.title}</h2>
                <p className="mt-5 text-foreground/90 leading-relaxed">{conclusion.description}</p>
                <Button to={path('contact')} rightIcon={<ArrowUpRight size={16} />} className="mt-8">
                  {conclusion.cta}
                </Button>
              </Card>
            </RevealOnScroll>
          )}

          {related.length > 0 && (
            <RevealOnScroll>
              <Card className="mt-5 p-5 sm:p-8">
                <h2 className="font-mono text-eyebrow uppercase text-muted-foreground mb-4">
                  {t('blogPostPage.relatedLinksTitle')}
                </h2>
                <ul className="space-y-3">
                  {related.map((link, i) => (
                    <li key={i}>
                      <Link
                        to={translatePath(link.to, i18n.resolvedLanguage)}
                        className="inline-flex items-center gap-2 text-foreground underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground transition-colors"
                      >
                        {link.label} <ArrowUpRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealOnScroll>
          )}
        </article>
      </Section>
    </SiteLayout>
  );
};

export default BlogPost;
