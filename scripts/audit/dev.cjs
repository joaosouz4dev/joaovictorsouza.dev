const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { data } = require('./browser.cjs');
const baseURL = 'http://127.0.0.1:' + Number(process.env.VITE_PORT || 5173);

async function verify() {
  const { localizedPath } = await import('../../src/config/routes.js');
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN,
    args: ['--enable-unsafe-swiftshader', '--mute-audio'],
  });
  const errors = [];
  const count = {};
  try {
    await Promise.all(
      ['pt', 'en', 'es'].map(async (lang, index) => {
        const locale = ['pt-BR', 'en-US', 'es-ES'][index];
        const ctx = await browser.newContext({
          baseURL,
          locale,
          permissions: [],
          reducedMotion: 'reduce',
          viewport: { width: [1440, 768, 390][index], height: [900, 1024, 844][index] },
        });
        const p = await ctx.newPage();
        p.setDefaultTimeout(13000);
        let current;
        count[lang] = 0;
        function fail(reason) {
          errors.push({ lang, path: current, reason });
          console.error('FAIL', lang, current, reason.slice(0, 200));
        }
        p.on('pageerror', (e) => fail(e.message));
        p.on('console', (m) => {
          if (m.type() === 'error') fail(m.text());
        });
        p.on('response', (r) => {
          if (r.status() >= 400) fail(r.status() + ' ' + r.url());
        });
        p.on('requestfailed', (r) => {
          const message = r.failure()?.errorText;
          if (message !== 'net::ERR_ABORTED') fail(message + ' ' + r.url());
        });
        async function check(url, selector = 'main h1', expected) {
          current = url;
          try {
            const res = await p.goto(url, { waitUntil: 'domcontentloaded' });
            assert.equal(res.status(), 200);
            await p.locator(selector).first().waitFor({ state: 'attached' });
            await p
              .locator('html[lang^="' + lang + '"] main h1')
              .first()
              .waitFor({ state: 'attached' });
            const state = await p.evaluate(async () => {
              await document.fonts.ready;
              await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
              return {
                title: document.querySelector('main h1')?.textContent.trim().replace(/\s+/g, ' '),
                broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
                overflow: document.documentElement.scrollWidth - innerWidth,
                overlay: !!document.querySelector('vite-error-overlay'),
                recovery: !!document.querySelector('main > p[role=alert]'),
              };
            });
            assert.ok(state.title);
            if (expected) assert.equal(state.title, expected.trim().replace(/\s+/g, ' '));
            assert.equal(state.overlay, false);
            assert.equal(state.recovery, false);
            assert.equal(state.overflow, 0);
            assert.deepEqual(state.broken, []);
            count[lang]++;
          } catch (e) {
            fail(e.message);
          }
        }
        for (const [key, sel] of Object.entries({
          home: '.portfolio-hero',
          about: 'main h2',
          services: 'main h2',
          cases: 'main button[aria-pressed]',
          projects: 'main input[type=search]',
          blog: 'main input[type=search]',
          contact: 'main a[href^="mailto:"]',
          privacy: 'main article',
          wpp: '#phone',
          piano: '.lume-key',
          matrix: 'main canvas',
        }))
          await check(localizedPath(key, lang), sel);
        await check(localizedPath('privacy', lang, 'Nubi'), 'main article');
        await check('/avatar-lab', '#avatar-lab-file');
        await check('/nao-existe', 'main a[href="/"]');
        for (const key of ['project', 'service', 'case', 'post'])
          await check(localizedPath(key, lang, 'ausente'), 'main h1');
        console.log(lang, 'pages', count[lang]);
        const lists = await data(lang);
        for (const [key, items] of Object.entries(lists)) {
          for (const item of items) {
            await check(
              localizedPath(key.slice(0, -1), lang, item.slug),
              key === 'posts'
                ? 'main article h2'
                : key === 'services'
                  ? 'main button[aria-expanded]'
                  : 'main h2',
              key === 'services' ? item.heroTitle : item.title,
            );
          }
          console.log(lang, key, count[lang]);
        }
        // Interceptar somente os envios externos, sem acionar o aplicativo real.
        const outgoing = [];
        await ctx.route('https://wa.me/**', (r) => {
          outgoing.push(r.request().url());
          return r.fulfill({ status: 204 });
        });
        for (const path of ['/whatsapp', '/zap']) {
          const sent = outgoing.length;
          await check(path, 'main a[href^="https://wa.me/"]');
          await p.waitForTimeout(750);
          if (outgoing.length !== sent + 1) fail('Encaminhamento não interceptado');
        }
        await ctx.close();
      }),
    );
  } finally {
    await browser.close();
  }
  console.log('Visits', count, 'errors', errors.length);
  assert.equal(errors.length, 0);
}
verify().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
