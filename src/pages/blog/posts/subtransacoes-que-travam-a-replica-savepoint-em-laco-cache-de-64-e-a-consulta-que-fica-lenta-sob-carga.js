// Conteudo do artigo: subtransacoes que travam a replica. Como um SAVEPOINT por linha estoura o
// cache de 64 subxids de cada sessao, por que o snapshot passa a consultar o pg_subtrans, por que a
// replica continua lenta depois que o laco termina e como tirar o savepoint do caminho quente.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    w1: 'Na réplica, às 14h05: o que as sessões ativas estão esperando.',
    w2: 'Na réplica: leituras do pg_subtrans que não estavam no cache. Duas amostras com 10 segundos de intervalo.',
    w3: 'No Postgres 17 o nome passou a ser subtransaction e o evento de E/S, SlruRead.',
    b1: 'importar-contatos.mjs, a versão que rodava em produção.',
    b2: 'subtransação nova a cada linha',
    b3: 'libera o nome do savepoint, não o subxid: ele fica com a transação até o COMMIT',
    b4: '501 XIDs consumidos por lote, 500 deles de subtransação',
    e1: 'A mesma armadilha em PL/pgSQL: cada entrada em um bloco com EXCEPTION abre uma subtransação.',
    e2: 'Não existe SAVEPOINT no log nem em pg_stat_statements, mas o efeito é idêntico.',
    s1: 'No primário (Postgres 16 ou mais novo): sessões com subtransações que já receberam XID.',
    s2: 'subxact_count para em 64; daí em diante só subxact_overflowed muda.',
    s3: 'Quem emite SAVEPOINT e com que frequência.',
    j1: 'No primário: as transações com XID mais antigas. São elas que definem o xmin dos snapshots da réplica.',
    j2: 'Transações preparadas também têm XID e não aparecem em pg_stat_activity.',
    f1: 'importar-contatos.mjs, sem subtransação: um comando por lote, um XID por lote.',
    f2: 'Caminho normal: o lote inteiro em um INSERT. Duplicado não é erro, só não volta no RETURNING.',
    f3: 'delete devolve true uma vez por telefone inserido; a segunda ocorrência no mesmo lote sai como duplicada.',
    f4: 'Só chega aqui o lote que violou outra restrição: cada linha vira uma transação própria, sem savepoint.',
    q1: 'PL/pgSQL: o laço com EXCEPTION vira um comando só.',
    q2: 'Exportação, antes: uma transação de escrita aberta por 52 minutos.',
    q3: 'Exportação, depois: a escrita confirma na hora e a leitura longa roda sem XID.',
    q4: 'Uma transação READ ONLY nunca recebe XID, então não entra na lista da réplica.',
    n1: 'verificar-subtrans.mjs: roda no primário a cada minuto; código 1 é alerta, 2 é página.',
    n2: 'XIDs por página do pg_subtrans: 8 kB divididos por 4 bytes.',
    n3: 'O cache de cada sessão tem 64 posições.',
    n4: 'Até o Postgres 16 o cache do pg_subtrans é fixo em 32 páginas.',
    n5: 'Sessão estourada com a janela maior que o cache: o primário já está pagando, a réplica também.',
    p1: 'Postgres 17 ou mais novo: teto para a transação inteira, por papel.',
    p2: 'Em qualquer versão: ninguém fica parado com transação aberta.',
    p3: 'Postgres 17 ou mais novo: cache maior do pg_subtrans. Exige reinício.',
    p4: '2.048 páginas cobrem 4,2 milhões de XIDs de janela.',
  },
  en: {
    w1: 'On the replica, at 14:05: what the active sessions are waiting for.',
    w2: 'On the replica: pg_subtrans reads that were not in the cache. Two samples 10 seconds apart.',
    w3: 'In Postgres 17 the name became subtransaction and the I/O event became SlruRead.',
    b1: 'importar-contatos.mjs, the version that ran in production.',
    b2: 'a new subtransaction for every row',
    b3: 'releases the savepoint name, not the subxid: it stays with the transaction until COMMIT',
    b4: '501 XIDs consumed per batch, 500 of them from subtransactions',
    e1: 'The same trap in PL/pgSQL: every entry into a block with EXCEPTION opens a subtransaction.',
    e2: 'There is no SAVEPOINT in the log or in pg_stat_statements, but the effect is identical.',
    s1: 'On the primary (Postgres 16 or newer): sessions with subtransactions that already got an XID.',
    s2: 'subxact_count stops at 64; from there on only subxact_overflowed changes.',
    s3: 'Who issues SAVEPOINT and how often.',
    j1: 'On the primary: the oldest transactions with an XID. They define the xmin of the replica snapshots.',
    j2: 'Prepared transactions also have an XID and do not show up in pg_stat_activity.',
    f1: 'importar-contatos.mjs, without subtransactions: one statement per batch, one XID per batch.',
    f2: 'Normal path: the whole batch in one INSERT. A duplicate is not an error, it just does not come back in RETURNING.',
    f3: 'delete returns true once per inserted phone; the second occurrence in the same batch is reported as a duplicate.',
    f4: 'Only a batch that violated another constraint gets here: each row becomes its own transaction, with no savepoint.',
    q1: 'PL/pgSQL: the loop with EXCEPTION becomes a single statement.',
    q2: 'Export, before: one write transaction open for 52 minutes.',
    q3: 'Export, after: the write commits right away and the long read runs without an XID.',
    q4: 'A READ ONLY transaction never gets an XID, so it never enters the replica list.',
    n1: 'verificar-subtrans.mjs: runs on the primary every minute; exit code 1 is a warning, 2 is a page.',
    n2: 'XIDs per pg_subtrans page: 8 kB divided by 4 bytes.',
    n3: 'The cache of each session has 64 slots.',
    n4: 'Up to Postgres 16 the pg_subtrans cache is fixed at 32 pages.',
    n5: 'Overflowed session with a window larger than the cache: the primary is already paying, and so is the replica.',
    p1: 'Postgres 17 or newer: a ceiling for the whole transaction, per role.',
    p2: 'On any version: nobody sits idle with an open transaction.',
    p3: 'Postgres 17 or newer: a larger pg_subtrans cache. Requires a restart.',
    p4: '2,048 pages cover a window of 4.2 million XIDs.',
  },
  es: {
    w1: 'En la réplica, a las 14:05: qué están esperando las sesiones activas.',
    w2: 'En la réplica: lecturas del pg_subtrans que no estaban en la caché. Dos muestras con 10 segundos de intervalo.',
    w3: 'En Postgres 17 el nombre pasó a ser subtransaction y el evento de E/S, SlruRead.',
    b1: 'importar-contatos.mjs, la versión que corría en producción.',
    b2: 'subtransacción nueva en cada fila',
    b3: 'libera el nombre del savepoint, no el subxid: se queda con la transacción hasta el COMMIT',
    b4: '501 XIDs consumidos por lote, 500 de ellos de subtransacción',
    e1: 'La misma trampa en PL/pgSQL: cada entrada a un bloque con EXCEPTION abre una subtransacción.',
    e2: 'No hay SAVEPOINT en el log ni en pg_stat_statements, pero el efecto es idéntico.',
    s1: 'En el primario (Postgres 16 o más nuevo): sesiones con subtransacciones que ya recibieron XID.',
    s2: 'subxact_count se detiene en 64; a partir de ahí solo cambia subxact_overflowed.',
    s3: 'Quién emite SAVEPOINT y con qué frecuencia.',
    j1: 'En el primario: las transacciones con XID más antiguas. Ellas definen el xmin de los snapshots de la réplica.',
    j2: 'Las transacciones preparadas también tienen XID y no aparecen en pg_stat_activity.',
    f1: 'importar-contatos.mjs, sin subtransacción: una sentencia por lote, un XID por lote.',
    f2: 'Camino normal: el lote entero en un INSERT. Un duplicado no es error, solo no vuelve en el RETURNING.',
    f3: 'delete devuelve true una vez por teléfono insertado; la segunda aparición en el mismo lote sale como duplicada.',
    f4: 'Solo llega aquí el lote que violó otra restricción: cada fila pasa a ser una transacción propia, sin savepoint.',
    q1: 'PL/pgSQL: el bucle con EXCEPTION se convierte en una sola sentencia.',
    q2: 'Exportación, antes: una transacción de escritura abierta durante 52 minutos.',
    q3: 'Exportación, después: la escritura confirma al instante y la lectura larga corre sin XID.',
    q4: 'Una transacción READ ONLY nunca recibe XID, así que no entra en la lista de la réplica.',
    n1: 'verificar-subtrans.mjs: corre en el primario cada minuto; código 1 es alerta, 2 es guardia.',
    n2: 'XIDs por página del pg_subtrans: 8 kB divididos por 4 bytes.',
    n3: 'La caché de cada sesión tiene 64 posiciones.',
    n4: 'Hasta Postgres 16 la caché del pg_subtrans es fija en 32 páginas.',
    n5: 'Sesión desbordada con la ventana mayor que la caché: el primario ya está pagando, y la réplica también.',
    p1: 'Postgres 17 o más nuevo: techo para la transacción entera, por rol.',
    p2: 'En cualquier versión: nadie se queda quieto con una transacción abierta.',
    p3: 'Postgres 17 o más nuevo: caché más grande del pg_subtrans. Exige reinicio.',
    p4: '2.048 páginas cubren 4,2 millones de XIDs de ventana.',
  },
};

const waitCode = (c) => `-- ${c.w1}
SELECT wait_event_type, wait_event, count(*)
  FROM pg_stat_activity
 WHERE backend_type = 'client backend'
   AND state = 'active'
 GROUP BY 1, 2
 ORDER BY 3 DESC;
--  wait_event_type | wait_event   | count
--  LWLock          | SubtransSLRU |   171
--  IO              | SLRURead     |    14
--                  |              |     9

-- ${c.w2}
SELECT name, blks_hit, blks_read
  FROM pg_stat_slru
 WHERE name IN ('Subtrans', 'subtransaction');
--  name     | blks_hit   | blks_read
--  Subtrans | 9418220731 |   3120977
--  Subtrans | 9418934105 |   3333457      <-- 21.248 / s
-- ${c.w3}`;

const loopCode = (c) => `// ${c.b1}
for (const lote of emLotes(contatos, 500)) {
  await client.query('BEGIN');

  for (const contato of lote) {
    await client.query('SAVEPOINT linha'); // ${c.b2}
    try {
      await client.query(
        'INSERT INTO contatos (empresa_id, telefone, nome) VALUES ($1, $2, $3)',
        [empresaId, contato.telefone, contato.nome],
      );
      await client.query('RELEASE SAVEPOINT linha'); // ${c.b3}
    } catch (err) {
      await client.query('ROLLBACK TO SAVEPOINT linha');
      await client.query('RELEASE SAVEPOINT linha');
      rejeitados.push({ ...contato, motivo: err.code });
    }
  }

  await client.query('COMMIT'); // ${c.b4}
}`;

const plpgsqlCode = (c) => `-- ${c.e1}
FOR r IN
  SELECT telefone, nome FROM staging_contatos WHERE lote_id = p_lote
LOOP
  BEGIN
    INSERT INTO contatos (empresa_id, telefone, nome)
    VALUES (p_empresa, r.telefone, r.nome);
  EXCEPTION WHEN unique_violation THEN
    v_duplicados := v_duplicados + 1;
  END;
END LOOP;
-- ${c.e2}`;

const subxactCode = (c) => `-- ${c.s1}
SELECT a.pid, a.application_name,
       now() - a.xact_start AS duracao,
       s.subxact_count, s.subxact_overflowed
  FROM pg_stat_get_backend_idset() AS b(id)
  JOIN pg_stat_activity a ON a.pid = pg_stat_get_backend_pid(b.id)
 CROSS JOIN LATERAL pg_stat_get_backend_subxact(b.id) AS s
 WHERE s.subxact_count > 0 OR s.subxact_overflowed
 ORDER BY s.subxact_overflowed DESC, s.subxact_count DESC;
--  pid   | application_name    | duracao         | subxact_count | subxact_overflowed
--  51877 | importador-contatos | 00:00:00.412907 |            64 | t
-- ${c.s2}

-- ${c.s3}
SELECT calls, left(query, 40) AS comando
  FROM pg_stat_statements
 WHERE query ILIKE 'savepoint%'
 ORDER BY calls DESC
 LIMIT 5;`;

const windowCode = (c) => `-- ${c.j1}
SELECT pid, application_name, state,
       now() - xact_start                AS duracao,
       age(backend_xid)                  AS janela_xids,
       ceil(age(backend_xid) / 2048.0)   AS paginas_subtrans
  FROM pg_stat_activity
 WHERE backend_xid IS NOT NULL
 ORDER BY age(backend_xid) DESC
 LIMIT 5;
--  pid   | application_name  | state  | duracao  | janela_xids | paginas_subtrans
--  48213 | exportacao-mensal | active | 00:18:04 |     1262511 |              617
--  51877 | importador        | active | 00:00:00 |         212 |                1

-- ${c.j2}
SELECT gid, prepared, age(transaction) AS janela_xids
  FROM pg_prepared_xacts
 ORDER BY age(transaction) DESC;`;

const fixCode = (c) => `// ${c.f1}
const SQL_LOTE = \`
  INSERT INTO contatos (empresa_id, telefone, nome)
  SELECT $1::bigint, t.telefone, t.nome
    FROM unnest($2::text[], $3::text[]) AS t(telefone, nome)
  ON CONFLICT (empresa_id, telefone) DO NOTHING
  RETURNING telefone\`;

const SQL_LINHA = \`
  INSERT INTO contatos (empresa_id, telefone, nome)
  VALUES ($1, $2, $3)
  ON CONFLICT (empresa_id, telefone) DO NOTHING\`;

const ehViolacao = (err) => typeof err.code === 'string' && err.code.startsWith('23');

export async function importarLote(pool, empresaId, lote) {
  try {
    // ${c.f2}
    const { rows } = await pool.query(SQL_LOTE, [
      empresaId,
      lote.map((contato) => contato.telefone),
      lote.map((contato) => contato.nome),
    ]);
    const inseridos = new Set(rows.map((row) => row.telefone));
    // ${c.f3}
    return lote
      .filter((contato) => !inseridos.delete(contato.telefone))
      .map((contato) => ({ ...contato, motivo: 'duplicado' }));
  } catch (err) {
    if (!ehViolacao(err)) throw err;
  }

  // ${c.f4}
  const rejeitados = [];
  for (const contato of lote) {
    try {
      const { rowCount } = await pool.query(SQL_LINHA, [
        empresaId,
        contato.telefone,
        contato.nome,
      ]);
      if (rowCount === 0) rejeitados.push({ ...contato, motivo: 'duplicado' });
    } catch (err) {
      if (!ehViolacao(err)) throw err;
      rejeitados.push({ ...contato, motivo: err.code });
    }
  }
  return rejeitados;
}`;

const fixSqlCode = (c) => `-- ${c.q1}
INSERT INTO contatos (empresa_id, telefone, nome)
SELECT p_empresa, telefone, nome
  FROM staging_contatos
 WHERE lote_id = p_lote
ON CONFLICT (empresa_id, telefone) DO NOTHING;
GET DIAGNOSTICS v_inseridos = ROW_COUNT;

-- ${c.q2}
BEGIN;
INSERT INTO exportacoes (id, status) VALUES ($1, 'gerando');
SELECT conversa_id, corpo, criada_em
  FROM mensagens
 WHERE criada_em >= $2 AND criada_em < $3;
UPDATE exportacoes SET status = 'pronta' WHERE id = $1;
COMMIT;

-- ${c.q3}
INSERT INTO exportacoes (id, status) VALUES ($1, 'gerando');

BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY;
SELECT conversa_id, corpo, criada_em
  FROM mensagens
 WHERE criada_em >= $2 AND criada_em < $3;
COMMIT;
-- ${c.q4}

UPDATE exportacoes SET status = 'pronta' WHERE id = $1;`;

const monitorCode = (c) => `// ${c.n1}
import pg from 'pg';

const XIDS_POR_PAGINA = 2048; // ${c.n2}
const CACHE_QUASE_CHEIO = 48; // ${c.n3}

const primario = new pg.Client({ connectionString: process.env.PRIMARY_URL });
await primario.connect();

try {
  const { rows: [m] } = await primario.query(\`
    WITH sub AS (
      SELECT s.subxact_count, s.subxact_overflowed
        FROM pg_stat_get_backend_idset() AS b(id)
       CROSS JOIN LATERAL pg_stat_get_backend_subxact(b.id) AS s
    )
    SELECT (SELECT count(*) FILTER (WHERE subxact_overflowed) FROM sub)::int AS estourados,
           (SELECT coalesce(max(subxact_count), 0) FROM sub)::int            AS maior_cache,
           greatest(
             coalesce((SELECT max(age(backend_xid)) FROM pg_stat_activity), 0),
             coalesce((SELECT max(age(transaction)) FROM pg_prepared_xacts), 0)
           )::int                                                             AS janela_xids,
           -- ${c.n4}
           coalesce((SELECT nullif(setting::int, 0)
                       FROM pg_settings
                      WHERE name = 'subtransaction_buffers'), 32)            AS paginas_cache\`);

  const paginasJanela = Math.ceil(m.janela_xids / XIDS_POR_PAGINA);
  const janelaEstourada = paginasJanela > m.paginas_cache;
  console.log(JSON.stringify({ ...m, paginas_janela: paginasJanela }));

  // ${c.n5}
  if (m.estourados > 0 && janelaEstourada) process.exitCode = 2;
  else if (m.estourados > 0 || m.maior_cache >= CACHE_QUASE_CHEIO) process.exitCode = 1;
} finally {
  await primario.end();
}`;

const preventCode = (c) => `-- ${c.p1}
ALTER ROLE app_exportacao  SET transaction_timeout = '15min';
ALTER ROLE app_atendimento SET transaction_timeout = '2min';

-- ${c.p2}
ALTER ROLE app_exportacao  SET idle_in_transaction_session_timeout = '1min';
ALTER ROLE app_atendimento SET idle_in_transaction_session_timeout = '1min';

-- ${c.p3}
ALTER SYSTEM SET subtransaction_buffers = '16MB';
-- ${c.p4}`;

const flowPt = `primário                                          réplica
--------                                          -------
13h51 exportação grava 1 linha e fica aberta  --> XID 918.204.113 entra na lista de XIDs em andamento
      (XID 918.204.113)                           xmin de todo snapshot = 918.204.113

14h02 importador: 64 subxids na mesma
      transação, registro de atribuição no WAL --> lastOverflowedXid = 918.811.940
                                                  xmin <= lastOverflowedXid
                                                    +-> todo snapshot novo nasce suboverflowed
                                                    +-> linha com xmin ou xmax >= 918.204.113
                                                        exige consulta ao pg_subtrans
                                                    +-> janela de 607 mil XIDs = 297 páginas, cache de 32
                                                    +-> cada falta: lock exclusivo SubtransSLRU + leitura

14h09 importador pausado                          nada muda: o xmin ainda é 918.204.113
14h43 exportação encerrada                    --> xmin salta para o presente, acima da marca
                                                    +-> snapshots voltam ao normal em segundos`;

const flowEn = `primary                                           replica
-------                                           -------
13:51 export writes 1 row and stays open      --> XID 918,204,113 enters the list of running XIDs
      (XID 918,204,113)                           xmin of every snapshot = 918,204,113

14:02 importer: 64 subxids in the same
      transaction, assignment record in WAL   --> lastOverflowedXid = 918,811,940
                                                  xmin <= lastOverflowedXid
                                                    +-> every new snapshot is born suboverflowed
                                                    +-> a row with xmin or xmax >= 918,204,113
                                                        requires a pg_subtrans lookup
                                                    +-> window of 607 thousand XIDs = 297 pages, cache of 32
                                                    +-> every miss: exclusive SubtransSLRU lock + read

14:09 importer paused                             nothing changes: xmin is still 918,204,113
14:43 export terminated                       --> xmin jumps to the present, above the mark
                                                    +-> snapshots go back to normal in seconds`;

const flowEs = `primario                                          réplica
--------                                          -------
13:51 exportación graba 1 fila y queda abierta --> XID 918.204.113 entra en la lista de XIDs en curso
      (XID 918.204.113)                           xmin de todo snapshot = 918.204.113

14:02 importador: 64 subxids en la misma
      transacción, registro de asignación en WAL -> lastOverflowedXid = 918.811.940
                                                  xmin <= lastOverflowedXid
                                                    +-> todo snapshot nuevo nace suboverflowed
                                                    +-> fila con xmin o xmax >= 918.204.113
                                                        exige consulta al pg_subtrans
                                                    +-> ventana de 607 mil XIDs = 297 páginas, caché de 32
                                                    +-> cada fallo: lock exclusivo SubtransSLRU + lectura

14:09 importador pausado                          nada cambia: el xmin sigue siendo 918.204.113
14:43 exportación terminada                   --> el xmin salta al presente, por encima de la marca
                                                    +-> los snapshots vuelven a la normalidad en segundos`;

const pt = {
  intro:
    'Às 14h02 de uma terça-feira, as duas réplicas de leitura de uma plataforma de atendimento por WhatsApp passaram a responder a listagem de conversas em 3,8 segundos, contra os 22 ms de sempre. O primário quase não sentiu. Nas réplicas não havia lock esperando em pg_locks, a replicação tinha poucos segundos de atraso, o disco estava ocioso e nenhuma consulta tinha mudado de plano. O que havia eram 171 conexões paradas no mesmo evento de espera, SubtransSLRU. A causa estava no primário e tinha duas metades que, separadas, nunca tinham dado problema: um importador de contatos que abria um SAVEPOINT por linha, 500 por transação, e uma exportação mensal que mantinha uma transação de escrita aberta havia 11 minutos. Este artigo explica o que é uma subtransação e onde ela nasce sem ninguém pedir, o cache de 64 posições que cada sessão tem e o que acontece na 65ª, por que a réplica continua lenta depois que o laço termina, como sair do incidente e como tirar o savepoint do laço sem perder o tratamento de erro por linha.',
  sections: [
    {
      title: 'A tarde em que a réplica travou e o primário não',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O banco era um Postgres 16 com um primário e duas réplicas em hot standby, que atendiam toda a leitura do painel de atendimento. No horário comercial o primário confirmava cerca de 920 transações de escrita por segundo. O importador de contatos existia havia mais de um ano e já tinha rodado dezenas de vezes, quase sempre à noite, sem que ninguém percebesse. Naquela tarde, a primeira coisa que o plantão olhou na réplica foram os eventos de espera.',
        },
        { type: 'code', value: waitCode(comments.pt) },
        {
          type: 'list',
          items: [
            '13h51: a exportação mensal de mensagens abre uma transação no primário, grava uma linha na tabela exportacoes e começa a ler as mensagens do mês. Por ter escrito, a transação recebe um XID. Ela vai ficar aberta por 52 minutos.',
            '14h02: um cliente envia um arquivo com 412 mil contatos. O importador processa lotes de 500 linhas com um SAVEPOINT por linha. Em segundos, o p95 da listagem de conversas nas réplicas vai de 22 ms para 3,8 s, o pool de leitura esgota e a API passa a devolver 503. No primário, o p95 das escritas sobe de 6 ms para 19 ms.',
            '14h09: alguém liga o início do problema ao importador e pausa a fila. O primário volta ao normal em segundos. As réplicas continuam exatamente como estavam.',
            '14h43: a exportação é encerrada com pg_terminate_backend. As réplicas voltam a 22 ms em menos de dez segundos.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Foram 41 minutos de leitura degradada. O trecho que orienta o diagnóstico é o que vai das 14h09 às 14h43: a causa aparente já tinha parado e a réplica continuava lenta, com as mesmas conexões no mesmo evento de espera. Reiniciar o pool, matar consultas na réplica e aumentar o número de conexões não mudou nada. Para entender por que, é preciso ver o que uma subtransação deixa para trás.',
        },
      ],
    },
    {
      title: 'O que é uma subtransação e onde ela nasce sem ninguém pedir',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Um SAVEPOINT abre uma subtransação: um trecho da transação que pode ser desfeito sozinho. Enquanto ela só lê, não custa quase nada. Quando ela escreve, recebe um XID próprio, o subxid, tirado do mesmo contador de 32 bits das transações comuns. As linhas que ela grava ficam marcadas com esse subxid, e o Postgres precisa saber a qual transação principal ele pertence para decidir se a linha é visível. Essa relação fica em pg_subtrans: 4 bytes por XID, com o XID do pai. RELEASE SAVEPOINT não devolve nada disso. Ele só encerra o nome do savepoint; o subxid continua pertencendo à transação até o COMMIT final.',
        },
        { type: 'code', value: loopCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O laço parece razoável: um contato com telefone duplicado ou inválido não derruba os outros 499. O custo é que cada lote consome 501 XIDs no lugar de um. A importação de 412 mil contatos gastou 412 mil XIDs a mais do que precisava, o que por si só acelera o relógio do wraparound. E esse padrão raramente está escrito de forma tão explícita. Na maioria dos sistemas, a subtransação vem de uma camada abaixo do código que a equipe lê.',
        },
        {
          type: 'table',
          columns: ['Origem', 'Como a subtransação nasce', 'Onde procurar'],
          rows: [
            [
              'SAVEPOINT explícito',
              'Uma por comando SAVEPOINT; recebe XID no primeiro comando que escreve',
              'pg_stat_statements, filtrando comandos que começam com SAVEPOINT',
            ],
            [
              'Transação aninhada de ORM',
              'Rails transaction(requires_new: true), Django atomic() aninhado, SQLAlchemy begin_nested() e Knex trx.transaction() emitem SAVEPOINT',
              'O mesmo filtro; o nome do savepoint costuma identificar a biblioteca',
            ],
            [
              'Bloco BEGIN ... EXCEPTION em PL/pgSQL',
              'Uma subtransação a cada entrada no bloco, inclusive dentro de laço e de trigger',
              'Não aparece como SAVEPOINT; procure EXCEPTION no código das funções em pg_proc',
            ],
            [
              'Driver ou cliente',
              'pgjdbc com autosave=always abre um savepoint antes de cada comando; psql com ON_ERROR_ROLLBACK faz o mesmo',
              'String de conexão e configuração do cliente',
            ],
          ],
        },
        { type: 'code', value: plpgsqlCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Uma função assim, chamada por um job ou por uma trigger de linha, produz exatamente o mesmo efeito do laço em Node.js. A diferença é que ninguém encontra a palavra SAVEPOINT em lugar nenhum, e a investigação costuma parar no código da aplicação.',
        },
      ],
    },
    {
      title: 'O cache de 64 e o snapshot que estoura',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Para montar um snapshot, o Postgres precisa da lista de transações em andamento, e isso inclui as subtransações. Cada sessão mantém, na memória compartilhada, um cache com até 64 subxids da sua transação atual. Enquanto todas as sessões cabem nesse limite, o snapshot copia os subxids e resolve a visibilidade inteira em memória. Na 65ª subtransação com escrita, a sessão é marcada como overflowed e continua assim até a transação principal terminar. Todo snapshot tirado enquanto existir uma sessão nesse estado nasce com a marca suboverflowed, em qualquer conexão, inclusive nas que nunca usaram savepoint.',
        },
        {
          type: 'paragraph',
          value:
            'Um snapshot suboverflowed não sabe mais quais XIDs são subtransações de quem. Para cada linha cujo xmin ou xmax esteja entre o xmin e o xmax do snapshot, ele precisa consultar pg_subtrans e subir até a transação principal antes de decidir a visibilidade. Os hint bits não evitam essa consulta, porque ela acontece antes. O pg_subtrans é lido por um cache pequeno e antigo, do tipo SLRU, e é o tamanho desse cache que define onde fica o penhasco.',
        },
        {
          type: 'table',
          columns: ['Item', 'Valor', 'Consequência'],
          rows: [
            [
              'Cache de subxids por sessão',
              '64 posições',
              'A 65ª subtransação com escrita marca a sessão como overflowed até o fim da transação principal',
            ],
            [
              'Registro de atribuição no WAL',
              'A cada 64 subxids da mesma transação',
              'É por ele que a réplica fica sabendo do estouro',
            ],
            [
              'Página do pg_subtrans',
              '2.048 XIDs em 8 kB',
              'A janela de XIDs dividida por 2.048 dá o número de páginas que as consultas vão tocar',
            ],
            [
              'Cache do pg_subtrans até o Postgres 16',
              '32 páginas fixas, 65.536 XIDs, um único lock',
              'Acima disso, cada falta de página pega o lock SubtransSLRU em modo exclusivo',
            ],
            [
              'Cache do pg_subtrans no Postgres 17',
              'subtransaction_buffers: shared_buffers/512, entre 16 e 1.024 páginas no padrão',
              'Até 2,1 milhões de XIDs, com um lock por banco de 16 páginas',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A conta que decide tudo é a janela: quantos XIDs existem entre o xmin do snapshot e o XID atual. O xmin do snapshot é o XID da transação mais antiga que ainda está em andamento e que já escreveu. Com 920 transações por segundo e nenhuma transação velha aberta, a janela tem poucos milhares de XIDs, cabe em duas ou três páginas, e a consulta ao pg_subtrans custa um lock compartilhado e uma leitura em memória. Era por isso que o importador rodava à noite sem ninguém notar. Com uma transação de 11 minutos aberta, a janela tinha 607 mil XIDs, 297 páginas para um cache de 32. Cada leitura fora do cache pega o lock em modo exclusivo, descarta uma página e lê outra, e centenas de sessões fazem isso ao mesmo tempo.',
        },
        {
          type: 'paragraph',
          value:
            'Só conta a transação que tem XID atribuído. Uma transação longa que apenas lê segura o vacuum, mas não alarga essa janela. A exportação só entrou na história porque gravava uma linha de controle antes de começar a ler.',
        },
        { type: 'code', value: subxactCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A função pg_stat_get_backend_subxact existe desde o Postgres 16 e deve ser consultada no primário, com um papel que tenha pg_monitor. Em versões anteriores não há como ver o cache de uma sessão por SQL: o estouro só aparece pelos efeitos, nos eventos de espera e em pg_stat_slru. Como as transações do importador duram menos de um segundo, uma consulta isolada pode não pegar nada. Vale amostrar a cada poucos segundos durante a carga.',
        },
      ],
    },
    {
      title: 'Por que a réplica sofre mais: a marca que não some',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A réplica não tem as sessões do primário. Ela reconstrói a lista de XIDs em andamento a partir do WAL, sem saber quais são transações principais e quais são subtransações, e monta os snapshots das consultas a partir dessa lista. Quando uma transação do primário acumula 64 subxids, o primário grava no WAL um registro de atribuição. Ao reaplicar esse registro, a réplica tira aqueles subxids da lista, para ela não crescer sem limite, e anota o maior deles em uma variável chamada lastOverflowedXid. Daí em diante, todo snapshot da réplica cujo xmin seja menor ou igual a essa marca nasce suboverflowed.',
        },
        { type: 'diagram', value: flowPt },
        {
          type: 'paragraph',
          value:
            'A assimetria está na duração. No primário, a condição vale só enquanto a transação que estourou o cache existe: quando o importador foi pausado às 14h09, os snapshots do primário voltaram ao normal na mesma hora. Na réplica, a condição vale enquanto o xmin for mais antigo que a marca, e o xmin da réplica é o XID da transação mais antiga do primário. Enquanto a exportação continuou aberta, cada consulta da réplica tirou um snapshot suboverflowed com uma janela que só crescia: 1,2 milhão de XIDs às 14h09, mais de 3 milhões às 14h43, ou 1.500 páginas disputando um cache de 32. As versões atuais do Postgres zeram a marca quando ela fica para trás do XID mais antigo em andamento, mas isso não ajuda enquanto existir uma transação antiga aberta.',
        },
        { type: 'code', value: windowCode(comments.pt) },
        {
          type: 'list',
          items: [
            'Nada na réplica aponta para a causa. pg_locks não mostra espera, porque SubtransSLRU é um lock leve interno, e a transação que segura o xmin está em outro servidor.',
            'Não é conflito de recuperação. Nenhuma consulta é cancelada, e mexer em max_standby_streaming_delay ou hot_standby_feedback não muda nada.',
            'Aumentar o pool ou max_connections piora: são mais sessões disputando o mesmo lock exclusivo.',
            'O atraso de replicação sobe junto, porque o processo que reaplica o WAL precisa do mesmo lock para gravar no pg_subtrans. No incidente, o atraso chegou a 74 segundos.',
            'O primário também paga enquanto a transação estourada existe, com a mesma janela. Ele sofre menos porque faz escritas curtas por chave primária, enquanto a réplica lê centenas de linhas recentes por consulta, e são as linhas recentes que caem dentro da janela.',
          ],
        },
      ],
    },
    {
      title: 'Sair do incidente e tirar o savepoint do laço',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Durante o incidente, a ação que resolve fica no primário e não tem relação aparente com o sintoma. A ordem importa, porque pausar a origem das subtransações alivia o primário e deixa a réplica igual.',
        },
        {
          type: 'ordered',
          items: [
            'Na réplica, confirmar o diagnóstico: sessões ativas em SubtransSLRU e blks_read do pg_subtrans crescendo em pg_stat_slru.',
            'No primário, achar a transação com XID mais antiga, em pg_stat_activity e em pg_prepared_xacts. É ela que segura o xmin da réplica.',
            'Encerrar essa transação com pg_terminate_backend, ou ROLLBACK PREPARED se for uma transação preparada. A réplica se recupera assim que reaplica o registro de abort.',
            'Pausar a origem das subtransações, identificada com pg_stat_get_backend_subxact, para que a marca não seja renovada enquanto outra transação longa estiver aberta.',
            'Conferir na réplica que blks_read parou de crescer e que o atraso de replicação voltou ao normal.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'A correção definitiva é tirar a subtransação do caminho quente. No importador, o savepoint existia para que uma linha ruim não derrubasse o lote. Dá para manter essa garantia tratando o caso comum, o telefone duplicado, dentro do próprio comando, e deixando o tratamento linha a linha apenas para o lote que realmente falhar.',
        },
        { type: 'code', value: fixCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Com ON CONFLICT DO NOTHING, o duplicado deixa de ser erro e o lote inteiro vira um comando, uma transação implícita e um XID. As linhas rejeitadas são as que não voltaram no RETURNING. Se o lote violar outra restrição, como um CHECK de formato, ele é refeito linha a linha com cada INSERT em sua própria transação: gasta um XID por linha naquele lote, mas nenhuma subtransação. A importação de 412 mil contatos passou de 412 mil XIDs para menos de mil, e o tempo total caiu de 14 minutos para 50 segundos, porque cada lote faz uma ida ao banco no lugar de 1.500.',
        },
        { type: 'code', value: fixSqlCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A segunda metade da correção é a transação longa. A exportação não precisava de uma transação de escrita: a linha de controle confirma sozinha, e a leitura roda em uma transação READ ONLY, que nunca recebe XID. Melhor ainda é rodar essa leitura em uma réplica dedicada a relatórios. Quando o savepoint for realmente necessário, por exemplo em uma biblioteca que não dá para trocar agora, o limite prático é manter menos de 64 subtransações com escrita por transação principal, com lotes de 50 no lugar de 500.',
        },
      ],
    },
    {
      title: 'Monitorar antes do penhasco',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O que torna esse problema difícil de pegar em teste é o formato de penhasco: abaixo do tamanho do cache não há custo mensurável, acima dele a latência sobe duas ordens de grandeza. O monitoramento precisa olhar as duas condições antes de elas se encontrarem: sessões estourando o cache de 64 e a janela de XIDs maior que o cache do pg_subtrans.',
        },
        { type: 'code', value: monitorCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O script roda no primário, porque é lá que estão as sessões e os XIDs. Para as réplicas, o sinal direto é a taxa de blks_read do pg_subtrans em pg_stat_slru. Em operação normal ela fica perto de zero, porque a janela cabe no cache. Qualquer valor sustentado acima de algumas dezenas por segundo indica snapshots suboverflowed com janela grande, mesmo antes de a latência aparecer no painel.',
        },
        { type: 'code', value: preventCode(comments.pt) },
        {
          type: 'list',
          items: [
            'transaction_timeout existe a partir do Postgres 17 e é o limite que teria encerrado a exportação. No Postgres 16, o equivalente é um job que encerra transações com backend_xid acima de uma idade definida.',
            'idle_in_transaction_session_timeout não pega esse caso, porque a exportação estava ativa o tempo todo. Ele continua valendo para a sessão esquecida.',
            'Aumentar subtransaction_buffers empurra o penhasco para mais longe, mas não o remove. Vale como margem, não como correção.',
            'Em revisão de código, trate savepoint dentro de laço e bloco EXCEPTION dentro de laço como trata consulta dentro de laço: é um N+1 de XIDs.',
            'Inclua a carga em massa no teste de carga junto com uma transação de escrita aberta por alguns minutos. Sem as duas ao mesmo tempo, o teste passa.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Manter menos de 64 savepoints por transação resolve?',
      answer:
        'Resolve o estouro do cache, que é o gatilho do incidente. Mas a conta é por transação principal e só inclui subtransações que escreveram, o que é difícil de garantir quando o savepoint vem de um ORM ou de uma função. Cada subtransação com escrita continua consumindo um XID, e uma linha travada com SELECT FOR UPDATE e depois alterada dentro de um savepoint cria um MultiXact. O caminho mais seguro é tirar o savepoint do caminho quente e deixá-lo para fluxos raros.',
    },
    {
      question: 'O Postgres 17 elimina o problema?',
      answer:
        'Não elimina, mas afasta bastante. O cache do pg_subtrans passou a ser configurável com subtransaction_buffers, o padrão chega a 1.024 páginas quando shared_buffers tem 4 GB ou mais, e o lock único virou um lock por banco de 16 páginas. Com 1.024 páginas a janela suportada é de 2,1 milhões de XIDs. No incidente descrito, isso teria adiado o penhasco das 14h02 para cerca de 14h24, e a exportação ainda ficaria aberta por mais 19 minutos.',
    },
    {
      question: 'Como saber se o sistema usa subtransações se ninguém escreve SAVEPOINT?',
      answer:
        'Três lugares. Em pg_stat_statements, filtre comandos que começam com SAVEPOINT: transações aninhadas de ORM e drivers com autosave aparecem ali. No código das funções em pg_proc, procure blocos com EXCEPTION, que abrem subtransação sem emitir SAVEPOINT. E, a partir do Postgres 16, amostre pg_stat_get_backend_subxact no primário durante as cargas em massa: qualquer sessão com subxact_count perto de 64 merece investigação.',
    },
  ],
  conclusion: {
    title: 'O savepoint é barato no primário e caro na réplica',
    description:
      'Subtransação não é um recurso proibido, mas tem um limite que não aparece em nenhum plano de consulta: 64 por transação. Passar dele faz todo snapshot consultar o pg_subtrans, e o custo dessa consulta depende de uma segunda coisa, a idade da transação de escrita mais antiga. Na réplica, a marca do estouro dura até essa transação terminar, mesmo que o laço já tenha acabado. Por isso o incidente parece não ter causa: o sintoma está em um servidor, as duas metades da causa estão em outro, e pausar a metade óbvia não resolve. Troque o savepoint por linha por um comando por lote, não deixe transação de escrita aberta para fazer leitura longa e monitore o cache de subxids e a janela de XIDs no primário.',
    cta: 'Quer revisar onde o seu sistema abre subtransações e o que mantém transações de escrita abertas antes que as duas coisas se encontrem em produção?',
  },
  related: [
    {
      label: 'Transação longa que ninguém fecha: idle in transaction que segura vacuum, lock e conexão',
      to: '/blog/transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao',
    },
    {
      label: 'Réplica de leitura atrasada: quando o usuário salva e não vê o que acabou de salvar',
      to: '/blog/replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou',
    },
    {
      label: 'Observabilidade e Confiabilidade',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const en = {
  intro:
    'At 14:02 on a Tuesday, the two read replicas of a WhatsApp customer service platform started answering the conversation list in 3.8 seconds, against the usual 22 ms. The primary barely felt it. On the replicas there was no lock waiting in pg_locks, replication was a few seconds behind, the disk was idle and no query had changed its plan. What there was: 171 connections stuck on the same wait event, SubtransSLRU. The cause was on the primary and had two halves that, apart, had never been a problem: a contact importer that opened one SAVEPOINT per row, 500 per transaction, and a monthly export that had been holding a write transaction open for 11 minutes. This article explains what a subtransaction is and where it is born without anyone asking, the 64-slot cache each session has and what happens on the 65th, why the replica stays slow after the loop ends, how to get out of the incident and how to take the savepoint out of the loop without losing per-row error handling.',
  sections: [
    {
      title: 'The afternoon the replica stalled and the primary did not',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The database was Postgres 16 with one primary and two hot standby replicas, which served every read of the customer service dashboard. During business hours the primary committed about 920 write transactions per second. The contact importer had existed for more than a year and had already run dozens of times, almost always at night, without anyone noticing. That afternoon, the first thing the on-call engineer looked at on the replica was the wait events.',
        },
        { type: 'code', value: waitCode(comments.en) },
        {
          type: 'list',
          items: [
            '13:51: the monthly message export opens a transaction on the primary, writes one row to the exportacoes table and starts reading the messages of the month. Because it wrote, the transaction gets an XID. It will stay open for 52 minutes.',
            '14:02: a customer uploads a file with 412 thousand contacts. The importer processes batches of 500 rows with one SAVEPOINT per row. Within seconds, the p95 of the conversation list on the replicas goes from 22 ms to 3.8 s, the read pool is exhausted and the API starts returning 503. On the primary, the p95 of writes goes from 6 ms to 19 ms.',
            '14:09: someone links the start of the problem to the importer and pauses the queue. The primary is back to normal within seconds. The replicas stay exactly as they were.',
            '14:43: the export is ended with pg_terminate_backend. The replicas are back to 22 ms in under ten seconds.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'That was 41 minutes of degraded reads. The stretch that guides the diagnosis is the one from 14:09 to 14:43: the apparent cause had already stopped and the replica was still slow, with the same connections on the same wait event. Restarting the pool, killing queries on the replica and raising the number of connections changed nothing. To understand why, you have to look at what a subtransaction leaves behind.',
        },
      ],
    },
    {
      title: 'What a subtransaction is and where it is born without anyone asking',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A SAVEPOINT opens a subtransaction: a part of the transaction that can be undone by itself. While it only reads, it costs almost nothing. When it writes, it gets its own XID, the subxid, taken from the same 32-bit counter as regular transactions. The rows it writes are stamped with that subxid, and Postgres needs to know which top-level transaction it belongs to in order to decide whether the row is visible. That relationship lives in pg_subtrans: 4 bytes per XID, holding the XID of the parent. RELEASE SAVEPOINT gives none of that back. It only ends the savepoint name; the subxid still belongs to the transaction until the final COMMIT.',
        },
        { type: 'code', value: loopCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The loop looks reasonable: a contact with a duplicate or invalid phone does not take down the other 499. The cost is that each batch consumes 501 XIDs instead of one. The import of 412 thousand contacts spent 412 thousand more XIDs than it needed, which alone speeds up the wraparound clock. And this pattern is rarely written so explicitly. In most systems, the subtransaction comes from a layer below the code the team reads.',
        },
        {
          type: 'table',
          columns: ['Source', 'How the subtransaction is born', 'Where to look'],
          rows: [
            [
              'Explicit SAVEPOINT',
              'One per SAVEPOINT command; it gets an XID on the first statement that writes',
              'pg_stat_statements, filtering statements that start with SAVEPOINT',
            ],
            [
              'ORM nested transaction',
              'Rails transaction(requires_new: true), nested Django atomic(), SQLAlchemy begin_nested() and Knex trx.transaction() issue SAVEPOINT',
              'The same filter; the savepoint name usually identifies the library',
            ],
            [
              'BEGIN ... EXCEPTION block in PL/pgSQL',
              'One subtransaction on every entry into the block, including inside loops and triggers',
              'It does not show up as SAVEPOINT; search for EXCEPTION in the function source in pg_proc',
            ],
            [
              'Driver or client',
              'pgjdbc with autosave=always opens a savepoint before every statement; psql with ON_ERROR_ROLLBACK does the same',
              'Connection string and client configuration',
            ],
          ],
        },
        { type: 'code', value: plpgsqlCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'A function like this, called by a job or by a row trigger, produces exactly the same effect as the Node.js loop. The difference is that nobody finds the word SAVEPOINT anywhere, and the investigation usually stops at the application code.',
        },
      ],
    },
    {
      title: 'The cache of 64 and the snapshot that overflows',
      blocks: [
        {
          type: 'paragraph',
          value:
            'To build a snapshot, Postgres needs the list of running transactions, and that includes subtransactions. Each session keeps, in shared memory, a cache with up to 64 subxids of its current transaction. While every session fits within that limit, the snapshot copies the subxids and resolves visibility entirely in memory. On the 65th subtransaction that writes, the session is marked as overflowed and stays that way until the top-level transaction ends. Every snapshot taken while a session in that state exists is born with the suboverflowed flag, on any connection, including the ones that never used a savepoint.',
        },
        {
          type: 'paragraph',
          value:
            'A suboverflowed snapshot no longer knows which XIDs are subtransactions of which transaction. For every row whose xmin or xmax falls between the xmin and the xmax of the snapshot, it has to look up pg_subtrans and walk up to the top-level transaction before deciding visibility. Hint bits do not avoid this lookup, because it happens first. pg_subtrans is read through a small and old cache, of the SLRU kind, and the size of that cache defines where the cliff is.',
        },
        {
          type: 'table',
          columns: ['Item', 'Value', 'Consequence'],
          rows: [
            [
              'Subxid cache per session',
              '64 slots',
              'The 65th subtransaction that writes marks the session as overflowed until the end of the top-level transaction',
            ],
            [
              'Assignment record in WAL',
              'Every 64 subxids of the same transaction',
              'This is how the replica learns about the overflow',
            ],
            [
              'pg_subtrans page',
              '2,048 XIDs in 8 kB',
              'The XID window divided by 2,048 gives the number of pages the lookups will touch',
            ],
            [
              'pg_subtrans cache up to Postgres 16',
              '32 fixed pages, 65,536 XIDs, a single lock',
              'Above that, every page miss takes the SubtransSLRU lock in exclusive mode',
            ],
            [
              'pg_subtrans cache in Postgres 17',
              'subtransaction_buffers: shared_buffers/512, between 16 and 1,024 pages by default',
              'Up to 2.1 million XIDs, with one lock per bank of 16 pages',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The number that decides everything is the window: how many XIDs exist between the xmin of the snapshot and the current XID. The xmin of the snapshot is the XID of the oldest transaction that is still running and has already written. With 920 transactions per second and no old transaction open, the window has a few thousand XIDs, fits in two or three pages, and the pg_subtrans lookup costs a shared lock and a memory read. That is why the importer ran at night without anyone noticing. With an 11-minute transaction open, the window had 607 thousand XIDs, 297 pages for a cache of 32. Every read outside the cache takes the lock in exclusive mode, evicts one page and reads another, and hundreds of sessions do that at the same time.',
        },
        {
          type: 'paragraph',
          value:
            'Only a transaction with an assigned XID counts. A long transaction that only reads holds back vacuum, but it does not widen this window. The export only became part of the story because it wrote a control row before it started reading.',
        },
        { type: 'code', value: subxactCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The pg_stat_get_backend_subxact function exists since Postgres 16 and should be queried on the primary, with a role that has pg_monitor. In earlier versions there is no way to see the cache of a session through SQL: the overflow only shows through its effects, in the wait events and in pg_stat_slru. Since the importer transactions last less than a second, a single query may catch nothing. It is worth sampling every few seconds during the load.',
        },
      ],
    },
    {
      title: 'Why the replica suffers more: the mark that does not go away',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The replica does not have the sessions of the primary. It rebuilds the list of running XIDs from the WAL, without knowing which ones are top-level transactions and which are subtransactions, and builds the snapshots of its queries from that list. When a transaction on the primary accumulates 64 subxids, the primary writes an assignment record to the WAL. When it replays that record, the replica removes those subxids from the list, so it does not grow without bound, and stores the largest of them in a variable called lastOverflowedXid. From then on, every replica snapshot whose xmin is less than or equal to that mark is born suboverflowed.',
        },
        { type: 'diagram', value: flowEn },
        {
          type: 'paragraph',
          value:
            'The asymmetry is in the duration. On the primary, the condition holds only while the transaction that overflowed the cache exists: when the importer was paused at 14:09, the primary snapshots went back to normal right away. On the replica, the condition holds while the xmin is older than the mark, and the replica xmin is the XID of the oldest transaction on the primary. While the export stayed open, every replica query took a suboverflowed snapshot with a window that only grew: 1.2 million XIDs at 14:09, more than 3 million at 14:43, or 1,500 pages competing for a cache of 32. Current Postgres versions reset the mark when it falls behind the oldest running XID, but that does not help while an old transaction is open.',
        },
        { type: 'code', value: windowCode(comments.en) },
        {
          type: 'list',
          items: [
            'Nothing on the replica points to the cause. pg_locks shows no waiting, because SubtransSLRU is an internal lightweight lock, and the transaction holding the xmin is on another server.',
            'It is not a recovery conflict. No query is canceled, and changing max_standby_streaming_delay or hot_standby_feedback changes nothing.',
            'Raising the pool size or max_connections makes it worse: more sessions competing for the same exclusive lock.',
            'Replication lag goes up with it, because the process that replays the WAL needs the same lock to write to pg_subtrans. In the incident, the lag reached 74 seconds.',
            'The primary also pays while the overflowed transaction exists, with the same window. It suffers less because it does short writes by primary key, while the replica reads hundreds of recent rows per query, and recent rows are the ones that fall inside the window.',
          ],
        },
      ],
    },
    {
      title: 'Getting out of the incident and taking the savepoint out of the loop',
      blocks: [
        {
          type: 'paragraph',
          value:
            'During the incident, the action that fixes it is on the primary and has no apparent relation to the symptom. The order matters, because pausing the source of subtransactions relieves the primary and leaves the replica the same.',
        },
        {
          type: 'ordered',
          items: [
            'On the replica, confirm the diagnosis: active sessions on SubtransSLRU and the pg_subtrans blks_read growing in pg_stat_slru.',
            'On the primary, find the oldest transaction with an XID, in pg_stat_activity and in pg_prepared_xacts. That is the one holding the replica xmin.',
            'End that transaction with pg_terminate_backend, or ROLLBACK PREPARED if it is a prepared transaction. The replica recovers as soon as it replays the abort record.',
            'Pause the source of subtransactions, identified with pg_stat_get_backend_subxact, so the mark is not renewed while another long transaction is open.',
            'Check on the replica that blks_read stopped growing and that replication lag is back to normal.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'The permanent fix is to take the subtransaction out of the hot path. In the importer, the savepoint existed so that one bad row would not take down the batch. That guarantee can be kept by handling the common case, the duplicate phone, inside the statement itself, and leaving row-by-row handling only for the batch that actually fails.',
        },
        { type: 'code', value: fixCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'With ON CONFLICT DO NOTHING, the duplicate stops being an error and the whole batch becomes one statement, one implicit transaction and one XID. The rejected rows are the ones that did not come back in RETURNING. If the batch violates another constraint, such as a format CHECK, it is redone row by row with each INSERT in its own transaction: it spends one XID per row in that batch, but no subtransaction. The import of 412 thousand contacts went from 412 thousand XIDs to fewer than a thousand, and the total time dropped from 14 minutes to 50 seconds, because each batch makes one round trip to the database instead of 1,500.',
        },
        { type: 'code', value: fixSqlCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The second half of the fix is the long transaction. The export did not need a write transaction: the control row commits by itself, and the read runs in a READ ONLY transaction, which never gets an XID. Better still is to run that read on a replica dedicated to reports. When the savepoint is truly necessary, for example in a library that cannot be replaced right now, the practical limit is to keep fewer than 64 writing subtransactions per top-level transaction, with batches of 50 instead of 500.',
        },
      ],
    },
    {
      title: 'Monitoring before the cliff',
      blocks: [
        {
          type: 'paragraph',
          value:
            'What makes this problem hard to catch in testing is its cliff shape: below the cache size there is no measurable cost, above it latency goes up by two orders of magnitude. Monitoring has to watch both conditions before they meet: sessions overflowing the cache of 64 and the XID window larger than the pg_subtrans cache.',
        },
        { type: 'code', value: monitorCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The script runs on the primary, because that is where the sessions and the XIDs are. For the replicas, the direct signal is the pg_subtrans blks_read rate in pg_stat_slru. In normal operation it stays close to zero, because the window fits in the cache. Any sustained value above a few dozen per second indicates suboverflowed snapshots with a large window, even before latency shows up on the dashboard.',
        },
        { type: 'code', value: preventCode(comments.en) },
        {
          type: 'list',
          items: [
            'transaction_timeout exists from Postgres 17 on and is the limit that would have ended the export. On Postgres 16, the equivalent is a job that ends transactions with a backend_xid above a defined age.',
            'idle_in_transaction_session_timeout does not catch this case, because the export was active the whole time. It still applies to the forgotten session.',
            'Raising subtransaction_buffers pushes the cliff further away, but does not remove it. It is a margin, not a fix.',
            'In code review, treat a savepoint inside a loop and an EXCEPTION block inside a loop the way you treat a query inside a loop: it is an N+1 of XIDs.',
            'Include the bulk load in the load test together with a write transaction left open for a few minutes. Without both at the same time, the test passes.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does keeping fewer than 64 savepoints per transaction solve it?',
      answer:
        'It solves the cache overflow, which is the trigger of the incident. But the count is per top-level transaction and only includes subtransactions that wrote, which is hard to guarantee when the savepoint comes from an ORM or a function. Every writing subtransaction still consumes an XID, and a row locked with SELECT FOR UPDATE and then changed inside a savepoint creates a MultiXact. The safest path is to take the savepoint out of the hot path and keep it for rare flows.',
    },
    {
      question: 'Does Postgres 17 eliminate the problem?',
      answer:
        'It does not eliminate it, but it moves it much further away. The pg_subtrans cache became configurable with subtransaction_buffers, the default reaches 1,024 pages when shared_buffers is 4 GB or more, and the single lock became one lock per bank of 16 pages. With 1,024 pages the supported window is 2.1 million XIDs. In the incident described here, that would have postponed the cliff from 14:02 to about 14:24, and the export would still have stayed open for another 19 minutes.',
    },
    {
      question: 'How do I know whether the system uses subtransactions if nobody writes SAVEPOINT?',
      answer:
        'Three places. In pg_stat_statements, filter statements that start with SAVEPOINT: ORM nested transactions and drivers with autosave show up there. In the function source in pg_proc, search for blocks with EXCEPTION, which open a subtransaction without issuing SAVEPOINT. And, from Postgres 16 on, sample pg_stat_get_backend_subxact on the primary during bulk loads: any session with subxact_count close to 64 deserves investigation.',
    },
  ],
  conclusion: {
    title: 'The savepoint is cheap on the primary and expensive on the replica',
    description:
      'Subtransactions are not a forbidden feature, but they have a limit that shows up in no query plan: 64 per transaction. Going past it makes every snapshot look up pg_subtrans, and the cost of that lookup depends on a second thing, the age of the oldest write transaction. On the replica, the overflow mark lasts until that transaction ends, even if the loop is already over. That is why the incident seems to have no cause: the symptom is on one server, the two halves of the cause are on another, and pausing the obvious half does not fix it. Replace the savepoint per row with one statement per batch, do not leave a write transaction open to do a long read, and monitor the subxid cache and the XID window on the primary.',
    cta: 'Want to review where your system opens subtransactions and what keeps write transactions open before the two meet in production?',
  },
  related: [
    {
      label: 'The long transaction nobody closes: idle in transaction holding back vacuum, locks and connections',
      to: '/blog/transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao',
    },
    {
      label: 'The lagging read replica: when users save and do not see what they just saved',
      to: '/blog/replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou',
    },
    {
      label: 'Observability and Reliability',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const es = {
  intro:
    'A las 14:02 de un martes, las dos réplicas de lectura de una plataforma de atención por WhatsApp empezaron a responder el listado de conversaciones en 3,8 segundos, frente a los 22 ms de siempre. El primario casi no lo notó. En las réplicas no había ningún lock esperando en pg_locks, la replicación tenía pocos segundos de atraso, el disco estaba ocioso y ninguna consulta había cambiado de plan. Lo que había eran 171 conexiones detenidas en el mismo evento de espera, SubtransSLRU. La causa estaba en el primario y tenía dos mitades que, por separado, nunca habían dado problemas: un importador de contactos que abría un SAVEPOINT por fila, 500 por transacción, y una exportación mensual que mantenía una transacción de escritura abierta desde hacía 11 minutos. Este artículo explica qué es una subtransacción y dónde nace sin que nadie la pida, la caché de 64 posiciones que tiene cada sesión y qué pasa en la número 65, por qué la réplica sigue lenta después de que el bucle termina, cómo salir del incidente y cómo sacar el savepoint del bucle sin perder el manejo de errores por fila.',
  sections: [
    {
      title: 'La tarde en que la réplica se trabó y el primario no',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La base era un Postgres 16 con un primario y dos réplicas en hot standby, que atendían toda la lectura del panel de atención. En horario comercial el primario confirmaba cerca de 920 transacciones de escritura por segundo. El importador de contactos existía desde hacía más de un año y ya había corrido decenas de veces, casi siempre de noche, sin que nadie lo notara. Esa tarde, lo primero que miró la guardia en la réplica fueron los eventos de espera.',
        },
        { type: 'code', value: waitCode(comments.es) },
        {
          type: 'list',
          items: [
            '13:51: la exportación mensual de mensajes abre una transacción en el primario, graba una fila en la tabla exportacoes y empieza a leer los mensajes del mes. Por haber escrito, la transacción recibe un XID. Va a quedar abierta 52 minutos.',
            '14:02: un cliente sube un archivo con 412 mil contactos. El importador procesa lotes de 500 filas con un SAVEPOINT por fila. En segundos, el p95 del listado de conversaciones en las réplicas pasa de 22 ms a 3,8 s, el pool de lectura se agota y la API empieza a devolver 503. En el primario, el p95 de las escrituras sube de 6 ms a 19 ms.',
            '14:09: alguien relaciona el inicio del problema con el importador y pausa la cola. El primario vuelve a la normalidad en segundos. Las réplicas siguen exactamente igual.',
            '14:43: la exportación se termina con pg_terminate_backend. Las réplicas vuelven a 22 ms en menos de diez segundos.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Fueron 41 minutos de lectura degradada. El tramo que orienta el diagnóstico es el que va de las 14:09 a las 14:43: la causa aparente ya se había detenido y la réplica seguía lenta, con las mismas conexiones en el mismo evento de espera. Reiniciar el pool, matar consultas en la réplica y aumentar el número de conexiones no cambió nada. Para entender por qué, hay que ver lo que una subtransacción deja atrás.',
        },
      ],
    },
    {
      title: 'Qué es una subtransacción y dónde nace sin que nadie la pida',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Un SAVEPOINT abre una subtransacción: un tramo de la transacción que se puede deshacer por separado. Mientras solo lee, no cuesta casi nada. Cuando escribe, recibe un XID propio, el subxid, tomado del mismo contador de 32 bits de las transacciones comunes. Las filas que graba quedan marcadas con ese subxid, y Postgres necesita saber a qué transacción principal pertenece para decidir si la fila es visible. Esa relación se guarda en pg_subtrans: 4 bytes por XID, con el XID del padre. RELEASE SAVEPOINT no devuelve nada de eso. Solo cierra el nombre del savepoint; el subxid sigue perteneciendo a la transacción hasta el COMMIT final.',
        },
        { type: 'code', value: loopCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El bucle parece razonable: un contacto con teléfono duplicado o inválido no tumba a los otros 499. El costo es que cada lote consume 501 XIDs en lugar de uno. La importación de 412 mil contactos gastó 412 mil XIDs más de los que necesitaba, lo que por sí solo acelera el reloj del wraparound. Y este patrón rara vez está escrito de forma tan explícita. En la mayoría de los sistemas, la subtransacción viene de una capa por debajo del código que el equipo lee.',
        },
        {
          type: 'table',
          columns: ['Origen', 'Cómo nace la subtransacción', 'Dónde buscar'],
          rows: [
            [
              'SAVEPOINT explícito',
              'Una por cada comando SAVEPOINT; recibe XID en la primera sentencia que escribe',
              'pg_stat_statements, filtrando sentencias que empiezan con SAVEPOINT',
            ],
            [
              'Transacción anidada de ORM',
              'Rails transaction(requires_new: true), Django atomic() anidado, SQLAlchemy begin_nested() y Knex trx.transaction() emiten SAVEPOINT',
              'El mismo filtro; el nombre del savepoint suele identificar la biblioteca',
            ],
            [
              'Bloque BEGIN ... EXCEPTION en PL/pgSQL',
              'Una subtransacción en cada entrada al bloque, incluso dentro de bucles y de triggers',
              'No aparece como SAVEPOINT; busque EXCEPTION en el código de las funciones en pg_proc',
            ],
            [
              'Driver o cliente',
              'pgjdbc con autosave=always abre un savepoint antes de cada sentencia; psql con ON_ERROR_ROLLBACK hace lo mismo',
              'Cadena de conexión y configuración del cliente',
            ],
          ],
        },
        { type: 'code', value: plpgsqlCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Una función así, llamada por un job o por un trigger de fila, produce exactamente el mismo efecto que el bucle en Node.js. La diferencia es que nadie encuentra la palabra SAVEPOINT en ningún lado, y la investigación suele detenerse en el código de la aplicación.',
        },
      ],
    },
    {
      title: 'La caché de 64 y el snapshot que se desborda',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Para armar un snapshot, Postgres necesita la lista de transacciones en curso, y eso incluye las subtransacciones. Cada sesión mantiene, en la memoria compartida, una caché con hasta 64 subxids de su transacción actual. Mientras todas las sesiones caben en ese límite, el snapshot copia los subxids y resuelve la visibilidad entera en memoria. En la subtransacción número 65 con escritura, la sesión queda marcada como overflowed y sigue así hasta que termina la transacción principal. Todo snapshot tomado mientras exista una sesión en ese estado nace con la marca suboverflowed, en cualquier conexión, incluso en las que nunca usaron savepoint.',
        },
        {
          type: 'paragraph',
          value:
            'Un snapshot suboverflowed ya no sabe qué XIDs son subtransacciones de quién. Para cada fila cuyo xmin o xmax esté entre el xmin y el xmax del snapshot, tiene que consultar pg_subtrans y subir hasta la transacción principal antes de decidir la visibilidad. Los hint bits no evitan esa consulta, porque ocurre antes. El pg_subtrans se lee a través de una caché pequeña y antigua, del tipo SLRU, y es el tamaño de esa caché el que define dónde queda el precipicio.',
        },
        {
          type: 'table',
          columns: ['Elemento', 'Valor', 'Consecuencia'],
          rows: [
            [
              'Caché de subxids por sesión',
              '64 posiciones',
              'La subtransacción número 65 con escritura marca la sesión como overflowed hasta el fin de la transacción principal',
            ],
            [
              'Registro de asignación en el WAL',
              'Cada 64 subxids de la misma transacción',
              'Es por él que la réplica se entera del desborde',
            ],
            [
              'Página del pg_subtrans',
              '2.048 XIDs en 8 kB',
              'La ventana de XIDs dividida por 2.048 da el número de páginas que van a tocar las consultas',
            ],
            [
              'Caché del pg_subtrans hasta Postgres 16',
              '32 páginas fijas, 65.536 XIDs, un único lock',
              'Por encima de eso, cada fallo de página toma el lock SubtransSLRU en modo exclusivo',
            ],
            [
              'Caché del pg_subtrans en Postgres 17',
              'subtransaction_buffers: shared_buffers/512, entre 16 y 1.024 páginas por defecto',
              'Hasta 2,1 millones de XIDs, con un lock por banco de 16 páginas',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La cuenta que lo decide todo es la ventana: cuántos XIDs hay entre el xmin del snapshot y el XID actual. El xmin del snapshot es el XID de la transacción más antigua que sigue en curso y que ya escribió. Con 920 transacciones por segundo y ninguna transacción vieja abierta, la ventana tiene unos pocos miles de XIDs, cabe en dos o tres páginas, y la consulta al pg_subtrans cuesta un lock compartido y una lectura en memoria. Por eso el importador corría de noche sin que nadie lo notara. Con una transacción de 11 minutos abierta, la ventana tenía 607 mil XIDs, 297 páginas para una caché de 32. Cada lectura fuera de la caché toma el lock en modo exclusivo, descarta una página y lee otra, y cientos de sesiones lo hacen al mismo tiempo.',
        },
        {
          type: 'paragraph',
          value:
            'Solo cuenta la transacción que tiene XID asignado. Una transacción larga que solo lee retiene el vacuum, pero no agranda esta ventana. La exportación solo entró en la historia porque grababa una fila de control antes de empezar a leer.',
        },
        { type: 'code', value: subxactCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'La función pg_stat_get_backend_subxact existe desde Postgres 16 y debe consultarse en el primario, con un rol que tenga pg_monitor. En versiones anteriores no hay forma de ver la caché de una sesión por SQL: el desborde solo aparece por sus efectos, en los eventos de espera y en pg_stat_slru. Como las transacciones del importador duran menos de un segundo, una consulta aislada puede no atrapar nada. Conviene muestrear cada pocos segundos durante la carga.',
        },
      ],
    },
    {
      title: 'Por qué la réplica sufre más: la marca que no desaparece',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La réplica no tiene las sesiones del primario. Reconstruye la lista de XIDs en curso a partir del WAL, sin saber cuáles son transacciones principales y cuáles son subtransacciones, y arma los snapshots de sus consultas a partir de esa lista. Cuando una transacción del primario acumula 64 subxids, el primario graba en el WAL un registro de asignación. Al reaplicar ese registro, la réplica quita esos subxids de la lista, para que no crezca sin límite, y anota el mayor de ellos en una variable llamada lastOverflowedXid. A partir de ahí, todo snapshot de la réplica cuyo xmin sea menor o igual a esa marca nace suboverflowed.',
        },
        { type: 'diagram', value: flowEs },
        {
          type: 'paragraph',
          value:
            'La asimetría está en la duración. En el primario, la condición vale solo mientras existe la transacción que desbordó la caché: cuando el importador se pausó a las 14:09, los snapshots del primario volvieron a la normalidad en el acto. En la réplica, la condición vale mientras el xmin sea más antiguo que la marca, y el xmin de la réplica es el XID de la transacción más antigua del primario. Mientras la exportación siguió abierta, cada consulta de la réplica tomó un snapshot suboverflowed con una ventana que solo crecía: 1,2 millones de XIDs a las 14:09, más de 3 millones a las 14:43, o 1.500 páginas disputando una caché de 32. Las versiones actuales de Postgres reinician la marca cuando queda por detrás del XID más antiguo en curso, pero eso no ayuda mientras haya una transacción antigua abierta.',
        },
        { type: 'code', value: windowCode(comments.es) },
        {
          type: 'list',
          items: [
            'Nada en la réplica apunta a la causa. pg_locks no muestra espera, porque SubtransSLRU es un lock liviano interno, y la transacción que retiene el xmin está en otro servidor.',
            'No es un conflicto de recuperación. Ninguna consulta se cancela, y tocar max_standby_streaming_delay o hot_standby_feedback no cambia nada.',
            'Aumentar el pool o max_connections lo empeora: son más sesiones disputando el mismo lock exclusivo.',
            'El atraso de replicación sube a la par, porque el proceso que reaplica el WAL necesita el mismo lock para escribir en el pg_subtrans. En el incidente, el atraso llegó a 74 segundos.',
            'El primario también paga mientras existe la transacción desbordada, con la misma ventana. Sufre menos porque hace escrituras cortas por clave primaria, mientras que la réplica lee cientos de filas recientes por consulta, y son las filas recientes las que caen dentro de la ventana.',
          ],
        },
      ],
    },
    {
      title: 'Salir del incidente y sacar el savepoint del bucle',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Durante el incidente, la acción que lo resuelve está en el primario y no tiene relación aparente con el síntoma. El orden importa, porque pausar el origen de las subtransacciones alivia al primario y deja a la réplica igual.',
        },
        {
          type: 'ordered',
          items: [
            'En la réplica, confirmar el diagnóstico: sesiones activas en SubtransSLRU y el blks_read del pg_subtrans creciendo en pg_stat_slru.',
            'En el primario, encontrar la transacción con XID más antigua, en pg_stat_activity y en pg_prepared_xacts. Es la que retiene el xmin de la réplica.',
            'Terminar esa transacción con pg_terminate_backend, o con ROLLBACK PREPARED si es una transacción preparada. La réplica se recupera en cuanto reaplica el registro de abort.',
            'Pausar el origen de las subtransacciones, identificado con pg_stat_get_backend_subxact, para que la marca no se renueve mientras haya otra transacción larga abierta.',
            'Verificar en la réplica que blks_read dejó de crecer y que el atraso de replicación volvió a la normalidad.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'La corrección definitiva es sacar la subtransacción del camino caliente. En el importador, el savepoint existía para que una fila mala no tumbara el lote. Esa garantía se puede mantener tratando el caso común, el teléfono duplicado, dentro de la propia sentencia, y dejando el manejo fila por fila solo para el lote que realmente falle.',
        },
        { type: 'code', value: fixCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Con ON CONFLICT DO NOTHING, el duplicado deja de ser un error y el lote entero pasa a ser una sentencia, una transacción implícita y un XID. Las filas rechazadas son las que no volvieron en el RETURNING. Si el lote viola otra restricción, como un CHECK de formato, se rehace fila por fila con cada INSERT en su propia transacción: gasta un XID por fila en ese lote, pero ninguna subtransacción. La importación de 412 mil contactos pasó de 412 mil XIDs a menos de mil, y el tiempo total bajó de 14 minutos a 50 segundos, porque cada lote hace un viaje a la base en lugar de 1.500.',
        },
        { type: 'code', value: fixSqlCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'La segunda mitad de la corrección es la transacción larga. La exportación no necesitaba una transacción de escritura: la fila de control confirma sola, y la lectura corre en una transacción READ ONLY, que nunca recibe XID. Mejor todavía es correr esa lectura en una réplica dedicada a reportes. Cuando el savepoint sea realmente necesario, por ejemplo en una biblioteca que no se puede cambiar ahora, el límite práctico es mantener menos de 64 subtransacciones con escritura por transacción principal, con lotes de 50 en lugar de 500.',
        },
      ],
    },
    {
      title: 'Monitorear antes del precipicio',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Lo que hace que este problema sea difícil de atrapar en pruebas es su forma de precipicio: por debajo del tamaño de la caché no hay costo medible, por encima la latencia sube dos órdenes de magnitud. El monitoreo tiene que mirar las dos condiciones antes de que se encuentren: sesiones que desbordan la caché de 64 y la ventana de XIDs mayor que la caché del pg_subtrans.',
        },
        { type: 'code', value: monitorCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El script corre en el primario, porque ahí están las sesiones y los XIDs. Para las réplicas, la señal directa es la tasa de blks_read del pg_subtrans en pg_stat_slru. En operación normal se mantiene cerca de cero, porque la ventana cabe en la caché. Cualquier valor sostenido por encima de unas decenas por segundo indica snapshots suboverflowed con una ventana grande, incluso antes de que la latencia aparezca en el panel.',
        },
        { type: 'code', value: preventCode(comments.es) },
        {
          type: 'list',
          items: [
            'transaction_timeout existe a partir de Postgres 17 y es el límite que habría terminado la exportación. En Postgres 16, el equivalente es un job que termina las transacciones con backend_xid por encima de una edad definida.',
            'idle_in_transaction_session_timeout no atrapa este caso, porque la exportación estuvo activa todo el tiempo. Sigue valiendo para la sesión olvidada.',
            'Aumentar subtransaction_buffers aleja el precipicio, pero no lo elimina. Sirve como margen, no como corrección.',
            'En la revisión de código, trate el savepoint dentro de un bucle y el bloque EXCEPTION dentro de un bucle como trata una consulta dentro de un bucle: es un N+1 de XIDs.',
            'Incluya la carga masiva en la prueba de carga junto con una transacción de escritura abierta durante unos minutos. Sin las dos al mismo tiempo, la prueba pasa.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Mantener menos de 64 savepoints por transacción lo resuelve?',
      answer:
        'Resuelve el desborde de la caché, que es el disparador del incidente. Pero la cuenta es por transacción principal y solo incluye las subtransacciones que escribieron, algo difícil de garantizar cuando el savepoint viene de un ORM o de una función. Cada subtransacción con escritura sigue consumiendo un XID, y una fila bloqueada con SELECT FOR UPDATE y luego modificada dentro de un savepoint crea un MultiXact. El camino más seguro es sacar el savepoint del camino caliente y dejarlo para flujos poco frecuentes.',
    },
    {
      question: '¿Postgres 17 elimina el problema?',
      answer:
        'No lo elimina, pero lo aleja bastante. La caché del pg_subtrans pasó a ser configurable con subtransaction_buffers, el valor por defecto llega a 1.024 páginas cuando shared_buffers tiene 4 GB o más, y el lock único pasó a ser un lock por banco de 16 páginas. Con 1.024 páginas la ventana soportada es de 2,1 millones de XIDs. En el incidente descrito, eso habría postergado el precipicio de las 14:02 a cerca de las 14:24, y la exportación todavía habría quedado abierta 19 minutos más.',
    },
    {
      question: '¿Cómo saber si el sistema usa subtransacciones si nadie escribe SAVEPOINT?',
      answer:
        'Tres lugares. En pg_stat_statements, filtre las sentencias que empiezan con SAVEPOINT: las transacciones anidadas de ORM y los drivers con autosave aparecen ahí. En el código de las funciones en pg_proc, busque bloques con EXCEPTION, que abren una subtransacción sin emitir SAVEPOINT. Y, a partir de Postgres 16, muestree pg_stat_get_backend_subxact en el primario durante las cargas masivas: cualquier sesión con subxact_count cerca de 64 merece investigación.',
    },
  ],
  conclusion: {
    title: 'El savepoint es barato en el primario y caro en la réplica',
    description:
      'La subtransacción no es un recurso prohibido, pero tiene un límite que no aparece en ningún plan de consulta: 64 por transacción. Pasarlo hace que todo snapshot consulte el pg_subtrans, y el costo de esa consulta depende de una segunda cosa, la edad de la transacción de escritura más antigua. En la réplica, la marca del desborde dura hasta que esa transacción termina, aunque el bucle ya haya acabado. Por eso el incidente parece no tener causa: el síntoma está en un servidor, las dos mitades de la causa están en otro, y pausar la mitad obvia no lo resuelve. Cambie el savepoint por fila por una sentencia por lote, no deje una transacción de escritura abierta para hacer una lectura larga y monitoree la caché de subxids y la ventana de XIDs en el primario.',
    cta: '¿Quiere revisar dónde abre subtransacciones su sistema y qué mantiene abiertas las transacciones de escritura antes de que las dos cosas se encuentren en producción?',
  },
  related: [
    {
      label: 'La transacción larga que nadie cierra: idle in transaction que retiene vacuum, locks y conexiones',
      to: '/blog/transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao',
    },
    {
      label: 'Réplica de lectura atrasada: cuándo el usuario guarda y no ve lo que acaba de guardar',
      to: '/blog/replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou',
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
