// Conteudo do artigo: planilha que virou sistema, sinais de que o Excel passou
// do ponto, custo de nao resolver, ordem de migracao, auditoria dos dados,
// troca sem parar a operacao e o que exigir em uma proposta.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }], repo?: { name, description, url } }

const auditCode = `// auditar-planilha.mjs (Node 20 ou superior, sem dependencias)
// Uso: node auditar-planilha.mjs pedidos.csv
// No Excel: Salvar como > CSV UTF-8. O Excel em portugues do Brasil separa
// as colunas com ponto e virgula, e e isso que o script espera.
import { readFileSync } from 'node:fs';

const COLUNAS = ['pedido', 'data', 'cliente', 'cnpj', 'sku', 'quantidade', 'valor_unitario'];

// Le o CSV respeitando aspas, inclusive com separador ou quebra de linha dentro.
function lerCsv(texto, separador = ';') {
  const linhas = [];
  let linha = [];
  let campo = '';
  let aspas = false;
  const fecharLinha = () => {
    linha.push(campo.trim());
    linhas.push(linha);
    linha = [];
    campo = '';
  };
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === separador) { linha.push(campo.trim()); campo = ''; }
    else if (c === '\\n') fecharLinha();
    else if (c !== '\\r') campo += c;
  }
  if (campo || linha.length) fecharLinha();
  return linhas;
}

// 31/02/2026 tem formato de data, mas nao existe no calendario.
function dataValida(valor) {
  const m = /^(\\d{2})\\/(\\d{2})\\/(\\d{4})$/.exec(valor);
  if (!m) return false;
  const [dia, mes, ano] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  return d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
}

// Formato brasileiro: 1.234,56. "12.50" e ambiguo e deve aparecer no relatorio.
function numero(valor) {
  const limpo = valor.replace(/^R\\$\\s*/, '');
  if (!/^(\\d{1,3}(\\.\\d{3})+|\\d+)(,\\d+)?$/.test(limpo)) return NaN;
  return Number(limpo.replaceAll('.', '').replace(',', '.'));
}

const arquivo = process.argv[2];
if (!arquivo) throw new Error('informe o caminho do CSV');
const [cabecalho = [], ...linhas] = lerCsv(readFileSync(arquivo, 'utf8').replace(/^\\uFEFF/, ''));
const faltando = COLUNAS.filter((c) => !cabecalho.includes(c));
if (faltando.length) throw new Error(\`colunas ausentes: \${faltando.join(', ')}\`);

const problemas = new Map();
const anotar = (tipo, n) => {
  if (!problemas.has(tipo)) problemas.set(tipo, []);
  problemas.get(tipo).push(n);
};
const itens = new Set();
const nomePorCnpj = new Map();
let lidas = 0;

linhas.forEach((valores, i) => {
  if (valores.every((v) => v === '')) return;
  lidas++;
  const n = i + 2; // numero da linha como aparece no Excel
  const r = Object.fromEntries(cabecalho.map((c, j) => [c, valores[j] ?? '']));

  if (!r.pedido) anotar('pedido sem numero', n);
  if (!dataValida(r.data)) anotar('data invalida', n);
  if (!(numero(r.quantidade) > 0)) anotar('quantidade invalida', n);
  if (!(numero(r.valor_unitario) >= 0)) anotar('valor invalido', n);

  // 12 letras ou numeros mais 2 digitos. Com 13 posicoes, o Excel comeu o zero inicial.
  const cnpj = r.cnpj.toUpperCase().replace(/[.\\/\\s-]/g, '');
  if (!/^[A-Z0-9]{12}\\d{2}$/.test(cnpj)) anotar('cnpj invalido', n);
  else {
    const nome = r.cliente.toLowerCase();
    if (!nomePorCnpj.has(cnpj)) nomePorCnpj.set(cnpj, nome);
    else if (nomePorCnpj.get(cnpj) !== nome) anotar('mesmo cnpj com outro nome', n);
  }

  const item = \`\${r.pedido}|\${r.sku}\`;
  if (r.pedido && itens.has(item)) anotar('item repetido no pedido', n);
  itens.add(item);
});

console.log(\`\${lidas} linhas lidas\`);
for (const [tipo, ns] of [...problemas].sort((a, b) => b[1].length - a[1].length)) {
  const resto = ns.length > 5 ? ' ...' : '';
  console.log(\`\${String(ns.length).padStart(6)}  \${tipo} (linhas \${ns.slice(0, 5).join(', ')}\${resto})\`);
}
process.exitCode = problemas.size ? 1 : 0;`;

const auditOutput = `$ node auditar-planilha.mjs pedidos.csv
5 linhas lidas
     1  item repetido no pedido (linhas 3)
     1  data invalida (linhas 4)
     1  mesmo cnpj com outro nome (linhas 4)
     1  quantidade invalida (linhas 6)
     1  valor invalido (linhas 6)
     1  cnpj invalido (linhas 6)
     1  pedido sem numero (linhas 7)`;

const pt = {
  intro:
    'Quase toda empresa tem uma planilha que ninguém pode apagar. Começou como controle simples, ganhou abas, cores, fórmulas que só uma pessoa entende, e hoje é por ela que passam os pedidos, o estoque ou o financeiro. Ela não está errada: foi o jeito mais barato de descobrir como o processo funciona. O problema começa quando a operação cresce e a planilha passa a cobrar em horas de conferência, venda perdida e dependência de quem a montou. Este artigo é para quem decide: como reconhecer que passou do ponto, calcular quanto custa não resolver, escolher o que migrar primeiro e trocar sem parar a empresa. O cenário usado ao longo do texto, uma distribuidora com 14 pessoas, é um exemplo ilustrativo, não o caso de um cliente.',
  sections: [
    {
      title: 'Os sinais de que a planilha passou do ponto',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Tamanho não é o melhor critério. Uma aba do Excel aceita 1.048.576 linhas, e muita planilha com 3 mil já é um problema, enquanto outras com 200 mil funcionam bem porque uma única pessoa consulta uma vez por mês. O que define o limite é o papel que ela ocupa: a planilha deixou de ser análise e virou o lugar onde a operação acontece.',
        },
        {
          type: 'table',
          columns: ['Sinal no dia a dia', 'O que está acontecendo de verdade', 'Dá para segurar com'],
          rows: [
            ['Existem "pedidos_final", "pedidos_final_v2" e a cópia do vendedor', 'Não há mais uma versão oficial do dado', 'Um arquivo único no SharePoint, OneDrive ou Google Drive'],
            ['Alguém ordenou uma coluna só e bagunçou a base', 'Qualquer pessoa pode alterar qualquer coisa, sem regra', 'Proteção de intervalos e validação de dados'],
            ['Ninguém sabe quem mudou o preço, nem quando', 'Falta histórico por registro', 'Histórico de versões, que ajuda, mas obriga a procurar arquivo por arquivo'],
            ['O mesmo pedido é digitado na planilha, no emissor de nota e no WhatsApp', 'A planilha é a cola entre sistemas que não conversam', 'Nada duradouro: é caso de integração'],
            ['Se uma pessoa tirar férias, o fechamento não sai', 'A regra do negócio está na cabeça de alguém', 'Documentar as regras, o que já adianta o projeto'],
            ['Vendedor vê a margem e o salário na aba ao lado', 'Não existe permissão por papel', 'Separar arquivos, o que cria mais cópias'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'As três primeiras linhas têm paliativo honesto, e vale aplicar antes de gastar com software. Se os seus problemas estão só nelas, organize o arquivo e siga a vida. As três últimas são estruturais: nenhuma fórmula resolve redigitação, dependência de uma pessoa ou falta de permissão. Quando duas delas aparecem no mesmo processo, a planilha já é um sistema, só que sem as proteções que um sistema teria.',
        },
      ],
    },
    {
      title: 'Quanto custa não resolver',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A comparação errada é "a planilha é de graça e o sistema custa dinheiro". A planilha já tem um custo mensal, ele só está espalhado na folha de pagamento e nas devoluções. Para enxergar, peça às pessoas que usam o arquivo que anotem, durante duas semanas, três coisas: tempo de redigitação e conferência, erros que geraram retrabalho e horas gastas no fechamento.',
        },
        {
          type: 'table',
          columns: ['Item (exemplo ilustrativo)', 'Conta', 'Custo por mês'],
          rows: [
            ['Redigitar e conferir pedidos', '3 pessoas x 50 min por dia x 22 dias = 55 h, a R$ 35 por hora', 'R$ 1.925'],
            ['Pedido com preço ou estoque errado', '4 ocorrências x R$ 180 de frete, troca e tempo', 'R$ 720'],
            ['Fechamento do mês', '2 pessoas x 6 h = 12 h, a R$ 35 por hora', 'R$ 420'],
            ['Total', 'Soma das três linhas', 'R$ 3.065'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Nesse exemplo, são R$ 36.780 por ano. O número serve de teto para a decisão, não de promessa de economia: nenhum projeto elimina 100% dessas horas. Se a estimativa conservadora é recuperar 60%, o ganho seria de R$ 22.068 por ano, e é contra esse valor que se compara o investimento somado à manutenção. Use o custo da hora com encargos, e não o salário dividido por 220.',
        },
        {
          type: 'paragraph',
          value:
            'Deixe fora da conta, mas anotado ao lado, o que é real e difícil de medir: venda que não foi feita porque o vendedor não confiou no saldo, cliente que recebeu cobrança errada, sócio que decide com número da semana passada. Se o projeto só se paga quando você inclui esses itens, reduza o escopo até ele se pagar sem eles.',
        },
      ],
    },
    {
      title: 'O que migrar primeiro: um processo, não a planilha inteira',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O erro mais caro é pedir "um sistema que faça tudo o que a planilha faz". Ela acumulou anos de exceções, abas abandonadas e relatórios que ninguém abre. Copiar isso para uma tela dá um projeto longo, caro e que nasce velho. O caminho é listar os processos que vivem no arquivo e dar nota de 1 a 3 em três critérios: quantas pessoas editam, quanto custa um erro e quão claras são as regras.',
        },
        {
          type: 'table',
          columns: ['Processo no exemplo', 'Pessoas que editam', 'Custo do erro', 'Clareza das regras', 'Total', 'Decisão'],
          rows: [
            ['Pedidos', '3', '3', '3', '9', 'Primeira entrega'],
            ['Estoque', '3', '3', '2', '8', 'Segunda, porque depende dos pedidos'],
            ['Comissões', '1', '3', '1', '5', 'Depois, quando a regra estiver escrita'],
            ['Relatório da diretoria', '1', '1', '2', '4', 'Continua no Excel, lendo dados do sistema'],
          ],
        },
        {
          type: 'paragraph',
          value: 'Depois da nota, três regras ajudam a cortar o escopo da primeira entrega:',
        },
        {
          type: 'list',
          items: [
            'Comece pela entrada do dado, não pelo relatório. Um painel bonito em cima de dado digitado errado só mostra o erro mais rápido.',
            'Leve junto apenas os cadastros de que o processo precisa. Pedido depende de cliente, produto e preço; não depende da ficha completa do fornecedor.',
            'Regra ambígua não entra na primeira versão. Se duas pessoas explicam a comissão de formas diferentes, isso é decisão de gestão pendente, e programar não resolve.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Repare que o Excel não desaparece. Ele continua ótimo para simular cenário, montar análise pontual e responder a uma pergunta que ninguém fez antes. O que muda é o sentido: a planilha passa a ler do sistema, por exportação ou conexão, e deixa de ser o lugar onde a informação nasce.',
        },
      ],
    },
    {
      title: 'Antes de migrar, descubra o que há dentro da planilha',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Boa parte dos atrasos vem dos dados, não das telas. A planilha aceita qualquer coisa em qualquer célula, e o sistema não vai aceitar. O próprio Excel cria algumas armadilhas: remove o zero à esquerda de um código digitado como número e guarda só 15 dígitos significativos, então uma chave de nota fiscal de 44 dígitos digitada como número perde o final para sempre.',
        },
        {
          type: 'paragraph',
          value:
            'O script abaixo é o tipo de diagnóstico que dá para fazer antes de qualquer proposta. Ele lê uma aba de pedidos exportada em CSV e aponta linhas com data inexistente, valor ilegível, CNPJ incompleto, o mesmo CNPJ com nomes diferentes e item repetido no pedido. Não altera nada, só informa. Se você não programa, entregue a quem cuida da sua TI, ajustando os nomes das colunas.',
        },
        { type: 'code', value: auditCode },
        { type: 'paragraph', value: 'Rodando em um arquivo de teste com cinco linhas preenchidas e problemas plantados de propósito, a saída é esta:' },
        { type: 'code', value: auditOutput },
        {
          type: 'paragraph',
          value:
            'O número da linha é o mesmo do Excel, para que a pessoa que conhece o processo corrija na origem. Um aviso não é sempre um erro: o mesmo produto pode aparecer duas vezes por causa de um desconto, e isso é uma regra a registrar. O script também confere só o formato do CNPJ, não os dígitos verificadores nem a situação cadastral.',
        },
        {
          type: 'paragraph',
          value:
            'Com o resultado na mão, decida o quanto de história vai junto. Uma divisão que costuma funcionar: cadastros ativos e pedidos em aberto entram limpos no sistema; o histórico fechado fica em um arquivo congelado, somente leitura, e só é importado se alguém demonstrar que precisa consultá-lo na tela.',
        },
      ],
    },
    {
      title: 'Como trocar sem parar a operação',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Virar tudo em uma segunda-feira concentra todos os riscos no mesmo dia. A alternativa popular, digitar nos dois lugares por um mês, também falha: dobra o trabalho de quem já estava sobrecarregado, e na segunda semana um dos lados fica desatualizado. O que funciona é ter, em cada etapa, um único lugar oficial para cada dado, com a cópia no outro lado gerada automaticamente.',
        },
        {
          type: 'diagram',
          value: `Etapa          Onde se digita       O outro lado                  Avança quando
-------------  -------------------  ----------------------------  ------------------------------
1. Espelho     planilha             sistema importa toda noite    importação sem rejeição
                                                                  por 5 dias úteis
2. Piloto      sistema (1 equipe)   planilha recebe os pedidos    totais batem todo dia
               planilha (demais)    do piloto em aba bloqueada    por 2 semanas
3. Virada      sistema (todos)      planilha gerada pelo          um fechamento de mês
                                    sistema, somente leitura      completo sem ajuste manual
4. Fim         sistema              planilha arquivada            ninguém abriu a cópia
                                                                  em 30 dias

Volta atrás nas etapas 2 e 3: a cópia já está no formato antigo,
basta desbloquear a aba e retomar a digitação nela.`,
        },
        {
          type: 'paragraph',
          value:
            'A conferência diária é o que transforma opinião em decisão. Compare poucos números entre os dois lados: quantidade de pedidos do dia, soma dos valores e saldo dos produtos que mais giram. A meta não é "quase igual". Cada diferença precisa ter causa conhecida, e não é raro descobrir que o errado era a planilha.',
        },
        {
          type: 'list',
          items: [
            'Escolha a equipe do piloto pela disposição de reclamar com detalhe, e não pela simpatia com tecnologia.',
            'Evite virar em semana de fechamento, inventário ou data comercial forte.',
            'Combine antes quem decide voltar atrás e com qual gatilho, por exemplo: mais de 30 minutos sem conseguir registrar pedido.',
            'Na virada, bloqueie a edição da planilha antiga. Enquanto ela aceitar digitação, alguém vai digitar.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Os prazos do diagrama são ponto de partida. O critério de avanço importa mais do que a data: a etapa 3 precisa atravessar pelo menos um fechamento de mês, porque é nele que aparecem as exceções que ninguém lembrou de contar.',
        },
      ],
    },
    {
      title: 'Comprar pronto, integrar ou fazer sob medida',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Sistema sob medida não é a resposta padrão. Emissão de nota, folha e contabilidade são iguais em milhares de empresas, mudam por lei e já têm produto maduro. Desenvolver do zero ali é pagar para manter algo que não diferencia o seu negócio.',
        },
        {
          type: 'table',
          columns: ['Caminho', 'Faz sentido quando', 'Cuidado principal'],
          rows: [
            ['Produto pronto', 'O processo é comum no mercado e você aceita trabalhar do jeito dele', 'Verificar exportação completa dos dados e custo por usuário daqui a dois anos'],
            ['Integração entre o que já existe', 'Os sistemas são bons e a planilha só carrega dado de um para o outro', 'Confirmar que os dois lados têm API e definir qual deles manda em cada dado'],
            ['Sob medida', 'O processo é o seu diferencial, ou o produto pronto obrigaria a manter a planilha ao lado', 'Garantir código, documentação e plano de manutenção no contrato'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Na distribuidora do exemplo, a resposta provável é combinar os três: o ERP continua emitindo nota, uma tela sob medida cuida do pedido com a tabela de preço por cliente, que é o ponto em que a empresa é diferente, e uma integração leva o pedido aprovado ao ERP sem redigitação.',
        },
        {
          type: 'paragraph',
          value: 'Seja qual for o caminho, uma proposta séria responde por escrito a estas perguntas:',
        },
        {
          type: 'ordered',
          items: [
            'Qual processo entra na primeira entrega e o que ficou de fora de propósito?',
            'Quem limpa os dados, com qual critério, e o que acontece com as linhas rejeitadas?',
            'Como será a convivência com a planilha e qual é o plano para voltar atrás?',
            'De quem são o código e os dados, e como exporto tudo se eu trocar de fornecedor?',
            'Como funcionam o backup, o teste de restauração e o controle de acesso por pessoa?',
            'Quanto custa manter por mês depois da entrega, incluindo hospedagem, suporte e pequenos ajustes?',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Desconfie de preço fechado para "substituir a planilha" sem que ninguém tenha pedido para abri-la. Quem não viu as exceções vai encontrá-las no meio do projeto, e alguém paga por essa surpresa.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Migrar do Excel para o Google Sheets resolve?',
      answer:
        'Resolve cópias espalhadas e edição simultânea, o que já é um bom passo se esse for o seu problema. O Excel no OneDrive ou SharePoint também permite edição simultânea. Nenhum dos dois resolve regra de negócio, permissão por registro ou redigitação entre sistemas. Se a dor está nesses pontos, a troca de ferramenta só adia a decisão.',
    },
    {
      question: 'Posso começar por uma ferramenta de baixo código?',
      answer:
        'Sim, principalmente para validar um processo interno com poucas pessoas e regras simples. Antes, confira três coisas: o custo por usuário quando a equipe toda entrar, se há exportação completa dos dados e se existe API para conectar com o ERP. Quando as regras de exceção começam a ocupar mais espaço do que o fluxo principal, é hora de reavaliar.',
    },
    {
      question: 'Preciso importar todo o histórico da planilha?',
      answer:
        'Na maioria das vezes, não no primeiro dia. Cadastros ativos e registros em aberto são necessários para operar; o histórico fechado pode ficar em um arquivo somente leitura e ser importado depois, se houver uso real. Antes de descartar qualquer coisa, confirme com a contabilidade os prazos legais de guarda dos documentos.',
    },
  ],
  conclusion: {
    title: 'A planilha já desenhou o sistema, falta escolher por onde começar',
    description:
      'Uma planilha que cresceu demais é um mapa detalhado de como a empresa funciona, com as regras boas e os remendos. Calcule o custo mensal, escolha um processo, audite os dados e troque por etapas com um único lugar oficial para cada informação. A JVS Software faz esse trabalho de ponta a ponta, da leitura da planilha atual à automação e integração com os sistemas que você já usa. Se quiser uma opinião sobre o que migrar primeiro, inclusive quando a resposta for continuar no Excel, vamos conversar.',
    cta: 'Avaliar a planilha da minha empresa',
  },
  related: [
    { label: 'Automação e Integrações', to: '/servicos/automacao-e-integracoes' },
    { label: 'Integração ERP e Backoffice', to: '/servicos/integracao-erp-e-backoffice' },
    { label: 'Integração ERP + CRM sem retrabalho operacional', to: '/blog/integracao-erp-crm-sem-retrabalho' },
  ],
};

const en = {
  intro:
    'Almost every company has a spreadsheet nobody is allowed to delete. It started as a simple tracker, grew tabs, colors and formulas only one person understands, and today orders, inventory or finance run through it. It is not a mistake: it was the cheapest way to discover how the process works. Trouble starts when the operation grows and the spreadsheet begins to charge in hours of checking, lost sales and dependence on whoever built it. This article is for the person who decides: how to tell it has outgrown itself, how to calculate the cost of not fixing it, what to migrate first and how to switch without stopping the company. The scenario used throughout, a Brazilian distributor with 14 people, is an illustrative example, not a client case.',
  sections: [
    {
      title: 'The signs that the spreadsheet has outgrown itself',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Size is not the best criterion. An Excel sheet holds 1,048,576 rows, and plenty of files with 3,000 are already a problem, while others with 200,000 work well because a single person opens them once a month. What sets the limit is the role it plays: the spreadsheet stopped being analysis and became the place where the operation happens.',
        },
        {
          type: 'table',
          columns: ['Day-to-day sign', 'What is really happening', 'What can hold it for now'],
          rows: [
            ['There is an "orders_final", an "orders_final_v2" and the sales rep\'s copy', 'There is no longer an official version of the data', 'A single file on SharePoint, OneDrive or Google Drive'],
            ['Someone sorted a single column and scrambled the data', 'Anyone can change anything, with no rules', 'Protected ranges and data validation'],
            ['Nobody knows who changed the price, or when', 'There is no history per record', 'Version history, which helps but means searching file by file'],
            ['The same order is typed into the spreadsheet, the invoicing tool and WhatsApp', 'The spreadsheet is the glue between systems that do not talk', 'Nothing lasting: this is an integration problem'],
            ['If one person goes on vacation, the month does not close', 'The business rule lives in someone\'s head', 'Writing the rules down, which already moves the project forward'],
            ['Sales reps can see margins and salaries in the next tab', 'There are no permissions by role', 'Splitting files, which creates more copies'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The first three rows have an honest stopgap, worth applying before you spend on software. If your problems are only there, tidy up the file and move on. The last three are structural: no formula fixes retyping, dependence on one person or missing permissions. When two of them show up in the same process, the spreadsheet is already a system, just without the protections a system would have.',
        },
      ],
    },
    {
      title: 'What it costs not to fix it',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The wrong comparison is "the spreadsheet is free and the system costs money". The spreadsheet already has a monthly cost, it is just spread across payroll and returns. To see it, ask the people who use the file to write down three things for two weeks: time spent retyping and checking, errors that caused rework and hours spent closing the month.',
        },
        {
          type: 'table',
          columns: ['Item (illustrative example)', 'Calculation', 'Cost per month'],
          rows: [
            ['Retyping and checking orders', '3 people x 50 min per day x 22 days = 55 h, at R$ 35 per hour', 'R$ 1,925'],
            ['Orders with the wrong price or stock', '4 occurrences x R$ 180 in freight, exchange and time', 'R$ 720'],
            ['Month-end close', '2 people x 6 h = 12 h, at R$ 35 per hour', 'R$ 420'],
            ['Total', 'Sum of the three rows', 'R$ 3,065'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'In this example, that is R$ 36,780 per year, in Brazilian reais. The number is a ceiling for the decision, not a promise of savings: no project eliminates 100% of those hours. If the conservative estimate is to recover 60%, the gain would be R$ 22,068 per year, and that is the figure to compare with the investment plus maintenance. Use the fully loaded hourly cost, including taxes and benefits, not just the salary divided by hours.',
        },
        {
          type: 'paragraph',
          value:
            'Keep out of the calculation, but written down next to it, what is real and hard to measure: the sale that did not happen because the rep did not trust the stock level, the customer who was billed incorrectly, the partner deciding on last week\'s numbers. If the project only pays off when you include those items, cut the scope until it pays off without them.',
        },
      ],
    },
    {
      title: 'What to migrate first: one process, not the whole spreadsheet',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The most expensive mistake is asking for "a system that does everything the spreadsheet does". The file has piled up years of exceptions, abandoned tabs and reports nobody opens. Copying that onto a screen gives you a long, costly project that is born old. A better path is to list the processes living in the file and score each from 1 to 3 on three criteria: how many people edit it, how much an error costs and how clear the rules are.',
        },
        {
          type: 'table',
          columns: ['Process in the example', 'People editing', 'Cost of an error', 'Clarity of rules', 'Total', 'Decision'],
          rows: [
            ['Orders', '3', '3', '3', '9', 'First delivery'],
            ['Inventory', '3', '3', '2', '8', 'Second, because it depends on orders'],
            ['Commissions', '1', '3', '1', '5', 'Later, once the rule is written down'],
            ['Management report', '1', '1', '2', '4', 'Stays in Excel, reading data from the system'],
          ],
        },
        {
          type: 'paragraph',
          value: 'After scoring, three rules help trim the scope of the first delivery:',
        },
        {
          type: 'list',
          items: [
            'Start with data entry, not with the report. A beautiful dashboard on top of badly typed data only shows the error faster.',
            'Bring along only the master data the process needs. An order depends on customer, product and price; it does not depend on the full supplier record.',
            'Ambiguous rules stay out of the first version. If two people explain commissions differently, that is a pending management decision, and programming will not settle it.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Notice that Excel does not disappear. It is still great for simulating scenarios, one-off analysis and answering a question nobody asked before. What changes is the direction: the spreadsheet now reads from the system, through an export or a connection, and is no longer the place where information is born.',
        },
      ],
    },
    {
      title: 'Before migrating, find out what is inside the spreadsheet',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Many delays come from the data, not from the screens. A spreadsheet accepts anything in any cell, and the system will not. Excel itself sets a few traps: it strips the leading zero from a code typed as a number and keeps only 15 significant digits, so a 44-digit Brazilian invoice key typed as a number loses its ending for good.',
        },
        {
          type: 'paragraph',
          value:
            'The script below is the kind of diagnosis you can run before any proposal. It reads an orders tab exported as CSV and flags rows with a date that does not exist, an unreadable value, an incomplete CNPJ (the Brazilian company tax ID), the same CNPJ under different names and an item repeated within an order. It changes nothing, it only reports. If you do not write code, hand it to whoever looks after your IT, adjusting the column names. Columns and messages are in Portuguese, dates are dd/mm/yyyy and decimals use a comma, as in the example company.',
        },
        { type: 'code', value: auditCode },
        { type: 'paragraph', value: 'Running it on a test file with five filled rows and problems planted on purpose produces this output:' },
        { type: 'code', value: auditOutput },
        {
          type: 'paragraph',
          value:
            'The row number matches the one in Excel, so the person who knows the process can fix it at the source. A warning is not always an error: the same product may appear twice because of a discount, and that is a rule worth recording. The script also checks only the format of the CNPJ, not its check digits or registration status.',
        },
        {
          type: 'paragraph',
          value:
            'With the result in hand, decide how much history comes along. A split that usually works: active master data and open orders enter the system clean; closed history stays in a frozen, read-only file and is imported only if someone shows they need to look it up on screen.',
        },
      ],
    },
    {
      title: 'How to switch without stopping the operation',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Switching everything on a Monday packs every risk into the same day. The popular alternative, typing in both places for a month, also fails: it doubles the work of people who were already overloaded, and by the second week one side is out of date. What works is having, at every stage, a single official place for each piece of data, with the copy on the other side generated automatically.',
        },
        {
          type: 'diagram',
          value: `Stage          Where you type       The other side                Move on when
-------------  -------------------  ----------------------------  ------------------------------
1. Mirror      spreadsheet          system imports every night    imports with no rejections
                                                                  for 5 business days
2. Pilot       system (1 team)      spreadsheet receives pilot    totals match every day
               spreadsheet (rest)   orders in a locked tab        for 2 weeks
3. Switch      system (everyone)    spreadsheet generated by      one full month-end close
                                    the system, read-only         with no manual adjustment
4. End         system               spreadsheet archived          nobody opened the copy
                                                                  in 30 days

Rolling back in stages 2 and 3: the copy is already in the old format,
so unlock the tab and resume typing there.`,
        },
        {
          type: 'paragraph',
          value:
            'The daily check is what turns opinion into a decision. Compare a few numbers between the two sides: orders in the day, sum of the values and stock of the fastest-moving products. The goal is not "almost equal". Every difference needs a known cause, and it is not unusual to find that the spreadsheet was the one that was wrong.',
        },
        {
          type: 'list',
          items: [
            'Pick the pilot team for its willingness to complain in detail, not for its fondness for technology.',
            'Avoid switching during month-end close, stocktaking or a major sales date.',
            'Agree beforehand on who decides to roll back and on what trigger, for example: more than 30 minutes unable to register an order.',
            'At the switch, lock the old spreadsheet for editing. As long as it accepts typing, someone will type.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'The durations in the diagram are a starting point. The criterion for moving on matters more than the date: stage 3 must go through at least one month-end close, because that is when the exceptions nobody remembered to mention show up.',
        },
      ],
    },
    {
      title: 'Buy, integrate or build to order',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Custom software is not the default answer. Invoicing, payroll and accounting are the same in thousands of companies, change by law and already have mature products. Building from scratch there means paying to maintain something that does not set your business apart.',
        },
        {
          type: 'table',
          columns: ['Path', 'Makes sense when', 'Main caution'],
          rows: [
            ['Off-the-shelf product', 'The process is common in the market and you accept working its way', 'Check for full data export and the per-user cost two years from now'],
            ['Integrating what already exists', 'The systems are good and the spreadsheet only carries data between them', 'Confirm both sides have an API and define which one owns each piece of data'],
            ['Custom software', 'The process is what sets you apart, or the off-the-shelf product would force you to keep the spreadsheet next to it', 'Secure code, documentation and a maintenance plan in the contract'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'For the distributor in the example, the likely answer combines all three: the ERP keeps issuing invoices, a custom screen handles the order with per-customer pricing, which is where the company is different, and an integration carries the approved order to the ERP with no retyping.',
        },
        {
          type: 'paragraph',
          value: 'Whatever the path, a serious proposal answers these questions in writing:',
        },
        {
          type: 'ordered',
          items: [
            'Which process is in the first delivery, and what was left out on purpose?',
            'Who cleans the data, by what criteria, and what happens to rejected rows?',
            'How will it coexist with the spreadsheet, and what is the rollback plan?',
            'Who owns the code and the data, and how do I export everything if I change vendors?',
            'How do backups, restore tests and per-person access control work?',
            'What does it cost per month after delivery, including hosting, support and small adjustments?',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Be wary of a fixed price to "replace the spreadsheet" when nobody has asked to open it. Whoever has not seen the exceptions will find them halfway through the project, and someone pays for that surprise.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does moving from Excel to Google Sheets solve it?',
      answer:
        'It solves scattered copies and simultaneous editing, which is a good step if that is your problem. Excel on OneDrive or SharePoint also supports simultaneous editing. Neither solves business rules, per-record permissions or retyping between systems. If that is where it hurts, changing tools only postpones the decision.',
    },
    {
      question: 'Can I start with a low-code tool?',
      answer:
        'Yes, especially to validate an internal process with few people and simple rules. First check three things: the per-user cost once the whole team is on it, whether there is a full data export and whether an API exists to connect with the ERP. When exception rules start taking up more space than the main flow, it is time to reassess.',
    },
    {
      question: 'Do I need to import the entire spreadsheet history?',
      answer:
        'Most of the time, not on day one. Active master data and open records are needed to operate; closed history can stay in a read-only file and be imported later if there is real use for it. Before discarding anything, confirm the legal retention periods with your accountant.',
    },
  ],
  conclusion: {
    title: 'The spreadsheet already designed the system, now choose where to start',
    description:
      'A spreadsheet that has grown too big is a detailed map of how the company works, with its good rules and its patches. Calculate the monthly cost, choose one process, audit the data and switch in stages with a single official place for each piece of information. JVS Software does this work end to end, from reading the current spreadsheet to automation and integration with the systems you already use. If you want an opinion on what to migrate first, including when the answer is to stay in Excel, let\'s talk.',
    cta: 'Review my company\'s spreadsheet',
  },
  related: [
    { label: 'Automation and Integrations', to: '/servicos/automacao-e-integracoes' },
    { label: 'ERP and Backoffice Integration', to: '/servicos/integracao-erp-e-backoffice' },
    { label: 'ERP + CRM integration without operational rework', to: '/blog/integracao-erp-crm-sem-retrabalho' },
  ],
};

const es = {
  intro:
    'Casi toda empresa tiene una hoja de cálculo que nadie puede borrar. Empezó como un control simple, ganó pestañas, colores y fórmulas que solo una persona entiende, y hoy por ella pasan los pedidos, el inventario o las finanzas. No es un error: fue la forma más barata de descubrir cómo funciona el proceso. El problema empieza cuando la operación crece y la hoja comienza a cobrar en horas de revisión, ventas perdidas y dependencia de quien la armó. Este artículo es para quien decide: cómo reconocer que se quedó corta, calcular cuánto cuesta no resolverlo, elegir qué migrar primero y cambiar sin frenar la empresa. El escenario usado a lo largo del texto, una distribuidora brasileña de 14 personas, es un ejemplo ilustrativo, no el caso de un cliente.',
  sections: [
    {
      title: 'Las señales de que la hoja de cálculo se quedó corta',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El tamaño no es el mejor criterio. Una hoja de Excel admite 1.048.576 filas, y muchos archivos con 3 mil ya son un problema, mientras que otros con 200 mil funcionan bien porque una sola persona los consulta una vez al mes. Lo que define el límite es el papel que ocupa: la hoja dejó de ser análisis y pasó a ser el lugar donde ocurre la operación.',
        },
        {
          type: 'table',
          columns: ['Señal en el día a día', 'Lo que ocurre de verdad', 'Se puede contener con'],
          rows: [
            ['Existen "pedidos_final", "pedidos_final_v2" y la copia del vendedor', 'Ya no hay una versión oficial del dato', 'Un archivo único en SharePoint, OneDrive o Google Drive'],
            ['Alguien ordenó una sola columna y desordenó los datos', 'Cualquiera puede cambiar cualquier cosa, sin reglas', 'Protección de rangos y validación de datos'],
            ['Nadie sabe quién cambió el precio, ni cuándo', 'Falta historial por registro', 'Historial de versiones, que ayuda, pero obliga a buscar archivo por archivo'],
            ['El mismo pedido se escribe en la hoja, en el sistema de facturación y en WhatsApp', 'La hoja es el pegamento entre sistemas que no se hablan', 'Nada duradero: es un caso de integración'],
            ['Si una persona se va de vacaciones, el cierre no sale', 'La regla del negocio está en la cabeza de alguien', 'Documentar las reglas, lo que ya adelanta el proyecto'],
            ['El vendedor ve el margen y los sueldos en la pestaña de al lado', 'No existen permisos por rol', 'Separar archivos, lo que crea más copias'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Las tres primeras filas tienen un paliativo honesto, y conviene aplicarlo antes de gastar en software. Si tus problemas están solo ahí, ordena el archivo y sigue adelante. Las tres últimas son estructurales: ninguna fórmula resuelve la doble digitación, la dependencia de una persona o la falta de permisos. Cuando dos de ellas aparecen en el mismo proceso, la hoja ya es un sistema, solo que sin las protecciones que un sistema tendría.',
        },
      ],
    },
    {
      title: 'Cuánto cuesta no resolverlo',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La comparación equivocada es "la hoja es gratis y el sistema cuesta dinero". La hoja ya tiene un costo mensual, solo que está repartido entre la nómina y las devoluciones. Para verlo, pide a quienes usan el archivo que anoten tres cosas durante dos semanas: tiempo de volver a escribir y revisar, errores que generaron retrabajo y horas dedicadas al cierre.',
        },
        {
          type: 'table',
          columns: ['Ítem (ejemplo ilustrativo)', 'Cuenta', 'Costo por mes'],
          rows: [
            ['Volver a escribir y revisar pedidos', '3 personas x 50 min por día x 22 días = 55 h, a R$ 35 por hora', 'R$ 1.925'],
            ['Pedido con precio o inventario equivocado', '4 casos x R$ 180 de flete, cambio y tiempo', 'R$ 720'],
            ['Cierre del mes', '2 personas x 6 h = 12 h, a R$ 35 por hora', 'R$ 420'],
            ['Total', 'Suma de las tres filas', 'R$ 3.065'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'En este ejemplo son R$ 36.780 por año, en reales brasileños. El número sirve como techo para la decisión, no como promesa de ahorro: ningún proyecto elimina el 100% de esas horas. Si la estimación conservadora es recuperar el 60%, la ganancia sería de R$ 22.068 por año, y contra ese valor se compara la inversión sumada al mantenimiento. Usa el costo de la hora con cargas sociales, no solo el salario dividido por las horas.',
        },
        {
          type: 'paragraph',
          value:
            'Deja fuera de la cuenta, pero anotado al lado, lo que es real y difícil de medir: la venta que no se hizo porque el vendedor no confió en el saldo, el cliente que recibió un cobro equivocado, el socio que decide con números de la semana pasada. Si el proyecto solo se paga cuando incluyes esos puntos, reduce el alcance hasta que se pague sin ellos.',
        },
      ],
    },
    {
      title: 'Qué migrar primero: un proceso, no la hoja entera',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El error más caro es pedir "un sistema que haga todo lo que hace la hoja". El archivo acumuló años de excepciones, pestañas abandonadas e informes que nadie abre. Copiar eso a una pantalla da un proyecto largo, caro y que nace viejo. El camino es listar los procesos que viven en el archivo y puntuarlos de 1 a 3 en tres criterios: cuántas personas editan, cuánto cuesta un error y qué tan claras son las reglas.',
        },
        {
          type: 'table',
          columns: ['Proceso en el ejemplo', 'Personas que editan', 'Costo del error', 'Claridad de las reglas', 'Total', 'Decisión'],
          rows: [
            ['Pedidos', '3', '3', '3', '9', 'Primera entrega'],
            ['Inventario', '3', '3', '2', '8', 'Segunda, porque depende de los pedidos'],
            ['Comisiones', '1', '3', '1', '5', 'Después, cuando la regla esté escrita'],
            ['Informe de dirección', '1', '1', '2', '4', 'Sigue en Excel, leyendo datos del sistema'],
          ],
        },
        {
          type: 'paragraph',
          value: 'Después de puntuar, tres reglas ayudan a recortar el alcance de la primera entrega:',
        },
        {
          type: 'list',
          items: [
            'Empieza por la entrada del dato, no por el informe. Un panel bonito sobre datos mal escritos solo muestra el error más rápido.',
            'Lleva solo los datos maestros que el proceso necesita. Un pedido depende de cliente, producto y precio; no depende de la ficha completa del proveedor.',
            'Una regla ambigua no entra en la primera versión. Si dos personas explican la comisión de formas distintas, es una decisión de gestión pendiente, y programar no la resuelve.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Fíjate en que Excel no desaparece. Sigue siendo excelente para simular escenarios, hacer análisis puntuales y responder una pregunta que nadie había hecho. Lo que cambia es el sentido: la hoja pasa a leer del sistema, por exportación o conexión, y deja de ser el lugar donde nace la información.',
        },
      ],
    },
    {
      title: 'Antes de migrar, descubre qué hay dentro de la hoja',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Buena parte de los atrasos viene de los datos, no de las pantallas. La hoja acepta cualquier cosa en cualquier celda, y el sistema no la aceptará. El propio Excel crea algunas trampas: quita el cero a la izquierda de un código escrito como número y guarda solo 15 dígitos significativos, así que una clave de factura brasileña de 44 dígitos escrita como número pierde el final para siempre.',
        },
        {
          type: 'paragraph',
          value:
            'El script de abajo es el tipo de diagnóstico que se puede hacer antes de cualquier propuesta. Lee una pestaña de pedidos exportada en CSV y señala filas con fecha inexistente, valor ilegible, CNPJ (el identificador fiscal de empresas en Brasil) incompleto, el mismo CNPJ con nombres diferentes e ítem repetido en el pedido. No modifica nada, solo informa. Si no programas, entrégalo a quien se ocupa de tu TI, ajustando los nombres de las columnas. Las columnas y los mensajes están en portugués, las fechas son dd/mm/aaaa y los decimales usan coma, como en la empresa del ejemplo.',
        },
        { type: 'code', value: auditCode },
        { type: 'paragraph', value: 'Al ejecutarlo en un archivo de prueba con cinco filas completas y problemas puestos a propósito, la salida es esta:' },
        { type: 'code', value: auditOutput },
        {
          type: 'paragraph',
          value:
            'El número de fila es el mismo de Excel, para que la persona que conoce el proceso corrija en el origen. Un aviso no siempre es un error: el mismo producto puede aparecer dos veces por un descuento, y esa es una regla que hay que registrar. El script también verifica solo el formato del CNPJ, no los dígitos verificadores ni la situación registral.',
        },
        {
          type: 'paragraph',
          value:
            'Con el resultado en la mano, decide cuánta historia se lleva. Una división que suele funcionar: los datos maestros activos y los pedidos abiertos entran limpios al sistema; el historial cerrado queda en un archivo congelado, de solo lectura, y se importa únicamente si alguien demuestra que necesita consultarlo en pantalla.',
        },
      ],
    },
    {
      title: 'Cómo cambiar sin frenar la operación',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Cambiar todo un lunes concentra todos los riesgos en el mismo día. La alternativa popular, escribir en los dos lugares durante un mes, también falla: duplica el trabajo de quien ya estaba sobrecargado, y en la segunda semana uno de los lados queda desactualizado. Lo que funciona es tener, en cada etapa, un único lugar oficial para cada dato, con la copia del otro lado generada automáticamente.',
        },
        {
          type: 'diagram',
          value: `Etapa          Dónde se escribe     El otro lado                  Avanza cuando
-------------  -------------------  ----------------------------  ------------------------------
1. Espejo      hoja de cálculo      sistema importa cada noche    importación sin rechazos
                                                                  por 5 días hábiles
2. Piloto      sistema (1 equipo)   la hoja recibe los pedidos    los totales coinciden cada
               hoja (los demás)     del piloto, bloqueados        día por 2 semanas
3. Cambio      sistema (todos)      hoja generada por el          un cierre de mes completo
                                    sistema, solo lectura         sin ajuste manual
4. Fin         sistema              hoja archivada                nadie abrió la copia
                                                                  en 30 días

Volver atrás en las etapas 2 y 3: la copia ya está en el formato antiguo,
basta con desbloquearla y seguir escribiendo en ella.`,
        },
        {
          type: 'paragraph',
          value:
            'La verificación diaria es lo que convierte una opinión en decisión. Compara pocos números entre los dos lados: cantidad de pedidos del día, suma de los valores y saldo de los productos que más rotan. La meta no es "casi igual". Cada diferencia necesita una causa conocida, y no es raro descubrir que la equivocada era la hoja.',
        },
        {
          type: 'list',
          items: [
            'Elige el equipo piloto por su disposición a quejarse con detalle, no por su simpatía hacia la tecnología.',
            'Evita cambiar en semana de cierre, de inventario físico o de fecha comercial fuerte.',
            'Acuerda antes quién decide volver atrás y con qué disparador, por ejemplo: más de 30 minutos sin poder registrar un pedido.',
            'En el cambio, bloquea la edición de la hoja antigua. Mientras acepte escritura, alguien va a escribir.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Los plazos del diagrama son un punto de partida. El criterio de avance importa más que la fecha: la etapa 3 debe atravesar al menos un cierre de mes, porque ahí aparecen las excepciones que nadie recordó contar.',
        },
      ],
    },
    {
      title: 'Comprar hecho, integrar o desarrollar a medida',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El sistema a medida no es la respuesta por defecto. Facturación, nómina y contabilidad son iguales en miles de empresas, cambian por ley y ya tienen productos maduros. Desarrollar desde cero ahí es pagar por mantener algo que no diferencia a tu negocio.',
        },
        {
          type: 'table',
          columns: ['Camino', 'Tiene sentido cuando', 'Cuidado principal'],
          rows: [
            ['Producto hecho', 'El proceso es común en el mercado y aceptas trabajar a su manera', 'Verificar la exportación completa de los datos y el costo por usuario dentro de dos años'],
            ['Integración de lo que ya existe', 'Los sistemas son buenos y la hoja solo lleva datos de uno a otro', 'Confirmar que ambos lados tienen API y definir cuál manda en cada dato'],
            ['A medida', 'El proceso es tu diferencial, o el producto hecho obligaría a mantener la hoja al lado', 'Garantizar código, documentación y plan de mantenimiento en el contrato'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'En la distribuidora del ejemplo, la respuesta probable es combinar los tres: el ERP sigue emitiendo facturas, una pantalla a medida maneja el pedido con la lista de precios por cliente, que es donde la empresa es diferente, y una integración lleva el pedido aprobado al ERP sin volver a escribirlo.',
        },
        {
          type: 'paragraph',
          value: 'Sea cual sea el camino, una propuesta seria responde por escrito a estas preguntas:',
        },
        {
          type: 'ordered',
          items: [
            '¿Qué proceso entra en la primera entrega y qué quedó fuera a propósito?',
            '¿Quién limpia los datos, con qué criterio, y qué pasa con las filas rechazadas?',
            '¿Cómo será la convivencia con la hoja y cuál es el plan para volver atrás?',
            '¿De quién son el código y los datos, y cómo exporto todo si cambio de proveedor?',
            '¿Cómo funcionan el respaldo, la prueba de restauración y el control de acceso por persona?',
            '¿Cuánto cuesta mantenerlo por mes después de la entrega, incluidos alojamiento, soporte y pequeños ajustes?',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Desconfía de un precio cerrado para "reemplazar la hoja" si nadie ha pedido abrirla. Quien no vio las excepciones las encontrará a mitad del proyecto, y alguien paga por esa sorpresa.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Pasar de Excel a Google Sheets lo resuelve?',
      answer:
        'Resuelve las copias dispersas y la edición simultánea, lo que ya es un buen paso si ese es tu problema. Excel en OneDrive o SharePoint también permite edición simultánea. Ninguno de los dos resuelve reglas de negocio, permisos por registro o doble digitación entre sistemas. Si el dolor está ahí, cambiar de herramienta solo aplaza la decisión.',
    },
    {
      question: '¿Puedo empezar con una herramienta de bajo código?',
      answer:
        'Sí, sobre todo para validar un proceso interno con pocas personas y reglas simples. Antes, verifica tres cosas: el costo por usuario cuando entre todo el equipo, si hay exportación completa de los datos y si existe una API para conectar con el ERP. Cuando las reglas de excepción empiezan a ocupar más espacio que el flujo principal, es hora de reevaluar.',
    },
    {
      question: '¿Necesito importar todo el historial de la hoja?',
      answer:
        'La mayoría de las veces, no el primer día. Los datos maestros activos y los registros abiertos son necesarios para operar; el historial cerrado puede quedar en un archivo de solo lectura e importarse después, si hay un uso real. Antes de descartar algo, confirma con tu contador los plazos legales de conservación de los documentos.',
    },
  ],
  conclusion: {
    title: 'La hoja ya diseñó el sistema, falta elegir por dónde empezar',
    description:
      'Una hoja de cálculo que creció demasiado es un mapa detallado de cómo funciona la empresa, con las reglas buenas y los parches. Calcula el costo mensual, elige un proceso, audita los datos y cambia por etapas con un único lugar oficial para cada información. JVS Software hace este trabajo de punta a punta, desde la lectura de la hoja actual hasta la automatización e integración con los sistemas que ya usas. Si quieres una opinión sobre qué migrar primero, incluso cuando la respuesta sea seguir en Excel, conversemos.',
    cta: 'Evaluar la hoja de cálculo de mi empresa',
  },
  related: [
    { label: 'Automatización e Integraciones', to: '/servicos/automacao-e-integracoes' },
    { label: 'Integración ERP y Backoffice', to: '/servicos/integracao-erp-e-backoffice' },
    { label: 'Integración ERP + CRM sin retrabajo operativo', to: '/blog/integracao-erp-crm-sem-retrabalho' },
  ],
};

export default { pt, en, es };
