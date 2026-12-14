const { run, out, stage } = require('./browser.cjs');
run(async (make) =>
  Promise.all(
    Object.entries({ desktop: [1440, 900], tablet: [768, 1024], mobile: [390, 844] }).map(
      async ([size, dims]) => {
        const { p, go, ctx } = await make(...dims, { permissions: [] });
        const shot = async (id, n = 450) => {
          await p.waitForTimeout(n);
          await p.screenshot({ path: out + '/' + size + '-' + id + '.jpg', quality: 83, timeout: 16000 });
        };
        await go('/wpp', '#phone');
        await p.locator('#phone').fill('5511999999999');
        await p.locator('#msg').fill('Café & chá?');
        if (stage === 'after') {
          await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
          await p.locator('form button[type=button]').click();
          await p.waitForSelector('form input[readonly]');
        }
        await p.locator('form').evaluate((el) => el.scrollIntoView({ block: 'center' }));
        await shot('copiar');
        await go('/piano', '.lume-key');
        const keys = p.locator('button').filter({ hasText: 'Atalhos' }).first();
        if (await keys.isVisible()) await keys.click();
        await shot('atalhos');
        await go('/matrix', 'canvas');
        await p.keyboard.press('h');
        await shot('controles');
        await go('/avatar-lab', '#avatar-lab-file');
        await p
          .locator('#avatar-lab-file')
          .setInputFiles({ name: 'teste.png', mimeType: 'image/png', buffer: Buffer.from('') });
        await shot('foto', 1100);
        await ctx.close();
        const lab = await make(...dims, { permissions: [] });
        await lab.p.addInitScript(() => {
          const orig = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
            return kind.includes('webgl') ? null : orig.call(this, kind, ...args);
          };
        });
        await lab.p.goto('/avatar-lab', { waitUntil: 'domcontentloaded' });
        await lab.p.waitForTimeout(2000);
        await lab.p.screenshot({ path: out + '/' + size + '-webgl.jpg', quality: 83, timeout: 16000 });
        await lab.ctx.close();
      },
    ),
  ),
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
