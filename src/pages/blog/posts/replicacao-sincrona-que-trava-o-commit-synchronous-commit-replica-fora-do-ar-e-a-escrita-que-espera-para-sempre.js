// Conteudo do artigo: Replicacao sincrona que trava o commit. O que o COMMIT espera em cada valor de
// synchronous_commit, por que uma replica fora do ar para toda escrita do primario, como diagnosticar
// pela espera SyncRep, como trocar para quorum (ANY) e liberar commits presos, e como medir o custo
// de latencia de cada nivel de durabilidade.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    d1: 'Quem está esperando a réplica: sessões paradas na espera SyncRep.',
    d2: 'Estado de cada réplica: sync_state diz se ela participa da confirmação do commit.',
    d3: 'Valor configurado hoje.',
    f1: 'Emergência: esvaziar a lista libera os commits presos no próximo reload, sem reiniciar.',
    f2: 'Correção: quórum. Qualquer 1 entre 2 réplicas confirma o commit.',
    f3: 'Dado de baixo valor: não espera réplica nenhuma, mas continua gravado no disco local.',
    m1: 'medir-commit.mjs: latência de COMMIT em cada nível de synchronous_commit.',
  },
  en: {
    d1: 'Who is waiting for the replica: sessions parked on the SyncRep wait.',
    d2: 'State of each replica: sync_state tells whether it takes part in confirming the commit.',
    d3: 'Value configured today.',
    f1: 'Emergency: emptying the list releases the stuck commits on the next reload, with no restart.',
    f2: 'Fix: quorum. Any 1 out of 2 replicas confirms the commit.',
    f3: 'Low-value data: waits for no replica at all, but is still written to the local disk.',
    m1: 'medir-commit.mjs: COMMIT latency at each synchronous_commit level.',
  },
  es: {
    d1: 'Quién espera a la réplica: sesiones detenidas en la espera SyncRep.',
    d2: 'Estado de cada réplica: sync_state dice si participa en la confirmación del commit.',
    d3: 'Valor configurado hoy.',
    f1: 'Emergencia: vaciar la lista libera los commits atascados en el próximo reload, sin reiniciar.',
    f2: 'Corrección: quórum. Cualquier 1 entre 2 réplicas confirma el commit.',
    f3: 'Dato de bajo valor: no espera a ninguna réplica, pero igual queda en el disco local.',
    m1: 'medir-commit.mjs: latencia de COMMIT en cada nivel de synchronous_commit.',
  },
};

const diagCode = (c) => `-- ${c.d1}
SELECT pid, usename, application_name, state,
       now() - xact_start AS transacao_aberta_ha,
       wait_event_type, wait_event
  FROM pg_stat_activity
 WHERE wait_event = 'SyncRep'
 ORDER BY xact_start;

-- ${c.d2}
SELECT application_name, client_addr, state, sync_state,
       write_lag, flush_lag, replay_lag
  FROM pg_stat_replication
 ORDER BY sync_priority;

-- ${c.d3}
SHOW synchronous_standby_names;
SHOW synchronous_commit;

--  pid  | application_name | state     | wait_event_type | wait_event
--  8811 | api              | active    | IPC             | SyncRep
--  8812 | worker           | active    | IPC             | SyncRep
--
--  application_name | state     | sync_state | flush_lag
--  replica_b        | streaming | async      |`;

const fixCode = (c) => `-- ${c.f1}
ALTER SYSTEM SET synchronous_standby_names = '';
SELECT pg_reload_conf();

-- ${c.f2}
ALTER SYSTEM SET synchronous_standby_names = 'ANY 1 (replica_a, replica_b)';
SELECT pg_reload_conf();

-- ${c.f3}
BEGIN;
SET LOCAL synchronous_commit = local;
INSERT INTO eventos_navegacao (conversa_id, tipo, criado_em)
VALUES ($1, $2, now());
COMMIT;`;

const medirCode = (c) => `// ${c.m1}
import pg from 'pg';

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const NIVEIS = ['off', 'local', 'remote_write', 'on', 'remote_apply'];
const AMOSTRAS = 200;

await client.query('CREATE TEMP TABLE IF NOT EXISTS teste_commit (id bigserial PRIMARY KEY, v int)');

function percentil(valores, p) {
  const ordenado = [...valores].sort((a, b) => a - b);
  return ordenado[Math.min(ordenado.length - 1, Math.floor(ordenado.length * p))];
}

const resultados = [];
for (const nivel of NIVEIS) {
  const tempos = [];
  for (let i = 0; i < AMOSTRAS; i += 1) {
    await client.query('BEGIN');
    await client.query(\`SET LOCAL synchronous_commit = \${nivel}\`);
    await client.query('INSERT INTO teste_commit (v) VALUES ($1)', [i]);
    const inicio = process.hrtime.bigint();
    await client.query('COMMIT');
    tempos.push(Number(process.hrtime.bigint() - inicio) / 1e6);
  }
  resultados.push({
    nivel,
    p50_ms: percentil(tempos, 0.5).toFixed(2),
    p95_ms: percentil(tempos, 0.95).toFixed(2),
  });
}

console.table(resultados);
await client.end();`;

const flowPt = `Escrita com synchronous_commit = on e uma réplica síncrona

  app --COMMIT--> primário --grava WAL no disco local (fsync)
                      |
                      +--envia WAL--> réplica --grava no disco (fsync)--+
                      |                                                  |
                      +<--------------- confirmação de flush ------------+
                      |
                      +--responde OK ao app

Réplica fora do ar: o WAL local já está gravado, a confirmação nunca chega
e o COMMIT fica na espera SyncRep, segurando a conexão e os locks da transação.`;

const flowEn = `Write with synchronous_commit = on and one synchronous replica

  app --COMMIT--> primary --writes WAL to local disk (fsync)
                      |
                      +--sends WAL--> replica --writes to disk (fsync)--+
                      |                                                  |
                      +<--------------- flush confirmation --------------+
                      |
                      +--replies OK to the app

Replica down: the local WAL is already written, the confirmation never arrives
and the COMMIT sits in the SyncRep wait, holding the connection and the locks of the transaction.`;

const flowEs = `Escritura con synchronous_commit = on y una réplica síncrona

  app --COMMIT--> primario --graba WAL en el disco local (fsync)
                      |
                      +--envía WAL--> réplica --graba en disco (fsync)--+
                      |                                                  |
                      +<--------------- confirmación de flush -----------+
                      |
                      +--responde OK a la app

Réplica caída: el WAL local ya está grabado, la confirmación nunca llega
y el COMMIT queda en la espera SyncRep, reteniendo la conexión y los locks de la transacción.`;

const pt = {
  intro:
    'Uma plataforma de atendimento por WhatsApp rodava Postgres com um primário e uma réplica síncrona em outra zona, para não perder nenhuma mensagem em caso de falha do primário. Numa terça de manhã a réplica foi reiniciada para um patch do sistema operacional. Em segundos, todas as escritas do primário pararam: o webhook começou a responder 504, a fila de entrada cresceu e o pool de conexões esgotou, embora o primário estivesse com CPU a 9% e nenhum erro no log. Onze minutos depois a réplica voltou e tudo escoou sozinho. A configuração que protegia os dados foi a que derrubou a disponibilidade, e o comportamento estava na documentação desde sempre.',
  sections: [
    {
      title: 'A réplica que reiniciou e a escrita que parou',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Com synchronous_standby_names preenchido e synchronous_commit em on, o primário só responde ao COMMIT depois que uma réplica da lista confirma que gravou o WAL em disco. Se a réplica some, a confirmação não chega, e o Postgres não decide sozinho que é hora de seguir sem ela: ele espera. Não há timeout. A sessão fica parada na espera SyncRep, com a transação já gravada no disco local, mas ainda não confirmada ao cliente.',
        },
        { type: 'diagram', value: flowPt },
        {
          type: 'paragraph',
          value:
            'O estrago vem do que essa espera segura. A transação mantém seus locks de linha até o commit terminar, então outra escrita na mesma conversa também fica presa. A conexão continua ocupada, e em poucos segundos o pool inteiro está parado esperando uma réplica. Leituras seguem normalmente, porque não geram WAL: por isso o painel abria e só o envio de mensagens falhava, o que atrasou o diagnóstico.',
        },
        {
          type: 'list',
          items: [
            'Transações que não escrevem nada não esperam réplica, então o sintoma é seletivo e confunde.',
            'O commit já está no disco local. Se o cliente cancelar a espera, o Postgres avisa que a transação foi confirmada localmente e talvez não replicada, e o dado fica visível para os outros mesmo assim.',
            'O mesmo vale para uma réplica lenta: sem queda, cada commit passa a custar a latência de rede mais o fsync do outro lado.',
          ],
        },
      ],
    },
    {
      title: 'O que o COMMIT espera em cada valor de synchronous_commit',
      blocks: [
        {
          type: 'paragraph',
          value:
            'synchronous_commit não é um liga e desliga. São cinco níveis, e a escolha define quanta durabilidade você compra e quanta latência paga. Também pode ser mudado por sessão ou por transação, o que permite proteger o que importa sem punir o resto.',
        },
        {
          type: 'table',
          columns: ['Valor', 'O commit espera', 'O que se perde se algo falhar', 'Custo de latência'],
          rows: [
            ['off', 'Nada. O WAL ainda está em memória', 'Até cerca de 3 vezes wal_writer_delay de commits recentes, mesmo sem falha da réplica. O banco não corrompe', 'Menor'],
            ['local', 'O fsync do WAL no primário', 'Se o primário for perdido, o que não chegou à réplica', 'Baixo'],
            ['remote_write', 'A réplica receber o WAL e entregar ao sistema operacional', 'Se a réplica cair junto com o primário antes do fsync', 'Rede'],
            ['on', 'A réplica síncrona gravar o WAL em disco', 'Nada, enquanto uma réplica da lista estiver viva', 'Rede mais fsync remoto'],
            ['remote_apply', 'A réplica aplicar o WAL, deixando-o visível para leitura', 'Nada, e a leitura na réplica enxerga a escrita', 'Rede, fsync e replay'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Sem nenhuma réplica em synchronous_standby_names, on e local se comportam igual: só o disco do primário conta. O nível remote_apply resolve o problema do usuário que salva e não vê o que salvou numa leitura pela réplica, ao custo de todo commit esperar o replay.',
        },
      ],
    },
    {
      title: 'Diagnosticar: quem está esperando e por quê',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O primeiro sinal é a distância entre CPU baixa e escrita parada. Em pg_stat_activity, as sessões presas mostram wait_event SyncRep. Em pg_stat_replication, a réplica síncrona aparece com sync_state igual a sync, ou está ausente quando caiu. Os campos write_lag, flush_lag e replay_lag mostram quanto cada etapa atrasa quando ela está viva mas lenta.',
        },
        { type: 'code', value: diagCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Os valores de sync_state têm leitura direta: sync é a réplica que confirma o commit, potential está na lista mas só entra se a atual cair, quorum participa de uma lista ANY e async não influencia o commit. Se nenhuma réplica está em sync nem em quorum e a lista não está vazia, todo commit espera. Vale conferir também o log do primário, que registra a perda da conexão de streaming, e a causa mais comum além do patch: a réplica parada por disco cheio ou por um slot de replicação mal gerido.',
        },
      ],
    },
    {
      title: 'Corrigir: quórum, tolerância a uma falha e durabilidade por transação',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A correção estrutural é não depender de uma única réplica. Com FIRST 1 (a) ou apenas o nome de uma réplica, a falha dela para o primário. Com ANY 1 (a, b), basta qualquer uma das duas confirmar: uma pode reiniciar para manutenção sem que ninguém perceba. A regra de bolso é ter uma réplica a mais do que as falhas que você quer tolerar. Duas réplicas síncronas em zonas diferentes e ANY 1 formam o menor arranjo que mantém a garantia de durabilidade e sobrevive a um reinício.',
        },
        { type: 'code', value: fixCode(comments.pt) },
        {
          type: 'ordered',
          items: [
            'Na emergência, esvazie synchronous_standby_names e recarregue a configuração. Os commits presos são liberados, e você assume conscientemente o risco de perder o que ainda não foi replicado se o primário falhar nesse intervalo.',
            'Depois de recuperar a réplica, restaure a lista e confirme em pg_stat_replication que ela voltou a sync ou quorum.',
            'Mude para ANY 1 com pelo menos duas réplicas, em zonas diferentes, antes da próxima manutenção.',
            'Marque com SET LOCAL synchronous_commit = local os dados que podem ser refeitos, como eventos de navegação e logs de auditoria de baixo valor. Dinheiro, pedidos e mensagens confirmadas ficam no nível padrão.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Em ambientes com gerenciador de alta disponibilidade, o equivalente costuma ser um modo estrito. Ele impede que o gerenciador remova a réplica da lista sozinho, o que preserva a garantia, mas devolve o risco de parada. Escolher entre os dois é uma decisão de negócio: perder disponibilidade ou aceitar uma janela de perda de dados. O importante é que seja uma decisão tomada com antecedência, e não descoberta numa terça de manhã.',
        },
      ],
    },
    {
      title: 'Medir o custo de cada nível e vigiar para não repetir',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de mexer em durabilidade, meça. A latência de commit depende de rede entre zonas e de fsync, e muda de ambiente para ambiente. O script abaixo grava em cada nível e reporta p50 e p95 do COMMIT, usando a mesma conexão e a mesma tabela temporária, para que a diferença venha só do nível de espera.',
        },
        { type: 'code', value: medirCode(comments.pt) },
        {
          type: 'list',
          items: [
            'Alerta para sessões com wait_event SyncRep há mais de 5 segundos: é o sinal mais cedo e mais claro do problema.',
            'Alerta para número de réplicas em sync ou quorum menor que o esperado, lido de pg_stat_replication.',
            'Acompanhar flush_lag p95 como orçamento: se ele já consome metade do seu limite de latência de escrita, qualquer pico vira lentidão visível.',
            'Ensaiar o reinício de uma réplica em horário calmo, com tráfego real ou de teste, e conferir que as escritas continuam passando.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Existe um timeout para o commit que espera a réplica síncrona?',
      answer:
        'Não existe parâmetro que faça o commit desistir sozinho da réplica. O que existe são saídas manuais: o cliente pode cancelar a espera, ficando com uma transação confirmada localmente e talvez não replicada, ou o operador pode mudar synchronous_standby_names e recarregar a configuração, o que libera todos os commits presos. Por isso a proteção real é o arranjo com quórum e o alerta na espera SyncRep, não um timeout.',
    },
    {
      question: 'Vale usar synchronous_commit = off para escapar do problema?',
      answer:
        'Só para dados que podem ser refeitos. Em off, o commit responde antes do WAL ir ao disco, e uma queda do primário perde as últimas centenas de milissegundos de commits, sem corromper o banco. Para mensagens, pedidos e pagamentos não é uma troca aceitável. O caminho mais seguro é manter on como padrão e rebaixar por transação apenas o que é descartável.',
    },
    {
      question: 'Réplica assíncrona não resolve tudo?',
      answer:
        'Ela remove a espera, mas aceita perder o que não foi replicado quando o primário falha, e o failover pode promover uma réplica atrasada. Se esse risco é inaceitável para o seu negócio, o arranjo é síncrono com quórum. Se é aceitável, assíncrono é mais simples e barato. A escolha depende de quanto custa perder alguns segundos de escrita contra quanto custa ficar parado.',
    },
  ],
  conclusion: {
    title: 'Durabilidade que derruba a disponibilidade não é durabilidade, é uma pane agendada',
    description:
      'Se o seu banco espera uma única réplica para confirmar cada escrita, uma manutenção rotineira basta para parar a operação. Posso revisar a topologia de replicação, o nível de durabilidade por tipo de dado e os alertas que avisam antes do cliente.',
    cta: 'Falar sobre replicação e disponibilidade',
  },
  related: [
    {
      label: 'Réplica de leitura atrasada: o usuário salva e não vê o que salvou',
      to: '/blog/replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou',
    },
    {
      label: 'Slot de replicação esquecido que enche o disco',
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
    'A WhatsApp support platform ran Postgres with one primary and one synchronous replica in another zone, so that no message would be lost if the primary failed. On a Tuesday morning the replica was restarted for an operating system patch. Within seconds every write on the primary stopped: the webhook began answering 504, the inbound queue grew and the connection pool ran dry, even though the primary sat at 9% CPU and the log showed no errors. Eleven minutes later the replica came back and everything drained on its own. The setting that protected the data was the one that took availability down, and the behavior had been in the documentation all along.',
  sections: [
    {
      title: 'The replica that restarted and the write that stopped',
      blocks: [
        {
          type: 'paragraph',
          value:
            'With synchronous_standby_names set and synchronous_commit at on, the primary answers a COMMIT only after a replica from the list confirms it wrote the WAL to disk. If the replica disappears, the confirmation never arrives, and Postgres does not decide on its own that it is time to carry on without it: it waits. There is no timeout. The session sits in the SyncRep wait, with the transaction already written to the local disk but not yet confirmed to the client.',
        },
        { type: 'diagram', value: flowEn },
        {
          type: 'paragraph',
          value:
            'The damage comes from what that wait holds. The transaction keeps its row locks until the commit finishes, so another write to the same conversation is stuck too. The connection stays busy, and within seconds the whole pool is parked waiting for a replica. Reads carry on normally, because they generate no WAL: that is why the panel opened and only sending messages failed, which delayed the diagnosis.',
        },
        {
          type: 'list',
          items: [
            'Transactions that write nothing do not wait for a replica, so the symptom is selective and misleading.',
            'The commit is already on the local disk. If the client cancels the wait, Postgres warns that the transaction was committed locally and may not have been replicated, and the data is visible to others anyway.',
            'The same applies to a slow replica: with no outage, every commit now costs the network latency plus the fsync on the other side.',
          ],
        },
      ],
    },
    {
      title: 'What COMMIT waits for at each synchronous_commit value',
      blocks: [
        {
          type: 'paragraph',
          value:
            'synchronous_commit is not an on and off switch. It has five levels, and the choice sets how much durability you buy and how much latency you pay. It can also be changed per session or per transaction, which lets you protect what matters without punishing the rest.',
        },
        {
          type: 'table',
          columns: ['Value', 'The commit waits for', 'What is lost if something fails', 'Latency cost'],
          rows: [
            ['off', 'Nothing. The WAL is still in memory', 'Up to about 3 times wal_writer_delay of recent commits, even without a replica failure. The database does not corrupt', 'Lowest'],
            ['local', 'The WAL fsync on the primary', 'If the primary is lost, whatever had not reached the replica', 'Low'],
            ['remote_write', 'The replica receiving the WAL and handing it to the operating system', 'If the replica crashes together with the primary before the fsync', 'Network'],
            ['on', 'The synchronous replica writing the WAL to disk', 'Nothing, as long as one replica on the list is alive', 'Network plus remote fsync'],
            ['remote_apply', 'The replica applying the WAL, making it visible to reads', 'Nothing, and reads on the replica see the write', 'Network, fsync and replay'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'With no replica in synchronous_standby_names, on and local behave the same: only the primary disk counts. The remote_apply level solves the problem of the user who saves and does not see what was saved on a replica read, at the cost of every commit waiting for replay.',
        },
      ],
    },
    {
      title: 'Diagnosing: who is waiting and why',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The first sign is the gap between low CPU and stopped writes. In pg_stat_activity, the stuck sessions show wait_event SyncRep. In pg_stat_replication, the synchronous replica appears with sync_state equal to sync, or is missing when it went down. The write_lag, flush_lag and replay_lag fields show how much each stage lags when the replica is alive but slow.',
        },
        { type: 'code', value: diagCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'The sync_state values read directly: sync is the replica confirming the commit, potential is on the list but only takes over if the current one drops, quorum takes part in an ANY list and async has no influence on the commit. If no replica is in sync or quorum and the list is not empty, every commit waits. Also check the primary log, which records the loss of the streaming connection, and the most common cause besides the patch: a replica stopped by a full disk or a poorly managed replication slot.',
        },
      ],
    },
    {
      title: 'Fixing: quorum, tolerance for one failure and durability per transaction',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The structural fix is not to depend on a single replica. With FIRST 1 (a) or just one replica name, its failure stops the primary. With ANY 1 (a, b), any one of the two confirming is enough: one can restart for maintenance and nobody notices. The rule of thumb is one more replica than the failures you want to tolerate. Two synchronous replicas in different zones and ANY 1 make the smallest setup that keeps the durability guarantee and survives a restart.',
        },
        { type: 'code', value: fixCode(comments.en) },
        {
          type: 'ordered',
          items: [
            'In an emergency, empty synchronous_standby_names and reload the configuration. The stuck commits are released, and you knowingly accept the risk of losing what was not yet replicated if the primary fails in that interval.',
            'After recovering the replica, restore the list and confirm in pg_stat_replication that it is back to sync or quorum.',
            'Move to ANY 1 with at least two replicas, in different zones, before the next maintenance.',
            'Mark with SET LOCAL synchronous_commit = local the data that can be rebuilt, such as navigation events and low-value audit logs. Money, orders and confirmed messages stay at the default level.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'In environments with a high availability manager, the equivalent is usually a strict mode. It stops the manager from removing the replica from the list on its own, which preserves the guarantee but brings back the risk of an outage. Choosing between the two is a business decision: lose availability or accept a window of data loss. What matters is that it is decided in advance, not discovered on a Tuesday morning.',
        },
      ],
    },
    {
      title: 'Measuring the cost of each level and watching so it does not repeat',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Before touching durability, measure. Commit latency depends on the network between zones and on fsync, and changes from one environment to another. The script below writes at each level and reports the p50 and p95 of COMMIT, using the same connection and the same temporary table, so the difference comes only from the wait level.',
        },
        { type: 'code', value: medirCode(comments.en) },
        {
          type: 'list',
          items: [
            'Alert on sessions with wait_event SyncRep for more than 5 seconds: it is the earliest and clearest sign of the problem.',
            'Alert when the number of replicas in sync or quorum is lower than expected, read from pg_stat_replication.',
            'Track flush_lag p95 as a budget: if it already uses half of your write latency limit, any spike becomes visible slowness.',
            'Rehearse restarting a replica at a quiet hour, with real or test traffic, and check that writes keep going through.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is there a timeout for the commit that waits for the synchronous replica?',
      answer:
        'There is no parameter that makes the commit give up on the replica by itself. What exists are manual exits: the client can cancel the wait, ending up with a transaction committed locally and maybe not replicated, or the operator can change synchronous_standby_names and reload the configuration, which releases all the stuck commits. That is why the real protection is the quorum setup and the alert on the SyncRep wait, not a timeout.',
    },
    {
      question: 'Is synchronous_commit = off worth using to escape the problem?',
      answer:
        'Only for data that can be rebuilt. With off, the commit answers before the WAL reaches the disk, and a primary crash loses the last few hundred milliseconds of commits, without corrupting the database. For messages, orders and payments it is not an acceptable trade. The safer path is to keep on as the default and downgrade per transaction only what is disposable.',
    },
    {
      question: 'Does an asynchronous replica not solve everything?',
      answer:
        'It removes the wait, but accepts losing what was not replicated when the primary fails, and failover may promote a lagging replica. If that risk is unacceptable for your business, the answer is synchronous with quorum. If it is acceptable, asynchronous is simpler and cheaper. The choice depends on what a few seconds of lost writes cost against what being stopped costs.',
    },
  ],
  conclusion: {
    title: 'Durability that takes availability down is not durability, it is a scheduled outage',
    description:
      'If your database waits for a single replica to confirm every write, routine maintenance is enough to stop the operation. I can review the replication topology, the durability level per kind of data and the alerts that warn you before the customer does.',
    cta: 'Talk about replication and availability',
  },
  related: [
    {
      label: 'Lagging read replica: the user saves and does not see what was saved',
      to: '/blog/replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou',
    },
    {
      label: 'Forgotten replication slot that fills the disk',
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
    'Una plataforma de atención por WhatsApp corría Postgres con un primario y una réplica síncrona en otra zona, para no perder ningún mensaje si el primario fallaba. Un martes por la mañana la réplica se reinició por un parche del sistema operativo. En segundos, todas las escrituras del primario se detuvieron: el webhook empezó a responder 504, la cola de entrada creció y el pool de conexiones se agotó, aunque el primario estaba con 9% de CPU y sin errores en el log. Once minutos después la réplica volvió y todo se drenó solo. La configuración que protegía los datos fue la que tumbó la disponibilidad, y el comportamiento estaba en la documentación desde siempre.',
  sections: [
    {
      title: 'La réplica que se reinició y la escritura que se detuvo',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Con synchronous_standby_names completo y synchronous_commit en on, el primario solo responde al COMMIT después de que una réplica de la lista confirma que grabó el WAL en disco. Si la réplica desaparece, la confirmación no llega, y Postgres no decide por su cuenta seguir sin ella: espera. No hay timeout. La sesión queda detenida en la espera SyncRep, con la transacción ya grabada en el disco local pero aún sin confirmar al cliente.',
        },
        { type: 'diagram', value: flowEs },
        {
          type: 'paragraph',
          value:
            'El daño viene de lo que esa espera retiene. La transacción mantiene sus locks de fila hasta que el commit termina, así que otra escritura en la misma conversación también queda atascada. La conexión sigue ocupada, y en pocos segundos todo el pool está detenido esperando a una réplica. Las lecturas siguen con normalidad, porque no generan WAL: por eso el panel abría y solo fallaba el envío de mensajes, lo que retrasó el diagnóstico.',
        },
        {
          type: 'list',
          items: [
            'Las transacciones que no escriben nada no esperan a la réplica, así que el síntoma es selectivo y confunde.',
            'El commit ya está en el disco local. Si el cliente cancela la espera, Postgres avisa que la transacción se confirmó localmente y quizá no se replicó, y el dato queda visible para los demás igualmente.',
            'Lo mismo vale para una réplica lenta: sin caída, cada commit pasa a costar la latencia de red más el fsync del otro lado.',
          ],
        },
      ],
    },
    {
      title: 'Qué espera el COMMIT en cada valor de synchronous_commit',
      blocks: [
        {
          type: 'paragraph',
          value:
            'synchronous_commit no es un interruptor. Son cinco niveles, y la elección define cuánta durabilidad compras y cuánta latencia pagas. También puede cambiarse por sesión o por transacción, lo que permite proteger lo que importa sin castigar al resto.',
        },
        {
          type: 'table',
          columns: ['Valor', 'El commit espera', 'Qué se pierde si algo falla', 'Costo de latencia'],
          rows: [
            ['off', 'Nada. El WAL aún está en memoria', 'Hasta unas 3 veces wal_writer_delay de commits recientes, incluso sin falla de la réplica. La base no se corrompe', 'Menor'],
            ['local', 'El fsync del WAL en el primario', 'Si se pierde el primario, lo que no llegó a la réplica', 'Bajo'],
            ['remote_write', 'Que la réplica reciba el WAL y lo entregue al sistema operativo', 'Si la réplica cae junto con el primario antes del fsync', 'Red'],
            ['on', 'Que la réplica síncrona grabe el WAL en disco', 'Nada, mientras una réplica de la lista esté viva', 'Red más fsync remoto'],
            ['remote_apply', 'Que la réplica aplique el WAL, dejándolo visible para lectura', 'Nada, y la lectura en la réplica ve la escritura', 'Red, fsync y replay'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Sin ninguna réplica en synchronous_standby_names, on y local se comportan igual: solo cuenta el disco del primario. El nivel remote_apply resuelve el problema del usuario que guarda y no ve lo que guardó en una lectura por la réplica, al costo de que todo commit espere el replay.',
        },
      ],
    },
    {
      title: 'Diagnosticar: quién espera y por qué',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La primera señal es la distancia entre CPU baja y escritura detenida. En pg_stat_activity, las sesiones atascadas muestran wait_event SyncRep. En pg_stat_replication, la réplica síncrona aparece con sync_state igual a sync, o ausente cuando cayó. Los campos write_lag, flush_lag y replay_lag muestran cuánto atrasa cada etapa cuando está viva pero lenta.',
        },
        { type: 'code', value: diagCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Los valores de sync_state se leen directo: sync es la réplica que confirma el commit, potential está en la lista pero solo entra si la actual cae, quorum participa de una lista ANY y async no influye en el commit. Si ninguna réplica está en sync ni en quorum y la lista no está vacía, todo commit espera. Conviene revisar también el log del primario, que registra la pérdida de la conexión de streaming, y la causa más común además del parche: la réplica detenida por disco lleno o por un slot de replicación mal gestionado.',
        },
      ],
    },
    {
      title: 'Corregir: quórum, tolerancia a una falla y durabilidad por transacción',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La corrección estructural es no depender de una sola réplica. Con FIRST 1 (a) o solo el nombre de una réplica, su falla detiene al primario. Con ANY 1 (a, b), basta que cualquiera de las dos confirme: una puede reiniciarse por mantenimiento sin que nadie lo note. La regla práctica es tener una réplica más que las fallas que quieres tolerar. Dos réplicas síncronas en zonas distintas y ANY 1 forman el arreglo más pequeño que mantiene la garantía de durabilidad y sobrevive a un reinicio.',
        },
        { type: 'code', value: fixCode(comments.es) },
        {
          type: 'ordered',
          items: [
            'En una emergencia, vacía synchronous_standby_names y recarga la configuración. Los commits atascados se liberan, y asumes conscientemente el riesgo de perder lo que aún no se replicó si el primario falla en ese intervalo.',
            'Después de recuperar la réplica, restaura la lista y confirma en pg_stat_replication que volvió a sync o quorum.',
            'Pasa a ANY 1 con al menos dos réplicas, en zonas distintas, antes del próximo mantenimiento.',
            'Marca con SET LOCAL synchronous_commit = local los datos que pueden rehacerse, como eventos de navegación y logs de auditoría de bajo valor. Dinero, pedidos y mensajes confirmados quedan en el nivel por defecto.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'En entornos con un gestor de alta disponibilidad, el equivalente suele ser un modo estricto. Impide que el gestor quite la réplica de la lista por su cuenta, lo que preserva la garantía pero devuelve el riesgo de caída. Elegir entre ambos es una decisión de negocio: perder disponibilidad o aceptar una ventana de pérdida de datos. Lo importante es que se decida con anticipación, y no se descubra un martes por la mañana.',
        },
      ],
    },
    {
      title: 'Medir el costo de cada nivel y vigilar para no repetirlo',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de tocar la durabilidad, mide. La latencia de commit depende de la red entre zonas y del fsync, y cambia de un entorno a otro. El script de abajo escribe en cada nivel y reporta p50 y p95 del COMMIT, usando la misma conexión y la misma tabla temporal, para que la diferencia venga solo del nivel de espera.',
        },
        { type: 'code', value: medirCode(comments.es) },
        {
          type: 'list',
          items: [
            'Alerta para sesiones con wait_event SyncRep por más de 5 segundos: es la señal más temprana y clara del problema.',
            'Alerta cuando la cantidad de réplicas en sync o quorum sea menor a la esperada, leída de pg_stat_replication.',
            'Seguir el flush_lag p95 como presupuesto: si ya consume la mitad de tu límite de latencia de escritura, cualquier pico se vuelve lentitud visible.',
            'Ensayar el reinicio de una réplica en un horario tranquilo, con tráfico real o de prueba, y comprobar que las escrituras siguen pasando.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Existe un timeout para el commit que espera a la réplica síncrona?',
      answer:
        'No existe un parámetro que haga al commit desistir solo de la réplica. Lo que existe son salidas manuales: el cliente puede cancelar la espera, quedando con una transacción confirmada localmente y quizá no replicada, o el operador puede cambiar synchronous_standby_names y recargar la configuración, lo que libera todos los commits atascados. Por eso la protección real es el arreglo con quórum y la alerta en la espera SyncRep, no un timeout.',
    },
    {
      question: '¿Vale la pena usar synchronous_commit = off para escapar del problema?',
      answer:
        'Solo para datos que pueden rehacerse. Con off, el commit responde antes de que el WAL llegue al disco, y una caída del primario pierde los últimos cientos de milisegundos de commits, sin corromper la base. Para mensajes, pedidos y pagos no es un intercambio aceptable. El camino más seguro es mantener on como valor por defecto y rebajar por transacción solo lo descartable.',
    },
    {
      question: '¿Una réplica asíncrona no lo resuelve todo?',
      answer:
        'Elimina la espera, pero acepta perder lo que no se replicó cuando el primario falla, y el failover puede promover una réplica atrasada. Si ese riesgo es inaceptable para tu negocio, el arreglo es síncrono con quórum. Si es aceptable, asíncrono es más simple y barato. La elección depende de cuánto cuesta perder unos segundos de escritura frente a cuánto cuesta quedar detenido.',
    },
  ],
  conclusion: {
    title: 'Una durabilidad que tumba la disponibilidad no es durabilidad, es una caída programada',
    description:
      'Si tu base espera a una única réplica para confirmar cada escritura, un mantenimiento rutinario basta para detener la operación. Puedo revisar la topología de replicación, el nivel de durabilidad por tipo de dato y las alertas que avisan antes que el cliente.',
    cta: 'Hablar sobre replicación y disponibilidad',
  },
  related: [
    {
      label: 'Réplica de lectura atrasada: el usuario guarda y no ve lo que guardó',
      to: '/blog/replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou',
    },
    {
      label: 'Slot de replicación olvidado que llena el disco',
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
