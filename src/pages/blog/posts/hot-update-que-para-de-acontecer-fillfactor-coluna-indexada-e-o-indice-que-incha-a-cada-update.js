// Conteudo do artigo: HOT update que para de acontecer. Como o Postgres decide se um UPDATE pode
// reaproveitar a mesma pagina sem tocar nos indices, como um indice novo numa coluna que muda a toda
// hora derruba esse atalho, o papel do fillfactor e do horizonte de limpeza, e como medir, corrigir
// e vigiar o percentual de HOT.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    s1: 'Tabelas com muito UPDATE e a fração que foi HOT (n_tup_newpage_upd existe a partir do Postgres 16).',
    s2: 'UPDATE em que a nova versão não coube na página da antiga.',
    f1: 'Quais índices da tabela envolvem a coluna que o UPDATE altera?',
    f2: 'Cobre colunas de INCLUDE, expressões e predicados de índice parcial.',
    x1: 'Opção 1: o contador e o status continuam fora de qualquer índice. Só a data de atividade é indexada.',
    x2: 'Só grava a data quando ela anda mais de um minuto. Valor igual não bloqueia o HOT.',
    x3: 'Opção 2: deixar 15% de cada página livre para a nova versão. Vale para páginas novas.',
    x4: 'As páginas existentes só ganham a folga depois de reescritas. Online, com pg_repack:',
    x5: 'Confirmar o parâmetro e, dias depois, o percentual de HOT.',
    x6: 'Índices que incharam durante o período ruim, sem bloquear escrita:',
    m1: 'medir-hot.mjs: percentual de UPDATE HOT em três cenários, numa tabela de teste.',
  },
  en: {
    s1: 'Tables with heavy UPDATE traffic and the fraction that was HOT (n_tup_newpage_upd exists from Postgres 16).',
    s2: 'UPDATEs whose new version did not fit in the old version page.',
    f1: 'Which indexes of the table involve the column the UPDATE changes?',
    f2: 'Covers INCLUDE columns, expressions and partial index predicates.',
    x1: 'Option 1: the counter and the status stay out of every index. Only the activity date is indexed.',
    x2: 'Writes the date only when it moves by more than a minute. An equal value does not block HOT.',
    x3: 'Option 2: leave 15% of each page free for the new version. Applies to new pages.',
    x4: 'Existing pages only get the room after being rewritten. Online, with pg_repack:',
    x5: 'Confirm the parameter and, days later, the HOT percentage.',
    x6: 'Indexes that bloated during the bad period, without blocking writes:',
    m1: 'medir-hot.mjs: percentage of HOT updates in three scenarios, on a test table.',
  },
  es: {
    s1: 'Tablas con mucho UPDATE y la fracción que fue HOT (n_tup_newpage_upd existe desde Postgres 16).',
    s2: 'UPDATE cuya nueva versión no cupo en la página de la anterior.',
    f1: '¿Qué índices de la tabla involucran la columna que cambia el UPDATE?',
    f2: 'Cubre columnas de INCLUDE, expresiones y predicados de índice parcial.',
    x1: 'Opción 1: el contador y el estado siguen fuera de todo índice. Solo la fecha de actividad se indexa.',
    x2: 'Solo escribe la fecha cuando avanza más de un minuto. Un valor igual no bloquea el HOT.',
    x3: 'Opción 2: dejar 15% de cada página libre para la nueva versión. Vale para páginas nuevas.',
    x4: 'Las páginas existentes solo ganan el margen después de reescritas. Online, con pg_repack:',
    x5: 'Confirmar el parámetro y, días después, el porcentaje de HOT.',
    x6: 'Índices que se hincharon durante el período malo, sin bloquear escrituras:',
    m1: 'medir-hot.mjs: porcentaje de UPDATE HOT en tres escenarios, sobre una tabla de prueba.',
  },
};

const statsCode = (c) => `-- ${c.s1}
SELECT relname,
       n_tup_upd,
       n_tup_hot_upd,
       round(100.0 * n_tup_hot_upd / nullif(n_tup_upd, 0), 1) AS pct_hot,
       n_tup_newpage_upd,                                   -- ${c.s2}
       n_dead_tup,
       pg_size_pretty(pg_table_size(relid))   AS tabela,
       pg_size_pretty(pg_indexes_size(relid)) AS indices
  FROM pg_stat_user_tables
 WHERE n_tup_upd > 100000
 ORDER BY n_tup_upd DESC
 LIMIT 5;

--  relname   | n_tup_upd  | n_tup_hot_upd | pct_hot | n_tup_newpage_upd | n_dead_tup | tabela  | indices
--  conversas | 1318440217 |       8023310 |     0.6 |        1310416907 |    4412903 | 5902 MB | 8431 MB
--  tickets   |   40118832 |      37902114 |    94.5 |           2216718 |      18220 |  611 MB |  402 MB`;

const findCode = (c) => `-- ${c.f1}
SELECT i.indexrelid::regclass                          AS indice,
       pg_size_pretty(pg_relation_size(i.indexrelid))  AS tamanho,
       pg_get_indexdef(i.indexrelid)                   AS definicao
  FROM pg_index i
  JOIN pg_attribute a
    ON a.attrelid = i.indrelid AND a.attname = 'ultima_mensagem_em'
 WHERE i.indrelid = 'conversas'::regclass
   AND (a.attnum = ANY (i.indkey)
        OR pg_get_indexdef(i.indexrelid) ~ 'ultima_mensagem_em');   -- ${c.f2}

--  indice                          | tamanho | definicao
--  conversas_empresa_ultima_idx    | 2214 MB | CREATE INDEX ... ON conversas (empresa_id, ultima_mensagem_em DESC)`;

const fixCode = (c) => `-- ${c.x1}
-- ${c.x2}
UPDATE conversas
   SET nao_lidas = nao_lidas + 1,
       ultima_mensagem_em = CASE
         WHEN ultima_mensagem_em < $2::timestamptz - interval '1 minute' THEN $2::timestamptz
         ELSE ultima_mensagem_em
       END
 WHERE id = $1;

-- ${c.x3}
ALTER TABLE conversas SET (fillfactor = 85);

-- ${c.x4}
--   pg_repack --table conversas --no-order --dbname atendimento

-- ${c.x6}
REINDEX INDEX CONCURRENTLY conversas_empresa_ultima_idx;

-- ${c.x5}
SELECT reloptions FROM pg_class WHERE oid = 'conversas'::regclass;`;

const medirCode = (c) => `// ${c.m1}
import pg from 'pg';

const url = process.env.DATABASE_URL;
const principal = new pg.Client({ connectionString: url });
const leitor = new pg.Client({ connectionString: url });
const segurador = new pg.Client({ connectionString: url });
await Promise.all([principal.connect(), leitor.connect(), segurador.connect()]);

const LINHAS = 20000;
const RODADAS = 3;
const dorme = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const cenarios = [
  { nome: 'indexada_ff80', fillfactor: 80, indexar: true, longa: false },
  { nome: 'sem_indice_ff80', fillfactor: 80, indexar: false, longa: false },
  { nome: 'sem_indice_ff100_longa', fillfactor: 100, indexar: false, longa: true },
];

async function rodar(c) {
  const t = \`hot_\${c.nome}\`;
  await principal.query(\`DROP TABLE IF EXISTS \${t}\`);
  await principal.query(
    \`CREATE TABLE \${t} (
       id int PRIMARY KEY,
       ultima timestamptz NOT NULL,
       nao_lidas int NOT NULL DEFAULT 0,
       texto text NOT NULL DEFAULT repeat('x', 60)
     ) WITH (fillfactor = \${c.fillfactor}, autovacuum_enabled = false)\`,
  );
  if (c.indexar) await principal.query(\`CREATE INDEX \${t}_ultima_idx ON \${t} (ultima)\`);
  await principal.query(
    \`INSERT INTO \${t} (id, ultima) SELECT g, now() FROM generate_series(1, \${LINHAS}) AS g\`,
  );

  if (c.longa) {
    await segurador.query('BEGIN ISOLATION LEVEL REPEATABLE READ');
    await segurador.query('SELECT 1');
  }

  let esperado = 0;
  for (let r = 0; r < RODADAS; r += 1) {
    const res = await principal.query(
      \`UPDATE \${t} SET ultima = ultima + interval '1 minute', nao_lidas = nao_lidas + 1
        WHERE id % 20 = $1::int\`,
      [r],
    );
    esperado += res.rowCount;
  }

  if (c.longa) await segurador.query('ROLLBACK');

  let stats = { n_tup_upd: 0, n_tup_hot_upd: 0 };
  for (let i = 0; i < 40 && Number(stats.n_tup_upd) < esperado; i += 1) {
    await dorme(500);
    const { rows } = await leitor.query(
      'SELECT n_tup_upd, n_tup_hot_upd FROM pg_stat_user_tables WHERE relname = $1',
      [t],
    );
    if (rows[0]) stats = rows[0];
  }

  const pct = (100 * Number(stats.n_tup_hot_upd)) / Math.max(Number(stats.n_tup_upd), 1);
  return { cenario: c.nome, updates: Number(stats.n_tup_upd), hot: Number(stats.n_tup_hot_upd), pct_hot: pct.toFixed(1) };
}

const resultados = [];
try {
  for (const c of cenarios) resultados.push(await rodar(c));
  console.table(resultados);
} finally {
  for (const c of cenarios) await principal.query(\`DROP TABLE IF EXISTS hot_\${c.nome}\`);
  await Promise.all([principal.end(), leitor.end(), segurador.end()]);
}`;

const flowPt = `UPDATE HOT: nenhuma coluna indexada mudou e há espaço na mesma página

  índices ---> item 1 (redirecionamento) ---> item 7 (versão nova)
                                              mesma página de 8 KB
  a versão antiga é podada na próxima leitura da página; nenhum índice foi tocado

UPDATE comum: uma coluna indexada mudou, ou a página não tem espaço

  índice A --> entrada nova ---+
  índice B --> entrada nova ---+--> versão nova (outra tupla, talvez outra página)
  índice C --> entrada nova ---+
  versão antiga: entradas órfãs em todos os índices até o VACUUM passar`;

const flowEn = `HOT update: no indexed column changed and there is room in the same page

  indexes ---> item 1 (redirect) ---> item 7 (new version)
                                      same 8 KB page
  the old version is pruned on the next read of the page; no index was touched

Regular update: an indexed column changed, or the page has no room

  index A --> new entry ---+
  index B --> new entry ---+--> new version (another tuple, maybe another page)
  index C --> new entry ---+
  old version: orphan entries in every index until VACUUM gets there`;

const flowEs = `UPDATE HOT: ninguna columna indexada cambió y hay espacio en la misma página

  índices ---> item 1 (redirección) ---> item 7 (versión nueva)
                                         misma página de 8 KB
  la versión antigua se poda en la próxima lectura de la página; ningún índice fue tocado

UPDATE común: una columna indexada cambió, o la página no tiene espacio

  índice A --> entrada nueva ---+
  índice B --> entrada nueva ---+--> versión nueva (otra tupla, quizá otra página)
  índice C --> entrada nueva ---+
  versión antigua: entradas huérfanas en todos los índices hasta que pase el VACUUM`;

const pt = {
  intro:
    'Uma plataforma de atendimento por WhatsApp tinha a tabela conversas com 9,2 milhões de linhas, atualizada a cada mensagem enviada ou recebida: data da última mensagem, contador de não lidas e status. No pico eram 2.400 UPDATEs por segundo, e o banco aguentava com folga. Para ordenar o painel dos atendentes pela atividade mais recente, um time acrescentou um índice em (empresa_id, ultima_mensagem_em) e a consulta do painel ficou ótima. Em três semanas a tabela passou de 3,1 para 5,9 GB, os índices de 2,6 para 8,4 GB, o WAL de 41 para 126 GB por dia, o atraso da réplica foi de meio segundo para 7 segundos e um worker de autovacuum passou a viver dentro dessa tabela. O código de escrita não tinha mudado. O que mudou foi que o percentual de UPDATEs HOT caiu de 93% para 0,6%. Este artigo explica o que é um UPDATE HOT, quais condições o Postgres exige, como descobrir que ele parou de acontecer e qual coluna o interrompeu, qual o papel do fillfactor e da limpeza de páginas, e como corrigir sem perder a consulta que motivou o índice.',
  sections: [
    {
      title: 'O índice que melhorou a leitura e piorou todo o resto',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O sintoma não apareceu como lentidão numa consulta. Apareceu como uma conta: disco crescendo mais rápido que o planejado, janela de backup esticando, réplica atrasando nos picos e o autovacuum da conversas quase sempre em execução. Quem olhava só para o pg_stat_statements via os mesmos UPDATEs de sempre, com o mesmo tempo médio. A pista estava em outra visão, a que conta o que aconteceu com cada UPDATE.',
        },
        { type: 'code', value: statsCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A coluna pct_hot é a que importa. Em tickets, 94,5% dos UPDATEs foram HOT. Em conversas, 0,6%, e quase todo o resto aparece em n_tup_newpage_upd: a nova versão da linha foi parar em outra página. Antes do índice novo a mesma tabela tinha 93% de HOT, com os mesmos cinco índices de sempre. A tabela não estava mais lenta por causa de uma consulta ruim. Cada UPDATE passou a custar uma escrita extra em todos os índices da tabela, e isso é o que se multiplica por 2.400 por segundo.',
        },
        {
          type: 'list',
          items: [
            'Tabela: de 3,1 para 5,9 GB, porque as versões antigas ficam como tuplas mortas até o vacuum passar.',
            'Índices: de 2,6 para 8,4 GB, porque cada UPDATE comum cria uma entrada nova em cada índice, inclusive nos que não têm nada a ver com a coluna alterada.',
            'WAL: de 41 para 126 GB por dia, porque cada entrada de índice também é registrada, e as páginas de índice divididas geram ainda mais volume.',
            'Réplica: atraso p95 de 0,5 para 7 segundos, porque a réplica reaplica toda essa escrita extra.',
          ],
        },
      ],
    },
    {
      title: 'O que é um UPDATE HOT e o que o Postgres exige para ele acontecer',
      blocks: [
        {
          type: 'paragraph',
          value:
            'No Postgres um UPDATE nunca altera a linha no lugar: ele cria uma versão nova e deixa a antiga para trás. Em um UPDATE comum, cada índice da tabela recebe uma entrada apontando para a versão nova, porque o índice guarda o endereço físico da tupla. HOT significa heap-only tuple: se a versão nova cabe na mesma página da antiga e nenhuma coluna que participa de algum índice mudou, o Postgres liga a versão antiga à nova dentro da página e não toca em nenhum índice. As entradas de índice continuam apontando para o item original, e a leitura segue a cadeia até a versão visível.',
        },
        { type: 'diagram', value: flowPt },
        {
          type: 'paragraph',
          value:
            'Há uma segunda vantagem, menos comentada. As versões antigas de uma cadeia HOT podem ser removidas por poda de página, que acontece durante uma leitura comum da página e não depende do vacuum. Uma tabela com bom percentual de HOT se limpa sozinha, sem entrada de índice órfã e sem trabalho para o autovacuum. Quando o HOT para, as duas coisas voltam a depender do vacuum, que tem de varrer índices inteiros para remover o que cada UPDATE deixou.',
        },
        {
          type: 'table',
          columns: ['Condição', 'Por que existe', 'Como costuma falhar'],
          rows: [
            [
              'Nenhuma coluna de nenhum índice mudou de valor',
              'O índice guarda o valor da coluna. Se o valor muda, a entrada antiga fica no lugar errado e é preciso criar outra',
              'Índice novo numa coluna que muda a cada escrita, como data de atividade ou contador',
            ],
            [
              'Colunas de INCLUDE, de expressão e de predicado de índice parcial contam como indexadas',
              'O índice também guarda ou avalia esses valores',
              'Índice parcial com WHERE status = ... numa coluna de status que muda no fluxo normal',
            ],
            [
              'A versão nova cabe na mesma página da antiga',
              'A cadeia HOT só existe dentro de uma página',
              'Página cheia, sem folga de fillfactor e sem versões antigas que possam ser podadas',
            ],
            [
              'Versões mortas anteriores podem ser podadas',
              'A poda libera o espaço que a versão nova vai ocupar',
              'Transação longa aberta segura o horizonte e impede a poda',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Um detalhe importa na prática: o que bloqueia o HOT é mudar o valor de uma coluna indexada, não mencionar a coluna no SET. Um ORM que reenvia todas as colunas a cada gravação não impede o HOT se os valores indexados forem idênticos aos atuais. A partir do Postgres 16, colunas cobertas apenas por índices BRIN também deixaram de bloquear o HOT.',
        },
      ],
    },
    {
      title: 'Como descobrir qual índice derrubou o HOT',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O percentual por tabela diz que o problema existe, não onde ele está. O caminho é comparar as colunas que o código de escrita realmente altera com as colunas que aparecem em índices. No caso da plataforma, cada mensagem executava um UPDATE de três colunas: ultima_mensagem_em, nao_lidas e status. As duas últimas nunca tinham sido indexadas. A primeira passou a ser quando o índice do painel foi criado.',
        },
        { type: 'code', value: findCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O texto da definição é consultado além do vetor de colunas porque o catálogo não lista de forma simples as colunas dentro de expressões e de predicados de índices parciais, e elas também bloqueiam o HOT. Se a consulta devolver mais de um índice, o que decide é o tamanho: o maior costuma ser o que mais gera escrita extra por UPDATE.',
        },
        {
          type: 'ordered',
          items: [
            'Liste as colunas alteradas pelos UPDATEs mais frequentes, pelo pg_stat_statements ou pelo log de consultas.',
            'Para cada coluna, rode a consulta de índices acima e anote o tamanho de cada um.',
            'Cruze com o pct_hot da tabela: se ele era alto antes de uma data, procure o índice criado perto dessa data.',
            'Confirme que o índice atende a uma consulta que alguém realmente usa, pela contagem de idx_scan em pg_stat_user_indexes.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'O contrário também ocorre: uma tabela com pct_hot baixo e nenhuma coluna alterada indexada. Aí a causa é espaço, o assunto da próxima seção.',
        },
      ],
    },
    {
      title: 'Fillfactor e a transação longa que impede a poda',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O fillfactor de uma tabela é a porcentagem de cada página que o Postgres preenche em inserções. O padrão é 100: as páginas ficam cheias, o que é ótimo para tabelas que só recebem inserções e ruim para tabelas que sofrem UPDATE. Com 85, cada página guarda 15% de folga, e é nessa folga que a versão nova de uma linha atualizada cabe sem sair da página. Em tabelas pequenas por linha e com muito UPDATE, como contadores, estados e filas, o ganho de HOT costuma justificar o espaço extra.',
        },
        {
          type: 'table',
          columns: ['Padrão de escrita da tabela', 'fillfactor sugerido', 'Custo'],
          rows: [
            ['Só insere, quase nunca atualiza', '100 (padrão)', 'Nenhum'],
            ['Atualiza algumas colunas pequenas de vez em quando', '90', 'Cerca de 10% mais espaço em disco'],
            ['Atualiza a mesma linha muitas vezes (contadores, status, última atividade)', '80 a 85', '15% a 25% mais espaço, compensado por menos inchaço'],
            ['Linhas grandes, atualizadas por inteiro', 'Folga de 85 não basta; reduza o tamanho da linha ou separe colunas', 'Avaliar a modelagem'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Dois cuidados evitam surpresa. O primeiro é que ALTER TABLE ... SET (fillfactor) só vale para páginas novas. As páginas que já estão cheias continuam cheias até serem reescritas, o que exige VACUUM FULL, que bloqueia a tabela inteira, ou uma ferramenta como o pg_repack, que reescreve online. O segundo é a transação longa: a poda só remove versões que nenhuma transação ainda pode enxergar. Uma sessão idle in transaction aberta há horas, ou uma exportação rodando sobre um snapshot antigo, mantém o horizonte parado, e a página que não pode ser podada não tem espaço para o HOT mesmo com fillfactor baixo. Nesse caso n_tup_newpage_upd cresce enquanto n_dead_tup também cresce.',
        },
      ],
    },
    {
      title: 'Corrigir sem perder a consulta que motivou o índice',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Remover o índice resolveria o HOT e quebraria o painel. A pergunta certa é quantas vezes a coluna precisa mesmo mudar. O painel ordena por atividade recente e ninguém percebe uma defasagem de um minuto nessa ordem, mas o código gravava a data a cada mensagem, em rajadas de dezenas por minuto numa mesma conversa.',
        },
        {
          type: 'table',
          columns: ['Opção', 'O que resolve', 'Custo', 'Quando usar'],
          rows: [
            [
              'Gravar a coluna indexada só quando ela anda mais que um intervalo',
              'Corta a maioria dos UPDATEs comuns; o resto vira HOT porque o valor não muda',
              'A ordenação perde precisão dentro do intervalo',
              'A precisão exata não é requisito, como em painéis e listagens',
            ],
            [
              'Tirar o índice e ordenar de outra forma',
              'Devolve o HOT por completo',
              'A consulta precisa de outro caminho, como uma coluna estável ou uma tabela de apoio',
              'O índice atende uma consulta rara ou barata',
            ],
            [
              'Mover a coluna volátil para uma tabela estreita',
              'Reduz o tamanho do que cada UPDATE reescreve e dos índices envolvidos',
              'Um join a mais na leitura e uma tabela a manter',
              'A linha principal é larga e o dado volátil é pequeno',
            ],
            [
              'Baixar o fillfactor e reescrever as páginas',
              'Dá espaço para o HOT nas colunas que já não são indexadas',
              'Mais disco e uma reescrita online',
              'Sempre que o pct_hot é baixo sem índice culpado',
            ],
          ],
        },
        { type: 'code', value: fixCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Na plataforma, a combinação foi gravar a data só quando ela avança mais de um minuto, colocar o fillfactor em 85, reescrever a tabela com pg_repack numa madrugada e recriar o índice do painel com REINDEX CONCURRENTLY. O percentual de HOT subiu de 0,6% para 89% em três dias, o WAL caiu para 47 GB por dia, a réplica voltou a menos de um segundo de atraso e os índices pararam de crescer. O painel continuou ordenando por atividade, com precisão de um minuto.',
        },
        {
          type: 'paragraph',
          value:
            'Antes de repetir isso em outra tabela, vale ver o efeito em pequeno. O script abaixo cria três tabelas de teste, atualiza uma fração das linhas em rodadas e imprime o percentual de HOT: uma com a coluna alterada indexada, uma sem índice e uma sem índice, com fillfactor 100, enquanto outra conexão segura uma transação aberta. O resultado esperado é perto de zero no primeiro cenário, alto no segundo e claramente menor no terceiro. Os números exatos variam com versão e hardware, mas a ordem de grandeza é o que importa.',
        },
        { type: 'code', value: medirCode(comments.pt) },
      ],
    },
    {
      title: 'Vigiar o percentual de HOT antes que vire incidente',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O índice que derrubou o HOT passou por revisão porque a pergunta feita foi se a consulta ficava mais rápida, e a resposta era sim. A pergunta que faltou foi o que ele faz com cada UPDATE da tabela. Essa pergunta cabe num checklist de revisão e num alerta.',
        },
        {
          type: 'list',
          items: [
            'Em revisão de migração, para todo índice novo em tabela com UPDATE frequente, pergunte se alguma coluna do índice muda no fluxo normal e quantos UPDATEs por segundo a tabela recebe.',
            'Exporte pct_hot por tabela de pg_stat_user_tables e alerte quando uma tabela com mais de 100 UPDATEs por segundo ficar abaixo de 50% por uma hora. Compare contra a própria linha de base, não contra um número fixo.',
            'Acompanhe o crescimento dos índices junto com o da tabela. Índice crescendo mais que a tabela é o sinal clássico de HOT perdido ou de vacuum que não acompanha.',
            'Em tabelas de contador, estado e fila, defina fillfactor já na criação, antes de ela ter dados.',
            'Mantenha o alerta de transação longa. Ele protege o vacuum, a poda e o HOT ao mesmo tempo.',
            'Depois de corrigir, reindexe só o que inchou e meça de novo. Índice que cresceu 3 vezes não volta sozinho ao tamanho certo.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Todo UPDATE precisa ser HOT?',
      answer:
        'Não. Tabelas que quase não sofrem UPDATE, ou cujos UPDATEs sempre alteram colunas indexadas por boa razão, não têm o que ganhar. O alvo são tabelas com muitos UPDATEs sobre colunas que não precisam estar em índice. Nelas, um percentual baixo de HOT custa disco, WAL e atraso de réplica sem trazer benefício de leitura.',
    },
    {
      question: 'Baixar o fillfactor resolve o problema de um índice em coluna que muda sempre?',
      answer:
        'Não. A folga de página só ajuda quando nenhuma coluna indexada mudou. Se o UPDATE altera uma coluna que está em um índice, ele nunca será HOT, qualquer que seja o espaço livre. Nesse caso é preciso reduzir a frequência da mudança, tirar a coluna do índice ou aceitar o custo de escrita conscientemente.',
    },
    {
      question: 'VACUUM FULL ou pg_repack para aplicar o novo fillfactor?',
      answer:
        'Em produção, pg_repack. O VACUUM FULL pega um bloqueio exclusivo na tabela durante toda a reescrita, e nenhuma leitura nem escrita passa. O pg_repack reescreve em segundo plano e só bloqueia por um instante no início e no fim, ao custo de espaço extra em disco durante o processo e de uma extensão a instalar. Em tabelas pequenas ou numa janela de manutenção combinada, o VACUUM FULL é aceitável.',
    },
  ],
  conclusion: {
    title: 'Todo índice é um imposto cobrado a cada UPDATE',
    description:
      'O HOT é o desconto que o Postgres dá a quem atualiza linhas sem mexer no que está indexado. Um índice numa coluna que muda o tempo todo revoga esse desconto de todas as colunas da tabela ao mesmo tempo, e a conta chega como disco, WAL e atraso de réplica, meses depois da migração que parecia inofensiva. Medir o percentual de HOT, saber quais colunas cada UPDATE altera e decidir o que fica fora de índice é o que mantém a tabela pequena.',
    cta: 'Quer revisar os índices e o ritmo de escrita das suas tabelas mais quentes antes que o disco e a réplica cobrem a conta?',
  },
  related: [
    {
      label: 'Autovacuum que não acompanha: a tabela incha e a consulta fica lenta sem mudar nada',
      to: '/blog/autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada',
    },
    {
      label: 'O índice que ninguém usa e toda escrita paga: encontrar e remover sem arriscar a consulta rara',
      to: '/blog/indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara',
    },
    {
      label: 'Observabilidade e Confiabilidade',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const en = {
  intro:
    'A WhatsApp customer support platform had a conversations table with 9.2 million rows, updated on every message sent or received: last message date, unread counter and status. At peak it was 2,400 UPDATEs per second, and the database handled it with room to spare. To sort the agents panel by most recent activity, a team added an index on (empresa_id, ultima_mensagem_em) and the panel query became great. Within three weeks the table grew from 3.1 to 5.9 GB, the indexes from 2.6 to 8.4 GB, the WAL from 41 to 126 GB per day, the replica lag went from half a second to 7 seconds and one autovacuum worker started living inside that table. The write code had not changed. What changed was that the percentage of HOT UPDATEs fell from 93% to 0.6%. This article explains what a HOT UPDATE is, which conditions Postgres requires, how to find out it stopped happening and which column interrupted it, what role fillfactor and page cleanup play, and how to fix it without losing the query that motivated the index.',
  sections: [
    {
      title: 'The index that improved reads and made everything else worse',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The symptom did not show up as a slow query. It showed up as a bill: disk growing faster than planned, the backup window stretching, the replica lagging at peaks and the conversations autovacuum almost always running. Anyone looking only at pg_stat_statements saw the same UPDATEs as always, with the same average time. The clue was in another view, the one that counts what happened to each UPDATE.',
        },
        { type: 'code', value: statsCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The pct_hot column is the one that matters. In tickets, 94.5% of UPDATEs were HOT. In conversas, 0.6%, and almost all the rest shows up in n_tup_newpage_upd: the new row version ended up in another page. Before the new index the same table had 93% HOT, with the same five indexes as always. The table was not slower because of a bad query. Every UPDATE started costing an extra write in every index of the table, and that is what gets multiplied by 2,400 per second.',
        },
        {
          type: 'list',
          items: [
            'Table: from 3.1 to 5.9 GB, because old versions stay as dead tuples until vacuum gets there.',
            'Indexes: from 2.6 to 8.4 GB, because every regular UPDATE creates a new entry in every index, including the ones that have nothing to do with the changed column.',
            'WAL: from 41 to 126 GB per day, because every index entry is also logged, and split index pages generate even more volume.',
            'Replica: p95 lag from 0.5 to 7 seconds, because the replica replays all that extra write.',
          ],
        },
      ],
    },
    {
      title: 'What a HOT UPDATE is and what Postgres requires for it to happen',
      blocks: [
        {
          type: 'paragraph',
          value:
            'In Postgres an UPDATE never changes the row in place: it creates a new version and leaves the old one behind. In a regular UPDATE, every index of the table receives an entry pointing to the new version, because the index stores the physical address of the tuple. HOT stands for heap-only tuple: if the new version fits in the same page as the old one and no column that takes part in any index changed, Postgres links the old version to the new one inside the page and touches no index. The index entries keep pointing to the original item, and the read follows the chain to the visible version.',
        },
        { type: 'diagram', value: flowEn },
        {
          type: 'paragraph',
          value:
            'There is a second advantage that gets less attention. The old versions of a HOT chain can be removed by page pruning, which happens during an ordinary read of the page and does not depend on vacuum. A table with a good HOT percentage cleans itself, with no orphan index entries and no work for autovacuum. When HOT stops, both go back to depending on vacuum, which has to scan whole indexes to remove what every UPDATE left behind.',
        },
        {
          type: 'table',
          columns: ['Condition', 'Why it exists', 'How it usually fails'],
          rows: [
            [
              'No column of any index changed value',
              'The index stores the column value. If the value changes, the old entry is in the wrong place and another must be created',
              'A new index on a column that changes on every write, such as an activity date or a counter',
            ],
            [
              'INCLUDE columns, expression columns and partial index predicate columns count as indexed',
              'The index also stores or evaluates those values',
              'A partial index with WHERE status = ... on a status column that changes in the normal flow',
            ],
            [
              'The new version fits in the same page as the old one',
              'A HOT chain only exists inside a page',
              'A full page, with no fillfactor room and no old versions that can be pruned',
            ],
            [
              'Earlier dead versions can be pruned',
              'Pruning frees the space the new version will take',
              'A long open transaction holds the horizon and prevents pruning',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'One detail matters in practice: what blocks HOT is changing the value of an indexed column, not mentioning the column in SET. An ORM that resends every column on each save does not prevent HOT if the indexed values are identical to the current ones. Since Postgres 16, columns covered only by BRIN indexes also stopped blocking HOT.',
        },
      ],
    },
    {
      title: 'How to find which index took HOT down',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The percentage per table says the problem exists, not where it is. The way is to compare the columns the write code actually changes with the columns that appear in indexes. In the platform case, every message ran an UPDATE of three columns: ultima_mensagem_em, nao_lidas and status. The last two had never been indexed. The first became indexed when the panel index was created.',
        },
        { type: 'code', value: findCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The definition text is searched in addition to the column vector because the catalog does not list columns inside expressions and partial index predicates in a simple way, and they also block HOT. If the query returns more than one index, size decides: the largest is usually the one generating the most extra write per UPDATE.',
        },
        {
          type: 'ordered',
          items: [
            'List the columns changed by the most frequent UPDATEs, from pg_stat_statements or the query log.',
            'For each column, run the index query above and note the size of each one.',
            'Cross it with the table pct_hot: if it was high before some date, look for the index created near that date.',
            'Confirm the index serves a query someone really uses, through the idx_scan count in pg_stat_user_indexes.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'The opposite also happens: a table with low pct_hot and no indexed column being changed. Then the cause is space, the subject of the next section.',
        },
      ],
    },
    {
      title: 'Fillfactor and the long transaction that prevents pruning',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A table fillfactor is the percentage of each page that Postgres fills on inserts. The default is 100: pages are packed, which is great for tables that only receive inserts and bad for tables that suffer UPDATEs. With 85, each page keeps 15% free, and that room is where the new version of an updated row fits without leaving the page. In tables with small rows and many UPDATEs, such as counters, states and queues, the HOT gain usually justifies the extra space.',
        },
        {
          type: 'table',
          columns: ['Table write pattern', 'Suggested fillfactor', 'Cost'],
          rows: [
            ['Only inserts, almost never updates', '100 (default)', 'None'],
            ['Updates a few small columns now and then', '90', 'About 10% more disk space'],
            ['Updates the same row many times (counters, status, last activity)', '80 to 85', '15% to 25% more space, offset by less bloat'],
            ['Large rows, updated as a whole', '85 of room is not enough; shrink the row or split columns', 'Review the modeling'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Two cautions avoid surprises. The first is that ALTER TABLE ... SET (fillfactor) only applies to new pages. Pages that are already full stay full until rewritten, which takes VACUUM FULL, which locks the whole table, or a tool such as pg_repack, which rewrites online. The second is the long transaction: pruning only removes versions that no transaction can still see. An idle in transaction session open for hours, or an export running on an old snapshot, keeps the horizon still, and a page that cannot be pruned has no room for HOT even with a low fillfactor. In that case n_tup_newpage_upd grows while n_dead_tup grows too.',
        },
      ],
    },
    {
      title: 'Fixing it without losing the query that motivated the index',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Dropping the index would fix HOT and break the panel. The right question is how many times the column really needs to change. The panel sorts by recent activity and nobody notices a one-minute lag in that order, but the code wrote the date on every message, in bursts of dozens per minute on a single conversation.',
        },
        {
          type: 'table',
          columns: ['Option', 'What it solves', 'Cost', 'When to use'],
          rows: [
            [
              'Write the indexed column only when it moves by more than an interval',
              'Cuts most regular UPDATEs; the rest become HOT because the value does not change',
              'The ordering loses precision within the interval',
              'Exact precision is not a requirement, as in panels and listings',
            ],
            [
              'Drop the index and sort another way',
              'Brings HOT fully back',
              'The query needs another path, such as a stable column or a support table',
              'The index serves a rare or cheap query',
            ],
            [
              'Move the volatile column to a narrow table',
              'Shrinks what each UPDATE rewrites and the indexes involved',
              'One more join on read and one more table to maintain',
              'The main row is wide and the volatile data is small',
            ],
            [
              'Lower the fillfactor and rewrite the pages',
              'Gives HOT room on columns that are not indexed anyway',
              'More disk and an online rewrite',
              'Whenever pct_hot is low with no guilty index',
            ],
          ],
        },
        { type: 'code', value: fixCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'On the platform, the combination was writing the date only when it advances by more than a minute, setting fillfactor to 85, rewriting the table with pg_repack in the early morning and recreating the panel index with REINDEX CONCURRENTLY. The HOT percentage rose from 0.6% to 89% in three days, the WAL dropped to 47 GB per day, the replica went back to under a second of lag and the indexes stopped growing. The panel kept sorting by activity, with one-minute precision.',
        },
        {
          type: 'paragraph',
          value:
            'Before repeating this on another table, it is worth seeing the effect at small scale. The script below creates three test tables, updates a fraction of the rows in rounds and prints the HOT percentage: one with the changed column indexed, one without an index and one without an index, with fillfactor 100, while another connection holds an open transaction. The expected result is near zero in the first scenario, high in the second and clearly lower in the third. Exact numbers vary with version and hardware, but the order of magnitude is what matters.',
        },
        { type: 'code', value: medirCode(comments.en) },
      ],
    },
    {
      title: 'Watching the HOT percentage before it becomes an incident',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The index that took HOT down passed review because the question asked was whether the query got faster, and the answer was yes. The missing question was what it does to every UPDATE on the table. That question fits in a review checklist and in an alert.',
        },
        {
          type: 'list',
          items: [
            'In migration review, for every new index on a table with frequent UPDATEs, ask whether any index column changes in the normal flow and how many UPDATEs per second the table receives.',
            'Export pct_hot per table from pg_stat_user_tables and alert when a table with more than 100 UPDATEs per second stays below 50% for an hour. Compare against its own baseline, not a fixed number.',
            'Track index growth alongside table growth. An index growing faster than the table is the classic sign of lost HOT or of vacuum falling behind.',
            'For counter, state and queue tables, set fillfactor at creation, before they have data.',
            'Keep the long transaction alert. It protects vacuum, pruning and HOT at the same time.',
            'After fixing, reindex only what bloated and measure again. An index that grew 3 times does not return to the right size by itself.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does every UPDATE need to be HOT?',
      answer:
        'No. Tables that barely get UPDATEs, or whose UPDATEs always change indexed columns for good reason, have nothing to gain. The target is tables with many UPDATEs on columns that do not need to be in an index. In them, a low HOT percentage costs disk, WAL and replica lag without bringing any read benefit.',
    },
    {
      question: 'Does lowering fillfactor fix an index on a column that always changes?',
      answer:
        'No. Page room only helps when no indexed column changed. If the UPDATE changes a column that is in an index, it will never be HOT, whatever the free space. In that case you need to reduce how often it changes, take the column out of the index or consciously accept the write cost.',
    },
    {
      question: 'VACUUM FULL or pg_repack to apply the new fillfactor?',
      answer:
        'In production, pg_repack. VACUUM FULL takes an exclusive lock on the table for the whole rewrite, and no read or write gets through. pg_repack rewrites in the background and only locks for a moment at the start and at the end, at the cost of extra disk space during the process and an extension to install. On small tables or in an agreed maintenance window, VACUUM FULL is acceptable.',
    },
  ],
  conclusion: {
    title: 'Every index is a tax charged on every UPDATE',
    description:
      'HOT is the discount Postgres gives to whoever updates rows without touching what is indexed. An index on a column that changes all the time revokes that discount for every column of the table at once, and the bill arrives as disk, WAL and replica lag, months after the migration that seemed harmless. Measuring the HOT percentage, knowing which columns each UPDATE changes and deciding what stays out of indexes is what keeps the table small.',
    cta: 'Want to review the indexes and the write rate of your hottest tables before disk and replica send the bill?',
  },
  related: [
    {
      label: 'Autovacuum that falls behind: the table bloats and the query slows down with nothing changed',
      to: '/blog/autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada',
    },
    {
      label: 'The index nobody uses and every write pays for: finding and removing it without risking the rare query',
      to: '/blog/indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara',
    },
    {
      label: 'Observability and Reliability',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const es = {
  intro:
    'Una plataforma de atención por WhatsApp tenía la tabla conversas con 9,2 millones de filas, actualizada en cada mensaje enviado o recibido: fecha del último mensaje, contador de no leídos y estado. En el pico eran 2.400 UPDATE por segundo, y la base los soportaba con holgura. Para ordenar el panel de los agentes por la actividad más reciente, un equipo agregó un índice en (empresa_id, ultima_mensagem_em) y la consulta del panel quedó excelente. En tres semanas la tabla pasó de 3,1 a 5,9 GB, los índices de 2,6 a 8,4 GB, el WAL de 41 a 126 GB por día, el atraso de la réplica fue de medio segundo a 7 segundos y un worker de autovacuum pasó a vivir dentro de esa tabla. El código de escritura no había cambiado. Lo que cambió fue que el porcentaje de UPDATE HOT cayó de 93% a 0,6%. Este artículo explica qué es un UPDATE HOT, qué condiciones exige Postgres, cómo descubrir que dejó de ocurrir y qué columna lo interrumpió, qué papel cumplen el fillfactor y la limpieza de páginas, y cómo corregirlo sin perder la consulta que motivó el índice.',
  sections: [
    {
      title: 'El índice que mejoró la lectura y empeoró todo lo demás',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El síntoma no apareció como lentitud en una consulta. Apareció como una cuenta: disco creciendo más rápido de lo planeado, ventana de backup estirándose, réplica atrasándose en los picos y el autovacuum de conversas casi siempre en ejecución. Quien miraba solo pg_stat_statements veía los mismos UPDATE de siempre, con el mismo tiempo promedio. La pista estaba en otra vista, la que cuenta qué pasó con cada UPDATE.',
        },
        { type: 'code', value: statsCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'La columna pct_hot es la que importa. En tickets, 94,5% de los UPDATE fueron HOT. En conversas, 0,6%, y casi todo el resto aparece en n_tup_newpage_upd: la nueva versión de la fila fue a parar a otra página. Antes del índice nuevo la misma tabla tenía 93% de HOT, con los mismos cinco índices de siempre. La tabla no estaba más lenta por una consulta mala. Cada UPDATE pasó a costar una escritura extra en todos los índices de la tabla, y eso es lo que se multiplica por 2.400 por segundo.',
        },
        {
          type: 'list',
          items: [
            'Tabla: de 3,1 a 5,9 GB, porque las versiones antiguas quedan como tuplas muertas hasta que pase el vacuum.',
            'Índices: de 2,6 a 8,4 GB, porque cada UPDATE común crea una entrada nueva en cada índice, incluso en los que no tienen nada que ver con la columna alterada.',
            'WAL: de 41 a 126 GB por día, porque cada entrada de índice también se registra, y las páginas de índice divididas generan aún más volumen.',
            'Réplica: atraso p95 de 0,5 a 7 segundos, porque la réplica reaplica toda esa escritura extra.',
          ],
        },
      ],
    },
    {
      title: 'Qué es un UPDATE HOT y qué exige Postgres para que ocurra',
      blocks: [
        {
          type: 'paragraph',
          value:
            'En Postgres un UPDATE nunca altera la fila en el lugar: crea una versión nueva y deja la antigua atrás. En un UPDATE común, cada índice de la tabla recibe una entrada que apunta a la versión nueva, porque el índice guarda la dirección física de la tupla. HOT significa heap-only tuple: si la versión nueva cabe en la misma página que la antigua y ninguna columna que participa de algún índice cambió, Postgres enlaza la versión antigua con la nueva dentro de la página y no toca ningún índice. Las entradas de índice siguen apuntando al ítem original, y la lectura sigue la cadena hasta la versión visible.',
        },
        { type: 'diagram', value: flowEs },
        {
          type: 'paragraph',
          value:
            'Hay una segunda ventaja de la que se habla menos. Las versiones antiguas de una cadena HOT pueden eliminarse por poda de página, que ocurre durante una lectura común de la página y no depende del vacuum. Una tabla con buen porcentaje de HOT se limpia sola, sin entradas de índice huérfanas y sin trabajo para el autovacuum. Cuando el HOT se detiene, ambas cosas vuelven a depender del vacuum, que tiene que recorrer índices enteros para eliminar lo que cada UPDATE dejó.',
        },
        {
          type: 'table',
          columns: ['Condición', 'Por qué existe', 'Cómo suele fallar'],
          rows: [
            [
              'Ninguna columna de ningún índice cambió de valor',
              'El índice guarda el valor de la columna. Si el valor cambia, la entrada antigua queda en el lugar equivocado y hay que crear otra',
              'Índice nuevo en una columna que cambia en cada escritura, como una fecha de actividad o un contador',
            ],
            [
              'Las columnas de INCLUDE, de expresión y de predicado de índice parcial cuentan como indexadas',
              'El índice también guarda o evalúa esos valores',
              'Índice parcial con WHERE status = ... en una columna de estado que cambia en el flujo normal',
            ],
            [
              'La versión nueva cabe en la misma página que la antigua',
              'La cadena HOT solo existe dentro de una página',
              'Página llena, sin margen de fillfactor y sin versiones antiguas que se puedan podar',
            ],
            [
              'Las versiones muertas anteriores se pueden podar',
              'La poda libera el espacio que ocupará la versión nueva',
              'Una transacción larga abierta retiene el horizonte e impide la poda',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Un detalle importa en la práctica: lo que bloquea el HOT es cambiar el valor de una columna indexada, no mencionar la columna en el SET. Un ORM que reenvía todas las columnas en cada guardado no impide el HOT si los valores indexados son idénticos a los actuales. Desde Postgres 16, las columnas cubiertas solo por índices BRIN también dejaron de bloquear el HOT.',
        },
      ],
    },
    {
      title: 'Cómo descubrir qué índice derribó el HOT',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El porcentaje por tabla dice que el problema existe, no dónde está. El camino es comparar las columnas que el código de escritura realmente altera con las columnas que aparecen en índices. En el caso de la plataforma, cada mensaje ejecutaba un UPDATE de tres columnas: ultima_mensagem_em, nao_lidas y estado. Las dos últimas nunca habían sido indexadas. La primera pasó a serlo cuando se creó el índice del panel.',
        },
        { type: 'code', value: findCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Además del vector de columnas se consulta el texto de la definición porque el catálogo no lista de forma simple las columnas dentro de expresiones y de predicados de índices parciales, y ellas también bloquean el HOT. Si la consulta devuelve más de un índice, decide el tamaño: el mayor suele ser el que más escritura extra genera por UPDATE.',
        },
        {
          type: 'ordered',
          items: [
            'Liste las columnas alteradas por los UPDATE más frecuentes, desde pg_stat_statements o el log de consultas.',
            'Para cada columna, ejecute la consulta de índices de arriba y anote el tamaño de cada uno.',
            'Cruce con el pct_hot de la tabla: si era alto antes de una fecha, busque el índice creado cerca de esa fecha.',
            'Confirme que el índice atiende una consulta que alguien realmente usa, con el conteo de idx_scan en pg_stat_user_indexes.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'También ocurre lo contrario: una tabla con pct_hot bajo y ninguna columna alterada indexada. Ahí la causa es el espacio, tema de la próxima sección.',
        },
      ],
    },
    {
      title: 'Fillfactor y la transacción larga que impide la poda',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El fillfactor de una tabla es el porcentaje de cada página que Postgres llena en las inserciones. El valor por defecto es 100: las páginas quedan llenas, lo cual es excelente para tablas que solo reciben inserciones y malo para tablas que sufren UPDATE. Con 85, cada página guarda 15% de margen, y en ese margen cabe la versión nueva de una fila actualizada sin salir de la página. En tablas con filas pequeñas y muchos UPDATE, como contadores, estados y colas, la ganancia de HOT suele justificar el espacio extra.',
        },
        {
          type: 'table',
          columns: ['Patrón de escritura de la tabla', 'fillfactor sugerido', 'Costo'],
          rows: [
            ['Solo inserta, casi nunca actualiza', '100 (por defecto)', 'Ninguno'],
            ['Actualiza algunas columnas pequeñas de vez en cuando', '90', 'Cerca de 10% más de espacio en disco'],
            ['Actualiza la misma fila muchas veces (contadores, estado, última actividad)', '80 a 85', '15% a 25% más de espacio, compensado por menos hinchazón'],
            ['Filas grandes, actualizadas por completo', 'Un margen de 85 no alcanza; reduzca la fila o separe columnas', 'Revisar el modelado'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Dos cuidados evitan sorpresas. El primero es que ALTER TABLE ... SET (fillfactor) solo vale para páginas nuevas. Las páginas que ya están llenas siguen llenas hasta ser reescritas, lo que exige VACUUM FULL, que bloquea toda la tabla, o una herramienta como pg_repack, que reescribe online. El segundo es la transacción larga: la poda solo elimina versiones que ninguna transacción puede ver todavía. Una sesión idle in transaction abierta hace horas, o una exportación corriendo sobre un snapshot antiguo, mantiene el horizonte detenido, y la página que no se puede podar no tiene espacio para el HOT aunque el fillfactor sea bajo. En ese caso n_tup_newpage_upd crece mientras n_dead_tup también crece.',
        },
      ],
    },
    {
      title: 'Corregir sin perder la consulta que motivó el índice',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Eliminar el índice resolvería el HOT y rompería el panel. La pregunta correcta es cuántas veces la columna necesita realmente cambiar. El panel ordena por actividad reciente y nadie percibe un desfase de un minuto en ese orden, pero el código grababa la fecha en cada mensaje, en ráfagas de decenas por minuto en una misma conversación.',
        },
        {
          type: 'table',
          columns: ['Opción', 'Qué resuelve', 'Costo', 'Cuándo usar'],
          rows: [
            [
              'Grabar la columna indexada solo cuando avanza más que un intervalo',
              'Corta la mayoría de los UPDATE comunes; el resto pasa a ser HOT porque el valor no cambia',
              'El orden pierde precisión dentro del intervalo',
              'La precisión exacta no es requisito, como en paneles y listados',
            ],
            [
              'Quitar el índice y ordenar de otra forma',
              'Devuelve el HOT por completo',
              'La consulta necesita otro camino, como una columna estable o una tabla de apoyo',
              'El índice atiende una consulta rara o barata',
            ],
            [
              'Mover la columna volátil a una tabla angosta',
              'Reduce lo que cada UPDATE reescribe y los índices involucrados',
              'Un join más en la lectura y una tabla más que mantener',
              'La fila principal es ancha y el dato volátil es pequeño',
            ],
            [
              'Bajar el fillfactor y reescribir las páginas',
              'Da espacio al HOT en las columnas que de todos modos no están indexadas',
              'Más disco y una reescritura online',
              'Siempre que el pct_hot sea bajo sin un índice culpable',
            ],
          ],
        },
        { type: 'code', value: fixCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'En la plataforma, la combinación fue grabar la fecha solo cuando avanza más de un minuto, poner el fillfactor en 85, reescribir la tabla con pg_repack de madrugada y recrear el índice del panel con REINDEX CONCURRENTLY. El porcentaje de HOT subió de 0,6% a 89% en tres días, el WAL bajó a 47 GB por día, la réplica volvió a menos de un segundo de atraso y los índices dejaron de crecer. El panel siguió ordenando por actividad, con precisión de un minuto.',
        },
        {
          type: 'paragraph',
          value:
            'Antes de repetir esto en otra tabla, conviene ver el efecto a pequeña escala. El script de abajo crea tres tablas de prueba, actualiza una fracción de las filas en rondas e imprime el porcentaje de HOT: una con la columna alterada indexada, una sin índice y una sin índice, con fillfactor 100, mientras otra conexión sostiene una transacción abierta. El resultado esperado es cercano a cero en el primer escenario, alto en el segundo y claramente menor en el tercero. Los números exactos varían con la versión y el hardware, pero lo que importa es el orden de magnitud.',
        },
        { type: 'code', value: medirCode(comments.es) },
      ],
    },
    {
      title: 'Vigilar el porcentaje de HOT antes de que se vuelva incidente',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El índice que derribó el HOT pasó la revisión porque la pregunta hecha fue si la consulta quedaba más rápida, y la respuesta era sí. La pregunta que faltó fue qué hace con cada UPDATE de la tabla. Esa pregunta cabe en un checklist de revisión y en una alerta.',
        },
        {
          type: 'list',
          items: [
            'En la revisión de migraciones, para todo índice nuevo en una tabla con UPDATE frecuentes, pregunte si alguna columna del índice cambia en el flujo normal y cuántos UPDATE por segundo recibe la tabla.',
            'Exporte pct_hot por tabla desde pg_stat_user_tables y alerte cuando una tabla con más de 100 UPDATE por segundo quede por debajo de 50% durante una hora. Compare contra su propia línea base, no contra un número fijo.',
            'Siga el crecimiento de los índices junto con el de la tabla. Un índice que crece más que la tabla es la señal clásica de HOT perdido o de un vacuum que no acompaña.',
            'En tablas de contador, estado y cola, defina el fillfactor desde la creación, antes de que tengan datos.',
            'Mantenga la alerta de transacción larga. Protege el vacuum, la poda y el HOT al mismo tiempo.',
            'Después de corregir, reindexe solo lo que se hinchó y mida de nuevo. Un índice que creció 3 veces no vuelve solo al tamaño correcto.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Todo UPDATE necesita ser HOT?',
      answer:
        'No. Las tablas que casi no sufren UPDATE, o cuyos UPDATE siempre alteran columnas indexadas por buenas razones, no tienen nada que ganar. El objetivo son las tablas con muchos UPDATE sobre columnas que no necesitan estar en un índice. En ellas, un porcentaje bajo de HOT cuesta disco, WAL y atraso de réplica sin traer ningún beneficio de lectura.',
    },
    {
      question: '¿Bajar el fillfactor resuelve un índice en una columna que siempre cambia?',
      answer:
        'No. El margen de página solo ayuda cuando ninguna columna indexada cambió. Si el UPDATE altera una columna que está en un índice, nunca será HOT, sea cual sea el espacio libre. En ese caso hay que reducir la frecuencia del cambio, sacar la columna del índice o aceptar conscientemente el costo de escritura.',
    },
    {
      question: '¿VACUUM FULL o pg_repack para aplicar el nuevo fillfactor?',
      answer:
        'En producción, pg_repack. El VACUUM FULL toma un bloqueo exclusivo sobre la tabla durante toda la reescritura, y no pasa ninguna lectura ni escritura. El pg_repack reescribe en segundo plano y solo bloquea un instante al inicio y al final, a costa de espacio extra en disco durante el proceso y de una extensión que instalar. En tablas pequeñas o en una ventana de mantenimiento acordada, el VACUUM FULL es aceptable.',
    },
  ],
  conclusion: {
    title: 'Todo índice es un impuesto que se cobra en cada UPDATE',
    description:
      'El HOT es el descuento que Postgres da a quien actualiza filas sin tocar lo que está indexado. Un índice en una columna que cambia todo el tiempo revoca ese descuento para todas las columnas de la tabla a la vez, y la cuenta llega como disco, WAL y atraso de réplica, meses después de la migración que parecía inofensiva. Medir el porcentaje de HOT, saber qué columnas altera cada UPDATE y decidir qué queda fuera de los índices es lo que mantiene pequeña la tabla.',
    cta: '¿Quiere revisar los índices y el ritmo de escritura de sus tablas más calientes antes de que el disco y la réplica pasen la cuenta?',
  },
  related: [
    {
      label: 'Autovacuum que no acompaña: la tabla se hincha y la consulta se vuelve lenta sin cambiar nada',
      to: '/blog/autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada',
    },
    {
      label: 'El índice que nadie usa y cada escritura paga: encontrarlo y eliminarlo sin arriesgar la consulta rara',
      to: '/blog/indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara',
    },
    {
      label: 'Observabilidad y Confiabilidad',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

export default {
  pt,
  en,
  es,
};
