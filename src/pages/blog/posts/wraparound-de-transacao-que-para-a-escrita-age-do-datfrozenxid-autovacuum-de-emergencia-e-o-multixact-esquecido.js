// Conteudo do artigo: wraparound de transacao que para a escrita. Como o contador de 32 bits do
// Postgres obriga o congelamento de linhas, por que o autovacuum de emergencia nao avanca quando algo
// segura o horizonte, o segundo relogio dos MultiXacts e a ordem certa para sair da parada.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    l1: 'Log do primário nas três semanas antes da parada (linhas quebradas para leitura)',
    l2: '... mais 40 execuções iguais na mesma tabela, sem congelar nada',
    d1: 'Idade de cada banco nos dois relógios.',
    d2: 'As tabelas que seguram o datfrozenxid, em percentual do gatilho de emergência.',
    d3: 'Espaço de membros de MultiXact. Exige superusuário ou GRANT EXECUTE em pg_ls_dir e pg_stat_file.',
    h1: 'Sessões: transação longa, idle in transaction e consultas de horas.',
    h2: 'Transações preparadas (two-phase commit) que ninguém concluiu.',
    h3: 'Slots de replicação: xmin segura tudo, catalog_xmin segura o catálogo.',
    h4: 'Réplicas com hot_standby_feedback: o xmin delas vale no primário.',
    h5: 'Tabelas temporárias: o autovacuum não processa, só a própria sessão.',
    x1: 'Sessão A: insere uma mensagem. A FK trava a conversa 42 com FOR KEY SHARE.',
    x2: 'Sessão B, ao mesmo tempo: atualiza a mesma conversa.',
    x3: 'Não bloqueia, porque FOR NO KEY UPDATE convive com FOR KEY SHARE. Mas o xmax da linha precisa registrar as duas transações: nasce um MultiXact.',
    x4: 'Medido antes e depois de repetir o par acima: a idade sobe um por MultiXact criado.',
    y1: 'O carimbo sai da linha que a FK trava.',
    y2: 'Nenhuma FK aponta para esta tabela, então ninguém trava estas linhas com FOR KEY SHARE.',
    r1: '1. Quem segura o horizonte. Rodar antes de qualquer VACUUM.',
    r2: '2. Soltar, conectado ao banco da coluna database.',
    r3: '3. Vacuum iniciado antes do passo 2 usa o corte antigo e não vai avançar nada.',
    r4: '4. Tabelas mais velhas primeiro, em paralelo, sem esperar lock de quem já está trabalhando.',
    r5: '5. Confirmar que a idade caiu.',
    p1: 'Nenhuma transação esquecida aberta (transaction_timeout existe desde o Postgres 17).',
    p2: 'Two-phase commit desligado onde ninguém usa. Vale no próximo reinício.',
    p3: 'A tabela grande congela antes e em pedaços menores.',
    n1: 'verificar-wraparound.mjs: roda a cada 5 minutos; código 1 é alerta, 2 é página.',
    n2: 'XID e MultiXact dão a volta em 2^31; a parada vem poucos milhões antes.',
    n3: 'Algo segurando o horizonte por mais de 100 milhões de XIDs já é incidente.',
  },
  en: {
    l1: 'Primary log over the three weeks before the stop (lines wrapped for reading)',
    l2: '... 40 more identical runs on the same table, freezing nothing',
    d1: 'Age of each database on both clocks.',
    d2: 'The tables holding datfrozenxid back, as a percentage of the emergency trigger.',
    d3: 'MultiXact member space. Needs superuser or GRANT EXECUTE on pg_ls_dir and pg_stat_file.',
    h1: 'Sessions: long transactions, idle in transaction and queries that run for hours.',
    h2: 'Prepared transactions (two-phase commit) that nobody finished.',
    h3: 'Replication slots: xmin holds everything, catalog_xmin holds the catalog.',
    h4: 'Replicas with hot_standby_feedback: their xmin counts on the primary.',
    h5: 'Temporary tables: autovacuum does not process them, only the owning session can.',
    x1: 'Session A: inserts a message. The FK locks conversation 42 with FOR KEY SHARE.',
    x2: 'Session B, at the same time: updates the same conversation.',
    x3: 'It does not block, because FOR NO KEY UPDATE coexists with FOR KEY SHARE. But the row xmax has to record both transactions: a MultiXact is born.',
    x4: 'Measured before and after repeating the pair above: the age goes up by one per MultiXact created.',
    y1: 'The timestamp moves out of the row the FK locks.',
    y2: 'No FK points to this table, so nobody locks these rows with FOR KEY SHARE.',
    r1: '1. Who holds the horizon. Run this before any VACUUM.',
    r2: '2. Release it, connected to the database in the database column.',
    r3: '3. A vacuum started before step 2 uses the old cutoff and will not advance anything.',
    r4: '4. Oldest tables first, in parallel, without waiting on locks held by workers already busy.',
    r5: '5. Confirm the age went down.',
    p1: 'No forgotten open transaction (transaction_timeout exists since Postgres 17).',
    p2: 'Two-phase commit off where nobody uses it. Takes effect on the next restart.',
    p3: 'The large table freezes earlier and in smaller chunks.',
    n1: 'verificar-wraparound.mjs: runs every 5 minutes; exit code 1 is a warning, 2 is a page.',
    n2: 'XID and MultiXact wrap around at 2^31; the stop comes a few million earlier.',
    n3: 'Anything holding the horizon for more than 100 million XIDs is already an incident.',
  },
  es: {
    l1: 'Log del primario en las tres semanas antes de la parada (líneas cortadas para la lectura)',
    l2: '... 40 ejecuciones iguales más en la misma tabla, sin congelar nada',
    d1: 'Edad de cada base en los dos relojes.',
    d2: 'Las tablas que retienen el datfrozenxid, en porcentaje del disparador de emergencia.',
    d3: 'Espacio de miembros de MultiXact. Exige superusuario o GRANT EXECUTE en pg_ls_dir y pg_stat_file.',
    h1: 'Sesiones: transacción larga, idle in transaction y consultas de horas.',
    h2: 'Transacciones preparadas (two-phase commit) que nadie concluyó.',
    h3: 'Slots de replicación: xmin retiene todo, catalog_xmin retiene el catálogo.',
    h4: 'Réplicas con hot_standby_feedback: su xmin vale en el primario.',
    h5: 'Tablas temporales: el autovacuum no las procesa, solo la propia sesión.',
    x1: 'Sesión A: inserta un mensaje. La FK bloquea la conversación 42 con FOR KEY SHARE.',
    x2: 'Sesión B, al mismo tiempo: actualiza la misma conversación.',
    x3: 'No se bloquea, porque FOR NO KEY UPDATE convive con FOR KEY SHARE. Pero el xmax de la fila tiene que registrar las dos transacciones: nace un MultiXact.',
    x4: 'Medido antes y después de repetir el par anterior: la edad sube uno por MultiXact creado.',
    y1: 'La marca de tiempo sale de la fila que la FK bloquea.',
    y2: 'Ninguna FK apunta a esta tabla, así que nadie bloquea estas filas con FOR KEY SHARE.',
    r1: '1. Quién retiene el horizonte. Ejecutar antes de cualquier VACUUM.',
    r2: '2. Liberarlo, conectado a la base de la columna database.',
    r3: '3. Un vacuum iniciado antes del paso 2 usa el corte antiguo y no va a avanzar nada.',
    r4: '4. Tablas más viejas primero, en paralelo, sin esperar el lock de quien ya está trabajando.',
    r5: '5. Confirmar que la edad bajó.',
    p1: 'Ninguna transacción olvidada abierta (transaction_timeout existe desde Postgres 17).',
    p2: 'Two-phase commit desactivado donde nadie lo usa. Vale en el próximo reinicio.',
    p3: 'La tabla grande se congela antes y en partes más pequeñas.',
    n1: 'verificar-wraparound.mjs: corre cada 5 minutos; código 1 es alerta, 2 es guardia.',
    n2: 'XID y MultiXact dan la vuelta en 2^31; la parada llega unos millones antes.',
    n3: 'Algo que retenga el horizonte por más de 100 millones de XIDs ya es incidente.',
  },
};

const logCode = (c) => `# ${c.l1}
2026-11-02 07:48:13 LOG:  automatic aggressive vacuum to prevent wraparound
                          of table "atendimento.public.mensagens": index scans: 1
        pages: 0 removed, 224873190 remain, 19203418 scanned (8.54% of total)
        removable cutoff: 3561208114, which was 196402711 XIDs old when operation ended
        frozen: 0 pages from table (0.00% of total) had 0 tuples frozen
# ${c.l2}
2026-11-17 09:31:05 WARNING:  bypassing nonessential maintenance of table
                          "atendimento.public.mensagens" as a failsafe after 0 index scans
2026-11-22 18:21:40 WARNING:  database "atendimento" must be vacuumed within 39985212 transactions
2026-11-23 03:40:17 ERROR:  database is not accepting commands that assign new transaction IDs
                          to avoid wraparound data loss in database "atendimento"
2026-11-23 03:40:17 HINT:  Execute a database-wide VACUUM in that database.`;

const diagnosisCode = (c) => `-- ${c.d1}
SELECT datname,
       age(datfrozenxid)    AS idade_xid,
       mxid_age(datminmxid) AS idade_mxid
  FROM pg_database
 ORDER BY age(datfrozenxid) DESC;

-- ${c.d2}
SELECT c.oid::regclass                                     AS tabela,
       c.relkind,
       age(c.relfrozenxid)                                 AS idade_xid,
       mxid_age(c.relminmxid)                              AS idade_mxid,
       round(100.0 * age(c.relfrozenxid)
             / current_setting('autovacuum_freeze_max_age')::int, 1) AS pct_xid,
       round(100.0 * mxid_age(c.relminmxid)
             / current_setting('autovacuum_multixact_freeze_max_age')::int, 1) AS pct_mxid,
       pg_size_pretty(pg_table_size(c.oid))                AS tamanho
  FROM pg_class c
 WHERE c.relkind IN ('r', 'm', 't')
 ORDER BY age(c.relfrozenxid) DESC
 LIMIT 15;

-- ${c.d3}
SELECT pg_size_pretty(sum((pg_stat_file('pg_multixact/members/' || f)).size)) AS membros
  FROM pg_ls_dir('pg_multixact/members') AS f;`;

const horizonCode = (c) => `-- ${c.h1}
SELECT pid, datname, usename, application_name, state,
       age(backend_xmin)  AS idade_xmin,
       now() - xact_start AS duracao
  FROM pg_stat_activity
 WHERE backend_xmin IS NOT NULL
 ORDER BY age(backend_xmin) DESC
 LIMIT 5;

-- ${c.h2}
SELECT gid, database, owner, prepared, age(transaction) AS idade
  FROM pg_prepared_xacts
 ORDER BY age(transaction) DESC;

-- ${c.h3}
SELECT slot_name, slot_type, database, active,
       age(xmin)         AS idade_xmin,
       age(catalog_xmin) AS idade_catalog_xmin
  FROM pg_replication_slots
 ORDER BY greatest(age(xmin), age(catalog_xmin)) DESC NULLS LAST;

-- ${c.h4}
SELECT application_name, client_addr, age(backend_xmin) AS idade_xmin
  FROM pg_stat_replication
 WHERE backend_xmin IS NOT NULL;

-- ${c.h5}
SELECT n.nspname, c.relname, age(c.relfrozenxid) AS idade_xid
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
 WHERE c.relpersistence = 't' AND c.relkind = 'r'
 ORDER BY age(c.relfrozenxid) DESC;`;

const multixactCode = (c) => `-- ${c.x1}
BEGIN;
INSERT INTO mensagens (conversa_id, corpo) VALUES (42, 'oi');

-- ${c.x2}
BEGIN;
UPDATE conversas SET ultima_mensagem_em = now() WHERE id = 42;
-- ${c.x3}

-- ${c.x4}
SELECT mxid_age(datminmxid)
  FROM pg_database
 WHERE datname = current_database();`;

const fixCode = (c) => `-- ${c.y1}
CREATE TABLE conversa_atividade (
  conversa_id        bigint      PRIMARY KEY,
  ultima_mensagem_em timestamptz NOT NULL
);
-- ${c.y2}

INSERT INTO conversa_atividade AS a (conversa_id, ultima_mensagem_em)
VALUES ($1, now())
ON CONFLICT (conversa_id) DO UPDATE
   SET ultima_mensagem_em = excluded.ultima_mensagem_em
 WHERE a.ultima_mensagem_em < excluded.ultima_mensagem_em;`;

const runbookCode = (c) => `-- ${c.r1}
SELECT gid, database, owner, prepared, age(transaction) AS idade
  FROM pg_prepared_xacts;
--  gid                   | database    | owner    | prepared               | idade
--  pagto-7f3a91c2-commit | atendimento | cobranca | 2026-10-31 11:02:44-03 | 2144480117

-- ${c.r2}
ROLLBACK PREPARED 'pagto-7f3a91c2-commit';

-- ${c.r3}
SELECT p.pid, p.relid::regclass AS tabela, p.phase, a.xact_start
  FROM pg_stat_progress_vacuum p
  JOIN pg_stat_activity a USING (pid);

SELECT pg_cancel_backend(pid)
  FROM pg_stat_activity
 WHERE backend_type = 'autovacuum worker'
   AND xact_start < now() - interval '1 minute';

# ${c.r4}
vacuumdb --dbname=atendimento --min-xid-age=1500000000 \\
         --no-index-cleanup --skip-locked --jobs=6 --verbose

-- ${c.r5}
SELECT datname, age(datfrozenxid), mxid_age(datminmxid)
  FROM pg_database
 ORDER BY 2 DESC;`;

const preventCode = (c) => `-- ${c.p1}
ALTER ROLE app_atendimento SET idle_in_transaction_session_timeout = '5min';
ALTER ROLE app_atendimento SET transaction_timeout = '10min';
ALTER ROLE bi_leitura      SET transaction_timeout = '2h';

-- ${c.p2}
ALTER SYSTEM SET max_prepared_transactions = 0;

-- ${c.p3}
ALTER TABLE mensagens SET (
  autovacuum_freeze_max_age           = 100000000,
  autovacuum_multixact_freeze_max_age = 200000000,
  autovacuum_vacuum_cost_limit        = 2000
);`;

const monitorCode = (c) => `// ${c.n1}
import pg from 'pg';

const VOLTA = 2 ** 31; // ${c.n2}
const ALERTA = 0.5;
const CRITICO = 0.75;
const HORIZONTE_MAXIMO = 100_000_000; // ${c.n3}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  const { rows: bancos } = await client.query(\`
    SELECT datname,
           age(datfrozenxid)    AS idade_xid,
           mxid_age(datminmxid) AS idade_mxid
      FROM pg_database\`);

  const { rows: [{ idade_horizonte }] } = await client.query(\`
    SELECT greatest(
             (SELECT max(age(backend_xmin)) FROM pg_stat_activity),
             (SELECT max(age(transaction))  FROM pg_prepared_xacts),
             (SELECT max(greatest(age(xmin), age(catalog_xmin)))
                FROM pg_replication_slots)
           ) AS idade_horizonte\`);

  let pior = 0;
  for (const banco of bancos) {
    const fracao = Math.max(banco.idade_xid, banco.idade_mxid) / VOLTA;
    pior = Math.max(pior, fracao);
    console.log(JSON.stringify({ ...banco, fracao: Number(fracao.toFixed(3)) }));
  }
  console.log(JSON.stringify({ idade_horizonte }));

  if (pior >= CRITICO) process.exitCode = 2;
  else if (pior >= ALERTA || (idade_horizonte ?? 0) > HORIZONTE_MAXIMO) process.exitCode = 1;
} finally {
  await client.end();
}`;

const horizonPt = `XID atual
  |
  |  horizonte de limpeza = o mais antigo entre
  |    - backend_xmin de cada sessão (transação longa, idle in transaction)
  |    - transação preparada em pg_prepared_xacts        <-- 2,14 bilhões de XIDs atrás
  |    - xmin e catalog_xmin dos slots de replicação
  |    - backend_xmin das réplicas com hot_standby_feedback
  |
  +-> o vacuum só congela linhas mais velhas que o horizonte
        +-> relfrozenxid da tabela não avança, mesmo com o vacuum rodando sem parar
              +-> datfrozenxid do banco não avança
                    +-> a idade sobe uma unidade por transação que escreve
                          +-> aviso a 40 milhões do limite, parada a 3 milhões`;

const horizonEn = `current XID
  |
  |  cleanup horizon = the oldest of
  |    - backend_xmin of each session (long transaction, idle in transaction)
  |    - prepared transaction in pg_prepared_xacts       <-- 2.14 billion XIDs ago
  |    - xmin and catalog_xmin of replication slots
  |    - backend_xmin of replicas with hot_standby_feedback
  |
  +-> vacuum only freezes rows older than the horizon
        +-> the table relfrozenxid does not advance, even with vacuum running nonstop
              +-> the database datfrozenxid does not advance
                    +-> the age goes up by one for every writing transaction
                          +-> warning at 40 million from the limit, stop at 3 million`;

const horizonEs = `XID actual
  |
  |  horizonte de limpieza = el más antiguo entre
  |    - backend_xmin de cada sesión (transacción larga, idle in transaction)
  |    - transacción preparada en pg_prepared_xacts      <-- 2,14 mil millones de XIDs atrás
  |    - xmin y catalog_xmin de los slots de replicación
  |    - backend_xmin de las réplicas con hot_standby_feedback
  |
  +-> el vacuum solo congela filas más viejas que el horizonte
        +-> el relfrozenxid de la tabla no avanza, aunque el vacuum corra sin parar
              +-> el datfrozenxid de la base no avanza
                    +-> la edad sube una unidad por cada transacción que escribe
                          +-> aviso a 40 millones del límite, parada a 3 millones`;

const pt = {
  intro:
    'Às 3h40 de uma segunda-feira, toda escrita de uma plataforma de atendimento por WhatsApp começou a falhar com o mesmo erro: o banco não aceitava mais comandos que atribuem novos IDs de transação, para evitar perda de dados por wraparound. As leituras funcionavam, o disco tinha espaço, a CPU estava ociosa e nenhum deploy tinha saído. O motivo tinha começado 23 dias antes, quando um serviço de cobrança caiu entre o PREPARE TRANSACTION e o COMMIT PREPARED e deixou uma transação preparada que ninguém via. Durante três semanas o autovacuum rodou 41 vezes na maior tabela, todas marcadas como emergência, e nenhuma conseguiu congelar uma linha sequer. Este artigo explica por que um contador de 32 bits obriga o Postgres a congelar linhas, o que de fato segura o horizonte que o vacuum precisa ultrapassar, o segundo relógio que quase ninguém monitora, o dos MultiXacts, a ordem que tira o banco da parada sem perder mais tempo e o monitoramento que avisa semanas antes, não minutos.',
  sections: [
    {
      title: 'A madrugada em que só a leitura funcionava',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O banco era um Postgres 17 com uma tabela mensagens de 1,8 TB e um ritmo de 95 milhões de transações de escrita por dia, entre mensagens recebidas, status de entrega e eventos de automação. O monitoramento tinha um alerta de idade de transação, mas ele disparava em 1,5 bilhão e caía em um canal compartilhado com avisos de autovacuum, que a equipe já tinha aprendido a ignorar. O log contava a história inteira, para quem lesse em ordem.',
        },
        { type: 'code', value: logCode(comments.pt) },
        {
          type: 'list',
          items: [
            'O autovacuum de emergência começou dois dias depois da transação preparada e não parou mais. Cada execução lia 8% da tabela, achava zero linhas congeláveis e terminava. A linha removable cutoff mostra o motivo: o corte usado pelo vacuum ficava cada vez mais velho.',
            'No dia 17, com a idade em 1,6 bilhão, o vacuum entrou em failsafe: deixou de limpar índices e de respeitar o limite de custo para terminar mais rápido. Terminar mais rápido não ajudava, porque o problema não era velocidade.',
            'No dia 22, cada comando que escrevia passou a devolver um WARNING com a contagem regressiva. O driver da aplicação registrava esses avisos em nível debug.',
            'No dia 23, faltando 3 milhões de XIDs para o limite, o Postgres recusou qualquer comando que precisasse de um novo ID de transação, com o código 54000. Os health checks da aplicação faziam um INSERT, então os pods entraram em reinício em laço.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'A escrita voltou às 5h50, duas horas e dez minutos depois. Metade desse tempo foi gasto em um passo que parecia certo e não era: rodar VACUUM antes de descobrir o que segurava o horizonte. A ordem certa está na quinta seção, mas para entendê-la é preciso saber o que o contador mede.',
        },
      ],
    },
    {
      title: 'Por que um contador de 32 bits para a escrita',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Toda transação que escreve recebe um XID, um número de 32 bits global ao cluster, e cada versão de linha guarda o XID de quem a criou (xmin). Para decidir se uma linha é visível, o Postgres compara XIDs em aritmética circular: para qualquer XID, os 2,1 bilhões anteriores são passado e os 2,1 bilhões seguintes são futuro. Uma linha criada há mais de 2,1 bilhões de transações passaria, de repente, a parecer criada no futuro, e sumiria das consultas. Isso é o wraparound.',
        },
        {
          type: 'paragraph',
          value:
            'A defesa é congelar. Quando o VACUUM encontra uma linha velha o bastante, marca-a como congelada, e daí em diante ela é visível para todos, sem comparar XID. Cada tabela guarda em relfrozenxid o XID mais antigo que ainda pode existir nela sem congelamento, e cada banco guarda em datfrozenxid o menor relfrozenxid entre todas as suas tabelas, inclusive TOAST e catálogo. A idade que importa é age(datfrozenxid): quantas transações se passaram desde esse ponto.',
        },
        {
          type: 'table',
          columns: ['Limite', 'Padrão', 'O que acontece'],
          rows: [
            [
              'vacuum_freeze_min_age',
              '50 milhões',
              'Linhas mais velhas que isso são congeladas quando o vacuum passa pela página',
            ],
            [
              'vacuum_freeze_table_age',
              '150 milhões',
              'O vacuum vira agressivo: lê toda página que não está marcada como toda congelada no mapa de visibilidade',
            ],
            [
              'autovacuum_freeze_max_age',
              '200 milhões',
              'Autovacuum de emergência na tabela, mesmo com autovacuum desligado; ele não se cancela quando alguém pede um lock conflitante',
            ],
            [
              'vacuum_failsafe_age',
              '1,6 bilhão',
              'O vacuum em curso abandona limpeza de índices e limite de custo para terminar o quanto antes',
            ],
            [
              'Aviso',
              'cerca de 2,107 bilhões (40 milhões do limite)',
              'WARNING em todo comando que atribui XID, com a contagem regressiva',
            ],
            [
              'Parada',
              'cerca de 2,144 bilhões (3 milhões do limite)',
              'Erro 54000 em todo comando que precisa de XID novo; leitura continua funcionando',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Com 95 milhões de XIDs por dia, a distância entre o gatilho de emergência e a parada é de 20 dias. Parece muito, e é exatamente por isso que o problema chega de madrugada: há tempo de sobra para resolver, desde que alguém perceba que a idade parou de cair. A idade de um banco saudável oscila em dente de serra entre 50 e 200 milhões. Uma idade que só sobe é o único sinal que importa.',
        },
      ],
    },
    {
      title: 'O autovacuum de emergência e o que ele não resolve sozinho',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O vacuum só pode congelar uma linha se nenhuma transação em andamento ainda puder precisar enxergar a versão anterior dela. Esse limite é o horizonte: o XID mais antigo que alguma coisa no cluster ainda considera ativo. Se algo segura o horizonte, o vacuum roda, lê páginas, gasta I/O e termina sem poder avançar o relfrozenxid um único XID. Foi o que as 41 execuções fizeram.',
        },
        { type: 'diagram', value: horizonPt },
        {
          type: 'table',
          columns: ['O que segura', 'Onde ver', 'Como soltar'],
          rows: [
            [
              'Transação longa ou idle in transaction',
              'pg_stat_activity.backend_xmin',
              'Encerrar a sessão com pg_terminate_backend e limitar com transaction_timeout',
            ],
            [
              'Transação preparada esquecida',
              'pg_prepared_xacts',
              'COMMIT PREPARED ou ROLLBACK PREPARED, conectado ao banco dela',
            ],
            [
              'Slot de replicação parado',
              'pg_replication_slots.xmin e catalog_xmin',
              'Religar o consumidor ou remover com pg_drop_replication_slot',
            ],
            [
              'Réplica com hot_standby_feedback',
              'pg_stat_replication.backend_xmin',
              'Encerrar a consulta longa na réplica',
            ],
            [
              'Tabela temporária de sessão eterna',
              'pg_class com relpersistence = t',
              'Encerrar a sessão; o autovacuum não processa tabelas temporárias',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Duas armadilhas dessa lista enganam até quem conhece o assunto. Uma transação preparada não aparece em pg_stat_activity, porque não tem sessão: ela sobrevive a desconexão, a reinício do banco e a failover, e só existe em pg_prepared_xacts. E um slot lógico parado segura apenas o catalog_xmin, o que parece inofensivo para as tabelas da aplicação, mas o catálogo também entra no datfrozenxid, então o banco inteiro para do mesmo jeito.',
        },
        { type: 'code', value: horizonCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O autovacuum de emergência também tem um efeito colateral próprio. Ao contrário do autovacuum comum, ele não se cancela quando uma migração pede um lock conflitante. Um ALTER TABLE que chega durante essa execução espera, e tudo o que chega depois do ALTER espera atrás dele. Em uma tabela de 1,8 TB com o horizonte preso, essa execução nunca termina de verdade: termina e recomeça. Quem tenta cancelar o worker para liberar a migração vê outro worker assumir a mesma tabela segundos depois.',
        },
      ],
    },
    {
      title: 'O multixact esquecido: o segundo relógio',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Na revisão do incidente, a equipe colocou no painel a outra idade que o Postgres controla e que ninguém acompanhava: mxid_age(datminmxid). Um MultiXact é o identificador que o Postgres cria quando mais de uma transação precisa constar no xmax da mesma linha, por exemplo dois lockers compartilhados, ou um lock compartilhado e um UPDATE. Ele tem 32 bits, dá a volta como o XID e é congelado pelo mesmo vacuum, mas com limites próprios.',
        },
        {
          type: 'table',
          columns: ['', 'XID', 'MultiXact'],
          rows: [
            ['O que consome', 'Cada transação que escreve', 'Cada combinação de transações que travam a mesma linha'],
            ['Idade', 'age(relfrozenxid), age(datfrozenxid)', 'mxid_age(relminmxid), mxid_age(datminmxid)'],
            ['Emergência do autovacuum', 'autovacuum_freeze_max_age, 200 milhões', 'autovacuum_multixact_freeze_max_age, 400 milhões'],
            ['Failsafe', 'vacuum_failsafe_age, 1,6 bilhão', 'vacuum_multixact_failsafe_age, 1,6 bilhão'],
            ['Segundo limite', 'Não tem', 'Espaço de membros: 2^32 entradas em pg_multixact/members'],
            ['Quem gera em aplicação comum', 'Todo INSERT, UPDATE e DELETE', 'FK sob concorrência, FOR SHARE, FOR KEY SHARE, UPDATE em linha travada por outra transação'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A fonte, nesse caso, era um padrão que existe em quase todo sistema de mensagens. Cada INSERT em mensagens verifica a FK para conversas e, para isso, trava a linha da conversa com FOR KEY SHARE. Na mesma operação, outra parte do código atualizava conversas.ultima_mensagem_em. Desde o Postgres 9.3 esses dois locks não se bloqueiam, o que é ótimo para a latência e invisível no monitoramento, mas o xmax da linha precisa registrar os dois, e cada registro desses é um MultiXact novo.',
        },
        { type: 'code', value: multixactCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O painel novo mostrou 21 milhões de MultiXacts por dia e o diretório pg_multixact/members com 9 GB. Esse segundo número é o mais perigoso. Cada membro ocupa 5 bytes, então o espaço total de 2^32 membros fica perto de 20 GB, e acrescentar um locker a um MultiXact existente cria outro com todos os membros anteriores mais o novo: em uma conversa de grupo com 30 inserções simultâneas, o consumo de membros cresce com o quadrado da concorrência. Quando o uso passa da metade, o autovacuum reduz sozinho o limite efetivo de autovacuum_multixact_freeze_max_age, e perto de três quartos passa a tratar toda tabela do banco como urgente, inclusive a de 1,8 TB.',
        },
        { type: 'code', value: fixCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A correção foi tirar o carimbo da linha que a FK trava. A tabela conversa_atividade não é referenciada por nenhuma FK, e a condição no DO UPDATE evita reescrever a linha quando o valor não avança. Duas inserções simultâneas na mesma conversa ainda geram MultiXact, porque ambas pedem FOR KEY SHARE, mas o consumo caiu para 2,4 milhões por dia e o diretório de membros parou de crescer.',
        },
      ],
    },
    {
      title: 'Sair da parada: a ordem que funciona',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A primeira reação da equipe foi a que muitos tutoriais antigos recomendam: rodar VACUUM no banco inteiro. Foram 50 minutos de vacuum lendo a tabela de 1,8 TB com o mesmo corte das 41 execuções anteriores, porque a transação preparada continuava lá. Um vacuum calcula o horizonte quando começa. Se o bloqueio for removido no meio, a execução em andamento continua com o corte antigo e termina sem avançar nada.',
        },
        {
          type: 'ordered',
          items: [
            'Descobrir o que segura o horizonte com as consultas da terceira seção, rodadas em todos os bancos do cluster. Transação preparada, slot e réplica não aparecem em pg_stat_activity.',
            'Soltar: ROLLBACK PREPARED, pg_terminate_backend ou pg_drop_replication_slot. Nenhum desses comandos precisa de um XID novo, então todos funcionam durante a parada.',
            'Cancelar os vacuums que começaram antes do passo 2. O autovacuum reinicia nas mesmas tabelas com o corte novo.',
            'Rodar vacuumdb só nas tabelas acima de um limite de idade, em paralelo, sem limpeza de índice e pulando tabelas que um worker já travou.',
            'Confirmar que age(datfrozenxid) caiu abaixo de 200 milhões em todos os bancos e, depois do pico, rodar um VACUUM comum nas mesmas tabelas para fazer a limpeza de índice que ficou para trás.',
          ],
        },
        { type: 'code', value: runbookCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Três coisas não devem entrar nesse roteiro. VACUUM FULL precisa de um XID para reescrever a tabela, então falha durante a parada, e ainda trava a tabela inteira. VACUUM FREEZE congela tudo o que encontra, o que faz mais trabalho do que o necessário para sair do limite. E o modo single-user, que versões antigas da documentação mandavam usar, não é mais necessário desde o Postgres 16: ele impede o vacuum em paralelo e tira o banco do ar para leitura também.',
        },
        {
          type: 'paragraph',
          value:
            'Com a transação preparada removida, 38 tabelas estavam acima de 1,5 bilhão. Com seis jobs, as 37 menores terminaram em 11 minutos e a mensagens, com INDEX_CLEANUP desligado, em 49. A escrita voltou assim que a mensagens terminou: o datfrozenxid é o menor relfrozenxid do banco e é recalculado ao fim de cada VACUUM, então ele só se moveu quando a tabela mais velha foi congelada.',
        },
      ],
    },
    {
      title: 'Monitorar o caminho, não só o limite',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O alerta em 1,5 bilhão falhou por dois motivos: chegou tarde, a apenas seis dias da parada, e não dizia por que a idade subia. Um monitoramento útil olha três coisas: a fração do caminho até a volta nos dois relógios, a idade do que segura o horizonte e a tendência. A idade do horizonte é o sinal mais cedo de todos: neste incidente, ela passou de 100 milhões no segundo dia, três semanas antes da parada.',
        },
        { type: 'code', value: monitorCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O script usa o pacote pg e pode rodar no agendador que já existe, com o código de saída ligado ao alerta. Ele não precisa de superusuário: pg_monitor basta para ver backend_xmin de todas as sessões. Para o espaço de membros de MultiXact, a consulta da terceira seção precisa de permissão para ler o diretório, ou de um du no próprio servidor.',
        },
        { type: 'code', value: preventCode(comments.pt) },
        {
          type: 'list',
          items: [
            'transaction_timeout, novo no Postgres 17, encerra uma transação pelo tempo total, não só pelo tempo ociosa. Configure por papel: a aplicação com minutos, o BI com horas, e deixe de fora o usuário que roda pg_dump.',
            'max_prepared_transactions em zero impede que alguém comece a usar two-phase commit sem que o time de banco saiba. Quem precisa de 2PC precisa também de um alerta em pg_prepared_xacts com mais de alguns minutos.',
            'Um autovacuum_freeze_max_age menor na tabela grande parece aumentar o trabalho, mas faz o contrário: as páginas já marcadas como todas congeladas não são relidas, então execuções mais frequentes são menores e terminam antes do failsafe.',
            'Ao investigar um autovacuum "to prevent wraparound", compare age(relfrozenxid) e mxid_age(relminmxid) da tabela. O log usa o mesmo texto para os dois relógios.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Aumentar autovacuum_freeze_max_age para 1 bilhão resolve o problema de vez?',
      answer:
        'Não. Isso só adia o vacuum de emergência e faz cada execução encontrar mais páginas para congelar. Se algo segura o horizonte, nenhum valor resolve, porque o vacuum não consegue congelar de qualquer forma. O valor máximo aceito é 2 bilhões, e chegar perto dele deixa muito pouca margem entre o gatilho e a parada.',
    },
    {
      question: 'Um banco quase sem escrita também pode chegar ao wraparound?',
      answer:
        'Pode, porque o XID é global ao cluster. Um banco parado envelhece no ritmo dos outros bancos do mesmo servidor. O autovacuum cuida disso quando o horizonte está livre, mas o datfrozenxid de cada banco precisa aparecer no monitoramento, inclusive o de bancos que ninguém usa mais.',
    },
    {
      question: 'Preciso parar o banco e entrar em modo single-user para sair da parada?',
      answer:
        'Não desde o Postgres 16. O VACUUM comum funciona no modo normal durante a parada, permite vários jobs em paralelo e mantém as leituras no ar. O passo que mais economiza tempo é outro: soltar o que segura o horizonte antes de começar qualquer vacuum.',
    },
  ],
  conclusion: {
    title: 'A idade que só sobe é o alerta, não o número',
    description:
      'O wraparound quase nunca é falta de vacuum. É um vacuum que roda sem parar e não consegue avançar, porque uma transação preparada, um slot, uma réplica ou uma sessão esquecida segura o horizonte. O log mostra isso semanas antes, em linhas que parecem rotina. Monitore a idade nos dois relógios, XID e MultiXact, e principalmente a idade do que segura o horizonte. Na hora da parada, solte o bloqueio antes de qualquer VACUUM, cancele o que começou com o corte antigo e congele as tabelas mais velhas primeiro, em paralelo.',
    cta: 'Quer revisar o congelamento, o autovacuum e o que segura o horizonte do seu Postgres antes que a idade chegue perto do limite?',
  },
  related: [
    {
      label: 'Autovacuum que não acompanha: quando a tabela incha e a consulta fica lenta sem mudar nada',
      to: '/blog/autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada',
    },
    {
      label: 'Slot de replicação esquecido que enche o disco: WAL retido por um consumidor que morreu',
      to: '/blog/slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu',
    },
    {
      label: 'Observabilidade e confiabilidade',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const en = {
  intro:
    'At 3:40 on a Monday morning, every write on a WhatsApp customer service platform started failing with the same error: the database was no longer accepting commands that assign new transaction IDs, to avoid wraparound data loss. Reads worked, the disk had room, the CPU was idle and no deploy had gone out. The cause had started 23 days earlier, when a billing service crashed between PREPARE TRANSACTION and COMMIT PREPARED and left behind a prepared transaction nobody could see. For three weeks autovacuum ran 41 times on the largest table, every run flagged as an emergency, and not one of them managed to freeze a single row. This article explains why a 32-bit counter forces Postgres to freeze rows, what actually holds back the horizon vacuum needs to cross, the second clock almost nobody monitors, the MultiXact one, the order that gets the database out of the stop without wasting more time, and the monitoring that warns weeks ahead instead of minutes.',
  sections: [
    {
      title: 'The early morning when only reads worked',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The database was Postgres 17 with a 1.8 TB mensagens table and a rate of 95 million write transactions per day, between incoming messages, delivery statuses and automation events. Monitoring had a transaction age alert, but it fired at 1.5 billion and landed in a channel shared with autovacuum notices, which the team had long learned to ignore. The log told the whole story, for anyone who read it in order.',
        },
        { type: 'code', value: logCode(comments.en) },
        {
          type: 'list',
          items: [
            'The emergency autovacuum started two days after the prepared transaction and never stopped. Each run read 8% of the table, found zero freezable rows and finished. The removable cutoff line shows why: the cutoff the vacuum used kept getting older.',
            'On day 17, with the age at 1.6 billion, vacuum went into failsafe: it stopped cleaning indexes and stopped honoring the cost limit to finish faster. Finishing faster did not help, because speed was not the problem.',
            'On day 22, every command that wrote started returning a WARNING with the countdown. The application driver logged those notices at debug level.',
            'On day 23, with 3 million XIDs left before the limit, Postgres refused every command that needed a new transaction ID, with error code 54000. The application health checks did an INSERT, so the pods went into a restart loop.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Writes came back at 5:50, two hours and ten minutes later. Half of that time went into a step that looked right and was not: running VACUUM before finding out what was holding the horizon. The right order is in the fifth section, but understanding it requires knowing what the counter measures.',
        },
      ],
    },
    {
      title: 'Why a 32-bit counter stops writes',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Every transaction that writes gets an XID, a 32-bit number shared by the whole cluster, and every row version stores the XID of whoever created it (xmin). To decide whether a row is visible, Postgres compares XIDs with circular arithmetic: for any XID, the previous 2.1 billion are the past and the next 2.1 billion are the future. A row created more than 2.1 billion transactions ago would suddenly look as if it had been created in the future, and would vanish from queries. That is wraparound.',
        },
        {
          type: 'paragraph',
          value:
            'The defense is freezing. When VACUUM finds a row old enough, it marks it as frozen, and from then on it is visible to everyone without any XID comparison. Each table keeps in relfrozenxid the oldest XID that can still exist in it unfrozen, and each database keeps in datfrozenxid the smallest relfrozenxid among all its tables, TOAST and catalog included. The age that matters is age(datfrozenxid): how many transactions have gone by since that point.',
        },
        {
          type: 'table',
          columns: ['Threshold', 'Default', 'What happens'],
          rows: [
            [
              'vacuum_freeze_min_age',
              '50 million',
              'Rows older than this are frozen when vacuum goes through the page',
            ],
            [
              'vacuum_freeze_table_age',
              '150 million',
              'Vacuum becomes aggressive: it reads every page not marked as all frozen in the visibility map',
            ],
            [
              'autovacuum_freeze_max_age',
              '200 million',
              'Emergency autovacuum on the table, even with autovacuum turned off; it does not cancel itself when someone requests a conflicting lock',
            ],
            [
              'vacuum_failsafe_age',
              '1.6 billion',
              'The running vacuum drops index cleanup and the cost limit to finish as soon as possible',
            ],
            [
              'Warning',
              'about 2.107 billion (40 million from the limit)',
              'WARNING on every command that assigns an XID, with the countdown',
            ],
            [
              'Stop',
              'about 2.144 billion (3 million from the limit)',
              'Error 54000 on every command that needs a new XID; reads keep working',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'At 95 million XIDs per day, the distance between the emergency trigger and the stop is 20 days. That sounds like plenty, and that is exactly why the problem shows up in the middle of the night: there is more than enough time to fix it, as long as someone notices the age stopped going down. The age of a healthy database moves in a sawtooth between 50 and 200 million. An age that only goes up is the only signal that matters.',
        },
      ],
    },
    {
      title: 'The emergency autovacuum and what it cannot fix by itself',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Vacuum can only freeze a row if no running transaction could still need to see its previous version. That limit is the horizon: the oldest XID that something in the cluster still considers active. If something holds the horizon, vacuum runs, reads pages, spends I/O and finishes without being able to move relfrozenxid forward by a single XID. That is what all 41 runs did.',
        },
        { type: 'diagram', value: horizonEn },
        {
          type: 'table',
          columns: ['What holds it', 'Where to look', 'How to release it'],
          rows: [
            [
              'Long transaction or idle in transaction',
              'pg_stat_activity.backend_xmin',
              'End the session with pg_terminate_backend and cap it with transaction_timeout',
            ],
            [
              'Forgotten prepared transaction',
              'pg_prepared_xacts',
              'COMMIT PREPARED or ROLLBACK PREPARED, connected to its database',
            ],
            [
              'Stalled replication slot',
              'pg_replication_slots.xmin and catalog_xmin',
              'Bring the consumer back or drop it with pg_drop_replication_slot',
            ],
            [
              'Replica with hot_standby_feedback',
              'pg_stat_replication.backend_xmin',
              'End the long query on the replica',
            ],
            [
              'Temporary table in a never-ending session',
              'pg_class with relpersistence = t',
              'End the session; autovacuum does not process temporary tables',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Two traps on that list catch even people who know the subject. A prepared transaction does not show up in pg_stat_activity, because it has no session: it survives disconnects, database restarts and failovers, and exists only in pg_prepared_xacts. And a stalled logical slot only holds catalog_xmin, which looks harmless for the application tables, but the catalog is part of datfrozenxid too, so the whole database stops all the same.',
        },
        { type: 'code', value: horizonCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The emergency autovacuum also has a side effect of its own. Unlike regular autovacuum, it does not cancel itself when a migration asks for a conflicting lock. An ALTER TABLE arriving during that run waits, and everything arriving after the ALTER waits behind it. On a 1.8 TB table with the horizon stuck, that run never really ends: it finishes and starts again. Anyone who cancels the worker to unblock the migration sees another worker take the same table a few seconds later.',
        },
      ],
    },
    {
      title: 'The forgotten multixact: the second clock',
      blocks: [
        {
          type: 'paragraph',
          value:
            'During the incident review, the team added to the dashboard the other age Postgres tracks and that nobody was watching: mxid_age(datminmxid). A MultiXact is the identifier Postgres creates when more than one transaction has to be recorded in the xmax of the same row, for example two shared lockers, or a shared lock and an UPDATE. It is 32 bits wide, wraps around like the XID and is frozen by the same vacuum, but with thresholds of its own.',
        },
        {
          type: 'table',
          columns: ['', 'XID', 'MultiXact'],
          rows: [
            ['What consumes it', 'Every transaction that writes', 'Every combination of transactions locking the same row'],
            ['Age', 'age(relfrozenxid), age(datfrozenxid)', 'mxid_age(relminmxid), mxid_age(datminmxid)'],
            ['Autovacuum emergency', 'autovacuum_freeze_max_age, 200 million', 'autovacuum_multixact_freeze_max_age, 400 million'],
            ['Failsafe', 'vacuum_failsafe_age, 1.6 billion', 'vacuum_multixact_failsafe_age, 1.6 billion'],
            ['Second limit', 'None', 'Member space: 2^32 entries in pg_multixact/members'],
            ['What creates it in a typical application', 'Every INSERT, UPDATE and DELETE', 'FKs under concurrency, FOR SHARE, FOR KEY SHARE, UPDATE on a row locked by another transaction'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The source, in this case, was a pattern found in almost every messaging system. Each INSERT into mensagens checks the FK to conversas and, to do so, locks the conversation row with FOR KEY SHARE. In the same operation, another part of the code updated conversas.ultima_mensagem_em. Since Postgres 9.3 those two locks do not block each other, which is great for latency and invisible to monitoring, but the row xmax has to record both, and every such record is a new MultiXact.',
        },
        { type: 'code', value: multixactCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The new dashboard showed 21 million MultiXacts per day and the pg_multixact/members directory at 9 GB. That second number is the more dangerous one. Each member takes 5 bytes, so the full space of 2^32 members is close to 20 GB, and adding a locker to an existing MultiXact creates another one with all the previous members plus the new one: in a group conversation with 30 concurrent inserts, member consumption grows with the square of the concurrency. Once usage passes half, autovacuum lowers the effective autovacuum_multixact_freeze_max_age on its own, and near three quarters it treats every table in the database as urgent, the 1.8 TB one included.',
        },
        { type: 'code', value: fixCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The fix was to move the timestamp out of the row the FK locks. The conversa_atividade table is not referenced by any FK, and the condition in DO UPDATE avoids rewriting the row when the value does not move forward. Two simultaneous inserts in the same conversation still create a MultiXact, because both request FOR KEY SHARE, but consumption dropped to 2.4 million per day and the member directory stopped growing.',
        },
      ],
    },
    {
      title: 'Getting out of the stop: the order that works',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The team first reacted the way many old tutorials recommend: run VACUUM on the whole database. That was 50 minutes of vacuum reading the 1.8 TB table with the same cutoff as the 41 previous runs, because the prepared transaction was still there. A vacuum computes the horizon when it starts. If the blocker is removed halfway through, the running vacuum keeps the old cutoff and finishes without advancing anything.',
        },
        {
          type: 'ordered',
          items: [
            'Find what holds the horizon with the queries from the third section, run on every database in the cluster. Prepared transactions, slots and replicas do not show up in pg_stat_activity.',
            'Release it: ROLLBACK PREPARED, pg_terminate_backend or pg_drop_replication_slot. None of these commands needs a new XID, so all of them work during the stop.',
            'Cancel the vacuums that started before step 2. Autovacuum restarts on the same tables with the new cutoff.',
            'Run vacuumdb only on tables above an age threshold, in parallel, without index cleanup and skipping tables a worker has already locked.',
            'Confirm that age(datfrozenxid) dropped below 200 million on every database and, after the peak, run a regular VACUUM on the same tables to do the index cleanup that was skipped.',
          ],
        },
        { type: 'code', value: runbookCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'Three things should stay out of this runbook. VACUUM FULL needs an XID to rewrite the table, so it fails during the stop, and it also locks the whole table. VACUUM FREEZE freezes everything it finds, which is more work than needed to get away from the limit. And single-user mode, which older versions of the documentation told you to use, is no longer needed since Postgres 16: it prevents parallel vacuum and takes the database offline for reads as well.',
        },
        {
          type: 'paragraph',
          value:
            'With the prepared transaction gone, 38 tables were above 1.5 billion. With six jobs, the 37 smaller ones finished in 11 minutes and mensagens, with INDEX_CLEANUP off, in 49. Writes came back as soon as mensagens finished: datfrozenxid is the smallest relfrozenxid in the database and is recomputed at the end of each VACUUM, so it only moved once the oldest table was frozen.',
        },
      ],
    },
    {
      title: 'Monitor the path, not just the limit',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The 1.5 billion alert failed for two reasons: it came late, only six days before the stop, and it did not say why the age was going up. Useful monitoring looks at three things: the fraction of the way to wraparound on both clocks, the age of whatever holds the horizon, and the trend. The horizon age is the earliest signal of all: in this incident, it passed 100 million on the second day, three weeks before the stop.',
        },
        { type: 'code', value: monitorCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The script uses the pg package and can run on the scheduler you already have, with the exit code wired to the alert. It does not need superuser: pg_monitor is enough to see backend_xmin for every session. For MultiXact member space, the query from the third section needs permission to read the directory, or a du on the server itself.',
        },
        { type: 'code', value: preventCode(comments.en) },
        {
          type: 'list',
          items: [
            'transaction_timeout, new in Postgres 17, ends a transaction by its total time, not only by idle time. Set it per role: minutes for the application, hours for BI, and leave out the user that runs pg_dump.',
            'max_prepared_transactions at zero prevents anyone from starting to use two-phase commit without the database team knowing. Whoever needs 2PC also needs an alert on pg_prepared_xacts older than a few minutes.',
            'A lower autovacuum_freeze_max_age on the large table seems to add work, but it does the opposite: pages already marked as all frozen are not read again, so more frequent runs are smaller and finish before the failsafe.',
            'When investigating a "to prevent wraparound" autovacuum, compare the table age(relfrozenxid) and mxid_age(relminmxid). The log uses the same text for both clocks.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does raising autovacuum_freeze_max_age to 1 billion solve the problem for good?',
      answer:
        'No. It only delays the emergency vacuum and makes each run find more pages to freeze. If something holds the horizon, no value helps, because vacuum cannot freeze anyway. The maximum accepted value is 2 billion, and getting close to it leaves very little margin between the trigger and the stop.',
    },
    {
      question: 'Can a database with almost no writes also reach wraparound?',
      answer:
        'Yes, because the XID is shared by the whole cluster. An idle database ages at the pace of the other databases on the same server. Autovacuum takes care of it when the horizon is free, but the datfrozenxid of every database needs to be monitored, including databases nobody uses anymore.',
    },
    {
      question: 'Do I need to stop the server and use single-user mode to get out of the stop?',
      answer:
        'Not since Postgres 16. Regular VACUUM works in normal mode during the stop, allows several jobs in parallel and keeps reads online. The step that saves the most time is a different one: release whatever holds the horizon before starting any vacuum.',
    },
  ],
  conclusion: {
    title: 'An age that only goes up is the alert, not the number',
    description:
      'Wraparound is almost never a lack of vacuum. It is a vacuum that runs nonstop and cannot make progress, because a prepared transaction, a slot, a replica or a forgotten session is holding the horizon. The log shows it weeks ahead, in lines that look like routine. Monitor the age on both clocks, XID and MultiXact, and above all the age of whatever holds the horizon. When the stop hits, release the blocker before any VACUUM, cancel what started with the old cutoff and freeze the oldest tables first, in parallel.',
    cta: 'Want to review freezing, autovacuum and what holds the horizon in your Postgres before the age gets close to the limit?',
  },
  related: [
    {
      label: 'Autovacuum that cannot keep up: when the table bloats and queries slow down with nothing changed',
      to: '/blog/autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada',
    },
    {
      label: 'The forgotten replication slot that fills the disk: WAL retained by a consumer that died',
      to: '/blog/slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu',
    },
    {
      label: 'Observability and reliability',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const es = {
  intro:
    'A las 3:40 de un lunes, toda escritura de una plataforma de atención por WhatsApp empezó a fallar con el mismo error: la base ya no aceptaba comandos que asignan nuevos IDs de transacción, para evitar pérdida de datos por wraparound. Las lecturas funcionaban, el disco tenía espacio, la CPU estaba ociosa y no había salido ningún deploy. El motivo había empezado 23 días antes, cuando un servicio de cobros se cayó entre el PREPARE TRANSACTION y el COMMIT PREPARED y dejó una transacción preparada que nadie veía. Durante tres semanas el autovacuum corrió 41 veces en la tabla más grande, todas marcadas como emergencia, y ninguna logró congelar una sola fila. Este artículo explica por qué un contador de 32 bits obliga a Postgres a congelar filas, qué retiene de verdad el horizonte que el vacuum necesita superar, el segundo reloj que casi nadie monitorea, el de los MultiXacts, el orden que saca la base de la parada sin perder más tiempo y el monitoreo que avisa con semanas de anticipación, no con minutos.',
  sections: [
    {
      title: 'La madrugada en que solo funcionaba la lectura',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La base era un Postgres 17 con una tabla mensagens de 1,8 TB y un ritmo de 95 millones de transacciones de escritura por día, entre mensajes recibidos, estados de entrega y eventos de automatización. El monitoreo tenía una alerta de edad de transacción, pero se disparaba en 1.500 millones y caía en un canal compartido con avisos de autovacuum, que el equipo ya había aprendido a ignorar. El log contaba la historia completa, para quien lo leyera en orden.',
        },
        { type: 'code', value: logCode(comments.es) },
        {
          type: 'list',
          items: [
            'El autovacuum de emergencia empezó dos días después de la transacción preparada y no paró más. Cada ejecución leía el 8% de la tabla, encontraba cero filas congelables y terminaba. La línea removable cutoff muestra el motivo: el corte que usaba el vacuum era cada vez más viejo.',
            'El día 17, con la edad en 1.600 millones, el vacuum entró en failsafe: dejó de limpiar índices y de respetar el límite de costo para terminar más rápido. Terminar más rápido no ayudaba, porque el problema no era la velocidad.',
            'El día 22, cada comando que escribía empezó a devolver un WARNING con la cuenta regresiva. El driver de la aplicación registraba esos avisos en nivel debug.',
            'El día 23, a 3 millones de XIDs del límite, Postgres rechazó todo comando que necesitara un nuevo ID de transacción, con el código 54000. Los health checks de la aplicación hacían un INSERT, así que los pods entraron en reinicio en bucle.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'La escritura volvió a las 5:50, dos horas y diez minutos después. La mitad de ese tiempo se gastó en un paso que parecía correcto y no lo era: ejecutar VACUUM antes de descubrir qué retenía el horizonte. El orden correcto está en la quinta sección, pero para entenderlo hay que saber qué mide el contador.',
        },
      ],
    },
    {
      title: 'Por qué un contador de 32 bits detiene la escritura',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Toda transacción que escribe recibe un XID, un número de 32 bits global al clúster, y cada versión de fila guarda el XID de quien la creó (xmin). Para decidir si una fila es visible, Postgres compara XIDs con aritmética circular: para cualquier XID, los 2.100 millones anteriores son pasado y los 2.100 millones siguientes son futuro. Una fila creada hace más de 2.100 millones de transacciones pasaría, de repente, a parecer creada en el futuro, y desaparecería de las consultas. Eso es el wraparound.',
        },
        {
          type: 'paragraph',
          value:
            'La defensa es congelar. Cuando el VACUUM encuentra una fila lo bastante vieja, la marca como congelada, y desde entonces es visible para todos sin comparar XIDs. Cada tabla guarda en relfrozenxid el XID más antiguo que todavía puede existir en ella sin congelar, y cada base guarda en datfrozenxid el menor relfrozenxid entre todas sus tablas, incluidas TOAST y catálogo. La edad que importa es age(datfrozenxid): cuántas transacciones pasaron desde ese punto.',
        },
        {
          type: 'table',
          columns: ['Límite', 'Por defecto', 'Qué ocurre'],
          rows: [
            [
              'vacuum_freeze_min_age',
              '50 millones',
              'Las filas más viejas que eso se congelan cuando el vacuum pasa por la página',
            ],
            [
              'vacuum_freeze_table_age',
              '150 millones',
              'El vacuum se vuelve agresivo: lee toda página que no esté marcada como totalmente congelada en el mapa de visibilidad',
            ],
            [
              'autovacuum_freeze_max_age',
              '200 millones',
              'Autovacuum de emergencia en la tabla, incluso con el autovacuum desactivado; no se cancela cuando alguien pide un lock en conflicto',
            ],
            [
              'vacuum_failsafe_age',
              '1.600 millones',
              'El vacuum en curso abandona la limpieza de índices y el límite de costo para terminar cuanto antes',
            ],
            [
              'Aviso',
              'cerca de 2.107 millones (a 40 millones del límite)',
              'WARNING en todo comando que asigna XID, con la cuenta regresiva',
            ],
            [
              'Parada',
              'cerca de 2.144 millones (a 3 millones del límite)',
              'Error 54000 en todo comando que necesita un XID nuevo; la lectura sigue funcionando',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Con 95 millones de XIDs por día, la distancia entre el disparador de emergencia y la parada es de 20 días. Parece mucho, y es justamente por eso que el problema llega de madrugada: hay tiempo de sobra para resolverlo, siempre que alguien note que la edad dejó de bajar. La edad de una base sana oscila en diente de sierra entre 50 y 200 millones. Una edad que solo sube es la única señal que importa.',
        },
      ],
    },
    {
      title: 'El autovacuum de emergencia y lo que no resuelve solo',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El vacuum solo puede congelar una fila si ninguna transacción en curso puede todavía necesitar ver su versión anterior. Ese límite es el horizonte: el XID más antiguo que algo en el clúster todavía considera activo. Si algo retiene el horizonte, el vacuum corre, lee páginas, gasta I/O y termina sin poder avanzar el relfrozenxid ni un solo XID. Eso fue lo que hicieron las 41 ejecuciones.',
        },
        { type: 'diagram', value: horizonEs },
        {
          type: 'table',
          columns: ['Qué lo retiene', 'Dónde verlo', 'Cómo liberarlo'],
          rows: [
            [
              'Transacción larga o idle in transaction',
              'pg_stat_activity.backend_xmin',
              'Terminar la sesión con pg_terminate_backend y limitarla con transaction_timeout',
            ],
            [
              'Transacción preparada olvidada',
              'pg_prepared_xacts',
              'COMMIT PREPARED o ROLLBACK PREPARED, conectado a su base',
            ],
            [
              'Slot de replicación detenido',
              'pg_replication_slots.xmin y catalog_xmin',
              'Reactivar el consumidor o eliminarlo con pg_drop_replication_slot',
            ],
            [
              'Réplica con hot_standby_feedback',
              'pg_stat_replication.backend_xmin',
              'Terminar la consulta larga en la réplica',
            ],
            [
              'Tabla temporal de una sesión eterna',
              'pg_class con relpersistence = t',
              'Terminar la sesión; el autovacuum no procesa tablas temporales',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Dos trampas de esa lista engañan incluso a quien conoce el tema. Una transacción preparada no aparece en pg_stat_activity, porque no tiene sesión: sobrevive a desconexiones, reinicios de la base y failovers, y solo existe en pg_prepared_xacts. Y un slot lógico detenido retiene solo el catalog_xmin, lo que parece inofensivo para las tablas de la aplicación, pero el catálogo también entra en el datfrozenxid, así que la base entera se detiene igual.',
        },
        { type: 'code', value: horizonCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El autovacuum de emergencia también tiene un efecto colateral propio. A diferencia del autovacuum común, no se cancela cuando una migración pide un lock en conflicto. Un ALTER TABLE que llega durante esa ejecución espera, y todo lo que llega después del ALTER espera detrás de él. En una tabla de 1,8 TB con el horizonte atascado, esa ejecución nunca termina de verdad: termina y vuelve a empezar. Quien cancela el worker para liberar la migración ve a otro worker tomar la misma tabla segundos después.',
        },
      ],
    },
    {
      title: 'El multixact olvidado: el segundo reloj',
      blocks: [
        {
          type: 'paragraph',
          value:
            'En la revisión del incidente, el equipo agregó al panel la otra edad que Postgres controla y que nadie seguía: mxid_age(datminmxid). Un MultiXact es el identificador que Postgres crea cuando más de una transacción tiene que constar en el xmax de la misma fila, por ejemplo dos bloqueos compartidos, o un bloqueo compartido y un UPDATE. Tiene 32 bits, da la vuelta como el XID y lo congela el mismo vacuum, pero con límites propios.',
        },
        {
          type: 'table',
          columns: ['', 'XID', 'MultiXact'],
          rows: [
            ['Qué lo consume', 'Cada transacción que escribe', 'Cada combinación de transacciones que bloquean la misma fila'],
            ['Edad', 'age(relfrozenxid), age(datfrozenxid)', 'mxid_age(relminmxid), mxid_age(datminmxid)'],
            ['Emergencia del autovacuum', 'autovacuum_freeze_max_age, 200 millones', 'autovacuum_multixact_freeze_max_age, 400 millones'],
            ['Failsafe', 'vacuum_failsafe_age, 1.600 millones', 'vacuum_multixact_failsafe_age, 1.600 millones'],
            ['Segundo límite', 'No tiene', 'Espacio de miembros: 2^32 entradas en pg_multixact/members'],
            ['Quién lo genera en una aplicación común', 'Todo INSERT, UPDATE y DELETE', 'FK con concurrencia, FOR SHARE, FOR KEY SHARE, UPDATE en una fila bloqueada por otra transacción'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La fuente, en este caso, era un patrón presente en casi todo sistema de mensajería. Cada INSERT en mensagens verifica la FK hacia conversas y, para eso, bloquea la fila de la conversación con FOR KEY SHARE. En la misma operación, otra parte del código actualizaba conversas.ultima_mensagem_em. Desde Postgres 9.3 esos dos bloqueos no se traban entre sí, lo que es excelente para la latencia e invisible para el monitoreo, pero el xmax de la fila tiene que registrar ambos, y cada registro así es un MultiXact nuevo.',
        },
        { type: 'code', value: multixactCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El panel nuevo mostró 21 millones de MultiXacts por día y el directorio pg_multixact/members con 9 GB. Ese segundo número es el más peligroso. Cada miembro ocupa 5 bytes, así que el espacio total de 2^32 miembros ronda los 20 GB, y agregar un bloqueo a un MultiXact existente crea otro con todos los miembros anteriores más el nuevo: en una conversación de grupo con 30 inserciones simultáneas, el consumo de miembros crece con el cuadrado de la concurrencia. Cuando el uso pasa de la mitad, el autovacuum reduce por su cuenta el límite efectivo de autovacuum_multixact_freeze_max_age, y cerca de tres cuartos pasa a tratar toda tabla de la base como urgente, incluida la de 1,8 TB.',
        },
        { type: 'code', value: fixCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'La corrección fue sacar la marca de tiempo de la fila que la FK bloquea. La tabla conversa_atividade no está referenciada por ninguna FK, y la condición en el DO UPDATE evita reescribir la fila cuando el valor no avanza. Dos inserciones simultáneas en la misma conversación todavía generan un MultiXact, porque ambas piden FOR KEY SHARE, pero el consumo bajó a 2,4 millones por día y el directorio de miembros dejó de crecer.',
        },
      ],
    },
    {
      title: 'Salir de la parada: el orden que funciona',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La primera reacción del equipo fue la que recomiendan muchos tutoriales antiguos: ejecutar VACUUM en toda la base. Fueron 50 minutos de vacuum leyendo la tabla de 1,8 TB con el mismo corte de las 41 ejecuciones anteriores, porque la transacción preparada seguía ahí. Un vacuum calcula el horizonte cuando empieza. Si el bloqueo se elimina a la mitad, la ejecución en curso sigue con el corte antiguo y termina sin avanzar nada.',
        },
        {
          type: 'ordered',
          items: [
            'Descubrir qué retiene el horizonte con las consultas de la tercera sección, ejecutadas en todas las bases del clúster. Las transacciones preparadas, los slots y las réplicas no aparecen en pg_stat_activity.',
            'Liberarlo: ROLLBACK PREPARED, pg_terminate_backend o pg_drop_replication_slot. Ninguno de esos comandos necesita un XID nuevo, así que todos funcionan durante la parada.',
            'Cancelar los vacuums que empezaron antes del paso 2. El autovacuum vuelve a empezar en las mismas tablas con el corte nuevo.',
            'Ejecutar vacuumdb solo en las tablas por encima de un límite de edad, en paralelo, sin limpieza de índices y saltando las tablas que un worker ya bloqueó.',
            'Confirmar que age(datfrozenxid) bajó de 200 millones en todas las bases y, después del pico, ejecutar un VACUUM común en las mismas tablas para hacer la limpieza de índices que quedó pendiente.',
          ],
        },
        { type: 'code', value: runbookCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Tres cosas no deben entrar en este procedimiento. VACUUM FULL necesita un XID para reescribir la tabla, así que falla durante la parada, y además bloquea la tabla entera. VACUUM FREEZE congela todo lo que encuentra, lo que es más trabajo del necesario para alejarse del límite. Y el modo single-user, que versiones antiguas de la documentación mandaban usar, ya no es necesario desde Postgres 16: impide el vacuum en paralelo y deja la base fuera de línea también para lectura.',
        },
        {
          type: 'paragraph',
          value:
            'Con la transacción preparada eliminada, 38 tablas estaban por encima de 1.500 millones. Con seis jobs, las 37 más pequeñas terminaron en 11 minutos y mensagens, con INDEX_CLEANUP desactivado, en 49. La escritura volvió en cuanto terminó mensagens: el datfrozenxid es el menor relfrozenxid de la base y se recalcula al final de cada VACUUM, así que solo se movió cuando la tabla más vieja quedó congelada.',
        },
      ],
    },
    {
      title: 'Monitorear el camino, no solo el límite',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La alerta en 1.500 millones falló por dos motivos: llegó tarde, a solo seis días de la parada, y no decía por qué subía la edad. Un monitoreo útil mira tres cosas: la fracción del camino hasta la vuelta en los dos relojes, la edad de lo que retiene el horizonte y la tendencia. La edad del horizonte es la señal más temprana de todas: en este incidente, pasó de 100 millones el segundo día, tres semanas antes de la parada.',
        },
        { type: 'code', value: monitorCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El script usa el paquete pg y puede correr en el planificador que ya existe, con el código de salida conectado a la alerta. No necesita superusuario: pg_monitor basta para ver el backend_xmin de todas las sesiones. Para el espacio de miembros de MultiXact, la consulta de la tercera sección necesita permiso para leer el directorio, o un du en el propio servidor.',
        },
        { type: 'code', value: preventCode(comments.es) },
        {
          type: 'list',
          items: [
            'transaction_timeout, nuevo en Postgres 17, termina una transacción por su tiempo total, no solo por el tiempo ociosa. Configúrelo por rol: minutos para la aplicación, horas para BI, y deje fuera el usuario que ejecuta pg_dump.',
            'max_prepared_transactions en cero impide que alguien empiece a usar two-phase commit sin que el equipo de base de datos lo sepa. Quien necesita 2PC también necesita una alerta en pg_prepared_xacts con más de unos minutos.',
            'Un autovacuum_freeze_max_age menor en la tabla grande parece aumentar el trabajo, pero hace lo contrario: las páginas ya marcadas como totalmente congeladas no se vuelven a leer, así que ejecuciones más frecuentes son más pequeñas y terminan antes del failsafe.',
            'Al investigar un autovacuum "to prevent wraparound", compare age(relfrozenxid) y mxid_age(relminmxid) de la tabla. El log usa el mismo texto para los dos relojes.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Subir autovacuum_freeze_max_age a 1.000 millones resuelve el problema para siempre?',
      answer:
        'No. Solo aplaza el vacuum de emergencia y hace que cada ejecución encuentre más páginas para congelar. Si algo retiene el horizonte, ningún valor ayuda, porque el vacuum no puede congelar de todos modos. El valor máximo aceptado es 2.000 millones, y acercarse a él deja muy poco margen entre el disparador y la parada.',
    },
    {
      question: '¿Una base casi sin escritura también puede llegar al wraparound?',
      answer:
        'Sí, porque el XID es global al clúster. Una base quieta envejece al ritmo de las otras bases del mismo servidor. El autovacuum se encarga de eso cuando el horizonte está libre, pero el datfrozenxid de cada base tiene que estar en el monitoreo, incluido el de bases que ya nadie usa.',
    },
    {
      question: '¿Tengo que detener el servidor y entrar en modo single-user para salir de la parada?',
      answer:
        'No desde Postgres 16. El VACUUM común funciona en modo normal durante la parada, permite varios jobs en paralelo y mantiene la lectura en línea. El paso que más tiempo ahorra es otro: liberar lo que retiene el horizonte antes de empezar cualquier vacuum.',
    },
  ],
  conclusion: {
    title: 'La alerta es la edad que solo sube, no el número',
    description:
      'El wraparound casi nunca es falta de vacuum. Es un vacuum que corre sin parar y no logra avanzar, porque una transacción preparada, un slot, una réplica o una sesión olvidada retiene el horizonte. El log lo muestra con semanas de anticipación, en líneas que parecen rutina. Monitoree la edad en los dos relojes, XID y MultiXact, y sobre todo la edad de lo que retiene el horizonte. En el momento de la parada, libere el bloqueo antes de cualquier VACUUM, cancele lo que empezó con el corte antiguo y congele primero las tablas más viejas, en paralelo.',
    cta: '¿Quiere revisar el congelamiento, el autovacuum y lo que retiene el horizonte de su Postgres antes de que la edad se acerque al límite?',
  },
  related: [
    {
      label: 'Autovacuum que no da abasto: cuándo la tabla se hincha y la consulta se vuelve lenta sin que nada cambie',
      to: '/blog/autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada',
    },
    {
      label: 'El slot de replicación olvidado que llena el disco: WAL retenido por un consumidor que murió',
      to: '/blog/slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu',
    },
    {
      label: 'Observabilidad y confiabilidad',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

export default {
  pt,
  en,
  es,
};
