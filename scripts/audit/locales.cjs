const { run, data } = require('./browser.cjs');
const assert = require('node:assert/strict');
run(async (make) => {
  const { localizedPath } = await import('../../src/config/routes.js');
  await Promise.all(
    ['en', 'es'].map(async (lang, index) => {
      const { ctx, p, logs, go } = await make(index ? 360 : 1280, 840, { locale: lang });
      const lists = await data(lang);
      let total = 0;
      const check = async (path, title) => {
        await go(path);
        await p.waitForSelector('html[lang^=' + lang + '] main h1');
        const h = await p.locator('main h1').first().innerText();
        if (title) assert.equal(h.trim().replace(/\s+/g, ' '), title.trim().replace(/\s+/g, ' '), path);
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, path);
        total++;
      };
      for (const key of ['home', 'about', 'services', 'cases', 'blog', 'projects', 'contact', 'privacy'])
        await check(localizedPath(key, lang));
      for (const [key, items] of Object.entries(lists)) {
        for (const item of items)
          await check(
            localizedPath(key.slice(0, -1), lang, item.slug),
            key === 'services' ? item.heroTitle : item.title,
          );
        console.log(lang, key, total);
      }
      assert.deepEqual(logs.errors, []);
      assert.deepEqual(logs.failed, []);
      await ctx.close();
    }),
  );
}).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
