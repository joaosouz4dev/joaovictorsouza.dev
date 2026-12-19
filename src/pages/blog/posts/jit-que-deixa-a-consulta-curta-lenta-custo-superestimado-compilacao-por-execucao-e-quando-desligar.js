// Conteudo do artigo: JIT que deixa a consulta curta lenta. Como o Postgres decide compilar uma
// consulta pelo custo estimado e nao pelo tempo real, por que tabela particionada multiplica o
// numero de funcoes compiladas, por que prepared statement nao reaproveita o codigo gerado e como
// medir, ajustar os limiares ou desligar o JIT so onde ele atrapalha.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    x1: 'A listagem de conversas de um cliente grande, no Postgres 16, depois do upgrade.',
    x2: 'O custo estimado passa de 500.000: entram inlining e otimização.',
    x3: '24 partições de mensagens, uma varredura de índice em cada uma.',
    x4: 'A consulta em si levou 14 ms; o resto foi compilação.',
    s1: 'Consultas em que a compilação pesa mais que a execução (pg_stat_statements 1.10 ou mais novo, Postgres 15+).',
    s2: 'Tempo de JIT por chamada, somando as quatro fases.',
    s3: 'Só o que compilou alguma vez.',
    m1: 'comparar-jit.mjs: a mesma consulta, com e sem JIT, na mesma conexão.',
    m2: 'SET LOCAL vale só até o fim da transação e não vaza para a próxima requisição do pool.',
    m3: 'No Postgres 17, Generation virou um objeto com Deform e Total.',
    m4: 'Alterna on e off para que cache quente não favoreça um dos lados.',
    m5: 'Mediana, não média: a primeira execução sempre lê mais do disco.',
    f1: 'Opção 1: desligar para o papel da API transacional. Vale para conexões novas.',
    f2: 'Opção 2: manter o JIT para relatórios, mas com limiares que só consultas longas alcançam.',
    f3: 'Opção 3: só uma consulta, dentro da transação (seguro com PgBouncer em modo transaction).',
    f4: 'Conferir o que cada papel herda.',
    f5: 'O servidor tem suporte a JIT? false significa que o resto do artigo não se aplica.',
  },
  en: {
    x1: 'The conversation list of a large customer, on Postgres 16, after the upgrade.',
    x2: 'The estimated cost is above 500,000: inlining and optimization kick in.',
    x3: '24 message partitions, one index scan on each.',
    x4: 'The query itself took 14 ms; the rest was compilation.',
    s1: 'Queries where compilation weighs more than execution (pg_stat_statements 1.10 or newer, Postgres 15+).',
    s2: 'JIT time per call, adding up the four phases.',
    s3: 'Only what compiled at least once.',
    m1: 'compare-jit.mjs: the same query, with and without JIT, on the same connection.',
    m2: 'SET LOCAL lasts only until the end of the transaction and does not leak to the next pool request.',
    m3: 'In Postgres 17, Generation became an object with Deform and Total.',
    m4: 'Alternates on and off so a warm cache does not favor one side.',
    m5: 'Median, not mean: the first execution always reads more from disk.',
    f1: 'Option 1: turn it off for the transactional API role. Applies to new connections.',
    f2: 'Option 2: keep JIT for reports, but with thresholds only long queries reach.',
    f3: 'Option 3: a single query, inside the transaction (safe with PgBouncer in transaction mode).',
    f4: 'Check what each role inherits.',
    f5: 'Does the server support JIT? false means the rest of this article does not apply.',
  },
  es: {
    x1: 'El listado de conversaciones de un cliente grande, en Postgres 16, después del upgrade.',
    x2: 'El costo estimado supera 500.000: entran inlining y optimización.',
    x3: '24 particiones de mensajes, un escaneo de índice en cada una.',
    x4: 'La consulta en sí tardó 14 ms; el resto fue compilación.',
    s1: 'Consultas en las que la compilación pesa más que la ejecución (pg_stat_statements 1.10 o más nuevo, Postgres 15+).',
    s2: 'Tiempo de JIT por llamada, sumando las cuatro fases.',
    s3: 'Solo lo que compiló alguna vez.',
    m1: 'comparar-jit.mjs: la misma consulta, con y sin JIT, en la misma conexión.',
    m2: 'SET LOCAL vale solo hasta el final de la transacción y no se filtra a la siguiente petición del pool.',
    m3: 'En Postgres 17, Generation pasó a ser un objeto con Deform y Total.',
    m4: 'Alterna on y off para que la caché caliente no favorezca a un lado.',
    m5: 'Mediana, no promedio: la primera ejecución siempre lee más del disco.',
    f1: 'Opción 1: desactivarlo para el rol de la API transaccional. Vale para conexiones nuevas.',
    f2: 'Opción 2: mantener el JIT para reportes, pero con umbrales que solo alcanzan las consultas largas.',
    f3: 'Opción 3: una sola consulta, dentro de la transacción (seguro con PgBouncer en modo transaction).',
    f4: 'Verificar lo que hereda cada rol.',
    f5: '¿El servidor tiene soporte para JIT? false significa que el resto del artículo no aplica.',
  },
};

const explainCode = (c) => `-- ${c.x1}
EXPLAIN (ANALYZE, BUFFERS)
SELECT c.id, c.atualizada_em, count(m.id) AS nao_lidas
  FROM conversas c
  LEFT JOIN mensagens m ON m.conversa_id = c.id AND m.lida = false
 WHERE c.empresa_id = 812 AND c.status = 'aberta'
 GROUP BY c.id
 ORDER BY c.atualizada_em DESC
 LIMIT 50;

--  Limit  (cost=1384112.40..1384112.52 rows=50) (actual time=238.9..239.0 rows=50)
--    ->  Sort  (cost=1384112.40..1384190.15 rows=31100) ...
--          ->  HashAggregate  (cost=1381490.22..1381801.22 rows=31100) ...
--                ->  Nested Loop Left Join  (cost=0.86..1369807.10 rows=2336624) ...
--                      ->  Index Scan using conversas_empresa_status_idx on conversas c ...
--                      ->  Append  (cost=0.43..43.12 rows=75) (actual rows=0.4 loops=31100)
--                            ->  Index Scan using mensagens_2025_01_conversa_idx ...   -- ${c.x3}
--                            ...
--  Planning Time: 3.1 ms
--  JIT:
--    Functions: 214
--    Options: Inlining true, Optimization true, Expressions true, Deforming true   -- ${c.x2}
--    Timing: Generation 9.4 ms, Inlining 41.2 ms, Optimization 127.9 ms, Emission 63.5 ms, Total 242.0 ms
--  Execution Time: 256.3 ms                                                       -- ${c.x4}`;

const statsCode = (c) => `-- ${c.s1}
SELECT queryid,
       calls,
       round(mean_exec_time::numeric, 1) AS media_ms,
       -- ${c.s2}
       round(((jit_generation_time + jit_inlining_time
             + jit_optimization_time + jit_emission_time) / calls)::numeric, 1) AS jit_ms_por_chamada,
       round((jit_functions::numeric / calls), 0) AS funcoes_por_chamada,
       left(regexp_replace(query, '\\s+', ' ', 'g'), 70) AS consulta
  FROM pg_stat_statements
 WHERE jit_functions > 0                                -- ${c.s3}
 ORDER BY (jit_generation_time + jit_inlining_time
         + jit_optimization_time + jit_emission_time) DESC
 LIMIT 10;

--  queryid      | calls  | media_ms | jit_ms_por_chamada | funcoes_por_chamada | consulta
--  -51870231... | 418203 |    251.7 |              238.4 |                 214 | SELECT c.id, c.atualizada_em, count(m.id) ...
--  77120984...  |  96114 |    188.0 |              171.9 |                 166 | SELECT t.id, t.status, t.prioridade FROM ...
--  -2093317...  |     31 |  44105.6 |              612.3 |                 402 | SELECT date_trunc('day', m.criada_em) ...`;

const measureCode = (c) => `// ${c.m1}
import pg from 'pg';

const SQL = \`SELECT c.id, c.atualizada_em, count(m.id) AS nao_lidas
  FROM conversas c
  LEFT JOIN mensagens m ON m.conversa_id = c.id AND m.lida = false
 WHERE c.empresa_id = $1 AND c.status = 'aberta'
 GROUP BY c.id
 ORDER BY c.atualizada_em DESC
 LIMIT 50\`;

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

async function medir(jitLigado, empresaId) {
  await client.query('BEGIN');
  try {
    // ${c.m2}
    await client.query(\`SET LOCAL jit = \${jitLigado ? 'on' : 'off'}\`);
    const { rows } = await client.query(\`EXPLAIN (ANALYZE, FORMAT JSON) \${SQL}\`, [empresaId]);
    const [plano] = rows[0]['QUERY PLAN'];
    const timing = plano.JIT?.Timing;
    // ${c.m3}
    const geracao =
      typeof timing?.Generation === 'object' ? timing.Generation.Total : timing?.Generation ?? 0;
    return {
      custo: plano.Plan['Total Cost'],
      total: plano['Execution Time'],
      jit: timing?.Total ?? 0,
      geracao,
      funcoes: plano.JIT?.Functions ?? 0,
    };
  } finally {
    await client.query('ROLLBACK');
  }
}

const mediana = (valores) => {
  const ordenados = [...valores].sort((a, b) => a - b);
  return ordenados[Math.floor(ordenados.length / 2)];
};

const empresaId = Number(process.argv[2] ?? 812);
const ligado = [];
const desligado = [];
let ultimo;

for (let i = 0; i < 10; i += 1) {
  // ${c.m4}
  const comJit = await medir(true, empresaId);
  const semJit = await medir(false, empresaId);
  ligado.push(comJit.total);
  desligado.push(semJit.total);
  ultimo = comJit;
}

// ${c.m5}
console.table({
  'custo estimado': ultimo.custo,
  'funcoes compiladas': ultimo.funcoes,
  'jit (ms)': ultimo.jit.toFixed(1),
  'com jit, mediana (ms)': mediana(ligado).toFixed(1),
  'sem jit, mediana (ms)': mediana(desligado).toFixed(1),
});

await client.end();`;

const fixCode = (c) => `-- ${c.f5}
SELECT pg_jit_available();

-- ${c.f1}
ALTER ROLE api_atendimento SET jit = off;

-- ${c.f2}
ALTER SYSTEM SET jit_above_cost = 5000000;
ALTER SYSTEM SET jit_inline_above_cost = 20000000;
ALTER SYSTEM SET jit_optimize_above_cost = 20000000;
SELECT pg_reload_conf();

-- ${c.f3}
BEGIN;
SET LOCAL jit = off;
SELECT ...;
COMMIT;

-- ${c.f4}
SELECT r.rolname, s.setconfig
  FROM pg_db_role_setting s
  JOIN pg_roles r ON r.oid = s.setrole
 WHERE s.setconfig::text LIKE '%jit%';`;

const flowPt = `plano escolhido (custo total estimado do nó de topo)
        |
        +-- custo > jit_above_cost (100.000)? ---- não --> executa interpretado
        |                 sim
        v
  Generation: gera IR LLVM para expressões (WHERE, projeções, agregados)
              e para o deforming de tuplas, por nó e por partição
        |
        +-- custo > jit_inline_above_cost (500.000)? -----> Inlining
        +-- custo > jit_optimize_above_cost (500.000)? ---> Optimization
        v
  Emission: vira código de máquina na primeira avaliação
        |
        v
  executa; ao fim da consulta o código é descartado
  (a próxima execução, mesmo de um prepared statement, compila de novo)`;

const flowEn = `chosen plan (estimated total cost of the top node)
        |
        +-- cost > jit_above_cost (100,000)? ----- no --> runs interpreted
        |                 yes
        v
  Generation: emits LLVM IR for expressions (WHERE, projections, aggregates)
              and for tuple deforming, per node and per partition
        |
        +-- cost > jit_inline_above_cost (500,000)? ------> Inlining
        +-- cost > jit_optimize_above_cost (500,000)? ----> Optimization
        v
  Emission: becomes machine code on the first evaluation
        |
        v
  runs; when the query ends the code is thrown away
  (the next execution, even of a prepared statement, compiles again)`;

const flowEs = `plan elegido (costo total estimado del nodo superior)
        |
        +-- costo > jit_above_cost (100.000)? ---- no --> ejecuta interpretado
        |                 sí
        v
  Generation: genera IR LLVM para expresiones (WHERE, proyecciones, agregados)
              y para el deforming de tuplas, por nodo y por partición
        |
        +-- costo > jit_inline_above_cost (500.000)? -----> Inlining
        +-- costo > jit_optimize_above_cost (500.000)? ---> Optimization
        v
  Emission: se convierte en código de máquina en la primera evaluación
        |
        v
  ejecuta; al terminar la consulta el código se descarta
  (la siguiente ejecución, aunque sea un prepared statement, compila de nuevo)`;

const pt = {
  intro:
    'Duas semanas depois de migrar o banco de uma plataforma de atendimento por WhatsApp do Postgres 11 para o 16, a listagem de conversas dos maiores clientes passou de 18 ms para 250 ms no p95. Nada no código tinha mudado, o plano de execução era o mesmo de antes, os índices estavam lá e o servidor novo era maior que o antigo. Os clientes pequenos continuavam rápidos. A diferença estava em quatro linhas no fim do EXPLAIN ANALYZE: a consulta passava 14 ms executando e 242 ms compilando a si mesma. O JIT, que vinha desligado por padrão no Postgres 11 e passou a vir ligado a partir do 12, decidia compilar a consulta porque o custo estimado era alto, e o custo era alto porque o planejador somava 24 partições que quase nunca tinham linha nenhuma. Este artigo explica como o Postgres decide compilar, por que custo estimado não é tempo, por que o código gerado não é reaproveitado nem por prepared statement, como medir o efeito com números da sua própria base e onde desligar sem perder o ganho nas consultas analíticas que realmente se beneficiam.',
  sections: [
    {
      title: 'A lentidão que chegou junto com o upgrade',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O banco tinha uma tabela conversas com 9 milhões de linhas e uma tabela mensagens particionada por mês, com 24 partições e 1,6 bilhão de linhas no total. A listagem do painel busca as conversas abertas de uma empresa e conta as mensagens não lidas de cada uma. Para a empresa 812, a maior da base, isso significa 31 mil conversas abertas. O plantão abriu o EXPLAIN da consulta mais lenta do pg_stat_statements esperando encontrar um índice ignorado.',
        },
        { type: 'code', value: explainCode(comments.pt) },
        {
          type: 'list',
          items: [
            'Dia 1, sábado à noite: upgrade com pg_upgrade e ANALYZE completo. Os testes de fumaça passam, porque usam a base de homologação, onde nenhuma empresa tem mais de 2 mil conversas.',
            'Dia 3: o p95 da listagem nos clientes grandes sobe de 18 ms para 250 ms. O uso de CPU do servidor vai de 35% para 62% no horário de pico, com o mesmo número de requisições.',
            'Dia 9: a equipe cria um índice composto novo em mensagens, imaginando um problema de plano. O tempo de execução cai de 16 ms para 14 ms. O p95 continua em 250 ms.',
            'Dia 14: alguém lê a seção JIT do EXPLAIN pela primeira vez. Com SET jit = off na mesma sessão, a consulta roda em 15 ms.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'O detalhe que desorienta é que o plano estava certo. O planejador escolheu o caminho bom, a execução foi rápida e o índice novo ajudou um pouco. O que mudou foi uma etapa que não aparece em nenhum nó do plano: a compilação de 214 funções com LLVM, com inlining e otimização completos, refeita a cada uma das 418 mil chamadas do dia. Os 62% de CPU eram, em boa parte, o compilador.',
        },
      ],
    },
    {
      title: 'O que o JIT compila e como ele decide entrar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O JIT do Postgres não compila a consulta inteira. Ele gera código nativo para duas coisas que o executor faz milhões de vezes em uma consulta grande: avaliar expressões (o filtro do WHERE, as colunas projetadas, os argumentos de agregados, as condições de junção) e fazer o deforming das tuplas, que é extrair os valores das colunas do formato em disco. Em uma varredura de 200 milhões de linhas, trocar o interpretador de expressões por código nativo economiza segundos. Em uma consulta que avalia a expressão algumas dezenas de milhares de vezes, não economiza quase nada, e a compilação custa o mesmo.',
        },
        { type: 'diagram', value: flowPt },
        {
          type: 'paragraph',
          value:
            'A decisão é tomada uma vez, depois que o plano é escolhido, comparando o custo total estimado do nó de topo com três limiares. Não existe nenhuma medida de tempo real nessa conta: o planejador não sabe quanto a consulta vai demorar, só quantas unidades de custo ela vale no modelo dele.',
        },
        {
          type: 'table',
          columns: ['Parâmetro', 'Padrão', 'O que controla', 'Leitura para OLTP'],
          rows: [
            [
              'jit',
              'on (desde o Postgres 12)',
              'Liga ou desliga tudo. Pode ser definido por sessão, papel ou banco',
              'O lugar mais simples para desligar só a API transacional',
            ],
            [
              'jit_above_cost',
              '100.000',
              'Custo a partir do qual o JIT gera código. -1 desliga',
              'Muito baixo para consultas com junção em tabela particionada',
            ],
            [
              'jit_inline_above_cost',
              '500.000',
              'Custo a partir do qual funções pequenas são incorporadas ao código gerado',
              'Inlining é uma das fases mais caras; costuma valer só em relatório',
            ],
            [
              'jit_optimize_above_cost',
              '500.000',
              'Custo a partir do qual o LLVM aplica otimizações pesadas',
              'Normalmente a fase mais cara; no incidente foram 128 ms de 242',
            ],
            [
              'jit_provider',
              'llvmjit',
              'Biblioteca carregada; exige pacote com suporte a LLVM',
              'pg_jit_available() mostra se o servidor tem JIT de fato',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Um ponto que pega quem migra de versão: o Postgres 11 já tinha JIT, mas com jit = off por padrão. Um upgrade direto do 11 para qualquer versão mais nova liga o recurso sem que ninguém tenha mudado uma linha de configuração, e os pacotes oficiais do PGDG e os serviços gerenciados mais comuns vêm compilados com LLVM.',
        },
      ],
    },
    {
      title: 'Custo estimado não é tempo: por que a consulta curta passa do limiar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O custo de 1,38 milhão não estava errado de acordo com o modelo do planejador. A junção com mensagens não podia usar poda de partição, porque a chave de particionamento é criada_em e o filtro é por conversa_id. Para cada uma das 31 mil conversas, o planejador previu um Append com 24 varreduras de índice, uma por partição, e somou o custo de abrir cada índice. Na prática, as mensagens não lidas de conversas abertas ficam quase todas no mês corrente, e 23 das 24 varreduras devolvem zero linha em microssegundos. O modelo de custo não sabe disso; ele cobra cada partição como se fosse visitada de verdade.',
        },
        {
          type: 'paragraph',
          value:
            'A mesma estrutura explica o número de funções. O JIT gera código por nó do plano: cada varredura de partição tem seu próprio filtro e seu próprio deforming. Com 24 partições, só o lado de mensagens produz perto de 200 funções. Uma tabela particionada por dia, com 365 partições, pode passar de mil funções em uma consulta que lê poucas linhas. O tempo de inlining e de otimização cresce com o número de funções, não com o número de linhas.',
        },
        {
          type: 'table',
          columns: ['Cenário', 'Custo estimado', 'Funções', 'Execução', 'JIT', 'Total'],
          rows: [
            ['Empresa pequena (400 conversas)', '18.200', '0', '1,9 ms', 'não entra', '1,9 ms'],
            ['Empresa média (6 mil conversas)', '264.000', '214', '4,1 ms', '19 ms (só geração e emissão)', '23 ms'],
            ['Empresa 812 (31 mil conversas)', '1.384.000', '214', '14 ms', '242 ms', '256 ms'],
            ['Empresa 812 com jit = off', '1.384.000', '0', '15 ms', 'não entra', '15 ms'],
            ['Relatório mensal (40 milhões de linhas)', '9.800.000', '402', '43,5 s', '612 ms', '44,1 s com JIT, 48,8 s sem'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A tabela mostra os dois lados. Nas consultas transacionais, o JIT é puro custo, e o custo dispara justamente nos clientes que mais pagam, porque são eles que empurram a estimativa para cima. No relatório mensal, que avalia expressões dezenas de milhões de vezes, os mesmos 612 ms de compilação economizam mais de 4 segundos. Desligar o JIT no servidor inteiro resolveria a listagem e pioraria o relatório. Estimativas ruins agravam tudo isso: uma estatística desatualizada que multiplica as linhas esperadas por mil também multiplica o custo e pode levar uma consulta de 2 ms para além dos três limiares.',
        },
      ],
    },
    {
      title: 'Compilação por execução: o prepared statement não salva',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A intuição comum é que uma consulta preparada compila uma vez e reaproveita o resultado. No Postgres isso vale para o plano, não para o código do JIT. O código gerado pertence à execução: é criado quando o executor inicializa os nós, emitido na primeira avaliação e descartado quando a consulta termina. Um prepared statement com plano genérico em cache, executado 418 mil vezes por dia, compila 418 mil vezes. Não há cache de código entre execuções, nem entre sessões.',
        },
        {
          type: 'list',
          items: [
            'Consultas paralelas multiplicam o custo: cada worker paralelo compila a sua própria cópia do código. Um Gather com 4 workers e JIT completo faz cinco compilações por execução, contando o líder.',
            'A compilação consome CPU da mesma máquina que atende as consultas. Em pico, ela disputa núcleo com as outras sessões e deixa lentas até as consultas que não usam JIT.',
            'O tempo do JIT não aparece em nenhum nó do plano. Ferramentas que mostram só a árvore de nós, ou que leem só o Execution Time do nó mais lento, escondem o problema.',
            'auto_explain com log_analyze ligado registra a seção JIT, e é o jeito mais barato de capturar casos em produção sem rodar EXPLAIN à mão.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Para achar os casos sem adivinhar, o pg_stat_statements guarda, a partir do Postgres 15, o número de funções compiladas e o tempo de cada fase por consulta normalizada. A conta útil é comparar o tempo de JIT por chamada com o tempo médio da chamada.',
        },
        { type: 'code', value: statsCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'As duas primeiras linhas são o padrão do problema: o JIT por chamada fica perto do tempo médio total, ou seja, quase tudo é compilação. A terceira é o caso legítimo: 31 chamadas que levam 44 segundos cada e gastam 0,6 segundo compilando. É essa diferença que decide onde desligar.',
        },
      ],
    },
    {
      title: 'Medir antes de desligar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de mexer em configuração, vale ter o número da sua base e não o de um artigo. O script abaixo roda a mesma consulta com e sem JIT na mesma conexão, alternando as duas versões para que o cache quente não favoreça uma delas, e usa SET LOCAL dentro de uma transação para não deixar a configuração vazar para a próxima requisição. Rode contra uma réplica ou um ambiente com volume real: em homologação com pouca linha o custo não passa do limiar e o teste não mostra nada.',
        },
        { type: 'code', value: measureCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Rode com o identificador de um cliente pequeno, de um médio e do maior. Se a diferença só aparece nos grandes e o custo estimado deles cai entre 100 mil e alguns milhões, você está no mesmo cenário do incidente. Se a mediana com JIT for menor, como no relatório mensal, deixe aquela consulta em paz. Note que EXPLAIN ANALYZE adiciona instrumentação e por isso infla um pouco os dois lados; para a decisão importa a diferença entre eles, não o valor absoluto.',
        },
      ],
    },
    {
      title: 'Onde desligar, o que ajustar e o que monitorar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Há três níveis de intervenção, do mais amplo ao mais cirúrgico. A escolha depende de quantas cargas diferentes dividem o mesmo servidor e de quem controla as conexões.',
        },
        { type: 'code', value: fixCode(comments.pt) },
        {
          type: 'ordered',
          items: [
            'Separe as cargas por papel. A API transacional conecta com um papel que tem jit = off; relatórios, exportações e jobs analíticos conectam com outro papel, que mantém o padrão. ALTER ROLE só vale para conexões novas, então recicle o pool depois de aplicar.',
            'Se um papel só não for possível, suba os limiares em vez de desligar. Com jit_above_cost em 5 milhões e inlining e otimização em 20 milhões, consultas de centenas de milissegundos deixam de compilar e as de dezenas de segundos continuam compilando.',
            'Use SET LOCAL jit = off só para consultas pontuais que você não consegue mover de papel. Nunca use SET sem LOCAL atrás de um PgBouncer em modo transaction: a configuração fica na conexão do servidor e passa para o próximo cliente que a receber.',
            'Corrija a estimativa quando ela é a causa. ANALYZE depois de cargas grandes, estatísticas estendidas para colunas correlacionadas e, quando possível, um filtro pela chave de partição para permitir a poda. No incidente, adicionar criada_em >= now() - interval \'90 days\' à junção reduziu o Append de 24 para 4 partições e o custo para 84 mil, abaixo do limiar.',
            'Repita a medição depois de cada mudança e compare o p95 e a CPU do servidor, não só o tempo de uma consulta isolada.',
          ],
        },
        {
          type: 'list',
          items: [
            'Monitore a soma das fases de JIT no pg_stat_statements por papel ou por consulta, com alerta quando o JIT por chamada passar de metade do tempo médio da chamada.',
            'Inclua a verificação de jit no checklist de upgrade de versão, especialmente quando a origem é o Postgres 11 ou anterior.',
            'Teste com volume de produção. Um teste de carga com a base de homologação nunca passa do limiar e aprova uma configuração que vai falhar com os maiores clientes.',
            'Ao criar uma tabela particionada nova, considere o número de partições que uma consulta comum vai tocar. Poda de partição evita varreduras e também evita funções compiladas.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Desligar o JIT no servidor inteiro é uma má ideia?',
      answer:
        'Depende da carga. Em um banco que só atende uma API transacional, com consultas de poucos milissegundos, desligar no servidor é uma decisão razoável e muita gente faz isso. Quando o mesmo servidor também roda relatórios, agregações sobre dezenas de milhões de linhas ou exportações, o JIT pode economizar segundos nessas consultas. Nesse caso, desligar por papel ou subir os limiares preserva o ganho onde ele existe e elimina o custo onde ele só atrapalha.',
    },
    {
      question: 'Por que o JIT entra em uma consulta que lê poucas linhas?',
      answer:
        'Porque a decisão usa o custo estimado pelo planejador, não o tempo nem o número de linhas lidas de verdade. Junções com tabela particionada sem poda, estimativas de linhas infladas por estatística desatualizada e laços aninhados com muitas iterações previstas produzem custos altos para consultas que terminam em milissegundos. O limiar padrão de 100 mil é baixo para esses casos, e os de inlining e otimização, de 500 mil, também.',
    },
    {
      question: 'Usar prepared statement ou plano genérico reduz o custo do JIT?',
      answer:
        'Não. O plano pode ser reaproveitado, mas o código gerado pelo JIT é descartado ao fim de cada execução e criado de novo na seguinte. Um prepared statement executado milhares de vezes compila milhares de vezes. Se a consulta está acima do limiar, o custo de compilação se repete em toda chamada, e com consultas paralelas ele se repete também em cada worker.',
    },
  ],
  conclusion: {
    title: 'Compilar só vale quando a execução é longa',
    description:
      'O JIT do Postgres é uma troca: paga um custo fixo de compilação para economizar tempo por linha avaliada. A troca compensa em consultas que avaliam expressões dezenas de milhões de vezes e é prejuízo nas que terminam em milissegundos. O problema é que a decisão é tomada pelo custo estimado, que pode ser alto em consultas curtas, principalmente com tabelas particionadas e estimativas ruins, e o código não é reaproveitado entre execuções. Leia a seção JIT do EXPLAIN, encontre no pg_stat_statements as consultas em que a compilação pesa mais que a execução, meça com e sem JIT na sua própria base e desligue por papel ou ajuste os limiares, deixando o recurso ligado onde ele realmente ajuda.',
    cta: 'Quer revisar onde o seu banco está gastando CPU com compilação e separar as cargas transacionais das analíticas antes do próximo upgrade?',
  },
  related: [
    {
      label: 'Prepared statement que fica lento na sexta execução: plano genérico, plan_cache_mode e parâmetros desiguais',
      to: '/blog/prepared-statement-que-fica-lento-na-sexta-execucao-plano-generico-plan-cache-mode-e-parametros-desiguais',
    },
    {
      label: 'Estatísticas desatualizadas depois da carga em massa: ANALYZE, default_statistics_target e a estimativa que erra por mil vezes',
      to: '/blog/estatisticas-desatualizadas-depois-da-carga-em-massa-analyze-default-statistics-target-e-a-estimativa-que-erra-por-mil-vezes',
    },
    {
      label: 'Observabilidade e Confiabilidade',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const en = {
  intro:
    'Two weeks after migrating the database of a WhatsApp customer service platform from Postgres 11 to 16, the conversation list of the largest customers went from 18 ms to 250 ms at p95. Nothing in the code had changed, the execution plan was the same as before, the indexes were there and the new server was bigger than the old one. Small customers were still fast. The difference was in four lines at the end of EXPLAIN ANALYZE: the query spent 14 ms executing and 242 ms compiling itself. JIT, which was off by default in Postgres 11 and has been on by default since 12, decided to compile the query because the estimated cost was high, and the cost was high because the planner was adding up 24 partitions that almost never had a single row. This article explains how Postgres decides to compile, why estimated cost is not time, why the generated code is not reused even by a prepared statement, how to measure the effect with numbers from your own database and where to turn it off without losing the gain on the analytical queries that actually benefit.',
  sections: [
    {
      title: 'The slowdown that arrived with the upgrade',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The database had a conversas table with 9 million rows and a mensagens table partitioned by month, with 24 partitions and 1.6 billion rows in total. The dashboard list fetches the open conversations of a company and counts the unread messages in each one. For company 812, the largest in the database, that means 31 thousand open conversations. The on-call engineer opened the EXPLAIN of the slowest query in pg_stat_statements expecting to find an ignored index.',
        },
        { type: 'code', value: explainCode(comments.en) },
        {
          type: 'list',
          items: [
            'Day 1, Saturday night: upgrade with pg_upgrade and a full ANALYZE. Smoke tests pass, because they use the staging database, where no company has more than 2 thousand conversations.',
            'Day 3: the list p95 for large customers rises from 18 ms to 250 ms. Server CPU goes from 35% to 62% at peak, with the same number of requests.',
            'Day 9: the team creates a new composite index on mensagens, assuming a plan problem. Execution time drops from 16 ms to 14 ms. The p95 stays at 250 ms.',
            'Day 14: someone reads the JIT section of the EXPLAIN for the first time. With SET jit = off in the same session, the query runs in 15 ms.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'The confusing detail is that the plan was right. The planner picked the good path, execution was fast and the new index helped a little. What changed was a step that does not show up in any plan node: compiling 214 functions with LLVM, with full inlining and optimization, redone on every one of the 418 thousand calls of the day. A good part of that 62% CPU was the compiler.',
        },
      ],
    },
    {
      title: 'What JIT compiles and how it decides to step in',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Postgres JIT does not compile the whole query. It generates native code for two things the executor does millions of times in a large query: evaluating expressions (the WHERE filter, projected columns, aggregate arguments, join conditions) and tuple deforming, which is extracting column values from the on-disk format. On a scan of 200 million rows, replacing the expression interpreter with native code saves seconds. On a query that evaluates the expression a few tens of thousands of times, it saves almost nothing, and compilation costs the same.',
        },
        { type: 'diagram', value: flowEn },
        {
          type: 'paragraph',
          value:
            'The decision is made once, after the plan is chosen, by comparing the estimated total cost of the top node with three thresholds. There is no real time measurement in that calculation: the planner does not know how long the query will take, only how many cost units it is worth in its model.',
        },
        {
          type: 'table',
          columns: ['Parameter', 'Default', 'What it controls', 'Reading for OLTP'],
          rows: [
            [
              'jit',
              'on (since Postgres 12)',
              'Turns everything on or off. Can be set per session, role or database',
              'The simplest place to turn off only the transactional API',
            ],
            [
              'jit_above_cost',
              '100,000',
              'Cost above which JIT generates code. -1 disables it',
              'Too low for queries that join a partitioned table',
            ],
            [
              'jit_inline_above_cost',
              '500,000',
              'Cost above which small functions are inlined into the generated code',
              'Inlining is one of the most expensive phases; usually worth it only for reports',
            ],
            [
              'jit_optimize_above_cost',
              '500,000',
              'Cost above which LLVM applies heavy optimizations',
              'Usually the most expensive phase; 128 ms out of 242 in the incident',
            ],
            [
              'jit_provider',
              'llvmjit',
              'Library loaded; requires a package built with LLVM',
              'pg_jit_available() shows whether the server actually has JIT',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'One point that catches people during version upgrades: Postgres 11 already had JIT, but with jit = off by default. A direct upgrade from 11 to any newer version turns the feature on without anyone changing a line of configuration, and the official PGDG packages and the most common managed services are built with LLVM.',
        },
      ],
    },
    {
      title: 'Estimated cost is not time: why the short query crosses the threshold',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The 1.38 million cost was not wrong according to the planner model. The join with mensagens could not use partition pruning, because the partition key is criada_em and the filter is on conversa_id. For each of the 31 thousand conversations, the planner predicted an Append with 24 index scans, one per partition, and added the cost of opening each index. In practice, the unread messages of open conversations are almost all in the current month, and 23 of the 24 scans return zero rows in microseconds. The cost model does not know that; it charges each partition as if it were really visited.',
        },
        {
          type: 'paragraph',
          value:
            'The same structure explains the number of functions. JIT generates code per plan node: each partition scan has its own filter and its own deforming. With 24 partitions, the mensagens side alone produces about 200 functions. A table partitioned by day, with 365 partitions, can exceed a thousand functions in a query that reads few rows. Inlining and optimization time grows with the number of functions, not with the number of rows.',
        },
        {
          type: 'table',
          columns: ['Scenario', 'Estimated cost', 'Functions', 'Execution', 'JIT', 'Total'],
          rows: [
            ['Small company (400 conversations)', '18,200', '0', '1.9 ms', 'does not kick in', '1.9 ms'],
            ['Mid-size company (6 thousand conversations)', '264,000', '214', '4.1 ms', '19 ms (generation and emission only)', '23 ms'],
            ['Company 812 (31 thousand conversations)', '1,384,000', '214', '14 ms', '242 ms', '256 ms'],
            ['Company 812 with jit = off', '1,384,000', '0', '15 ms', 'does not kick in', '15 ms'],
            ['Monthly report (40 million rows)', '9,800,000', '402', '43.5 s', '612 ms', '44.1 s with JIT, 48.8 s without'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The table shows both sides. On transactional queries, JIT is pure cost, and the cost spikes exactly for the customers who pay the most, because they are the ones who push the estimate up. On the monthly report, which evaluates expressions tens of millions of times, the same 612 ms of compilation save more than 4 seconds. Turning JIT off for the whole server would fix the list and make the report worse. Bad estimates make all of this worse: a stale statistic that multiplies the expected rows by a thousand also multiplies the cost and can push a 2 ms query past all three thresholds.',
        },
      ],
    },
    {
      title: 'Compilation on every execution: the prepared statement does not save you',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The common intuition is that a prepared query compiles once and reuses the result. In Postgres that holds for the plan, not for JIT code. The generated code belongs to the execution: it is created when the executor initializes the nodes, emitted on the first evaluation and thrown away when the query ends. A prepared statement with a cached generic plan, executed 418 thousand times a day, compiles 418 thousand times. There is no code cache between executions, nor between sessions.',
        },
        {
          type: 'list',
          items: [
            'Parallel queries multiply the cost: each parallel worker compiles its own copy of the code. A Gather with 4 workers and full JIT does five compilations per execution, counting the leader.',
            'Compilation uses CPU on the same machine that serves queries. At peak it competes for cores with other sessions and slows down even the queries that do not use JIT.',
            'JIT time does not show up in any plan node. Tools that show only the node tree, or read only the Execution Time of the slowest node, hide the problem.',
            'auto_explain with log_analyze enabled records the JIT section, and it is the cheapest way to capture cases in production without running EXPLAIN by hand.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'To find the cases without guessing, pg_stat_statements stores, since Postgres 15, the number of compiled functions and the time of each phase per normalized query. The useful calculation is comparing JIT time per call with the mean call time.',
        },
        { type: 'code', value: statsCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The first two rows are the problem pattern: JIT per call is close to the total mean time, which means almost everything is compilation. The third is the legitimate case: 31 calls that take 44 seconds each and spend 0.6 seconds compiling. That difference is what decides where to turn it off.',
        },
      ],
    },
    {
      title: 'Measure before turning it off',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Before touching configuration, it is worth having the number from your own database rather than from an article. The script below runs the same query with and without JIT on the same connection, alternating both versions so a warm cache does not favor either one, and uses SET LOCAL inside a transaction so the setting does not leak to the next request. Run it against a replica or an environment with real volume: in staging with few rows the cost does not cross the threshold and the test shows nothing.',
        },
        { type: 'code', value: measureCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'Run it with the id of a small customer, a mid-size one and the largest. If the difference only appears for the large ones and their estimated cost falls between 100 thousand and a few million, you are in the same scenario as the incident. If the median with JIT is lower, as in the monthly report, leave that query alone. Note that EXPLAIN ANALYZE adds instrumentation and therefore inflates both sides a little; for the decision what matters is the difference between them, not the absolute value.',
        },
      ],
    },
    {
      title: 'Where to turn it off, what to tune and what to monitor',
      blocks: [
        {
          type: 'paragraph',
          value:
            'There are three levels of intervention, from the broadest to the most surgical. The choice depends on how many different workloads share the same server and on who controls the connections.',
        },
        { type: 'code', value: fixCode(comments.en) },
        {
          type: 'ordered',
          items: [
            'Separate workloads by role. The transactional API connects with a role that has jit = off; reports, exports and analytical jobs connect with another role that keeps the default. ALTER ROLE only applies to new connections, so recycle the pool after applying it.',
            'If a single role is all you have, raise the thresholds instead of turning JIT off. With jit_above_cost at 5 million and inlining and optimization at 20 million, queries of hundreds of milliseconds stop compiling and those of tens of seconds keep compiling.',
            'Use SET LOCAL jit = off only for specific queries you cannot move to another role. Never use SET without LOCAL behind PgBouncer in transaction mode: the setting stays on the server connection and passes to the next client that gets it.',
            'Fix the estimate when it is the cause. ANALYZE after large loads, extended statistics for correlated columns and, when possible, a filter on the partition key to allow pruning. In the incident, adding criada_em >= now() - interval \'90 days\' to the join reduced the Append from 24 to 4 partitions and the cost to 84 thousand, below the threshold.',
            'Repeat the measurement after each change and compare p95 and server CPU, not just the time of an isolated query.',
          ],
        },
        {
          type: 'list',
          items: [
            'Monitor the sum of the JIT phases in pg_stat_statements per role or per query, with an alert when JIT per call exceeds half of the mean call time.',
            'Add the jit check to the version upgrade checklist, especially when the source is Postgres 11 or earlier.',
            'Test with production volume. A load test against the staging database never crosses the threshold and approves a configuration that will fail with the largest customers.',
            'When creating a new partitioned table, consider how many partitions a common query will touch. Partition pruning avoids scans and also avoids compiled functions.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is turning JIT off for the whole server a bad idea?',
      answer:
        'It depends on the workload. On a database that only serves a transactional API, with queries of a few milliseconds, turning it off server-wide is a reasonable decision and many teams do it. When the same server also runs reports, aggregations over tens of millions of rows or exports, JIT can save seconds on those queries. In that case, turning it off per role or raising the thresholds keeps the gain where it exists and removes the cost where it only gets in the way.',
    },
    {
      question: 'Why does JIT kick in on a query that reads few rows?',
      answer:
        'Because the decision uses the cost estimated by the planner, not the time or the number of rows actually read. Joins with a partitioned table without pruning, row estimates inflated by stale statistics and nested loops with many predicted iterations produce high costs for queries that finish in milliseconds. The default threshold of 100 thousand is low for those cases, and the 500 thousand thresholds for inlining and optimization are too.',
    },
    {
      question: 'Does a prepared statement or a generic plan reduce the JIT cost?',
      answer:
        'No. The plan can be reused, but the code generated by JIT is thrown away at the end of each execution and created again on the next one. A prepared statement executed thousands of times compiles thousands of times. If the query is above the threshold, the compilation cost repeats on every call, and with parallel queries it also repeats in each worker.',
    },
  ],
  conclusion: {
    title: 'Compiling only pays off when execution is long',
    description:
      'Postgres JIT is a trade-off: it pays a fixed compilation cost to save time per evaluated row. The trade pays off on queries that evaluate expressions tens of millions of times and is a loss on those that finish in milliseconds. The problem is that the decision is made by estimated cost, which can be high for short queries, especially with partitioned tables and bad estimates, and the code is not reused between executions. Read the JIT section of EXPLAIN, find in pg_stat_statements the queries where compilation weighs more than execution, measure with and without JIT on your own database and turn it off per role or tune the thresholds, keeping the feature on where it actually helps.',
    cta: 'Want to review where your database is spending CPU on compilation and separate transactional from analytical workloads before the next upgrade?',
  },
  related: [
    {
      label: 'The prepared statement that gets slow on the sixth execution: generic plan, plan_cache_mode and skewed parameters',
      to: '/blog/prepared-statement-que-fica-lento-na-sexta-execucao-plano-generico-plan-cache-mode-e-parametros-desiguais',
    },
    {
      label: 'Stale statistics after a bulk load: ANALYZE, default_statistics_target and the estimate that is off by a thousand times',
      to: '/blog/estatisticas-desatualizadas-depois-da-carga-em-massa-analyze-default-statistics-target-e-a-estimativa-que-erra-por-mil-vezes',
    },
    {
      label: 'Observability and Reliability',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const es = {
  intro:
    'Dos semanas después de migrar la base de datos de una plataforma de atención por WhatsApp de Postgres 11 a 16, el listado de conversaciones de los clientes más grandes pasó de 18 ms a 250 ms en el p95. Nada en el código había cambiado, el plan de ejecución era el mismo de antes, los índices estaban ahí y el servidor nuevo era más grande que el anterior. Los clientes pequeños seguían rápidos. La diferencia estaba en cuatro líneas al final del EXPLAIN ANALYZE: la consulta pasaba 14 ms ejecutándose y 242 ms compilándose a sí misma. El JIT, que venía desactivado por defecto en Postgres 11 y viene activado desde la 12, decidía compilar la consulta porque el costo estimado era alto, y el costo era alto porque el planificador sumaba 24 particiones que casi nunca tenían ninguna fila. Este artículo explica cómo decide Postgres compilar, por qué el costo estimado no es tiempo, por qué el código generado no se reutiliza ni siquiera con un prepared statement, cómo medir el efecto con números de su propia base y dónde desactivarlo sin perder la ganancia en las consultas analíticas que realmente se benefician.',
  sections: [
    {
      title: 'La lentitud que llegó junto con el upgrade',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La base tenía una tabla conversas con 9 millones de filas y una tabla mensagens particionada por mes, con 24 particiones y 1.600 millones de filas en total. El listado del panel busca las conversaciones abiertas de una empresa y cuenta los mensajes no leídos de cada una. Para la empresa 812, la más grande de la base, eso significa 31 mil conversaciones abiertas. La guardia abrió el EXPLAIN de la consulta más lenta de pg_stat_statements esperando encontrar un índice ignorado.',
        },
        { type: 'code', value: explainCode(comments.es) },
        {
          type: 'list',
          items: [
            'Día 1, sábado por la noche: upgrade con pg_upgrade y ANALYZE completo. Las pruebas de humo pasan, porque usan la base de staging, donde ninguna empresa tiene más de 2 mil conversaciones.',
            'Día 3: el p95 del listado en los clientes grandes sube de 18 ms a 250 ms. El uso de CPU del servidor pasa de 35% a 62% en la hora pico, con el mismo número de peticiones.',
            'Día 9: el equipo crea un índice compuesto nuevo en mensagens, pensando que es un problema de plan. El tiempo de ejecución baja de 16 ms a 14 ms. El p95 sigue en 250 ms.',
            'Día 14: alguien lee por primera vez la sección JIT del EXPLAIN. Con SET jit = off en la misma sesión, la consulta corre en 15 ms.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'El detalle que desorienta es que el plan era correcto. El planificador eligió el buen camino, la ejecución fue rápida y el índice nuevo ayudó un poco. Lo que cambió fue una etapa que no aparece en ningún nodo del plan: la compilación de 214 funciones con LLVM, con inlining y optimización completos, repetida en cada una de las 418 mil llamadas del día. Buena parte de ese 62% de CPU era el compilador.',
        },
      ],
    },
    {
      title: 'Qué compila el JIT y cómo decide entrar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El JIT de Postgres no compila la consulta entera. Genera código nativo para dos cosas que el ejecutor hace millones de veces en una consulta grande: evaluar expresiones (el filtro del WHERE, las columnas proyectadas, los argumentos de agregados, las condiciones de join) y hacer el deforming de las tuplas, que es extraer los valores de las columnas del formato en disco. En un escaneo de 200 millones de filas, cambiar el intérprete de expresiones por código nativo ahorra segundos. En una consulta que evalúa la expresión unas decenas de miles de veces, no ahorra casi nada, y la compilación cuesta lo mismo.',
        },
        { type: 'diagram', value: flowEs },
        {
          type: 'paragraph',
          value:
            'La decisión se toma una sola vez, después de elegir el plan, comparando el costo total estimado del nodo superior con tres umbrales. No hay ninguna medida de tiempo real en esa cuenta: el planificador no sabe cuánto va a tardar la consulta, solo cuántas unidades de costo vale en su modelo.',
        },
        {
          type: 'table',
          columns: ['Parámetro', 'Valor por defecto', 'Qué controla', 'Lectura para OLTP'],
          rows: [
            [
              'jit',
              'on (desde Postgres 12)',
              'Activa o desactiva todo. Se puede definir por sesión, rol o base',
              'El lugar más simple para desactivar solo la API transaccional',
            ],
            [
              'jit_above_cost',
              '100.000',
              'Costo a partir del cual el JIT genera código. -1 lo desactiva',
              'Demasiado bajo para consultas con join a una tabla particionada',
            ],
            [
              'jit_inline_above_cost',
              '500.000',
              'Costo a partir del cual las funciones pequeñas se incorporan al código generado',
              'El inlining es una de las fases más caras; suele valer solo en reportes',
            ],
            [
              'jit_optimize_above_cost',
              '500.000',
              'Costo a partir del cual LLVM aplica optimizaciones pesadas',
              'Normalmente la fase más cara; en el incidente fueron 128 ms de 242',
            ],
            [
              'jit_provider',
              'llvmjit',
              'Biblioteca cargada; exige un paquete compilado con LLVM',
              'pg_jit_available() muestra si el servidor tiene JIT de verdad',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Un punto que sorprende a quien cambia de versión: Postgres 11 ya tenía JIT, pero con jit = off por defecto. Un upgrade directo de la 11 a cualquier versión más nueva activa el recurso sin que nadie haya cambiado una línea de configuración, y los paquetes oficiales de PGDG y los servicios gestionados más comunes vienen compilados con LLVM.',
        },
      ],
    },
    {
      title: 'El costo estimado no es tiempo: por qué la consulta corta supera el umbral',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El costo de 1,38 millones no estaba mal según el modelo del planificador. El join con mensagens no podía usar poda de particiones, porque la clave de particionamiento es criada_em y el filtro es por conversa_id. Para cada una de las 31 mil conversaciones, el planificador previó un Append con 24 escaneos de índice, uno por partición, y sumó el costo de abrir cada índice. En la práctica, los mensajes no leídos de conversaciones abiertas están casi todos en el mes actual, y 23 de los 24 escaneos devuelven cero filas en microsegundos. El modelo de costos no lo sabe; cobra cada partición como si se visitara de verdad.',
        },
        {
          type: 'paragraph',
          value:
            'La misma estructura explica el número de funciones. El JIT genera código por nodo del plan: cada escaneo de partición tiene su propio filtro y su propio deforming. Con 24 particiones, solo el lado de mensagens produce cerca de 200 funciones. Una tabla particionada por día, con 365 particiones, puede superar mil funciones en una consulta que lee pocas filas. El tiempo de inlining y de optimización crece con el número de funciones, no con el número de filas.',
        },
        {
          type: 'table',
          columns: ['Escenario', 'Costo estimado', 'Funciones', 'Ejecución', 'JIT', 'Total'],
          rows: [
            ['Empresa pequeña (400 conversaciones)', '18.200', '0', '1,9 ms', 'no entra', '1,9 ms'],
            ['Empresa mediana (6 mil conversaciones)', '264.000', '214', '4,1 ms', '19 ms (solo generación y emisión)', '23 ms'],
            ['Empresa 812 (31 mil conversaciones)', '1.384.000', '214', '14 ms', '242 ms', '256 ms'],
            ['Empresa 812 con jit = off', '1.384.000', '0', '15 ms', 'no entra', '15 ms'],
            ['Reporte mensual (40 millones de filas)', '9.800.000', '402', '43,5 s', '612 ms', '44,1 s con JIT, 48,8 s sin'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La tabla muestra los dos lados. En las consultas transaccionales, el JIT es puro costo, y el costo se dispara justamente en los clientes que más pagan, porque son ellos los que empujan la estimación hacia arriba. En el reporte mensual, que evalúa expresiones decenas de millones de veces, los mismos 612 ms de compilación ahorran más de 4 segundos. Desactivar el JIT en todo el servidor resolvería el listado y empeoraría el reporte. Las malas estimaciones agravan todo esto: una estadística desactualizada que multiplica por mil las filas esperadas también multiplica el costo y puede llevar una consulta de 2 ms más allá de los tres umbrales.',
        },
      ],
    },
    {
      title: 'Compilación por ejecución: el prepared statement no lo salva',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La intuición común es que una consulta preparada compila una vez y reutiliza el resultado. En Postgres eso vale para el plan, no para el código del JIT. El código generado pertenece a la ejecución: se crea cuando el ejecutor inicializa los nodos, se emite en la primera evaluación y se descarta cuando termina la consulta. Un prepared statement con plan genérico en caché, ejecutado 418 mil veces al día, compila 418 mil veces. No hay caché de código entre ejecuciones ni entre sesiones.',
        },
        {
          type: 'list',
          items: [
            'Las consultas paralelas multiplican el costo: cada worker paralelo compila su propia copia del código. Un Gather con 4 workers y JIT completo hace cinco compilaciones por ejecución, contando el líder.',
            'La compilación consume CPU de la misma máquina que atiende las consultas. En hora pico compite por núcleos con las otras sesiones y vuelve lentas incluso las consultas que no usan JIT.',
            'El tiempo del JIT no aparece en ningún nodo del plan. Las herramientas que muestran solo el árbol de nodos, o que leen solo el Execution Time del nodo más lento, esconden el problema.',
            'auto_explain con log_analyze activado registra la sección JIT, y es la forma más barata de capturar casos en producción sin correr EXPLAIN a mano.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Para encontrar los casos sin adivinar, pg_stat_statements guarda, desde Postgres 15, el número de funciones compiladas y el tiempo de cada fase por consulta normalizada. La cuenta útil es comparar el tiempo de JIT por llamada con el tiempo medio de la llamada.',
        },
        { type: 'code', value: statsCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Las dos primeras filas son el patrón del problema: el JIT por llamada queda cerca del tiempo medio total, es decir, casi todo es compilación. La tercera es el caso legítimo: 31 llamadas que tardan 44 segundos cada una y gastan 0,6 segundos compilando. Esa diferencia es la que decide dónde desactivarlo.',
        },
      ],
    },
    {
      title: 'Medir antes de desactivar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de tocar la configuración, conviene tener el número de su propia base y no el de un artículo. El script de abajo corre la misma consulta con y sin JIT en la misma conexión, alternando las dos versiones para que la caché caliente no favorezca a ninguna, y usa SET LOCAL dentro de una transacción para que la configuración no se filtre a la siguiente petición. Córralo contra una réplica o un entorno con volumen real: en staging con pocas filas el costo no supera el umbral y la prueba no muestra nada.',
        },
        { type: 'code', value: measureCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Córralo con el identificador de un cliente pequeño, uno mediano y el más grande. Si la diferencia solo aparece en los grandes y su costo estimado cae entre 100 mil y unos pocos millones, usted está en el mismo escenario del incidente. Si la mediana con JIT es menor, como en el reporte mensual, deje esa consulta en paz. Tenga en cuenta que EXPLAIN ANALYZE agrega instrumentación y por eso infla un poco los dos lados; para la decisión importa la diferencia entre ellos, no el valor absoluto.',
        },
      ],
    },
    {
      title: 'Dónde desactivarlo, qué ajustar y qué monitorear',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Hay tres niveles de intervención, del más amplio al más quirúrgico. La elección depende de cuántas cargas distintas comparten el mismo servidor y de quién controla las conexiones.',
        },
        { type: 'code', value: fixCode(comments.es) },
        {
          type: 'ordered',
          items: [
            'Separe las cargas por rol. La API transaccional se conecta con un rol que tiene jit = off; reportes, exportaciones y jobs analíticos se conectan con otro rol, que mantiene el valor por defecto. ALTER ROLE solo vale para conexiones nuevas, así que recicle el pool después de aplicarlo.',
            'Si solo puede tener un rol, suba los umbrales en lugar de desactivar. Con jit_above_cost en 5 millones e inlining y optimización en 20 millones, las consultas de cientos de milisegundos dejan de compilar y las de decenas de segundos siguen compilando.',
            'Use SET LOCAL jit = off solo para consultas puntuales que no puede mover de rol. Nunca use SET sin LOCAL detrás de un PgBouncer en modo transaction: la configuración queda en la conexión del servidor y pasa al próximo cliente que la reciba.',
            'Corrija la estimación cuando es la causa. ANALYZE después de cargas grandes, estadísticas extendidas para columnas correlacionadas y, cuando sea posible, un filtro por la clave de partición para permitir la poda. En el incidente, agregar criada_em >= now() - interval \'90 days\' al join redujo el Append de 24 a 4 particiones y el costo a 84 mil, por debajo del umbral.',
            'Repita la medición después de cada cambio y compare el p95 y la CPU del servidor, no solo el tiempo de una consulta aislada.',
          ],
        },
        {
          type: 'list',
          items: [
            'Monitoree la suma de las fases de JIT en pg_stat_statements por rol o por consulta, con alerta cuando el JIT por llamada supere la mitad del tiempo medio de la llamada.',
            'Incluya la verificación de jit en el checklist de upgrade de versión, sobre todo cuando el origen es Postgres 11 o anterior.',
            'Pruebe con volumen de producción. Una prueba de carga con la base de staging nunca supera el umbral y aprueba una configuración que va a fallar con los clientes más grandes.',
            'Al crear una tabla particionada nueva, considere cuántas particiones va a tocar una consulta común. La poda de particiones evita escaneos y también evita funciones compiladas.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Desactivar el JIT en todo el servidor es una mala idea?',
      answer:
        'Depende de la carga. En una base que solo atiende una API transaccional, con consultas de pocos milisegundos, desactivarlo en el servidor es una decisión razonable y muchos equipos lo hacen. Cuando el mismo servidor también corre reportes, agregaciones sobre decenas de millones de filas o exportaciones, el JIT puede ahorrar segundos en esas consultas. En ese caso, desactivarlo por rol o subir los umbrales conserva la ganancia donde existe y elimina el costo donde solo estorba.',
    },
    {
      question: '¿Por qué el JIT entra en una consulta que lee pocas filas?',
      answer:
        'Porque la decisión usa el costo estimado por el planificador, no el tiempo ni el número de filas leídas de verdad. Los joins con una tabla particionada sin poda, las estimaciones de filas infladas por estadísticas desactualizadas y los nested loops con muchas iteraciones previstas producen costos altos para consultas que terminan en milisegundos. El umbral por defecto de 100 mil es bajo para esos casos, y los de inlining y optimización, de 500 mil, también.',
    },
    {
      question: '¿Usar prepared statement o plan genérico reduce el costo del JIT?',
      answer:
        'No. El plan se puede reutilizar, pero el código generado por el JIT se descarta al final de cada ejecución y se crea de nuevo en la siguiente. Un prepared statement ejecutado miles de veces compila miles de veces. Si la consulta está por encima del umbral, el costo de compilación se repite en cada llamada, y con consultas paralelas se repite también en cada worker.',
    },
  ],
  conclusion: {
    title: 'Compilar solo vale la pena cuando la ejecución es larga',
    description:
      'El JIT de Postgres es un intercambio: paga un costo fijo de compilación para ahorrar tiempo por fila evaluada. El intercambio compensa en consultas que evalúan expresiones decenas de millones de veces y es pérdida en las que terminan en milisegundos. El problema es que la decisión se toma por el costo estimado, que puede ser alto en consultas cortas, sobre todo con tablas particionadas y malas estimaciones, y el código no se reutiliza entre ejecuciones. Lea la sección JIT del EXPLAIN, encuentre en pg_stat_statements las consultas en las que la compilación pesa más que la ejecución, mida con y sin JIT en su propia base y desactívelo por rol o ajuste los umbrales, dejando el recurso activado donde realmente ayuda.',
    cta: '¿Quiere revisar dónde su base está gastando CPU en compilación y separar las cargas transaccionales de las analíticas antes del próximo upgrade?',
  },
  related: [
    {
      label: 'El prepared statement que se vuelve lento en la sexta ejecución: plan genérico, plan_cache_mode y parámetros desiguales',
      to: '/blog/prepared-statement-que-fica-lento-na-sexta-execucao-plano-generico-plan-cache-mode-e-parametros-desiguais',
    },
    {
      label: 'Estadísticas desactualizadas después de una carga masiva: ANALYZE, default_statistics_target y la estimación que falla por mil veces',
      to: '/blog/estatisticas-desatualizadas-depois-da-carga-em-massa-analyze-default-statistics-target-e-a-estimativa-que-erra-por-mil-vezes',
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
