const { run, out } = require('./browser.cjs');
run(async (make) =>
  Promise.all(
    Object.entries({ desktop: [1440, 900], mobile: [390, 844], tablet: [768, 1024] }).map(
      async ([size, dims]) => {
        const { p, ctx, go, logs } = await make(...dims, { permissions: [] });
        p.setDefaultTimeout(3500);
        const loc = (s) => p.locator(s).first(),
          click = (s) => loc(s).click(),
          esc = () => p.keyboard.press('Escape'),
          wait = (n = 450) => p.waitForTimeout(n);
        const shot = async (id) => {
          await wait();
          await p.screenshot({ path: out + '/' + size + '-' + id + '.jpg', quality: 83, timeout: 15000 });
        };
        const scroll = async (s) => {
          await loc(s).evaluate((el) =>
            window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 98, behavior: 'instant' }),
          );
          await wait(150);
        };
        const step = async (id, task) => {
          if (process.env.SELECT && !new RegExp(process.env.SELECT).test(id)) return;
          try {
            await task();
          } catch (e) {
            process.exitCode = 1;
            console.log('FAIL', size, id, e.message.slice(0, 200));
          }
        };
        await step('nav', async () => {
          await go('/', '.portfolio-hero');
          const theme = 'header button[aria-label*="claro" i]';
          await click(theme);
          await shot('claro');
          await click('header button[aria-label*="escuro" i]');
          if (size !== 'desktop') {
            await click('header button[aria-haspopup=dialog]');
            await shot('menu');
          }
          await click((size === 'desktop' ? 'header' : 'dialog') + ' button[aria-haspopup=listbox]');
          await shot('idioma');
          await esc();
        });
        await step('home', async () => {
          await go('/', '.portfolio-hero');
          for (const [i, id] of [
            'hero',
            'portfolio',
            'bio',
            'skills',
            'stack',
            'experiencia',
            'cta',
            'conteudo',
            'canais',
          ].entries()) {
            if (!i) continue;
            await scroll('main > section:nth-of-type(' + (i + 1) + ')');
            await shot(id);
          }
          await scroll('footer');
          await shot('rodape');
        });
        await step('projetos', async () => {
          await go('/', '.project-tile');
          await scroll('#portfolio');
          for (let i = 0; i < 6; i++) {
            await p.locator('.project-tile').nth(i).click();
            await loc('dialog[open]').waitFor();
            await shot('modal' + (i + 1));
            await esc();
            await wait(350);
          }
          await scroll('#portfolio');
          await p.locator('#portfolio button[aria-pressed]').nth(1).click();
          await shot('filtroHome');
        });
        await step('case', async () => {
          await go('/cases', 'main button[aria-pressed]');
          await p.locator('main button[aria-pressed]').nth(1).click();
          await shot('filtroCase');
        });
        await step('faq', async () => {
          await go('/servicos/meta-ads-e-integracoes', 'main button[aria-expanded]');
          await scroll('main button[aria-expanded]');
          await click('main button[aria-expanded=false]');
          await shot('faq');
        });
        await step('wpp', async () => {
          await go('/wpp', '#phone');
          await loc('#phone').fill('1');
          await loc('#msg').focus();
          await shot('invalido');
          await loc('#phone').fill('11999999999');
          await loc('#msg').fill('Olá! Café & integração?');
          await shot('preenchido');
        });
        await step('piano', async () => {
          await go('/piano', '.lume-key');
          await click('[aria-label="Ajustes do piano"]');
          await shot('ajustes');
          await click('[aria-label="Ajustes do piano"]');
          await click('.lume-record-button');
          await p.keyboard.press('q');
          await wait(520);
          await click('.lume-record-button');
          await shot('gravacao');
          await click('.lume-song');
          await shot('guia');
        });
        await step('camera', async () => {
          await go('/avatar-lab', '#avatar-lab-file');
          await click('button[title="Usar câmera"]');
          await wait(800);
          await shot('camera');
        });
        console.log(size, JSON.stringify(logs).slice(0, 360));
        await ctx.close();
      },
    ),
  ),
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
