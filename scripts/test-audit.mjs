import test from 'node:test';
import assert from 'node:assert/strict';
import { getPublishedPosts } from '../src/pages/blog/data.js';
import { getPostContent } from '../src/pages/blog/content.js';
import { getCases } from '../src/pages/cases/data.js';
import { getServices } from '../src/pages/servicos/data.js';
import { getProjects } from '../src/pages/projetos/data.js';
import { whatsappLink } from '../src/components/WhatsAppForm/link.js';
import { SUPPORTED_LANGUAGES, translatePath, localizedPath } from '../src/config/routes.js';

test('WhatsApp rejeita destinos incompletos ou caracteres de URL no telefone', () => {
  for (const value of ['', '123', '0012345678', '1'.repeat(16), '11999999999?x', '1234/5678', '1234+5678']) {
    assert.equal(whatsappLink(value), null);
  }
});

test('WhatsApp preserva pontuação, Unicode e quebras de linha em um único parâmetro', () => {
  const text = 'Olá! Café & chá?\n#1 + 2 = 3%';
  const url = new URL(whatsappLink('+55 (11) 99999-9999', text));
  assert.equal(url.origin + url.pathname, 'https://wa.me/5511999999999');
  assert.deepEqual([...url.searchParams], [['text', text]]);
});

for (const [key, list] of Object.entries({
  service: getServices,
  case: getCases,
  project: getProjects,
  post: getPublishedPosts,
})) {
  test(key + ' preserva os slugs, os parâmetros e a âncora nos três idiomas', () => {
    const slugs = list().map((item) => item.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const lang of SUPPORTED_LANGUAGES) {
      assert.deepEqual(
        list(lang)
          .map((item) => item.slug)
          .sort(),
        [...slugs].sort(),
      );
      for (const slug of slugs) {
        const suffix = '?q=Jo%C3%A3o&page=2#faq';
        assert.equal(
          translatePath(localizedPath(key, 'pt', slug) + suffix, lang),
          localizedPath(key, lang, slug) + suffix,
        );
      }
    }
  });
}

test('cada slug do blog carrega o mesmo texto no pacote individual e na pré-renderização', async () => {
  for (const { slug } of getPublishedPosts()) {
    const { default: post } = await import('../src/pages/blog/posts/' + slug + '.js');
    for (const lang of SUPPORTED_LANGUAGES) {
      assert.ok(post[lang]?.sections?.length, slug + ' ' + lang);
      assert.equal(post[lang], getPostContent(slug, lang));
    }
  }
});
