// Conteudo do artigo: statement_timeout e lock_timeout que nao protegem a migracao. O que cada
// limite mede de verdade, em que escopo cada configuracao vale (instancia, banco, papel, sessao,
// transacao), por que SET LOCAL fora de transacao e SET atras do PgBouncer anulam a protecao e
// como montar um executor de migracoes que confere o limite em vigor antes de rodar.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    a1: 'Meses antes, depois de outro incidente: "o banco tem lock_timeout de 3 s".',
    a2: 'Terça, 14:07: o pipeline conecta com o papel migrador e roda a migração.',
    a3: 'Na sessão do migrador o limite nunca existiu: source = default, valor 0.',
    b1: 'Padrões gravados por banco e por papel: quem tem limite e quem não tem.',
    b2: 'Limites por papel: cada um com o que faz sentido para o seu trabalho.',
    b3: 'Sessões abertas antes do ALTER ROLE seguem com o valor antigo: confira as mais velhas.',
    c1: 'Armadilha 1: SET LOCAL fora de transação só gera um aviso.',
    c2: 'O índice espera sem limite atrás da transação mais antiga.',
    c3: 'Armadilha 2: número sem unidade é milissegundo.',
    c4: 'Armadilha 3: SET de sessão dentro de transação que falha é desfeito com ela.',
    c5: 'Armadilha 4: dentro de DO ou função, statement_timeout não vale para o comando que já começou.',
    c6: 'lock_timeout vale: é lido a cada espera por lock.',
    r1: 'Orçamento por classe de comando: rápido (só catálogo) e longo (não bloqueia escrita).',
    r2: 'Conexão direta ao Postgres, nunca pelo pooler em modo transação.',
    r3: 'SET de sessão em conexão dedicada: vale dentro e fora de transação.',
    r4: 'Confere o valor em vigor, não o valor pedido. Sem limite, não roda.',
    r5: 'Uma sessão nova por tentativa: nada vaza de uma tentativa para a outra.',
    r6: '55P03 é lock_timeout: a fila foi liberada, vale tentar de novo. Qualquer outro erro sobe.',
    r7: 'Espera exponencial com variação aleatória entre as tentativas.',
    r8: 'Fecha a conexão sempre: os limites morrem junto com a sessão.',
    u1: 'Só catálogo: transacional, orçamento rápido.',
    u2: 'Índice concorrente: fora de transação, orçamento longo.',
    u3: 'Remove o índice INVALID que uma tentativa anterior pode ter deixado.',
  },
  en: {
    a1: 'Months earlier, after another incident: "the database has a 3 s lock_timeout".',
    a2: 'Tuesday, 14:07: the pipeline connects with the migrador role and runs the migration.',
    a3: 'In the migrador session the limit never existed: source = default, value 0.',
    b1: 'Defaults stored per database and per role: who has a limit and who does not.',
    b2: 'Limits per role: each one with what makes sense for its job.',
    b3: 'Sessions opened before the ALTER ROLE keep the old value: check the oldest ones.',
    c1: 'Trap 1: SET LOCAL outside a transaction only raises a warning.',
    c2: 'The index waits with no limit behind the oldest transaction.',
    c3: 'Trap 2: a number with no unit is milliseconds.',
    c4: 'Trap 3: a session SET inside a transaction that fails is undone with it.',
    c5: 'Trap 4: inside DO or a function, statement_timeout does not apply to the command already running.',
    c6: 'lock_timeout applies: it is read on every lock wait.',
    r1: 'Budget per command class: rapido (catalog only) and longo (does not block writes).',
    r2: 'Direct connection to Postgres, never through the pooler in transaction mode.',
    r3: 'Session SET on a dedicated connection: applies inside and outside a transaction.',
    r4: 'Checks the value in effect, not the value requested. No limit, no run.',
    r5: 'A new session per attempt: nothing leaks from one attempt to the next.',
    r6: '55P03 is lock_timeout: the queue was released, retrying is worth it. Any other error goes up.',
    r7: 'Exponential backoff with jitter between attempts.',
    r8: 'Always closes the connection: the limits die with the session.',
    u1: 'Catalog only: transactional, rapido budget.',
    u2: 'Concurrent index: outside a transaction, longo budget.',
    u3: 'Drops the INVALID index a previous attempt may have left behind.',
  },
  es: {
    a1: 'Meses antes, después de otro incidente: "la base tiene lock_timeout de 3 s".',
    a2: 'Martes, 14:07: el pipeline se conecta con el rol migrador y ejecuta la migración.',
    a3: 'En la sesión de migrador el límite nunca existió: source = default, valor 0.',
    b1: 'Valores por defecto guardados por base y por rol: quién tiene límite y quién no.',
    b2: 'Límites por rol: cada uno con lo que tiene sentido para su trabajo.',
    b3: 'Las sesiones abiertas antes del ALTER ROLE siguen con el valor anterior: revisa las más viejas.',
    c1: 'Trampa 1: SET LOCAL fuera de una transacción solo genera un aviso.',
    c2: 'El índice espera sin límite detrás de la transacción más antigua.',
    c3: 'Trampa 2: un número sin unidad son milisegundos.',
    c4: 'Trampa 3: un SET de sesión dentro de una transacción que falla se deshace con ella.',
    c5: 'Trampa 4: dentro de DO o de una función, statement_timeout no vale para el comando que ya empezó.',
    c6: 'lock_timeout vale: se lee en cada espera por lock.',
    r1: 'Presupuesto por clase de comando: rapido (solo catálogo) y longo (no bloquea escritura).',
    r2: 'Conexión directa a Postgres, nunca por el pooler en modo transacción.',
    r3: 'SET de sesión en conexión dedicada: vale dentro y fuera de una transacción.',
    r4: 'Comprueba el valor vigente, no el valor pedido. Sin límite, no se ejecuta.',
    r5: 'Una sesión nueva por intento: nada se filtra de un intento al siguiente.',
    r6: '55P03 es lock_timeout: la cola quedó liberada, vale la pena reintentar. Cualquier otro error sube.',
    r7: 'Espera exponencial con variación aleatoria entre intentos.',
    r8: 'Cierra la conexión siempre: los límites mueren con la sesión.',
    u1: 'Solo catálogo: transaccional, presupuesto rapido.',
    u2: 'Índice concurrente: fuera de transacción, presupuesto longo.',
    u3: 'Elimina el índice INVALID que un intento anterior pudo haber dejado.',
  },
};

const incidentCode = (c) => `-- ${c.a1}
ALTER ROLE app_api SET lock_timeout = '3s';
ALTER ROLE app_api SET statement_timeout = '30s';

-- ${c.a2}
ALTER TABLE faturas ADD COLUMN canal_cobranca text;

-- ${c.a3}
SELECT name, setting, unit, source
  FROM pg_settings
 WHERE name IN ('lock_timeout', 'statement_timeout',
                'idle_in_transaction_session_timeout', 'transaction_timeout')
 ORDER BY name;
--                 name                 | setting | unit | source
--  idle_in_transaction_session_timeout | 0       | ms   | default
--  lock_timeout                        | 0       | ms   | default
--  statement_timeout                   | 0       | ms   | default
--  transaction_timeout                 | 0       | ms   | default`;

const scopeCode = (c) => `-- ${c.b1}
SELECT coalesce(d.datname, '*') AS banco,
       coalesce(r.rolname, '*') AS papel,
       s.setconfig
  FROM pg_db_role_setting s
  LEFT JOIN pg_database d ON d.oid = s.setdatabase
  LEFT JOIN pg_roles r    ON r.oid = s.setrole
 ORDER BY 1, 2;
--  banco | papel   | setconfig
--  *     | app_api | {lock_timeout=3s,statement_timeout=30s}

-- ${c.b2}
ALTER ROLE app_api     SET idle_in_transaction_session_timeout = '30s';
ALTER ROLE conciliacao SET statement_timeout = '10min';
ALTER ROLE conciliacao SET idle_in_transaction_session_timeout = '1min';
ALTER ROLE migrador    SET lock_timeout = '3s';
ALTER ROLE migrador    SET idle_in_transaction_session_timeout = '10s';

-- ${c.b3}
SELECT pid, usename, application_name, backend_start
  FROM pg_stat_activity
 WHERE usename IN ('app_api', 'conciliacao', 'migrador')
 ORDER BY backend_start
 LIMIT 10;`;

const trapsCode = (c) => `-- ${c.c1}
SET LOCAL lock_timeout = '3s';
-- WARNING:  SET LOCAL can only be used in transaction blocks
CREATE INDEX CONCURRENTLY faturas_canal_idx ON faturas (canal_cobranca);
-- ${c.c2}

-- ${c.c3}
SET lock_timeout = 3;      -- 3 ms
SET lock_timeout = '3s';   -- 3 s

-- ${c.c4}
BEGIN;
SET lock_timeout = '3s';
ALTER TABLE faturas ADD COLUMN canal_cobranca text;
-- ERROR:  canceling statement due to lock timeout
ROLLBACK;
SHOW lock_timeout;         -- 0

-- ${c.c5}
DO $$
BEGIN
  SET LOCAL statement_timeout = '15s';
  -- ${c.c6}
  SET LOCAL lock_timeout = '3s';
  ALTER TABLE faturas ADD COLUMN canal_cobranca text;
END $$;`;

const runnerCode = (c) => `// migrar.js
import pg from 'pg';

// ${c.r1}
const ORCAMENTOS = {
  rapido: {
    lock_timeout: '3s',
    statement_timeout: '15s',
    idle_in_transaction_session_timeout: '10s',
    transaction_timeout: '60s',
  },
  longo: {
    lock_timeout: '10min',
    statement_timeout: '4h',
    idle_in_transaction_session_timeout: '10s',
    transaction_timeout: '0',
  },
};
const OBRIGATORIOS = ['lock_timeout', 'statement_timeout'];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function abrirSessao(orcamento) {
  // ${c.r2}
  const client = new pg.Client({
    connectionString: process.env.MIGRATION_DATABASE_URL,
    application_name: 'migracoes',
  });
  client.on('error', (erro) => console.error('conexão de migração encerrada:', erro.message));
  await client.connect();

  try {
    const versao = Number(
      (await client.query('SHOW server_version_num')).rows[0].server_version_num,
    );
    const limites = Object.entries(orcamento).filter(
      ([nome]) => nome !== 'transaction_timeout' || versao >= 170000,
    );
    // ${c.r3}
    for (const [nome, valor] of limites) {
      await client.query('SELECT set_config($1, $2, false)', [nome, valor]);
    }

    // ${c.r4}
    const { rows } = await client.query(
      'SELECT name, setting FROM pg_settings WHERE name = ANY($1)',
      [OBRIGATORIOS],
    );
    const semEfeito = OBRIGATORIOS.filter(
      (nome) => !rows.some((linha) => linha.name === nome && Number(linha.setting) > 0),
    );
    if (semEfeito.length > 0) {
      throw new Error('limites sem efeito nesta sessão: ' + semEfeito.join(', '));
    }
    return client;
  } catch (erro) {
    await client.end().catch(() => {});
    throw erro;
  }
}

export async function aplicar({ nome, sql, classe = 'rapido', transacional = true, tentativas = 6 }) {
  for (let tentativa = 1; ; tentativa += 1) {
    // ${c.r5}
    const client = await abrirSessao(ORCAMENTOS[classe]);
    try {
      if (transacional) await client.query('BEGIN');
      for (const comando of sql) {
        await client.query(comando);
      }
      if (transacional) await client.query('COMMIT');
      return;
    } catch (erro) {
      if (transacional) await client.query('ROLLBACK').catch(() => {});
      // ${c.r6}
      if (erro.code !== '55P03' || tentativa >= tentativas) throw erro;
      // ${c.r7}
      const espera = Math.round(Math.min(60_000, 2_000 * 2 ** tentativa) * (0.5 + Math.random()));
      console.warn(nome + ': lock não obtido na tentativa ' + tentativa + ', repetindo em ' + espera + ' ms');
      await sleep(espera);
    } finally {
      // ${c.r8}
      await client.end().catch(() => {});
    }
  }
}`;

const usageCode = (c) => `import { aplicar } from './migrar.js';

// ${c.u1}
await aplicar({
  nome: '2026_11_28_faturas_canal_cobranca',
  sql: ['ALTER TABLE faturas ADD COLUMN IF NOT EXISTS canal_cobranca text'],
});

// ${c.u2}
await aplicar({
  nome: '2026_11_28_faturas_canal_idx',
  classe: 'longo',
  transacional: false,
  sql: [
    // ${c.u3}
    'DROP INDEX CONCURRENTLY IF EXISTS faturas_canal_idx',
    'CREATE INDEX CONCURRENTLY faturas_canal_idx ON faturas (canal_cobranca)',
  ],
});`;

const timelinePt = `BEGIN
 |
 |- ALTER TABLE ... ADD CONSTRAINT ... FOREIGN KEY ...
 |    [ espera lock 1 ][ espera lock 2 ][ executa ]
 |    |<-lock_timeout->|<-lock_timeout->|             cada espera conta do zero
 |    |<------------ statement_timeout ----------->|  o comando inteiro, espera incluída
 |
 |- (cliente parado, transação aberta, locks mantidos)
 |    |<-- idle_in_transaction_session_timeout --->|  só o tempo parado entre comandos
 |
 |- UPDATE ...
 |    |<------------ statement_timeout ----------->|  recomeça a cada comando
 |
COMMIT
|<-------------- transaction_timeout (17+) ---------------->|  do BEGIN ao COMMIT`;

const timelineEn = `BEGIN
 |
 |- ALTER TABLE ... ADD CONSTRAINT ... FOREIGN KEY ...
 |    [ lock wait 1   ][ lock wait 2   ][ executes ]
 |    |<-lock_timeout->|<-lock_timeout->|             each wait starts from zero
 |    |<------------ statement_timeout ----------->|  the whole command, wait included
 |
 |- (client idle, transaction open, locks held)
 |    |<-- idle_in_transaction_session_timeout --->|  only the idle time between commands
 |
 |- UPDATE ...
 |    |<------------ statement_timeout ----------->|  starts again on every command
 |
COMMIT
|<-------------- transaction_timeout (17+) ---------------->|  from BEGIN to COMMIT`;

const timelineEs = `BEGIN
 |
 |- ALTER TABLE ... ADD CONSTRAINT ... FOREIGN KEY ...
 |    [ espera lock 1 ][ espera lock 2 ][ ejecuta ]
 |    |<-lock_timeout->|<-lock_timeout->|             cada espera cuenta desde cero
 |    |<------------ statement_timeout ----------->|  el comando entero, espera incluida
 |
 |- (cliente detenido, transacción abierta, locks retenidos)
 |    |<-- idle_in_transaction_session_timeout --->|  solo el tiempo detenido entre comandos
 |
 |- UPDATE ...
 |    |<------------ statement_timeout ----------->|  vuelve a empezar en cada comando
 |
COMMIT
|<-------------- transaction_timeout (17+) ---------------->|  del BEGIN al COMMIT`;

const poolerPt = `pipeline                    PgBouncer (pool_mode = transaction)        Postgres

SET lock_timeout = '3s'  -> transação 1 -> conexão de servidor A    A fica com 3 s
ALTER TABLE faturas ...  -> transação 2 -> conexão de servidor B    B está com 0: espera sem limite

(duas noites depois)
job de fechamento        -> transação N -> conexão de servidor A    herda 3 s e falha com 55P03`;

const poolerEn = `pipeline                    PgBouncer (pool_mode = transaction)        Postgres

SET lock_timeout = '3s'  -> transaction 1 -> server connection A    A now has 3 s
ALTER TABLE faturas ...  -> transaction 2 -> server connection B    B has 0: waits with no limit

(two nights later)
closing job              -> transaction N -> server connection A    inherits 3 s and fails with 55P03`;

const poolerEs = `pipeline                    PgBouncer (pool_mode = transaction)        Postgres

SET lock_timeout = '3s'  -> transacción 1 -> conexión de servidor A    A queda con 3 s
ALTER TABLE faturas ...  -> transacción 2 -> conexión de servidor B    B está en 0: espera sin límite

(dos noches después)
job de cierre            -> transacción N -> conexión de servidor A    hereda 3 s y falla con 55P03`;

const pt = {
  intro:
    'Uma plataforma de cobrança recorrente tinha uma frase no runbook: "o banco tem lock_timeout de 3 segundos, nenhuma migração segura a fila por mais do que isso". A frase vinha de um incidente antigo, depois do qual alguém executou dois ALTER ROLE. Numa terça-feira, às 14:07, o pipeline rodou um ALTER TABLE faturas ADD COLUMN, o tipo de comando que termina em milissegundos. Ele ficou onze minutos esperando um lock atrás de uma transação de conciliação aberta desde as 13:52, e atrás dele ficaram todas as consultas à tabela de 84 milhões de linhas: o pool de 40 conexões da API esgotou em 20 segundos, o checkout respondeu 503 até as 14:18 e 2.300 cobranças deixaram de ser processadas no horário. O limite de 3 segundos existia, mas no papel da aplicação; a migração rodava com outro papel, em que o valor era zero. Nas duas semanas seguintes o time tentou corrigir de três jeitos e encontrou três novas formas de o limite não valer, ou de valer e atrapalhar. Este artigo mostra o que cada limite mede de verdade, em que escopo cada configuração vale, por que SET LOCAL e PgBouncer anulam a proteção sem avisar e como montar um executor de migrações que confere o limite em vigor antes de rodar qualquer comando.',
  sections: [
    {
      title: 'Onze minutos de espera com lock_timeout configurado',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O banco era um Postgres 17 com três papéis relevantes: app_api, usado pela API; conciliacao, usado por um job que cruza faturas com o extrato da adquirente; e migrador, dono das tabelas e usado só pelo pipeline de deploy. A proteção que o runbook descrevia eram estas duas linhas, e a migração daquela terça era a terceira.',
        },
        { type: 'code', value: incidentCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'ALTER ROLE ... SET não muda nada no banco em si: ele grava um valor padrão que é aplicado no início de cada sessão daquele papel. O papel migrador nunca recebeu padrão nenhum, então a sessão da migração começou com os valores de fábrica, e o valor de fábrica dos quatro limites é zero, que significa desligado. A coluna source de pg_settings conta de onde veio o valor em vigor: default quer dizer que ninguém definiu nada para aquela sessão. Rodar essa consulta dentro da sessão que executa a migração, e não em um psql aberto com outro usuário, é a única forma de saber o que realmente vale.',
        },
        {
          type: 'paragraph',
          value:
            'O resto do incidente é a fila de locks de sempre. O job de conciliação tinha lido faturas dentro de uma transação aberta às 13:52 e mantinha um ACCESS SHARE na tabela. O ALTER TABLE pediu ACCESS EXCLUSIVE, entrou na fila e passou a bloquear todo pedido novo que conflitasse com ele, ou seja, toda leitura e toda escrita. Sem limite, o comando esperaria enquanto a conciliação durasse; ele só saiu da frente às 14:18, quando o plantão executou pg_cancel_backend no pid da migração.',
        },
        {
          type: 'paragraph',
          value:
            'A correção parecia óbvia: fazer o limite valer também para a migração. As três tentativas seguintes mostram por que isso é menos direto do que parece.',
        },
        {
          type: 'list',
          items: [
            'Tentativa 1: colocar SET LOCAL lock_timeout no topo de cada arquivo de migração. Funcionou para as migrações transacionais e não fez nada na que criava um índice com CONCURRENTLY, que ficou 47 minutos esperando uma sessão esquecida.',
            'Tentativa 2: trocar por SET de sessão. O pipeline conectava pelo PgBouncer em modo transação: o SET foi para uma conexão, o DDL para outra, e o limite de 3 segundos apareceu duas noites depois em um job que não tinha nada a ver com a história.',
            'Tentativa 3: ALTER ROLE migrador SET statement_timeout de 30 segundos. O limite passou a valer sempre, inclusive para a criação de um índice em 84 milhões de linhas, que foi cancelada aos 30 segundos e deixou um índice inválido para trás.',
          ],
        },
      ],
    },
    {
      title: 'O que cada limite mede de verdade',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Quatro parâmetros limitam tempo em uma sessão, e cada um mede um trecho diferente. A confusão entre eles é a origem de quase toda migração "protegida" que para a produção: o time configura um, e o tempo perigoso passa pelo trecho que aquele parâmetro não enxerga.',
        },
        { type: 'diagram', value: timelinePt },
        {
          type: 'table',
          columns: ['Limite', 'O que conta', 'O que não cobre', 'Quando estoura'],
          rows: [
            [
              'lock_timeout',
              'Cada espera por um lock (tabela, linha, advisory), separadamente',
              'A soma das esperas, o tempo executando depois de obter o lock e o tempo parado entre comandos',
              'ERROR 55P03: cancela o comando, a sessão continua',
            ],
            [
              'statement_timeout',
              'Um comando, da chegada ao servidor até o fim, com a espera por lock incluída',
              'O intervalo entre comandos da mesma transação e a duração total da transação',
              'ERROR 57014: cancela o comando, a sessão continua',
            ],
            [
              'idle_in_transaction_session_timeout',
              'O tempo parado entre comandos com a transação aberta',
              'Transação que continua executando comandos',
              'FATAL 25P03: encerra a conexão e desfaz a transação',
            ],
            [
              'transaction_timeout (17+)',
              'A transação inteira, executando ou parada',
              'Sessão fora de transação e transações preparadas',
              'FATAL 25P04: encerra a conexão e desfaz a transação',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'O primeiro detalhe que surpreende é que lock_timeout vale por aquisição, não por comando. Um ADD FOREIGN KEY trava as duas tabelas da relação; um ALTER TABLE em tabela particionada trava o pai e depois cada partição. Cada uma dessas esperas tem o seu próprio cronômetro. A plataforma tinha uma tabela de eventos com 36 partições mensais: com lock_timeout de 3 segundos, um ALTER TABLE no pai poderia esperar quase 3 segundos em cada partição, uma após a outra, e ficar perto de 108 segundos segurando o ACCESS EXCLUSIVE do pai, com todas as consultas na fila, sem nunca estourar o limite. Quem coloca um teto na soma é o statement_timeout.',
        },
        {
          type: 'paragraph',
          value:
            'O segundo detalhe é o inverso: statement_timeout conta a espera por lock, mas sozinho ele é um limite ruim para DDL. Um statement_timeout de 30 segundos, sem lock_timeout, significa que a migração pode passar 30 segundos na fila de locks com a tabela inteira parada atrás dela. O tempo que a aplicação aguenta esperar é o tempo de aquisição de conexão do pool e o timeout das requisições, normalmente poucos segundos. Por isso os dois limites trabalham juntos: lock_timeout curto para limitar a fila, statement_timeout um pouco maior para limitar o comando inteiro.',
        },
        {
          type: 'paragraph',
          value:
            'O terceiro detalhe é o que nenhum dos dois cobre: o tempo parado entre comandos. Uma migração que roda BEGIN, executa um ALTER TABLE e depois faz qualquer trabalho no lado do cliente, como ler um arquivo, chamar um serviço ou esperar uma confirmação, mantém o ACCESS EXCLUSIVE durante todo esse intervalo, e nem lock_timeout nem statement_timeout estão contando. Esse trecho pertence a idle_in_transaction_session_timeout e, a partir do Postgres 17, a transaction_timeout, que limita a transação do início ao fim.',
        },
        {
          type: 'paragraph',
          value:
            'A diferença entre os códigos de erro também importa para quem escreve o executor. Os dois primeiros limites cancelam o comando e deixam a sessão viva, com a transação abortada e esperando ROLLBACK. Os dois últimos encerram a conexão. E só o 55P03 quer dizer "não consegui o lock a tempo, nada foi feito, pode tentar de novo"; repetir automaticamente depois de um 57014 é repetir um comando que já mostrou que não cabe no tempo.',
        },
      ],
    },
    {
      title: 'Onde cada configuração vale: instância, banco, papel, sessão e transação',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O mesmo parâmetro pode ser definido em oito lugares, e o valor em vigor é o do lugar mais específico. Na inicialização da sessão a ordem de precedência é: arquivo de configuração, padrão do banco, padrão do papel, padrão do papel naquele banco e, por cima de todos, o que veio na string de conexão. Depois disso, SET e SET LOCAL sobrepõem qualquer padrão.',
        },
        {
          type: 'table',
          columns: ['Onde é definido', 'Vale para', 'Passa a valer', 'Armadilha'],
          rows: [
            [
              'postgresql.conf ou ALTER SYSTEM',
              'Toda sessão sem valor mais específico',
              'No reload da configuração',
              'Atinge manutenção manual, rotinas longas e tudo o que ninguém lembrou de excluir',
            ],
            [
              'ALTER DATABASE ... SET',
              'Sessões novas naquele banco',
              'Na próxima conexão',
              'Conexões já abertas no pool seguem com o valor antigo',
            ],
            [
              'ALTER ROLE ... SET',
              'Sessões novas daquele papel; sobrepõe o padrão do banco',
              'Na próxima conexão',
              'A migração roda com outro papel',
            ],
            [
              'ALTER ROLE ... IN DATABASE ... SET',
              'Aquele papel naquele banco; sobrepõe os dois anteriores',
              'Na próxima conexão',
              'É o lugar que ninguém lembra de olhar na investigação',
            ],
            [
              'options=-c na string de conexão ou PGOPTIONS',
              'Aquela conexão; sobrepõe banco e papel',
              'Ao conectar',
              'Um pooler no caminho pode recusar ou ignorar o parâmetro de inicialização',
            ],
            [
              'SET ou set_config(..., false)',
              'A sessão, até RESET ou desconexão',
              'Na hora',
              'É desfeito se a transação falhar e vaza para o próximo uso de uma conexão de pool',
            ],
            [
              'SET LOCAL ou set_config(..., true)',
              'A transação atual',
              'Na hora, até COMMIT ou ROLLBACK',
              'Fora de transação só gera um aviso',
            ],
            [
              'Cláusula SET de uma função',
              'A execução da função',
              'Ao entrar na função',
              'statement_timeout não rearma o cronômetro do comando que já começou',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Os padrões por banco e por papel ficam em pg_db_role_setting, e é ali que a investigação deveria ter começado: a consulta abaixo mostrava, em uma linha, que só app_api tinha limite. A correção por papel faz sentido como rede de segurança, desde que cada papel receba o limite adequado ao seu trabalho. O job de conciliação, que era quem segurava o lock, ganhou limite de comando e de transação parada; a API ganhou limite de transação parada; o migrador ganhou lock_timeout como padrão e nenhum statement_timeout, por um motivo que aparece duas seções adiante.',
        },
        { type: 'code', value: scopeCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A última consulta existe por causa de um detalhe fácil de esquecer: padrão de banco e de papel só é lido quando a sessão começa. Um pool que mantém conexões abertas por dias continua com os valores antigos até reciclar. Depois de alterar um padrão, é preciso reiniciar os pools ou esperar o tempo de vida máximo das conexões, e conferir pelo backend_start se ainda existe sessão mais velha que a mudança. Não há como ler de fora o valor em vigor em outra sessão; só a própria sessão sabe.',
        },
      ],
    },
    {
      title: 'SET LOCAL fora de transação, SET atrás do PgBouncer e outras formas de o limite não valer',
      blocks: [
        {
          type: 'paragraph',
          value:
            'As duas primeiras tentativas de correção falharam por escopo de sessão e de transação. Nenhuma delas gerou erro: o comando SET foi aceito, o log do pipeline ficou verde e o limite simplesmente não estava em vigor quando o DDL rodou.',
        },
        { type: 'code', value: trapsCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'SET LOCAL dura até o fim da transação atual. CREATE INDEX CONCURRENTLY não pode rodar dentro de um bloco de transação, então a ferramenta de migração executa esse arquivo sem BEGIN, e o SET LOCAL do topo vira um aviso que ninguém lê. Foi assim que a criação do índice ficou 47 minutos parada: ela precisa esperar o fim de toda transação mais antiga que possa enxergar a tabela, havia uma sessão idle in transaction esquecida em um terminal, e a sessão da migração estava com lock_timeout zero. Dessa vez a produção não caiu, porque o índice concorrente pede um lock que não conflita com leitura nem com escrita, mas o pipeline ficou travado e o autovacuum da tabela ficou bloqueado durante todo esse tempo.',
        },
        {
          type: 'paragraph',
          value:
            'A segunda tentativa trocou SET LOCAL por SET de sessão e esbarrou no pooler. Em modo transação, o PgBouncer empresta uma conexão de servidor por transação: o SET, que roda como uma transação implícita de um comando, vai para uma conexão; o DDL seguinte pode ir para outra. E a conexão que recebeu o SET continua com ele quando for emprestada ao próximo cliente.',
        },
        { type: 'diagram', value: poolerPt },
        {
          type: 'paragraph',
          value:
            'A regra prática é simples: migração conecta direto no Postgres, com conexão dedicada, e não pelo pooler em modo transação. Se o acesso direto não existir, só dá para confiar no que acontece dentro de uma única transação, isto é, BEGIN, SET LOCAL, DDL e COMMIT, o que exclui todo comando que não pode rodar em transação. As outras duas armadilhas do bloco são menores, mas aparecem em revisão de incidente com frequência: valor numérico sem unidade é lido em milissegundos, e um SET de sessão feito dentro de uma transação que falha volta ao valor anterior junto com o ROLLBACK, o que deixa a tentativa seguinte sem limite.',
        },
        {
          type: 'paragraph',
          value:
            'O caso do bloco DO merece atenção porque parece funcionar. O cronômetro de statement_timeout é armado quando o comando chega ao servidor, com o valor em vigor naquele instante; mudar o parâmetro no meio do comando não rearma nada. Já lock_timeout é lido a cada espera por lock, então o SET LOCAL dentro do bloco vale para os comandos seguintes do mesmo bloco. Um arquivo de migração que define os dois dentro de um DO fica com metade da proteção.',
        },
      ],
    },
    {
      title: 'Quando o limite vale e atrapalha: comandos longos e esperas legítimas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A terceira tentativa fez o limite valer de verdade e mostrou o problema oposto. Com statement_timeout de 30 segundos como padrão do papel migrador, o CREATE INDEX CONCURRENTLY em faturas foi cancelado aos 30 segundos. O resultado de uma criação concorrente interrompida é um índice marcado como INVALID: ele não serve para nenhuma consulta, mas continua sendo atualizado a cada escrita na tabela, e uma nova tentativa com o mesmo nome falha porque o nome já existe. O time só percebeu dias depois, ao estranhar o custo de escrita.',
        },
        {
          type: 'paragraph',
          value:
            'O lock_timeout curto causa o mesmo efeito por outro caminho. As fases em que o índice concorrente aguarda o fim de transações antigas são esperas por lock e contam para o lock_timeout. Com 3 segundos, qualquer transação que dure mais do que isso no momento errado derruba uma construção que já tinha rodado 20 minutos. Só que essa espera não prejudica ninguém: o comando segura um lock que não bloqueia leitura nem escrita. O limite curto, que faz todo sentido para um ALTER TABLE, aqui só transforma uma espera inofensiva em um índice inválido.',
        },
        {
          type: 'paragraph',
          value:
            'A conclusão é que não existe um par de valores que sirva para toda migração. O que existe são classes de comando, cada uma com o seu orçamento, e a classe precisa ser declarada na migração, não herdada de um padrão.',
        },
        {
          type: 'table',
          columns: ['Classe', 'Exemplos', 'lock_timeout', 'statement_timeout', 'Cuidado'],
          rows: [
            [
              'Só catálogo',
              'ADD COLUMN anulável, DROP COLUMN, ADD CONSTRAINT ... NOT VALID, RENAME',
              '3 s',
              '15 s',
              'Em transação, com nova tentativa quando o erro for 55P03',
            ],
            [
              'Longo sem bloquear escrita',
              'CREATE INDEX CONCURRENTLY, REINDEX CONCURRENTLY, VALIDATE CONSTRAINT',
              '10 min',
              '4 h',
              'Remover o índice INVALID antes de repetir; acompanhar por pg_stat_progress_create_index',
            ],
            [
              'Preenchimento em lotes',
              'UPDATE por faixa de id, 5 mil linhas por vez',
              '3 s',
              '30 s por lote',
              'Uma transação por lote, com pausa entre elas',
            ],
            [
              'Reescrita da tabela',
              'ALTER COLUMN TYPE que reescreve, VACUUM FULL, CLUSTER',
              'não se aplica',
              'não se aplica',
              'Não rodar com tráfego: trocar por expandir, migrar e contrair',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Os números saem de duas perguntas. Para lock_timeout: quanto tempo a aplicação aguenta com a tabela parada antes de o pool esgotar e as requisições estourarem? Na plataforma, 20 segundos esgotavam o pool, então 3 segundos deixavam folga. Para statement_timeout da classe rápida: quantas esperas de lock o comando pode fazer em sequência, mais o tempo de execução? Com chave estrangeira e partições, 15 segundos cobrem cinco esperas completas e ainda cortam o caso patológico das 36 partições. Para a classe longa, o limite é uma estimativa generosa do tempo de construção, só para que um comando esquecido não fique rodando até a manhã seguinte.',
        },
      ],
    },
    {
      title: 'Um executor que falha fechado: conexão direta, limite conferido e orçamento por classe',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A versão final tirou a decisão dos arquivos de migração e dos padrões de papel e colocou em um único lugar: a função que executa cada migração. Ela abre uma conexão dedicada e direta, aplica o orçamento da classe como SET de sessão, lê de volta o valor em vigor e se recusa a rodar se algum limite obrigatório estiver zerado. O código abaixo usa node-postgres.',
        },
        { type: 'code', value: runnerCode(comments.pt) },
        { type: 'code', value: usageCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Cada decisão ali responde a uma das falhas das semanas anteriores.',
        },
        {
          type: 'list',
          items: [
            'Conexão dedicada e direta: o SET de sessão e o DDL estão garantidamente na mesma sessão, e MIGRATION_DATABASE_URL aponta para a porta do Postgres, não para a do pooler.',
            'SET de sessão em vez de SET LOCAL: vale também para os comandos que não rodam em transação. Como a conexão é aberta para uma tentativa e fechada no fim, o valor não vaza para ninguém nem depende de ROLLBACK.',
            'Leitura de pg_settings depois de aplicar: o executor confia no valor em vigor, não no comando que enviou. Se um pooler, um proxy ou uma versão diferente fizer o SET não valer, a migração para antes do DDL, com uma mensagem clara.',
            'Classe declarada por migração: quem escreve um índice concorrente precisa dizer que ele é longo e não transacional; o padrão é o orçamento apertado.',
            'Nova tentativa só para 55P03: o lock não foi obtido, nada foi feito e a fila foi liberada em 3 segundos. Estouro de statement_timeout e erro de sintaxe sobem na primeira vez.',
            'transaction_timeout só quando o servidor é 17 ou mais novo, e zerado na classe longa, em que a duração esperada é de horas.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Com esse executor, a migração do incidente teria tido outro desfecho: o ALTER TABLE esperaria 3 segundos, receberia 55P03, liberaria a fila e tentaria de novo depois de alguns segundos, até seis vezes. A API teria visto seis soluços de 3 segundos em vez de onze minutos de fila, e o pipeline teria falhado com uma mensagem que aponta o verdadeiro problema: existe uma transação longa segurando a tabela.',
        },
      ],
    },
    {
      title: 'Checklist antes da próxima migração',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Limite na sessão da migração protege a fila contra a migração. Ele não resolve quem está segurando o lock, e por isso a outra metade do trabalho é limitar os papéis que abrem transações longas. O roteiro abaixo cobre as duas metades.',
        },
        {
          type: 'ordered',
          items: [
            'Descubra com qual papel, por qual endereço e por qual porta a ferramenta de migração conecta. Se for pelo pooler em modo transação, crie um caminho direto.',
            'Dentro dessa sessão, consulte pg_settings para os quatro limites e leia a coluna source. Valor zero com source default é migração sem proteção.',
            'Liste pg_db_role_setting e confirme que os papéis que rodam relatórios, jobs e a própria API têm idle_in_transaction_session_timeout, para que ninguém segure um lock por esquecimento.',
            'Classifique cada migração: só catálogo, longa sem bloquear escrita, preenchimento em lotes ou reescrita. Reescrita não entra no pipeline com tráfego.',
            'Verifique se toda migração fora de transação define os limites com SET de sessão, e não com SET LOCAL.',
            'Garanta que a nova tentativa remove o que a tentativa anterior deixou: índice INVALID, constraint NOT VALID duplicada, coluna já criada.',
            'Ensaie em homologação com uma transação aberta de propósito em outra sessão. A migração tem de falhar em segundos com 55P03, e não esperar.',
            'Crie um alerta para comando de DDL esperando lock há mais de alguns segundos em pg_stat_activity, com wait_event_type igual a Lock. É a última barreira quando todas as outras falharem.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'O item 7 é o que teria evitado o incidente original. A frase do runbook nunca tinha sido testada: bastava abrir uma transação em um terminal, rodar a migração em outro e observar que ela não desistia.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Posso definir os limites no postgresql.conf e resolver para todo mundo de uma vez?',
      answer:
        'Como padrão geral funciona, mas raramente é uma boa ideia para statement_timeout: ele passa a valer para toda sessão que não tiver valor mais específico, incluindo manutenção manual, cargas e rotinas que precisam de horas. A própria documentação do Postgres desaconselha. Ferramentas como o pg_dump zeram os limites na própria sessão, mas scripts internos não fazem isso. O arranjo mais seguro é padrão por papel para aplicação, relatórios e jobs, e limite explícito na sessão para migração, conferido antes de rodar. Um idle_in_transaction_session_timeout global, por outro lado, costuma ser seguro e pega justamente quem segura o lock.',
    },
    {
      question: 'Se statement_timeout já limita o comando inteiro, para que serve lock_timeout?',
      answer:
        'Porque o dano de um DDL na fila é proporcional ao tempo de espera, não ao tempo de execução. Um comando de catálogo executa em milissegundos, mas enquanto espera o lock ele bloqueia toda consulta nova na tabela. Com apenas statement_timeout de 30 segundos, a tabela pode ficar 30 segundos parada. Com lock_timeout de 3 segundos, a fila é liberada cedo e o statement_timeout pode ser maior, para cobrir a execução e a soma das esperas. Além disso os códigos de erro são diferentes: 55P03 indica que nada foi feito e vale tentar de novo; 57014 indica que o comando não coube no tempo.',
    },
    {
      question: 'O transaction_timeout do Postgres 17 substitui os outros limites?',
      answer:
        'Não, ele completa. transaction_timeout limita a transação inteira, executando ou parada, e fecha a lacuna do tempo entre comandos e das transações com muitos comandos curtos. Mas ele encerra a conexão em vez de cancelar um comando, não distingue espera por lock de trabalho útil e não se aplica a transações preparadas. Para migração, continua valendo lock_timeout curto para a fila, statement_timeout para o comando e transaction_timeout como teto geral da classe rápida. Na classe longa, em que a duração esperada é de horas, ele deve ficar zerado.',
    },
  ],
  conclusion: {
    title: 'Limite que ninguém conferiu é só uma frase no runbook',
    description:
      'statement_timeout e lock_timeout medem coisas diferentes, valem em escopos diferentes e falham em silêncio quando são definidos no lugar errado: no papel da aplicação e não no da migração, com SET LOCAL fora de transação, com SET em uma conexão que o pooler entrega a outro cliente. E quando valem para tudo, cancelam o comando longo que não incomodava ninguém e deixam um índice inválido. A proteção de verdade tem três partes: orçamento por classe de comando, aplicado em uma conexão direta e dedicada; leitura do valor em vigor antes de executar, com recusa se ele estiver zerado; e limite de transação parada nos papéis que seguram os locks. O resto é ensaio: uma transação aberta de propósito em homologação mostra em segundos se a migração desiste ou se espera para sempre.',
    cta: 'Quer revisar o pipeline de migrações e os limites do seu Postgres antes que o próximo ALTER TABLE segure a fila?',
  },
  related: [
    {
      label: 'ALTER TABLE que para a produção: a fila de locks atrás de uma migração inocente',
      to: '/blog/alter-table-que-para-a-producao-a-fila-de-locks-atras-de-uma-migracao-inocente',
    },
    {
      label: 'Transação longa que ninguém fecha: idle in transaction que segura vacuum, lock e conexão',
      to: '/blog/transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao',
    },
    {
      label: 'Arquitetura e modernização de backend',
      to: '/servicos/arquitetura-e-modernizacao-backend',
    },
  ],
};

const en = {
  intro:
    'A recurring billing platform had one sentence in its runbook: "the database has a 3 second lock_timeout, no migration holds the queue for longer than that". The sentence came from an old incident, after which someone ran two ALTER ROLE commands. On a Tuesday, at 14:07, the pipeline ran an ALTER TABLE faturas ADD COLUMN, the kind of command that finishes in milliseconds. It spent eleven minutes waiting for a lock behind a reconciliation transaction open since 13:52, and behind it sat every query against the 84 million row table: the API pool of 40 connections ran out in 20 seconds, checkout answered 503 until 14:18 and 2,300 charges were not processed on time. The 3 second limit did exist, but on the application role; the migration ran with another role, where the value was zero. Over the next two weeks the team tried to fix it in three ways and found three new ways for the limit not to apply, or to apply and get in the way. This article shows what each limit really measures, in which scope each setting applies, why SET LOCAL and PgBouncer cancel the protection without telling anyone and how to build a migration runner that checks the limit in effect before running any command.',
  sections: [
    {
      title: 'Eleven minutes of waiting with lock_timeout configured',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The database was Postgres 17 with three relevant roles: app_api, used by the API; conciliacao, used by a job that matches invoices against the acquirer statement; and migrador, owner of the tables and used only by the deploy pipeline. The protection described in the runbook was these two lines, and that Tuesday migration was the third.',
        },
        { type: 'code', value: incidentCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'ALTER ROLE ... SET changes nothing in the database itself: it stores a default that is applied at the start of every session of that role. The migrador role never received any default, so the migration session started with the factory values, and the factory value of all four limits is zero, which means disabled. The source column of pg_settings tells where the value in effect came from: default means nobody set anything for that session. Running this query inside the session that executes the migration, and not in a psql opened with another user, is the only way to know what really applies.',
        },
        {
          type: 'paragraph',
          value:
            'The rest of the incident is the usual lock queue. The reconciliation job had read faturas inside a transaction opened at 13:52 and held an ACCESS SHARE lock on the table. The ALTER TABLE requested ACCESS EXCLUSIVE, joined the queue and started blocking every new request that conflicted with it, meaning every read and every write. With no limit, the command would wait for as long as the reconciliation lasted; it only got out of the way at 14:18, when the on-call engineer ran pg_cancel_backend on the migration pid.',
        },
        {
          type: 'paragraph',
          value:
            'The fix looked obvious: make the limit apply to the migration too. The three attempts that followed show why that is less direct than it seems.',
        },
        {
          type: 'list',
          items: [
            'Attempt 1: put SET LOCAL lock_timeout at the top of every migration file. It worked for transactional migrations and did nothing for the one creating an index with CONCURRENTLY, which waited 47 minutes for a forgotten session.',
            'Attempt 2: switch to a session SET. The pipeline connected through PgBouncer in transaction mode: the SET went to one connection, the DDL to another, and the 3 second limit showed up two nights later in a job that had nothing to do with the story.',
            'Attempt 3: ALTER ROLE migrador SET statement_timeout to 30 seconds. The limit now always applied, including to an index build over 84 million rows, which was cancelled at 30 seconds and left an invalid index behind.',
          ],
        },
      ],
    },
    {
      title: 'What each limit really measures',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Four parameters limit time in a session, and each one measures a different stretch. Confusing them is the origin of almost every "protected" migration that halts production: the team configures one, and the dangerous time goes through the stretch that parameter cannot see.',
        },
        { type: 'diagram', value: timelineEn },
        {
          type: 'table',
          columns: ['Limit', 'What it counts', 'What it does not cover', 'When it fires'],
          rows: [
            [
              'lock_timeout',
              'Each wait for a lock (table, row, advisory), separately',
              'The sum of the waits, the time spent executing after the lock is granted and the idle time between commands',
              'ERROR 55P03: cancels the command, the session survives',
            ],
            [
              'statement_timeout',
              'One command, from its arrival at the server to its end, lock wait included',
              'The gap between commands of the same transaction and the total duration of the transaction',
              'ERROR 57014: cancels the command, the session survives',
            ],
            [
              'idle_in_transaction_session_timeout',
              'The idle time between commands with the transaction open',
              'A transaction that keeps running commands',
              'FATAL 25P03: closes the connection and rolls the transaction back',
            ],
            [
              'transaction_timeout (17+)',
              'The whole transaction, running or idle',
              'A session outside a transaction and prepared transactions',
              'FATAL 25P04: closes the connection and rolls the transaction back',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The first surprising detail is that lock_timeout applies per acquisition, not per command. An ADD FOREIGN KEY locks both tables of the relationship; an ALTER TABLE on a partitioned table locks the parent and then each partition. Each of those waits has its own timer. The platform had an events table with 36 monthly partitions: with a 3 second lock_timeout, an ALTER TABLE on the parent could wait almost 3 seconds on each partition, one after the other, and spend close to 108 seconds holding ACCESS EXCLUSIVE on the parent, with every query queued, without ever hitting the limit. What puts a ceiling on the sum is statement_timeout.',
        },
        {
          type: 'paragraph',
          value:
            'The second detail is the reverse: statement_timeout does count the lock wait, but on its own it is a poor limit for DDL. A 30 second statement_timeout with no lock_timeout means the migration can spend 30 seconds in the lock queue with the whole table stalled behind it. The time the application can stand is the pool acquisition timeout and the request timeout, usually a few seconds. That is why the two limits work together: a short lock_timeout to bound the queue, a slightly larger statement_timeout to bound the whole command.',
        },
        {
          type: 'paragraph',
          value:
            'The third detail is what neither of them covers: the idle time between commands. A migration that runs BEGIN, executes an ALTER TABLE and then does any work on the client side, such as reading a file, calling a service or waiting for a confirmation, keeps ACCESS EXCLUSIVE for that whole gap, and neither lock_timeout nor statement_timeout is counting. That stretch belongs to idle_in_transaction_session_timeout and, from Postgres 17 on, to transaction_timeout, which bounds the transaction from start to finish.',
        },
        {
          type: 'paragraph',
          value:
            'The difference between the error codes also matters to whoever writes the runner. The first two limits cancel the command and leave the session alive, with the transaction aborted and waiting for ROLLBACK. The last two close the connection. And only 55P03 means "I could not get the lock in time, nothing was done, you may try again"; retrying automatically after a 57014 means repeating a command that already proved it does not fit in the time.',
        },
      ],
    },
    {
      title: 'Where each setting applies: instance, database, role, session and transaction',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The same parameter can be set in eight places, and the value in effect is the one from the most specific place. At session start the order of precedence is: configuration file, database default, role default, default for that role in that database and, above all of them, whatever came in the connection string. After that, SET and SET LOCAL override any default.',
        },
        {
          type: 'table',
          columns: ['Where it is set', 'Applies to', 'Takes effect', 'Trap'],
          rows: [
            [
              'postgresql.conf or ALTER SYSTEM',
              'Every session with no more specific value',
              'On configuration reload',
              'It hits manual maintenance, long routines and everything nobody remembered to exclude',
            ],
            [
              'ALTER DATABASE ... SET',
              'New sessions in that database',
              'On the next connection',
              'Connections already open in the pool keep the old value',
            ],
            [
              'ALTER ROLE ... SET',
              'New sessions of that role; overrides the database default',
              'On the next connection',
              'The migration runs with another role',
            ],
            [
              'ALTER ROLE ... IN DATABASE ... SET',
              'That role in that database; overrides the previous two',
              'On the next connection',
              'It is the place nobody remembers to check during the investigation',
            ],
            [
              'options=-c in the connection string or PGOPTIONS',
              'That connection; overrides database and role',
              'On connect',
              'A pooler on the path may reject or ignore the startup parameter',
            ],
            [
              'SET or set_config(..., false)',
              'The session, until RESET or disconnect',
              'Immediately',
              'It is undone if the transaction fails and leaks to the next use of a pooled connection',
            ],
            [
              'SET LOCAL or set_config(..., true)',
              'The current transaction',
              'Immediately, until COMMIT or ROLLBACK',
              'Outside a transaction it only raises a warning',
            ],
            [
              'SET clause of a function',
              'The execution of the function',
              'On entering the function',
              'statement_timeout does not rearm the timer of the command already running',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Database and role defaults live in pg_db_role_setting, and that is where the investigation should have started: the query below showed, in one row, that only app_api had a limit. Fixing it per role makes sense as a safety net, as long as each role gets the limit that fits its job. The reconciliation job, which was the one holding the lock, got a statement limit and an idle transaction limit; the API got an idle transaction limit; migrador got lock_timeout as a default and no statement_timeout, for a reason that shows up two sections below.',
        },
        { type: 'code', value: scopeCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The last query exists because of a detail that is easy to forget: database and role defaults are only read when the session starts. A pool that keeps connections open for days keeps the old values until it recycles them. After changing a default you have to restart the pools or wait for the maximum connection lifetime, and check through backend_start whether any session is still older than the change. There is no way to read from outside the value in effect in another session; only the session itself knows.',
        },
      ],
    },
    {
      title: 'SET LOCAL outside a transaction, SET behind PgBouncer and other ways for the limit not to apply',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The first two fix attempts failed because of session and transaction scope. Neither raised an error: the SET command was accepted, the pipeline log stayed green and the limit simply was not in effect when the DDL ran.',
        },
        { type: 'code', value: trapsCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'SET LOCAL lasts until the end of the current transaction. CREATE INDEX CONCURRENTLY cannot run inside a transaction block, so the migration tool executes that file without BEGIN, and the SET LOCAL at the top becomes a warning nobody reads. That is how the index build sat still for 47 minutes: it has to wait for the end of every older transaction that could see the table, there was a forgotten idle in transaction session in a terminal, and the migration session had lock_timeout at zero. This time production did not go down, because the concurrent index requests a lock that conflicts with neither reads nor writes, but the pipeline was stuck and autovacuum on the table was blocked for that whole time.',
        },
        {
          type: 'paragraph',
          value:
            'The second attempt replaced SET LOCAL with a session SET and ran into the pooler. In transaction mode, PgBouncer lends one server connection per transaction: the SET, which runs as an implicit single-command transaction, goes to one connection; the DDL that follows may go to another. And the connection that received the SET still carries it when it is lent to the next client.',
        },
        { type: 'diagram', value: poolerEn },
        {
          type: 'paragraph',
          value:
            'The practical rule is simple: a migration connects straight to Postgres, on a dedicated connection, and not through the pooler in transaction mode. If direct access does not exist, you can only trust what happens inside a single transaction, that is, BEGIN, SET LOCAL, DDL and COMMIT, which rules out every command that cannot run in a transaction. The other two traps in the block are smaller, but they show up in incident reviews often: a numeric value with no unit is read as milliseconds, and a session SET issued inside a transaction that fails goes back to the previous value along with the ROLLBACK, which leaves the next attempt with no limit.',
        },
        {
          type: 'paragraph',
          value:
            'The DO block case deserves attention because it looks like it works. The statement_timeout timer is armed when the command arrives at the server, with the value in effect at that instant; changing the parameter in the middle of the command rearms nothing. lock_timeout, on the other hand, is read on every lock wait, so the SET LOCAL inside the block applies to the following commands of the same block. A migration file that sets both inside a DO ends up with half the protection.',
        },
      ],
    },
    {
      title: 'When the limit applies and gets in the way: long commands and legitimate waits',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The third attempt made the limit really apply and exposed the opposite problem. With a 30 second statement_timeout as the default of the migrador role, the CREATE INDEX CONCURRENTLY on faturas was cancelled at 30 seconds. The result of an interrupted concurrent build is an index marked INVALID: it is useless for any query, but it keeps being updated on every write to the table, and a new attempt with the same name fails because the name already exists. The team only noticed days later, when the write cost looked odd.',
        },
        {
          type: 'paragraph',
          value:
            'A short lock_timeout causes the same effect by another route. The phases in which the concurrent index waits for old transactions to finish are lock waits and count towards lock_timeout. With 3 seconds, any transaction that lasts longer than that at the wrong moment kills a build that had already run for 20 minutes. Yet that wait hurts nobody: the command holds a lock that blocks neither reads nor writes. The short limit, which makes perfect sense for an ALTER TABLE, here only turns a harmless wait into an invalid index.',
        },
        {
          type: 'paragraph',
          value:
            'The conclusion is that no pair of values fits every migration. What exists are command classes, each with its own budget, and the class has to be declared in the migration, not inherited from a default.',
        },
        {
          type: 'table',
          columns: ['Class', 'Examples', 'lock_timeout', 'statement_timeout', 'Care'],
          rows: [
            [
              'Catalog only',
              'Nullable ADD COLUMN, DROP COLUMN, ADD CONSTRAINT ... NOT VALID, RENAME',
              '3 s',
              '15 s',
              'In a transaction, retrying when the error is 55P03',
            ],
            [
              'Long without blocking writes',
              'CREATE INDEX CONCURRENTLY, REINDEX CONCURRENTLY, VALIDATE CONSTRAINT',
              '10 min',
              '4 h',
              'Drop the INVALID index before retrying; follow it in pg_stat_progress_create_index',
            ],
            [
              'Batched backfill',
              'UPDATE by id range, 5 thousand rows at a time',
              '3 s',
              '30 s per batch',
              'One transaction per batch, with a pause between them',
            ],
            [
              'Table rewrite',
              'ALTER COLUMN TYPE that rewrites, VACUUM FULL, CLUSTER',
              'not applicable',
              'not applicable',
              'Do not run it under traffic: replace it with expand, migrate and contract',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The numbers come from two questions. For lock_timeout: how long can the application stand with the table stalled before the pool runs out and requests time out? On the platform, 20 seconds drained the pool, so 3 seconds left room. For statement_timeout in the fast class: how many lock waits can the command make in sequence, plus the execution time? With foreign keys and partitions, 15 seconds cover five full waits and still cut off the pathological case of the 36 partitions. For the long class, the limit is a generous estimate of the build time, only so that a forgotten command does not keep running until the next morning.',
        },
      ],
    },
    {
      title: 'A runner that fails closed: direct connection, verified limit and a budget per class',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The final version took the decision out of the migration files and the role defaults and put it in a single place: the function that executes each migration. It opens a dedicated, direct connection, applies the class budget as a session SET, reads back the value in effect and refuses to run if any mandatory limit is zero. The code below uses node-postgres.',
        },
        { type: 'code', value: runnerCode(comments.en) },
        { type: 'code', value: usageCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'Each decision there answers one of the failures of the previous weeks.',
        },
        {
          type: 'list',
          items: [
            'Dedicated, direct connection: the session SET and the DDL are guaranteed to be in the same session, and MIGRATION_DATABASE_URL points to the Postgres port, not to the pooler port.',
            'Session SET instead of SET LOCAL: it also applies to commands that do not run in a transaction. Since the connection is opened for one attempt and closed at the end, the value leaks to nobody and does not depend on ROLLBACK.',
            'Reading pg_settings after applying: the runner trusts the value in effect, not the command it sent. If a pooler, a proxy or a different version makes the SET not apply, the migration stops before the DDL, with a clear message.',
            'Class declared per migration: whoever writes a concurrent index has to say it is long and non-transactional; the default is the tight budget.',
            'Retry only for 55P03: the lock was not obtained, nothing was done and the queue was released within 3 seconds. A statement_timeout hit and a syntax error go up the first time.',
            'transaction_timeout only when the server is 17 or newer, and set to zero in the long class, where the expected duration is hours.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'With this runner, the migration from the incident would have ended differently: the ALTER TABLE would wait 3 seconds, receive 55P03, release the queue and try again a few seconds later, up to six times. The API would have seen six hiccups of 3 seconds instead of eleven minutes of queue, and the pipeline would have failed with a message pointing at the real problem: there is a long transaction holding the table.',
        },
      ],
    },
    {
      title: 'Checklist before the next migration',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A limit on the migration session protects the queue from the migration. It does not deal with whoever is holding the lock, and that is why the other half of the work is limiting the roles that open long transactions. The script below covers both halves.',
        },
        {
          type: 'ordered',
          items: [
            'Find out with which role, through which address and through which port the migration tool connects. If it goes through the pooler in transaction mode, create a direct path.',
            'Inside that session, query pg_settings for the four limits and read the source column. A zero value with source default is a migration with no protection.',
            'List pg_db_role_setting and confirm that the roles running reports, jobs and the API itself have idle_in_transaction_session_timeout, so that nobody holds a lock out of forgetfulness.',
            'Classify each migration: catalog only, long without blocking writes, batched backfill or rewrite. A rewrite does not go into the pipeline under traffic.',
            'Check that every migration outside a transaction sets the limits with a session SET, not with SET LOCAL.',
            'Make sure the retry removes what the previous attempt left: an INVALID index, a duplicated NOT VALID constraint, a column already created.',
            'Rehearse in staging with a transaction opened on purpose in another session. The migration has to fail in seconds with 55P03, not wait.',
            'Create an alert for a DDL command waiting on a lock for more than a few seconds in pg_stat_activity, with wait_event_type equal to Lock. It is the last barrier when all the others fail.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Item 7 is the one that would have prevented the original incident. The runbook sentence had never been tested: it was enough to open a transaction in one terminal, run the migration in another and watch it never give up.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can I set the limits in postgresql.conf and solve it for everyone at once?',
      answer:
        'As a general default it works, but it is rarely a good idea for statement_timeout: it starts applying to every session with no more specific value, including manual maintenance, loads and routines that need hours. The Postgres documentation itself advises against it. Tools such as pg_dump reset the limits in their own session, but internal scripts do not. The safest arrangement is a default per role for the application, reports and jobs, and an explicit limit in the session for migrations, verified before running. A global idle_in_transaction_session_timeout, on the other hand, is usually safe and catches exactly whoever holds the lock.',
    },
    {
      question: 'If statement_timeout already limits the whole command, what is lock_timeout for?',
      answer:
        'Because the damage of a DDL in the queue is proportional to the waiting time, not to the execution time. A catalog command executes in milliseconds, but while it waits for the lock it blocks every new query on the table. With only a 30 second statement_timeout, the table can stay stalled for 30 seconds. With a 3 second lock_timeout, the queue is released early and statement_timeout can be larger, to cover execution and the sum of the waits. The error codes are also different: 55P03 means nothing was done and retrying is worth it; 57014 means the command did not fit in the time.',
    },
    {
      question: 'Does transaction_timeout in Postgres 17 replace the other limits?',
      answer:
        'No, it complements them. transaction_timeout bounds the whole transaction, running or idle, and closes the gap of the time between commands and of transactions with many short commands. But it closes the connection instead of cancelling a command, it does not tell a lock wait from useful work and it does not apply to prepared transactions. For migrations, a short lock_timeout for the queue, statement_timeout for the command and transaction_timeout as the overall ceiling of the fast class still hold. In the long class, where the expected duration is hours, it should stay at zero.',
    },
  ],
  conclusion: {
    title: 'A limit nobody verified is just a sentence in the runbook',
    description:
      'statement_timeout and lock_timeout measure different things, apply in different scopes and fail silently when they are set in the wrong place: on the application role and not on the migration role, with SET LOCAL outside a transaction, with SET on a connection the pooler hands to another client. And when they apply to everything, they cancel the long command that was bothering nobody and leave an invalid index. Real protection has three parts: a budget per command class, applied on a direct, dedicated connection; reading the value in effect before executing, and refusing to run if it is zero; and an idle transaction limit on the roles that hold the locks. The rest is rehearsal: a transaction opened on purpose in staging shows in seconds whether the migration gives up or waits forever.',
    cta: 'Want to review your migration pipeline and your Postgres limits before the next ALTER TABLE holds the queue?',
  },
  related: [
    {
      label: 'The ALTER TABLE that halts production: the lock queue behind an innocent migration',
      to: '/blog/alter-table-que-para-a-producao-a-fila-de-locks-atras-de-uma-migracao-inocente',
    },
    {
      label: 'The long transaction nobody closes: idle in transaction holding back vacuum, locks and connections',
      to: '/blog/transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao',
    },
    {
      label: 'Backend architecture and modernization',
      to: '/servicos/arquitetura-e-modernizacao-backend',
    },
  ],
};

const es = {
  intro:
    'Una plataforma de cobro recurrente tenía una frase en su runbook: "la base tiene lock_timeout de 3 segundos, ninguna migración retiene la cola por más que eso". La frase venía de un incidente antiguo, después del cual alguien ejecutó dos ALTER ROLE. Un martes, a las 14:07, el pipeline ejecutó un ALTER TABLE faturas ADD COLUMN, el tipo de comando que termina en milisegundos. Pasó once minutos esperando un lock detrás de una transacción de conciliación abierta desde las 13:52, y detrás de él quedaron todas las consultas a la tabla de 84 millones de filas: el pool de 40 conexiones de la API se agotó en 20 segundos, el checkout respondió 503 hasta las 14:18 y 2.300 cobros dejaron de procesarse a tiempo. El límite de 3 segundos existía, pero en el rol de la aplicación; la migración corría con otro rol, en el que el valor era cero. En las dos semanas siguientes el equipo intentó corregirlo de tres maneras y encontró tres nuevas formas de que el límite no valiera, o de que valiera y estorbara. Este artículo muestra qué mide realmente cada límite, en qué ámbito vale cada configuración, por qué SET LOCAL y PgBouncer anulan la protección sin avisar y cómo construir un ejecutor de migraciones que comprueba el límite vigente antes de ejecutar cualquier comando.',
  sections: [
    {
      title: 'Once minutos de espera con lock_timeout configurado',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La base era un Postgres 17 con tres roles relevantes: app_api, usado por la API; conciliacao, usado por un job que cruza facturas con el extracto de la adquirente; y migrador, dueño de las tablas y usado solo por el pipeline de despliegue. La protección que describía el runbook eran estas dos líneas, y la migración de aquel martes era la tercera.',
        },
        { type: 'code', value: incidentCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'ALTER ROLE ... SET no cambia nada en la base en sí: guarda un valor por defecto que se aplica al inicio de cada sesión de ese rol. El rol migrador nunca recibió ningún valor por defecto, así que la sesión de la migración empezó con los valores de fábrica, y el valor de fábrica de los cuatro límites es cero, que significa desactivado. La columna source de pg_settings cuenta de dónde vino el valor vigente: default quiere decir que nadie definió nada para esa sesión. Ejecutar esta consulta dentro de la sesión que corre la migración, y no en un psql abierto con otro usuario, es la única forma de saber qué vale realmente.',
        },
        {
          type: 'paragraph',
          value:
            'El resto del incidente es la cola de locks de siempre. El job de conciliación había leído faturas dentro de una transacción abierta a las 13:52 y mantenía un ACCESS SHARE sobre la tabla. El ALTER TABLE pidió ACCESS EXCLUSIVE, entró en la cola y pasó a bloquear toda solicitud nueva que entrara en conflicto con él, es decir, toda lectura y toda escritura. Sin límite, el comando esperaría mientras durara la conciliación; solo se quitó de en medio a las 14:18, cuando la guardia ejecutó pg_cancel_backend sobre el pid de la migración.',
        },
        {
          type: 'paragraph',
          value:
            'La corrección parecía obvia: hacer que el límite valiera también para la migración. Los tres intentos siguientes muestran por qué eso es menos directo de lo que parece.',
        },
        {
          type: 'list',
          items: [
            'Intento 1: poner SET LOCAL lock_timeout al inicio de cada archivo de migración. Funcionó para las migraciones transaccionales y no hizo nada en la que creaba un índice con CONCURRENTLY, que pasó 47 minutos esperando una sesión olvidada.',
            'Intento 2: cambiarlo por un SET de sesión. El pipeline se conectaba por PgBouncer en modo transacción: el SET fue a una conexión, el DDL a otra, y el límite de 3 segundos apareció dos noches después en un job que no tenía nada que ver con la historia.',
            'Intento 3: ALTER ROLE migrador SET statement_timeout de 30 segundos. El límite pasó a valer siempre, incluso para la creación de un índice sobre 84 millones de filas, que fue cancelada a los 30 segundos y dejó un índice inválido.',
          ],
        },
      ],
    },
    {
      title: 'Qué mide realmente cada límite',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Cuatro parámetros limitan tiempo en una sesión, y cada uno mide un tramo distinto. La confusión entre ellos es el origen de casi toda migración "protegida" que detiene producción: el equipo configura uno, y el tiempo peligroso pasa por el tramo que ese parámetro no ve.',
        },
        { type: 'diagram', value: timelineEs },
        {
          type: 'table',
          columns: ['Límite', 'Qué cuenta', 'Qué no cubre', 'Cuando se dispara'],
          rows: [
            [
              'lock_timeout',
              'Cada espera por un lock (tabla, fila, advisory), por separado',
              'La suma de las esperas, el tiempo ejecutando después de obtener el lock y el tiempo detenido entre comandos',
              'ERROR 55P03: cancela el comando, la sesión continúa',
            ],
            [
              'statement_timeout',
              'Un comando, desde que llega al servidor hasta que termina, con la espera por lock incluida',
              'El intervalo entre comandos de la misma transacción y la duración total de la transacción',
              'ERROR 57014: cancela el comando, la sesión continúa',
            ],
            [
              'idle_in_transaction_session_timeout',
              'El tiempo detenido entre comandos con la transacción abierta',
              'Una transacción que sigue ejecutando comandos',
              'FATAL 25P03: cierra la conexión y deshace la transacción',
            ],
            [
              'transaction_timeout (17+)',
              'La transacción entera, ejecutando o detenida',
              'Una sesión fuera de transacción y las transacciones preparadas',
              'FATAL 25P04: cierra la conexión y deshace la transacción',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'El primer detalle que sorprende es que lock_timeout vale por adquisición, no por comando. Un ADD FOREIGN KEY bloquea las dos tablas de la relación; un ALTER TABLE sobre una tabla particionada bloquea al padre y después cada partición. Cada una de esas esperas tiene su propio cronómetro. La plataforma tenía una tabla de eventos con 36 particiones mensuales: con lock_timeout de 3 segundos, un ALTER TABLE sobre el padre podría esperar casi 3 segundos en cada partición, una tras otra, y pasar cerca de 108 segundos reteniendo el ACCESS EXCLUSIVE del padre, con todas las consultas en cola, sin llegar nunca al límite. Quien pone un techo a la suma es statement_timeout.',
        },
        {
          type: 'paragraph',
          value:
            'El segundo detalle es el inverso: statement_timeout sí cuenta la espera por lock, pero por sí solo es un mal límite para DDL. Un statement_timeout de 30 segundos, sin lock_timeout, significa que la migración puede pasar 30 segundos en la cola de locks con la tabla entera detenida detrás de ella. El tiempo que la aplicación aguanta es el tiempo de adquisición de conexión del pool y el timeout de las peticiones, normalmente pocos segundos. Por eso los dos límites trabajan juntos: lock_timeout corto para acotar la cola, statement_timeout un poco mayor para acotar el comando entero.',
        },
        {
          type: 'paragraph',
          value:
            'El tercer detalle es lo que ninguno de los dos cubre: el tiempo detenido entre comandos. Una migración que ejecuta BEGIN, corre un ALTER TABLE y después hace cualquier trabajo del lado del cliente, como leer un archivo, llamar a un servicio o esperar una confirmación, mantiene el ACCESS EXCLUSIVE durante todo ese intervalo, y ni lock_timeout ni statement_timeout están contando. Ese tramo pertenece a idle_in_transaction_session_timeout y, a partir de Postgres 17, a transaction_timeout, que acota la transacción de principio a fin.',
        },
        {
          type: 'paragraph',
          value:
            'La diferencia entre los códigos de error también importa para quien escribe el ejecutor. Los dos primeros límites cancelan el comando y dejan la sesión viva, con la transacción abortada y esperando ROLLBACK. Los dos últimos cierran la conexión. Y solo el 55P03 quiere decir "no conseguí el lock a tiempo, no se hizo nada, puedes reintentar"; reintentar automáticamente después de un 57014 es repetir un comando que ya demostró que no cabe en el tiempo.',
        },
      ],
    },
    {
      title: 'Dónde vale cada configuración: instancia, base, rol, sesión y transacción',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El mismo parámetro puede definirse en ocho lugares, y el valor vigente es el del lugar más específico. Al iniciar la sesión el orden de precedencia es: archivo de configuración, valor por defecto de la base, valor por defecto del rol, valor por defecto del rol en esa base y, por encima de todos, lo que vino en la cadena de conexión. Después de eso, SET y SET LOCAL se imponen a cualquier valor por defecto.',
        },
        {
          type: 'table',
          columns: ['Dónde se define', 'Vale para', 'Empieza a valer', 'Trampa'],
          rows: [
            [
              'postgresql.conf o ALTER SYSTEM',
              'Toda sesión sin un valor más específico',
              'Al recargar la configuración',
              'Alcanza el mantenimiento manual, las rutinas largas y todo lo que nadie recordó excluir',
            ],
            [
              'ALTER DATABASE ... SET',
              'Sesiones nuevas en esa base',
              'En la próxima conexión',
              'Las conexiones ya abiertas en el pool siguen con el valor anterior',
            ],
            [
              'ALTER ROLE ... SET',
              'Sesiones nuevas de ese rol; se impone al valor de la base',
              'En la próxima conexión',
              'La migración corre con otro rol',
            ],
            [
              'ALTER ROLE ... IN DATABASE ... SET',
              'Ese rol en esa base; se impone a los dos anteriores',
              'En la próxima conexión',
              'Es el lugar que nadie recuerda revisar durante la investigación',
            ],
            [
              'options=-c en la cadena de conexión o PGOPTIONS',
              'Esa conexión; se impone a base y rol',
              'Al conectar',
              'Un pooler en el camino puede rechazar o ignorar el parámetro de inicio',
            ],
            [
              'SET o set_config(..., false)',
              'La sesión, hasta RESET o desconexión',
              'De inmediato',
              'Se deshace si la transacción falla y se filtra al siguiente uso de una conexión del pool',
            ],
            [
              'SET LOCAL o set_config(..., true)',
              'La transacción actual',
              'De inmediato, hasta COMMIT o ROLLBACK',
              'Fuera de una transacción solo genera un aviso',
            ],
            [
              'Cláusula SET de una función',
              'La ejecución de la función',
              'Al entrar en la función',
              'statement_timeout no rearma el cronómetro del comando que ya empezó',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Los valores por defecto por base y por rol están en pg_db_role_setting, y ahí debió empezar la investigación: la consulta de abajo mostraba, en una fila, que solo app_api tenía límite. La corrección por rol tiene sentido como red de seguridad, siempre que cada rol reciba el límite adecuado a su trabajo. El job de conciliación, que era quien retenía el lock, recibió límite de comando y de transacción detenida; la API recibió límite de transacción detenida; migrador recibió lock_timeout por defecto y ningún statement_timeout, por un motivo que aparece dos secciones más adelante.',
        },
        { type: 'code', value: scopeCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'La última consulta existe por un detalle fácil de olvidar: el valor por defecto de base y de rol solo se lee cuando empieza la sesión. Un pool que mantiene conexiones abiertas durante días sigue con los valores anteriores hasta reciclarlas. Después de cambiar un valor por defecto hay que reiniciar los pools o esperar el tiempo de vida máximo de las conexiones, y comprobar con backend_start si todavía existe alguna sesión más vieja que el cambio. No hay forma de leer desde afuera el valor vigente en otra sesión; solo la propia sesión lo sabe.',
        },
      ],
    },
    {
      title: 'SET LOCAL fuera de transacción, SET detrás de PgBouncer y otras formas de que el límite no valga',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Los dos primeros intentos de corrección fallaron por el ámbito de sesión y de transacción. Ninguno generó error: el comando SET fue aceptado, el log del pipeline quedó en verde y el límite simplemente no estaba vigente cuando corrió el DDL.',
        },
        { type: 'code', value: trapsCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'SET LOCAL dura hasta el final de la transacción actual. CREATE INDEX CONCURRENTLY no puede ejecutarse dentro de un bloque de transacción, así que la herramienta de migración ejecuta ese archivo sin BEGIN, y el SET LOCAL del inicio se convierte en un aviso que nadie lee. Así fue como la creación del índice quedó 47 minutos detenida: tiene que esperar el fin de toda transacción más antigua que pueda ver la tabla, había una sesión idle in transaction olvidada en una terminal, y la sesión de la migración tenía lock_timeout en cero. Esta vez producción no cayó, porque el índice concurrente pide un lock que no entra en conflicto con lecturas ni con escrituras, pero el pipeline quedó atascado y el autovacuum de la tabla quedó bloqueado durante todo ese tiempo.',
        },
        {
          type: 'paragraph',
          value:
            'El segundo intento cambió SET LOCAL por un SET de sesión y chocó con el pooler. En modo transacción, PgBouncer presta una conexión de servidor por transacción: el SET, que corre como una transacción implícita de un solo comando, va a una conexión; el DDL siguiente puede ir a otra. Y la conexión que recibió el SET sigue con él cuando se presta al siguiente cliente.',
        },
        { type: 'diagram', value: poolerEs },
        {
          type: 'paragraph',
          value:
            'La regla práctica es simple: la migración se conecta directo a Postgres, con una conexión dedicada, y no por el pooler en modo transacción. Si el acceso directo no existe, solo se puede confiar en lo que ocurre dentro de una única transacción, es decir, BEGIN, SET LOCAL, DDL y COMMIT, lo que excluye todo comando que no puede ejecutarse en transacción. Las otras dos trampas del bloque son menores, pero aparecen con frecuencia en las revisiones de incidentes: un valor numérico sin unidad se lee en milisegundos, y un SET de sesión hecho dentro de una transacción que falla vuelve al valor anterior junto con el ROLLBACK, lo que deja el siguiente intento sin límite.',
        },
        {
          type: 'paragraph',
          value:
            'El caso del bloque DO merece atención porque parece funcionar. El cronómetro de statement_timeout se arma cuando el comando llega al servidor, con el valor vigente en ese instante; cambiar el parámetro a mitad del comando no rearma nada. En cambio lock_timeout se lee en cada espera por lock, así que el SET LOCAL dentro del bloque vale para los comandos siguientes del mismo bloque. Un archivo de migración que define los dos dentro de un DO se queda con la mitad de la protección.',
        },
      ],
    },
    {
      title: 'Cuando el límite vale y estorba: comandos largos y esperas legítimas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El tercer intento hizo que el límite valiera de verdad y mostró el problema opuesto. Con statement_timeout de 30 segundos como valor por defecto del rol migrador, el CREATE INDEX CONCURRENTLY sobre faturas fue cancelado a los 30 segundos. El resultado de una creación concurrente interrumpida es un índice marcado como INVALID: no sirve para ninguna consulta, pero sigue actualizándose en cada escritura sobre la tabla, y un nuevo intento con el mismo nombre falla porque el nombre ya existe. El equipo solo lo notó días después, al extrañarse por el costo de escritura.',
        },
        {
          type: 'paragraph',
          value:
            'El lock_timeout corto causa el mismo efecto por otro camino. Las fases en las que el índice concurrente espera el fin de transacciones antiguas son esperas por lock y cuentan para lock_timeout. Con 3 segundos, cualquier transacción que dure más que eso en el momento equivocado tumba una construcción que ya llevaba 20 minutos. Solo que esa espera no perjudica a nadie: el comando retiene un lock que no bloquea lecturas ni escrituras. El límite corto, que tiene todo el sentido para un ALTER TABLE, aquí solo convierte una espera inofensiva en un índice inválido.',
        },
        {
          type: 'paragraph',
          value:
            'La conclusión es que no existe un par de valores que sirva para toda migración. Lo que existe son clases de comando, cada una con su presupuesto, y la clase tiene que declararse en la migración, no heredarse de un valor por defecto.',
        },
        {
          type: 'table',
          columns: ['Clase', 'Ejemplos', 'lock_timeout', 'statement_timeout', 'Cuidado'],
          rows: [
            [
              'Solo catálogo',
              'ADD COLUMN anulable, DROP COLUMN, ADD CONSTRAINT ... NOT VALID, RENAME',
              '3 s',
              '15 s',
              'En transacción, con reintento cuando el error sea 55P03',
            ],
            [
              'Largo sin bloquear escritura',
              'CREATE INDEX CONCURRENTLY, REINDEX CONCURRENTLY, VALIDATE CONSTRAINT',
              '10 min',
              '4 h',
              'Eliminar el índice INVALID antes de repetir; seguirlo en pg_stat_progress_create_index',
            ],
            [
              'Relleno por lotes',
              'UPDATE por rango de id, 5 mil filas por vez',
              '3 s',
              '30 s por lote',
              'Una transacción por lote, con pausa entre ellas',
            ],
            [
              'Reescritura de la tabla',
              'ALTER COLUMN TYPE que reescribe, VACUUM FULL, CLUSTER',
              'no aplica',
              'no aplica',
              'No ejecutarla con tráfico: cambiarla por expandir, migrar y contraer',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Los números salen de dos preguntas. Para lock_timeout: ¿cuánto tiempo aguanta la aplicación con la tabla detenida antes de que el pool se agote y las peticiones expiren? En la plataforma, 20 segundos agotaban el pool, así que 3 segundos dejaban margen. Para statement_timeout de la clase rápida: ¿cuántas esperas de lock puede hacer el comando en secuencia, más el tiempo de ejecución? Con clave foránea y particiones, 15 segundos cubren cinco esperas completas y además cortan el caso patológico de las 36 particiones. Para la clase larga, el límite es una estimación generosa del tiempo de construcción, solo para que un comando olvidado no siga corriendo hasta la mañana siguiente.',
        },
      ],
    },
    {
      title: 'Un ejecutor que falla cerrado: conexión directa, límite comprobado y presupuesto por clase',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La versión final sacó la decisión de los archivos de migración y de los valores por defecto de los roles y la puso en un solo lugar: la función que ejecuta cada migración. Abre una conexión dedicada y directa, aplica el presupuesto de la clase como SET de sesión, vuelve a leer el valor vigente y se niega a ejecutar si algún límite obligatorio está en cero. El código de abajo usa node-postgres.',
        },
        { type: 'code', value: runnerCode(comments.es) },
        { type: 'code', value: usageCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Cada decisión ahí responde a una de las fallas de las semanas anteriores.',
        },
        {
          type: 'list',
          items: [
            'Conexión dedicada y directa: el SET de sesión y el DDL están garantizados en la misma sesión, y MIGRATION_DATABASE_URL apunta al puerto de Postgres, no al del pooler.',
            'SET de sesión en lugar de SET LOCAL: vale también para los comandos que no corren en transacción. Como la conexión se abre para un intento y se cierra al final, el valor no se filtra a nadie ni depende del ROLLBACK.',
            'Lectura de pg_settings después de aplicar: el ejecutor confía en el valor vigente, no en el comando que envió. Si un pooler, un proxy o una versión distinta hace que el SET no valga, la migración se detiene antes del DDL, con un mensaje claro.',
            'Clase declarada por migración: quien escribe un índice concurrente tiene que decir que es largo y no transaccional; el valor por defecto es el presupuesto ajustado.',
            'Reintento solo para 55P03: el lock no se obtuvo, no se hizo nada y la cola quedó liberada en 3 segundos. Un statement_timeout agotado y un error de sintaxis suben a la primera.',
            'transaction_timeout solo cuando el servidor es 17 o más nuevo, y en cero en la clase larga, en la que la duración esperada es de horas.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Con este ejecutor, la migración del incidente habría tenido otro desenlace: el ALTER TABLE esperaría 3 segundos, recibiría 55P03, liberaría la cola y lo intentaría de nuevo unos segundos después, hasta seis veces. La API habría visto seis tropiezos de 3 segundos en lugar de once minutos de cola, y el pipeline habría fallado con un mensaje que señala el verdadero problema: hay una transacción larga reteniendo la tabla.',
        },
      ],
    },
    {
      title: 'Checklist antes de la próxima migración',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El límite en la sesión de la migración protege la cola frente a la migración. No resuelve quién está reteniendo el lock, y por eso la otra mitad del trabajo es limitar los roles que abren transacciones largas. El guion de abajo cubre las dos mitades.',
        },
        {
          type: 'ordered',
          items: [
            'Averigua con qué rol, por qué dirección y por qué puerto se conecta la herramienta de migración. Si es por el pooler en modo transacción, crea un camino directo.',
            'Dentro de esa sesión, consulta pg_settings para los cuatro límites y lee la columna source. Un valor cero con source default es una migración sin protección.',
            'Lista pg_db_role_setting y confirma que los roles que ejecutan reportes, jobs y la propia API tienen idle_in_transaction_session_timeout, para que nadie retenga un lock por olvido.',
            'Clasifica cada migración: solo catálogo, larga sin bloquear escritura, relleno por lotes o reescritura. La reescritura no entra al pipeline con tráfico.',
            'Verifica que toda migración fuera de transacción defina los límites con SET de sesión, y no con SET LOCAL.',
            'Asegura que el reintento elimine lo que dejó el intento anterior: índice INVALID, constraint NOT VALID duplicada, columna ya creada.',
            'Ensaya en staging con una transacción abierta a propósito en otra sesión. La migración tiene que fallar en segundos con 55P03, no esperar.',
            'Crea una alerta para un comando de DDL que espera un lock desde hace más de unos segundos en pg_stat_activity, con wait_event_type igual a Lock. Es la última barrera cuando todas las demás fallen.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'El punto 7 es el que habría evitado el incidente original. La frase del runbook nunca se había probado: bastaba abrir una transacción en una terminal, ejecutar la migración en otra y observar que no desistía.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo definir los límites en postgresql.conf y resolverlo para todos de una vez?',
      answer:
        'Como valor por defecto general funciona, pero rara vez es una buena idea para statement_timeout: pasa a valer para toda sesión que no tenga un valor más específico, incluidos el mantenimiento manual, las cargas y las rutinas que necesitan horas. La propia documentación de Postgres lo desaconseja. Herramientas como pg_dump ponen los límites en cero en su propia sesión, pero los scripts internos no lo hacen. El arreglo más seguro es un valor por defecto por rol para aplicación, reportes y jobs, y un límite explícito en la sesión para la migración, comprobado antes de ejecutar. Un idle_in_transaction_session_timeout global, en cambio, suele ser seguro y atrapa justamente a quien retiene el lock.',
    },
    {
      question: 'Si statement_timeout ya limita el comando entero, ¿para qué sirve lock_timeout?',
      answer:
        'Porque el daño de un DDL en la cola es proporcional al tiempo de espera, no al tiempo de ejecución. Un comando de catálogo se ejecuta en milisegundos, pero mientras espera el lock bloquea toda consulta nueva sobre la tabla. Con solo un statement_timeout de 30 segundos, la tabla puede quedar 30 segundos detenida. Con lock_timeout de 3 segundos, la cola se libera pronto y statement_timeout puede ser mayor, para cubrir la ejecución y la suma de las esperas. Además los códigos de error son distintos: 55P03 indica que no se hizo nada y vale la pena reintentar; 57014 indica que el comando no cupo en el tiempo.',
    },
    {
      question: '¿El transaction_timeout de Postgres 17 reemplaza a los otros límites?',
      answer:
        'No, los complementa. transaction_timeout acota la transacción entera, ejecutando o detenida, y cierra el hueco del tiempo entre comandos y de las transacciones con muchos comandos cortos. Pero cierra la conexión en lugar de cancelar un comando, no distingue una espera por lock del trabajo útil y no se aplica a las transacciones preparadas. Para migraciones siguen valiendo lock_timeout corto para la cola, statement_timeout para el comando y transaction_timeout como techo general de la clase rápida. En la clase larga, en la que la duración esperada es de horas, debe quedar en cero.',
    },
  ],
  conclusion: {
    title: 'Un límite que nadie comprobó es solo una frase en el runbook',
    description:
      'statement_timeout y lock_timeout miden cosas distintas, valen en ámbitos distintos y fallan en silencio cuando se definen en el lugar equivocado: en el rol de la aplicación y no en el de la migración, con SET LOCAL fuera de una transacción, con SET en una conexión que el pooler entrega a otro cliente. Y cuando valen para todo, cancelan el comando largo que no molestaba a nadie y dejan un índice inválido. La protección de verdad tiene tres partes: presupuesto por clase de comando, aplicado en una conexión directa y dedicada; lectura del valor vigente antes de ejecutar, con negativa si está en cero; y límite de transacción detenida en los roles que retienen los locks. El resto es ensayo: una transacción abierta a propósito en staging muestra en segundos si la migración desiste o si espera para siempre.',
    cta: '¿Quieres revisar el pipeline de migraciones y los límites de tu Postgres antes de que el próximo ALTER TABLE retenga la cola?',
  },
  related: [
    {
      label: 'El ALTER TABLE que detiene producción: la cola de locks detrás de una migración inocente',
      to: '/blog/alter-table-que-para-a-producao-a-fila-de-locks-atras-de-uma-migracao-inocente',
    },
    {
      label: 'La transacción larga que nadie cierra: idle in transaction que retiene vacuum, locks y conexiones',
      to: '/blog/transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao',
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
