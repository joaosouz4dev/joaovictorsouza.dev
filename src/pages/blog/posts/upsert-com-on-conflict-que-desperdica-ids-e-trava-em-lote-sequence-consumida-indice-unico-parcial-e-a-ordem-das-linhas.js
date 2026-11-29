// Conteudo do artigo: upsert com ON CONFLICT que desperdica ids e trava em lote. Como o comando
// executa para cada linha proposta (default avaliado antes do conflito), por que o indice unico
// parcial exige o predicado no alvo do conflito, por que a ordem das linhas do lote decide o
// deadlock e como escrever um upsert em lote que so propoe o que e novo ou mudou.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    a1: 'A tabela como nasceu, quatro anos atrás.',
    a2: 'O upsert usado por todo importador, em lotes de 1.000 linhas.',
    a3: '... até 1.000 linhas por comando',
    b1: 'Um lote de 1.000 linhas em que todas já existem.',
    b2: '(o mesmo INSERT ... ON CONFLICT DO UPDATE, com 1.000 contatos já cadastrados)',
    b3: 'Mil ids gastos, nenhuma linha nova.',
    b4: 'igual antes e depois',
    b5: 'Quanto da faixa do integer já foi consumido.',
    c1: 'Segunda-feira: a exclusão lógica troca a constraint por um índice único parcial.',
    c2: 'O upsert antigo deixa de encontrar um árbitro.',
    c3: 'O alvo do conflito precisa repetir o predicado do índice.',
    c4: 'Índice único não é constraint: ON CONSTRAINT não enxerga.',
    d1: 'Quinta-feira: o mesmo telefone duas vezes no mesmo comando.',
    e1: 'DO NOTHING não devolve a linha que já existia.',
    e2: '(0 linhas) quando o contato já existe',
    e3: 'Segundo comando, só quando o primeiro volta vazio. Na mesma consulta não funciona.',
    e4: 'Para saber o que cada linha virou: xmax é zero só na linha recém-inserida.',
    u1: 'Uma linha por telefone: a mais recente do arquivo vence.',
    u2: 'Só propõe o que é novo ou mudou: o resto não gasta id, lock nem WAL.',
    u3: 'Todos os lotes travam as linhas na mesma ordem.',
    u4: 'Rede de segurança para a corrida: não reescreve linha igual.',
    u5: '40P01 é deadlock: nada foi gravado, vale repetir. Qualquer outro erro sobe.',
  },
  en: {
    a1: 'The table as it was born, four years ago.',
    a2: 'The upsert used by every importer, in batches of 1,000 rows.',
    a3: '... up to 1,000 rows per command',
    b1: 'A batch of 1,000 rows in which every row already exists.',
    b2: '(the same INSERT ... ON CONFLICT DO UPDATE, with 1,000 contacts already stored)',
    b3: 'A thousand ids spent, no new row.',
    b4: 'same before and after',
    b5: 'How much of the integer range is already consumed.',
    c1: 'Monday: soft delete replaces the constraint with a partial unique index.',
    c2: 'The old upsert no longer finds an arbiter.',
    c3: 'The conflict target has to repeat the index predicate.',
    c4: 'A unique index is not a constraint: ON CONSTRAINT does not see it.',
    d1: 'Thursday: the same phone number twice in the same command.',
    e1: 'DO NOTHING does not return the row that already existed.',
    e2: '(0 rows) when the contact already exists',
    e3: 'Second command, only when the first comes back empty. It does not work in the same query.',
    e4: 'To know what each row became: xmax is zero only on the freshly inserted row.',
    u1: 'One row per phone number: the most recent one in the file wins.',
    u2: 'Only proposes what is new or changed: the rest costs no id, lock or WAL.',
    u3: 'Every batch locks the rows in the same order.',
    u4: 'Safety net for the race: does not rewrite an identical row.',
    u5: '40P01 is a deadlock: nothing was written, retrying is safe. Any other error is rethrown.',
  },
  es: {
    a1: 'La tabla como nació, hace cuatro años.',
    a2: 'El upsert usado por todos los importadores, en lotes de 1.000 filas.',
    a3: '... hasta 1.000 filas por comando',
    b1: 'Un lote de 1.000 filas en el que todas ya existen.',
    b2: '(el mismo INSERT ... ON CONFLICT DO UPDATE, con 1.000 contactos ya registrados)',
    b3: 'Mil ids gastados, ninguna fila nueva.',
    b4: 'igual antes y después',
    b5: 'Cuánto del rango del integer ya se consumió.',
    c1: 'Lunes: el borrado lógico cambia la constraint por un índice único parcial.',
    c2: 'El upsert antiguo deja de encontrar un árbitro.',
    c3: 'El objetivo del conflicto tiene que repetir el predicado del índice.',
    c4: 'Un índice único no es una constraint: ON CONSTRAINT no lo ve.',
    d1: 'Jueves: el mismo teléfono dos veces en el mismo comando.',
    e1: 'DO NOTHING no devuelve la fila que ya existía.',
    e2: '(0 filas) cuando el contacto ya existe',
    e3: 'Segundo comando, solo cuando el primero vuelve vacío. En la misma consulta no funciona.',
    e4: 'Para saber en qué se convirtió cada fila: xmax es cero solo en la fila recién insertada.',
    u1: 'Una fila por teléfono: la más reciente del archivo gana.',
    u2: 'Solo propone lo nuevo o lo que cambió: el resto no gasta id, lock ni WAL.',
    u3: 'Todos los lotes bloquean las filas en el mismo orden.',
    u4: 'Red de seguridad para la carrera: no reescribe una fila idéntica.',
    u5: '40P01 es deadlock: no se grabó nada, vale reintentar. Cualquier otro error sube.',
  },
};

const incidentCode = (c) => `-- ${c.a1}
CREATE TABLE contatos (
  id            serial PRIMARY KEY,
  conta_id      bigint      NOT NULL,
  telefone      text        NOT NULL,
  nome          text,
  email         text,
  atualizado_em timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contatos_conta_telefone_key UNIQUE (conta_id, telefone)
);

-- ${c.a2}
INSERT INTO contatos (conta_id, telefone, nome, email)
VALUES (812, '+5511988880001', 'Ana Prado',  'ana@exemplo.com'),
       (812, '+5511988880002', 'Bruno Lima', NULL)
       -- ${c.a3}
ON CONFLICT (conta_id, telefone)
DO UPDATE SET nome          = excluded.nome,
              email         = excluded.email,
              atualizado_em = now();`;

const sequenceCode = (c) => `-- ${c.b1}
SELECT last_value FROM contatos_id_seq;              -- 1908412117

-- ${c.b2}
-- INSERT 0 1000

-- ${c.b3}
SELECT last_value FROM contatos_id_seq;              -- 1908413117
SELECT count(*) FROM contatos WHERE conta_id = 812;  -- ${c.b4}

-- ${c.b5}
SELECT last_value,
       round(100.0 * last_value / 2147483647, 1) AS pct_usado,
       2147483647 - last_value                   AS restantes
  FROM pg_sequences
 WHERE sequencename = 'contatos_id_seq';
--  last_value | pct_usado | restantes
--  1908413117 |      88.9 | 239070530`;

const partialCode = (c) => `-- ${c.c1}
ALTER TABLE contatos ADD COLUMN removido_em timestamptz;
ALTER TABLE contatos DROP CONSTRAINT contatos_conta_telefone_key;
CREATE UNIQUE INDEX contatos_conta_telefone_ativos
    ON contatos (conta_id, telefone)
 WHERE removido_em IS NULL;

-- ${c.c2}
INSERT INTO contatos (conta_id, telefone, nome)
VALUES (812, '+5511988880001', 'Ana Prado')
ON CONFLICT (conta_id, telefone)
DO UPDATE SET nome = excluded.nome;
-- ERROR:  there is no unique or exclusion constraint matching the ON CONFLICT specification
-- SQLSTATE: 42P10

-- ${c.c3}
INSERT INTO contatos (conta_id, telefone, nome)
VALUES (812, '+5511988880001', 'Ana Prado')
ON CONFLICT (conta_id, telefone) WHERE removido_em IS NULL
DO UPDATE SET nome = excluded.nome;
-- INSERT 0 1

-- ${c.c4}
INSERT INTO contatos (conta_id, telefone, nome)
VALUES (812, '+5511988880001', 'Ana Prado')
ON CONFLICT ON CONSTRAINT contatos_conta_telefone_ativos
DO UPDATE SET nome = excluded.nome;
-- ERROR:  constraint "contatos_conta_telefone_ativos" for table "contatos" does not exist`;

const duplicateCode = (c) => `-- ${c.d1}
INSERT INTO contatos (conta_id, telefone, nome)
VALUES (812, '+5511988880001', 'Ana Prado'),
       (812, '+5511988880001', 'Ana P. Souza')
ON CONFLICT (conta_id, telefone) WHERE removido_em IS NULL
DO UPDATE SET nome = excluded.nome;
-- ERROR:  ON CONFLICT DO UPDATE command cannot affect row a second time
-- HINT:   Ensure that no rows proposed for insertion within the same command
--         have duplicate constrained values.
-- SQLSTATE: 21000`;

const returningCode = (c) => `-- ${c.e1}
INSERT INTO contatos (conta_id, telefone, nome)
VALUES (812, '+5511988880001', 'Ana Prado')
ON CONFLICT (conta_id, telefone) WHERE removido_em IS NULL
DO NOTHING
RETURNING id;
-- ${c.e2}

-- ${c.e3}
SELECT id
  FROM contatos
 WHERE conta_id = 812
   AND telefone = '+5511988880001'
   AND removido_em IS NULL;

-- ${c.e4}
INSERT INTO contatos (conta_id, telefone, nome)
VALUES (812, '+5511988880001', 'Ana Prado')
ON CONFLICT (conta_id, telefone) WHERE removido_em IS NULL
DO UPDATE SET nome = excluded.nome
RETURNING id, (xmax = 0) AS inserida;`;

const upsertCode = (c) => `// upsert-contatos.js
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const UPSERT = \`
WITH bruto AS (
  SELECT *
    FROM unnest($2::text[], $3::text[], $4::text[], $5::timestamptz[])
         AS t(telefone, nome, email, atualizado_em)
), lote AS (
  -- ${c.u1}
  SELECT DISTINCT ON (telefone) telefone, nome, email, atualizado_em
    FROM bruto
   ORDER BY telefone, atualizado_em DESC
)
INSERT INTO contatos (conta_id, telefone, nome, email, atualizado_em)
SELECT $1::bigint, l.telefone, l.nome, l.email, l.atualizado_em
  FROM lote l
  LEFT JOIN contatos c
         ON c.conta_id = $1::bigint
        AND c.telefone = l.telefone
        AND c.removido_em IS NULL
 -- ${c.u2}
 WHERE c.id IS NULL
    OR (c.nome, c.email) IS DISTINCT FROM (l.nome, l.email)
 -- ${c.u3}
 ORDER BY l.telefone
ON CONFLICT (conta_id, telefone) WHERE removido_em IS NULL
DO UPDATE SET nome          = excluded.nome,
              email         = excluded.email,
              atualizado_em = excluded.atualizado_em
 -- ${c.u4}
 WHERE (contatos.nome, contatos.email) IS DISTINCT FROM (excluded.nome, excluded.email)
RETURNING id, (xmax = 0) AS inserida\`;

export async function upsertContatos(contaId, linhas, tentativas = 4) {
  const params = [
    contaId,
    linhas.map((l) => l.telefone),
    linhas.map((l) => l.nome),
    linhas.map((l) => l.email),
    linhas.map((l) => l.atualizadoEm),
  ];
  const distintas = new Set(params[1]).size;

  for (let tentativa = 1; ; tentativa += 1) {
    try {
      const { rows } = await pool.query(UPSERT, params);
      const inseridas = rows.filter((r) => r.inserida).length;
      return {
        inseridas,
        atualizadas: rows.length - inseridas,
        semMudanca: distintas - rows.length,
      };
    } catch (err) {
      // ${c.u5}
      if (err.code !== '40P01' || tentativa >= tentativas) throw err;
      await sleep(50 * 2 ** tentativa + Math.random() * 100);
    }
  }
}`;

const flowPt = `linha proposta pelo INSERT
  |
  1. avalia os defaults ............ nextval('contatos_id_seq')   <- o id é gasto aqui
  2. dispara triggers BEFORE INSERT
  3. procura a chave no índice árbitro
       |
       +-- não achou -> insere a linha e as entradas de índice
       |
       +-- achou ----> trava a linha existente
                       (se outra transação a segura, espera ela terminar)
                         |
                         +-- DO NOTHING ................ descarta a proposta
                         +-- DO UPDATE, WHERE verdadeiro  cria nova versão da linha
                         +-- DO UPDATE, WHERE falso ..... não escreve, mas a linha fica travada`;

const flowEn = `row proposed by the INSERT
  |
  1. evaluates the defaults ........ nextval('contatos_id_seq')   <- the id is spent here
  2. fires BEFORE INSERT triggers
  3. looks up the key in the arbiter index
       |
       +-- not found -> inserts the row and its index entries
       |
       +-- found ----> locks the existing row
                       (if another transaction holds it, waits for it to finish)
                         |
                         +-- DO NOTHING ................ discards the proposal
                         +-- DO UPDATE, WHERE true ..... creates a new row version
                         +-- DO UPDATE, WHERE false .... writes nothing, but the row stays locked`;

const flowEs = `fila propuesta por el INSERT
  |
  1. evalúa los defaults ........... nextval('contatos_id_seq')   <- el id se gasta aquí
  2. dispara triggers BEFORE INSERT
  3. busca la clave en el índice árbitro
       |
       +-- no la encontró -> inserta la fila y las entradas de índice
       |
       +-- la encontró ----> bloquea la fila existente
                             (si otra transacción la retiene, espera a que termine)
                               |
                               +-- DO NOTHING ................. descarta la propuesta
                               +-- DO UPDATE, WHERE verdadero . crea una nueva versión de la fila
                               +-- DO UPDATE, WHERE falso ..... no escribe, pero la fila queda bloqueada`;

const deadlockPt = `worker A (lista "clientes ativos")          worker B (lista "black friday")
lote na ordem do arquivo                    lote na ordem do arquivo

linha 1: ...880001 -> trava o contato 1
                                            linha 1: ...880002 -> trava o contato 2
linha 2: ...880002 -> espera B
                                            linha 2: ...880001 -> espera A

            ... 1 segundo (deadlock_timeout) ...

ERROR 40P01: deadlock detected              segue e conclui o lote
lote de 1.000 linhas desfeito
nova tentativa, mesma ordem, mesmo risco`;

const deadlockEn = `worker A ("active customers" list)          worker B ("black friday" list)
batch in file order                         batch in file order

row 1: ...880001 -> locks contact 1
                                            row 1: ...880002 -> locks contact 2
row 2: ...880002 -> waits for B
                                            row 2: ...880001 -> waits for A

            ... 1 second (deadlock_timeout) ...

ERROR 40P01: deadlock detected              carries on and finishes the batch
batch of 1,000 rows rolled back
retry, same order, same risk`;

const deadlockEs = `worker A (lista "clientes activos")         worker B (lista "black friday")
lote en el orden del archivo                lote en el orden del archivo

fila 1: ...880001 -> bloquea el contacto 1
                                            fila 1: ...880002 -> bloquea el contacto 2
fila 2: ...880002 -> espera a B
                                            fila 2: ...880001 -> espera a A

            ... 1 segundo (deadlock_timeout) ...

ERROR 40P01: deadlock detected              sigue y termina el lote
lote de 1.000 filas deshecho
reintento, mismo orden, mismo riesgo`;

const pt = {
  intro:
    'Uma plataforma de CRM com atendimento por WhatsApp guardava 46 milhões de contatos em uma tabela alimentada por um único comando: INSERT ... ON CONFLICT DO UPDATE, em lotes de 1.000 linhas. O comando tinha quatro anos, nunca tinha dado problema e aparecia no onboarding como o jeito certo de escrever "insere ou atualiza". Em uma única semana ele falhou de quatro formas. Na segunda-feira, depois de uma migração que trocou a constraint única por um índice único parcial para suportar exclusão lógica, toda importação passou a falhar com 42P10. Na quarta, durante uma campanha, dois workers importando listas com contatos em comum produziram 37 deadlocks por hora, cada um desfazendo um lote inteiro. Na quinta, um arquivo com o mesmo telefone em duas linhas derrubou o lote com 21000. E na sexta alguém olhou a sequence: o id, um integer, estava em 1,908 bilhão para uma tabela de 46 milhões de linhas, e a sincronização noturna gastava 38 milhões de valores por noite. Faltavam seis noites para a tabela parar de aceitar contatos. Este artigo mostra como o ON CONFLICT executa de verdade para cada linha, por que cada um desses sintomas é comportamento documentado e como escrever um upsert em lote que não desperdiça ids, não entra em deadlock e não reescreve linhas que não mudaram.',
  sections: [
    {
      title: 'Quatro falhas em uma semana com o mesmo comando',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O banco era um Postgres 16. A tabela contatos recebia escrita de três lugares: o importador de arquivos CSV, a API que cadastra um contato quando chega a primeira mensagem e uma sincronização noturna que reenviava a base inteira do ERP dos clientes maiores. Os três usavam a mesma função, que montava o comando abaixo.',
        },
        { type: 'code', value: incidentCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'É o upsert que todo tutorial ensina, e ele está correto: sob concorrência, duas sessões que tentam cadastrar o mesmo telefone não geram duplicata nem erro de chave única. O que o tutorial não conta é o que o comando faz além disso. Ele avalia os valores default de toda linha antes de saber se ela vai ser inserida, depende de o planejador encontrar um índice que sirva de árbitro, trava as linhas na ordem em que elas aparecem no lote e escreve uma versão nova da linha mesmo quando nada mudou.',
        },
        {
          type: 'list',
          items: [
            'Segunda-feira, 10:40: o deploy da exclusão lógica substitui a constraint única por um índice único parcial. Até as 12:15, toda importação falha com "there is no unique or exclusion constraint matching the ON CONFLICT specification".',
            'Quarta-feira: campanha de fim de ano. Dois workers importam listas diferentes da mesma conta, com milhares de contatos em comum. O log registra 37 deadlocks por hora, e cada um desfaz um lote de 1.000 linhas que é reenviado na mesma ordem.',
            'Quinta-feira: um cliente envia um arquivo em que o mesmo telefone aparece duas vezes. O lote inteiro falha com "ON CONFLICT DO UPDATE command cannot affect row a second time".',
            'Sexta-feira: ao investigar o volume de escrita da madrugada, alguém consulta a sequence do id e encontra 1.908.413.117 em uma coluna integer cujo limite é 2.147.483.647.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Nenhuma das quatro falhas é bug do Postgres, e nenhuma aparece em teste com uma sessão e dez linhas. Todas saem do mesmo lugar: a sequência de passos que o comando executa para cada linha proposta.',
        },
      ],
    },
    {
      title: 'O que o ON CONFLICT faz com cada linha proposta',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O Postgres não decide entre inserir e atualizar olhando o lote inteiro. Ele trata cada linha do INSERT como uma proposta de inserção e só descobre o conflito no fim do caminho, depois de ter feito quase todo o trabalho de um INSERT comum.',
        },
        { type: 'diagram', value: flowPt },
        {
          type: 'paragraph',
          value:
            'O passo 1 explica a sexta-feira. O default de uma coluna serial ou identity é uma chamada a nextval, e ela acontece antes de o índice ser consultado. A sequence não sabe se o valor virou linha e não devolve o valor quando a proposta termina em UPDATE ou é descartada. Um upsert que só atualiza linhas existentes consome ids exatamente como se estivesse inserindo.',
        },
        { type: 'code', value: sequenceCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A conta fecha com a história da tabela. A sincronização noturna tinha entrado em produção 49 noites antes e propunha 38 milhões de linhas por noite, quase todas idênticas ao que já estava gravado: 49 vezes 38 milhões dá 1,86 bilhão de valores gastos sem criar contato nenhum. Os 239 milhões restantes cobriam seis noites. Lacuna em sequence é normal e não deve ser combatida; o problema aqui é a taxa de consumo, que deixou de ter qualquer relação com o crescimento da tabela.',
        },
        {
          type: 'paragraph',
          value:
            'O passo 2 guarda outra surpresa: os triggers BEFORE INSERT de linha disparam para toda proposta, inclusive as que terminam em UPDATE. Um trigger que normaliza o telefone funciona bem assim; um que grava auditoria de "contato criado" passa a registrar criações que nunca aconteceram. E o passo 3 é onde nascem as outras três falhas: a escolha do índice árbitro, a trava da linha existente e a decisão de escrever ou não.',
        },
      ],
    },
    {
      title: 'Índice único parcial: o árbitro que o comando não encontra',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A exclusão lógica exigia que um telefone removido pudesse ser cadastrado de novo na mesma conta. A constraint UNIQUE (conta_id, telefone) impedia isso, então a migração a substituiu por um índice único que vale só para contatos ativos. A regra de negócio ficou certa e o upsert parou de funcionar.',
        },
        { type: 'code', value: partialCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'ON CONFLICT (conta_id, telefone) não nomeia um índice: ele descreve um, e o planejador procura índices únicos que correspondam à descrição. Esse processo se chama inferência do árbitro. Um índice parcial só é aceito quando o comando traz um predicado que implique o predicado do índice, e sem a cláusula WHERE no alvo do conflito não há implicação possível. O erro aparece no planejamento, antes de qualquer linha ser tocada, o que pelo menos torna a falha total e imediata.',
        },
        {
          type: 'table',
          columns: ['Forma do alvo', 'Com o que casa', 'Armadilha'],
          rows: [
            [
              'ON CONFLICT (colunas)',
              'Constraint única ou índice único não parcial com exatamente essas colunas',
              'Não casa com índice parcial: 42P10 em todo comando',
            ],
            [
              'ON CONFLICT (colunas) WHERE predicado',
              'Índice único parcial cujo predicado é implicado pelo do comando; índices não parciais com as mesmas colunas também servem',
              'O predicado só escolhe o índice, não filtra linhas. Escreva com literais, igual ao índice: com parâmetro, um plano genérico não consegue provar a implicação',
            ],
            [
              'ON CONFLICT (coluna, expressão)',
              'Índice único de expressão, como (conta_id, lower(email))',
              'A expressão tem de ser a mesma do índice; lower(email) e email não casam',
            ],
            [
              'ON CONFLICT ON CONSTRAINT nome',
              'Uma constraint pelo nome',
              'Índice único criado com CREATE INDEX não é constraint; renomear a constraint quebra o comando',
            ],
            [
              'ON CONFLICT DO NOTHING, sem alvo',
              'Qualquer violação de unicidade ou exclusão',
              'Esconde conflitos que você não previu; não é aceito com DO UPDATE',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Duas consequências do índice parcial merecem decisão explícita. A primeira: o predicado do alvo não filtra nada. Uma linha proposta com removido_em preenchido não entra no índice, não conflita com ninguém e é inserida sempre. A segunda: quando o contato existente está removido, o upsert não o reativa, cria uma linha nova com outro id. Conversas, etiquetas e histórico continuam apontando para o id antigo. Se a regra desejada for reativar, ela precisa ser escrita como um UPDATE antes do upsert; o índice parcial não faz isso por você.',
        },
        {
          type: 'paragraph',
          value:
            'Vale lembrar também que o árbitro é um só. Se a tabela tiver outro índice único, por exemplo em (conta_id, email), um conflito nele não é tratado pelo ON CONFLICT que nomeia o telefone: o comando falha com 23505, como um INSERT qualquer.',
        },
      ],
    },
    {
      title: 'Deadlock em lote: a ordem das linhas decide',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Quando a linha proposta encontra uma linha existente, o Postgres trava essa linha, e a trava dura até o fim da transação. Um comando com 1.000 linhas adquire até 1.000 travas, uma de cada vez, na ordem em que as linhas aparecem no lote. Se dois comandos concorrentes têm contatos em comum e os percorrem em ordens diferentes, o cenário clássico de deadlock está montado.',
        },
        { type: 'diagram', value: deadlockPt },
        {
          type: 'paragraph',
          value:
            'O mesmo vale para chaves que ainda não existem: se duas transações propõem o mesmo telefone novo, a segunda espera a primeira terminar para saber se há conflito. O Postgres resolve o impasse depois de deadlock_timeout, que por padrão é 1 segundo, cancelando uma das transações com 40P01. Ninguém fica travado para sempre, mas o lote cancelado é refeito do zero, e se a nova tentativa usa a ordem do arquivo ela volta a correr o mesmo risco. Os 37 deadlocks por hora da quarta-feira eram poucos lotes colidindo repetidamente.',
        },
        {
          type: 'paragraph',
          value:
            'A correção é fazer todos os escritores travarem as linhas na mesma ordem. No upsert em lote isso significa ordenar as linhas pela chave do conflito, de preferência no próprio SQL: um INSERT ... SELECT ... ORDER BY entrega as linhas ao executor já ordenadas, e todo comando que usa a mesma consulta usa a mesma regra de ordenação, com a mesma collation. Ordenar em cada aplicação, com a função de comparação de cada linguagem, reintroduz ordens diferentes entre escritores. A regra também precisa valer para quem não é lote: uma transação que atualiza vários contatos, um por comando, deve seguir a mesma ordem.',
        },
        { type: 'code', value: duplicateCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'A falha da quinta-feira mora no mesmo lugar. Dentro de um único comando, a segunda linha com a mesma chave encontraria a linha que o próprio comando acabou de inserir ou atualizar, e o resultado dependeria da ordem das linhas. O Postgres se recusa a escolher e aborta com 21000. A deduplicação tem de acontecer antes do INSERT, com uma regra explícita de qual linha vence, e DISTINCT ON com ORDER BY resolve as duas coisas de uma vez: uma linha por chave e o lote já ordenado.',
        },
      ],
    },
    {
      title: 'DO NOTHING que não devolve a linha e DO UPDATE que reescreve sem mudar nada',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A API que cadastra o contato na primeira mensagem usava uma variação: DO NOTHING com RETURNING id, para obter o id do contato existindo ele ou não. Só que RETURNING devolve apenas as linhas que o comando inseriu ou atualizou. Quando o contato já existe, o resultado vem vazio, e o código que lia rows[0].id quebrava de forma intermitente, só para contatos antigos.',
        },
        { type: 'code', value: returningCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'O segundo SELECT precisa ser um comando separado. A versão em uma consulta só, com CTE e UNION ALL, usa um único snapshot: se outra transação inseriu o contato depois que o snapshot foi tirado, o INSERT detecta o conflito e não insere, e o SELECT não enxerga a linha. Em READ COMMITTED, um comando novo recebe um snapshot novo e encontra a linha. A alternativa comum é trocar por DO UPDATE SET nome = excluded.nome só para forçar o RETURNING, e ela funciona, mas paga o custo descrito na segunda linha da tabela abaixo.',
        },
        {
          type: 'table',
          columns: ['Variante', 'Linha já existe e é igual', 'Cria nova versão?', 'RETURNING devolve?', 'Gasta id?'],
          rows: [
            ['DO NOTHING', 'Descarta a proposta', 'Não', 'Não', 'Sim'],
            [
              'DO UPDATE SET ... sem WHERE',
              'Atualiza mesmo sem diferença',
              'Sim: tupla morta, entradas de índice e WAL',
              'Sim',
              'Sim',
            ],
            [
              'DO UPDATE ... WHERE ... IS DISTINCT FROM',
              'Trava a linha e não escreve',
              'Não',
              'Não',
              'Sim',
            ],
            [
              'Filtro antes do INSERT e DO UPDATE com WHERE',
              'A linha nem é proposta',
              'Não',
              'Não',
              'Não',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A variante da segunda linha era exatamente a sincronização noturna. Atualizar uma linha com os mesmos valores não é uma operação vazia no Postgres: cria uma versão nova, deixa a antiga como tupla morta, gera WAL e, como o upsert original atribuía atualizado_em = now(), a linha mudava de fato a cada noite. Eram 38 milhões de versões mortas por madrugada em uma tabela de 46 milhões de linhas, o que explicava o autovacuum permanentemente ocupado e os 61 GB de WAL da janela. A cláusula WHERE no DO UPDATE elimina a escrita, mas a linha ainda é proposta e travada, e o id ainda é gasto. Só o filtro antes do INSERT elimina os três custos.',
        },
      ],
    },
    {
      title: 'Um upsert em lote que só propõe o que mudou',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A versão que substituiu o comando original junta as correções em uma consulta só. O lote chega como arrays, é deduplicado, comparado com a tabela e ordenado antes de virar proposta de inserção. O ON CONFLICT continua lá, agora no papel para o qual ele é insubstituível: resolver a corrida entre duas sessões que tentam gravar a mesma chave ao mesmo tempo.',
        },
        { type: 'code', value: upsertCode(comments.pt) },
        {
          type: 'list',
          items: [
            'unnest com arrays tipados mantém o comando com cinco parâmetros para qualquer tamanho de lote e evita montar SQL com milhares de marcadores.',
            'DISTINCT ON (telefone) com ORDER BY telefone, atualizado_em DESC define qual linha duplicada vence e elimina o erro 21000.',
            'O LEFT JOIN é uma leitura comum, sem trava. Ele descarta as linhas idênticas antes da proposta: elas não avaliam default, não gastam id, não travam nada e não geram WAL.',
            'ORDER BY l.telefone faz todo lote adquirir as travas na mesma ordem, que é o que remove o deadlock entre importadores.',
            'O WHERE do DO UPDATE cobre a janela entre a leitura e a escrita: se outra sessão gravou os mesmos valores nesse intervalo, a linha não é reescrita.',
            'RETURNING com xmax = 0 separa inserções de atualizações. É um detalhe de implementação estável há muitas versões, mas não documentado como contrato; se a contagem for crítica, valide a cada upgrade.',
            'A nova tentativa em 40P01 continua existindo, porque ordenar o lote não protege contra transações que travam contatos por outros caminhos.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Com essa consulta, a sincronização noturna passou a propor cerca de 210 mil linhas por noite, as que de fato tinham mudado, em vez de 38 milhões. O consumo da sequence caiu na mesma proporção: os 239 milhões de valores restantes passaram de seis noites para mais de três anos, tempo suficiente para migrar o id para bigint com calma. O WAL da janela caiu de 61 GB para 2,4 GB, e em três semanas de campanha não houve nenhum deadlock entre importadores.',
        },
        {
          type: 'paragraph',
          value:
            'Duas alternativas aparecem sempre nessa discussão. MERGE, disponível a partir do Postgres 15, só avalia defaults na ação INSERT, então não gasta id para linha que casa; em compensação ele não arbitra a corrida entre duas inserções simultâneas, que termina em erro 23505 e exige nova tentativa. E id bigint torna o desperdício inofensivo do ponto de vista do limite, mas não remove a escrita inútil, as travas nem os deadlocks. As duas são boas escolhas; nenhuma dispensa propor menos linhas e em ordem.',
        },
      ],
    },
    {
      title: 'Checklist para revisar os upserts do seu sistema',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O upsert costuma ser escrito uma vez e copiado por anos. Vale revisar cada um com estas perguntas, de preferência antes da próxima migração de índice ou do próximo pico de importação.',
        },
        {
          type: 'ordered',
          items: [
            'Compare o avanço diário da sequence com o número de linhas inseridas no mesmo período. Se a sequence anda dezenas de vezes mais rápido que a tabela, algum upsert está propondo linhas que já existem.',
            'Confira o tipo do id e da sequence de toda tabela que recebe upsert em volume. Integer com carga completa recorrente é uma contagem regressiva.',
            'Liste os índices únicos da tabela e confirme qual deles cada ON CONFLICT infere. Se o índice for parcial ou de expressão, o alvo do conflito precisa repetir o predicado e a expressão.',
            'Trate a troca de constraint por índice parcial como mudança de contrato: procure todo ON CONFLICT que usa aquelas colunas antes do deploy, inclusive em outros serviços.',
            'Verifique se todo lote é ordenado pela chave do conflito no SQL, e se as transações que alteram várias linhas seguem a mesma ordem.',
            'Garanta que o lote é deduplicado pela chave do conflito, com regra explícita de qual linha vence.',
            'Procure DO UPDATE sem WHERE e atribuições como atualizado_em = now(), que transformam toda proposta em escrita real.',
            'Revise todo código que lê RETURNING de um upsert: DO NOTHING e DO UPDATE com WHERE falso não devolvem a linha existente.',
            'Trate 40P01 com nova tentativa e espera aleatória, e acompanhe a contagem de deadlocks em pg_stat_database para saber se a ordenação está funcionando.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'O primeiro item é o mais barato e o que mais revela: uma única consulta a pg_sequences, repetida em dois dias seguidos, teria mostrado o problema 49 noites antes.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Trocar o INSERT ... ON CONFLICT por MERGE resolve o desperdício de ids?',
      answer:
        'Resolve o desperdício, mas troca uma garantia por outra. No MERGE os defaults só são avaliados na ação INSERT, então linhas que casam não consomem a sequence. Em compensação, o MERGE não usa a inserção especulativa do ON CONFLICT: se duas sessões executam o MERGE ao mesmo tempo para uma chave que ainda não existe, as duas decidem inserir e uma delas falha com violação de unicidade, que a aplicação precisa capturar e repetir. Para carga em lote com um único escritor por chave, MERGE é uma ótima escolha. Para cadastro concorrente vindo de várias sessões, o ON CONFLICT com filtro antes do INSERT entrega o mesmo resultado sem o erro.',
    },
    {
      question: 'Posso recuperar os ids desperdiçados com setval ou reorganizando a tabela?',
      answer:
        'Não com segurança. Voltar a sequence com setval para reaproveitar lacunas faz o nextval devolver valores que podem colidir com ids já usados mais adiante, e renumerar as linhas exige atualizar toda chave estrangeira, cache, evento e sistema externo que guardou o id antigo. Lacuna em sequence é comportamento esperado e não deve ser tratada como defeito. O que se corrige é a taxa de consumo, propondo menos linhas, e o tamanho da faixa, migrando a coluna e a sequence para bigint. Com bigint, mesmo 38 milhões de valores por noite levariam centenas de milhões de anos para esgotar a faixa.',
    },
    {
      question: 'Ordenar o lote garante que nunca mais haverá deadlock?',
      answer:
        'Garante que dois upserts em lote com a mesma regra de ordenação não se travam um no outro por causa das linhas da mesma tabela. Não cobre o resto: uma transação que atualiza contatos em outra ordem, um lote que mexe em duas tabelas enquanto outro processo faz o caminho inverso, travas vindas de chaves estrangeiras ou um segundo índice único com conflitos em outra sequência. Por isso a ordenação anda junto com transações curtas e com nova tentativa em 40P01. Se dois importadores da mesma conta nunca precisam rodar ao mesmo tempo, um advisory lock de transação por conta elimina a concorrência na origem.',
    },
  ],
  conclusion: {
    title: 'Upsert é um INSERT que muda de ideia no fim',
    description:
      'O ON CONFLICT faz bem aquilo para que foi criado: decidir, sob concorrência, se uma chave já existe. Todo o resto do comportamento vem de ele ser um INSERT até o último passo. O default é avaliado antes do conflito, e por isso cada linha proposta gasta um id. O árbitro é inferido pela descrição do índice, e por isso um índice parcial exige o predicado no alvo. As travas são adquiridas na ordem do lote, e por isso dois arquivos com os mesmos contatos em ordens diferentes entram em deadlock. E DO UPDATE sem condição escreve uma versão nova mesmo quando nada mudou. A correção não é abandonar o comando, é mandar menos trabalho para ele: deduplicar, comparar com a tabela, ordenar pela chave e deixar o ON CONFLICT cuidar só da corrida. Uma consulta diária à sequence mostra se isso está funcionando.',
    cta: 'Quer revisar os upserts, as importações em lote e o consumo de sequences do seu Postgres antes do próximo pico?',
  },
  related: [
    {
      label: 'Sequence que pula números e ID que acaba: cache de sequence, rollback, integer que estoura e a migração para bigint',
      to: '/blog/sequence-que-pula-numeros-e-id-que-acaba-cache-de-sequence-rollback-integer-que-estoura-e-a-migracao-para-bigint',
    },
    {
      label: 'Deadlock em produção: quando duas transações corretas se travam uma na outra',
      to: '/blog/deadlock-em-producao-quando-duas-transacoes-corretas-se-travam-uma-na-outra',
    },
    {
      label: 'Arquitetura e modernização de backend',
      to: '/servicos/arquitetura-e-modernizacao-backend',
    },
  ],
};

const en = {
  intro:
    'A CRM platform with WhatsApp support kept 46 million contacts in a table fed by a single command: INSERT ... ON CONFLICT DO UPDATE, in batches of 1,000 rows. The command was four years old, had never caused trouble and showed up in onboarding as the right way to write "insert or update". In a single week it failed in four ways. On Monday, after a migration that replaced the unique constraint with a partial unique index to support soft delete, every import started failing with 42P10. On Wednesday, during a campaign, two workers importing lists with contacts in common produced 37 deadlocks per hour, each one rolling back a whole batch. On Thursday, a file with the same phone number on two lines brought the batch down with 21000. And on Friday someone looked at the sequence: the id, an integer, was at 1.908 billion for a table of 46 million rows, and the nightly sync was spending 38 million values per night. The table was six nights away from refusing new contacts. This article shows how ON CONFLICT really executes for each row, why each of these symptoms is documented behavior and how to write a batch upsert that does not waste ids, does not deadlock and does not rewrite rows that did not change.',
  sections: [
    {
      title: 'Four failures in one week with the same command',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The database was Postgres 16. The contatos table was written from three places: the CSV file importer, the API that registers a contact when the first message arrives and a nightly sync that resent the entire base from the ERP of the largest customers. All three used the same function, which built the command below.',
        },
        { type: 'code', value: incidentCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'It is the upsert every tutorial teaches, and it is correct: under concurrency, two sessions trying to register the same phone number produce neither a duplicate nor a unique key error. What the tutorial does not tell is what the command does besides that. It evaluates the default values of every row before knowing whether the row will be inserted, depends on the planner finding an index that can act as arbiter, locks rows in the order they appear in the batch and writes a new row version even when nothing changed.',
        },
        {
          type: 'list',
          items: [
            'Monday, 10:40: the soft delete deploy replaces the unique constraint with a partial unique index. Until 12:15, every import fails with "there is no unique or exclusion constraint matching the ON CONFLICT specification".',
            'Wednesday: year-end campaign. Two workers import different lists for the same account, with thousands of contacts in common. The log records 37 deadlocks per hour, and each one rolls back a batch of 1,000 rows that is resent in the same order.',
            'Thursday: a customer uploads a file in which the same phone number appears twice. The whole batch fails with "ON CONFLICT DO UPDATE command cannot affect row a second time".',
            'Friday: while investigating the overnight write volume, someone queries the id sequence and finds 1,908,413,117 on an integer column whose limit is 2,147,483,647.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'None of the four failures is a Postgres bug, and none shows up in a test with one session and ten rows. They all come from the same place: the sequence of steps the command runs for each proposed row.',
        },
      ],
    },
    {
      title: 'What ON CONFLICT does with each proposed row',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Postgres does not choose between inserting and updating by looking at the whole batch. It treats each row of the INSERT as a proposed insertion and only discovers the conflict at the end of the path, after doing almost all the work of an ordinary INSERT.',
        },
        { type: 'diagram', value: flowEn },
        {
          type: 'paragraph',
          value:
            'Step 1 explains Friday. The default of a serial or identity column is a call to nextval, and it happens before the index is consulted. The sequence does not know whether the value became a row and does not give the value back when the proposal ends as an UPDATE or is discarded. An upsert that only updates existing rows consumes ids exactly as if it were inserting.',
        },
        { type: 'code', value: sequenceCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The arithmetic matches the history of the table. The nightly sync had gone to production 49 nights earlier and proposed 38 million rows per night, almost all identical to what was already stored: 49 times 38 million is 1.86 billion values spent without creating a single contact. The remaining 239 million covered six nights. Gaps in a sequence are normal and should not be fought; the problem here is the consumption rate, which no longer had any relation to the growth of the table.',
        },
        {
          type: 'paragraph',
          value:
            'Step 2 holds another surprise: row-level BEFORE INSERT triggers fire for every proposal, including the ones that end as an UPDATE. A trigger that normalizes the phone number works fine that way; one that writes a "contact created" audit record starts logging creations that never happened. And step 3 is where the other three failures are born: the choice of the arbiter index, the lock on the existing row and the decision to write or not.',
        },
      ],
    },
    {
      title: 'Partial unique index: the arbiter the command cannot find',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Soft delete required that a removed phone number could be registered again in the same account. The UNIQUE (conta_id, telefone) constraint prevented that, so the migration replaced it with a unique index that applies only to active contacts. The business rule became right and the upsert stopped working.',
        },
        { type: 'code', value: partialCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'ON CONFLICT (conta_id, telefone) does not name an index: it describes one, and the planner looks for unique indexes that match the description. This process is called arbiter inference. A partial index is only accepted when the command carries a predicate that implies the index predicate, and without the WHERE clause in the conflict target no implication is possible. The error shows up at planning time, before any row is touched, which at least makes the failure total and immediate.',
        },
        {
          type: 'table',
          columns: ['Target form', 'What it matches', 'Trap'],
          rows: [
            [
              'ON CONFLICT (columns)',
              'A unique constraint or non-partial unique index with exactly those columns',
              'Does not match a partial index: 42P10 on every command',
            ],
            [
              'ON CONFLICT (columns) WHERE predicate',
              'A partial unique index whose predicate is implied by the one in the command; non-partial indexes on the same columns also qualify',
              'The predicate only picks the index, it does not filter rows. Write it with literals, just like the index: with a parameter, a generic plan cannot prove the implication',
            ],
            [
              'ON CONFLICT (column, expression)',
              'A unique expression index, such as (conta_id, lower(email))',
              'The expression has to be the same as in the index; lower(email) and email do not match',
            ],
            [
              'ON CONFLICT ON CONSTRAINT name',
              'A constraint by name',
              'A unique index created with CREATE INDEX is not a constraint; renaming the constraint breaks the command',
            ],
            [
              'ON CONFLICT DO NOTHING, no target',
              'Any uniqueness or exclusion violation',
              'Hides conflicts you did not anticipate; not accepted with DO UPDATE',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Two consequences of the partial index deserve an explicit decision. First: the target predicate filters nothing. A proposed row with removido_em filled in does not enter the index, conflicts with nobody and is always inserted. Second: when the existing contact is removed, the upsert does not reactivate it, it creates a new row with another id. Conversations, tags and history keep pointing to the old id. If the desired rule is to reactivate, it has to be written as an UPDATE before the upsert; the partial index does not do that for you.',
        },
        {
          type: 'paragraph',
          value:
            'It is also worth remembering that there is only one arbiter. If the table has another unique index, for example on (conta_id, email), a conflict there is not handled by the ON CONFLICT that names the phone number: the command fails with 23505, like any INSERT.',
        },
      ],
    },
    {
      title: 'Deadlocks in batches: row order decides',
      blocks: [
        {
          type: 'paragraph',
          value:
            'When the proposed row finds an existing row, Postgres locks that row, and the lock lasts until the end of the transaction. A command with 1,000 rows acquires up to 1,000 locks, one at a time, in the order the rows appear in the batch. If two concurrent commands share contacts and walk through them in different orders, the classic deadlock scenario is set.',
        },
        { type: 'diagram', value: deadlockEn },
        {
          type: 'paragraph',
          value:
            'The same applies to keys that do not exist yet: if two transactions propose the same new phone number, the second waits for the first to finish to learn whether there is a conflict. Postgres breaks the standoff after deadlock_timeout, which defaults to 1 second, by canceling one of the transactions with 40P01. Nobody stays stuck forever, but the canceled batch is redone from scratch, and if the retry uses the file order it runs the same risk again. The 37 deadlocks per hour on Wednesday were a few batches colliding repeatedly.',
        },
        {
          type: 'paragraph',
          value:
            'The fix is to make every writer lock rows in the same order. In a batch upsert that means sorting the rows by the conflict key, preferably in SQL itself: an INSERT ... SELECT ... ORDER BY hands the rows to the executor already sorted, and every command using the same query uses the same ordering rule, with the same collation. Sorting in each application, with the comparison function of each language, brings back different orders between writers. The rule also has to hold for code that is not a batch: a transaction that updates several contacts, one per command, should follow the same order.',
        },
        { type: 'code', value: duplicateCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The Thursday failure lives in the same place. Within a single command, the second row with the same key would find the row the command itself has just inserted or updated, and the result would depend on row order. Postgres refuses to choose and aborts with 21000. Deduplication has to happen before the INSERT, with an explicit rule for which row wins, and DISTINCT ON with ORDER BY solves both things at once: one row per key and a batch that is already sorted.',
        },
      ],
    },
    {
      title: 'DO NOTHING that does not return the row and DO UPDATE that rewrites without changing anything',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The API that registers the contact on the first message used a variation: DO NOTHING with RETURNING id, to get the contact id whether it existed or not. But RETURNING only returns the rows the command inserted or updated. When the contact already exists, the result comes back empty, and the code reading rows[0].id broke intermittently, only for old contacts.',
        },
        { type: 'code', value: returningCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The second SELECT has to be a separate command. The single-query version, with a CTE and UNION ALL, uses a single snapshot: if another transaction inserted the contact after the snapshot was taken, the INSERT detects the conflict and does not insert, and the SELECT does not see the row. In READ COMMITTED, a new command gets a new snapshot and finds the row. The common alternative is to switch to DO UPDATE SET nome = excluded.nome just to force RETURNING, and it works, but it pays the cost described in the second row of the table below.',
        },
        {
          type: 'table',
          columns: ['Variant', 'Row already exists and is identical', 'Creates a new version?', 'Does RETURNING return it?', 'Spends an id?'],
          rows: [
            ['DO NOTHING', 'Discards the proposal', 'No', 'No', 'Yes'],
            [
              'DO UPDATE SET ... without WHERE',
              'Updates even with no difference',
              'Yes: dead tuple, index entries and WAL',
              'Yes',
              'Yes',
            ],
            [
              'DO UPDATE ... WHERE ... IS DISTINCT FROM',
              'Locks the row and does not write',
              'No',
              'No',
              'Yes',
            ],
            [
              'Filter before the INSERT plus DO UPDATE with WHERE',
              'The row is not even proposed',
              'No',
              'No',
              'No',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The variant in the second row was exactly the nightly sync. Updating a row with the same values is not an empty operation in Postgres: it creates a new version, leaves the old one as a dead tuple, generates WAL and, since the original upsert assigned atualizado_em = now(), the row really did change every night. That was 38 million dead versions per night in a table of 46 million rows, which explained the permanently busy autovacuum and the 61 GB of WAL in the window. The WHERE clause in DO UPDATE removes the write, but the row is still proposed and locked, and the id is still spent. Only the filter before the INSERT removes all three costs.',
        },
      ],
    },
    {
      title: 'A batch upsert that only proposes what changed',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The version that replaced the original command combines the fixes in a single query. The batch arrives as arrays, is deduplicated, compared with the table and sorted before becoming a proposed insertion. ON CONFLICT is still there, now in the role for which it is irreplaceable: settling the race between two sessions that try to write the same key at the same time.',
        },
        { type: 'code', value: upsertCode(comments.en) },
        {
          type: 'list',
          items: [
            'unnest with typed arrays keeps the command at five parameters for any batch size and avoids building SQL with thousands of placeholders.',
            'DISTINCT ON (telefone) with ORDER BY telefone, atualizado_em DESC defines which duplicate row wins and removes the 21000 error.',
            'The LEFT JOIN is an ordinary read, with no lock. It drops identical rows before the proposal: they evaluate no default, spend no id, lock nothing and generate no WAL.',
            'ORDER BY l.telefone makes every batch acquire locks in the same order, which is what removes the deadlock between importers.',
            'The WHERE in DO UPDATE covers the window between the read and the write: if another session stored the same values in that interval, the row is not rewritten.',
            'RETURNING with xmax = 0 separates inserts from updates. It is an implementation detail that has been stable for many versions, but it is not documented as a contract; if the count is critical, validate it on every upgrade.',
            'The retry on 40P01 remains, because sorting the batch does not protect against transactions that lock contacts through other paths.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'With this query, the nightly sync started proposing about 210 thousand rows per night, the ones that had actually changed, instead of 38 million. Sequence consumption dropped in the same proportion: the remaining 239 million values went from six nights to more than three years, enough time to migrate the id to bigint calmly. WAL in the window fell from 61 GB to 2.4 GB, and in three weeks of campaign there was not a single deadlock between importers.',
        },
        {
          type: 'paragraph',
          value:
            'Two alternatives always come up in this discussion. MERGE, available since Postgres 15, only evaluates defaults in the INSERT action, so it spends no id on a row that matches; in exchange, it does not arbitrate the race between two simultaneous inserts, which ends in a 23505 error and requires a retry. And a bigint id makes the waste harmless as far as the limit goes, but it does not remove the useless writes, the locks or the deadlocks. Both are good choices; neither replaces proposing fewer rows, in order.',
        },
      ],
    },
    {
      title: 'Checklist to review the upserts in your system',
      blocks: [
        {
          type: 'paragraph',
          value:
            'An upsert is usually written once and copied for years. It is worth reviewing each one with these questions, preferably before the next index migration or the next import peak.',
        },
        {
          type: 'ordered',
          items: [
            'Compare the daily advance of the sequence with the number of rows inserted in the same period. If the sequence moves dozens of times faster than the table, some upsert is proposing rows that already exist.',
            'Check the type of the id and of the sequence of every table that receives upserts at volume. Integer with a recurring full load is a countdown.',
            'List the unique indexes of the table and confirm which one each ON CONFLICT infers. If the index is partial or an expression index, the conflict target has to repeat the predicate and the expression.',
            'Treat swapping a constraint for a partial index as a contract change: look for every ON CONFLICT using those columns before the deploy, including in other services.',
            'Verify that every batch is sorted by the conflict key in SQL, and that transactions changing several rows follow the same order.',
            'Make sure the batch is deduplicated by the conflict key, with an explicit rule for which row wins.',
            'Look for DO UPDATE without WHERE and assignments such as atualizado_em = now(), which turn every proposal into a real write.',
            'Review all code that reads RETURNING from an upsert: DO NOTHING and DO UPDATE with a false WHERE do not return the existing row.',
            'Handle 40P01 with a retry and a random wait, and track the deadlock count in pg_stat_database to know whether the ordering is working.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'The first item is the cheapest and the most revealing: a single query on pg_sequences, repeated on two consecutive days, would have shown the problem 49 nights earlier.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does replacing INSERT ... ON CONFLICT with MERGE solve the wasted ids?',
      answer:
        'It solves the waste, but trades one guarantee for another. In MERGE the defaults are only evaluated in the INSERT action, so rows that match do not consume the sequence. In exchange, MERGE does not use the speculative insertion of ON CONFLICT: if two sessions run the MERGE at the same time for a key that does not exist yet, both decide to insert and one of them fails with a unique violation, which the application has to catch and retry. For batch loads with a single writer per key, MERGE is a great choice. For concurrent registration coming from several sessions, ON CONFLICT with a filter before the INSERT delivers the same result without the error.',
    },
    {
      question: 'Can I recover the wasted ids with setval or by reorganizing the table?',
      answer:
        'Not safely. Rewinding the sequence with setval to reuse gaps makes nextval return values that may collide with ids already used further ahead, and renumbering rows requires updating every foreign key, cache, event and external system that stored the old id. Gaps in a sequence are expected behavior and should not be treated as a defect. What gets fixed is the consumption rate, by proposing fewer rows, and the size of the range, by migrating the column and the sequence to bigint. With bigint, even 38 million values per night would take hundreds of millions of years to exhaust the range.',
    },
    {
      question: 'Does sorting the batch guarantee there will never be another deadlock?',
      answer:
        'It guarantees that two batch upserts with the same ordering rule do not lock each other over rows of the same table. It does not cover the rest: a transaction that updates contacts in another order, a batch that touches two tables while another process takes the opposite path, locks coming from foreign keys or a second unique index with conflicts in a different sequence. That is why sorting goes together with short transactions and a retry on 40P01. If two importers for the same account never need to run at the same time, a transaction-level advisory lock per account removes the concurrency at the source.',
    },
  ],
  conclusion: {
    title: 'An upsert is an INSERT that changes its mind at the end',
    description:
      'ON CONFLICT does well what it was created for: deciding, under concurrency, whether a key already exists. All the rest of its behavior comes from it being an INSERT until the last step. The default is evaluated before the conflict, which is why every proposed row spends an id. The arbiter is inferred from the description of the index, which is why a partial index requires the predicate in the target. Locks are acquired in batch order, which is why two files with the same contacts in different orders deadlock. And an unconditional DO UPDATE writes a new version even when nothing changed. The fix is not to abandon the command, it is to send it less work: deduplicate, compare with the table, sort by the key and let ON CONFLICT handle only the race. A daily query on the sequence shows whether that is working.',
    cta: 'Want to review the upserts, batch imports and sequence consumption of your Postgres before the next peak?',
  },
  related: [
    {
      label: 'The sequence that skips numbers and the ID that runs out: sequence cache, rollback, integer overflow and the migration to bigint',
      to: '/blog/sequence-que-pula-numeros-e-id-que-acaba-cache-de-sequence-rollback-integer-que-estoura-e-a-migracao-para-bigint',
    },
    {
      label: 'Deadlocks in production: when two correct transactions lock each other up',
      to: '/blog/deadlock-em-producao-quando-duas-transacoes-corretas-se-travam-uma-na-outra',
    },
    {
      label: 'Backend architecture and modernization',
      to: '/servicos/arquitetura-e-modernizacao-backend',
    },
  ],
};

const es = {
  intro:
    'Una plataforma de CRM con atención por WhatsApp guardaba 46 millones de contactos en una tabla alimentada por un único comando: INSERT ... ON CONFLICT DO UPDATE, en lotes de 1.000 filas. El comando tenía cuatro años, nunca había dado problemas y aparecía en el onboarding como la forma correcta de escribir "inserta o actualiza". En una sola semana falló de cuatro maneras. El lunes, después de una migración que cambió la constraint única por un índice único parcial para soportar el borrado lógico, todas las importaciones empezaron a fallar con 42P10. El miércoles, durante una campaña, dos workers que importaban listas con contactos en común produjeron 37 deadlocks por hora, cada uno deshaciendo un lote entero. El jueves, un archivo con el mismo teléfono en dos líneas tumbó el lote con 21000. Y el viernes alguien miró la sequence: el id, un integer, estaba en 1.908 millones para una tabla de 46 millones de filas, y la sincronización nocturna gastaba 38 millones de valores por noche. Faltaban seis noches para que la tabla dejara de aceptar contactos. Este artículo muestra cómo se ejecuta de verdad el ON CONFLICT para cada fila, por qué cada uno de esos síntomas es comportamiento documentado y cómo escribir un upsert en lote que no desperdicia ids, no entra en deadlock y no reescribe filas que no cambiaron.',
  sections: [
    {
      title: 'Cuatro fallos en una semana con el mismo comando',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La base era un Postgres 16. La tabla contatos recibía escritura desde tres lugares: el importador de archivos CSV, la API que registra un contacto cuando llega el primer mensaje y una sincronización nocturna que reenviaba la base completa del ERP de los clientes más grandes. Los tres usaban la misma función, que armaba el comando de abajo.',
        },
        { type: 'code', value: incidentCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Es el upsert que enseña cualquier tutorial, y es correcto: bajo concurrencia, dos sesiones que intentan registrar el mismo teléfono no generan duplicado ni error de clave única. Lo que el tutorial no cuenta es lo que el comando hace además de eso. Evalúa los valores default de todas las filas antes de saber si se van a insertar, depende de que el planificador encuentre un índice que sirva de árbitro, bloquea las filas en el orden en que aparecen en el lote y escribe una versión nueva de la fila incluso cuando nada cambió.',
        },
        {
          type: 'list',
          items: [
            'Lunes, 10:40: el despliegue del borrado lógico sustituye la constraint única por un índice único parcial. Hasta las 12:15, todas las importaciones fallan con "there is no unique or exclusion constraint matching the ON CONFLICT specification".',
            'Miércoles: campaña de fin de año. Dos workers importan listas distintas de la misma cuenta, con miles de contactos en común. El log registra 37 deadlocks por hora, y cada uno deshace un lote de 1.000 filas que se reenvía en el mismo orden.',
            'Jueves: un cliente sube un archivo en el que el mismo teléfono aparece dos veces. El lote entero falla con "ON CONFLICT DO UPDATE command cannot affect row a second time".',
            'Viernes: al investigar el volumen de escritura de la madrugada, alguien consulta la sequence del id y encuentra 1.908.413.117 en una columna integer cuyo límite es 2.147.483.647.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Ninguno de los cuatro fallos es un bug de Postgres, y ninguno aparece en una prueba con una sesión y diez filas. Todos salen del mismo lugar: la secuencia de pasos que el comando ejecuta para cada fila propuesta.',
        },
      ],
    },
    {
      title: 'Qué hace el ON CONFLICT con cada fila propuesta',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Postgres no decide entre insertar y actualizar mirando el lote entero. Trata cada fila del INSERT como una propuesta de inserción y solo descubre el conflicto al final del camino, después de haber hecho casi todo el trabajo de un INSERT común.',
        },
        { type: 'diagram', value: flowEs },
        {
          type: 'paragraph',
          value:
            'El paso 1 explica el viernes. El default de una columna serial o identity es una llamada a nextval, y ocurre antes de consultar el índice. La sequence no sabe si el valor se convirtió en fila y no devuelve el valor cuando la propuesta termina en UPDATE o se descarta. Un upsert que solo actualiza filas existentes consume ids exactamente como si estuviera insertando.',
        },
        { type: 'code', value: sequenceCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'La cuenta cierra con la historia de la tabla. La sincronización nocturna había entrado en producción 49 noches antes y proponía 38 millones de filas por noche, casi todas idénticas a lo que ya estaba guardado: 49 por 38 millones da 1.860 millones de valores gastados sin crear ningún contacto. Los 239 millones restantes cubrían seis noches. Los huecos en una sequence son normales y no hay que combatirlos; el problema aquí es la tasa de consumo, que dejó de tener relación alguna con el crecimiento de la tabla.',
        },
        {
          type: 'paragraph',
          value:
            'El paso 2 guarda otra sorpresa: los triggers BEFORE INSERT de fila se disparan para todas las propuestas, incluidas las que terminan en UPDATE. Un trigger que normaliza el teléfono funciona bien así; uno que graba auditoría de "contacto creado" empieza a registrar creaciones que nunca ocurrieron. Y el paso 3 es donde nacen los otros tres fallos: la elección del índice árbitro, el bloqueo de la fila existente y la decisión de escribir o no.',
        },
      ],
    },
    {
      title: 'Índice único parcial: el árbitro que el comando no encuentra',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El borrado lógico exigía que un teléfono eliminado pudiera registrarse de nuevo en la misma cuenta. La constraint UNIQUE (conta_id, telefone) lo impedía, así que la migración la sustituyó por un índice único que vale solo para los contactos activos. La regla de negocio quedó bien y el upsert dejó de funcionar.',
        },
        { type: 'code', value: partialCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'ON CONFLICT (conta_id, telefone) no nombra un índice: describe uno, y el planificador busca índices únicos que correspondan a la descripción. Ese proceso se llama inferencia del árbitro. Un índice parcial solo se acepta cuando el comando trae un predicado que implique el predicado del índice, y sin la cláusula WHERE en el objetivo del conflicto no hay implicación posible. El error aparece en la planificación, antes de tocar ninguna fila, lo que al menos hace que el fallo sea total e inmediato.',
        },
        {
          type: 'table',
          columns: ['Forma del objetivo', 'Con qué coincide', 'Trampa'],
          rows: [
            [
              'ON CONFLICT (columnas)',
              'Constraint única o índice único no parcial con exactamente esas columnas',
              'No coincide con un índice parcial: 42P10 en todos los comandos',
            ],
            [
              'ON CONFLICT (columnas) WHERE predicado',
              'Índice único parcial cuyo predicado queda implicado por el del comando; los índices no parciales con las mismas columnas también sirven',
              'El predicado solo elige el índice, no filtra filas. Escríbalo con literales, igual que el índice: con un parámetro, un plan genérico no puede probar la implicación',
            ],
            [
              'ON CONFLICT (columna, expresión)',
              'Índice único de expresión, como (conta_id, lower(email))',
              'La expresión tiene que ser la misma del índice; lower(email) y email no coinciden',
            ],
            [
              'ON CONFLICT ON CONSTRAINT nombre',
              'Una constraint por su nombre',
              'Un índice único creado con CREATE INDEX no es una constraint; renombrar la constraint rompe el comando',
            ],
            [
              'ON CONFLICT DO NOTHING, sin objetivo',
              'Cualquier violación de unicidad o de exclusión',
              'Esconde conflictos que no se previeron; no se acepta con DO UPDATE',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Dos consecuencias del índice parcial merecen una decisión explícita. La primera: el predicado del objetivo no filtra nada. Una fila propuesta con removido_em informado no entra en el índice, no entra en conflicto con nadie y se inserta siempre. La segunda: cuando el contacto existente está eliminado, el upsert no lo reactiva, crea una fila nueva con otro id. Conversaciones, etiquetas e historial siguen apuntando al id antiguo. Si la regla deseada es reactivar, hay que escribirla como un UPDATE antes del upsert; el índice parcial no lo hace por usted.',
        },
        {
          type: 'paragraph',
          value:
            'También conviene recordar que el árbitro es uno solo. Si la tabla tiene otro índice único, por ejemplo en (conta_id, email), un conflicto allí no lo trata el ON CONFLICT que nombra el teléfono: el comando falla con 23505, como cualquier INSERT.',
        },
      ],
    },
    {
      title: 'Deadlock en lote: el orden de las filas decide',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Cuando la fila propuesta encuentra una fila existente, Postgres la bloquea, y el bloqueo dura hasta el final de la transacción. Un comando con 1.000 filas adquiere hasta 1.000 bloqueos, uno a la vez, en el orden en que las filas aparecen en el lote. Si dos comandos concurrentes tienen contactos en común y los recorren en órdenes distintos, el escenario clásico de deadlock está servido.',
        },
        { type: 'diagram', value: deadlockEs },
        {
          type: 'paragraph',
          value:
            'Lo mismo vale para claves que todavía no existen: si dos transacciones proponen el mismo teléfono nuevo, la segunda espera a que la primera termine para saber si hay conflicto. Postgres resuelve el bloqueo mutuo después de deadlock_timeout, que por defecto es 1 segundo, cancelando una de las transacciones con 40P01. Nadie queda bloqueado para siempre, pero el lote cancelado se rehace desde cero, y si el reintento usa el orden del archivo vuelve a correr el mismo riesgo. Los 37 deadlocks por hora del miércoles eran pocos lotes chocando repetidamente.',
        },
        {
          type: 'paragraph',
          value:
            'La corrección es hacer que todos los escritores bloqueen las filas en el mismo orden. En el upsert en lote eso significa ordenar las filas por la clave del conflicto, preferiblemente en el propio SQL: un INSERT ... SELECT ... ORDER BY entrega las filas al ejecutor ya ordenadas, y todo comando que usa la misma consulta usa la misma regla de ordenación, con la misma collation. Ordenar en cada aplicación, con la función de comparación de cada lenguaje, reintroduce órdenes distintos entre escritores. La regla también tiene que valer para lo que no es lote: una transacción que actualiza varios contactos, uno por comando, debe seguir el mismo orden.',
        },
        { type: 'code', value: duplicateCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El fallo del jueves vive en el mismo lugar. Dentro de un único comando, la segunda fila con la misma clave encontraría la fila que el propio comando acaba de insertar o actualizar, y el resultado dependería del orden de las filas. Postgres se niega a elegir y aborta con 21000. La deduplicación tiene que ocurrir antes del INSERT, con una regla explícita de qué fila gana, y DISTINCT ON con ORDER BY resuelve las dos cosas a la vez: una fila por clave y el lote ya ordenado.',
        },
      ],
    },
    {
      title: 'DO NOTHING que no devuelve la fila y DO UPDATE que reescribe sin cambiar nada',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La API que registra el contacto en el primer mensaje usaba una variante: DO NOTHING con RETURNING id, para obtener el id del contacto existiera o no. Pero RETURNING devuelve solo las filas que el comando insertó o actualizó. Cuando el contacto ya existe, el resultado llega vacío, y el código que leía rows[0].id fallaba de forma intermitente, solo con contactos antiguos.',
        },
        { type: 'code', value: returningCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'El segundo SELECT tiene que ser un comando separado. La versión en una sola consulta, con CTE y UNION ALL, usa un único snapshot: si otra transacción insertó el contacto después de que se tomó el snapshot, el INSERT detecta el conflicto y no inserta, y el SELECT no ve la fila. En READ COMMITTED, un comando nuevo recibe un snapshot nuevo y encuentra la fila. La alternativa habitual es cambiar a DO UPDATE SET nome = excluded.nome solo para forzar el RETURNING, y funciona, pero paga el costo descrito en la segunda fila de la tabla de abajo.',
        },
        {
          type: 'table',
          columns: ['Variante', 'La fila ya existe y es igual', '¿Crea una versión nueva?', '¿RETURNING la devuelve?', '¿Gasta id?'],
          rows: [
            ['DO NOTHING', 'Descarta la propuesta', 'No', 'No', 'Sí'],
            [
              'DO UPDATE SET ... sin WHERE',
              'Actualiza aunque no haya diferencia',
              'Sí: tupla muerta, entradas de índice y WAL',
              'Sí',
              'Sí',
            ],
            [
              'DO UPDATE ... WHERE ... IS DISTINCT FROM',
              'Bloquea la fila y no escribe',
              'No',
              'No',
              'Sí',
            ],
            [
              'Filtro antes del INSERT y DO UPDATE con WHERE',
              'La fila ni siquiera se propone',
              'No',
              'No',
              'No',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La variante de la segunda fila era exactamente la sincronización nocturna. Actualizar una fila con los mismos valores no es una operación vacía en Postgres: crea una versión nueva, deja la anterior como tupla muerta, genera WAL y, como el upsert original asignaba atualizado_em = now(), la fila cambiaba de verdad cada noche. Eran 38 millones de versiones muertas por madrugada en una tabla de 46 millones de filas, lo que explicaba el autovacuum permanentemente ocupado y los 61 GB de WAL de la ventana. La cláusula WHERE en el DO UPDATE elimina la escritura, pero la fila todavía se propone y se bloquea, y el id todavía se gasta. Solo el filtro antes del INSERT elimina los tres costos.',
        },
      ],
    },
    {
      title: 'Un upsert en lote que solo propone lo que cambió',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La versión que reemplazó al comando original reúne las correcciones en una sola consulta. El lote llega como arrays, se deduplica, se compara con la tabla y se ordena antes de convertirse en propuesta de inserción. El ON CONFLICT sigue ahí, ahora en el papel para el que es insustituible: resolver la carrera entre dos sesiones que intentan grabar la misma clave al mismo tiempo.',
        },
        { type: 'code', value: upsertCode(comments.es) },
        {
          type: 'list',
          items: [
            'unnest con arrays tipados mantiene el comando con cinco parámetros para cualquier tamaño de lote y evita armar SQL con miles de marcadores.',
            'DISTINCT ON (telefone) con ORDER BY telefone, atualizado_em DESC define qué fila duplicada gana y elimina el error 21000.',
            'El LEFT JOIN es una lectura común, sin bloqueo. Descarta las filas idénticas antes de la propuesta: no evalúan default, no gastan id, no bloquean nada y no generan WAL.',
            'ORDER BY l.telefone hace que todos los lotes adquieran los bloqueos en el mismo orden, que es lo que elimina el deadlock entre importadores.',
            'El WHERE del DO UPDATE cubre la ventana entre la lectura y la escritura: si otra sesión grabó los mismos valores en ese intervalo, la fila no se reescribe.',
            'RETURNING con xmax = 0 separa inserciones de actualizaciones. Es un detalle de implementación estable desde hace muchas versiones, pero no está documentado como contrato; si el conteo es crítico, valídelo en cada actualización de versión.',
            'El reintento en 40P01 se mantiene, porque ordenar el lote no protege contra transacciones que bloquean contactos por otros caminos.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Con esta consulta, la sincronización nocturna pasó a proponer cerca de 210 mil filas por noche, las que realmente habían cambiado, en lugar de 38 millones. El consumo de la sequence cayó en la misma proporción: los 239 millones de valores restantes pasaron de seis noches a más de tres años, tiempo suficiente para migrar el id a bigint con calma. El WAL de la ventana bajó de 61 GB a 2,4 GB, y en tres semanas de campaña no hubo ningún deadlock entre importadores.',
        },
        {
          type: 'paragraph',
          value:
            'Dos alternativas aparecen siempre en esta discusión. MERGE, disponible desde Postgres 15, solo evalúa los defaults en la acción INSERT, así que no gasta id para una fila que coincide; a cambio, no arbitra la carrera entre dos inserciones simultáneas, que termina en un error 23505 y exige un reintento. Y un id bigint vuelve inofensivo el desperdicio desde el punto de vista del límite, pero no elimina la escritura inútil, los bloqueos ni los deadlocks. Las dos son buenas elecciones; ninguna exime de proponer menos filas y en orden.',
        },
      ],
    },
    {
      title: 'Checklist para revisar los upserts de su sistema',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El upsert suele escribirse una vez y copiarse durante años. Vale la pena revisar cada uno con estas preguntas, de preferencia antes de la próxima migración de índice o del próximo pico de importación.',
        },
        {
          type: 'ordered',
          items: [
            'Compare el avance diario de la sequence con el número de filas insertadas en el mismo período. Si la sequence avanza decenas de veces más rápido que la tabla, algún upsert está proponiendo filas que ya existen.',
            'Revise el tipo del id y de la sequence de toda tabla que recibe upserts en volumen. Integer con carga completa recurrente es una cuenta regresiva.',
            'Liste los índices únicos de la tabla y confirme cuál infiere cada ON CONFLICT. Si el índice es parcial o de expresión, el objetivo del conflicto tiene que repetir el predicado y la expresión.',
            'Trate el cambio de constraint por índice parcial como un cambio de contrato: busque todo ON CONFLICT que use esas columnas antes del despliegue, también en otros servicios.',
            'Verifique que todos los lotes se ordenan por la clave del conflicto en SQL, y que las transacciones que modifican varias filas siguen el mismo orden.',
            'Asegúrese de que el lote se deduplica por la clave del conflicto, con una regla explícita de qué fila gana.',
            'Busque DO UPDATE sin WHERE y asignaciones como atualizado_em = now(), que convierten cada propuesta en una escritura real.',
            'Revise todo el código que lee RETURNING de un upsert: DO NOTHING y DO UPDATE con WHERE falso no devuelven la fila existente.',
            'Trate 40P01 con reintento y espera aleatoria, y siga el conteo de deadlocks en pg_stat_database para saber si la ordenación está funcionando.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'El primer punto es el más barato y el que más revela: una sola consulta a pg_sequences, repetida dos días seguidos, habría mostrado el problema 49 noches antes.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cambiar el INSERT ... ON CONFLICT por MERGE resuelve el desperdicio de ids?',
      answer:
        'Resuelve el desperdicio, pero cambia una garantía por otra. En MERGE los defaults solo se evalúan en la acción INSERT, así que las filas que coinciden no consumen la sequence. A cambio, MERGE no usa la inserción especulativa del ON CONFLICT: si dos sesiones ejecutan el MERGE al mismo tiempo para una clave que todavía no existe, las dos deciden insertar y una falla con violación de unicidad, que la aplicación tiene que capturar y reintentar. Para carga en lote con un único escritor por clave, MERGE es una gran elección. Para registro concurrente desde varias sesiones, el ON CONFLICT con filtro antes del INSERT entrega el mismo resultado sin el error.',
    },
    {
      question: '¿Puedo recuperar los ids desperdiciados con setval o reorganizando la tabla?',
      answer:
        'No de forma segura. Retroceder la sequence con setval para aprovechar los huecos hace que nextval devuelva valores que pueden chocar con ids ya usados más adelante, y renumerar las filas exige actualizar toda clave foránea, cache, evento y sistema externo que guardó el id antiguo. Los huecos en una sequence son comportamiento esperado y no deben tratarse como defecto. Lo que se corrige es la tasa de consumo, proponiendo menos filas, y el tamaño del rango, migrando la columna y la sequence a bigint. Con bigint, incluso 38 millones de valores por noche tardarían cientos de millones de años en agotar el rango.',
    },
    {
      question: '¿Ordenar el lote garantiza que nunca más habrá deadlock?',
      answer:
        'Garantiza que dos upserts en lote con la misma regla de ordenación no se bloquean entre sí por las filas de la misma tabla. No cubre el resto: una transacción que actualiza contactos en otro orden, un lote que toca dos tablas mientras otro proceso hace el camino inverso, bloqueos que vienen de claves foráneas o un segundo índice único con conflictos en otra secuencia. Por eso la ordenación va junto con transacciones cortas y con reintento en 40P01. Si dos importadores de la misma cuenta nunca necesitan correr al mismo tiempo, un advisory lock de transacción por cuenta elimina la concurrencia en el origen.',
    },
  ],
  conclusion: {
    title: 'Un upsert es un INSERT que cambia de idea al final',
    description:
      'El ON CONFLICT hace bien aquello para lo que fue creado: decidir, bajo concurrencia, si una clave ya existe. Todo el resto de su comportamiento viene de que es un INSERT hasta el último paso. El default se evalúa antes del conflicto, y por eso cada fila propuesta gasta un id. El árbitro se infiere por la descripción del índice, y por eso un índice parcial exige el predicado en el objetivo. Los bloqueos se adquieren en el orden del lote, y por eso dos archivos con los mismos contactos en órdenes distintos entran en deadlock. Y un DO UPDATE sin condición escribe una versión nueva incluso cuando nada cambió. La corrección no es abandonar el comando, es enviarle menos trabajo: deduplicar, comparar con la tabla, ordenar por la clave y dejar que el ON CONFLICT se ocupe solo de la carrera. Una consulta diaria a la sequence muestra si eso está funcionando.',
    cta: '¿Quiere revisar los upserts, las importaciones en lote y el consumo de sequences de su Postgres antes del próximo pico?',
  },
  related: [
    {
      label: 'La sequence que salta números y el ID que se acaba: cache de sequence, rollback, integer que se desborda y la migración a bigint',
      to: '/blog/sequence-que-pula-numeros-e-id-que-acaba-cache-de-sequence-rollback-integer-que-estoura-e-a-migracao-para-bigint',
    },
    {
      label: 'Deadlock en producción: cuando dos transacciones correctas se bloquean entre sí',
      to: '/blog/deadlock-em-producao-quando-duas-transacoes-corretas-se-travam-uma-na-outra',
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
