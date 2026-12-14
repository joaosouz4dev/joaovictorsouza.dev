const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(pathToFileURL(path.resolve('docs/ux-ui-audit/catalog/index.html')).href);
    const total = await p.locator('#list a').count();
    assert.equal(total, 265);
    const checked = await p.evaluate(async () => {
      const dimensions = { desktop: [1440, 900], mobile: [390, 844], tablet: [768, 1024] };
      let pairs = 0;
      for (const entry of window.audit.entries) {
        if (!window.audit.items[entry.issue]) throw Error(entry.id);
        for (const size of entry.sizes) {
          for (const stage of ['before', 'after']) {
            const img = new Image();
            img.src = '../screenshots/' + stage + '/' + size + '-' + entry.id + '.jpg';
            await img.decode();
            const [w, h] = dimensions[size];
            if (img.naturalWidth !== w || img.naturalHeight !== h) throw Error(img.src);
          }
          pairs++;
        }
      }
      return pairs;
    });
    assert.equal(checked, 794);
    await p.locator('#group').selectOption('Artigos');
    assert.equal(await p.locator('#list a').count(), 155);
    await p.locator('#search').fill('subtransacoes');
    await p.locator('#list a').first().click();
    await p.locator('#size').selectOption('tablet');
    assert.match(await p.locator('#before').getAttribute('src'), /tablet-artigo/);
    await p.locator('#reset').click();
    await p.locator('#priority').selectOption('P0');
    assert.ok((await p.locator('#list a').count()) > 0);
    await p.locator('#search').fill('zzzz111');
    assert.ok(await p.locator('#empty').isVisible());
    await p.locator('#reset').click();
    await p.locator('#search').fill('menu em telas');
    assert.equal(await p.locator('#size option').count(), 2);
    await p.locator('#reset').click();
    for (const width of [320, 390, 768, 1440]) {
      await p.setViewportSize({ width, height: 880 });
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
        0,
        String(width),
      );
    }
    assert.deepEqual(errors, []);
    console.log('OK', total, 'interfaces', checked, 'pairs');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
