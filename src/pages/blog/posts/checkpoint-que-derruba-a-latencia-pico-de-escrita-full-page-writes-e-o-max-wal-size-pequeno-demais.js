// Conteudo do artigo: checkpoint que derruba a latencia. Por que o max_wal_size dispara o checkpoint
// bem antes do valor configurado, como a primeira escrita em cada pagina depois do checkpoint gera
// imagens completas no WAL, como diagnosticar e como dimensionar em rodadas sem reiniciar o banco.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }] }

const comments = {
  pt: {
    l1: 'log_checkpoints, ligado por padrão desde o Postgres 15 (linhas quebradas para leitura)',
    b1: 'Tabela de teste: 1 milhão de linhas, 237 MB, fillfactor 90.',
    b2: 'Roteiro do pgbench, executado 400 mil vezes em 8 conexões (-n -f update.sql -c 8 -t 50000).',
    b3: 'Quanto WAL o teste gerou.',
    d1: 'A cada quantos bytes de WAL o checkpoint é disparado de verdade.',
    d2: 'O que o WAL desde o último checkpoint contém. Exige superusuário ou pg_read_server_files.',
    m1: 'Uma amostra por minuto, pelo agendador que você já usa.',
    m2: 'Taxa de WAL e checkpoints entre uma amostra e a seguinte (Postgres 17).',
    c1: 'Rodada 1: abre espaço e mede de novo. Nada aqui exige reiniciar.',
    c2: 'Depois de um pico completo com a rodada 1, o valor definitivo.',
    c3: 'pending_restart precisa ser falso em todas.',
  },
  en: {
    l1: 'log_checkpoints, on by default since Postgres 15 (lines wrapped for reading)',
    b1: 'Test table: 1 million rows, 237 MB, fillfactor 90.',
    b2: 'pgbench script, run 400 thousand times over 8 connections (-n -f update.sql -c 8 -t 50000).',
    b3: 'How much WAL the test generated.',
    d1: 'After how many bytes of WAL the checkpoint is really triggered.',
    d2: 'What the WAL since the last checkpoint contains. Needs superuser or pg_read_server_files.',
    m1: 'One sample per minute, from the scheduler you already use.',
    m2: 'WAL rate and checkpoints between one sample and the next (Postgres 17).',
    c1: 'Round 1: makes room and measures again. Nothing here needs a restart.',
    c2: 'After a full peak with round 1, the final value.',
    c3: 'pending_restart has to be false for all of them.',
  },
  es: {
    l1: 'log_checkpoints, activo por defecto desde Postgres 15 (líneas cortadas para la lectura)',
    b1: 'Tabla de prueba: 1 millón de filas, 237 MB, fillfactor 90.',
    b2: 'Script de pgbench, ejecutado 400 mil veces en 8 conexiones (-n -f update.sql -c 8 -t 50000).',
    b3: 'Cuánto WAL generó la prueba.',
    d1: 'Cada cuántos bytes de WAL se dispara de verdad el checkpoint.',
    d2: 'Qué contiene el WAL desde el último checkpoint. Exige superusuario o pg_read_server_files.',
    m1: 'Una muestra por minuto, con el planificador que ya usa.',
    m2: 'Tasa de WAL y checkpoints entre una muestra y la siguiente (Postgres 17).',
    c1: 'Ronda 1: abre espacio y vuelve a medir. Nada de esto exige reiniciar.',
    c2: 'Después de un pico completo con la ronda 1, el valor definitivo.',
    c3: 'pending_restart tiene que ser falso en todos.',
  },
};

const logCode = (c) => `# ${c.l1}
14:02:11 LOG:  checkpoint starting: wal
14:02:58 LOG:  checkpoint complete: wrote 234918 buffers (11.2%);
               0 WAL file(s) added, 0 removed, 134 recycled;
               write=42.9 s, sync=3.6 s, total=46.8 s;
               sync files=412, longest=1.9 s, average=0.009 s;
               distance=2195456 kB, estimate=2198102 kB
14:02:59 LOG:  checkpoint starting: wal
14:03:46 LOG:  checkpoint complete: wrote 236204 buffers (11.3%); ...
14:03:47 LOG:  checkpoint starting: wal`;

const labCode = (c) => `-- ${c.b1}
CREATE TABLE pedidos (
  id            bigint PRIMARY KEY,
  status        text        NOT NULL,
  detalhe       text        NOT NULL,
  atualizado_em timestamptz NOT NULL DEFAULT now()
) WITH (fillfactor = 90, autovacuum_enabled = off);

INSERT INTO pedidos (id, status, detalhe)
SELECT g, 'novo', md5(g::text) || md5((g * 7)::text) || md5((g * 13)::text)
                  || md5((g * 17)::text) || md5((g * 19)::text)
  FROM generate_series(1, 1000000) g;
VACUUM (FREEZE, ANALYZE) pedidos;
CHECKPOINT;
SELECT pg_stat_reset_shared('wal');

-- ${c.b2}
\\set id random(1, 1000000)
UPDATE pedidos SET status = 'pago', atualizado_em = now() WHERE id = :id;

-- ${c.b3}
SELECT wal_records, wal_fpi, pg_size_pretty(wal_bytes) AS wal
  FROM pg_stat_wal;`;

const diagnosisCode = (c) => `-- ${c.d1}
WITH cfg AS (
  SELECT pg_size_bytes(current_setting('max_wal_size'))           AS max_wal,
         current_setting('checkpoint_completion_target')::numeric AS alvo,
         pg_size_bytes(current_setting('wal_segment_size'))       AS segmento
)
SELECT pg_size_pretty(max_wal) AS max_wal_size,
       pg_size_pretty((floor(max_wal / segmento / (1 + alvo)) * segmento)::bigint)
         AS dispara_a_cada,
       pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_insert_lsn(), c.redo_lsn))
         AS wal_desde_o_redo,
       now() - c.checkpoint_time AS ultimo_checkpoint
  FROM cfg, pg_control_checkpoint() c;
--  max_wal_size | dispara_a_cada | wal_desde_o_redo | ultimo_checkpoint
--  4096 MB      | 2144 MB        | 1391 MB          | 00:00:31.207114

-- ${c.d2}
CREATE EXTENSION IF NOT EXISTS pg_walinspect;

SELECT s."resource_manager/record_type"              AS tipo,
       s.count                                       AS registros,
       pg_size_pretty(s.fpi_size::bigint)            AS imagens,
       round(s.combined_size_percentage::numeric, 1) AS pct_do_wal
  FROM pg_control_checkpoint() c,
       pg_get_wal_stats(c.redo_lsn, pg_current_wal_flush_lsn(), true) s
 WHERE s.count > 0
 ORDER BY s.combined_size DESC
 LIMIT 6;`;

const sampleCode = (c) => `CREATE TABLE amostra_wal AS
SELECT now() AS em, w.wal_bytes, w.wal_fpi, w.wal_records,
       k.num_timed, k.num_requested
  FROM pg_stat_wal w, pg_stat_checkpointer k
  WITH NO DATA;

-- ${c.m1}
INSERT INTO amostra_wal
SELECT now(), w.wal_bytes, w.wal_fpi, w.wal_records,
       k.num_timed, k.num_requested
  FROM pg_stat_wal w, pg_stat_checkpointer k;

-- ${c.m2}
SELECT em,
       round((wal_bytes - lag(wal_bytes) OVER j)
             / extract(epoch FROM em - lag(em) OVER j) / 1048576, 1) AS wal_mb_s,
       round(100.0 * (wal_fpi - lag(wal_fpi) OVER j)
             / nullif(wal_records - lag(wal_records) OVER j, 0), 1)  AS fpi_por_100_registros,
       num_timed     - lag(num_timed)     OVER j                     AS por_tempo,
       num_requested - lag(num_requested) OVER j                     AS pedidos
  FROM amostra_wal
WINDOW j AS (ORDER BY em)
 ORDER BY em DESC
 LIMIT 60;`;

const configCode = (c) => `-- ${c.c1}
ALTER SYSTEM SET checkpoint_timeout = '15min';
ALTER SYSTEM SET max_wal_size       = '16GB';
ALTER SYSTEM SET min_wal_size       = '4GB';
ALTER SYSTEM SET checkpoint_warning = '5min';
SELECT pg_reload_conf();

-- ${c.c2}
ALTER SYSTEM SET max_wal_size    = '36GB';
ALTER SYSTEM SET wal_compression = 'lz4';
SELECT pg_reload_conf();

-- ${c.c3}
SELECT name, setting, unit, source, pending_restart
  FROM pg_settings
 WHERE name IN ('checkpoint_timeout', 'max_wal_size', 'min_wal_size',
                'checkpoint_warning', 'checkpoint_completion_target',
                'wal_compression', 'full_page_writes');`;

const cyclePt = `checkpoint começa (ponto de redo registrado)
  |
  +-> toda página volta a contar como "ainda não tocada"
        |
        +-> a primeira alteração em cada página grava a página inteira no WAL (até 8 kB)
              |
              +-> o volume de WAL por transação se multiplica
                    |
                    +-> 2,1 GB de WAL se acumulam em 48 s, não em 5 min
                          |
                          +-> novo checkpoint começa  ---> volta ao topo

Enquanto isso, no mesmo disco:
  o checkpointer grava as páginas sujas do ciclo + fsync dos arquivos
  cada COMMIT espera o fsync do WAL, agora cheio de imagens de página`;

const cycleEn = `checkpoint starts (redo point recorded)
  |
  +-> every page counts as "not touched yet" again
        |
        +-> the first change to each page writes the whole page to WAL (up to 8 kB)
              |
              +-> the WAL volume per transaction multiplies
                    |
                    +-> 2.1 GB of WAL pile up in 48 s, not in 5 min
                          |
                          +-> a new checkpoint starts  ---> back to the top

Meanwhile, on the same disk:
  the checkpointer writes the dirty pages of the cycle + fsyncs the files
  every COMMIT waits for the WAL fsync, now full of page images`;

const cycleEs = `empieza el checkpoint (punto de redo registrado)
  |
  +-> toda página vuelve a contar como "aún no tocada"
        |
        +-> el primer cambio en cada página escribe la página entera en el WAL (hasta 8 kB)
              |
              +-> el volumen de WAL por transacción se multiplica
                    |
                    +-> se acumulan 2,1 GB de WAL en 48 s, no en 5 min
                          |
                          +-> empieza un nuevo checkpoint  ---> vuelta al inicio

Mientras tanto, en el mismo disco:
  el checkpointer escribe las páginas sucias del ciclo + fsync de los archivos
  cada COMMIT espera el fsync del WAL, ahora lleno de imágenes de página`;

const pt = {
  intro:
    'Uma plataforma de atendimento por WhatsApp atualiza o status de cada mensagem três vezes: enviada, entregue e lida. São UPDATEs pequenos, por chave primária, em linhas espalhadas por uma tabela de 1,2 TB. Na primeira semana de campanha de fim de ano, o p99 do endpoint que recebe esses status passou de 18 ms para 640 ms, em ondas. A CPU estava em 35%, o cache acertava 99% das leituras, não havia disputa de lock e nenhuma consulta tinha mudado de plano. O log mostrava o que as consultas não mostravam: um checkpoint começando a cada 48 segundos, quando a configuração dizia 5 minutos. Este artigo explica por que o checkpoint dispara bem antes do max_wal_size configurado, por que ele multiplica o próprio volume de WAL com imagens completas de página, como provar isso com consultas e como dimensionar a configuração em duas rodadas, sem reiniciar o banco e sabendo o que se paga em tempo de recuperação.',
  sections: [
    {
      title: 'O p99 que sobe em ondas sem que nenhuma consulta mude',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O banco era um Postgres 17 com 64 GB de memória, shared_buffers de 16 GB e um volume de nuvem com teto de 6.000 IOPS e 125 MB/s, dividido entre dados e WAL. O max_wal_size estava em 4 GB desde uma revisão antiga, quatro vezes o padrão, e por isso ninguém desconfiava dele. O checkpoint_timeout era o padrão de 5 minutos.',
        },
        { type: 'code', value: logCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Três detalhes dessas linhas contam a história. O motivo é wal, e não time: quem pediu o checkpoint foi o volume de WAL, não o relógio. O write somado ao sync ocupa mais de 46 dos 48 segundos do ciclo, ou seja, o checkpointer praticamente nunca para. E o distance, que é o WAL gerado entre o redo de um checkpoint e o do anterior, é de 2,1 GB, pouco mais da metade do valor configurado.',
        },
        {
          type: 'list',
          items: [
            'As páginas sujas do ciclo, cerca de 235 mil, viram mais de 5 mil gravações por segundo, quase todo o teto de IOPS do volume.',
            'O WAL soma 45 MB/s na mesma fila de disco. Cada COMMIT espera o fsync desse WAL, e as sessões ficam nos eventos de espera WALWrite e WalSync.',
            'Na fase de sync, o checkpointer força ao disco o que o sistema operacional ainda tinha em cache. Era nesses 3 ou 4 segundos que o p99 chegava ao pico.',
            'O alerta nativo ficou mudo: checkpoint_warning vale 30 segundos por padrão, e os checkpoints estavam a 48 segundos um do outro.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'O pg_stat_statements não ajudava porque o UPDATE era o mesmo, com o mesmo plano e os mesmos buffers. O tempo não estava na execução, estava no commit. É um padrão que costuma levar o time a procurar no lugar errado: índice, pool de conexões, autovacuum.',
        },
      ],
    },
    {
      title: 'O que dispara um checkpoint e por que ele vem antes do max_wal_size',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O checkpoint é o ponto a partir do qual o Postgres consegue se recuperar. Ele registra uma posição do WAL, o redo, grava em disco todas as páginas que estavam sujas naquele momento, faz fsync dos arquivos e só então pode descartar ou reciclar o WAL anterior. Se o servidor cair, a recuperação lê o WAL a partir do redo do último checkpoint completo.',
        },
        {
          type: 'table',
          columns: ['Motivo no log', 'O que dispara', 'O que significa'],
          rows: [
            [
              'time',
              'Passou checkpoint_timeout desde o anterior',
              'É o regime desejado: intervalo previsível e gravação espalhada',
            ],
            [
              'wal',
              'O WAL desde o redo anterior passou do limite derivado de max_wal_size',
              'O volume de escrita manda no intervalo; em pico, ele encolhe',
            ],
            [
              'immediate force wait',
              'CHECKPOINT manual, pg_basebackup com --checkpoint=fast e alguns comandos administrativos',
              'Grava tudo sem espalhar: pico de I/O na hora',
            ],
            [
              'shutdown ou end-of-recovery',
              'Parada limpa ou fim de recuperação',
              'Esperado, não indica problema de configuração',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'O max_wal_size não é o volume que dispara o checkpoint. É o teto, não rígido, do WAL que o servidor pretende acumular, e esse WAL inclui o que é gerado enquanto o checkpoint ainda está sendo gravado. Por isso o gatilho é max_wal_size dividido por (1 + checkpoint_completion_target), arredondado para baixo em segmentos. Com 4 GB e o alvo padrão de 0,9, são 134 segmentos de 16 MB, ou 2.144 MB. Com o padrão de 1 GB, são 528 MB.',
        },
        {
          type: 'paragraph',
          value:
            'O checkpoint_completion_target espalha a gravação por 90% do intervalo esperado, limitado pelo que vier primeiro, o tempo ou o volume. Quando o gatilho é volume, o checkpointer acompanha a velocidade com que o WAL cresce: se o WAL chega ao limite em 48 segundos, a gravação precisa terminar em 43. Espalhar só suaviza quando há intervalo para espalhar.',
        },
      ],
    },
    {
      title: 'Full page writes: o checkpoint que multiplica o próprio WAL',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Uma página do Postgres tem 8 kB, e a maioria dos discos não garante gravá-la de forma atômica. Se a energia cair no meio, a página fica metade nova e metade velha, e um registro de WAL que descreve só a mudança não consegue consertá-la. Com full_page_writes ligado, a primeira alteração de cada página depois do início de um checkpoint grava no WAL uma imagem da página inteira. As alterações seguintes na mesma página, até o próximo checkpoint, gravam só a diferença.',
        },
        { type: 'diagram', value: cyclePt },
        {
          type: 'paragraph',
          value:
            'É um ciclo que se alimenta. Checkpoint mais frequente produz mais primeiras alterações, que produzem mais WAL, que adianta o checkpoint seguinte. A carga de UPDATEs em chaves espalhadas é o pior caso, porque quase toda alteração cai em uma página ainda não tocada no ciclo. Para ver o tamanho do efeito, o teste abaixo rodou em um Postgres 17 descartável, com checkpoint_timeout de 15 minutos, mudando só max_wal_size e wal_compression.',
        },
        { type: 'code', value: labCode(comments.pt) },
        {
          type: 'table',
          columns: ['max_wal_size', 'wal_compression', 'Checkpoints no teste', 'Imagens de página', 'WAL gerado'],
          rows: [
            ['256 MB', 'off', '9', '213.007', '1.602 MB'],
            ['256 MB', 'lz4', '7', '184.206', '1.159 MB'],
            ['1 GB', 'off', '0', '30.305', '329 MB'],
            ['8 GB', 'off', '0', '30.308', '329 MB'],
            ['8 GB', 'lz4', '0', '30.304', '283 MB'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Os mesmos 400 mil UPDATEs, com praticamente o mesmo número de registros de WAL (1,17 milhão), geraram 4,9 vezes mais WAL quando nove checkpoints caíram no meio do caminho. A tabela tem 30 mil páginas: sem checkpoint, cada uma paga uma imagem; com nove, paga sete em média. A comparação entre 1 GB e 8 GB também ensina: depois que o intervalo cobre a carga, aumentar não traz mais nada.',
        },
        {
          type: 'paragraph',
          value:
            'A imagem não vem só de UPDATE. Em outra rodada do mesmo laboratório, depois de um checkpoint, a maior parte das imagens foi atribuída a Heap2/PRUNE_ON_ACCESS, a limpeza de tuplas mortas que acontece no acesso à página. Com checksums ou wal_log_hints ligados, até um SELECT que grava hint bits pode gerar imagem. Consulta de leitura aparecendo como geradora de WAL logo após um checkpoint não é engano da ferramenta.',
        },
      ],
    },
    {
      title: 'Diagnóstico: provar que o checkpoint é a causa',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A primeira consulta mostra o gatilho real e quanto WAL já foi acumulado desde o redo. A segunda abre esse WAL e separa, por tipo de registro, quanto é imagem de página. Ela lê o WAL inteiro do intervalo, então convém rodar em uma janela curta logo após um checkpoint, fora do auge do pico.',
        },
        { type: 'code', value: diagnosisCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Na plataforma de mensagens, as imagens eram 82% do WAL: dos 45 MB/s, 37 eram páginas inteiras e só 8 descreviam mudanças de verdade. Para acompanhar no tempo, basta uma tabela de amostras. As visões são cumulativas, e o que interessa é a diferença entre dois instantes.',
        },
        { type: 'code', value: sampleCode(comments.pt) },
        {
          type: 'paragraph',
          value:
            'Até o Postgres 16, os contadores de checkpoint ficam em pg_stat_bgwriter, com os nomes checkpoints_timed e checkpoints_req. Nos dois casos, o contador de pedidos junta os disparados por volume e os manuais, e só o log distingue um do outro. O contador por tempo inclui também os que foram pulados porque não havia atividade.',
        },
        {
          type: 'table',
          columns: ['Sinal', 'Aponta para checkpoint', 'Aponta para outra causa'],
          rows: [
            [
              'Motivo no log',
              'wal na maioria, com intervalo menor que checkpoint_timeout',
              'time, com intervalo regular',
            ],
            [
              'Forma da latência',
              'Ondas no mesmo ritmo dos checkpoints, pico na fase de sync',
              'Degrau contínuo ou crescimento sem ritmo',
            ],
            [
              'Eventos de espera',
              'WALWrite, WalSync, DataFileWrite',
              'transactionid, tuple, relation: disputa de lock',
            ],
            [
              'WAL por transação',
              'Alto logo após o checkpoint, caindo ao longo do ciclo',
              'Constante: cresceu o volume de negócio ou o número de índices',
            ],
            [
              'WAL em disco',
              'pg_wal oscila perto de max_wal_size',
              'pg_wal cresce sem parar: slot ou arquivamento travado',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A prova mais simples é alinhar as linhas "checkpoint starting" com o gráfico de latência. Se os picos seguem o ritmo dos checkpoints por meia hora, e mudam de ritmo quando o intervalo muda, a causa está identificada.',
        },
      ],
    },
    {
      title: 'Dimensionar em duas rodadas, sem reiniciar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A conta é direta: o gatilho precisa comportar o WAL de um checkpoint_timeout inteiro no pico. Ou seja, max_wal_size deve ser pelo menos a taxa de WAL no pico, vezes checkpoint_timeout, vezes (1 + checkpoint_completion_target), com uns 30% de folga. A armadilha é a taxa. Os 45 MB/s foram medidos com checkpoints a cada 48 segundos, e 82% deles eram em grande parte consequência do problema. Usá-los com 15 minutos daria 100 GB. Como a taxa cai à medida que o intervalo cresce, o caminho é dimensionar em rodadas.',
        },
        { type: 'code', value: configCode(comments.pt) },
        {
          type: 'table',
          columns: ['Configuração', 'Gatilho por volume', 'Intervalo no pico', 'WAL no pico', 'Imagens no WAL', 'p99'],
          rows: [
            ['4 GB, 5 min', '2,1 GB', '48 s, por volume', '45 MB/s', '82%', '640 ms'],
            ['16 GB, 15 min', '8,4 GB', '6 min, por volume', '24 MB/s', '67%', '95 ms'],
            ['36 GB, 15 min', '18,9 GB', '15 min, por tempo', '16 MB/s', '50%', '31 ms'],
            ['36 GB, 15 min, lz4', '18,9 GB', '15 min, por tempo', '12,5 MB/s', '36%', '27 ms'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A rodada 1 já tirou o sistema do incidente. Com a taxa nova de 24 MB/s a conta daria 53 GB, ainda inflada, e 36 GB foi uma escolha deliberada abaixo disso: no pico seguinte a taxa tinha caído para 16 MB/s, e 18,9 GB de gatilho cobriam os 14,4 GB de um ciclo de 15 minutos com 30% de folga. O checkpoint passou a ser disparado por tempo. A compressão entrou um dia depois, separada, para que o efeito de cada mudança aparecesse na medição. O checkpoint_warning de 5 minutos ficou como alarme: se um pico futuro encurtar o ciclo para menos que isso, o log avisa.',
        },
        {
          type: 'list',
          items: [
            'wal_compression só comprime as imagens de página e troca CPU por disco. lz4 e zstd existem desde o Postgres 15, se o binário foi compilado com eles; "on" significa pglz, que em um teste nosso com conteúdo pouco compressível não reduziu praticamente nada e ainda custou tempo. Meça com seus dados.',
            'min_wal_size evita que o servidor remova segmentos depois do pico e tenha de criar e zerar arquivos novos no pico seguinte.',
            'checkpoint_completion_target fica em 0,9, o padrão desde o Postgres 14. Em instalações antigas ele pode ter sobrado em 0,5 no arquivo de configuração.',
            'full_page_writes não é ajuste de desempenho. Desligar elimina as imagens e, em uma queda, pode deixar páginas rasgadas que a recuperação não conserta. Só faz sentido quando o armazenamento comprovadamente garante gravação atômica de 8 kB.',
            'Chaves aleatórias espalham as escritas. Trocar UUID v4 por v7 em tabelas de inserção concentra o índice nas páginas recentes, e menos páginas distintas por ciclo são menos imagens.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Um aviso sobre a ordem: aumentar o checkpoint_timeout sem aumentar o max_wal_size não muda nada neste cenário, porque o volume continua chegando primeiro. E diminuir o max_wal_size para "fazer checkpoints menores" piora os dois lados, o WAL e a gravação.',
        },
      ],
    },
    {
      title: 'O que se paga: recuperação, disco e réplicas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Checkpoint espaçado não é de graça. O preço principal é a recuperação depois de uma queda, que precisa reaplicar o WAL desde o redo do último checkpoint completo. O pior caso é cair no fim de um checkpoint que ainda não terminou: o redo válido é o do anterior, e o WAL a reler chega perto de 1,9 vez o de um ciclo. Na configuração final, com 12,5 MB/s, são 11 GB por ciclo e até 21 GB no pior caso, contra 4 GB antes.',
        },
        {
          type: 'paragraph',
          value:
            'Esse número vira tempo com uma medição, não com estimativa. O time restaurou uma cópia em uma máquina igual, aplicou carga, derrubou o processo e leu a linha "redo done ... elapsed" do log: 2 minutos e 50 segundos no pior caso. Como o objetivo de recuperação do serviço era de 5 minutos e havia réplica para promover, o custo foi aceito e registrado. Se o objetivo fosse de 60 segundos sem réplica, a resposta certa seria um intervalo menor e um disco melhor.',
        },
        {
          type: 'ordered',
          items: [
            'Reserve espaço em pg_wal para o dobro do max_wal_size. O limite não é rígido, e slot de replicação, wal_keep_size ou arquivamento parado passam por cima dele.',
            'Iguale max_wal_size e checkpoint_timeout nas réplicas. Elas fazem restartpoints com a própria configuração, e uma réplica promovida herda o problema que você acabou de resolver.',
            'Confira o arquivamento e a rede. O WAL por hora no pico caiu de 162 GB para 45 GB, e o mesmo vale para o que trafega até as réplicas e o que ocupa o armazenamento de backup.',
            'Agende o que força checkpoint. pg_basebackup aceita --checkpoint=spread, que é o padrão; CHECKPOINT manual em script de deploy deve sair ou ir para fora do pico.',
            'Se depois disso o disco continuar saturado, o problema é volume real de escrita: índices sobrando, UPDATEs que não são HOT ou um volume pequeno para a carga. Separar o WAL em outro disco ajuda a isolar o fsync do commit.',
            'Repita a medição quando o tráfego dobrar. O intervalo por tempo de hoje volta a ser por volume no próximo salto.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Qual é o valor ideal de max_wal_size?',
      answer:
        'O que faz o checkpoint ser disparado por tempo no pico. Meça a taxa de WAL, multiplique por checkpoint_timeout e por 1,9 (com o alvo padrão de 0,9) e some uns 30%. Como a taxa cai quando o intervalo aumenta, ajuste em duas rodadas, e confira se o tempo de recuperação resultante cabe no seu objetivo e se o disco comporta o dobro do valor.',
    },
    {
      question: 'Por que o checkpoint dispara com metade do max_wal_size?',
      answer:
        'Porque o limite precisa acomodar também o WAL gerado enquanto o checkpoint é gravado. O gatilho é max_wal_size dividido por (1 + checkpoint_completion_target). Com 4 GB e 0,9, cerca de 2,1 GB.',
    },
    {
      question: 'Posso desligar full_page_writes para reduzir o WAL?',
      answer:
        'Só se o armazenamento garantir gravação atômica de páginas de 8 kB, e a maioria não garante. Sem isso, uma queda no meio da gravação deixa páginas corrompidas que o WAL não consegue reparar. Espaçar checkpoints e usar wal_compression reduzem as imagens sem esse risco.',
    },
  ],
  conclusion: {
    title: 'O intervalo entre checkpoints é um parâmetro de latência',
    description:
      'O checkpoint que derruba a latência quase nunca é lento por si só: ele é frequente demais. Um max_wal_size que parecia generoso dispara com pouco mais da metade do valor, cada disparo faz toda página alterada pagar de novo uma imagem completa no WAL, e esse WAL extra antecipa o disparo seguinte. O log diz o motivo, pg_walinspect diz quanto do WAL é imagem, e uma tabela de amostras diz se o ajuste funcionou. A correção não exige reinício: dimensione para que o relógio volte a mandar, faça em rodadas porque a taxa de WAL muda junto, e meça o tempo de recuperação antes de aceitar o novo intervalo.',
    cta: 'Quer revisar checkpoints, WAL e o tempo de recuperação do seu Postgres antes do próximo pico?',
  },
  related: [
    {
      label: 'Slot de replicação esquecido que enche o disco: WAL retido por um consumidor que morreu',
      to: '/blog/slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu',
    },
    {
      label: 'Índice que ninguém usa e toda escrita paga: encontrar e remover índices sem arriscar a consulta rara',
      to: '/blog/indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara',
    },
    {
      label: 'Observabilidade e confiabilidade',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const en = {
  intro:
    'A WhatsApp customer service platform updates the status of each message three times: sent, delivered and read. They are small UPDATEs, by primary key, on rows scattered across a 1.2 TB table. In the first week of the year-end campaign, the p99 of the endpoint that receives those statuses went from 18 ms to 640 ms, in waves. CPU was at 35%, the cache served 99% of reads, there was no lock contention and no query had changed its plan. The log showed what the queries did not: a checkpoint starting every 48 seconds, when the configuration said 5 minutes. This article explains why the checkpoint fires well before the configured max_wal_size, why it multiplies its own WAL volume with full page images, how to prove it with queries and how to size the configuration in two rounds, without restarting the database and knowing the price in recovery time.',
  sections: [
    {
      title: 'The p99 that rises in waves while no query changes',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The database was a Postgres 17 with 64 GB of memory, 16 GB of shared_buffers and a cloud volume capped at 6,000 IOPS and 125 MB/s, shared between data and WAL. max_wal_size had been at 4 GB since an old review, four times the default, so nobody suspected it. checkpoint_timeout was the default of 5 minutes.',
        },
        { type: 'code', value: logCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'Three details in those lines tell the story. The reason is wal, not time: the checkpoint was requested by the WAL volume, not by the clock. Write plus sync take more than 46 of the 48 seconds in the cycle, so the checkpointer practically never stops. And distance, the WAL generated between the redo of one checkpoint and the previous one, is 2.1 GB, a little over half the configured value.',
        },
        {
          type: 'list',
          items: [
            'The dirty pages of the cycle, about 235 thousand, become more than 5 thousand writes per second, almost the entire IOPS cap of the volume.',
            'WAL adds 45 MB/s to the same disk queue. Every COMMIT waits for the fsync of that WAL, and sessions sit on the WALWrite and WalSync wait events.',
            'In the sync phase, the checkpointer forces to disk whatever the operating system still held in cache. It was in those 3 or 4 seconds that p99 peaked.',
            'The built-in warning stayed silent: checkpoint_warning defaults to 30 seconds, and the checkpoints were 48 seconds apart.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'pg_stat_statements did not help because the UPDATE was the same, with the same plan and the same buffers. The time was not in execution, it was in the commit. It is a pattern that usually sends the team looking in the wrong place: indexes, connection pool, autovacuum.',
        },
      ],
    },
    {
      title: 'What triggers a checkpoint and why it comes before max_wal_size',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The checkpoint is the point from which Postgres can recover. It records a WAL position, the redo, writes to disk every page that was dirty at that moment, fsyncs the files and only then can discard or recycle the earlier WAL. If the server crashes, recovery reads the WAL from the redo of the last completed checkpoint.',
        },
        {
          type: 'table',
          columns: ['Reason in the log', 'What triggers it', 'What it means'],
          rows: [
            [
              'time',
              'checkpoint_timeout elapsed since the previous one',
              'The desired regime: predictable interval and spread-out writes',
            ],
            [
              'wal',
              'The WAL since the previous redo crossed the limit derived from max_wal_size',
              'Write volume rules the interval; at peak, it shrinks',
            ],
            [
              'immediate force wait',
              'A manual CHECKPOINT, pg_basebackup with --checkpoint=fast and some administrative commands',
              'Writes everything without spreading: an instant I/O spike',
            ],
            [
              'shutdown or end-of-recovery',
              'Clean shutdown or end of recovery',
              'Expected, not a sign of misconfiguration',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'max_wal_size is not the volume that triggers the checkpoint. It is the soft cap on the WAL the server intends to accumulate, and that WAL includes what is generated while the checkpoint is still being written. That is why the trigger is max_wal_size divided by (1 + checkpoint_completion_target), rounded down to whole segments. With 4 GB and the default target of 0.9, that is 134 segments of 16 MB, or 2,144 MB. With the default of 1 GB, it is 528 MB.',
        },
        {
          type: 'paragraph',
          value:
            'checkpoint_completion_target spreads the writes over 90% of the expected interval, bounded by whichever comes first, time or volume. When the trigger is volume, the checkpointer follows the speed at which WAL grows: if WAL reaches the limit in 48 seconds, the writes have to finish in 43. Spreading only smooths things out when there is an interval to spread over.',
        },
      ],
    },
    {
      title: 'Full page writes: the checkpoint that multiplies its own WAL',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A Postgres page is 8 kB, and most disks do not guarantee writing it atomically. If power fails halfway, the page ends up half new and half old, and a WAL record that describes only the change cannot repair it. With full_page_writes on, the first change to each page after a checkpoint starts writes an image of the whole page to WAL. Later changes to the same page, until the next checkpoint, write only the difference.',
        },
        { type: 'diagram', value: cycleEn },
        {
          type: 'paragraph',
          value:
            'It is a cycle that feeds itself. More frequent checkpoints produce more first changes, which produce more WAL, which brings the next checkpoint forward. A workload of UPDATEs on scattered keys is the worst case, because almost every change lands on a page not yet touched in the cycle. To see the size of the effect, the test below ran on a disposable Postgres 17, with a checkpoint_timeout of 15 minutes, changing only max_wal_size and wal_compression.',
        },
        { type: 'code', value: labCode(comments.en) },
        {
          type: 'table',
          columns: ['max_wal_size', 'wal_compression', 'Checkpoints in the test', 'Page images', 'WAL generated'],
          rows: [
            ['256 MB', 'off', '9', '213,007', '1,602 MB'],
            ['256 MB', 'lz4', '7', '184,206', '1,159 MB'],
            ['1 GB', 'off', '0', '30,305', '329 MB'],
            ['8 GB', 'off', '0', '30,308', '329 MB'],
            ['8 GB', 'lz4', '0', '30,304', '283 MB'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The same 400 thousand UPDATEs, with practically the same number of WAL records (1.17 million), generated 4.9 times more WAL when nine checkpoints landed along the way. The table has 30 thousand pages: with no checkpoint, each one pays for one image; with nine, it pays for seven on average. The comparison between 1 GB and 8 GB is also instructive: once the interval covers the workload, going higher brings nothing more.',
        },
        {
          type: 'paragraph',
          value:
            'The image does not come only from UPDATE. In another run of the same lab, after a checkpoint, most images were attributed to Heap2/PRUNE_ON_ACCESS, the cleanup of dead tuples that happens when a page is accessed. With checksums or wal_log_hints on, even a SELECT that sets hint bits can generate an image. A read query showing up as a WAL producer right after a checkpoint is not a tooling mistake.',
        },
      ],
    },
    {
      title: 'Diagnosis: proving that the checkpoint is the cause',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The first query shows the real trigger and how much WAL has piled up since the redo. The second opens that WAL and separates, by record type, how much of it is page images. It reads all the WAL in the range, so run it over a short window right after a checkpoint, away from the height of the peak.',
        },
        { type: 'code', value: diagnosisCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'On the messaging platform, images were 82% of the WAL: out of 45 MB/s, 37 were whole pages and only 8 described actual changes. To follow it over time, a sample table is enough. The views are cumulative, and what matters is the difference between two instants.',
        },
        { type: 'code', value: sampleCode(comments.en) },
        {
          type: 'paragraph',
          value:
            'Up to Postgres 16, the checkpoint counters live in pg_stat_bgwriter, named checkpoints_timed and checkpoints_req. In both cases, the requested counter mixes those triggered by volume with manual ones, and only the log tells them apart. The timed counter also includes the ones skipped because there was no activity.',
        },
        {
          type: 'table',
          columns: ['Signal', 'Points to checkpoints', 'Points to another cause'],
          rows: [
            [
              'Reason in the log',
              'Mostly wal, with an interval shorter than checkpoint_timeout',
              'time, with a regular interval',
            ],
            [
              'Shape of the latency',
              'Waves at the pace of the checkpoints, peaking in the sync phase',
              'A continuous step or growth with no rhythm',
            ],
            [
              'Wait events',
              'WALWrite, WalSync, DataFileWrite',
              'transactionid, tuple, relation: lock contention',
            ],
            [
              'WAL per transaction',
              'High right after the checkpoint, falling along the cycle',
              'Constant: business volume or the number of indexes grew',
            ],
            [
              'WAL on disk',
              'pg_wal oscillates near max_wal_size',
              'pg_wal grows without stopping: a stuck slot or archiving',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The simplest proof is to line up the "checkpoint starting" lines with the latency chart. If the spikes follow the pace of the checkpoints for half an hour, and change pace when the interval changes, the cause is identified.',
        },
      ],
    },
    {
      title: 'Sizing in two rounds, without restarting',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The arithmetic is direct: the trigger has to hold the WAL of one whole checkpoint_timeout at peak. That is, max_wal_size should be at least the peak WAL rate, times checkpoint_timeout, times (1 + checkpoint_completion_target), with some 30% of headroom. The trap is the rate. The 45 MB/s were measured with checkpoints every 48 seconds, and the 82% made of images was largely a consequence of the problem. Using that rate with 15 minutes would give 100 GB. Since the rate falls as the interval grows, the way to go is sizing in rounds.',
        },
        { type: 'code', value: configCode(comments.en) },
        {
          type: 'table',
          columns: ['Configuration', 'Volume trigger', 'Interval at peak', 'WAL at peak', 'Images in WAL', 'p99'],
          rows: [
            ['4 GB, 5 min', '2.1 GB', '48 s, by volume', '45 MB/s', '82%', '640 ms'],
            ['16 GB, 15 min', '8.4 GB', '6 min, by volume', '24 MB/s', '67%', '95 ms'],
            ['36 GB, 15 min', '18.9 GB', '15 min, by time', '16 MB/s', '50%', '31 ms'],
            ['36 GB, 15 min, lz4', '18.9 GB', '15 min, by time', '12.5 MB/s', '36%', '27 ms'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Round 1 alone took the system out of the incident. With the new rate of 24 MB/s the arithmetic would give 53 GB, still inflated, and 36 GB was a deliberate choice below that: at the next peak the rate had dropped to 16 MB/s, and an 18.9 GB trigger covered the 14.4 GB of a 15 minute cycle with 30% of headroom. The checkpoint came to be triggered by time. Compression went in a day later, separately, so that the effect of each change would show in the measurement. The 5 minute checkpoint_warning stayed as an alarm: if a future peak shortens the cycle below that, the log says so.',
        },
        {
          type: 'list',
          items: [
            'wal_compression only compresses the page images and trades CPU for disk. lz4 and zstd exist since Postgres 15, if the binary was built with them; "on" means pglz, which in one of our tests with barely compressible content reduced practically nothing and still cost time. Measure with your data.',
            'min_wal_size keeps the server from removing segments after the peak and having to create and zero new files at the next one.',
            'checkpoint_completion_target stays at 0.9, the default since Postgres 14. In old installations it may have been left at 0.5 in the configuration file.',
            'full_page_writes is not a performance knob. Turning it off eliminates the images and, in a crash, can leave torn pages that recovery does not repair. It only makes sense when the storage provably guarantees atomic 8 kB writes.',
            'Random keys scatter the writes. Replacing UUID v4 with v7 in insert-heavy tables concentrates the index on recent pages, and fewer distinct pages per cycle means fewer images.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'A warning about order: raising checkpoint_timeout without raising max_wal_size changes nothing in this scenario, because volume still gets there first. And lowering max_wal_size to "make checkpoints smaller" makes both sides worse, the WAL and the writes.',
        },
      ],
    },
    {
      title: 'The price: recovery, disk and replicas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Spaced-out checkpoints are not free. The main price is recovery after a crash, which has to replay the WAL since the redo of the last completed checkpoint. The worst case is crashing at the end of a checkpoint that has not finished yet: the valid redo is the previous one, and the WAL to read again gets close to 1.9 times that of one cycle. In the final configuration, at 12.5 MB/s, that is 11 GB per cycle and up to 21 GB in the worst case, against 4 GB before.',
        },
        {
          type: 'paragraph',
          value:
            'That number becomes time through measurement, not estimation. The team restored a copy on an identical machine, applied load, killed the process and read the "redo done ... elapsed" line in the log: 2 minutes and 50 seconds in the worst case. Since the recovery objective of the service was 5 minutes and there was a replica to promote, the cost was accepted and documented. If the objective were 60 seconds with no replica, the right answer would be a shorter interval and a better disk.',
        },
        {
          type: 'ordered',
          items: [
            'Reserve pg_wal space for twice max_wal_size. The limit is soft, and a replication slot, wal_keep_size or stalled archiving go right past it.',
            'Match max_wal_size and checkpoint_timeout on the replicas. They run restartpoints with their own configuration, and a promoted replica inherits the problem you have just solved.',
            'Check archiving and the network. Peak WAL per hour dropped from 162 GB to 45 GB, and the same goes for what travels to the replicas and what takes up backup storage.',
            'Schedule whatever forces a checkpoint. pg_basebackup accepts --checkpoint=spread, which is the default; a manual CHECKPOINT in a deploy script should go away or move off peak.',
            'If the disk is still saturated after that, the problem is real write volume: leftover indexes, UPDATEs that are not HOT or a volume too small for the load. Putting WAL on another disk helps isolate the commit fsync.',
            'Repeat the measurement when traffic doubles. The interval that is by time today goes back to being by volume at the next jump.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'What is the ideal value for max_wal_size?',
      answer:
        'The one that makes the checkpoint fire by time at peak. Measure the WAL rate, multiply by checkpoint_timeout and by 1.9 (with the default target of 0.9) and add some 30%. Since the rate drops when the interval grows, adjust in two rounds, and check that the resulting recovery time fits your objective and that the disk can hold twice the value.',
    },
    {
      question: 'Why does the checkpoint fire at half of max_wal_size?',
      answer:
        'Because the limit also has to accommodate the WAL generated while the checkpoint is being written. The trigger is max_wal_size divided by (1 + checkpoint_completion_target). With 4 GB and 0.9, about 2.1 GB.',
    },
    {
      question: 'Can I turn off full_page_writes to reduce WAL?',
      answer:
        'Only if the storage guarantees atomic 8 kB page writes, and most do not. Without that, a crash in the middle of a write leaves corrupted pages that WAL cannot repair. Spacing out checkpoints and using wal_compression reduce the images without that risk.',
    },
  ],
  conclusion: {
    title: 'The interval between checkpoints is a latency parameter',
    description:
      'The checkpoint that wrecks latency is almost never slow in itself: it is too frequent. A max_wal_size that looked generous fires at a little over half its value, each firing makes every modified page pay again for a full image in WAL, and that extra WAL brings the next firing forward. The log states the reason, pg_walinspect states how much of the WAL is images, and a sample table states whether the adjustment worked. The fix needs no restart: size it so the clock is back in charge, do it in rounds because the WAL rate moves along with it, and measure the recovery time before accepting the new interval.',
    cta: 'Want to review the checkpoints, WAL and recovery time of your Postgres before the next peak?',
  },
  related: [
    {
      label: 'The forgotten replication slot that fills the disk: WAL retained by a consumer that died',
      to: '/blog/slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu',
    },
    {
      label: 'The index nobody uses and every write pays for: finding and dropping indexes without risking the rare query',
      to: '/blog/indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara',
    },
    {
      label: 'Observability and reliability',
      to: '/servicos/observabilidade-e-confiabilidade',
    },
  ],
};

const es = {
  intro:
    'Una plataforma de atención por WhatsApp actualiza el estado de cada mensaje tres veces: enviado, entregado y leído. Son UPDATE pequeños, por clave primaria, en filas repartidas por una tabla de 1,2 TB. En la primera semana de la campaña de fin de año, el p99 del endpoint que recibe esos estados pasó de 18 ms a 640 ms, en oleadas. La CPU estaba en el 35%, la caché resolvía el 99% de las lecturas, no había disputa de locks y ninguna consulta había cambiado de plan. El log mostraba lo que las consultas no mostraban: un checkpoint empezando cada 48 segundos, cuando la configuración decía 5 minutos. Este artículo explica por qué el checkpoint se dispara mucho antes del max_wal_size configurado, por qué multiplica su propio volumen de WAL con imágenes completas de página, cómo probarlo con consultas y cómo dimensionar la configuración en dos rondas, sin reiniciar la base y sabiendo lo que se paga en tiempo de recuperación.',
  sections: [
    {
      title: 'El p99 que sube en oleadas sin que cambie ninguna consulta',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La base era un Postgres 17 con 64 GB de memoria, shared_buffers de 16 GB y un volumen de nube con tope de 6.000 IOPS y 125 MB/s, compartido entre datos y WAL. El max_wal_size estaba en 4 GB desde una revisión antigua, cuatro veces el valor por defecto, y por eso nadie sospechaba de él. El checkpoint_timeout era el de fábrica, 5 minutos.',
        },
        { type: 'code', value: logCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Tres detalles de esas líneas cuentan la historia. El motivo es wal, y no time: quien pidió el checkpoint fue el volumen de WAL, no el reloj. El write sumado al sync ocupa más de 46 de los 48 segundos del ciclo, es decir, el checkpointer prácticamente nunca para. Y el distance, que es el WAL generado entre el redo de un checkpoint y el del anterior, es de 2,1 GB, poco más de la mitad del valor configurado.',
        },
        {
          type: 'list',
          items: [
            'Las páginas sucias del ciclo, unas 235 mil, se convierten en más de 5 mil escrituras por segundo, casi todo el tope de IOPS del volumen.',
            'El WAL suma 45 MB/s en la misma cola de disco. Cada COMMIT espera el fsync de ese WAL, y las sesiones quedan en los eventos de espera WALWrite y WalSync.',
            'En la fase de sync, el checkpointer fuerza al disco lo que el sistema operativo aún tenía en caché. Era en esos 3 o 4 segundos cuando el p99 llegaba al pico.',
            'La alerta nativa quedó muda: checkpoint_warning vale 30 segundos por defecto, y los checkpoints estaban a 48 segundos uno del otro.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'pg_stat_statements no ayudaba porque el UPDATE era el mismo, con el mismo plan y los mismos buffers. El tiempo no estaba en la ejecución, estaba en el commit. Es un patrón que suele llevar al equipo a buscar en el lugar equivocado: índice, pool de conexiones, autovacuum.',
        },
      ],
    },
    {
      title: 'Qué dispara un checkpoint y por qué llega antes del max_wal_size',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El checkpoint es el punto a partir del cual Postgres puede recuperarse. Registra una posición del WAL, el redo, escribe en disco todas las páginas que estaban sucias en ese momento, hace fsync de los archivos y solo entonces puede descartar o reciclar el WAL anterior. Si el servidor cae, la recuperación lee el WAL a partir del redo del último checkpoint completo.',
        },
        {
          type: 'table',
          columns: ['Motivo en el log', 'Qué lo dispara', 'Qué significa'],
          rows: [
            [
              'time',
              'Pasó checkpoint_timeout desde el anterior',
              'Es el régimen deseado: intervalo previsible y escritura repartida',
            ],
            [
              'wal',
              'El WAL desde el redo anterior superó el límite derivado de max_wal_size',
              'El volumen de escritura manda en el intervalo; en el pico, se encoge',
            ],
            [
              'immediate force wait',
              'CHECKPOINT manual, pg_basebackup con --checkpoint=fast y algunos comandos administrativos',
              'Escribe todo sin repartir: pico de I/O inmediato',
            ],
            [
              'shutdown o end-of-recovery',
              'Parada limpia o fin de recuperación',
              'Esperado, no indica un problema de configuración',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'El max_wal_size no es el volumen que dispara el checkpoint. Es el tope, no rígido, del WAL que el servidor pretende acumular, y ese WAL incluye lo que se genera mientras el checkpoint todavía se está escribiendo. Por eso el disparador es max_wal_size dividido entre (1 + checkpoint_completion_target), redondeado hacia abajo en segmentos. Con 4 GB y el objetivo por defecto de 0,9, son 134 segmentos de 16 MB, o 2.144 MB. Con el valor por defecto de 1 GB, son 528 MB.',
        },
        {
          type: 'paragraph',
          value:
            'El checkpoint_completion_target reparte la escritura en el 90% del intervalo esperado, limitado por lo que llegue primero, el tiempo o el volumen. Cuando el disparador es el volumen, el checkpointer sigue la velocidad con la que crece el WAL: si el WAL llega al límite en 48 segundos, la escritura tiene que terminar en 43. Repartir solo suaviza cuando hay intervalo para repartir.',
        },
      ],
    },
    {
      title: 'Full page writes: el checkpoint que multiplica su propio WAL',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Una página de Postgres tiene 8 kB, y la mayoría de los discos no garantiza escribirla de forma atómica. Si se corta la energía a la mitad, la página queda mitad nueva y mitad vieja, y un registro de WAL que describe solo el cambio no puede repararla. Con full_page_writes activo, el primer cambio en cada página después del inicio de un checkpoint escribe en el WAL una imagen de la página entera. Los cambios siguientes en la misma página, hasta el próximo checkpoint, escriben solo la diferencia.',
        },
        { type: 'diagram', value: cycleEs },
        {
          type: 'paragraph',
          value:
            'Es un ciclo que se alimenta solo. Un checkpoint más frecuente produce más primeros cambios, que producen más WAL, que adelanta el checkpoint siguiente. La carga de UPDATE en claves dispersas es el peor caso, porque casi todo cambio cae en una página aún no tocada en el ciclo. Para ver el tamaño del efecto, la prueba de abajo se ejecutó en un Postgres 17 desechable, con checkpoint_timeout de 15 minutos, cambiando solo max_wal_size y wal_compression.',
        },
        { type: 'code', value: labCode(comments.es) },
        {
          type: 'table',
          columns: ['max_wal_size', 'wal_compression', 'Checkpoints en la prueba', 'Imágenes de página', 'WAL generado'],
          rows: [
            ['256 MB', 'off', '9', '213.007', '1.602 MB'],
            ['256 MB', 'lz4', '7', '184.206', '1.159 MB'],
            ['1 GB', 'off', '0', '30.305', '329 MB'],
            ['8 GB', 'off', '0', '30.308', '329 MB'],
            ['8 GB', 'lz4', '0', '30.304', '283 MB'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Los mismos 400 mil UPDATE, con prácticamente el mismo número de registros de WAL (1,17 millones), generaron 4,9 veces más WAL cuando nueve checkpoints cayeron por el camino. La tabla tiene 30 mil páginas: sin checkpoint, cada una paga una imagen; con nueve, paga siete de media. La comparación entre 1 GB y 8 GB también enseña algo: una vez que el intervalo cubre la carga, aumentar no aporta nada más.',
        },
        {
          type: 'paragraph',
          value:
            'La imagen no viene solo de UPDATE. En otra ejecución del mismo laboratorio, después de un checkpoint, la mayor parte de las imágenes se atribuyó a Heap2/PRUNE_ON_ACCESS, la limpieza de tuplas muertas que ocurre al acceder a la página. Con checksums o wal_log_hints activos, hasta un SELECT que graba hint bits puede generar una imagen. Que una consulta de lectura aparezca como generadora de WAL justo después de un checkpoint no es un error de la herramienta.',
        },
      ],
    },
    {
      title: 'Diagnóstico: probar que el checkpoint es la causa',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La primera consulta muestra el disparador real y cuánto WAL se ha acumulado desde el redo. La segunda abre ese WAL y separa, por tipo de registro, cuánto es imagen de página. Lee todo el WAL del intervalo, así que conviene ejecutarla en una ventana corta justo después de un checkpoint, fuera del punto álgido del pico.',
        },
        { type: 'code', value: diagnosisCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'En la plataforma de mensajes, las imágenes eran el 82% del WAL: de los 45 MB/s, 37 eran páginas enteras y solo 8 describían cambios de verdad. Para seguirlo en el tiempo basta una tabla de muestras. Las vistas son acumulativas, y lo que interesa es la diferencia entre dos instantes.',
        },
        { type: 'code', value: sampleCode(comments.es) },
        {
          type: 'paragraph',
          value:
            'Hasta Postgres 16, los contadores de checkpoint están en pg_stat_bgwriter, con los nombres checkpoints_timed y checkpoints_req. En ambos casos, el contador de pedidos mezcla los disparados por volumen y los manuales, y solo el log los distingue. El contador por tiempo incluye también los que se omitieron porque no había actividad.',
        },
        {
          type: 'table',
          columns: ['Señal', 'Apunta al checkpoint', 'Apunta a otra causa'],
          rows: [
            [
              'Motivo en el log',
              'wal en la mayoría, con intervalo menor que checkpoint_timeout',
              'time, con intervalo regular',
            ],
            [
              'Forma de la latencia',
              'Oleadas al mismo ritmo que los checkpoints, pico en la fase de sync',
              'Escalón continuo o crecimiento sin ritmo',
            ],
            [
              'Eventos de espera',
              'WALWrite, WalSync, DataFileWrite',
              'transactionid, tuple, relation: disputa de locks',
            ],
            [
              'WAL por transacción',
              'Alto justo después del checkpoint, bajando a lo largo del ciclo',
              'Constante: creció el volumen de negocio o el número de índices',
            ],
            [
              'WAL en disco',
              'pg_wal oscila cerca de max_wal_size',
              'pg_wal crece sin parar: slot o archivado trabado',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La prueba más simple es alinear las líneas "checkpoint starting" con el gráfico de latencia. Si los picos siguen el ritmo de los checkpoints durante media hora, y cambian de ritmo cuando cambia el intervalo, la causa está identificada.',
        },
      ],
    },
    {
      title: 'Dimensionar en dos rondas, sin reiniciar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La cuenta es directa: el disparador tiene que dar cabida al WAL de un checkpoint_timeout entero en el pico. Es decir, max_wal_size debe ser al menos la tasa de WAL en el pico, por checkpoint_timeout, por (1 + checkpoint_completion_target), con un 30% de holgura. La trampa es la tasa. Los 45 MB/s se midieron con checkpoints cada 48 segundos, y el 82% formado por imágenes era en gran parte consecuencia del problema. Usar esa tasa con 15 minutos daría 100 GB. Como la tasa baja a medida que el intervalo crece, el camino es dimensionar en rondas.',
        },
        { type: 'code', value: configCode(comments.es) },
        {
          type: 'table',
          columns: ['Configuración', 'Disparador por volumen', 'Intervalo en el pico', 'WAL en el pico', 'Imágenes en el WAL', 'p99'],
          rows: [
            ['4 GB, 5 min', '2,1 GB', '48 s, por volumen', '45 MB/s', '82%', '640 ms'],
            ['16 GB, 15 min', '8,4 GB', '6 min, por volumen', '24 MB/s', '67%', '95 ms'],
            ['36 GB, 15 min', '18,9 GB', '15 min, por tiempo', '16 MB/s', '50%', '31 ms'],
            ['36 GB, 15 min, lz4', '18,9 GB', '15 min, por tiempo', '12,5 MB/s', '36%', '27 ms'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La ronda 1 ya sacó al sistema del incidente. Con la tasa nueva de 24 MB/s la cuenta daría 53 GB, todavía inflada, y 36 GB fue una elección deliberada por debajo de eso: en el pico siguiente la tasa había bajado a 16 MB/s, y 18,9 GB de disparador cubrían los 14,4 GB de un ciclo de 15 minutos con un 30% de holgura. El checkpoint pasó a dispararse por tiempo. La compresión entró un día después, por separado, para que el efecto de cada cambio apareciera en la medición. El checkpoint_warning de 5 minutos quedó como alarma: si un pico futuro acorta el ciclo por debajo de eso, el log avisa.',
        },
        {
          type: 'list',
          items: [
            'wal_compression solo comprime las imágenes de página y cambia CPU por disco. lz4 y zstd existen desde Postgres 15, si el binario se compiló con ellos; "on" significa pglz, que en una prueba nuestra con contenido poco compresible no redujo prácticamente nada y además costó tiempo. Mida con sus datos.',
            'min_wal_size evita que el servidor elimine segmentos después del pico y tenga que crear y poner a cero archivos nuevos en el pico siguiente.',
            'checkpoint_completion_target queda en 0,9, el valor por defecto desde Postgres 14. En instalaciones antiguas puede haber quedado en 0,5 en el archivo de configuración.',
            'full_page_writes no es un ajuste de rendimiento. Desactivarlo elimina las imágenes y, en una caída, puede dejar páginas rotas que la recuperación no repara. Solo tiene sentido cuando el almacenamiento garantiza de forma comprobada la escritura atómica de 8 kB.',
            'Las claves aleatorias dispersan las escrituras. Cambiar UUID v4 por v7 en tablas de inserción concentra el índice en las páginas recientes, y menos páginas distintas por ciclo son menos imágenes.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Un aviso sobre el orden: aumentar el checkpoint_timeout sin aumentar el max_wal_size no cambia nada en este escenario, porque el volumen sigue llegando primero. Y reducir el max_wal_size para "hacer checkpoints más pequeños" empeora los dos lados, el WAL y la escritura.',
        },
      ],
    },
    {
      title: 'Lo que se paga: recuperación, disco y réplicas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Espaciar los checkpoints no es gratis. El precio principal es la recuperación después de una caída, que tiene que reaplicar el WAL desde el redo del último checkpoint completo. El peor caso es caer al final de un checkpoint que aún no terminó: el redo válido es el del anterior, y el WAL a releer se acerca a 1,9 veces el de un ciclo. En la configuración final, con 12,5 MB/s, son 11 GB por ciclo y hasta 21 GB en el peor caso, frente a 4 GB antes.',
        },
        {
          type: 'paragraph',
          value:
            'Ese número se convierte en tiempo con una medición, no con una estimación. El equipo restauró una copia en una máquina igual, aplicó carga, mató el proceso y leyó la línea "redo done ... elapsed" del log: 2 minutos y 50 segundos en el peor caso. Como el objetivo de recuperación del servicio era de 5 minutos y había una réplica para promover, el costo se aceptó y se documentó. Si el objetivo fuera de 60 segundos sin réplica, la respuesta correcta sería un intervalo menor y un disco mejor.',
        },
        {
          type: 'ordered',
          items: [
            'Reserve espacio en pg_wal para el doble del max_wal_size. El límite no es rígido, y un slot de replicación, wal_keep_size o un archivado detenido pasan por encima de él.',
            'Iguale max_wal_size y checkpoint_timeout en las réplicas. Hacen restartpoints con su propia configuración, y una réplica promovida hereda el problema que acaba de resolver.',
            'Revise el archivado y la red. El WAL por hora en el pico bajó de 162 GB a 45 GB, y lo mismo vale para lo que viaja hasta las réplicas y lo que ocupa el almacenamiento de backup.',
            'Programe lo que fuerza un checkpoint. pg_basebackup acepta --checkpoint=spread, que es el valor por defecto; un CHECKPOINT manual en un script de deploy debe desaparecer o salir del pico.',
            'Si después de eso el disco sigue saturado, el problema es volumen real de escritura: índices sobrantes, UPDATE que no son HOT o un volumen pequeño para la carga. Separar el WAL en otro disco ayuda a aislar el fsync del commit.',
            'Repita la medición cuando el tráfico se duplique. El intervalo por tiempo de hoy vuelve a ser por volumen en el próximo salto.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cuál es el valor ideal de max_wal_size?',
      answer:
        'El que hace que el checkpoint se dispare por tiempo en el pico. Mida la tasa de WAL, multiplíquela por checkpoint_timeout y por 1,9 (con el objetivo por defecto de 0,9) y sume un 30%. Como la tasa baja cuando el intervalo aumenta, ajuste en dos rondas, y compruebe que el tiempo de recuperación resultante cabe en su objetivo y que el disco soporta el doble del valor.',
    },
    {
      question: '¿Por qué el checkpoint se dispara con la mitad del max_wal_size?',
      answer:
        'Porque el límite también tiene que dar cabida al WAL generado mientras se escribe el checkpoint. El disparador es max_wal_size dividido entre (1 + checkpoint_completion_target). Con 4 GB y 0,9, unos 2,1 GB.',
    },
    {
      question: '¿Puedo desactivar full_page_writes para reducir el WAL?',
      answer:
        'Solo si el almacenamiento garantiza la escritura atómica de páginas de 8 kB, y la mayoría no lo garantiza. Sin eso, una caída en medio de la escritura deja páginas corruptas que el WAL no puede reparar. Espaciar los checkpoints y usar wal_compression reducen las imágenes sin ese riesgo.',
    },
  ],
  conclusion: {
    title: 'El intervalo entre checkpoints es un parámetro de latencia',
    description:
      'El checkpoint que hunde la latencia casi nunca es lento por sí mismo: es demasiado frecuente. Un max_wal_size que parecía generoso se dispara con poco más de la mitad del valor, cada disparo hace que toda página modificada pague de nuevo una imagen completa en el WAL, y ese WAL extra adelanta el disparo siguiente. El log dice el motivo, pg_walinspect dice cuánto del WAL es imagen, y una tabla de muestras dice si el ajuste funcionó. La corrección no exige reinicio: dimensione para que el reloj vuelva a mandar, hágalo en rondas porque la tasa de WAL cambia a la vez, y mida el tiempo de recuperación antes de aceptar el nuevo intervalo.',
    cta: '¿Quiere revisar los checkpoints, el WAL y el tiempo de recuperación de su Postgres antes del próximo pico?',
  },
  related: [
    {
      label: 'El slot de replicación olvidado que llena el disco: WAL retenido por un consumidor que murió',
      to: '/blog/slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu',
    },
    {
      label: 'El índice que nadie usa y toda escritura paga: encontrar y eliminar índices sin arriesgar la consulta poco frecuente',
      to: '/blog/indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara',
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
