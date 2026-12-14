// A pré-renderização em Node continua usando blog/content.js. No navegador,
// o Suspense e o RouteLoadBoundary tratam a espera e as falhas de rede.
// Excluir o índice é essencial: ele importa todos os artigos de uma vez.
const loaders = import.meta.glob(['../blog/posts/*.js', '!../blog/posts/index.js'], {
  import: 'default',
});
const requests = new Map();

export function loadPost(slug) {
  if (!requests.has(slug)) {
    const load = loaders[`../blog/posts/${slug}.js`];
    if (!load) throw new Error(`Artigo sem conteúdo: ${slug}`);
    requests.set(slug, load());
  }
  return requests.get(slug);
}
