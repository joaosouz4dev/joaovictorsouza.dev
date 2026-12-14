const express = require('express'),
  fs = require('node:fs'),
  path = require('node:path'),
  { chromium } = require('playwright');
const base = path.resolve(process.env.SITE || 'build');
const stage = process.argv[2] || 'after';
if (stage === 'before' && !process.env.SITE) throw Error('Defina SITE com o build intacto de 26afb80');
const out = process.env.OUT || path.resolve('docs/ux-ui-audit/screenshots', stage);
const load = async (name) =>
  import(require('node:url').pathToFileURL(path.resolve('src/pages', name, 'data.js')).href);
async function data(lang = 'pt') {
  const services = (await load('servicos')).getServices(lang),
    cases = (await load('cases')).getCases(lang),
    projects = (await load('projetos')).getProjects(lang),
    posts = (await load('blog')).getPublishedPosts(lang);
  return { services, cases, projects, posts };
}
async function run(task) {
  if (!fs.existsSync(path.join(base, 'index.html'))) throw Error(base);
  const app = express();
  app.use((req, res, next) => {
    res.setHeader(
      'Content-Security-Policy',
      "connect-src 'self' data: blob: https://cdn.jsdelivr.net https://storage.googleapis.com; img-src 'self' data: blob:",
    );
    next();
  });
  app.get('/_vercel/*', (req, res) => res.type('js').send(''));
  app.use(express.static(base, { redirect: false, maxAge: '1h' }));
  app.get('*', (req, res) => {
    if (!req.headers.accept?.includes('text/html')) return res.sendStatus(404);
    const candidate = path.resolve(base, '.' + req.path, 'index.html');
    res.sendFile(
      candidate.startsWith(base + path.sep) && fs.existsSync(candidate)
        ? candidate
        : path.join(base, 'index.html'),
    );
  });
  const server = app.listen(0, '127.0.0.1');
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CHROME_BIN,
      args: ['--enable-unsafe-swiftshader', '--mute-audio'],
    });
    const baseURL = 'http://127.0.0.1:' + server.address().port;
    const make = async (width = 1440, height = 900, options = {}) => {
      let ctx = await browser.newContext({
        baseURL,
        viewport: { width, height },
        locale: 'pt-BR',
        reducedMotion: 'reduce',
        colorScheme: 'dark',
        ...options,
      });
      let logs = { errors: [], outbound: [], failed: [] };
      await ctx.route(/^https?:/, (r) =>
        r
          .request()
          .url()
          .startsWith(baseURL + '/')
          ? r.continue()
          : r.abort(),
      );
      await ctx.route('https://wa.me/**', (route) => {
        logs.outbound.push(route.request().url());
        return route.fulfill({ status: 204 });
      });
      const p = await ctx.newPage();
      p.setDefaultTimeout(15000);
      p.on('console', (m) => {
        if (m.type() === 'error') logs.errors.push(m.text().slice(0, 180));
      });
      p.on('pageerror', (e) => logs.errors.push(e.message));
      p.on('response', (r) => {
        if (r.status() >= 400) logs.failed.push(r.url());
      });
      const go = async (url, sel = 'main h1') => {
        await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
        await p.locator(sel).first().waitFor({ state: 'attached' });
        await p.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        });
      };
      return { p, logs, ctx, go };
    };
    fs.mkdirSync(out, { recursive: true });
    console.log(stage, browser.version(), base);
    await task(make);
  } finally {
    server.close();
    await browser?.close();
  }
}
module.exports = { run, data, out, stage, base };
