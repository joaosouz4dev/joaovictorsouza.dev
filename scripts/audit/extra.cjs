const { run, out, data } = require('./browser.cjs');
run(async (make) => {
  const { posts } = await data();
  await Promise.all(
    Object.entries({ desktop: [1440, 900], tablet: [768, 1024], mobile: [390, 844] }).map(
      async ([size, dims]) => {
        const { p, go, ctx } = await make(...dims, { permissions: [] });
        const shot = async (id, n = 320) => {
          await p.waitForTimeout(n);
          await p.screenshot({ path: out + '/' + size + '-' + id + '.jpg', quality: 83, timeout: 15000 });
        };
        await go('/politica-de-privacidade');
        await shot('politicaBase');
        await go('/whatsapp?phone=1', 'section h1');
        await shot('numero');
        for (const [id, path] of Object.entries({
          vazioBlog: '/blog?q=zzzz1111',
          vazioProjetos: '/projetos?q=zzzz1111',
          pagina: '/blog?page=2',
          busca: '/blog?q=Postgres',
          buscaProjetos: '/projetos?q=Lume',
        })) {
          await go(path);
          await shot(id);
        }
        await go('/blog/' + posts[0].slug);
        for (const tag of ['pre', 'table']) {
          const el = p.locator('main ' + tag).first();
          if (await el.count()) {
            await el.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 160));
            await shot(tag);
          }
        }
        await p.emulateMedia({ reducedMotion: 'no-preference' });
        await go('/', '.portfolio-hero');
        await shot('movimento', 1400);
        await p.emulateMedia({ reducedMotion: 'reduce' });
        await p.route('**/assets/sobre-*.js', (r) => r.abort());
        await p.goto('/sobre', { waitUntil: 'domcontentloaded' }).catch(() => {});
        await shot('falha', 1600);
        await p.unroute('**/assets/sobre-*.js');
        let release;
        const wait = new Promise((r) => (release = r));
        await p.route('**/assets/contato-*.js', async (r) => {
          await wait;
          await r.continue();
        });
        await p.goto('/contato', { waitUntil: 'domcontentloaded' });
        await shot('carregando', 650);
        release();
        await p.waitForSelector('main h1');
        await ctx.close();
      },
    ),
  );
}).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
