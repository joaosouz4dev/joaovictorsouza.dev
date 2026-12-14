const { run, data } = require('./browser.cjs');
const assert = require('node:assert/strict');
const path = require('node:path');
run(async (make) => {
  const { p, ctx, go, logs } = await make(1366, 768, { permissions: [] });
  const first = (s) => p.locator(s).first(),
    click = (s) => first(s).click(),
    key = (k) => p.keyboard.press(k);
  const test = async (name, fn) => {
    try {
      await fn();
      console.log('PASS', name);
    } catch (e) {
      process.exitCode = 1;
      console.error('FAIL', name, e.message.slice(0, 400));
    }
  };
  const urlParams = () => new URL(p.url()).searchParams;
  const noOverflow = async () =>
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, p.url());
  await test('skip e âncora', async () => {
    await go('/', '.portfolio-hero');
    await key('Tab');
    await key('Enter');
    await p.waitForSelector('#main-content:focus');
    await click('a[href="#portfolio"]');
    await p.waitForTimeout(280);
    const y = (await first('#portfolio').boundingBox()).y;
    assert.ok(y >= 0 && y < 180, String(y));
  });
  await test('filtros e diálogos', async () => {
    await go('/', '.project-tile');
    const filters = p.locator('#portfolio button[aria-pressed]');
    for (const i of [1, 2, 3, 4, 0]) {
      await filters.nth(i).click();
      assert.equal(await p.locator('.project-tile').count(), [6, 1, 4, 4, 1][i]);
    }
    for (const tile of await p.locator('.project-tile').all()) {
      await tile.focus();
      await key('Enter');
      await p.waitForSelector('dialog[open]');
      assert.match(await first('dialog a').getAttribute('href'), /^https:\/\//);
      await key('Escape');
      await p.waitForSelector('dialog[open]', { state: 'hidden' });
      assert.ok(await tile.evaluate((el) => el === document.activeElement));
    }
  });
  for (const reducedMotion of ['reduce', 'no-preference'])
    await test('rolagem suspensa no fundo do diálogo ' + reducedMotion, async () => {
      const full = await make(1280, 840, { reducedMotion });
      await full.go('/', '.project-tile');
      const page = full.p;
      await page.locator('a[href="#portfolio"]').click();
      await page.waitForTimeout(600);
      await page.locator('.project-tile').first().click();
      await page.waitForSelector('dialog[open]');
      const y = await page.evaluate(() => scrollY);
      await page.mouse.move(22, 502);
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(800);
      assert.equal(await page.evaluate(() => scrollY), y);
      await page.keyboard.press('Escape');
      await page.mouse.wheel(0, 300);
      await page.waitForTimeout(800);
      assert.ok((await page.evaluate(() => scrollY)) > y);
      await full.ctx.close();
    });
  await test('idioma e tema', async () => {
    await go('/servicos?lng=pt&q=abc', 'header button[aria-haspopup=listbox]');
    await click('header button[aria-haspopup=listbox]');
    await key('End');
    await key('Enter');
    await p.waitForURL('**/servicios?*');
    assert.equal(urlParams().get('q'), 'abc');
    await p.reload();
    await p.waitForSelector('html[lang^=es] main h1');
    await click('.site-header button:not([aria-haspopup]):visible');
    await p.reload();
    await p.waitForSelector('html:not(.dark) main h1');
    await click('.site-header button:not([aria-haspopup]):visible');
    await go('/servicos');
    await p.waitForSelector('html[lang^=pt] main h1');
  });
  await test('idioma explícito ao voltar no blog', async () => {
    await go('/blog?lng=pt&q=postgres', 'header [aria-haspopup=listbox]');
    await click('header [aria-haspopup=listbox]');
    await key('ArrowDown');
    await key('Enter');
    await p.waitForSelector('html[lang^=en] main input[type=search]');
    await p.goBack();
    await p.waitForSelector('html[lang^=pt] main input[type=search]');
    assert.equal(urlParams().get('lng'), 'pt');
  });
  for (const [i, route] of ['/blog', '/projetos'].entries())
    await test('busca e paginação ' + route, async () => {
      await go(route, 'main input[type=search]');
      const search = first('main input[type=search]');
      await search.pressSequentially('zzzz1111');
      await p.waitForSelector('main [role=status]:has-text("Nenhum")');
      await p.getByText('Limpar filtros').first().click();
      await p.waitForSelector('main select[name=page]');
      await search.pressSequentially(i ? 'lume' : 'integracao');
      await p.waitForURL('**?q=' + (i ? 'lume' : 'integracao'));
      assert.doesNotMatch(await first('main [role=status]').textContent(), /Nenhum/);
      await search.fill('');
      await p.waitForSelector('main select[name=page]');
      await first('main select[name=page]').selectOption('2');
      await p.waitForURL('**?page=2');
      await p.reload();
      await p.waitForSelector('main select[name=page]');
      assert.equal(await first('main select[name=page]').inputValue(), '2');
      await first('main select[name=filter]').selectOption({ index: 1 });
      await p.waitForURL('**?filter=*');
      assert.ok(!urlParams().has('page'));
    });
  await test('cases e FAQ', async () => {
    await go('/cases', 'main button[aria-pressed]');
    await p.locator('main button[aria-pressed]').nth(1).click();
    await p.waitForURL('**?filter=*');
    await p.reload();
    await p.waitForSelector('main button[aria-pressed]');
    assert.equal(await p.locator('main button[aria-pressed]').nth(1).getAttribute('aria-pressed'), 'true');
    await go('/servicos/meta-ads-e-integracoes', 'main button[aria-expanded]');
    for (const btn of await p.locator('main button[aria-expanded]').all()) {
      const before = await btn.getAttribute('aria-expanded');
      await btn.click();
      assert.notEqual(before, await btn.getAttribute('aria-expanded'));
      const panel = await btn.getAttribute('aria-controls');
      assert.equal(await p.evaluate((id) => !!document.getElementById(id), panel), true);
    }
  });
  await test('WhatsApp e redirecionamento', async () => {
    await go('/wpp', '#phone');
    await first('#phone').fill('1');
    await click('form button[type=submit]');
    await p.waitForSelector('#phone:focus[aria-invalid=true]');
    const msg = 'Café & chá? + #1';
    await first('#phone').fill('+55 (11) 99999-9999');
    await first('#msg').fill(msg);
    await click('form button[type=submit]');
    await p.waitForSelector('form a[href^="https://wa.me"]');
    const link = await first('form a').getAttribute('href');
    assert.equal(new URL(link).searchParams.get('text'), msg);
    await go('/zap?phone=5511999999999&message=' + encodeURIComponent(msg), 'main a[href^="https://wa.me"]');
    await p.waitForTimeout(650);
    assert.equal(await first('main a').getAttribute('href'), link);
    assert.ok(logs.outbound.includes(link));
    const count = logs.outbound.length;
    await go('/whatsapp?phone=1');
    await p.waitForTimeout(600);
    assert.equal(logs.outbound.length, count);
  });
  await test('piano', async () => {
    await go('/piano', '.lume-key');
    assert.equal(await p.locator('.lume-key').count(), 37);
    const s = 'button[aria-label="Ajustes do piano"]';
    await click(s);
    await key('Escape');
    await p.waitForSelector(s + ':focus');
    await click('.lume-shortcuts-control');
    await p.keyboard.down('q');
    assert.equal(await p.locator('.lume-key.is-active').count(), 0);
    await p.keyboard.up('q');
    await click('.lume-shortcuts-control');
    await click('.lume-record-button');
    await p.keyboard.down('q');
    await p.waitForSelector('.lume-key.is-active');
    await p.keyboard.up('q');
    await p.waitForTimeout(650);
    await click('.lume-record-button');
    await p.waitForSelector('.lume-take a[download]');
    await click('.lume-song');
    await p.waitForSelector('.lume-song[aria-pressed=true]');
    await click('.lume-song');
  });
  await test('Matrix', async () => {
    await go('/matrix', 'canvas');
    const toggle = first('main button');
    assert.equal((await toggle.innerText()).trim(), 'Iniciar');
    await toggle.click();
    await toggle.click();
    await first('input[type=color]').fill('#00ffaa');
    await key('h');
    await p.waitForSelector('main button', { state: 'hidden' });
    await key('h');
    await p.waitForSelector('main button');
  });
  await test('câmera indisponível', async () => {
    await go('/avatar-lab', '#avatar-lab-file');
    await click('button[title="Usar câmera"]');
    await p.waitForSelector('[role=alert]');
  });
  await test('sem WebGL não há pedido de câmera', async () => {
    const lab = await make(390, 844);
    await lab.p.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        return kind.includes('webgl') ? null : orig.call(this, kind, ...args);
      };
      window.requests = 0;
      navigator.mediaDevices.getUserMedia = () => {
        window.requests++;
        return Promise.reject(new Error());
      };
    });
    await lab.go('/avatar-lab', '#avatar-lab-file');
    await lab.p.waitForSelector('[role=alert]');
    const camera = lab.p.locator('button[title="Usar câmera"]');
    assert.ok(await camera.isDisabled());
    assert.ok(await lab.p.locator('#avatar-lab-file').isDisabled());
    await camera.evaluate((btn) => btn.click());
    assert.equal(await lab.p.evaluate(() => window.requests), 0);
    await lab.ctx.close();
  });
  await test('largura 320 e menu', async () => {
    await p.setViewportSize({ width: 320, height: 680 });
    await go('/', '.portfolio-hero');
    await click('header [aria-haspopup=dialog]');
    await click('dialog [aria-haspopup=listbox]');
    await key('Escape');
    assert.ok(await first('dialog').isVisible());
    await key('Escape');
    await p.waitForSelector('header [aria-haspopup=dialog]:focus');
    for (const url of [
      '/',
      '/servicos',
      '/blog',
      '/projetos',
      '/cases',
      '/sobre',
      '/contato',
      '/politica-de-privacidade/' + 'x'.repeat(100),
      '/piano',
      '/wpp',
      '/404',
    ]) {
      await go(url);
      await noOverflow();
    }
  });
  await test('recursos e console', async () => {
    assert.deepEqual(logs.errors, []);
    assert.deepEqual(logs.failed, []);
  });
  await test('falha de módulo e recuperação', async () => {
    const { posts } = await data();
    const match = '**/assets/' + posts[0].slug + '-*.js';
    let attempts = 0;
    await p.route(match, (r) => {
      attempts++;
      return r.abort();
    });
    await go('/blog/' + posts[0].slug, 'main [role=alert]');
    assert.equal(attempts, 2);
    await p.unroute(match);
    await click('main button');
    await p.waitForSelector('main article h2');
  });
  await test('URI inválida', async () => {
    await p.route('**/%E0%A4%A', (r) =>
      r.fulfill({ path: path.resolve(process.env.SITE || 'build', 'index.html'), contentType: 'text/html' }),
    );
    await go('/%E0%A4%A');
    assert.match(await first('main h1').innerText(), /404/);
  });
  await ctx.close();
}).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
