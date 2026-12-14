const { run, data, out, stage } = require('./browser.cjs'),
  fs = require('node:fs');
run(async (make) => {
  const { services, posts, projects, cases } = await data();
  const paths = [
    '/',
    '/sobre',
    '/contato',
    '/politica-de-privacidade/Nubi',
    '/blog',
    '/blog/' + posts[0].slug,
    '/servicos',
    '/servicos/' + services[0].slug,
    '/cases',
    '/cases/' + cases[0].slug,
    '/projetos',
    '/projetos/' + projects[0].slug,
    '/404',
    '/wpp',
    '/avatar-lab',
    '/piano',
    '/matrix',
    '/whatsapp',
  ];
  const results = {};
  await Promise.all(
    ['light', 'dark'].map(async (theme) => {
      const { ctx, p, go } = await make(1280, 850, { colorScheme: theme });
      await go('/', '.portfolio-hero');
      if (
        (await p.evaluate(() => document.documentElement.classList.contains('dark'))) !==
        (theme === 'dark')
      )
        await p.locator('header button[aria-label*="modo"]').first().click();
      for (const path of paths) {
        await go(
          path,
          path === '/matrix'
            ? 'canvas'
            : path === '/piano'
              ? '.lume-key'
              : path === '/avatar-lab'
                ? '#avatar-lab-file'
                : path === '/wpp'
                  ? '#phone'
                  : path === '/whatsapp'
                    ? 'section h1'
                    : 'main h1',
        );
        await p.waitForTimeout(380);
        await p.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
        const items = await p.evaluate(async () => {
          const a = await window.axe.run({
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
          });
          return a.violations.map((v) => [
            v.id,
            v.nodes.length,
            v.nodes.slice(0, 6).map((n) => [n.target[0], n.failureSummary]),
          ]);
        });
        results[theme + path] = items;
        if (stage === 'after' && items.length) process.exitCode = 1;
        if (items.length)
          console.log(
            theme,
            path.slice(0, 17),
            items.map((v) => v.slice(0, 2)),
          );
      }
      await ctx.close();
    }),
  );
  fs.writeFileSync(out + '/../' + stage + '-axe.json', JSON.stringify(results, null, 2));
}).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
