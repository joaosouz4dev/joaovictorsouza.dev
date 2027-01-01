// Conteudo do artigo: extensao de navegador em Manifest V3, contextos de
// execucao, ciclo de vida do service worker, onde guardar estado, escritor
// unico entre abas, alarmes no lugar de timers e atualizacao pela loja.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }], repo?: { name, description, url } }

// Os exemplos sao os mesmos nos tres idiomas: so os comentarios mudam.
const manifestCode = `{
  "manifest_version": 3,
  "name": "Focus Notes",
  "version": "1.0.0",
  "minimum_chrome_version": "120",
  "background": { "service_worker": "background.js", "type": "module" },
  "action": { "default_popup": "popup.html" },
  "permissions": ["storage", "alarms"],
  "optional_host_permissions": ["https://api.example.com/*"],
  "content_scripts": [
    {
      "matches": ["https://app.example.com/*"],
      "js": ["content.js"],
      "run_at": "document_idle"
    }
  ]
}`;

const buildLifecycleCode = ({ wrongMemory, wrongLate, right, readEachTime }) => `// ${wrongMemory}
let opened = 0;
chrome.runtime.onMessage.addListener(() => {
  opened += 1;
});

// ${wrongLate}
chrome.storage.local.get('enabled').then(({ enabled }) => {
  if (enabled) chrome.tabs.onUpdated.addListener(markTab);
});

// ${right}
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo) => {
  if (changeInfo.status !== 'complete') return;
  // ${readEachTime}
  const { enabled = true } = await chrome.storage.local.get('enabled');
  if (!enabled) return;
  await chrome.action.setBadgeText({ tabId, text: 'on' });
});`;

const buildStateCode = ({ file, defaults, queue, keepAlive, background, untrusted, channel }) => `// ${file}
// ${defaults}
const DEFAULTS = { schema: 2, notes: [] };

export async function readState() {
  const { state } = await chrome.storage.local.get('state');
  return { ...DEFAULTS, ...state };
}

// ${queue}
let queue = Promise.resolve();

export function updateState(mutate) {
  const run = queue.then(async () => {
    const next = mutate(await readState());
    await chrome.storage.local.set({ state: next });
    return next;
  });
  // ${keepAlive}
  queue = run.catch(() => {});
  return run;
}

// ${background}
import { updateState } from './state.js';

const handlers = {
  'note:add': (state, { text }) => {
    // ${untrusted}
    if (typeof text !== 'string' || text.length === 0 || text.length > 2000) {
      throw new RangeError('invalid text');
    }
    const note = { id: crypto.randomUUID(), text, pinned: false, createdAt: Date.now() };
    return { ...state, notes: [...state.notes, note] };
  },
  'note:remove': (state, { id }) => ({
    ...state,
    notes: state.notes.filter((note) => note.id !== id),
  }),
};

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const handler = handlers[message?.type];
  if (!handler) return false;
  updateState((state) => handler(state, message))
    .then((state) => sendResponse({ ok: true, count: state.notes.length }))
    .catch((error) => sendResponse({ ok: false, error: String(error) }));
  // ${channel}
  return true;
});`;

const buildViewCode = ({ file, first, changed, write }) => `// ${file}
import { readState } from './state.js';

const list = document.querySelector('#notes');

function render(state) {
  list.replaceChildren(
    ...state.notes.map((note) => {
      const item = document.createElement('li');
      item.textContent = note.text;
      return item;
    }),
  );
}

// ${first}
render(await readState());

// ${changed}
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.state) {
    render(changes.state.newValue ?? { notes: [] });
  }
});

// ${write}
document.querySelector('#form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const input = event.target.elements.text;
  const reply = await chrome.runtime.sendMessage({ type: 'note:add', text: input.value });
  if (reply?.ok) input.value = '';
});`;

const buildAlarmCode = ({ ensure, everyStart, migrate, timeout, stamp }) => `import { readState, updateState } from './state.js';

// ${ensure}
async function ensureAlarm() {
  const alarm = await chrome.alarms.get('sync');
  if (!alarm) await chrome.alarms.create('sync', { periodInMinutes: 15 });
}
// ${everyStart}
ensureAlarm();

chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason !== 'update') return;
  // ${migrate}
  const { state } = await chrome.storage.local.get('state');
  if (!state || state.schema >= 2) return;
  await updateState((current) => ({
    ...current,
    schema: 2,
    notes: current.notes.map((note) => ({ pinned: false, ...note })),
  }));
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== 'sync') return;
  const { notes } = await readState();
  // ${timeout}
  const response = await fetch('https://api.example.com/notes', {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ notes }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) return;
  // ${stamp}
  await chrome.storage.local.set({ lastSyncAt: Date.now() });
});`;

const pt = {
  intro:
    'Uma extensão de navegador parece uma página web pequena: HTML, JavaScript e um arquivo de manifesto. A surpresa vem na segunda semana, quando o contador zera sozinho, o listener para de disparar e a nota salva em uma aba não aparece na outra. Quase sempre a causa é a mesma: no Manifest V3 o código de fundo é um service worker que o navegador encerra quando fica ocioso, e cada aba, popup e página da extensão roda em um contexto separado, com memória própria. A JVS Software mantém a Mornio, uma extensão de nova guia com tarefas e notas, e este artigo reúne os padrões que esse tipo de produto exige. O código é uma versão reduzida e didática, escrita para o texto, não o código da Mornio. Os limites citados são os documentados pelo Chrome; confira a documentação antes de depender de um número exato, porque eles mudam entre versões.',
  sections: [
    {
      title: 'As peças de uma extensão e onde cada uma vive',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de escrever código, vale desenhar quais contextos existem. Cada um é um ambiente JavaScript isolado: variáveis globais não são compartilhadas, e o tempo de vida é diferente em cada caso. A maior parte dos bugs de estado nasce de tratar esses contextos como se fossem um programa só.',
        },
        {
          type: 'table',
          columns: ['Contexto', 'Tempo de vida', 'Acesso ao DOM', 'Uso típico'],
          rows: [
            ['Service worker', 'Acorda por evento, encerra ocioso', 'Nenhum', 'Regras, rede, alarmes, escrita de estado'],
            ['Content script', 'Enquanto a página da aba existir', 'DOM da página visitada', 'Ler ou alterar a página'],
            ['Popup', 'Até o popup fechar', 'DOM próprio', 'Ação rápida do usuário'],
            ['Página da extensão (opções, nova guia)', 'Enquanto a aba estiver aberta', 'DOM próprio', 'Interface completa'],
            ['Documento offscreen', 'Criado e fechado sob demanda', 'DOM oculto', 'Áudio, clipboard, parser de HTML'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'O manifesto declara essas peças e o que a extensão pode fazer. O exemplo abaixo é o ponto de partida usado no restante do artigo: um service worker como módulo, um popup, um content script em um único domínio e o acesso à API remota pedido como permissão opcional.',
        },
        {
          type: 'code',
          value: manifestCode,
        },
        {
          type: 'paragraph',
          value:
            'Três mudanças do Manifest V3 pegam quem vem da versão anterior. A página de fundo persistente deixou de existir. Código hospedado remotamente é proibido: todo script executado precisa estar dentro do pacote revisado pela loja. E o bloqueio de requisições passou do webRequest para regras declarativas do declarativeNetRequest. O service worker também não tem DOM nem window: quando a tarefa exige um, como tocar áudio ou usar o DOMParser, o caminho é um documento offscreen.',
        },
      ],
    },
    {
      title: 'O service worker dorme: as regras do ciclo de vida',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O navegador inicia o service worker quando chega um evento que ele escuta e o encerra pouco depois de ele ficar sem trabalho. Isso economiza memória em quem tem dezenas de extensões instaladas, e muda as regras para o seu código.',
        },
        {
          type: 'table',
          columns: ['Situação', 'O que o Chrome faz'],
          rows: [
            ['30 segundos sem evento nem chamada de API da extensão', 'Encerra o worker'],
            ['Um único evento ou chamada de API levando mais de 5 minutos', 'Encerra o worker'],
            ['Resposta de um fetch demorando mais de 30 segundos para chegar', 'Encerra o worker'],
            ['Novo evento depois do encerramento', 'Inicia o worker de novo e executa o arquivo do topo'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Duas consequências seguem direto dessa tabela. Primeira: toda variável global volta ao valor inicial a cada início, então memória não serve para guardar estado. Segunda: como o arquivo é executado do topo antes de o evento ser entregue, os listeners precisam ser registrados de forma síncrona, no nível mais alto do script. Um listener registrado dentro de um then ou depois de um await pode chegar tarde, e o evento que acordou o worker se perde.',
        },
        {
          type: 'code',
          value: buildLifecycleCode({
            wrongMemory: 'ERRADO: o contador volta a zero toda vez que o worker é encerrado.',
            wrongLate: 'ERRADO: o listener só existe depois da leitura; o evento que acordou o worker já passou.',
            right: 'CERTO: o listener é registrado na carga do arquivo, sempre.',
            readEachTime: 'A configuração é lida do storage a cada evento, não de uma variável.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'O que torna esse bug traiçoeiro é que ele não aparece durante o desenvolvimento. Com o DevTools do service worker aberto, o Chrome mantém o worker vivo, e tudo funciona. Para testar de verdade, feche o DevTools, espere pouco mais de 30 segundos e repita a ação, ou encerre o worker manualmente em chrome://serviceworker-internals. Trate cada evento como se fosse o primeiro depois de um reinício, porque em produção ele frequentemente é.',
        },
      ],
    },
    {
      title: 'Onde guardar estado: quatro lugares, quatro comportamentos',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Se a memória não serve, a pergunta vira qual armazenamento usar. A API chrome.storage tem três áreas com durações e limites diferentes, e o IndexedDB continua disponível para volume maior. Escolher errado produz sintomas distintos: dado que some ao fechar o navegador, escrita recusada por cota ou configuração que não acompanha o usuário em outra máquina.',
        },
        {
          type: 'table',
          columns: ['Onde', 'Dura até', 'Limite aproximado', 'Serve para'],
          rows: [
            ['Variável global', 'O worker ser encerrado', 'Memória do processo', 'Cache que pode ser recalculado'],
            ['storage.session', 'O navegador fechar ou a extensão recarregar', '10 MB, em memória', 'Estado por aba, tokens de curta duração'],
            ['storage.local', 'A extensão ser removida', '10 MB, sem limite com unlimitedStorage', 'Dados do usuário neste aparelho'],
            ['storage.sync', 'A extensão ser removida, sincronizado com a conta', '100 KB no total, 8 KB por item', 'Preferências pequenas'],
            ['IndexedDB', 'A extensão ser removida', 'Cota do disco', 'Coleções grandes, busca por índice'],
          ],
        },
        {
          type: 'list',
          items: [
            'storage.session não é exposto a content scripts por padrão. Para liberar, é preciso chamar setAccessLevel, e vale pensar duas vezes antes de entregar esse estado a um script que roda dentro de uma página de terceiros.',
            'storage.sync limita a frequência de escrita. Salvar a cada tecla digitada estoura a cota; agrupe as alterações e grave depois de uma pausa.',
            'Estado por aba vai em storage.session com o tabId na chave, e precisa ser apagado em tabs.onRemoved. Sem a limpeza, a área enche com abas que já não existem.',
            'Nenhuma dessas áreas é criptografada. Token de longa duração e dado sensível não devem ficar em storage.local sem necessidade clara.',
          ],
        },
      ],
    },
    {
      title: 'O estado que some entre uma aba e outra',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Com o dado no storage, o problema muda de lugar. Uma extensão de nova guia pode ter dez cópias da mesma página abertas, mais o popup. Se cada uma lê o estado ao abrir e guarda em memória, elas divergem na primeira alteração. Pior: chrome.storage não tem transação. Ler, modificar e gravar a partir de dois contextos ao mesmo tempo faz a segunda gravação apagar a primeira sem erro nenhum.',
        },
        {
          type: 'diagram',
          value: `Sem escritor único (duas abas, uma nota some)

Aba A: get -> [n1]            set -> [n1, n2]
Aba B: get -> [n1]                      set -> [n1, n3]   <- n2 perdida

Com escritor único

Aba A --sendMessage('note:add')--+
Aba B --sendMessage('note:add')--+--> service worker --> fila --> storage.local
Popup --sendMessage('note:remove')+                                   |
                                                                      v
Aba A, Aba B, Popup  <------------- storage.onChanged ----------------+`,
        },
        {
          type: 'paragraph',
          value:
            'A regra que resolve os dois problemas: um único contexto escreve, todos os outros pedem a alteração por mensagem e se atualizam pelo evento storage.onChanged. O service worker é o candidato natural, porque existe uma instância só. Dentro dele, uma fila de promessas garante que cada alteração leia o resultado da anterior.',
        },
        {
          type: 'code',
          value: buildStateCode({
            file: 'state.js',
            defaults: 'Valores padrão cobrem a primeira execução e campos criados em versões novas.',
            queue: 'Cada alteração espera a anterior terminar antes de ler.',
            keepAlive: 'Uma alteração que falha não pode travar as próximas.',
            background: 'background.js',
            untrusted: 'A mensagem pode vir de um content script em uma página comprometida: valide.',
            channel: 'Mantém o canal aberto até sendResponse ser chamado de forma assíncrona.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'A fila vive em memória, e isso é seguro aqui: o Chrome não encerra o worker enquanto um evento está em andamento, e uma fila vazia não tem nada a perder. Do lado da interface, o código fica pequeno. A página não guarda uma cópia que possa envelhecer: ela desenha o que está no storage e redesenha sempre que ele muda, não importa quem mudou.',
        },
        {
          type: 'code',
          value: buildViewCode({
            file: 'popup.js ou newtab.js, carregado com <script type="module">',
            first: 'Primeiro desenho: lê direto do storage, sem acordar o worker.',
            changed: 'Qualquer aba, o popup ou o próprio worker alterou: redesenha.',
            write: 'Escrita sempre por mensagem, nunca com storage.set a partir da página.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'Esse desenho tem um custo: o estado inteiro é regravado a cada alteração. Para algumas centenas de notas, é irrelevante. Quando a coleção cresce, separe em chaves por item ou mova para o IndexedDB, mantendo a mesma regra de escritor único.',
        },
      ],
    },
    {
      title: 'Tempo e trabalho longo: alarmes no lugar de setInterval',
      blocks: [
        {
          type: 'paragraph',
          value:
            'setTimeout e setInterval são cancelados quando o worker é encerrado. Um intervalo de cinco minutos simplesmente nunca dispara, porque o worker dorme aos 30 segundos. Para trabalho periódico existe chrome.alarms, que acorda o worker na hora marcada. O período mínimo é de 30 segundos a partir do Chrome 120.',
        },
        {
          type: 'code',
          value: buildAlarmCode({
            ensure: 'Alarmes podem ser limpos quando o navegador reinicia: confira, não presuma.',
            everyStart: 'Executa a cada início do worker; a criação só acontece se o alarme faltar.',
            migrate: 'Migração de dados quando a versão nova muda o formato salvo.',
            timeout: 'Limite menor que os 30 segundos que o Chrome tolera esperando a resposta.',
            stamp: 'Progresso gravado no storage: o próximo início sabe onde parou.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'O fetch para outro domínio depende da permissão de host, que neste manifesto é opcional: peça com chrome.permissions.request a partir de um clique do usuário, no momento em que ele ativa a sincronização. Para trabalho que não cabe em uma execução, como importar milhares de itens, divida em lotes e grave um cursor no storage a cada lote. Se o worker for encerrado no meio, o próximo alarme continua do cursor em vez de recomeçar. Manter o worker acordado à força com truques de ping funciona até a próxima mudança do navegador e gasta a bateria de quem instalou.',
        },
      ],
    },
    {
      title: 'Permissões, atualização e o que não dá para corrigir em minutos',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Uma extensão é distribuída pela loja, e isso muda a operação em relação a um sistema web. Toda versão passa por revisão antes de chegar ao usuário, e o navegador aplica a atualização no ritmo dele. Um erro publicado fica instalado por horas ou dias, então vale tratar cada versão com mais cuidado do que um deploy comum.',
        },
        {
          type: 'list',
          items: [
            'Peça o mínimo de permissões. Acesso a todos os sites gera o aviso mais assustador na instalação e tende a alongar a revisão. Prefira activeTab, domínios específicos e optional_host_permissions pedidas na hora do uso.',
            'Adicionar uma permissão obrigatória em uma atualização pode desativar a extensão até o usuário aceitar o novo aviso. Permissão nova entra como opcional sempre que possível.',
            'Depois de uma atualização, content scripts antigos continuam nas abas abertas, sem ligação com a extensão. Qualquer chamada a chrome.runtime neles lança "Extension context invalidated". Capture o erro e pare o script ou peça para recarregar a página.',
            'Mudou o formato do dado salvo? Migre em runtime.onInstalled com reason igual a update, e faça o código novo aceitar o formato antigo, porque a migração pode falhar no meio.',
            'Teste o pacote que será enviado, não a pasta de desenvolvimento: a política de segurança de conteúdo proíbe script inline e eval, e um arquivo que ficou de fora do pacote só aparece como erro para o usuário.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Sobre outros navegadores: Edge e Brave usam o mesmo motor e aceitam o mesmo pacote. O Firefox também suporta Manifest V3, mas com página de evento no lugar do service worker, declarada em background.scripts. Desde a versão 121 de ambos, é possível declarar as duas chaves no mesmo manifesto, e cada navegador usa a que entende. As regras deste artigo valem igual, porque a página de evento do Firefox também é encerrada quando ociosa.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Posso manter o service worker sempre ativo?',
      answer:
        'Não como regra. Existem exceções documentadas, como uma conexão WebSocket com troca de mensagens ou um host nativo conectado, que estendem a vida do worker, mas nenhuma garante que ele nunca será encerrado: o navegador reinicia, a extensão atualiza, o processo pode cair. O código precisa funcionar a partir de um início limpo de qualquer forma, então é melhor projetar para isso desde o começo.',
    },
    {
      question: 'Devo usar storage.local ou storage.sync para os dados do usuário?',
      answer:
        'storage.sync para preferências pequenas que devem acompanhar a conta, como tema e idioma. storage.local para o conteúdo em si, como notas e tarefas, porque o sync tem cerca de 100 KB no total e 8 KB por item. Se o produto precisa sincronizar conteúdo entre aparelhos, isso pede um servidor próprio com conta de usuário, não o storage.sync.',
    },
    {
      question: 'Por que a extensão funciona com o DevTools aberto e falha para o usuário?',
      answer:
        'Porque inspecionar o service worker o mantém vivo, e o bug depende do encerramento. Variável global, listener registrado depois de um await e setInterval funcionam enquanto o worker não dorme. Feche o DevTools, espere mais de 30 segundos e repita o fluxo. Se o comportamento mudar, há estado em memória ou um listener tardio em algum ponto.',
    },
  ],
  conclusion: {
    title: 'Projete para o worker que acabou de acordar',
    description:
      'Quase tudo que dá errado em uma extensão Manifest V3 vem de supor que o código de fundo continua rodando e que as abas enxergam a mesma memória. Registrar listeners no topo, guardar estado no storage certo, ter um único escritor e trocar timers por alarmes resolve a maior parte, e o restante é disciplina de publicação. A JVS Software constrói extensões, aplicativos e integrações sob medida, do protótipo à versão publicada na loja. Se a sua empresa precisa levar uma ferramenta para dentro do navegador da equipe ou dos clientes, podemos avaliar o escopo e os riscos junto com você.',
    cta: 'Conversar sobre uma extensão sob medida',
  },
  related: [
    { label: 'Automação e Integrações', to: '/servicos/automacao-e-integracoes' },
    {
      label: 'Minha câmera virtual com blur e auto-framing: um NVIDIA Broadcast só para a câmera',
      to: '/blog/camera-virtual-blur-auto-framing-mediapipe',
    },
    {
      label: 'WPPConnect Cloud por dentro: como hospedar sessões de WhatsApp para vários clientes',
      to: '/blog/wppconnect-cloud-por-dentro-como-hospedar-sessoes-de-whatsapp-para-varios-clientes-isolar-cada-conta-e-cobrar-por-conexao',
    },
  ],
};

const en = {
  intro:
    'A browser extension looks like a small web page: HTML, JavaScript and a manifest file. The surprise comes in the second week, when the counter resets by itself, the listener stops firing and the note saved in one tab does not show up in another. The cause is almost always the same: in Manifest V3 the background code is a service worker that the browser shuts down when it goes idle, and every tab, popup and extension page runs in a separate context with its own memory. JVS Software maintains Mornio, a new tab extension with tasks and notes, and this article gathers the patterns that this kind of product demands. The code is a reduced, teaching version written for this text, not the Mornio code. The limits quoted are the ones documented by Chrome; check the documentation before relying on an exact number, because they change between versions.',
  sections: [
    {
      title: 'The parts of an extension and where each one lives',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Before writing code, it pays to draw which contexts exist. Each one is an isolated JavaScript environment: global variables are not shared, and the lifetime differs in each case. Most state bugs come from treating these contexts as if they were a single program.',
        },
        {
          type: 'table',
          columns: ['Context', 'Lifetime', 'DOM access', 'Typical use'],
          rows: [
            ['Service worker', 'Wakes on events, shut down when idle', 'None', 'Rules, network, alarms, state writes'],
            ['Content script', 'As long as the page in the tab exists', 'DOM of the visited page', 'Read or change the page'],
            ['Popup', 'Until the popup closes', 'Its own DOM', 'Quick user action'],
            ['Extension page (options, new tab)', 'While the tab stays open', 'Its own DOM', 'Full interface'],
            ['Offscreen document', 'Created and closed on demand', 'Hidden DOM', 'Audio, clipboard, HTML parsing'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The manifest declares these parts and what the extension is allowed to do. The example below is the starting point used in the rest of the article: a service worker as a module, a popup, a content script on a single domain and access to the remote API requested as an optional permission.',
        },
        {
          type: 'code',
          value: manifestCode,
        },
        {
          type: 'paragraph',
          value:
            'Three Manifest V3 changes catch people coming from the previous version. The persistent background page no longer exists. Remotely hosted code is forbidden: every script that runs must be inside the package reviewed by the store. And request blocking moved from webRequest to the declarative rules of declarativeNetRequest. The service worker also has no DOM and no window: when a task needs one, such as playing audio or using DOMParser, the way is an offscreen document.',
        },
      ],
    },
    {
      title: 'The service worker goes to sleep: the lifecycle rules',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The browser starts the service worker when an event it listens to arrives and shuts it down shortly after it runs out of work. This saves memory for people with dozens of extensions installed, and it changes the rules for your code.',
        },
        {
          type: 'table',
          columns: ['Situation', 'What Chrome does'],
          rows: [
            ['30 seconds with no event and no extension API call', 'Shuts the worker down'],
            ['A single event or API call taking longer than 5 minutes', 'Shuts the worker down'],
            ['A fetch response taking more than 30 seconds to arrive', 'Shuts the worker down'],
            ['A new event after shutdown', 'Starts the worker again and runs the file from the top'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Two consequences follow directly from that table. First: every global variable returns to its initial value on each start, so memory is no place to keep state. Second: because the file runs from the top before the event is delivered, listeners must be registered synchronously, at the top level of the script. A listener registered inside a then or after an await may arrive late, and the event that woke the worker is lost.',
        },
        {
          type: 'code',
          value: buildLifecycleCode({
            wrongMemory: 'WRONG: the counter goes back to zero every time the worker is shut down.',
            wrongLate: 'WRONG: the listener only exists after the read; the event that woke the worker is gone.',
            right: 'RIGHT: the listener is registered when the file loads, always.',
            readEachTime: 'The setting is read from storage on each event, not from a variable.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'What makes this bug treacherous is that it does not show up during development. With the service worker DevTools open, Chrome keeps the worker alive and everything works. To test for real, close DevTools, wait a little over 30 seconds and repeat the action, or stop the worker manually at chrome://serviceworker-internals. Treat every event as if it were the first one after a restart, because in production it often is.',
        },
      ],
    },
    {
      title: 'Where to keep state: four places, four behaviors',
      blocks: [
        {
          type: 'paragraph',
          value:
            'If memory will not do, the question becomes which storage to use. The chrome.storage API has three areas with different durations and limits, and IndexedDB remains available for larger volumes. Choosing wrong produces distinct symptoms: data that vanishes when the browser closes, a write rejected by quota or a setting that does not follow the user to another machine.',
        },
        {
          type: 'table',
          columns: ['Where', 'Lasts until', 'Approximate limit', 'Good for'],
          rows: [
            ['Global variable', 'The worker is shut down', 'Process memory', 'A cache that can be recomputed'],
            ['storage.session', 'The browser closes or the extension reloads', '10 MB, in memory', 'Per-tab state, short-lived tokens'],
            ['storage.local', 'The extension is removed', '10 MB, unlimited with unlimitedStorage', 'User data on this device'],
            ['storage.sync', 'The extension is removed, synced with the account', '100 KB in total, 8 KB per item', 'Small preferences'],
            ['IndexedDB', 'The extension is removed', 'Disk quota', 'Large collections, indexed lookups'],
          ],
        },
        {
          type: 'list',
          items: [
            'storage.session is not exposed to content scripts by default. Opening it requires a call to setAccessLevel, and it is worth thinking twice before handing that state to a script running inside a third-party page.',
            'storage.sync limits how often you can write. Saving on every keystroke blows the quota; batch the changes and write after a pause.',
            'Per-tab state goes in storage.session with the tabId in the key, and must be deleted on tabs.onRemoved. Without that cleanup, the area fills up with tabs that no longer exist.',
            'None of these areas is encrypted. Long-lived tokens and sensitive data should not sit in storage.local without a clear need.',
          ],
        },
      ],
    },
    {
      title: 'The state that vanishes between tabs',
      blocks: [
        {
          type: 'paragraph',
          value:
            'With the data in storage, the problem moves elsewhere. A new tab extension may have ten copies of the same page open, plus the popup. If each one reads the state when it opens and keeps it in memory, they diverge at the first change. Worse: chrome.storage has no transactions. Reading, modifying and writing from two contexts at the same time makes the second write erase the first with no error at all.',
        },
        {
          type: 'diagram',
          value: `Without a single writer (two tabs, one note lost)

Tab A: get -> [n1]            set -> [n1, n2]
Tab B: get -> [n1]                      set -> [n1, n3]   <- n2 lost

With a single writer

Tab A --sendMessage('note:add')--+
Tab B --sendMessage('note:add')--+--> service worker --> queue --> storage.local
Popup --sendMessage('note:remove')+                                    |
                                                                       v
Tab A, Tab B, Popup  <------------- storage.onChanged -----------------+`,
        },
        {
          type: 'paragraph',
          value:
            'The rule that solves both problems: a single context writes, all the others request the change by message and update themselves from the storage.onChanged event. The service worker is the natural candidate, because there is only one instance of it. Inside it, a promise queue guarantees that each change reads the result of the previous one.',
        },
        {
          type: 'code',
          value: buildStateCode({
            file: 'state.js',
            defaults: 'Defaults cover the first run and fields created in newer versions.',
            queue: 'Each change waits for the previous one to finish before reading.',
            keepAlive: 'A change that fails must not block the next ones.',
            background: 'background.js',
            untrusted: 'The message may come from a content script in a compromised page: validate.',
            channel: 'Keeps the channel open until sendResponse is called asynchronously.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'The queue lives in memory, and that is safe here: Chrome does not shut the worker down while an event is in progress, and an empty queue has nothing to lose. On the interface side, the code stays small. The page does not hold a copy that can go stale: it draws what is in storage and redraws whenever it changes, no matter who changed it.',
        },
        {
          type: 'code',
          value: buildViewCode({
            file: 'popup.js or newtab.js, loaded with <script type="module">',
            first: 'First draw: reads straight from storage, without waking the worker.',
            changed: 'Any tab, the popup or the worker itself made a change: redraw.',
            write: 'Writes always go by message, never storage.set from the page.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'This design has a cost: the whole state is rewritten on every change. For a few hundred notes, that is irrelevant. When the collection grows, split it into one key per item or move it to IndexedDB, keeping the same single-writer rule.',
        },
      ],
    },
    {
      title: 'Time and long work: alarms instead of setInterval',
      blocks: [
        {
          type: 'paragraph',
          value:
            'setTimeout and setInterval are cancelled when the worker is shut down. A five-minute interval simply never fires, because the worker goes to sleep at 30 seconds. For periodic work there is chrome.alarms, which wakes the worker at the scheduled time. The minimum period is 30 seconds from Chrome 120 onward.',
        },
        {
          type: 'code',
          value: buildAlarmCode({
            ensure: 'Alarms may be cleared when the browser restarts: check, do not assume.',
            everyStart: 'Runs on every worker start; creation only happens if the alarm is missing.',
            migrate: 'Data migration when the new version changes the stored format.',
            timeout: 'A limit below the 30 seconds Chrome tolerates waiting for the response.',
            stamp: 'Progress written to storage: the next start knows where it stopped.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'The fetch to another domain depends on the host permission, which is optional in this manifest: request it with chrome.permissions.request from a user click, at the moment the user turns sync on. For work that does not fit in one run, such as importing thousands of items, split it into batches and write a cursor to storage after each batch. If the worker is shut down midway, the next alarm resumes from the cursor instead of starting over. Forcing the worker to stay awake with ping tricks works until the next browser change and drains the battery of whoever installed it.',
        },
      ],
    },
    {
      title: 'Permissions, updates and what cannot be fixed in minutes',
      blocks: [
        {
          type: 'paragraph',
          value:
            'An extension is distributed through the store, and that changes operations compared with a web system. Every version goes through review before reaching users, and the browser applies the update at its own pace. A published mistake stays installed for hours or days, so each version deserves more care than an ordinary deploy.',
        },
        {
          type: 'list',
          items: [
            'Request the minimum permissions. Access to all sites triggers the scariest install warning and tends to lengthen the review. Prefer activeTab, specific domains and optional_host_permissions requested at the time of use.',
            'Adding a required permission in an update can disable the extension until the user accepts the new warning. Make new permissions optional whenever possible.',
            'After an update, old content scripts stay in the open tabs with no link to the extension. Any chrome.runtime call in them throws "Extension context invalidated". Catch the error and stop the script or ask for a page reload.',
            'Did the stored data format change? Migrate in runtime.onInstalled with reason equal to update, and make the new code accept the old format, because the migration can fail midway.',
            'Test the package you will upload, not the development folder: the content security policy forbids inline scripts and eval, and a file left out of the package only shows up as an error for the user.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'About other browsers: Edge and Brave use the same engine and accept the same package. Firefox also supports Manifest V3, but with an event page in place of the service worker, declared in background.scripts. Since version 121 of both, you can declare the two keys in the same manifest, and each browser uses the one it understands. The rules in this article apply equally, because the Firefox event page is also shut down when idle.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can I keep the service worker always active?',
      answer:
        'Not as a rule. There are documented exceptions, such as a WebSocket connection exchanging messages or a connected native host, that extend the life of the worker, but none guarantees that it will never be shut down: the browser restarts, the extension updates, the process can crash. The code has to work from a clean start anyway, so it is better to design for that from the beginning.',
    },
    {
      question: 'Should I use storage.local or storage.sync for user data?',
      answer:
        'storage.sync for small preferences that should follow the account, such as theme and language. storage.local for the content itself, such as notes and tasks, because sync has about 100 KB in total and 8 KB per item. If the product needs to sync content across devices, that calls for your own server with user accounts, not storage.sync.',
    },
    {
      question: 'Why does the extension work with DevTools open and fail for the user?',
      answer:
        'Because inspecting the service worker keeps it alive, and the bug depends on shutdown. A global variable, a listener registered after an await and setInterval all work while the worker never sleeps. Close DevTools, wait more than 30 seconds and repeat the flow. If the behavior changes, there is in-memory state or a late listener somewhere.',
    },
  ],
  conclusion: {
    title: 'Design for the worker that just woke up',
    description:
      'Almost everything that goes wrong in a Manifest V3 extension comes from assuming the background code keeps running and that tabs see the same memory. Registering listeners at the top, keeping state in the right storage, having a single writer and replacing timers with alarms solves most of it, and the rest is release discipline. JVS Software builds custom extensions, apps and integrations, from prototype to the version published in the store. If your company needs to bring a tool into the browser of your team or your customers, we can assess the scope and the risks with you.',
    cta: 'Talk about a custom extension',
  },
  related: [
    { label: 'Automation and Integrations', to: '/servicos/automacao-e-integracoes' },
    {
      label: 'My virtual camera with blur and auto-framing: an NVIDIA Broadcast just for the camera',
      to: '/blog/camera-virtual-blur-auto-framing-mediapipe',
    },
    {
      label: 'Inside WPPConnect Cloud: hosting WhatsApp sessions for many customers',
      to: '/blog/wppconnect-cloud-por-dentro-como-hospedar-sessoes-de-whatsapp-para-varios-clientes-isolar-cada-conta-e-cobrar-por-conexao',
    },
  ],
};

const es = {
  intro:
    'Una extensión de navegador parece una página web pequeña: HTML, JavaScript y un archivo de manifiesto. La sorpresa llega en la segunda semana, cuando el contador se reinicia solo, el listener deja de dispararse y la nota guardada en una pestaña no aparece en la otra. Casi siempre la causa es la misma: en Manifest V3 el código de fondo es un service worker que el navegador termina cuando queda inactivo, y cada pestaña, popup y página de la extensión corre en un contexto separado, con su propia memoria. JVS Software mantiene Mornio, una extensión de nueva pestaña con tareas y notas, y este artículo reúne los patrones que exige este tipo de producto. El código es una versión reducida y didáctica, escrita para este texto, no el código de Mornio. Los límites citados son los documentados por Chrome; revise la documentación antes de depender de un número exacto, porque cambian entre versiones.',
  sections: [
    {
      title: 'Las piezas de una extensión y dónde vive cada una',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de escribir código, conviene dibujar qué contextos existen. Cada uno es un entorno JavaScript aislado: las variables globales no se comparten, y el tiempo de vida es distinto en cada caso. La mayoría de los errores de estado nace de tratar esos contextos como si fueran un solo programa.',
        },
        {
          type: 'table',
          columns: ['Contexto', 'Tiempo de vida', 'Acceso al DOM', 'Uso típico'],
          rows: [
            ['Service worker', 'Despierta por evento, termina inactivo', 'Ninguno', 'Reglas, red, alarmas, escritura de estado'],
            ['Content script', 'Mientras exista la página de la pestaña', 'DOM de la página visitada', 'Leer o modificar la página'],
            ['Popup', 'Hasta que el popup se cierra', 'DOM propio', 'Acción rápida del usuario'],
            ['Página de la extensión (opciones, nueva pestaña)', 'Mientras la pestaña esté abierta', 'DOM propio', 'Interfaz completa'],
            ['Documento offscreen', 'Creado y cerrado bajo demanda', 'DOM oculto', 'Audio, portapapeles, análisis de HTML'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'El manifiesto declara esas piezas y lo que la extensión puede hacer. El ejemplo de abajo es el punto de partida del resto del artículo: un service worker como módulo, un popup, un content script en un único dominio y el acceso a la API remota solicitado como permiso opcional.',
        },
        {
          type: 'code',
          value: manifestCode,
        },
        {
          type: 'paragraph',
          value:
            'Tres cambios de Manifest V3 sorprenden a quien viene de la versión anterior. La página de fondo persistente dejó de existir. El código alojado de forma remota está prohibido: todo script que se ejecuta debe estar dentro del paquete revisado por la tienda. Y el bloqueo de solicitudes pasó de webRequest a las reglas declarativas de declarativeNetRequest. El service worker tampoco tiene DOM ni window: cuando la tarea necesita uno, como reproducir audio o usar DOMParser, el camino es un documento offscreen.',
        },
      ],
    },
    {
      title: 'El service worker se duerme: las reglas del ciclo de vida',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El navegador inicia el service worker cuando llega un evento que este escucha y lo termina poco después de quedarse sin trabajo. Eso ahorra memoria a quien tiene decenas de extensiones instaladas, y cambia las reglas para su código.',
        },
        {
          type: 'table',
          columns: ['Situación', 'Qué hace Chrome'],
          rows: [
            ['30 segundos sin eventos ni llamadas a la API de la extensión', 'Termina el worker'],
            ['Un solo evento o llamada a la API que tarda más de 5 minutos', 'Termina el worker'],
            ['La respuesta de un fetch que tarda más de 30 segundos en llegar', 'Termina el worker'],
            ['Un evento nuevo después de la terminación', 'Inicia el worker otra vez y ejecuta el archivo desde arriba'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'De esa tabla salen dos consecuencias directas. Primera: toda variable global vuelve a su valor inicial en cada inicio, así que la memoria no sirve para guardar estado. Segunda: como el archivo se ejecuta desde arriba antes de entregar el evento, los listeners deben registrarse de forma síncrona, en el nivel más alto del script. Un listener registrado dentro de un then o después de un await puede llegar tarde, y el evento que despertó al worker se pierde.',
        },
        {
          type: 'code',
          value: buildLifecycleCode({
            wrongMemory: 'MAL: el contador vuelve a cero cada vez que el worker termina.',
            wrongLate: 'MAL: el listener solo existe después de la lectura; el evento que despertó al worker ya pasó.',
            right: 'BIEN: el listener se registra al cargar el archivo, siempre.',
            readEachTime: 'La configuración se lee del storage en cada evento, no de una variable.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'Lo que vuelve traicionero este error es que no aparece durante el desarrollo. Con las DevTools del service worker abiertas, Chrome mantiene vivo el worker y todo funciona. Para probar de verdad, cierre las DevTools, espere un poco más de 30 segundos y repita la acción, o detenga el worker manualmente en chrome://serviceworker-internals. Trate cada evento como si fuera el primero después de un reinicio, porque en producción muchas veces lo es.',
        },
      ],
    },
    {
      title: 'Dónde guardar el estado: cuatro lugares, cuatro comportamientos',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Si la memoria no sirve, la pregunta pasa a ser qué almacenamiento usar. La API chrome.storage tiene tres áreas con duraciones y límites distintos, e IndexedDB sigue disponible para volúmenes mayores. Elegir mal produce síntomas diferentes: un dato que desaparece al cerrar el navegador, una escritura rechazada por cuota o una configuración que no acompaña al usuario en otra máquina.',
        },
        {
          type: 'table',
          columns: ['Dónde', 'Dura hasta', 'Límite aproximado', 'Sirve para'],
          rows: [
            ['Variable global', 'Que el worker termine', 'Memoria del proceso', 'Caché que se puede recalcular'],
            ['storage.session', 'Que el navegador se cierre o la extensión se recargue', '10 MB, en memoria', 'Estado por pestaña, tokens de corta duración'],
            ['storage.local', 'Que se elimine la extensión', '10 MB, sin límite con unlimitedStorage', 'Datos del usuario en este dispositivo'],
            ['storage.sync', 'Que se elimine la extensión, sincronizado con la cuenta', '100 KB en total, 8 KB por elemento', 'Preferencias pequeñas'],
            ['IndexedDB', 'Que se elimine la extensión', 'Cuota del disco', 'Colecciones grandes, búsqueda por índice'],
          ],
        },
        {
          type: 'list',
          items: [
            'storage.session no se expone a los content scripts por defecto. Para abrirlo hay que llamar a setAccessLevel, y conviene pensarlo dos veces antes de entregar ese estado a un script que corre dentro de una página de terceros.',
            'storage.sync limita la frecuencia de escritura. Guardar en cada tecla agota la cuota; agrupe los cambios y escriba después de una pausa.',
            'El estado por pestaña va en storage.session con el tabId en la clave, y debe borrarse en tabs.onRemoved. Sin esa limpieza, el área se llena de pestañas que ya no existen.',
            'Ninguna de estas áreas está cifrada. Los tokens de larga duración y los datos sensibles no deben quedar en storage.local sin una necesidad clara.',
          ],
        },
      ],
    },
    {
      title: 'El estado que desaparece entre pestañas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Con el dato en el storage, el problema cambia de lugar. Una extensión de nueva pestaña puede tener diez copias de la misma página abiertas, más el popup. Si cada una lee el estado al abrirse y lo guarda en memoria, divergen con el primer cambio. Peor aún: chrome.storage no tiene transacciones. Leer, modificar y escribir desde dos contextos al mismo tiempo hace que la segunda escritura borre la primera sin ningún error.',
        },
        {
          type: 'diagram',
          value: `Sin escritor único (dos pestañas, una nota se pierde)

Pestaña A: get -> [n1]            set -> [n1, n2]
Pestaña B: get -> [n1]                      set -> [n1, n3]   <- n2 perdida

Con escritor único

Pestaña A --sendMessage('note:add')--+
Pestaña B --sendMessage('note:add')--+--> service worker --> cola --> storage.local
Popup ----sendMessage('note:remove')-+                                    |
                                                                          v
Pestaña A, Pestaña B, Popup  <--------- storage.onChanged ----------------+`,
        },
        {
          type: 'paragraph',
          value:
            'La regla que resuelve los dos problemas: un único contexto escribe, todos los demás piden el cambio por mensaje y se actualizan con el evento storage.onChanged. El service worker es el candidato natural, porque existe una sola instancia. Dentro de él, una cola de promesas garantiza que cada cambio lea el resultado del anterior.',
        },
        {
          type: 'code',
          value: buildStateCode({
            file: 'state.js',
            defaults: 'Los valores por defecto cubren la primera ejecución y los campos creados en versiones nuevas.',
            queue: 'Cada cambio espera a que termine el anterior antes de leer.',
            keepAlive: 'Un cambio que falla no puede bloquear los siguientes.',
            background: 'background.js',
            untrusted: 'El mensaje puede venir de un content script en una página comprometida: valide.',
            channel: 'Mantiene el canal abierto hasta que sendResponse se llame de forma asíncrona.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'La cola vive en memoria, y aquí eso es seguro: Chrome no termina el worker mientras hay un evento en curso, y una cola vacía no tiene nada que perder. Del lado de la interfaz, el código queda pequeño. La página no guarda una copia que pueda envejecer: dibuja lo que está en el storage y vuelve a dibujar cada vez que cambia, sin importar quién lo cambió.',
        },
        {
          type: 'code',
          value: buildViewCode({
            file: 'popup.js o newtab.js, cargado con <script type="module">',
            first: 'Primer dibujo: lee directo del storage, sin despertar al worker.',
            changed: 'Cualquier pestaña, el popup o el propio worker hizo un cambio: redibuja.',
            write: 'La escritura va siempre por mensaje, nunca con storage.set desde la página.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'Este diseño tiene un costo: el estado completo se reescribe en cada cambio. Para unos cientos de notas, es irrelevante. Cuando la colección crece, sepárela en una clave por elemento o muévala a IndexedDB, manteniendo la misma regla de escritor único.',
        },
      ],
    },
    {
      title: 'Tiempo y trabajo largo: alarmas en lugar de setInterval',
      blocks: [
        {
          type: 'paragraph',
          value:
            'setTimeout y setInterval se cancelan cuando el worker termina. Un intervalo de cinco minutos simplemente nunca se dispara, porque el worker se duerme a los 30 segundos. Para el trabajo periódico existe chrome.alarms, que despierta al worker a la hora programada. El período mínimo es de 30 segundos a partir de Chrome 120.',
        },
        {
          type: 'code',
          value: buildAlarmCode({
            ensure: 'Las alarmas pueden borrarse cuando el navegador se reinicia: verifique, no suponga.',
            everyStart: 'Se ejecuta en cada inicio del worker; la creación solo ocurre si falta la alarma.',
            migrate: 'Migración de datos cuando la versión nueva cambia el formato guardado.',
            timeout: 'Un límite menor que los 30 segundos que Chrome tolera esperando la respuesta.',
            stamp: 'Progreso guardado en el storage: el próximo inicio sabe dónde quedó.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'El fetch a otro dominio depende del permiso de host, que en este manifiesto es opcional: solicítelo con chrome.permissions.request desde un clic del usuario, en el momento en que activa la sincronización. Para el trabajo que no cabe en una ejecución, como importar miles de elementos, divídalo en lotes y guarde un cursor en el storage después de cada lote. Si el worker termina a mitad de camino, la siguiente alarma continúa desde el cursor en lugar de empezar de nuevo. Mantener el worker despierto a la fuerza con trucos de ping funciona hasta el próximo cambio del navegador y gasta la batería de quien lo instaló.',
        },
      ],
    },
    {
      title: 'Permisos, actualización y lo que no se corrige en minutos',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Una extensión se distribuye por la tienda, y eso cambia la operación frente a un sistema web. Cada versión pasa por revisión antes de llegar al usuario, y el navegador aplica la actualización a su propio ritmo. Un error publicado queda instalado durante horas o días, así que cada versión merece más cuidado que un despliegue común.',
        },
        {
          type: 'list',
          items: [
            'Pida el mínimo de permisos. El acceso a todos los sitios genera la advertencia más alarmante en la instalación y tiende a alargar la revisión. Prefiera activeTab, dominios específicos y optional_host_permissions solicitados en el momento del uso.',
            'Agregar un permiso obligatorio en una actualización puede desactivar la extensión hasta que el usuario acepte la nueva advertencia. Un permiso nuevo entra como opcional siempre que sea posible.',
            'Después de una actualización, los content scripts antiguos siguen en las pestañas abiertas, sin vínculo con la extensión. Cualquier llamada a chrome.runtime en ellos lanza "Extension context invalidated". Capture el error y detenga el script o pida recargar la página.',
            '¿Cambió el formato del dato guardado? Migre en runtime.onInstalled con reason igual a update, y haga que el código nuevo acepte el formato antiguo, porque la migración puede fallar a mitad de camino.',
            'Pruebe el paquete que va a subir, no la carpeta de desarrollo: la política de seguridad de contenido prohíbe scripts inline y eval, y un archivo que quedó fuera del paquete solo aparece como error para el usuario.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Sobre otros navegadores: Edge y Brave usan el mismo motor y aceptan el mismo paquete. Firefox también soporta Manifest V3, pero con una página de eventos en lugar del service worker, declarada en background.scripts. Desde la versión 121 de ambos, es posible declarar las dos claves en el mismo manifiesto, y cada navegador usa la que entiende. Las reglas de este artículo valen igual, porque la página de eventos de Firefox también termina cuando queda inactiva.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo mantener el service worker siempre activo?',
      answer:
        'No como regla. Hay excepciones documentadas, como una conexión WebSocket con intercambio de mensajes o un host nativo conectado, que extienden la vida del worker, pero ninguna garantiza que nunca terminará: el navegador se reinicia, la extensión se actualiza, el proceso puede caerse. El código tiene que funcionar desde un inicio limpio de todos modos, así que es mejor diseñar para eso desde el principio.',
    },
    {
      question: '¿Debo usar storage.local o storage.sync para los datos del usuario?',
      answer:
        'storage.sync para preferencias pequeñas que deben acompañar a la cuenta, como tema e idioma. storage.local para el contenido en sí, como notas y tareas, porque sync tiene cerca de 100 KB en total y 8 KB por elemento. Si el producto necesita sincronizar contenido entre dispositivos, eso pide un servidor propio con cuentas de usuario, no storage.sync.',
    },
    {
      question: '¿Por qué la extensión funciona con las DevTools abiertas y falla para el usuario?',
      answer:
        'Porque inspeccionar el service worker lo mantiene vivo, y el error depende de la terminación. Una variable global, un listener registrado después de un await y setInterval funcionan mientras el worker no se duerme. Cierre las DevTools, espere más de 30 segundos y repita el flujo. Si el comportamiento cambia, hay estado en memoria o un listener tardío en algún punto.',
    },
  ],
  conclusion: {
    title: 'Diseñe para el worker que acaba de despertar',
    description:
      'Casi todo lo que sale mal en una extensión Manifest V3 viene de suponer que el código de fondo sigue corriendo y que las pestañas ven la misma memoria. Registrar los listeners arriba, guardar el estado en el storage correcto, tener un único escritor y cambiar los timers por alarmas resuelve la mayor parte, y el resto es disciplina de publicación. JVS Software construye extensiones, aplicaciones e integraciones a medida, del prototipo a la versión publicada en la tienda. Si su empresa necesita llevar una herramienta al navegador de su equipo o de sus clientes, podemos evaluar el alcance y los riesgos con usted.',
    cta: 'Hablar sobre una extensión a medida',
  },
  related: [
    { label: 'Automatización e Integraciones', to: '/servicos/automacao-e-integracoes' },
    {
      label: 'Mi cámara virtual con blur y auto-framing: un NVIDIA Broadcast solo para la cámara',
      to: '/blog/camera-virtual-blur-auto-framing-mediapipe',
    },
    {
      label: 'WPPConnect Cloud por dentro: cómo alojar sesiones de WhatsApp para varios clientes',
      to: '/blog/wppconnect-cloud-por-dentro-como-hospedar-sessoes-de-whatsapp-para-varios-clientes-isolar-cada-conta-e-cobrar-por-conexao',
    },
  ],
};

export default {
  pt,
  en,
  es,
};
