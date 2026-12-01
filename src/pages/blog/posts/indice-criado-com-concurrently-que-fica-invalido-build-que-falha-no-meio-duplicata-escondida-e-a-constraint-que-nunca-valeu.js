// Conteudo do artigo: indice criado com CONCURRENTLY que fica invalido. O que cada fase do build deixa
// para tras quando falha, por que IF NOT EXISTS esconde o problema, a diferenca entre invalido vazio e
// invalido mantido, como achar, corrigir e criar o indice com um executor que confere o resultado.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    m1: 'Primeira tentativa do Job de migração',
    m2: 'Segunda tentativa, disparada pelo backoffLimit do Job',
    m3: 'código de saída 0, migração registrada como aplicada',
    b1: 'O que sobrou no catálogo depois da falha.',
    b2: 'A duplicata entra sem erro. O upsert com alvo não.',
    d1: 'Pod 1: ganhou a trava e cria o índice na mesma sessão.',
    d2: 'Pod 2: fica parado dentro do SELECT, com um snapshot aberto.',
    d3: 'Pod 1, um segundo depois (deadlock_timeout):',
    l1: 'Todo índice inválido do banco, com o que ele significa.',
    s1: 'em construção: ',
    s2: 'índice pai sem todas as partições válidas',
    s3: 'remoção interrompida',
    s4: 'inválido, mantido e cobrando unicidade',
    s5: 'inválido e sem cobrar unicidade',
    s6: 'inválido, mantido a cada escrita',
    f1: 'Grupos duplicados, com a linha que fica em primeiro.',
    f2: 'Copia as excedentes para uma tabela de auditoria e remove no mesmo comando.',
    f3: 'Reconstrói no lugar. Se falhar, sobra um _ccnew para remover.',
    f4: 'Opcional: promove o índice válido a constraint, com lock breve.',
    x1: 'outra sessão segura a trava há 30 minutos',
    x2: 'build em andamento em outra sessão',
    x3: 'já existe com outra definição: ',
    x4: 'limpeza falhou: ',
    x5: 'nova tentativa depois de ',
    x6: 'Trava por tentativa: a sessão que espera não segura snapshot.',
    x7: 'Só o estado lido do catálogo decide o sucesso, nunca a ausência de erro.',
    g1: 'Último passo do deploy. Falha se sobrou índice inválido.',
    g2: 'índices inválidos: ',
  },
  en: {
    m1: 'First attempt of the migration Job',
    m2: 'Second attempt, triggered by the Job backoffLimit',
    m3: 'exit code 0, migration recorded as applied',
    b1: 'What was left in the catalog after the failure.',
    b2: 'The duplicate goes in with no error. The upsert with a target does not.',
    d1: 'Pod 1: won the lock and creates the index in the same session.',
    d2: 'Pod 2: stuck inside the SELECT, with an open snapshot.',
    d3: 'Pod 1, one second later (deadlock_timeout):',
    l1: 'Every invalid index in the database, with what it means.',
    s1: 'being built: ',
    s2: 'parent index missing valid partitions',
    s3: 'interrupted drop',
    s4: 'invalid, maintained and enforcing uniqueness',
    s5: 'invalid and not enforcing uniqueness',
    s6: 'invalid, maintained on every write',
    f1: 'Duplicated groups, with the row to keep first.',
    f2: 'Copies the extra rows to an audit table and removes them in the same command.',
    f3: 'Rebuilds in place. If it fails, a _ccnew is left to drop.',
    f4: 'Optional: promotes the valid index to a constraint, with a brief lock.',
    x1: 'another session has held the lock for 30 minutes',
    x2: 'build in progress in another session',
    x3: 'already exists with another definition: ',
    x4: 'cleanup failed: ',
    x5: 'retrying after ',
    x6: 'Try-lock: the waiting session holds no snapshot.',
    x7: 'Only the state read from the catalog decides success, never the absence of an error.',
    g1: 'Last deploy step. Fails if an invalid index was left behind.',
    g2: 'invalid indexes: ',
  },
  es: {
    m1: 'Primer intento del Job de migración',
    m2: 'Segundo intento, disparado por el backoffLimit del Job',
    m3: 'código de salida 0, migración registrada como aplicada',
    b1: 'Lo que quedó en el catálogo después del fallo.',
    b2: 'El duplicado entra sin error. El upsert con destino no.',
    d1: 'Pod 1: ganó el bloqueo y crea el índice en la misma sesión.',
    d2: 'Pod 2: queda parado dentro del SELECT, con un snapshot abierto.',
    d3: 'Pod 1, un segundo después (deadlock_timeout):',
    l1: 'Todo índice inválido de la base, con lo que significa.',
    s1: 'en construcción: ',
    s2: 'índice padre sin todas las particiones válidas',
    s3: 'eliminación interrumpida',
    s4: 'inválido, mantenido y exigiendo unicidad',
    s5: 'inválido y sin exigir unicidad',
    s6: 'inválido, mantenido en cada escritura',
    f1: 'Grupos duplicados, con la fila que se queda en primer lugar.',
    f2: 'Copia las sobrantes a una tabla de auditoría y las elimina en el mismo comando.',
    f3: 'Reconstruye en el lugar. Si falla, queda un _ccnew por eliminar.',
    f4: 'Opcional: promueve el índice válido a constraint, con un lock breve.',
    x1: 'otra sesión retiene el bloqueo desde hace 30 minutos',
    x2: 'build en curso en otra sesión',
    x3: 'ya existe con otra definición: ',
    x4: 'falló la limpieza: ',
    x5: 'nuevo intento después de ',
    x6: 'Bloqueo por intento: la sesión que espera no retiene un snapshot.',
    x7: 'Solo el estado leído del catálogo decide el éxito, nunca la ausencia de error.',
    g1: 'Último paso del despliegue. Falla si quedó un índice inválido.',
    g2: 'índices inválidos: ',
  },
};

const migrationCode = (c) => `-- ${c.m1}
CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS cobrancas_assinatura_competencia_key
    ON cobrancas (assinatura_id, competencia);
-- ERROR:  could not create unique index "cobrancas_assinatura_competencia_key"
-- DETAIL: Key (assinatura_id, competencia)=(1, 2026-10-01) is duplicated.

-- ${c.m2}
CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS cobrancas_assinatura_competencia_key
    ON cobrancas (assinatura_id, competencia);
-- NOTICE: relation "cobrancas_assinatura_competencia_key" already exists, skipping
-- CREATE INDEX   (${c.m3})`;

const stateCode = (c) => `-- ${c.b1}
SELECT indexrelid::regclass, indisvalid, indisready, pg_relation_size(indexrelid) AS bytes
  FROM pg_index
 WHERE indrelid = 'cobrancas'::regclass AND NOT indisvalid;
--  cobrancas_assinatura_competencia_key | f | f | 0

-- ${c.b2}
INSERT INTO cobrancas (assinatura_id, competencia, valor_centavos)
VALUES (500, '2026-10-01', 9900);
-- INSERT 0 1

INSERT INTO cobrancas (assinatura_id, competencia, valor_centavos)
VALUES (500, '2026-10-01', 9900)
ON CONFLICT (assinatura_id, competencia) DO NOTHING;
-- ERROR:  42P10: there is no unique or exclusion constraint matching
--         the ON CONFLICT specification`;

const deadlockCode = (c) => `-- ${c.d1}
SELECT pg_advisory_lock(42);
CREATE UNIQUE INDEX CONCURRENTLY cobrancas_assinatura_competencia_key
    ON cobrancas (assinatura_id, competencia);

-- ${c.d2}
SELECT pg_advisory_lock(42);

-- ${c.d3}
-- ERROR:  deadlock detected
-- DETAIL: Process 173 waits for ShareLock on virtual transaction 14/2; blocked by process 182.
--         Process 182 waits for ExclusiveLock on advisory lock [5,0,42,1]; blocked by process 173.`;

const listCode = (c) => `-- ${c.l1}
SELECT i.indexrelid::regclass AS indice,
       i.indrelid::regclass   AS tabela,
       i.indisunique          AS unico,
       CASE WHEN p.pid IS NOT NULL THEN '${c.s1}' || p.phase
            WHEN c.relkind = 'I'   THEN '${c.s2}'
            WHEN NOT i.indislive   THEN '${c.s3}'
            WHEN NOT i.indisready  THEN '${c.s5}'
            WHEN i.indisunique     THEN '${c.s4}'
            ELSE                        '${c.s6}'
       END AS situacao,
       pg_size_pretty(pg_relation_size(i.indexrelid)) AS tamanho
  FROM pg_index i
  JOIN pg_class c ON c.oid = i.indexrelid
  LEFT JOIN pg_stat_progress_create_index p ON p.index_relid = i.indexrelid
 WHERE NOT i.indisvalid
 ORDER BY pg_relation_size(i.indexrelid) DESC;`;

const fixCode = (c) => `-- ${c.f1}
SELECT assinatura_id, competencia, count(*) AS copias,
       array_agg(id ORDER BY (status = 'paga') DESC, id) AS ids
  FROM cobrancas
 GROUP BY assinatura_id, competencia
HAVING count(*) > 1;

-- ${c.f2}
CREATE TABLE cobrancas_duplicadas AS
SELECT now() AS movida_em, c.* FROM cobrancas c WITH NO DATA;

WITH excedentes AS (
  SELECT id
    FROM (SELECT id, row_number() OVER (PARTITION BY assinatura_id, competencia
                                        ORDER BY (status = 'paga') DESC, id) AS n
            FROM cobrancas) x
   WHERE n > 1
), removidas AS (
  DELETE FROM cobrancas c USING excedentes e WHERE c.id = e.id RETURNING c.*
)
INSERT INTO cobrancas_duplicadas
SELECT now(), r.* FROM removidas r;

-- ${c.f3}
REINDEX INDEX CONCURRENTLY cobrancas_assinatura_competencia_key;

-- ${c.f4}
SET lock_timeout = '3s';
ALTER TABLE cobrancas ADD CONSTRAINT cobrancas_assinatura_competencia_key
  UNIQUE USING INDEX cobrancas_assinatura_competencia_key;`;

const runnerCode = (c) => `import pg from 'pg';
import { setTimeout as espera } from 'node:timers/promises';

const REPETIVEIS = new Set(['55P03', '40P01']); // lock_timeout, deadlock

const ESTADO = \`
  SELECT i.indisvalid AS valido,
         pg_get_indexdef(i.indexrelid) AS definicao,
         EXISTS (SELECT 1 FROM pg_stat_progress_create_index p
                  WHERE p.index_relid = i.indexrelid) AS em_construcao
    FROM pg_index i
   WHERE i.indexrelid = to_regclass($1)\`;

export async function garantirIndice({ url, nome, definicao, chave, tentativas = 3 }) {
  const db = new pg.Client({ connectionString: url });
  await db.connect();
  const estado = async () => (await db.query(ESTADO, [nome])).rows[0];
  const remover = () => db.query('DROP INDEX CONCURRENTLY IF EXISTS ' + nome);

  try {
    await db.query('SET statement_timeout = 0');
    await db.query("SET lock_timeout = '5min'");

    // ${c.x6}
    const limite = Date.now() + 30 * 60_000;
    while (!(await db.query('SELECT pg_try_advisory_lock($1) AS ok', [chave])).rows[0].ok) {
      if (Date.now() > limite) throw new Error('${c.x1}');
      await espera(2000);
    }

    // ${c.x7}
    for (let n = 1; ; n += 1) {
      const atual = await estado();
      if (atual?.em_construcao) throw new Error(nome + ': ${c.x2}');
      if (atual?.valido) {
        if (atual.definicao === definicao) return { nome, criado: n > 1 };
        throw new Error(nome + ' ${c.x3}' + atual.definicao);
      }
      if (atual) await remover();

      try {
        await db.query(definicao.replace(' INDEX ', ' INDEX CONCURRENTLY '));
      } catch (erro) {
        if (!REPETIVEIS.has(erro.code) || n >= tentativas) {
          await remover().catch((e) => console.error('${c.x4}' + e.message));
          throw erro;
        }
        console.warn('${c.x5}' + erro.code);
        await espera(15_000 * n);
      }
    }
  } finally {
    await db.end();
  }
}

await garantirIndice({
  url: process.env.DATABASE_URL_DIRETA,
  nome: 'public.cobrancas_assinatura_competencia_key',
  definicao:
    'CREATE UNIQUE INDEX cobrancas_assinatura_competencia_key ' +
    'ON public.cobrancas USING btree (assinatura_id, competencia)',
  chave: 42,
});`;

const gateCode = (c) => `-- ${c.g1}
DO $$
DECLARE
  lista text;
BEGIN
  SELECT string_agg(format('%s (%s)', i.indexrelid::regclass, i.indrelid::regclass), ', ')
    INTO lista
    FROM pg_index i
   WHERE NOT i.indisvalid
     AND NOT EXISTS (SELECT 1 FROM pg_stat_progress_create_index p
                      WHERE p.index_relid = i.indexrelid);
  IF lista IS NOT NULL THEN
    RAISE EXCEPTION '${c.g2}%', lista;
  END IF;
END
$$;`;

const phasesPt = `CREATE UNIQUE INDEX CONCURRENTLY
  |
  1. registra o índice no catálogo e faz COMMIT        valid = f   ready = f
  |
  2. waiting for writers before build                  valid = f   ready = f
     building index (lê a tabela, ordena, grava)
     |-- falhou aqui: índice vazio, ninguém cobra nada
     COMMIT ---------------------------------------->  valid = f   ready = t
  |
  3. waiting for writers before validation             valid = f   ready = t
     index validation (acha o que o build não viu)
     |-- falhou aqui: índice mantido, cobra unicidade, pode haver duplicata
  |
  4. waiting for old snapshots                         valid = f   ready = t
     |-- falhou aqui: índice completo, cobra unicidade, plano não usa
     COMMIT ---------------------------------------->  valid = t   ready = t`;

const phasesEn = `CREATE UNIQUE INDEX CONCURRENTLY
  |
  1. records the index in the catalog and COMMITs      valid = f   ready = f
  |
  2. waiting for writers before build                  valid = f   ready = f
     building index (reads the table, sorts, writes)
     |-- failed here: empty index, nothing is enforced
     COMMIT ---------------------------------------->  valid = f   ready = t
  |
  3. waiting for writers before validation             valid = f   ready = t
     index validation (finds what the build missed)
     |-- failed here: maintained, enforces uniqueness, a duplicate may exist
  |
  4. waiting for old snapshots                         valid = f   ready = t
     |-- failed here: complete, enforces uniqueness, planner ignores it
     COMMIT ---------------------------------------->  valid = t   ready = t`;

const phasesEs = `CREATE UNIQUE INDEX CONCURRENTLY
  |
  1. registra el índice en el catálogo y hace COMMIT   valid = f   ready = f
  |
  2. waiting for writers before build                  valid = f   ready = f
     building index (lee la tabla, ordena, escribe)
     |-- falló aquí: índice vacío, nadie exige nada
     COMMIT ---------------------------------------->  valid = f   ready = t
  |
  3. waiting for writers before validation             valid = f   ready = t
     index validation (halla lo que el build no vio)
     |-- falló aquí: mantenido, exige unicidad, puede haber un duplicado
  |
  4. waiting for old snapshots                         valid = f   ready = t
     |-- falló aquí: completo, exige unicidad, el plan no lo usa
     COMMIT ---------------------------------------->  valid = t   ready = t`;

const pt = {
  intro:
    'Uma plataforma de assinaturas gera as cobranças do mês em uma fila. O worker grava uma linha por assinatura e competência, e conta com um índice único para descartar a mensagem repetida: se o INSERT falhar com 23505, a cobrança já existe e a mensagem é confirmada. O índice entrou por uma migração com CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS, que terminou verde no deploy. Sete semanas depois, uma reentrega da fila na virada do mês cobrou 1.284 clientes duas vezes. O índice estava no catálogo, com o nome certo, marcado como UNIQUE, e tinha zero bytes. Este artigo mostra o que cada fase de CREATE INDEX CONCURRENTLY deixa para trás quando falha, por que existem dois tipos de índice inválido com efeitos opostos, como uma trava de migração entre pods derruba o próprio build e como achar, corrigir e criar o índice com um executor que confere o resultado. Os comportamentos foram reproduzidos em um Postgres 17.',
  sections: [
    {
      title: 'A migração verde que não criou a constraint',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A migração rodava em um Job do Kubernetes antes de cada deploy. Na primeira tentativa, o build encontrou duplicatas antigas, sobras de um incidente anterior, e falhou. O Job tentou de novo, como foi configurado para fazer. Na segunda tentativa, o IF NOT EXISTS encontrou um objeto com aquele nome e pulou o comando com um NOTICE, que nenhuma ferramenta trata como erro.',
        },
        { type: 'code', value: migrationCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A cláusula IF NOT EXISTS compara apenas o nome. Ela não confere se o índice é válido, se as colunas são as mesmas nem se ele é único. Um CREATE INDEX comum é transacional e, quando falha, não deixa nada. A versão concorrente faz COMMIT no meio do caminho e, quando falha, deixa o índice registrado.',
        },
        { type: 'code', value: stateCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O detalhe que escondeu o problema está na forma como o worker tratava o conflito. Se ele usasse ON CONFLICT com as colunas do alvo, o erro 42P10 teria aparecido na primeira mensagem, porque um índice inválido não serve como árbitro. Como o código fazia um INSERT simples e tratava 23505 no catch, a ausência de erro era lida como cobrança nova. Um ON CONFLICT DO NOTHING sem alvo teria o mesmo silêncio: no teste, inseriu a duplicata sem reclamar.',
        },
      ],
    },
    {
      title: 'O que CONCURRENTLY faz e onde cada falha deixa o índice',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Para não bloquear escritas, o build concorrente troca um lock longo por várias transações curtas e várias esperas. Duas colunas de pg_index contam em que ponto ele está: indisready diz que as escritas precisam manter o índice, e indisvalid diz que as consultas podem usá-lo. Os nomes das etapas no diagrama são os que aparecem em pg_stat_progress_create_index.',
        },
        { type: 'diagram', value: phasesPt },
        {
          type: 'paragraph',
          value:
            'A tabela é lida duas vezes. O build da fase 2 usa um snapshot, e qualquer linha confirmada depois dele fica de fora. A fase 3 procura essas linhas e as insere, com verificação de unicidade. A fase 4 espera terminar toda transação que tenha um snapshot anterior, porque para ela o índice poderia omitir versões de linha que ainda são visíveis. É essa espera que faz um índice de segundos demorar horas atrás de um relatório esquecido.',
        },
        {
          type: 'paragraph',
          value:
            'A consequência que pouca gente espera é que a unicidade passa a ser cobrada antes de o índice existir para as consultas. Entre a fase 3 e o fim, outra sessão pode receber 23505 de um índice que ainda não é válido, e que talvez nunca seja.',
        },
      ],
    },
    {
      title: 'Dois tipos de inválido, com efeitos opostos',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Tratar todo índice inválido como lixo é um erro de diagnóstico. Os dois estados abaixo mostram a mesma marca INVALID no \\d do psql e se comportam de maneira contrária na escrita. A tabela do laboratório tinha 3 milhões de linhas.',
        },
        {
          type: 'table',
          columns: ['Operação', 'ready = f (falhou no build)', 'ready = t (falhou na validação ou na espera)'],
          rows: [
            ['INSERT de chave repetida', 'Aceito', 'Rejeitado com 23505'],
            ['ON CONFLICT (colunas) DO NOTHING', 'Erro 42P10', 'Erro 42P10'],
            ['ON CONFLICT DO NOTHING sem alvo', 'Insere a duplicata', 'Descarta a linha (INSERT 0 0)'],
            ['SELECT pela chave', 'Seq Scan', 'Seq Scan'],
            ['Tamanho em disco', '0 bytes', '90 MB, igual ao índice válido'],
            ['ADD CONSTRAINT ... USING INDEX', 'Erro: index is not valid', 'Erro: index is not valid'],
            ['REINDEX TABLE CONCURRENTLY', 'Pula com WARNING', 'Pula com WARNING'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A coluna da direita pode esconder uma duplicata. Em um teste com 15 milhões de linhas, inserimos uma chave repetida enquanto o build lia a tabela. O INSERT passou, porque o índice ainda não era mantido, e a validação falhou com 23505. O resultado foi um índice de 451 MB que rejeita novas duplicatas e, ao mesmo tempo, uma chave com duas linhas na tabela. Testar a constraint com um INSERT manual daria a resposta errada: ela parece valer.',
        },
        {
          type: 'paragraph',
          value:
            'A coluna da esquerda também não é gratuita. O Postgres considera as colunas de todos os índices registrados, inclusive o que ainda não está pronto, ao decidir se um UPDATE pode ser HOT. Em uma tabela de 20 mil linhas com fillfactor 50, um UPDATE na coluna status foi 100% HOT. Depois de uma tentativa frustrada de criar um índice único sobre status, o mesmo UPDATE teve zero atualizações HOT. O índice quebrado, sem nenhuma serventia, passou a obrigar uma entrada nova na chave primária a cada alteração.',
        },
      ],
    },
    {
      title: 'Por que o build falha no meio',
      blocks: [
        {
          type: 'table',
          columns: ['Causa', 'SQLSTATE', 'Estado que costuma sobrar'],
          rows: [
            ['Duplicata que já estava na tabela', '23505', 'ready = f'],
            ['Duplicata confirmada durante o build', '23505', 'ready = t, com a duplicata na tabela'],
            ['lock_timeout com escritor aberto antes do build', '55P03', 'ready = f'],
            ['lock_timeout esperando snapshot antigo', '55P03', 'ready = t'],
            ['statement_timeout ou pg_cancel_backend', '57014', 'Depende da fase'],
            ['Deadlock com a trava da ferramenta de migração', '40P01', 'ready = t'],
            ['Conexão perdida, pod removido, failover', 'sem erro no cliente ou 57P01', 'Depende da fase'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'O deadlock merece atenção porque é causado pela proteção. Muitas ferramentas pegam um advisory lock para que só um pod rode as migrações. Se os outros esperam com pg_advisory_lock, cada um fica parado dentro de um SELECT, e um SELECT em execução tem snapshot. A fase 4 espera esse snapshot terminar, e ele espera a trava que a sessão do build segura.',
        },
        { type: 'code', value: deadlockCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'No teste, a vítima foi o build, e sobrou um índice inválido com ready = t. O pod 2 recebeu a trava em seguida. Com IF NOT EXISTS, ele encontra o nome e marca a migração como aplicada. A variação com pg_advisory_xact_lock em uma segunda conexão, com a transação aberta, produz o mesmo bloqueio, e nesse caso pode nem haver deadlock detectável: a ferramenta espera a própria transação no cliente, onde o banco não enxerga.',
        },
        {
          type: 'list',
          items: [
            'Use pg_try_advisory_lock em laço, com a espera no cliente. Entre uma tentativa e outra a sessão fica ociosa, fora de transação e sem snapshot.',
            'Antes de começar, procure transações longas em pg_stat_activity (xact_start e backend_xmin) e sessões idle in transaction. Elas seguram as fases 2, 3 ou 4.',
            'Use conexão direta. Atrás de um pool em modo transação, o SET de sessão e o advisory lock podem cair em outra conexão.',
            'lock_timeout vale para cada espera, e não para o comando inteiro. Um valor de segundos, bom para ALTER TABLE, costuma ser curto para CONCURRENTLY.',
          ],
        },
      ],
    },
    {
      title: 'Encontrar e consertar sem perder a proteção que ainda existe',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O primeiro passo é separar o índice abandonado do que está sendo construído agora, que também é inválido. A consulta cruza o catálogo com a visão de progresso. O papel que a executa precisa de pg_read_all_stats para enxergar builds de outros usuários, ou um build saudável será confundido com resto.',
        },
        { type: 'code', value: listCode(comments.pt) },
        {
          type: 'ordered',
          items: [
            'Pare a origem das duplicatas (worker, job ou reentrega) antes de limpar. Uma chave repetida que chega no meio do build derruba a próxima tentativa.',
            'Resolva o negócio antes da linha. Cobrança duplicada e paga exige estorno, e a linha removida precisa ficar registrada.',
            'Se ready = t e o índice é único, prefira REINDEX INDEX CONCURRENTLY. O índice antigo continua cobrando unicidade até a troca. DROP seguido de CREATE abre uma janela sem proteção.',
            'Se ready = f, tanto faz: DROP INDEX CONCURRENTLY e CREATE, ou REINDEX. Nenhum dos dois perde uma proteção que existia.',
            'Remova sobras com sufixo _ccnew ou _ccold, deixadas por REINDEX interrompido. No teste, um REINDEX que falhou deixou um _ccnew inválido, e o REINDEX seguinte funcionou sem tocar nele.',
            'Confira indisvalid no fim. O comando sem erro não é a prova.',
          ],
        },
        { type: 'code', value: fixCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Em tabela grande, faça a remoção em lotes e verifique antes as chaves estrangeiras que apontam para as linhas excedentes. Em tabela particionada, CONCURRENTLY não é aceito no pai: cria-se o índice ON ONLY no pai, que nasce inválido de propósito, depois um índice concorrente em cada partição, anexado com ATTACH PARTITION. O pai só se torna válido quando a última partição válida é anexada. O ATTACH aceita um índice inválido sem reclamar, e o pai fica inválido para sempre.',
        },
        {
          type: 'list',
          items: [
            'Índice válido também pode não valer como você imagina: por padrão, NULLs são distintos entre si. Um índice único em (a, b) aceitou duas linhas (1, NULL); com NULLS NOT DISTINCT, disponível desde o Postgres 15, a criação falhou.',
            'O amcheck não ajuda com inválidos: bt_index_check responde que o índice não é válido. Ele serve para os válidos sob suspeita, com checkunique a partir do Postgres 17.',
            'Entre as versões 14.0 e 14.3, um defeito em CONCURRENTLY podia gerar índice marcado como válido e incompleto. A correção veio na 14.4, e índices criados nesse intervalo precisam de REINDEX.',
            'O pg_dump não exporta índices inválidos de tabelas comuns. Um ambiente restaurado de dump não tem o índice, e a migração se comporta lá de forma diferente da produção.',
          ],
        },
      ],
    },
    {
      title: 'Um executor que confere o resultado e um portão no deploy',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A correção definitiva é trocar "o comando não deu erro" por "o catálogo diz que está válido e com a definição esperada". O executor abaixo recebe a definição no formato canônico de pg_get_indexdef, serializa os pods sem segurar snapshot, remove o resto inválido, repete só o que faz sentido repetir e não devolve sucesso sem ler o estado.',
        },
        { type: 'code', value: runnerCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Testamos três execuções simultâneas sobre a mesma tabela: uma criou o índice e as outras duas encontraram o índice válido. Com uma duplicata na tabela, o resultado é sempre o erro 23505, sem resto no catálogo, por mais vezes que o Job repita. Com o índice válido e outra definição, o executor recusou. Erro 23505 não é repetido de propósito: dado errado não melhora com espera. O 57014 também não, porque alguém pode ter cancelado o build por um bom motivo.',
        },
        {
          type: 'paragraph',
          value:
            'Esse fluxo remove e recria, o que serve para índice novo, do qual ninguém depende. Para um índice com ready = t que já protege a tabela por acidente, use o REINDEX da seção anterior. Se a criação usa papel próprio, dê a ele pg_read_all_stats, para que a verificação de build em andamento funcione.',
        },
        {
          type: 'paragraph',
          value:
            'O portão vale para todo o banco, inclusive para o índice que alguém criou à mão durante um incidente. No laboratório, com cinco índices quebrados de propósito, ele listou os cinco e encerrou com erro.',
        },
        { type: 'code', value: gateCode(comments.pt) },
        {
          type: 'list',
          items: [
            'Rode a mesma consulta como alerta diário. Índice inválido por mais de algumas horas, sem build ativo, é defeito.',
            'Nomeie a regra em código: um teste de integração que insere duas vezes a mesma chave e espera 23505 no ambiente real de homologação, com ressalva para o caso ready = t.',
            'Prefira ON CONFLICT com alvo explícito quando a lógica depende da unicidade. O 42P10 transforma uma constraint ausente em erro imediato.',
            'Tire IF NOT EXISTS de toda migração com CONCURRENTLY que não seja seguida de verificação.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Um índice único inválido garante unicidade?',
      answer:
        'Depende de indisready. Se o build falhou antes do fim (indisready = f), não garante nada. Se falhou na validação ou na espera por snapshots (indisready = t), rejeita novas duplicatas com 23505, mas pode conviver com duplicatas que já entraram e não serve para ON CONFLICT com alvo nem para consultas.',
    },
    {
      question: 'Devo usar REINDEX ou DROP e CREATE para corrigir?',
      answer:
        'REINDEX INDEX CONCURRENTLY quando o índice está com indisready = t, porque ele mantém a unicidade até a troca. Nos demais casos, qualquer um dos dois. Em ambos, elimine as duplicatas antes e confira indisvalid depois. REINDEX TABLE CONCURRENTLY não serve: ele pula índices inválidos com um aviso.',
    },
    {
      question: 'Por que CREATE INDEX CONCURRENTLY fica horas esperando em uma tabela pequena?',
      answer:
        'Porque ele espera transações com escrita aberta na tabela e, no fim, qualquer transação do mesmo banco com snapshot antigo, mesmo que nunca tenha tocado na tabela. pg_stat_progress_create_index mostra a fase e o pid em current_locker_pid. Encerrar essa sessão costuma liberar o build na hora.',
    },
  ],
  conclusion: {
    title: 'Sucesso é o que o catálogo diz, não o que o comando devolveu',
    description:
      'CREATE INDEX CONCURRENTLY abre mão da atomicidade para não bloquear escritas, e por isso pode falhar deixando um índice com o nome certo e nenhum efeito, ou com efeito parcial. IF NOT EXISTS transforma essa falha em sucesso na segunda tentativa. A saída é tratar a criação como uma operação com estado: conferir indisvalid e a definição, saber se o resto é ready ou não antes de removê-lo, limpar as duplicatas na origem, evitar que a própria trava de migração derrube o build e bloquear o deploy enquanto houver índice inválido. Uma constraint só existe depois que alguém verificou que ela vale.',
    cta: 'Quer revisar as migrações e as garantias de unicidade do seu Postgres antes que uma duplicata chegue ao cliente?',
  },
  related: [
    {
      label: 'statement_timeout e lock_timeout que não protegem a migração: onde cada limite vale e o comando que espera para sempre',
      to: '/blog/statement-timeout-e-lock-timeout-que-nao-protegem-a-migracao-onde-cada-limite-vale-e-o-comando-que-espera-para-sempre',
    },
    {
      label: 'Upsert com ON CONFLICT que desperdiça ids e trava em lote: sequence consumida, índice único parcial e a ordem das linhas',
      to: '/blog/upsert-com-on-conflict-que-desperdica-ids-e-trava-em-lote-sequence-consumida-indice-unico-parcial-e-a-ordem-das-linhas',
    },
    {
      label: 'Arquitetura e modernização de backend',
      to: '/servicos/arquitetura-e-modernizacao-backend',
    },
  ],
};

const en = {
  intro:
    'A subscription platform generates the charges of the month from a queue. The worker writes one row per subscription and billing period, and relies on a unique index to discard the repeated message: if the INSERT fails with 23505, the charge already exists and the message is acknowledged. The index came in through a migration with CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS, which finished green in the deploy. Seven weeks later, a queue redelivery at the turn of the month charged 1,284 customers twice. The index was in the catalog, with the right name, flagged as UNIQUE, and it was zero bytes long. This article shows what each phase of CREATE INDEX CONCURRENTLY leaves behind when it fails, why there are two kinds of invalid index with opposite effects, how a migration lock between pods takes down the build itself and how to find, fix and create the index with a runner that checks the result. The behaviors were reproduced on Postgres 17.',
  sections: [
    {
      title: 'The green migration that did not create the constraint',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The migration ran in a Kubernetes Job before each deploy. On the first attempt, the build found old duplicates, leftovers from a previous incident, and failed. The Job tried again, as it was configured to do. On the second attempt, IF NOT EXISTS found an object with that name and skipped the command with a NOTICE, which no tool treats as an error.',
        },
        { type: 'code', value: migrationCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The IF NOT EXISTS clause compares only the name. It does not check whether the index is valid, whether the columns are the same or whether it is unique. A plain CREATE INDEX is transactional and, when it fails, leaves nothing behind. The concurrent version COMMITs halfway through and, when it fails, leaves the index registered.',
        },
        { type: 'code', value: stateCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The detail that hid the problem is in how the worker handled the conflict. Had it used ON CONFLICT with the target columns, error 42P10 would have shown up on the first message, because an invalid index cannot act as an arbiter. Since the code ran a plain INSERT and handled 23505 in the catch, the absence of an error was read as a new charge. An ON CONFLICT DO NOTHING without a target would be just as silent: in the test, it inserted the duplicate without complaint.',
        },
      ],
    },
    {
      title: 'What CONCURRENTLY does and where each failure leaves the index',
      blocks: [
        {
          type: 'paragraph',
          value:
            'To avoid blocking writes, the concurrent build trades one long lock for several short transactions and several waits. Two columns of pg_index tell where it is: indisready says that writes must maintain the index, and indisvalid says that queries may use it. The stage names in the diagram are the ones shown in pg_stat_progress_create_index.',
        },
        { type: 'diagram', value: phasesEn },
        {
          type: 'paragraph',
          value:
            'The table is read twice. The build in phase 2 uses a snapshot, and any row committed after it is left out. Phase 3 looks for those rows and inserts them, with a uniqueness check. Phase 4 waits for every transaction with an earlier snapshot to finish, because for it the index could omit row versions that are still visible. This wait is what makes an index of a few seconds take hours behind a forgotten report.',
        },
        {
          type: 'paragraph',
          value:
            'The consequence few people expect is that uniqueness starts being enforced before the index exists for queries. Between phase 3 and the end, another session can receive 23505 from an index that is not valid yet, and that may never be.',
        },
      ],
    },
    {
      title: 'Two kinds of invalid, with opposite effects',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Treating every invalid index as garbage is a diagnostic mistake. The two states below show the same INVALID mark in psql \\d and behave in contrary ways on writes. The lab table had 3 million rows.',
        },
        {
          type: 'table',
          columns: ['Operation', 'ready = f (failed in the build)', 'ready = t (failed in validation or in the wait)'],
          rows: [
            ['INSERT of a repeated key', 'Accepted', 'Rejected with 23505'],
            ['ON CONFLICT (columns) DO NOTHING', 'Error 42P10', 'Error 42P10'],
            ['ON CONFLICT DO NOTHING with no target', 'Inserts the duplicate', 'Discards the row (INSERT 0 0)'],
            ['SELECT by the key', 'Seq Scan', 'Seq Scan'],
            ['Size on disk', '0 bytes', '90 MB, same as the valid index'],
            ['ADD CONSTRAINT ... USING INDEX', 'Error: index is not valid', 'Error: index is not valid'],
            ['REINDEX TABLE CONCURRENTLY', 'Skips with a WARNING', 'Skips with a WARNING'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The right-hand column can hide a duplicate. In a test with 15 million rows, we inserted a repeated key while the build was reading the table. The INSERT went through, because the index was not maintained yet, and validation failed with 23505. The result was a 451 MB index that rejects new duplicates and, at the same time, a key with two rows in the table. Testing the constraint with a manual INSERT would give the wrong answer: it looks enforced.',
        },
        {
          type: 'paragraph',
          value:
            'The left-hand column is not free either. Postgres considers the columns of all registered indexes, including one that is not ready yet, when deciding whether an UPDATE can be HOT. In a table of 20 thousand rows with fillfactor 50, an UPDATE on the status column was 100% HOT. After a failed attempt to create a unique index on status, the same UPDATE had zero HOT updates. The broken index, of no use at all, started forcing a new primary key entry on every change.',
        },
      ],
    },
    {
      title: 'Why the build fails halfway',
      blocks: [
        {
          type: 'table',
          columns: ['Cause', 'SQLSTATE', 'State usually left behind'],
          rows: [
            ['Duplicate already in the table', '23505', 'ready = f'],
            ['Duplicate committed during the build', '23505', 'ready = t, with the duplicate in the table'],
            ['lock_timeout with a writer open before the build', '55P03', 'ready = f'],
            ['lock_timeout waiting for an old snapshot', '55P03', 'ready = t'],
            ['statement_timeout or pg_cancel_backend', '57014', 'Depends on the phase'],
            ['Deadlock with the migration tool lock', '40P01', 'ready = t'],
            ['Lost connection, evicted pod, failover', 'no error at the client or 57P01', 'Depends on the phase'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The deadlock deserves attention because it is caused by the safeguard. Many tools take an advisory lock so that only one pod runs the migrations. If the others wait with pg_advisory_lock, each one is stuck inside a SELECT, and a running SELECT has a snapshot. Phase 4 waits for that snapshot to end, and it waits for the lock held by the session running the build.',
        },
        { type: 'code', value: deadlockCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'In the test, the victim was the build, and an invalid index with ready = t was left behind. Pod 2 received the lock right after. With IF NOT EXISTS, it finds the name and marks the migration as applied. The variation with pg_advisory_xact_lock on a second connection, with the transaction open, produces the same blocking, and in that case there may be no detectable deadlock at all: the tool waits for its own transaction on the client side, where the database cannot see.',
        },
        {
          type: 'list',
          items: [
            'Use pg_try_advisory_lock in a loop, with the wait on the client. Between attempts the session is idle, outside a transaction and with no snapshot.',
            'Before starting, look for long transactions in pg_stat_activity (xact_start and backend_xmin) and idle in transaction sessions. They hold up phases 2, 3 or 4.',
            'Use a direct connection. Behind a pool in transaction mode, the session SET and the advisory lock may land on another connection.',
            'lock_timeout applies to each wait, not to the whole command. A value of seconds, good for ALTER TABLE, is usually too short for CONCURRENTLY.',
          ],
        },
      ],
    },
    {
      title: 'Finding and fixing without losing the protection that still exists',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The first step is to tell the abandoned index from the one being built right now, which is also invalid. The query joins the catalog with the progress view. The role running it needs pg_read_all_stats to see builds from other users, or a healthy build will be mistaken for a leftover.',
        },
        { type: 'code', value: listCode(comments.en) },
        {
          type: 'ordered',
          items: [
            'Stop the source of the duplicates (worker, job or redelivery) before cleaning up. A repeated key arriving in the middle of the build takes down the next attempt.',
            'Solve the business side before the row. A duplicated and paid charge requires a refund, and the removed row must stay on record.',
            'If ready = t and the index is unique, prefer REINDEX INDEX CONCURRENTLY. The old index keeps enforcing uniqueness until the swap. DROP followed by CREATE opens a window with no protection.',
            'If ready = f, either works: DROP INDEX CONCURRENTLY and CREATE, or REINDEX. Neither loses a protection that existed.',
            'Drop leftovers with the _ccnew or _ccold suffix, left by an interrupted REINDEX. In the test, a failed REINDEX left an invalid _ccnew, and the next REINDEX worked without touching it.',
            'Check indisvalid at the end. A command with no error is not proof.',
          ],
        },
        { type: 'code', value: fixCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'On a large table, remove in batches and first check the foreign keys that point to the extra rows. On a partitioned table, CONCURRENTLY is not accepted on the parent: you create the index ON ONLY the parent, which is born invalid on purpose, then a concurrent index on each partition, attached with ATTACH PARTITION. The parent only becomes valid when the last valid partition is attached. ATTACH accepts an invalid index without complaint, and the parent stays invalid forever.',
        },
        {
          type: 'list',
          items: [
            'A valid index may also not apply the way you imagine: by default, NULLs are distinct from each other. A unique index on (a, b) accepted two rows (1, NULL); with NULLS NOT DISTINCT, available since Postgres 15, creation failed.',
            'amcheck does not help with invalid ones: bt_index_check answers that the index is not valid. It is meant for valid indexes under suspicion, with checkunique from Postgres 17 on.',
            'Between versions 14.0 and 14.3, a defect in CONCURRENTLY could produce an index flagged as valid and incomplete. The fix came in 14.4, and indexes created in that range need a REINDEX.',
            'pg_dump does not export invalid indexes of regular tables. An environment restored from a dump does not have the index, and the migration behaves differently there than in production.',
          ],
        },
      ],
    },
    {
      title: 'A runner that checks the result and a gate in the deploy',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The lasting fix is to replace "the command raised no error" with "the catalog says it is valid and has the expected definition". The runner below takes the definition in the canonical format of pg_get_indexdef, serializes the pods without holding a snapshot, drops the invalid leftover, retries only what is worth retrying and never returns success without reading the state.',
        },
        { type: 'code', value: runnerCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'We tested three simultaneous runs on the same table: one created the index and the other two found the valid index. With a duplicate in the table, the result is always error 23505, with nothing left in the catalog, no matter how many times the Job retries. With a valid index and another definition, the runner refused. Error 23505 is deliberately not retried: bad data does not improve by waiting. Neither is 57014, because someone may have canceled the build for a good reason.',
        },
        {
          type: 'paragraph',
          value:
            'This flow drops and recreates, which suits a new index that nobody depends on. For an index with ready = t that already protects the table by accident, use the REINDEX from the previous section. If creation uses its own role, grant it pg_read_all_stats, so that the check for a build in progress works.',
        },
        {
          type: 'paragraph',
          value:
            'The gate covers the whole database, including the index someone created by hand during an incident. In the lab, with five indexes broken on purpose, it listed all five and ended with an error.',
        },
        { type: 'code', value: gateCode(comments.en) },
        {
          type: 'list',
          items: [
            'Run the same query as a daily alert. An index that is invalid for more than a few hours, with no active build, is a defect.',
            'Name the rule in code: an integration test that inserts the same key twice and expects 23505 in the real staging environment, with the caveat of the ready = t case.',
            'Prefer ON CONFLICT with an explicit target when the logic depends on uniqueness. 42P10 turns a missing constraint into an immediate error.',
            'Remove IF NOT EXISTS from every migration with CONCURRENTLY that is not followed by a check.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does an invalid unique index guarantee uniqueness?',
      answer:
        'It depends on indisready. If the build failed before finishing (indisready = f), it guarantees nothing. If it failed in validation or while waiting for snapshots (indisready = t), it rejects new duplicates with 23505, but may coexist with duplicates that already got in, and it serves neither ON CONFLICT with a target nor queries.',
    },
    {
      question: 'Should I use REINDEX or DROP and CREATE to fix it?',
      answer:
        'REINDEX INDEX CONCURRENTLY when the index has indisready = t, because it keeps uniqueness until the swap. In the other cases, either one. In both, remove the duplicates first and check indisvalid afterwards. REINDEX TABLE CONCURRENTLY does not work: it skips invalid indexes with a warning.',
    },
    {
      question: 'Why does CREATE INDEX CONCURRENTLY wait for hours on a small table?',
      answer:
        'Because it waits for transactions with open writes on the table and, at the end, for any transaction in the same database with an old snapshot, even one that never touched the table. pg_stat_progress_create_index shows the phase and the pid in current_locker_pid. Ending that session usually releases the build right away.',
    },
  ],
  conclusion: {
    title: 'Success is what the catalog says, not what the command returned',
    description:
      'CREATE INDEX CONCURRENTLY gives up atomicity so as not to block writes, and that is why it can fail leaving an index with the right name and no effect, or with a partial effect. IF NOT EXISTS turns that failure into success on the second attempt. The way out is to treat creation as a stateful operation: check indisvalid and the definition, know whether the leftover is ready before dropping it, clean up duplicates at the source, keep the migration lock itself from taking down the build and block the deploy while there is an invalid index. A constraint only exists after someone has verified that it is enforced.',
    cta: 'Want to review the migrations and uniqueness guarantees of your Postgres before a duplicate reaches the customer?',
  },
  related: [
    {
      label: 'statement_timeout and lock_timeout that do not protect the migration: where each limit applies and the command that waits forever',
      to: '/blog/statement-timeout-e-lock-timeout-que-nao-protegem-a-migracao-onde-cada-limite-vale-e-o-comando-que-espera-para-sempre',
    },
    {
      label: 'The ON CONFLICT upsert that wastes ids and deadlocks in batches: consumed sequences, partial unique indexes and row order',
      to: '/blog/upsert-com-on-conflict-que-desperdica-ids-e-trava-em-lote-sequence-consumida-indice-unico-parcial-e-a-ordem-das-linhas',
    },
    {
      label: 'Backend architecture and modernization',
      to: '/servicos/arquitetura-e-modernizacao-backend',
    },
  ],
};

const es = {
  intro:
    'Una plataforma de suscripciones genera los cobros del mes desde una cola. El worker escribe una fila por suscripción y período, y cuenta con un índice único para descartar el mensaje repetido: si el INSERT falla con 23505, el cobro ya existe y el mensaje se confirma. El índice entró por una migración con CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS, que terminó en verde en el despliegue. Siete semanas después, una reentrega de la cola en el cambio de mes cobró dos veces a 1.284 clientes. El índice estaba en el catálogo, con el nombre correcto, marcado como UNIQUE, y tenía cero bytes. Este artículo muestra qué deja atrás cada fase de CREATE INDEX CONCURRENTLY cuando falla, por qué existen dos tipos de índice inválido con efectos opuestos, cómo un bloqueo de migración entre pods hace caer el propio build y cómo encontrar, corregir y crear el índice con un ejecutor que comprueba el resultado. Los comportamientos se reprodujeron en un Postgres 17.',
  sections: [
    {
      title: 'La migración en verde que no creó la constraint',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La migración corría en un Job de Kubernetes antes de cada despliegue. En el primer intento, el build encontró duplicados antiguos, restos de un incidente anterior, y falló. El Job lo intentó de nuevo, tal como estaba configurado. En el segundo intento, IF NOT EXISTS encontró un objeto con ese nombre y saltó el comando con un NOTICE, que ninguna herramienta trata como error.',
        },
        { type: 'code', value: migrationCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'La cláusula IF NOT EXISTS compara solo el nombre. No comprueba si el índice es válido, si las columnas son las mismas ni si es único. Un CREATE INDEX común es transaccional y, cuando falla, no deja nada. La versión concurrente hace COMMIT a mitad de camino y, cuando falla, deja el índice registrado.',
        },
        { type: 'code', value: stateCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El detalle que escondió el problema está en cómo el worker trataba el conflicto. Si hubiera usado ON CONFLICT con las columnas de destino, el error 42P10 habría aparecido en el primer mensaje, porque un índice inválido no sirve como árbitro. Como el código hacía un INSERT simple y trataba 23505 en el catch, la ausencia de error se leía como un cobro nuevo. Un ON CONFLICT DO NOTHING sin destino sería igual de silencioso: en la prueba, insertó el duplicado sin quejarse.',
        },
      ],
    },
    {
      title: 'Qué hace CONCURRENTLY y dónde deja el índice cada fallo',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Para no bloquear escrituras, el build concurrente cambia un lock largo por varias transacciones cortas y varias esperas. Dos columnas de pg_index cuentan en qué punto está: indisready dice que las escrituras deben mantener el índice, e indisvalid dice que las consultas pueden usarlo. Los nombres de las etapas en el diagrama son los que aparecen en pg_stat_progress_create_index.',
        },
        { type: 'diagram', value: phasesEs },
        {
          type: 'paragraph',
          value:
            'La tabla se lee dos veces. El build de la fase 2 usa un snapshot, y cualquier fila confirmada después queda fuera. La fase 3 busca esas filas y las inserta, con verificación de unicidad. La fase 4 espera a que termine toda transacción con un snapshot anterior, porque para ella el índice podría omitir versiones de fila que aún son visibles. Esa espera es la que hace que un índice de segundos tarde horas detrás de un informe olvidado.',
        },
        {
          type: 'paragraph',
          value:
            'La consecuencia que poca gente espera es que la unicidad empieza a exigirse antes de que el índice exista para las consultas. Entre la fase 3 y el final, otra sesión puede recibir 23505 de un índice que todavía no es válido, y que quizá nunca lo sea.',
        },
      ],
    },
    {
      title: 'Dos tipos de inválido, con efectos opuestos',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Tratar todo índice inválido como basura es un error de diagnóstico. Los dos estados siguientes muestran la misma marca INVALID en el \\d de psql y se comportan de manera contraria en la escritura. La tabla del laboratorio tenía 3 millones de filas.',
        },
        {
          type: 'table',
          columns: ['Operación', 'ready = f (falló en el build)', 'ready = t (falló en la validación o en la espera)'],
          rows: [
            ['INSERT de clave repetida', 'Aceptado', 'Rechazado con 23505'],
            ['ON CONFLICT (columnas) DO NOTHING', 'Error 42P10', 'Error 42P10'],
            ['ON CONFLICT DO NOTHING sin destino', 'Inserta el duplicado', 'Descarta la fila (INSERT 0 0)'],
            ['SELECT por la clave', 'Seq Scan', 'Seq Scan'],
            ['Tamaño en disco', '0 bytes', '90 MB, igual que el índice válido'],
            ['ADD CONSTRAINT ... USING INDEX', 'Error: index is not valid', 'Error: index is not valid'],
            ['REINDEX TABLE CONCURRENTLY', 'Lo salta con WARNING', 'Lo salta con WARNING'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La columna de la derecha puede esconder un duplicado. En una prueba con 15 millones de filas, insertamos una clave repetida mientras el build leía la tabla. El INSERT pasó, porque el índice aún no se mantenía, y la validación falló con 23505. El resultado fue un índice de 451 MB que rechaza nuevos duplicados y, al mismo tiempo, una clave con dos filas en la tabla. Probar la constraint con un INSERT manual daría la respuesta equivocada: parece que vale.',
        },
        {
          type: 'paragraph',
          value:
            'La columna de la izquierda tampoco es gratuita. Postgres considera las columnas de todos los índices registrados, incluso el que aún no está listo, al decidir si un UPDATE puede ser HOT. En una tabla de 20 mil filas con fillfactor 50, un UPDATE en la columna status fue 100% HOT. Después de un intento fallido de crear un índice único sobre status, el mismo UPDATE tuvo cero actualizaciones HOT. El índice roto, sin utilidad alguna, pasó a obligar una entrada nueva en la clave primaria con cada cambio.',
        },
      ],
    },
    {
      title: 'Por qué el build falla a la mitad',
      blocks: [
        {
          type: 'table',
          columns: ['Causa', 'SQLSTATE', 'Estado que suele quedar'],
          rows: [
            ['Duplicado que ya estaba en la tabla', '23505', 'ready = f'],
            ['Duplicado confirmado durante el build', '23505', 'ready = t, con el duplicado en la tabla'],
            ['lock_timeout con un escritor abierto antes del build', '55P03', 'ready = f'],
            ['lock_timeout esperando un snapshot antiguo', '55P03', 'ready = t'],
            ['statement_timeout o pg_cancel_backend', '57014', 'Depende de la fase'],
            ['Deadlock con el bloqueo de la herramienta de migración', '40P01', 'ready = t'],
            ['Conexión perdida, pod eliminado, failover', 'sin error en el cliente o 57P01', 'Depende de la fase'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'El deadlock merece atención porque lo causa la protección. Muchas herramientas toman un advisory lock para que solo un pod ejecute las migraciones. Si los demás esperan con pg_advisory_lock, cada uno queda parado dentro de un SELECT, y un SELECT en ejecución tiene snapshot. La fase 4 espera a que ese snapshot termine, y él espera el bloqueo que retiene la sesión del build.',
        },
        { type: 'code', value: deadlockCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'En la prueba, la víctima fue el build, y quedó un índice inválido con ready = t. El pod 2 recibió el bloqueo a continuación. Con IF NOT EXISTS, encuentra el nombre y marca la migración como aplicada. La variante con pg_advisory_xact_lock en una segunda conexión, con la transacción abierta, produce el mismo bloqueo, y en ese caso puede que ni haya un deadlock detectable: la herramienta espera a su propia transacción en el cliente, donde la base no puede ver.',
        },
        {
          type: 'list',
          items: [
            'Use pg_try_advisory_lock en un bucle, con la espera en el cliente. Entre un intento y otro la sesión queda ociosa, fuera de transacción y sin snapshot.',
            'Antes de empezar, busque transacciones largas en pg_stat_activity (xact_start y backend_xmin) y sesiones idle in transaction. Retienen las fases 2, 3 o 4.',
            'Use una conexión directa. Detrás de un pool en modo transacción, el SET de sesión y el advisory lock pueden caer en otra conexión.',
            'lock_timeout vale para cada espera, no para el comando entero. Un valor de segundos, bueno para ALTER TABLE, suele ser corto para CONCURRENTLY.',
          ],
        },
      ],
    },
    {
      title: 'Encontrar y corregir sin perder la protección que aún existe',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El primer paso es separar el índice abandonado del que se está construyendo ahora, que también es inválido. La consulta cruza el catálogo con la vista de progreso. El rol que la ejecuta necesita pg_read_all_stats para ver builds de otros usuarios, o un build sano se confundirá con un resto.',
        },
        { type: 'code', value: listCode(comments.es) },
        {
          type: 'ordered',
          items: [
            'Detenga el origen de los duplicados (worker, job o reentrega) antes de limpiar. Una clave repetida que llega en medio del build hace caer el siguiente intento.',
            'Resuelva el negocio antes que la fila. Un cobro duplicado y pagado exige un reembolso, y la fila eliminada debe quedar registrada.',
            'Si ready = t y el índice es único, prefiera REINDEX INDEX CONCURRENTLY. El índice antiguo sigue exigiendo unicidad hasta el cambio. DROP seguido de CREATE abre una ventana sin protección.',
            'Si ready = f, da igual: DROP INDEX CONCURRENTLY y CREATE, o REINDEX. Ninguno pierde una protección que existiera.',
            'Elimine restos con sufijo _ccnew o _ccold, dejados por un REINDEX interrumpido. En la prueba, un REINDEX que falló dejó un _ccnew inválido, y el REINDEX siguiente funcionó sin tocarlo.',
            'Compruebe indisvalid al final. El comando sin error no es la prueba.',
          ],
        },
        { type: 'code', value: fixCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'En una tabla grande, elimine por lotes y revise antes las claves foráneas que apuntan a las filas sobrantes. En una tabla particionada, CONCURRENTLY no se acepta en el padre: se crea el índice ON ONLY en el padre, que nace inválido a propósito, y después un índice concurrente en cada partición, adjuntado con ATTACH PARTITION. El padre solo pasa a ser válido cuando se adjunta la última partición válida. ATTACH acepta un índice inválido sin quejarse, y el padre queda inválido para siempre.',
        },
        {
          type: 'list',
          items: [
            'Un índice válido también puede no valer como usted imagina: por defecto, los NULL son distintos entre sí. Un índice único en (a, b) aceptó dos filas (1, NULL); con NULLS NOT DISTINCT, disponible desde Postgres 15, la creación falló.',
            'amcheck no ayuda con los inválidos: bt_index_check responde que el índice no es válido. Sirve para los válidos bajo sospecha, con checkunique a partir de Postgres 17.',
            'Entre las versiones 14.0 y 14.3, un defecto en CONCURRENTLY podía generar un índice marcado como válido e incompleto. La corrección llegó en la 14.4, y los índices creados en ese intervalo necesitan REINDEX.',
            'pg_dump no exporta índices inválidos de tablas comunes. Un entorno restaurado de un dump no tiene el índice, y la migración se comporta allí de forma distinta que en producción.',
          ],
        },
      ],
    },
    {
      title: 'Un ejecutor que comprueba el resultado y una barrera en el despliegue',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La corrección definitiva es cambiar "el comando no dio error" por "el catálogo dice que es válido y tiene la definición esperada". El ejecutor siguiente recibe la definición en el formato canónico de pg_get_indexdef, serializa los pods sin retener un snapshot, elimina el resto inválido, repite solo lo que tiene sentido repetir y no devuelve éxito sin leer el estado.',
        },
        { type: 'code', value: runnerCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Probamos tres ejecuciones simultáneas sobre la misma tabla: una creó el índice y las otras dos encontraron el índice válido. Con un duplicado en la tabla, el resultado es siempre el error 23505, sin restos en el catálogo, por más veces que el Job lo repita. Con el índice válido y otra definición, el ejecutor se negó. El error 23505 no se repite a propósito: un dato incorrecto no mejora con la espera. El 57014 tampoco, porque alguien puede haber cancelado el build por una buena razón.',
        },
        {
          type: 'paragraph',
          value:
            'Este flujo elimina y recrea, lo que sirve para un índice nuevo, del que nadie depende. Para un índice con ready = t que ya protege la tabla por accidente, use el REINDEX de la sección anterior. Si la creación usa un rol propio, dele pg_read_all_stats, para que la verificación de build en curso funcione.',
        },
        {
          type: 'paragraph',
          value:
            'La barrera vale para toda la base, incluso para el índice que alguien creó a mano durante un incidente. En el laboratorio, con cinco índices rotos a propósito, listó los cinco y terminó con error.',
        },
        { type: 'code', value: gateCode(comments.es) },
        {
          type: 'list',
          items: [
            'Ejecute la misma consulta como alerta diaria. Un índice inválido por más de unas horas, sin build activo, es un defecto.',
            'Nombre la regla en código: una prueba de integración que inserta dos veces la misma clave y espera 23505 en el entorno real de staging, con la salvedad del caso ready = t.',
            'Prefiera ON CONFLICT con destino explícito cuando la lógica depende de la unicidad. El 42P10 convierte una constraint ausente en un error inmediato.',
            'Quite IF NOT EXISTS de toda migración con CONCURRENTLY que no vaya seguida de una verificación.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Un índice único inválido garantiza la unicidad?',
      answer:
        'Depende de indisready. Si el build falló antes de terminar (indisready = f), no garantiza nada. Si falló en la validación o en la espera de snapshots (indisready = t), rechaza nuevos duplicados con 23505, pero puede convivir con duplicados que ya entraron y no sirve para ON CONFLICT con destino ni para consultas.',
    },
    {
      question: '¿Debo usar REINDEX o DROP y CREATE para corregirlo?',
      answer:
        'REINDEX INDEX CONCURRENTLY cuando el índice está con indisready = t, porque mantiene la unicidad hasta el cambio. En los demás casos, cualquiera de los dos. En ambos, elimine antes los duplicados y compruebe indisvalid después. REINDEX TABLE CONCURRENTLY no sirve: salta los índices inválidos con un aviso.',
    },
    {
      question: '¿Por qué CREATE INDEX CONCURRENTLY espera horas en una tabla pequeña?',
      answer:
        'Porque espera las transacciones con escritura abierta en la tabla y, al final, cualquier transacción de la misma base con un snapshot antiguo, aunque nunca haya tocado la tabla. pg_stat_progress_create_index muestra la fase y el pid en current_locker_pid. Terminar esa sesión suele liberar el build de inmediato.',
    },
  ],
  conclusion: {
    title: 'El éxito es lo que dice el catálogo, no lo que devolvió el comando',
    description:
      'CREATE INDEX CONCURRENTLY renuncia a la atomicidad para no bloquear escrituras, y por eso puede fallar dejando un índice con el nombre correcto y ningún efecto, o con un efecto parcial. IF NOT EXISTS convierte ese fallo en éxito en el segundo intento. La salida es tratar la creación como una operación con estado: comprobar indisvalid y la definición, saber si el resto está ready o no antes de eliminarlo, limpiar los duplicados en el origen, evitar que el propio bloqueo de migración haga caer el build y bloquear el despliegue mientras haya un índice inválido. Una constraint solo existe después de que alguien verificó que vale.',
    cta: '¿Quiere revisar las migraciones y las garantías de unicidad de su Postgres antes de que un duplicado llegue al cliente?',
  },
  related: [
    {
      label: 'statement_timeout y lock_timeout que no protegen la migración: dónde vale cada límite y el comando que espera para siempre',
      to: '/blog/statement-timeout-e-lock-timeout-que-nao-protegem-a-migracao-onde-cada-limite-vale-e-o-comando-que-espera-para-sempre',
    },
    {
      label: 'El upsert con ON CONFLICT que desperdicia ids y se bloquea en lote: sequence consumida, índice único parcial y el orden de las filas',
      to: '/blog/upsert-com-on-conflict-que-desperdica-ids-e-trava-em-lote-sequence-consumida-indice-unico-parcial-e-a-ordem-das-linhas',
    },
    {
      label: 'Arquitectura y modernización de backend',
      to: '/servicos/arquitetura-e-modernizacao-backend',
    },
  ],
};

export default {
  pt,
  en,
  es,
};
