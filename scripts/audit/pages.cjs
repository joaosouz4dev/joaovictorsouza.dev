const { run, data, out, stage } = require('./browser.cjs'),
  fs = require('node:fs');
const scenarios = {
  home: ['/', '.portfolio-hero'],
  sobre: ['/sobre'],
  servicos: ['/servicos'],
  cases: ['/cases'],
  projetos: ['/projetos'],
  blog: ['/blog'],
  contato: ['/contato'],
  politica: ['/politica-de-privacidade/Nubi'],
  wpp: ['/wpp', 'form'],
  whatsapp: ['/whatsapp', 'section h1'],
  zap: ['/zap', 'section h1'],
  matrix: ['/matrix', 'canvas'],
  piano: ['/piano', '.lume-key'],
  avatar: ['/avatar-lab', 'main'],
  erro: ['/nao-existe'],
  semServico: ['/servicos/ausente'],
  semCase: ['/cases/ausente'],
  semProjeto: ['/projetos/ausente'],
  semPost: ['/blog/ausente'],
  en: ['/services'],
  es: ['/servicios'],
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
run(async (make) => {
  const { services, cases, projects, posts } = await data();
  for (const [type, arr, folder] of [
    ['servico', services, 'servicos'],
    ['case', cases, 'cases'],
    ['projeto', projects, 'projetos'],
    ['artigo', posts, 'blog'],
  ])
    arr.forEach((v, i) => (scenarios[type + (i + 1)] = ['/' + folder + '/' + v.slug, 'main h1', v.title]));
  const results = {};
  const sizes = { desktop: [1440, 900], tablet: [768, 1024], mobile: [390, 844] };
  const queue = Object.entries(scenarios).filter(
    ([k]) => !process.env.SELECT || new RegExp(process.env.SELECT).test(k),
  );
  const jobs = Object.entries(sizes).map(async ([size, [w, h]]) => {
    const { ctx, p, go, logs } = await make(w, h);
    for (const [id, [url, sel, title]] of queue) {
      const key = size + '-' + id;
      const file = out + '/' + key + '.jpg';
      if (process.env.RESUME && fs.existsSync(file)) continue;
      try {
        await go(url, sel);
        await p.mouse.move(2, h - 1);
        if (['whatsapp', 'zap', 'erro', 'avatar', 'matrix'].includes(id)) await wait(1500);
        const info = await p.evaluate(() => ({
          heading: document.querySelector('main h1,h1')?.innerText,
          lang: document.documentElement.lang,
          overflow: document.documentElement.scrollWidth - innerWidth,
          main: !!document.querySelector('main'),
          title: document.title,
        }));
        if (id.startsWith('artigo') && !(await p.locator('main article').count()))
          throw Error('Sem corpo do post');
        if (title && !info.heading) throw Error('Sem título');
        await p.screenshot({ path: file, type: 'jpeg', quality: 81, timeout: 25000 });
        results[key] = { url, ...info };
        if (info.overflow > 0) process.exitCode = 1;
        if (info.overflow > 0 || !title || id.endsWith('0'))
          console.log(key, info.overflow, info.heading?.slice(0, 28));
      } catch (err) {
        process.exitCode = 1;
        console.log('FAIL', key, err.message.slice(0, 250));
        results[key] = { url, error: err.message.slice(0, 250) };
      }
    }
    console.log(size, JSON.stringify(logs).slice(0, 750));
    await ctx.close();
  });
  await Promise.all(jobs);
  fs.writeFileSync(out + '/../' + stage + '-pages.json', JSON.stringify(results, null, 2));
}).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
