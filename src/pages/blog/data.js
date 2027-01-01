import { toBaseLanguage } from '../../utils/i18n.js';

const publishedPostDefinitions = [
  {
    slug: 'extensao-de-navegador-do-zero-manifest-v3-service-worker-que-dorme-e-o-estado-que-some-entre-uma-aba-e-outra',
    date: '2027-01-01',
    readTime: '13 min',
    keywords: {
      pt: 'extensão de navegador, extensão do Chrome, Manifest V3, service worker de extensão, service worker inativo, chrome.storage, storage.session, storage.local, storage.sync, chrome.alarms, content script, estado entre abas, storage.onChanged, permissões de extensão, Chrome Web Store, extensão sob medida',
      en: 'browser extension, Chrome extension, Manifest V3, extension service worker, idle service worker, chrome.storage, storage.session, storage.local, storage.sync, chrome.alarms, content script, state across tabs, storage.onChanged, extension permissions, Chrome Web Store, custom extension',
      es: 'extensión de navegador, extensión de Chrome, Manifest V3, service worker de extensión, service worker inactivo, chrome.storage, storage.session, storage.local, storage.sync, chrome.alarms, content script, estado entre pestañas, storage.onChanged, permisos de extensión, Chrome Web Store, extensión a medida',
    },
    content: {
      pt: {
        title: 'Extensão de navegador do zero: Manifest V3, service worker que dorme e o estado que some entre uma aba e outra',
        excerpt:
          'No Manifest V3 o código de fundo é encerrado depois de 30 segundos ocioso, e cada aba roda com memória própria. Por que o contador zera e a nota some, onde guardar cada tipo de estado, como ter um único escritor entre abas, trocar setInterval por alarmes e publicar atualizações sem quebrar quem já instalou.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Building a browser extension from scratch: Manifest V3, the service worker that goes to sleep and the state that vanishes between tabs',
        excerpt:
          'In Manifest V3 the background code is shut down after 30 idle seconds, and every tab runs with its own memory. Why the counter resets and the note disappears, where to keep each kind of state, how to have a single writer across tabs, replace setInterval with alarms and ship updates without breaking existing installs.',
        category: 'Architecture',
      },
      es: {
        title: 'Extensión de navegador desde cero: Manifest V3, el service worker que se duerme y el estado que desaparece entre pestañas',
        excerpt:
          'En Manifest V3 el código de fondo termina después de 30 segundos inactivo, y cada pestaña corre con su propia memoria. Por qué el contador se reinicia y la nota desaparece, dónde guardar cada tipo de estado, cómo tener un único escritor entre pestañas, cambiar setInterval por alarmas y publicar actualizaciones sin romper a quien ya la instaló.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'atendimento-por-whatsapp-com-ia-o-que-perguntar-antes-de-contratar-o-que-o-bot-deve-passar-para-um-humano-e-como-medir-se-vale-a-pena',
    date: '2026-12-29',
    readTime: '13 min',
    keywords: {
      pt: 'atendimento por WhatsApp com IA, chatbot para WhatsApp, contratar chatbot, bot de atendimento, quanto custa chatbot WhatsApp, transferir para atendente, handoff humano, taxa de resolução, taxa de contenção, WhatsApp Cloud API, cobrança por mensagem WhatsApp, mensagens de serviço, LGPD no atendimento, piloto de chatbot, ROI de chatbot',
      en: 'WhatsApp support with AI, WhatsApp chatbot, hiring a chatbot vendor, customer service bot, WhatsApp chatbot cost, hand off to an agent, human handoff, resolution rate, containment rate, WhatsApp Cloud API, WhatsApp per-message pricing, service messages, LGPD customer service, chatbot pilot, chatbot ROI',
      es: 'atención por WhatsApp con IA, chatbot para WhatsApp, contratar chatbot, bot de atención al cliente, cuánto cuesta un chatbot de WhatsApp, transferir a un agente, handoff humano, tasa de resolución, tasa de contención, WhatsApp Cloud API, cobro por mensaje WhatsApp, mensajes de servicio, protección de datos en la atención, piloto de chatbot, ROI de chatbot',
    },
    content: {
      pt: {
        title: 'Atendimento por WhatsApp com IA: o que perguntar antes de contratar, o que o bot deve passar para um humano e como medir se vale a pena',
        excerpt:
          'A demonstração do bot sempre funciona; o que decide a contratação é o cliente que manda áudio, reclama e pede uma pessoa. Como classificar suas conversas, dividir o trabalho entre bot e equipe, fazer oito perguntas ao fornecedor, calcular o custo com a nova cobrança por mensagem da Meta e medir a resolução real, não a do painel.',
        category: 'Estratégia Técnica',
      },
      en: {
        title: 'WhatsApp support with AI: what to ask before hiring, what the bot should hand to a human and how to measure whether it pays off',
        excerpt:
          'The bot demo always works; what decides the purchase is the customer who sends a voice note, complains and asks for a person. How to sort your conversations, split the work between bot and team, ask the vendor eight questions, calculate the cost with the new per-message billing from Meta and measure true resolution, not the dashboard version.',
        category: 'Technical Strategy',
      },
      es: {
        title: 'Atención por WhatsApp con IA: qué preguntar antes de contratar, qué debe pasar el bot a una persona y cómo medir si vale la pena',
        excerpt:
          'La demostración del bot siempre funciona; lo que decide la contratación es el cliente que manda un audio, reclama y pide una persona. Cómo clasificar sus conversaciones, dividir el trabajo entre bot y equipo, hacer ocho preguntas al proveedor, calcular el costo con el nuevo cobro por mensaje de Meta y medir la resolución real, no la del panel.',
        category: 'Estrategia Tecnica',
      },
    },
  },
  {
    slug: 'wppconnect-cloud-por-dentro-como-hospedar-sessoes-de-whatsapp-para-varios-clientes-isolar-cada-conta-e-cobrar-por-conexao',
    date: '2026-12-25',
    readTime: '12 min',
    keywords: {
      pt: 'WPPConnect Cloud, WPPConnect, hospedar sessão de WhatsApp, API de WhatsApp gerenciada, várias sessões de WhatsApp, WhatsApp multi-tenant, isolamento por contêiner, QR code WhatsApp API, webhook assinado HMAC, cota por cliente, SELECT FOR UPDATE, cobrança por conexão, preço por volume, SaaS de WhatsApp',
      en: 'WPPConnect Cloud, WPPConnect, host WhatsApp sessions, managed WhatsApp API, multiple WhatsApp sessions, multi-tenant WhatsApp, container isolation, WhatsApp API QR code, HMAC signed webhook, per-customer quota, SELECT FOR UPDATE, per-connection billing, volume pricing, WhatsApp SaaS',
      es: 'WPPConnect Cloud, WPPConnect, alojar sesiones de WhatsApp, API de WhatsApp gestionada, varias sesiones de WhatsApp, WhatsApp multi-tenant, aislamiento por contenedor, código QR WhatsApp API, webhook firmado HMAC, cuota por cliente, SELECT FOR UPDATE, cobro por conexión, precio por volumen, SaaS de WhatsApp',
    },
    content: {
      pt: {
        title: 'WPPConnect Cloud por dentro: como hospedar sessões de WhatsApp para vários clientes, isolar cada conta e cobrar por conexão',
        excerpt:
          'Uma sessão de WhatsApp hospedada é um processo com estado, e isso muda tudo: onde ela roda, o que cai junto quando falha e como cobrar. As decisões por trás de uma API gerenciada: plano de controle separado, isolamento em cinco camadas, cota que resiste a requisições simultâneas, webhook assinado por sessão e preço por conexão.',
        category: 'Arquitetura SaaS',
      },
      en: {
        title: 'Inside WPPConnect Cloud: hosting WhatsApp sessions for many customers, isolating each account and billing per connection',
        excerpt:
          'A hosted WhatsApp session is a stateful process, and that changes everything: where it runs, what fails with it and how to bill for it. The decisions behind a managed API: a separate control plane, isolation at five layers, a quota that survives simultaneous requests, a signed webhook per session and per-connection pricing.',
        category: 'SaaS Architecture',
      },
      es: {
        title: 'WPPConnect Cloud por dentro: cómo alojar sesiones de WhatsApp para varios clientes, aislar cada cuenta y cobrar por conexión',
        excerpt:
          'Una sesión de WhatsApp alojada es un proceso con estado, y eso cambia todo: dónde corre, qué se cae con ella y cómo cobrarla. Las decisiones detrás de una API gestionada: plano de control separado, aislamiento en cinco capas, cuota que resiste solicitudes simultáneas, webhook firmado por sesión y precio por conexión.',
        category: 'Arquitectura SaaS',
      },
    },
  },
  {
    slug: 'planilha-que-virou-sistema-quando-o-excel-da-empresa-passa-do-ponto-o-que-migrar-primeiro-e-como-nao-parar-a-operacao',
    date: '2026-12-22',
    readTime: '12 min',
    keywords: {
      pt: 'planilha que virou sistema, substituir planilha por sistema, migrar do Excel para sistema, sistema sob medida, software sob medida para empresas, controle de pedidos no Excel, controle de estoque no Excel, custo de retrabalho, automação de processos, integração com ERP, limpeza de dados, validação de CSV, migração sem parar a operação, quando sair do Excel',
      en: 'spreadsheet to system, replace spreadsheet with software, migrate from Excel to a system, custom software for business, order tracking in Excel, inventory in Excel, cost of rework, process automation, ERP integration, data cleaning, CSV validation, migration without downtime, when to move off Excel',
      es: 'hoja de cálculo a sistema, reemplazar Excel por un sistema, migrar de Excel a un sistema, software a medida para empresas, control de pedidos en Excel, control de inventario en Excel, costo del retrabajo, automatización de procesos, integración con ERP, limpieza de datos, validación de CSV, migración sin frenar la operación, cuándo dejar Excel',
    },
    content: {
      pt: {
        title: 'Planilha que virou sistema: quando o Excel da empresa passa do ponto, o que migrar primeiro e como não parar a operação',
        excerpt:
          'A planilha parece gratuita até alguém somar as horas de conferência, os pedidos errados e o fechamento que depende de uma pessoa só. Como reconhecer que ela passou do ponto, calcular o custo mensal, escolher o primeiro processo a migrar, auditar os dados e trocar por etapas, com critério para avançar e para voltar atrás.',
        category: 'Estratégia Técnica',
      },
      en: {
        title: 'The spreadsheet that became a system: when the company Excel file outgrows itself, what to migrate first and how to keep operations running',
        excerpt:
          'The spreadsheet looks free until someone adds up the hours of checking, the wrong orders and the month-end close that depends on a single person. How to tell it has outgrown itself, calculate the monthly cost, choose the first process to migrate, audit the data and switch in stages, with criteria for moving on and for rolling back.',
        category: 'Technical Strategy',
      },
      es: {
        title: 'La hoja de cálculo que se volvió sistema: cuándo el Excel de la empresa se queda corto, qué migrar primero y cómo no frenar la operación',
        excerpt:
          'La hoja de cálculo parece gratis hasta que alguien suma las horas de revisión, los pedidos equivocados y el cierre que depende de una sola persona. Cómo reconocer que se quedó corta, calcular el costo mensual, elegir el primer proceso a migrar, auditar los datos y cambiar por etapas, con criterios para avanzar y para volver atrás.',
        category: 'Estrategia Tecnica',
      },
    },
  },
  {
    slug: 'replicacao-sincrona-que-trava-o-commit-synchronous-commit-replica-fora-do-ar-e-a-escrita-que-espera-para-sempre',
    date: '2026-12-20',
    readTime: '12 min',
    keywords: {
      pt: 'replicação síncrona, synchronous_commit, synchronous_standby_names, réplica síncrona, commit travado, SyncRep, pg_stat_replication, sync_state, flush_lag, remote_apply, remote_write, quorum commit, ANY 1, failover, durabilidade, disponibilidade, Postgres, PostgreSQL',
      en: 'synchronous replication, synchronous_commit, synchronous_standby_names, synchronous replica, stuck commit, SyncRep, pg_stat_replication, sync_state, flush_lag, remote_apply, remote_write, quorum commit, ANY 1, failover, durability, availability, Postgres, PostgreSQL',
      es: 'replicación síncrona, synchronous_commit, synchronous_standby_names, réplica síncrona, commit trabado, SyncRep, pg_stat_replication, sync_state, flush_lag, remote_apply, remote_write, quorum commit, ANY 1, failover, durabilidad, disponibilidad, Postgres, PostgreSQL',
    },
    content: {
      pt: {
        title: 'Replicação síncrona que trava o commit: synchronous_commit, réplica fora do ar e a escrita que espera para sempre',
        excerpt:
          'A réplica síncrona reiniciou para um patch e, por 11 minutos, toda escrita do primário ficou parada na espera SyncRep, com CPU a 9% e nenhum erro no log. Como ler o synchronous_commit, diagnosticar pela pg_stat_replication, trocar para quórum com ANY 1 e rebaixar a durabilidade só do que é descartável.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Synchronous replication that blocks the commit: synchronous_commit, the replica that went down and the write that waits forever',
        excerpt:
          'The synchronous replica restarted for a patch and, for 11 minutes, every write on the primary sat in the SyncRep wait, with CPU at 9% and no errors in the log. How to read synchronous_commit, diagnose with pg_stat_replication, switch to quorum with ANY 1 and lower durability only for what is disposable.',
        category: 'Architecture',
      },
      es: {
        title: 'Replicación síncrona que traba el commit: synchronous_commit, réplica caída y la escritura que espera para siempre',
        excerpt:
          'La réplica síncrona se reinició por un parche y, durante 11 minutos, toda escritura del primario quedó detenida en la espera SyncRep, con CPU al 9% y sin errores en el log. Cómo leer synchronous_commit, diagnosticar con pg_stat_replication, pasar a quórum con ANY 1 y rebajar la durabilidad solo de lo descartable.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'hot-update-que-para-de-acontecer-fillfactor-coluna-indexada-e-o-indice-que-incha-a-cada-update',
    date: '2026-12-20',
    readTime: '12 min',
    keywords: {
      pt: 'hot update, heap-only tuple, update hot, fillfactor, cadeia hot, poda de página, page pruning, n_tup_hot_upd, n_tup_upd, n_tup_newpage_upd, pg_stat_user_tables, coluna indexada, índice novo, inchaço de índice, índice inchado, inchaço de tabela, tuplas mortas, amplificação de escrita, wal, volume de wal, atraso de réplica, autovacuum, vacuum, reindex concurrently, pg_repack, vacuum full, transação longa, idle in transaction, horizonte de limpeza, xmin, include, índice parcial, índice de expressão, brin, postgres 16, pg_index, pg_get_indexdef, idx_scan, node-postgres, node.js, postgres, banco de dados',
      en: 'hot update, heap-only tuple, hot updates, fillfactor, hot chain, page pruning, n_tup_hot_upd, n_tup_upd, n_tup_newpage_upd, pg_stat_user_tables, indexed column, new index, index bloat, bloated index, table bloat, dead tuples, write amplification, wal, wal volume, replica lag, autovacuum, vacuum, reindex concurrently, pg_repack, vacuum full, long transaction, idle in transaction, cleanup horizon, xmin, include, partial index, expression index, brin, postgres 16, pg_index, pg_get_indexdef, idx_scan, node-postgres, node.js, postgres, database',
      es: 'hot update, heap-only tuple, update hot, fillfactor, cadena hot, poda de página, page pruning, n_tup_hot_upd, n_tup_upd, n_tup_newpage_upd, pg_stat_user_tables, columna indexada, índice nuevo, hinchazón de índice, índice hinchado, hinchazón de tabla, tuplas muertas, amplificación de escritura, wal, volumen de wal, atraso de réplica, autovacuum, vacuum, reindex concurrently, pg_repack, vacuum full, transacción larga, idle in transaction, horizonte de limpieza, xmin, include, índice parcial, índice de expresión, brin, postgres 16, pg_index, pg_get_indexdef, idx_scan, node-postgres, node.js, postgres, base de datos',
    },
    content: {
      pt: {
        title: 'HOT update que para de acontecer: fillfactor, coluna indexada e o índice que incha a cada UPDATE',
        excerpt:
          'Um índice novo na data da última mensagem melhorou o painel e, em três semanas, a tabela de conversas foi de 3,1 para 5,9 GB, os índices de 2,6 para 8,4 GB, o WAL de 41 para 126 GB por dia e a réplica passou a atrasar 7 segundos: o percentual de UPDATEs HOT caiu de 93% para 0,6%. O que o Postgres exige para reaproveitar a página sem tocar nos índices, como achar a coluna que derrubou o atalho, o papel do fillfactor e da transação longa, e como corrigir sem perder a consulta que motivou o índice.',
        category: 'Arquitetura',
      },
      en: {
        title: 'HOT updates that stop happening: fillfactor, the indexed column and the index that bloats on every UPDATE',
        excerpt:
          'A new index on the last message date improved the panel and, within three weeks, the conversations table went from 3.1 to 5.9 GB, the indexes from 2.6 to 8.4 GB, the WAL from 41 to 126 GB per day and the replica started lagging 7 seconds: the percentage of HOT UPDATEs fell from 93% to 0.6%. What Postgres requires to reuse the page without touching the indexes, how to find the column that took the shortcut down, the role of fillfactor and the long transaction, and how to fix it without losing the query that motivated the index.',
        category: 'Architecture',
      },
      es: {
        title: 'HOT update que deja de ocurrir: fillfactor, columna indexada y el índice que se hincha con cada UPDATE',
        excerpt:
          'Un índice nuevo en la fecha del último mensaje mejoró el panel y, en tres semanas, la tabla de conversaciones pasó de 3,1 a 5,9 GB, los índices de 2,6 a 8,4 GB, el WAL de 41 a 126 GB por día y la réplica empezó a atrasarse 7 segundos: el porcentaje de UPDATE HOT cayó de 93% a 0,6%. Qué exige Postgres para reutilizar la página sin tocar los índices, cómo encontrar la columna que derribó el atajo, el papel del fillfactor y de la transacción larga, y cómo corregirlo sin perder la consulta que motivó el índice.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'jit-que-deixa-a-consulta-curta-lenta-custo-superestimado-compilacao-por-execucao-e-quando-desligar',
    date: '2026-12-19',
    readTime: '12 min',
    keywords: {
      pt: 'jit, just-in-time, compilação jit, llvm, llvmjit, jit_above_cost, jit_inline_above_cost, jit_optimize_above_cost, jit_provider, pg_jit_available, inlining, otimização, emission, generation, deforming, tuple deforming, expressões compiladas, custo estimado, custo superestimado, modelo de custo, planejador, explain analyze, seção jit, functions, tabela particionada, poda de partição, partition pruning, append, prepared statement, plano genérico, compilação por execução, parallel query, workers paralelos, pg_stat_statements, jit_functions, jit_generation_time, jit_inlining_time, jit_optimization_time, jit_emission_time, auto_explain, set local, alter role, pgbouncer, upgrade postgres 11, pg_upgrade, consulta lenta, latência p95, cpu alta, oltp, node-postgres, node.js, postgres 16, postgres 17, postgres, banco de dados',
      en: 'jit, just-in-time, jit compilation, llvm, llvmjit, jit_above_cost, jit_inline_above_cost, jit_optimize_above_cost, jit_provider, pg_jit_available, inlining, optimization, emission, generation, deforming, tuple deforming, compiled expressions, estimated cost, overestimated cost, cost model, planner, explain analyze, jit section, functions, partitioned table, partition pruning, append, prepared statement, generic plan, compilation per execution, parallel query, parallel workers, pg_stat_statements, jit_functions, jit_generation_time, jit_inlining_time, jit_optimization_time, jit_emission_time, auto_explain, set local, alter role, pgbouncer, postgres 11 upgrade, pg_upgrade, slow query, p95 latency, high cpu, oltp, node-postgres, node.js, postgres 16, postgres 17, postgres, database',
      es: 'jit, just-in-time, compilación jit, llvm, llvmjit, jit_above_cost, jit_inline_above_cost, jit_optimize_above_cost, jit_provider, pg_jit_available, inlining, optimización, emission, generation, deforming, tuple deforming, expresiones compiladas, costo estimado, costo sobreestimado, modelo de costos, planificador, explain analyze, sección jit, functions, tabla particionada, poda de particiones, partition pruning, append, prepared statement, plan genérico, compilación por ejecución, parallel query, workers paralelos, pg_stat_statements, jit_functions, jit_generation_time, jit_inlining_time, jit_optimization_time, jit_emission_time, auto_explain, set local, alter role, pgbouncer, upgrade postgres 11, pg_upgrade, consulta lenta, latencia p95, cpu alta, oltp, node-postgres, node.js, postgres 16, postgres 17, postgres, base de datos',
    },
    content: {
      pt: {
        title: 'JIT que deixa a consulta curta lenta: custo superestimado, compilação por execução e quando desligar',
        excerpt:
          'Depois do upgrade do Postgres 11 para o 16, a listagem de conversas dos maiores clientes foi de 18 ms para 250 ms com o mesmo plano: 14 ms executando e 242 ms compilando 214 funções com LLVM, a cada chamada. Como o JIT decide entrar pelo custo estimado e não pelo tempo, por que partições multiplicam as funções, por que prepared statement não reaproveita o código, como medir com e sem JIT e onde desligar sem perder o ganho nos relatórios.',
        category: 'Arquitetura',
      },
      en: {
        title: 'JIT that makes the short query slow: overestimated cost, compilation on every execution and when to turn it off',
        excerpt:
          'After upgrading Postgres from 11 to 16, the conversation list of the largest customers went from 18 ms to 250 ms with the same plan: 14 ms executing and 242 ms compiling 214 functions with LLVM, on every call. How JIT decides to step in by estimated cost rather than time, why partitions multiply the functions, why a prepared statement does not reuse the code, how to measure with and without JIT and where to turn it off without losing the gain on reports.',
        category: 'Architecture',
      },
      es: {
        title: 'JIT que vuelve lenta la consulta corta: costo sobreestimado, compilación por ejecución y cuándo desactivarlo',
        excerpt:
          'Después del upgrade de Postgres 11 a 16, el listado de conversaciones de los clientes más grandes pasó de 18 ms a 250 ms con el mismo plan: 14 ms ejecutando y 242 ms compilando 214 funciones con LLVM, en cada llamada. Cómo el JIT decide entrar por el costo estimado y no por el tiempo, por qué las particiones multiplican las funciones, por qué el prepared statement no reutiliza el código, cómo medir con y sin JIT y dónde desactivarlo sin perder la ganancia en los reportes.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'subtransacoes-que-travam-a-replica-savepoint-em-laco-cache-de-64-e-a-consulta-que-fica-lenta-sob-carga',
    date: '2026-12-03',
    readTime: '13 min',
    keywords: {
      pt: 'subtransação, subtransações, savepoint, savepoint em laço, release savepoint, rollback to savepoint, subxid, subxact, cache de subxids, PGPROC_MAX_CACHED_SUBXIDS, overflowed, suboverflowed, snapshot suboverflowed, pg_subtrans, SLRU, SubtransSLRU, SubtransControlLock, SLRURead, SlruRead, pg_stat_slru, blks_read, subtransaction_buffers, pg_stat_get_backend_subxact, subxact_count, subxact_overflowed, lastOverflowedXid, KnownAssignedXids, registro de atribuição, xmin, backend_xid, janela de XIDs, réplica de leitura, hot standby, réplica lenta, atraso de replicação, transação longa, transação preparada, pg_prepared_xacts, transaction_timeout, idle_in_transaction_session_timeout, bloco exception, pl/pgsql, transação aninhada, requires_new, atomic, begin_nested, autosave, ON_ERROR_ROLLBACK, on conflict do nothing, unnest, importação em lote, multixact, wraparound, pg_stat_statements, pg_stat_activity, wait event, node-postgres, node.js, postgres 16, postgres 17, postgres, banco de dados',
      en: 'subtransaction, subtransactions, savepoint, savepoint in a loop, release savepoint, rollback to savepoint, subxid, subxact, subxid cache, PGPROC_MAX_CACHED_SUBXIDS, overflowed, suboverflowed, suboverflowed snapshot, pg_subtrans, SLRU, SubtransSLRU, SubtransControlLock, SLRURead, SlruRead, pg_stat_slru, blks_read, subtransaction_buffers, pg_stat_get_backend_subxact, subxact_count, subxact_overflowed, lastOverflowedXid, KnownAssignedXids, assignment record, xmin, backend_xid, XID window, read replica, hot standby, slow replica, replication lag, long transaction, prepared transaction, pg_prepared_xacts, transaction_timeout, idle_in_transaction_session_timeout, exception block, pl/pgsql, nested transaction, requires_new, atomic, begin_nested, autosave, ON_ERROR_ROLLBACK, on conflict do nothing, unnest, bulk import, multixact, wraparound, pg_stat_statements, pg_stat_activity, wait event, node-postgres, node.js, postgres 16, postgres 17, postgres, database',
      es: 'subtransacción, subtransacciones, savepoint, savepoint en bucle, release savepoint, rollback to savepoint, subxid, subxact, caché de subxids, PGPROC_MAX_CACHED_SUBXIDS, overflowed, suboverflowed, snapshot suboverflowed, pg_subtrans, SLRU, SubtransSLRU, SubtransControlLock, SLRURead, SlruRead, pg_stat_slru, blks_read, subtransaction_buffers, pg_stat_get_backend_subxact, subxact_count, subxact_overflowed, lastOverflowedXid, KnownAssignedXids, registro de asignación, xmin, backend_xid, ventana de XIDs, réplica de lectura, hot standby, réplica lenta, atraso de replicación, transacción larga, transacción preparada, pg_prepared_xacts, transaction_timeout, idle_in_transaction_session_timeout, bloque exception, pl/pgsql, transacción anidada, requires_new, atomic, begin_nested, autosave, ON_ERROR_ROLLBACK, on conflict do nothing, unnest, importación por lotes, multixact, wraparound, pg_stat_statements, pg_stat_activity, wait event, node-postgres, node.js, postgres 16, postgres 17, postgres, base de datos',
    },
    content: {
      pt: {
        title: 'Subtransações que travam a réplica: savepoint em laço, cache de 64 e a consulta que fica lenta sob carga',
        excerpt:
          'Às 14h02 as réplicas de leitura passaram de 22 ms para 3,8 s com 171 conexões paradas em SubtransSLRU, e continuaram assim por 34 minutos depois que o importador foi pausado. Um SAVEPOINT por linha estourava o cache de 64 subxids e uma exportação com transação de escrita aberta alargava a janela. O que é uma subtransação e onde ela nasce sem ninguém pedir, por que a marca do estouro dura mais na réplica, a ordem para sair do incidente e como trocar o savepoint por um comando por lote.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Subtransactions that stall the replica: savepoints in a loop, the 64-entry cache and the query that slows down under load',
        excerpt:
          'At 14:02 the read replicas went from 22 ms to 3.8 s with 171 connections stuck on SubtransSLRU, and stayed that way for 34 minutes after the importer was paused. One SAVEPOINT per row overflowed the 64-subxid cache and an export holding a write transaction open widened the window. What a subtransaction is and where it is born without anyone asking, why the overflow mark lasts longer on the replica, the order to get out of the incident and how to replace the savepoint with one statement per batch.',
        category: 'Architecture',
      },
      es: {
        title: 'Subtransacciones que traban la réplica: savepoint en bucle, caché de 64 y la consulta que se vuelve lenta bajo carga',
        excerpt:
          'A las 14:02 las réplicas de lectura pasaron de 22 ms a 3,8 s con 171 conexiones detenidas en SubtransSLRU, y siguieron así 34 minutos después de pausar el importador. Un SAVEPOINT por fila desbordaba la caché de 64 subxids y una exportación con una transacción de escritura abierta agrandaba la ventana. Qué es una subtransacción y dónde nace sin que nadie la pida, por qué la marca del desborde dura más en la réplica, el orden para salir del incidente y cómo cambiar el savepoint por una sentencia por lote.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'wraparound-de-transacao-que-para-a-escrita-age-do-datfrozenxid-autovacuum-de-emergencia-e-o-multixact-esquecido',
    date: '2026-12-02',
    readTime: '14 min',
    keywords: {
      pt: 'wraparound, wraparound de transação, txid wraparound, xid, multixact, multixactid, age, mxid_age, datfrozenxid, relfrozenxid, datminmxid, relminmxid, congelamento, freeze, vacuum freeze, autovacuum de emergência, to prevent wraparound, automatic aggressive vacuum to prevent wraparound, autovacuum_freeze_max_age, autovacuum_multixact_freeze_max_age, vacuum_freeze_min_age, vacuum_freeze_table_age, vacuum_failsafe_age, vacuum_multixact_failsafe_age, failsafe, bypassing nonessential maintenance, must be vacuumed within, database is not accepting commands that assign new transaction IDs, 54000, horizonte de limpeza, removable cutoff, backend_xmin, transação preparada, pg_prepared_xacts, rollback prepared, two-phase commit, max_prepared_transactions, slot de replicação, catalog_xmin, hot_standby_feedback, tabela temporária, idle in transaction, transaction_timeout, idle_in_transaction_session_timeout, pg_multixact/members, espaço de membros, for key share, chave estrangeira, vacuumdb, min-xid-age, no-index-cleanup, skip-locked, modo single-user, pg_stat_progress_vacuum, node-postgres, postgres 17, postgres, banco de dados',
      en: 'wraparound, transaction id wraparound, txid wraparound, xid, multixact, multixactid, age, mxid_age, datfrozenxid, relfrozenxid, datminmxid, relminmxid, freezing, freeze, vacuum freeze, emergency autovacuum, to prevent wraparound, automatic aggressive vacuum to prevent wraparound, autovacuum_freeze_max_age, autovacuum_multixact_freeze_max_age, vacuum_freeze_min_age, vacuum_freeze_table_age, vacuum_failsafe_age, vacuum_multixact_failsafe_age, failsafe, bypassing nonessential maintenance, must be vacuumed within, database is not accepting commands that assign new transaction IDs, 54000, cleanup horizon, removable cutoff, backend_xmin, prepared transaction, pg_prepared_xacts, rollback prepared, two-phase commit, max_prepared_transactions, replication slot, catalog_xmin, hot_standby_feedback, temporary table, idle in transaction, transaction_timeout, idle_in_transaction_session_timeout, pg_multixact/members, member space, for key share, foreign key, vacuumdb, min-xid-age, no-index-cleanup, skip-locked, single-user mode, pg_stat_progress_vacuum, node-postgres, postgres 17, postgres, database',
      es: 'wraparound, wraparound de transacciones, txid wraparound, xid, multixact, multixactid, age, mxid_age, datfrozenxid, relfrozenxid, datminmxid, relminmxid, congelamiento, freeze, vacuum freeze, autovacuum de emergencia, to prevent wraparound, automatic aggressive vacuum to prevent wraparound, autovacuum_freeze_max_age, autovacuum_multixact_freeze_max_age, vacuum_freeze_min_age, vacuum_freeze_table_age, vacuum_failsafe_age, vacuum_multixact_failsafe_age, failsafe, bypassing nonessential maintenance, must be vacuumed within, database is not accepting commands that assign new transaction IDs, 54000, horizonte de limpieza, removable cutoff, backend_xmin, transacción preparada, pg_prepared_xacts, rollback prepared, two-phase commit, max_prepared_transactions, slot de replicación, catalog_xmin, hot_standby_feedback, tabla temporal, idle in transaction, transaction_timeout, idle_in_transaction_session_timeout, pg_multixact/members, espacio de miembros, for key share, clave foránea, vacuumdb, min-xid-age, no-index-cleanup, skip-locked, modo single-user, pg_stat_progress_vacuum, node-postgres, postgres 17, postgres, base de datos',
    },
    content: {
      pt: {
        title: 'Wraparound de transação que para a escrita: age do datfrozenxid, autovacuum de emergência e o multixact esquecido',
        excerpt:
          'Às 3h40 toda escrita passou a falhar com o erro 54000 e só a leitura funcionava: uma transação preparada esquecida havia 23 dias segurava o horizonte, e o autovacuum de emergência rodou 41 vezes na tabela de 1,8 TB sem congelar uma linha. Como o contador de 32 bits obriga o congelamento, o que segura o horizonte e onde ver cada caso, o segundo relógio dos MultiXacts que a FK sob concorrência consome, a ordem que tira o banco da parada e um monitor que avisa semanas antes.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Transaction wraparound that stops writes: datfrozenxid age, emergency autovacuum and the forgotten multixact',
        excerpt:
          'At 3:40 every write started failing with error 54000 and only reads worked: a prepared transaction forgotten for 23 days was holding the horizon, and the emergency autovacuum ran 41 times on the 1.8 TB table without freezing a single row. How the 32-bit counter forces freezing, what holds the horizon and where to see each case, the second MultiXact clock that FKs under concurrency consume, the order that gets the database out of the stop and a monitor that warns weeks ahead.',
        category: 'Architecture',
      },
      es: {
        title: 'Wraparound de transacciones que detiene la escritura: age del datfrozenxid, autovacuum de emergencia y el multixact olvidado',
        excerpt:
          'A las 3:40 toda escritura empezó a fallar con el error 54000 y solo funcionaba la lectura: una transacción preparada olvidada hacía 23 días retenía el horizonte, y el autovacuum de emergencia corrió 41 veces en la tabla de 1,8 TB sin congelar una fila. Cómo el contador de 32 bits obliga a congelar, qué retiene el horizonte y dónde ver cada caso, el segundo reloj de los MultiXacts que consume la FK con concurrencia, el orden que saca la base de la parada y un monitor que avisa con semanas de anticipación.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'indice-criado-com-concurrently-que-fica-invalido-build-que-falha-no-meio-duplicata-escondida-e-a-constraint-que-nunca-valeu',
    date: '2026-12-01',
    readTime: '13 min',
    keywords: {
      pt: 'índice inválido, índice concorrente, índice único, duplicata, constraint única, garantia de unicidade, migração de banco, migração sem downtime, trava de migração, deduplicação, cobrança duplicada, tabela particionada, snapshot antigo, portão de deploy, banco de dados, create index concurrently, create unique index concurrently, invalid index, if not exists, indisvalid, indisready, indislive, pg_index, pg_stat_progress_create_index, waiting for old snapshots, waiting for writers before build, index validation, 23505, 42P10, 55P03, 40P01, 57014, could not create unique index, already exists skipping, deadlock detected, pg_advisory_lock, pg_try_advisory_lock, lock_timeout, statement_timeout, reindex index concurrently, reindex table concurrently, drop index concurrently, _ccnew, _ccold, add constraint using index, on conflict do nothing, nulls not distinct, attach partition, on only, hot update, amcheck, bt_index_check, checkunique, pg_dump, pg_read_all_stats, kubernetes job, backoffLimit, node-postgres, node.js, postgres 17, postgres',
      en: 'invalid unique index, concurrent index build, unique index, duplicate rows, unique constraint, uniqueness guarantee, database migration, zero downtime migration, migration lock, deduplication, double charge, partitioned table, old snapshot, deploy gate, database, create index concurrently, create unique index concurrently, invalid index, if not exists, indisvalid, indisready, indislive, pg_index, pg_stat_progress_create_index, waiting for old snapshots, waiting for writers before build, index validation, 23505, 42P10, 55P03, 40P01, 57014, could not create unique index, already exists skipping, deadlock detected, pg_advisory_lock, pg_try_advisory_lock, lock_timeout, statement_timeout, reindex index concurrently, reindex table concurrently, drop index concurrently, _ccnew, _ccold, add constraint using index, on conflict do nothing, nulls not distinct, attach partition, on only, hot update, amcheck, bt_index_check, checkunique, pg_dump, pg_read_all_stats, kubernetes job, backoffLimit, node-postgres, node.js, postgres 17, postgres',
      es: 'índice inválido, índice concurrente, índice único, duplicado, constraint única, garantía de unicidad, migración de base de datos, migración sin downtime, bloqueo de migración, deduplicación, cobro duplicado, tabla particionada, snapshot antiguo, barrera de despliegue, base de datos, create index concurrently, create unique index concurrently, invalid index, if not exists, indisvalid, indisready, indislive, pg_index, pg_stat_progress_create_index, waiting for old snapshots, waiting for writers before build, index validation, 23505, 42P10, 55P03, 40P01, 57014, could not create unique index, already exists skipping, deadlock detected, pg_advisory_lock, pg_try_advisory_lock, lock_timeout, statement_timeout, reindex index concurrently, reindex table concurrently, drop index concurrently, _ccnew, _ccold, add constraint using index, on conflict do nothing, nulls not distinct, attach partition, on only, hot update, amcheck, bt_index_check, checkunique, pg_dump, pg_read_all_stats, kubernetes job, backoffLimit, node-postgres, node.js, postgres 17, postgres',
    },
    content: {
      pt: {
        title: 'Índice criado com CONCURRENTLY que fica inválido: build que falha no meio, duplicata escondida e a constraint que nunca valeu',
        excerpt:
          'A migração com CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS terminou verde, e sete semanas depois 1.284 clientes foram cobrados duas vezes: o índice estava no catálogo, marcado como UNIQUE, com zero bytes. O que cada fase do build deixa quando falha, por que há dois tipos de índice inválido com efeitos opostos, como a trava entre pods causa um deadlock com o próprio build, como consertar sem perder a proteção que existe e um executor que só devolve sucesso depois de ler o catálogo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The index created with CONCURRENTLY that ends up invalid: a build that fails halfway, a hidden duplicate and the constraint that never applied',
        excerpt:
          'The migration with CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS finished green, and seven weeks later 1,284 customers were charged twice: the index was in the catalog, flagged as UNIQUE, with zero bytes. What each build phase leaves behind when it fails, why there are two kinds of invalid index with opposite effects, how the lock between pods deadlocks with the build itself, how to fix it without losing the protection that exists and a runner that only returns success after reading the catalog.',
        category: 'Architecture',
      },
      es: {
        title: 'El índice creado con CONCURRENTLY que queda inválido: build que falla a la mitad, duplicado escondido y la constraint que nunca valió',
        excerpt:
          'La migración con CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS terminó en verde, y siete semanas después 1.284 clientes fueron cobrados dos veces: el índice estaba en el catálogo, marcado como UNIQUE, con cero bytes. Qué deja cada fase del build cuando falla, por qué hay dos tipos de índice inválido con efectos opuestos, cómo el bloqueo entre pods causa un deadlock con el propio build, cómo corregir sin perder la protección que existe y un ejecutor que solo devuelve éxito después de leer el catálogo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'checkpoint-que-derruba-a-latencia-pico-de-escrita-full-page-writes-e-o-max-wal-size-pequeno-demais',
    date: '2026-11-30',
    readTime: '13 min',
    keywords: {
      pt: 'checkpoint, checkpoint postgres, checkpoint frequente, pico de latência, p99 em ondas, max_wal_size, min_wal_size, checkpoint_timeout, checkpoint_completion_target, checkpoint_warning, log_checkpoints, checkpoint starting wal, checkpoints are occurring too frequently, full_page_writes, full page image, imagem de página, fpi, wal_fpi, wal_compression, lz4, zstd, pglz, pg_stat_wal, pg_stat_checkpointer, pg_stat_bgwriter, checkpoints_req, num_requested, pg_walinspect, pg_get_wal_stats, pg_control_checkpoint, redo, redo_lsn, WalSync, WALWrite, fsync, iops, checkpointer, páginas sujas, shared_buffers, página rasgada, hint bits, wal_log_hints, prune, tempo de recuperação, redo done, restartpoint, réplica, pg_wal, uuid v7, alter system, pg_reload_conf, dimensionar wal, postgres 17, desempenho de escrita, banco de dados',
      en: 'checkpoint, postgres checkpoint, frequent checkpoints, latency spikes, p99 in waves, max_wal_size, min_wal_size, checkpoint_timeout, checkpoint_completion_target, checkpoint_warning, log_checkpoints, checkpoint starting wal, checkpoints are occurring too frequently, full_page_writes, full page image, page image, fpi, wal_fpi, wal_compression, lz4, zstd, pglz, pg_stat_wal, pg_stat_checkpointer, pg_stat_bgwriter, checkpoints_req, num_requested, pg_walinspect, pg_get_wal_stats, pg_control_checkpoint, redo, redo_lsn, WalSync, WALWrite, fsync, iops, checkpointer, dirty pages, shared_buffers, torn page, hint bits, wal_log_hints, prune, recovery time, redo done, restartpoint, replica, pg_wal, uuid v7, alter system, pg_reload_conf, wal sizing, postgres 17, write performance, database',
      es: 'checkpoint, checkpoint postgres, checkpoint frecuente, pico de latencia, p99 en oleadas, max_wal_size, min_wal_size, checkpoint_timeout, checkpoint_completion_target, checkpoint_warning, log_checkpoints, checkpoint starting wal, checkpoints are occurring too frequently, full_page_writes, full page image, imagen de página, fpi, wal_fpi, wal_compression, lz4, zstd, pglz, pg_stat_wal, pg_stat_checkpointer, pg_stat_bgwriter, checkpoints_req, num_requested, pg_walinspect, pg_get_wal_stats, pg_control_checkpoint, redo, redo_lsn, WalSync, WALWrite, fsync, iops, checkpointer, páginas sucias, shared_buffers, página rota, hint bits, wal_log_hints, prune, tiempo de recuperación, redo done, restartpoint, réplica, pg_wal, uuid v7, alter system, pg_reload_conf, dimensionar wal, postgres 17, rendimiento de escritura, base de datos',
    },
    content: {
      pt: {
        title: 'Checkpoint que derruba a latência: pico de escrita, full page writes e o max_wal_size pequeno demais',
        excerpt:
          'O p99 foi de 18 ms para 640 ms em ondas, sem consulta nova, sem lock e com CPU sobrando: um checkpoint começava a cada 48 segundos, quando a configuração dizia 5 minutos. Por que max_wal_size de 4 GB dispara com 2,1 GB, como a primeira escrita em cada página depois do checkpoint multiplica o WAL (4,9 vezes em um teste reproduzível), como provar a causa com pg_walinspect e pg_stat_checkpointer, como dimensionar em duas rodadas sem reiniciar e quanto isso custa em tempo de recuperação.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The checkpoint that wrecks latency: write spikes, full page writes and a max_wal_size that is too small',
        excerpt:
          'The p99 went from 18 ms to 640 ms in waves, with no new query, no lock and CPU to spare: a checkpoint was starting every 48 seconds, when the configuration said 5 minutes. Why a max_wal_size of 4 GB fires at 2.1 GB, how the first write to each page after the checkpoint multiplies WAL (4.9 times in a reproducible test), how to prove the cause with pg_walinspect and pg_stat_checkpointer, how to size it in two rounds without restarting and what it costs in recovery time.',
        category: 'Architecture',
      },
      es: {
        title: 'El checkpoint que hunde la latencia: pico de escritura, full page writes y un max_wal_size demasiado pequeño',
        excerpt:
          'El p99 pasó de 18 ms a 640 ms en oleadas, sin consultas nuevas, sin locks y con CPU de sobra: un checkpoint empezaba cada 48 segundos, cuando la configuración decía 5 minutos. Por qué un max_wal_size de 4 GB se dispara con 2,1 GB, cómo la primera escritura en cada página después del checkpoint multiplica el WAL (4,9 veces en una prueba reproducible), cómo probar la causa con pg_walinspect y pg_stat_checkpointer, cómo dimensionar en dos rondas sin reiniciar y cuánto cuesta en tiempo de recuperación.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'upsert-com-on-conflict-que-desperdica-ids-e-trava-em-lote-sequence-consumida-indice-unico-parcial-e-a-ordem-das-linhas',
    date: '2026-11-29',
    readTime: '13 min',
    keywords: {
      pt: 'upsert, on conflict, insert on conflict do update, insert on conflict do nothing, excluded, inferência do árbitro, índice árbitro, índice único parcial, índice de expressão, on conflict on constraint, 42P10, there is no unique or exclusion constraint matching the ON CONFLICT specification, 21000, cannot affect row a second time, 40P01, deadlock detected, deadlock em lote, deadlock_timeout, ordem das linhas, ordem de travas, sequence consumida, nextval, serial, identity, ids desperdiçados, lacuna de sequence, pg_sequences, integer que estoura, bigint, returning, xmax, is distinct from, distinct on, unnest, importação em lote, carga em massa, tupla morta, wal, autovacuum, exclusão lógica, soft delete, before insert trigger, merge, inserção especulativa, read committed, 23505, nova tentativa, pg_stat_database, node-postgres, node.js, postgres 16, postgres',
      en: 'upsert, on conflict, insert on conflict do update, insert on conflict do nothing, excluded, arbiter inference, arbiter index, partial unique index, expression index, on conflict on constraint, 42P10, there is no unique or exclusion constraint matching the ON CONFLICT specification, 21000, cannot affect row a second time, 40P01, deadlock detected, batch deadlock, deadlock_timeout, row order, lock ordering, consumed sequence, nextval, serial, identity, wasted ids, sequence gap, pg_sequences, integer overflow, bigint, returning, xmax, is distinct from, distinct on, unnest, batch import, bulk load, dead tuple, wal, autovacuum, soft delete, before insert trigger, merge, speculative insertion, read committed, 23505, retry, pg_stat_database, node-postgres, node.js, postgres 16, postgres',
      es: 'upsert, on conflict, insert on conflict do update, insert on conflict do nothing, excluded, inferencia del árbitro, índice árbitro, índice único parcial, índice de expresión, on conflict on constraint, 42P10, there is no unique or exclusion constraint matching the ON CONFLICT specification, 21000, cannot affect row a second time, 40P01, deadlock detected, deadlock en lote, deadlock_timeout, orden de las filas, orden de bloqueos, sequence consumida, nextval, serial, identity, ids desperdiciados, hueco de sequence, pg_sequences, integer que se desborda, bigint, returning, xmax, is distinct from, distinct on, unnest, importación en lote, carga masiva, tupla muerta, wal, autovacuum, borrado lógico, soft delete, before insert trigger, merge, inserción especulativa, read committed, 23505, reintento, pg_stat_database, node-postgres, node.js, postgres 16, postgres',
    },
    content: {
      pt: {
        title: 'Upsert com ON CONFLICT que desperdiça ids e trava em lote: sequence consumida, índice único parcial e a ordem das linhas',
        excerpt:
          'Um INSERT ... ON CONFLICT DO UPDATE de quatro anos falhou de quatro formas em uma semana: 42P10 depois de trocar a constraint por um índice único parcial, 37 deadlocks por hora entre importadores, erro 21000 com telefone repetido no lote e um id integer em 1,908 bilhão para 46 milhões de contatos, a seis noites do limite. Como o comando executa para cada linha proposta, por que o default gasta o id antes do conflito, como o árbitro é inferido, por que a ordem do lote decide o deadlock e como escrever um upsert que só propõe o que mudou.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The ON CONFLICT upsert that wastes ids and deadlocks in batches: consumed sequences, partial unique indexes and row order',
        excerpt:
          'A four-year-old INSERT ... ON CONFLICT DO UPDATE failed in four ways in one week: 42P10 after swapping the constraint for a partial unique index, 37 deadlocks per hour between importers, error 21000 with a repeated phone number in the batch and an integer id at 1.908 billion for 46 million contacts, six nights from the limit. How the command executes for each proposed row, why the default spends the id before the conflict, how the arbiter is inferred, why batch order decides the deadlock and how to write an upsert that only proposes what changed.',
        category: 'Architecture',
      },
      es: {
        title: 'El upsert con ON CONFLICT que desperdicia ids y se bloquea en lote: sequence consumida, índice único parcial y el orden de las filas',
        excerpt:
          'Un INSERT ... ON CONFLICT DO UPDATE de cuatro años falló de cuatro maneras en una semana: 42P10 tras cambiar la constraint por un índice único parcial, 37 deadlocks por hora entre importadores, error 21000 con un teléfono repetido en el lote y un id integer en 1.908 millones para 46 millones de contactos, a seis noches del límite. Cómo se ejecuta el comando para cada fila propuesta, por qué el default gasta el id antes del conflicto, cómo se infiere el árbitro, por qué el orden del lote decide el deadlock y cómo escribir un upsert que solo propone lo que cambió.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'statement-timeout-e-lock-timeout-que-nao-protegem-a-migracao-onde-cada-limite-vale-e-o-comando-que-espera-para-sempre',
    date: '2026-11-28',
    readTime: '13 min',
    keywords: {
      pt: 'statement_timeout, lock_timeout, idle_in_transaction_session_timeout, transaction_timeout, timeout de migração, migração de banco, migração sem downtime, alter table, access exclusive, fila de locks, lock_not_available, 55P03, 57014, 25P03, canceling statement due to lock timeout, canceling statement due to statement timeout, alter role set, alter database set, pg_db_role_setting, pg_settings, source, set local, set de sessão, set_config, pgoptions, escopo de configuração, precedência de configuração, pgbouncer, modo transação, pool de conexões, conexão direta, create index concurrently, índice inválido, invalid index, validate constraint, tabela particionada, chave estrangeira, pg_cancel_backend, pg_stat_activity, wait_event_type, idle in transaction, executor de migrações, migration runner, nova tentativa, backoff, node-postgres, node.js, postgres 17, postgres',
      en: 'statement_timeout, lock_timeout, idle_in_transaction_session_timeout, transaction_timeout, migration timeout, database migration, zero downtime migration, alter table, access exclusive, lock queue, lock_not_available, 55P03, 57014, 25P03, canceling statement due to lock timeout, canceling statement due to statement timeout, alter role set, alter database set, pg_db_role_setting, pg_settings, source, set local, session set, set_config, pgoptions, configuration scope, configuration precedence, pgbouncer, transaction mode, connection pool, direct connection, create index concurrently, invalid index, validate constraint, partitioned table, foreign key, pg_cancel_backend, pg_stat_activity, wait_event_type, idle in transaction, migration runner, retry, backoff, node-postgres, node.js, postgres 17, postgres',
      es: 'statement_timeout, lock_timeout, idle_in_transaction_session_timeout, transaction_timeout, timeout de migración, migración de base de datos, migración sin downtime, alter table, access exclusive, cola de locks, lock_not_available, 55P03, 57014, 25P03, canceling statement due to lock timeout, canceling statement due to statement timeout, alter role set, alter database set, pg_db_role_setting, pg_settings, source, set local, set de sesión, set_config, pgoptions, ámbito de configuración, precedencia de configuración, pgbouncer, modo transacción, pool de conexiones, conexión directa, create index concurrently, índice inválido, invalid index, validate constraint, tabla particionada, clave foránea, pg_cancel_backend, pg_stat_activity, wait_event_type, idle in transaction, ejecutor de migraciones, migration runner, reintento, backoff, node-postgres, node.js, postgres 17, postgres',
    },
    content: {
      pt: {
        title: 'statement_timeout e lock_timeout que não protegem a migração: onde cada limite vale e o comando que espera para sempre',
        excerpt:
          'Um ALTER TABLE de milissegundos esperou onze minutos por um lock e parou o checkout, com lock_timeout de 3 segundos "configurado": o limite estava no papel da aplicação, e a migração rodava com outro. O que statement_timeout, lock_timeout, idle_in_transaction_session_timeout e transaction_timeout medem de verdade, em que escopo cada configuração vale, por que SET LOCAL fora de transação e SET atrás do PgBouncer não protegem nada, quando o limite cancela o índice concorrente e como montar um executor que confere o valor em vigor antes de rodar.',
        category: 'Arquitetura',
      },
      en: {
        title: 'statement_timeout and lock_timeout that do not protect the migration: where each limit applies and the command that waits forever',
        excerpt:
          'A millisecond ALTER TABLE waited eleven minutes for a lock and halted checkout, with a 3 second lock_timeout "configured": the limit was on the application role, and the migration ran with another one. What statement_timeout, lock_timeout, idle_in_transaction_session_timeout and transaction_timeout really measure, in which scope each setting applies, why SET LOCAL outside a transaction and SET behind PgBouncer protect nothing, when the limit cancels the concurrent index and how to build a runner that checks the value in effect before running.',
        category: 'Architecture',
      },
      es: {
        title: 'statement_timeout y lock_timeout que no protegen la migración: dónde vale cada límite y el comando que espera para siempre',
        excerpt:
          'Un ALTER TABLE de milisegundos esperó once minutos por un lock y detuvo el checkout, con un lock_timeout de 3 segundos "configurado": el límite estaba en el rol de la aplicación, y la migración corría con otro. Qué miden realmente statement_timeout, lock_timeout, idle_in_transaction_session_timeout y transaction_timeout, en qué ámbito vale cada configuración, por qué SET LOCAL fuera de transacción y SET detrás de PgBouncer no protegen nada, cuándo el límite cancela el índice concurrente y cómo construir un ejecutor que comprueba el valor vigente antes de ejecutar.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'fila-no-postgres-com-skip-locked-que-fica-lenta-tuplas-mortas-indice-inchado-e-o-worker-que-varre-o-que-ja-foi-processado',
    date: '2026-11-28',
    readTime: '13 min',
    keywords: {
      pt: 'skip locked, for update skip locked, select for update, fila no postgres, fila em tabela, fila de tarefas, job queue, worker, lote, tupla morta, versão morta, dead tuple, n_dead_tup, mvcc, vacuum, autovacuum, vacuum verbose, dead but not yet removable, removable cutoff, horizonte de xmin, backend_xmin, backend_xid, snapshot antigo, idle in transaction, repeatable read, hot_standby_feedback, slot de replicação, pg_replication_slots, pg_prepared_xacts, pg_stat_activity, pg_stat_user_tables, explain analyze buffers, index scan, lp_dead, hot update, índice inchado, bloat de índice, pgstattuple, pgstatindex, avg_leaf_density, reindex concurrently, índice parcial, particionamento, drop de partição, autovacuum_vacuum_scale_factor, autovacuum_vacuum_threshold, autovacuum_naptime, statement_timeout, idle_in_transaction_session_timeout, reserva com prazo, lease, idempotência, pg_stat_statements, node-postgres, node.js, postgres',
      en: 'skip locked, for update skip locked, select for update, postgres queue, table-based queue, task queue, job queue, worker, batch, dead tuple, dead version, n_dead_tup, mvcc, vacuum, autovacuum, vacuum verbose, dead but not yet removable, removable cutoff, xmin horizon, backend_xmin, backend_xid, old snapshot, idle in transaction, repeatable read, hot_standby_feedback, replication slot, pg_replication_slots, pg_prepared_xacts, pg_stat_activity, pg_stat_user_tables, explain analyze buffers, index scan, lp_dead, hot update, bloated index, index bloat, pgstattuple, pgstatindex, avg_leaf_density, reindex concurrently, partial index, partitioning, drop partition, autovacuum_vacuum_scale_factor, autovacuum_vacuum_threshold, autovacuum_naptime, statement_timeout, idle_in_transaction_session_timeout, reservation with deadline, lease, idempotency, pg_stat_statements, node-postgres, node.js, postgres',
      es: 'skip locked, for update skip locked, select for update, cola en postgres, cola en tabla, cola de tareas, job queue, worker, lote, tupla muerta, versión muerta, dead tuple, n_dead_tup, mvcc, vacuum, autovacuum, vacuum verbose, dead but not yet removable, removable cutoff, horizonte de xmin, backend_xmin, backend_xid, snapshot antiguo, idle in transaction, repeatable read, hot_standby_feedback, slot de replicación, pg_replication_slots, pg_prepared_xacts, pg_stat_activity, pg_stat_user_tables, explain analyze buffers, index scan, lp_dead, hot update, índice inflado, bloat de índice, pgstattuple, pgstatindex, avg_leaf_density, reindex concurrently, índice parcial, particionamiento, drop de partición, autovacuum_vacuum_scale_factor, autovacuum_vacuum_threshold, autovacuum_naptime, statement_timeout, idle_in_transaction_session_timeout, reserva con plazo, lease, idempotencia, pg_stat_statements, node-postgres, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Fila no Postgres com SKIP LOCKED que fica lenta: tuplas mortas, índice inchado e o worker que varre o que já foi processado',
        excerpt:
          'Uma fila de notificações em tabela passou de 3 ms para 640 ms por busca de lote sem nenhum deploy: 918 mil versões mortas na frente das linhas vivas, que o VACUUM não podia remover porque uma sessão de relatório estava aberta desde as 09:02, e 310 mil tarefas acumuladas. Por que o worker varre o que já foi processado, como confirmar com EXPLAIN e VACUUM VERBOSE, quem segura o horizonte, onde entra o índice inchado e como redesenhar a fila com tabela pequena, índice parcial e reserva curta.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The SKIP LOCKED queue in Postgres that gets slow: dead tuples, a bloated index and the worker that scans what was already processed',
        excerpt:
          'A table-based notification queue went from 3 ms to 640 ms per batch fetch with no deploy: 918 thousand dead versions in front of the live rows, which VACUUM could not remove because a reporting session had been open since 09:02, and 310 thousand tasks piled up. Why the worker scans what was already processed, how to confirm it with EXPLAIN and VACUUM VERBOSE, who holds the horizon, where the bloated index comes in and how to redesign the queue with a small table, partial indexes and a short reservation.',
        category: 'Architecture',
      },
      es: {
        title: 'La cola en Postgres con SKIP LOCKED que se vuelve lenta: tuplas muertas, un índice inflado y el worker que recorre lo que ya se procesó',
        excerpt:
          'Una cola de notificaciones en tabla pasó de 3 ms a 640 ms por búsqueda de lote sin ningún despliegue: 918 mil versiones muertas delante de las filas vivas, que el VACUUM no podía eliminar porque una sesión de reportes estaba abierta desde las 09:02, y 310 mil tareas acumuladas. Por qué el worker recorre lo que ya se procesó, cómo confirmarlo con EXPLAIN y VACUUM VERBOSE, quién retiene el horizonte, dónde entra el índice inflado y cómo rediseñar la cola con tabla pequeña, índice parcial y reserva corta.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'listen-notify-que-perde-evento-notificacao-dentro-da-transacao-conexao-do-pool-e-o-worker-que-nao-reconecta',
    date: '2026-11-23',
    readTime: '13 min',
    keywords: {
      pt: 'listen notify, listen/notify, pg_notify, notify, listen, unlisten, canal, payload, evento perdido, notificação perdida, notificação dentro da transação, commit, rollback, entrega no melhor esforço, fila de notificações, pg_notification_queue_usage, too many notifications in the NOTIFY queue, 8000 bytes, trigger, for each statement, for each row, worker, ouvinte, reconexão, backoff exponencial, keepalive, heartbeat, conexão meio aberta, failover, idle_session_timeout, pgbouncer, modo transação, pool de conexões, node-postgres, pg.Client, pool.query, client.release, idleTimeoutMillis, pg_stat_activity, application_name, skip locked, for update skip locked, índice parcial, varredura periódica, idempotência, outbox, node.js, postgres',
      en: 'listen notify, listen/notify, pg_notify, notify, listen, unlisten, channel, payload, lost event, lost notification, notification inside the transaction, commit, rollback, best-effort delivery, notification queue, pg_notification_queue_usage, too many notifications in the NOTIFY queue, 8000 bytes, trigger, for each statement, for each row, worker, listener, reconnection, exponential backoff, keepalive, heartbeat, half-open connection, failover, idle_session_timeout, pgbouncer, transaction mode, connection pool, node-postgres, pg.Client, pool.query, client.release, idleTimeoutMillis, pg_stat_activity, application_name, skip locked, for update skip locked, partial index, periodic sweep, idempotency, outbox, node.js, postgres',
      es: 'listen notify, listen/notify, pg_notify, notify, listen, unlisten, canal, payload, evento perdido, notificación perdida, notificación dentro de la transacción, commit, rollback, entrega con el mejor esfuerzo, cola de notificaciones, pg_notification_queue_usage, too many notifications in the NOTIFY queue, 8000 bytes, trigger, for each statement, for each row, worker, oyente, reconexión, backoff exponencial, keepalive, heartbeat, conexión medio abierta, failover, idle_session_timeout, pgbouncer, modo transacción, pool de conexiones, node-postgres, pg.Client, pool.query, client.release, idleTimeoutMillis, pg_stat_activity, application_name, skip locked, for update skip locked, índice parcial, barrido periódico, idempotencia, outbox, node.js, postgres',
    },
    content: {
      pt: {
        title: 'LISTEN/NOTIFY que perde evento: notificação dentro da transação, conexão do pool e o worker que não reconecta',
        excerpt:
          'Um worker de emissão de notas escutava o canal pedido_criado: 0,4% dos pedidos ficavam sem nota sem nenhum erro, e depois de um failover ele passou seis horas vivo e surdo, deixando 1.900 pedidos parados. Como o NOTIFY é entregue de verdade, por que a notificação fora da transação chega antes do dado, onde o LISTEN some com a conexão do pool e atrás do PgBouncer, e como montar um worker com keepalive, heartbeat, reconexão e drenagem da tabela que não perde nada.',
        category: 'Arquitetura',
      },
      en: {
        title: 'LISTEN/NOTIFY that loses events: notifications inside the transaction, pooled connections and the worker that never reconnects',
        excerpt:
          'An invoicing worker listened on the pedido_criado channel: 0.4% of orders never got an invoice with no error at all, and after a failover it spent six hours alive and deaf, leaving 1,900 orders stuck. How NOTIFY is really delivered, why a notification sent outside the transaction arrives before the data, where LISTEN disappears with a pooled connection and behind PgBouncer, and how to build a worker with keepalive, heartbeat, reconnection and a table drain that loses nothing.',
        category: 'Architecture',
      },
      es: {
        title: 'LISTEN/NOTIFY que pierde eventos: notificaciones dentro de la transacción, conexiones del pool y el worker que no se reconecta',
        excerpt:
          'Un worker de facturación escuchaba el canal pedido_criado: el 0,4% de los pedidos quedaba sin factura sin ningún error, y después de un failover pasó seis horas vivo y sordo, dejando 1.900 pedidos detenidos. Cómo se entrega realmente el NOTIFY, por qué la notificación fuera de la transacción llega antes que el dato, dónde desaparece el LISTEN con la conexión del pool y detrás de PgBouncer, y cómo construir un worker con keepalive, heartbeat, reconexión y drenaje de la tabla que no pierde nada.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'advisory-lock-que-fica-preso-no-pool-pg-advisory-lock-de-sessao-pgbouncer-e-o-job-que-nunca-mais-roda',
    date: '2026-11-22',
    readTime: '12 min',
    keywords: {
      pt: 'advisory lock, pg_advisory_lock, pg_try_advisory_lock, pg_advisory_xact_lock, pg_try_advisory_xact_lock, pg_advisory_unlock, pg_advisory_unlock_all, trava de sessão, trava de transação, exclusão mútua, job agendado, job que não roda, pgbouncer, modo transação, pool_mode transaction, modo sessão, server_reset_query, server_reset_query_always, discard all, server_lifetime, server_idle_timeout, pool de conexões, node-postgres, pool.query, pool.connect, client.release, idleTimeoutMillis, pg_locks, pg_stat_activity, classid, objid, objsubid, pg_terminate_backend, you don\'t own a lock of type ExclusiveLock, lock reentrante, hashtextextended, lease, trava com prazo, conexão dedicada, keepalive, tcp_keepalives_idle, statement_timeout, transação longa, node.js, postgres',
      en: 'advisory lock, pg_advisory_lock, pg_try_advisory_lock, pg_advisory_xact_lock, pg_try_advisory_xact_lock, pg_advisory_unlock, pg_advisory_unlock_all, session lock, transaction lock, mutual exclusion, scheduled job, job that does not run, pgbouncer, transaction mode, pool_mode transaction, session mode, server_reset_query, server_reset_query_always, discard all, server_lifetime, server_idle_timeout, connection pool, node-postgres, pool.query, pool.connect, client.release, idleTimeoutMillis, pg_locks, pg_stat_activity, classid, objid, objsubid, pg_terminate_backend, you don\'t own a lock of type ExclusiveLock, reentrant lock, hashtextextended, lease, lock with expiration, dedicated connection, keepalive, tcp_keepalives_idle, statement_timeout, long transaction, node.js, postgres',
      es: 'advisory lock, pg_advisory_lock, pg_try_advisory_lock, pg_advisory_xact_lock, pg_try_advisory_xact_lock, pg_advisory_unlock, pg_advisory_unlock_all, lock de sesión, lock de transacción, exclusión mutua, job programado, job que no se ejecuta, pgbouncer, modo transacción, pool_mode transaction, modo sesión, server_reset_query, server_reset_query_always, discard all, server_lifetime, server_idle_timeout, pool de conexiones, node-postgres, pool.query, pool.connect, client.release, idleTimeoutMillis, pg_locks, pg_stat_activity, classid, objid, objsubid, pg_terminate_backend, you don\'t own a lock of type ExclusiveLock, lock reentrante, hashtextextended, lease, lock con vencimiento, conexión dedicada, keepalive, tcp_keepalives_idle, statement_timeout, transacción larga, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Advisory lock que fica preso no pool: pg_advisory_lock de sessão, PgBouncer e o job que nunca mais roda',
        excerpt:
          'Depois de colocar o PgBouncer em modo transação, a conciliação de pagamentos passou 19 horas saindo com "outra instância já está rodando" sem nenhuma instância rodando, e dois dias depois duas instâncias processaram o mesmo lote. Por que o advisory lock de sessão sobrevive ao COMMIT, como o pooler entrega a trava para outro cliente, por que o unlock em outra conexão falha em silêncio, como achar o backend que segura a chave em pg_locks e como corrigir com trava de transação, conexão dedicada ou lease em tabela.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The advisory lock stuck in the pool: session pg_advisory_lock, PgBouncer and the job that never runs again',
        excerpt:
          'After putting PgBouncer in transaction mode, payment reconciliation spent 19 hours exiting with "another instance is already running" while no instance was running, and two days later two instances processed the same batch. Why a session advisory lock survives COMMIT, how the pooler hands the lock to another client, why an unlock on another connection fails silently, how to find the backend holding the key in pg_locks and how to fix it with a transaction lock, a dedicated connection or a lease in a table.',
        category: 'Architecture',
      },
      es: {
        title: 'El advisory lock que queda atrapado en el pool: pg_advisory_lock de sesión, PgBouncer y el job que nunca más se ejecuta',
        excerpt:
          'Después de poner PgBouncer en modo transacción, la conciliación de pagos pasó 19 horas saliendo con "otra instancia ya está ejecutando" sin ninguna instancia en ejecución, y dos días después dos instancias procesaron el mismo lote. Por qué el advisory lock de sesión sobrevive al COMMIT, cómo el pooler entrega el lock a otro cliente, por qué el unlock en otra conexión falla en silencio, cómo encontrar el backend que tiene la clave en pg_locks y cómo corregirlo con lock de transacción, conexión dedicada o lease en una tabla.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'row-level-security-que-deixa-a-consulta-lenta-politicas-funcoes-nao-leakproof-e-o-indice-que-deixa-de-ser-usado',
    date: '2026-11-22',
    readTime: '13 min',
    keywords: {
      pt: 'row level security, rls, política de rls, create policy, alter policy, using, with check, multi-tenant, saas multi-tenant, tenant_id, isolamento entre clientes, current_setting, set_config, app.tenant_id, função volatile, função stable, volatilidade, initplan, subplan, security barrier, qualificação de segurança, leakproof, proleakproof, pg_proc, pg_operator, ilike, like, texticlike, textlike, lower, jsonb, pg_trgm, gin_trgm_ops, índice trigram, índice de expressão, seq scan, index scan, explain, set role, bypassrls, force row level security, dono da tabela, security definer, search_path, pgbouncer, modo transação, enable_seqscan, ci, node-postgres, node.js, postgres',
      en: 'row level security, rls, rls policy, create policy, alter policy, using, with check, multi-tenant, multi-tenant saas, tenant_id, customer isolation, current_setting, set_config, app.tenant_id, volatile function, stable function, volatility, initplan, subplan, security barrier, security qualification, leakproof, proleakproof, pg_proc, pg_operator, ilike, like, texticlike, textlike, lower, jsonb, pg_trgm, gin_trgm_ops, trigram index, expression index, seq scan, index scan, explain, set role, bypassrls, force row level security, table owner, security definer, search_path, pgbouncer, transaction mode, enable_seqscan, ci, node-postgres, node.js, postgres',
      es: 'row level security, rls, política de rls, create policy, alter policy, using, with check, multi-tenant, saas multi-tenant, tenant_id, aislamiento entre clientes, current_setting, set_config, app.tenant_id, función volatile, función stable, volatilidad, initplan, subplan, security barrier, calificación de seguridad, leakproof, proleakproof, pg_proc, pg_operator, ilike, like, texticlike, textlike, lower, jsonb, pg_trgm, gin_trgm_ops, índice trigram, índice de expresión, seq scan, index scan, explain, set role, bypassrls, force row level security, dueño de la tabla, security definer, search_path, pgbouncer, modo transacción, enable_seqscan, ci, node-postgres, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Row Level Security que deixa a consulta lenta: políticas, funções não leakproof e o índice que deixa de ser usado',
        excerpt:
          'Depois de trocar o filtro tenant_id das consultas por uma política de RLS, a listagem de pedidos de um SaaS foi de 40 ms para 14 s, e o EXPLAIN do dono da tabela mostrava 3 ms. Por que a política entra no plano como qualificação de segurança, como uma função VOLATILE vira Seq Scan, como STABLE e (SELECT ...) a transformam em InitPlan, por que ILIKE, lower e jsonb deixam de usar índice sob RLS por não serem leakproof e como conferir os planos com o papel da aplicação no CI.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Row Level Security that makes the query slow: policies, non-leakproof functions and the index that stops being used',
        excerpt:
          'After replacing the tenant_id filter in the queries with an RLS policy, the order listing of a SaaS went from 40 ms to 14 s, while the EXPLAIN run by the table owner showed 3 ms. Why the policy enters the plan as a security qualification, how a VOLATILE function turns into a Seq Scan, how STABLE and (SELECT ...) turn it into an InitPlan, why ILIKE, lower and jsonb stop using indexes under RLS because they are not leakproof, and how to check plans with the application role in CI.',
        category: 'Architecture',
      },
      es: {
        title: 'Row Level Security que vuelve lenta la consulta: políticas, funciones no leakproof y el índice que deja de usarse',
        excerpt:
          'Después de cambiar el filtro tenant_id de las consultas por una política de RLS, el listado de pedidos de un SaaS pasó de 40 ms a 14 s, mientras el EXPLAIN del dueño de la tabla mostraba 3 ms. Por qué la política entra en el plan como calificación de seguridad, cómo una función VOLATILE se vuelve Seq Scan, cómo STABLE y (SELECT ...) la convierten en InitPlan, por qué ILIKE, lower y jsonb dejan de usar índices bajo RLS al no ser leakproof y cómo revisar los planes con el rol de la aplicación en el CI.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'sequence-que-pula-numeros-e-id-que-acaba-cache-de-sequence-rollback-integer-que-estoura-e-a-migracao-para-bigint',
    date: '2026-11-20',
    readTime: '12 min',
    keywords: {
      pt: 'sequence, sequência, serial, identity, generated always as identity, nextval, last_value, pg_sequences, pg_sequence, reached maximum value of sequence, integer out of range, integer, bigint, int4, int8, 2147483647, estouro de id, id que acaba, alter sequence as bigint, alter column type bigint, cache de sequence, rollback, insert on conflict, upsert, on conflict do update, on conflict do nothing, sincronização de catálogo, staging, is distinct from, chave estrangeira, tipo da fk, pg_depend, pg_constraint, ids negativos, minvalue, cycle, uuid, uuidv7, getInt, Bad value for type int, int32, protobuf, node-postgres, setTypeParser, Number.MAX_SAFE_INTEGER, monitoramento de sequências, node.js, postgres',
      en: 'sequence, serial, identity, generated always as identity, nextval, last_value, pg_sequences, pg_sequence, reached maximum value of sequence, integer out of range, integer, bigint, int4, int8, 2147483647, id overflow, id running out, alter sequence as bigint, alter column type bigint, sequence cache, rollback, insert on conflict, upsert, on conflict do update, on conflict do nothing, catalog sync, staging, is distinct from, foreign key, fk type, pg_depend, pg_constraint, negative ids, minvalue, cycle, uuid, uuidv7, getInt, Bad value for type int, int32, protobuf, node-postgres, setTypeParser, Number.MAX_SAFE_INTEGER, sequence monitoring, node.js, postgres',
      es: 'sequence, secuencia, serial, identity, generated always as identity, nextval, last_value, pg_sequences, pg_sequence, reached maximum value of sequence, integer out of range, integer, bigint, int4, int8, 2147483647, desbordamiento de id, id que se acaba, alter sequence as bigint, alter column type bigint, cache de sequence, rollback, insert on conflict, upsert, on conflict do update, on conflict do nothing, sincronización de catálogo, staging, is distinct from, clave foránea, tipo de la fk, pg_depend, pg_constraint, ids negativos, minvalue, cycle, uuid, uuidv7, getInt, Bad value for type int, int32, protobuf, node-postgres, setTypeParser, Number.MAX_SAFE_INTEGER, monitoreo de secuencias, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Sequence que pula números e ID que acaba: cache de sequence, rollback, integer que estoura e a migração para bigint',
        excerpt:
          'Uma tabela de preços com 4,2 milhões de linhas esgotou o integer da sequência em 17 dias, depois que a sincronização passou a fazer upsert do catálogo inteiro a cada hora. O que consome uma sequência além das linhas inseridas, por que migrar a coluna para bigint não destrava um serial, onde mais o limite de 32 bits se esconde (chaves estrangeiras, Java, node-postgres) e como medir o consumo diário e corrigir sem criar um incidente novo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The sequence that skips numbers and the ID that runs out: sequence cache, rollback, integer overflow and the migration to bigint',
        excerpt:
          'A price table with 4.2 million rows exhausted its integer sequence in 17 days, after the sync started upserting the whole catalog every hour. What consumes a sequence besides inserted rows, why migrating the column to bigint does not unblock a serial, where else the 32 bit limit hides (foreign keys, Java, node-postgres) and how to measure daily consumption and fix it without creating a new incident.',
        category: 'Architecture',
      },
      es: {
        title: 'La sequence que salta números y el ID que se acaba: cache de sequence, rollback, integer que se desborda y la migración a bigint',
        excerpt:
          'Una tabla de precios con 4,2 millones de filas agotó el integer de la secuencia en 17 días, después de que la sincronización empezó a hacer upsert del catálogo completo cada hora. Qué consume una secuencia además de las filas insertadas, por qué migrar la columna a bigint no destraba un serial, dónde más se esconde el límite de 32 bits (claves foráneas, Java, node-postgres) y cómo medir el consumo diario y corregirlo sin crear un incidente nuevo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'collation-que-muda-depois-da-atualizacao-do-sistema-operacional-glibc-indice-com-ordem-errada-e-reindex',
    date: '2026-11-19',
    readTime: '13 min',
    keywords: {
      pt: 'collation, glibc, glibc 2.28, atualização do sistema operacional, troca de sistema operacional, centos 7, rocky linux 9, ubuntu, debian, strcoll, locale, pt_BR.UTF-8, en_US.UTF-8, índice b-tree, índice corrompido, ordem do índice, unique, chave duplicada, on conflict, réplica física, streaming replication, pg_basebackup, failover, replicação lógica, pg_dump, pg_restore, datcollversion, collversion, pg_database_collation_actual_version, pg_collation_actual_version, collation version mismatch, amcheck, bt_index_check, heapallindexed, reindex concurrently, _ccnew, refresh collation version, collate c, text_pattern_ops, icu, provedor builtin, c.utf-8, particionamento, node-postgres, node.js, postgres',
      en: 'collation, glibc, glibc 2.28, operating system upgrade, operating system change, centos 7, rocky linux 9, ubuntu, debian, strcoll, locale, pt_BR.UTF-8, en_US.UTF-8, b-tree index, corrupted index, index order, unique, duplicate key, on conflict, physical replica, streaming replication, pg_basebackup, failover, logical replication, pg_dump, pg_restore, datcollversion, collversion, pg_database_collation_actual_version, pg_collation_actual_version, collation version mismatch, amcheck, bt_index_check, heapallindexed, reindex concurrently, _ccnew, refresh collation version, collate c, text_pattern_ops, icu, builtin provider, c.utf-8, partitioning, node-postgres, node.js, postgres',
      es: 'collation, glibc, glibc 2.28, actualización del sistema operativo, cambio de sistema operativo, centos 7, rocky linux 9, ubuntu, debian, strcoll, locale, pt_BR.UTF-8, en_US.UTF-8, índice b-tree, índice corrupto, orden del índice, unique, clave duplicada, on conflict, réplica física, streaming replication, pg_basebackup, failover, replicación lógica, pg_dump, pg_restore, datcollversion, collversion, pg_database_collation_actual_version, pg_collation_actual_version, collation version mismatch, amcheck, bt_index_check, heapallindexed, reindex concurrently, _ccnew, refresh collation version, collate c, text_pattern_ops, icu, proveedor builtin, c.utf-8, particionamiento, node-postgres, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Collation que muda depois da atualização do sistema operacional: glibc, índice com ordem errada e REINDEX',
        excerpt:
          'Depois de trocar o CentOS 7 por Rocky Linux 9 com uma réplica física, produtos com SKU como AB-12 passaram a dar 404 e o índice único deixou entrar 4.137 duplicatas, sem nenhum erro. Por que o índice B-tree de texto guarda a ordem decidida pela glibc, o que é afetado e o que não é, como detectar com datcollversion e amcheck, como corrigir com limpeza de duplicatas, REINDEX CONCURRENTLY e REFRESH COLLATION VERSION e qual estratégia de migração evita o problema.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The collation that changes after an operating system upgrade: glibc, an index in the wrong order and REINDEX',
        excerpt:
          'After moving from CentOS 7 to Rocky Linux 9 through a physical replica, products with SKUs like AB-12 started returning 404 and the unique index let 4,137 duplicates in, with no error at all. Why a B-tree text index stores the order decided by glibc, what is affected and what is not, how to detect it with datcollversion and amcheck, how to fix it with duplicate cleanup, REINDEX CONCURRENTLY and REFRESH COLLATION VERSION and which migration strategy avoids the problem.',
        category: 'Architecture',
      },
      es: {
        title: 'La collation que cambia después de actualizar el sistema operativo: glibc, un índice con el orden equivocado y REINDEX',
        excerpt:
          'Después de cambiar CentOS 7 por Rocky Linux 9 con una réplica física, productos con SKU como AB-12 empezaron a devolver 404 y el índice único dejó entrar 4.137 duplicados, sin ningún error. Por qué el índice B-tree de texto guarda el orden decidido por glibc, qué se ve afectado y qué no, cómo detectarlo con datcollversion y amcheck, cómo corregirlo con limpieza de duplicados, REINDEX CONCURRENTLY y REFRESH COLLATION VERSION y qué estrategia de migración evita el problema.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'indice-parcial-e-indice-de-expressao-que-o-banco-nao-usa-predicado-tipo-do-parametro-e-a-consulta-que-nao-casa',
    date: '2026-11-18',
    readTime: '13 min',
    keywords: {
      pt: 'índice parcial, índice de expressão, índice funcional, predicado do índice, implicação de predicado, where, in, status, fila de tarefas, for update skip locked, plano genérico, explain generic_plan, plan_cache_mode, parâmetro, literal, now(), immutable, at time zone, timestamptz, date, jsonb, cast, tipo do parâmetro, bigint, numeric, char, operator family, b-tree, seq scan, index cond, filter, explain analyze, pg_stat_user_indexes, idx_scan, last_idx_scan, pg_get_indexdef, pg_index, create index concurrently, drop index concurrently, auto_explain, enable_seqscan, teste de plano, node-postgres, jdbc, node.js, postgres',
      en: 'partial index, expression index, functional index, index predicate, predicate implication, where, in, status, task queue, for update skip locked, generic plan, explain generic_plan, plan_cache_mode, parameter, literal, now(), immutable, at time zone, timestamptz, date, jsonb, cast, parameter type, bigint, numeric, char, operator family, b-tree, seq scan, index cond, filter, explain analyze, pg_stat_user_indexes, idx_scan, last_idx_scan, pg_get_indexdef, pg_index, create index concurrently, drop index concurrently, auto_explain, enable_seqscan, plan test, node-postgres, jdbc, node.js, postgres',
      es: 'índice parcial, índice de expresión, índice funcional, predicado del índice, implicación de predicado, where, in, status, cola de tareas, for update skip locked, plan genérico, explain generic_plan, plan_cache_mode, parámetro, literal, now(), immutable, at time zone, timestamptz, date, jsonb, cast, tipo del parámetro, bigint, numeric, char, operator family, b-tree, seq scan, index cond, filter, explain analyze, pg_stat_user_indexes, idx_scan, last_idx_scan, pg_get_indexdef, pg_index, create index concurrently, drop index concurrently, auto_explain, enable_seqscan, test de plan, node-postgres, jdbc, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Índice parcial e índice de expressão que o banco não usa: predicado, tipo do parâmetro e a consulta que não casa',
        excerpt:
          "Um deploy que acrescentou 'reprocessar' ao IN do worker levou a reserva de tarefas de 0,4 ms para 11,2 s numa tabela de 48 milhões de linhas, com o índice parcial intacto. Como o planejador prova que o WHERE implica o predicado do índice, por que parâmetro, now() e lista maior derrubam essa prova, por que a expressão e o tipo precisam ser idênticos aos do índice e como auditar e travar isso com um teste de plano em Node.js.",
        category: 'Arquitetura',
      },
      en: {
        title: 'Partial and expression indexes the database does not use: predicate, parameter type and the query that does not match',
        excerpt:
          "A deploy that added 'reprocessar' to the worker IN list took the task claim from 0.4 ms to 11.2 s on a 48 million row table, with the partial index intact. How the planner proves that the WHERE implies the index predicate, why a parameter, now() and a wider list break that proof, why the expression and the type must be identical to the index and how to audit it and lock it in with a plan test in Node.js.",
        category: 'Architecture',
      },
      es: {
        title: 'Índice parcial e índice de expresión que la base no usa: predicado, tipo del parámetro y la consulta que no coincide',
        excerpt:
          "Un deploy que agregó 'reprocessar' al IN del worker llevó la reserva de tareas de 0,4 ms a 11,2 s en una tabla de 48 millones de filas, con el índice parcial intacto. Cómo el planificador prueba que el WHERE implica el predicado del índice, por qué un parámetro, now() y una lista más amplia rompen esa prueba, por qué la expresión y el tipo tienen que ser idénticos a los del índice y cómo auditarlo y fijarlo con un test de plan en Node.js.",
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'prepared-statement-que-fica-lento-na-sexta-execucao-plano-generico-plan-cache-mode-e-parametros-desiguais',
    date: '2026-11-17',
    readTime: '12 min',
    keywords: {
      pt: 'prepared statement, plano genérico, plano custom, plan_cache_mode, force_custom_plan, force_generic_plan, sexta execução, cinco execuções, plancache, custo estimado, parâmetros desiguais, distribuição desigual, multi-tenant, tenant grande, n_distinct, seletividade, intervalo de datas, nested loop, hash join, explain analyze, explain generic_plan, pg_prepared_statements, generic_plans, custom_plans, auto_explain, pg_stat_statements, track_planning, set local, alter role, pl/pgsql, node-postgres, statement nomeado, postgres.js, prisma, statement_cache_size, pgbouncer, max_prepared_statements, pgjdbc, prepareThreshold, statement_timeout, node.js, postgres',
      en: 'prepared statement, generic plan, custom plan, plan_cache_mode, force_custom_plan, force_generic_plan, sixth execution, five executions, plancache, estimated cost, skewed parameters, skewed distribution, multi-tenant, large tenant, n_distinct, selectivity, date range, nested loop, hash join, explain analyze, explain generic_plan, pg_prepared_statements, generic_plans, custom_plans, auto_explain, pg_stat_statements, track_planning, set local, alter role, pl/pgsql, node-postgres, named statement, postgres.js, prisma, statement_cache_size, pgbouncer, max_prepared_statements, pgjdbc, prepareThreshold, statement_timeout, node.js, postgres',
      es: 'prepared statement, plan genérico, plan custom, plan_cache_mode, force_custom_plan, force_generic_plan, sexta ejecución, cinco ejecuciones, plancache, costo estimado, parámetros desiguales, distribución desigual, multi-tenant, tenant grande, n_distinct, selectividad, intervalo de fechas, nested loop, hash join, explain analyze, explain generic_plan, pg_prepared_statements, generic_plans, custom_plans, auto_explain, pg_stat_statements, track_planning, set local, alter role, pl/pgsql, node-postgres, statement con nombre, postgres.js, prisma, statement_cache_size, pgbouncer, max_prepared_statements, pgjdbc, prepareThreshold, statement_timeout, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Prepared statement que fica lento na sexta execução: plano genérico, plan_cache_mode e parâmetros desiguais',
        excerpt:
          'O relatório do maior cliente de uma plataforma multi-tenant passou de 3,4 s para timeouts de 30 s depois que as consultas ganharam name no node-postgres, e só em algumas conexões do pool. Como o Postgres troca o plano custom pelo genérico depois de cinco execuções, por que a estimativa média erra com tenants de tamanhos desiguais e intervalos de datas, como confirmar com pg_prepared_statements e EXPLAIN e como corrigir com plan_cache_mode na transação certa.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The prepared statement that gets slow on the sixth execution: generic plan, plan_cache_mode and skewed parameters',
        excerpt:
          'The report of the largest customer on a multi-tenant platform went from 3.4 s to 30 s timeouts after the queries got a name in node-postgres, and only on some pool connections. How Postgres swaps the custom plan for the generic one after five executions, why the average estimate fails with tenants of very different sizes and with date ranges, how to confirm it with pg_prepared_statements and EXPLAIN and how to fix it with plan_cache_mode in the right transaction.',
        category: 'Architecture',
      },
      es: {
        title: 'El prepared statement que se vuelve lento en la sexta ejecución: plan genérico, plan_cache_mode y parámetros desiguales',
        excerpt:
          'El reporte del cliente más grande de una plataforma multi-tenant pasó de 3,4 s a timeouts de 30 s después de que las consultas recibieran name en node-postgres, y solo en algunas conexiones del pool. Cómo Postgres cambia el plan custom por el genérico después de cinco ejecuciones, por qué la estimación promedio falla con tenants de tamaños desiguales e intervalos de fechas, cómo confirmarlo con pg_prepared_statements y EXPLAIN y cómo corregirlo con plan_cache_mode en la transacción correcta.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'coluna-grande-que-deixa-o-select-lento-toast-jsonb-e-text-gigantes-lidos-sem-necessidade',
    date: '2026-11-16',
    readTime: '13 min',
    keywords: {
      pt: 'select *, coluna grande, toast, pg_toast, jsonb, text, bytea, detoast, compressão, pglz, lz4, default_toast_compression, set compression, set storage external, toast_tuple_target, pg_column_size, pg_column_compression, octet_length, reltoastrelid, pg_relation_size, explain analyze, explain serialize, postgresql 17, node-postgres, json.parse, event loop, orm, prisma omit, colunas explícitas, coluna derivada, coluna gerada, tabela de mensagens, backfill, wal, bloat, vacuum full, pg_repack, node.js, postgres',
      en: 'select *, large column, toast, pg_toast, jsonb, text, bytea, detoast, compression, pglz, lz4, default_toast_compression, set compression, set storage external, toast_tuple_target, pg_column_size, pg_column_compression, octet_length, reltoastrelid, pg_relation_size, explain analyze, explain serialize, postgresql 17, node-postgres, json.parse, event loop, orm, prisma omit, explicit columns, derived column, generated column, messages table, backfill, wal, bloat, vacuum full, pg_repack, node.js, postgres',
      es: 'select *, columna grande, toast, pg_toast, jsonb, text, bytea, detoast, compresión, pglz, lz4, default_toast_compression, set compression, set storage external, toast_tuple_target, pg_column_size, pg_column_compression, octet_length, reltoastrelid, pg_relation_size, explain analyze, explain serialize, postgresql 17, node-postgres, json.parse, event loop, orm, prisma omit, columnas explícitas, columna derivada, columna generada, tabla de mensajes, backfill, wal, bloat, vacuum full, pg_repack, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Coluna grande que deixa o SELECT * lento: TOAST, jsonb e text gigantes lidos sem necessidade',
        excerpt:
          'A listagem de conversas de uma plataforma de atendimento saiu de 40 ms para 2,8 s de p95 sem mudar a consulta: o SELECT * passou a trazer 380 KB de histórico jsonb por linha, guardados no TOAST e descomprimidos a cada requisição, enquanto o EXPLAIN ANALYZE dizia 3,1 ms. Como o TOAST funciona, por que o detoast só aparece com EXPLAIN SERIALIZE no PostgreSQL 17, como medir o peso de cada coluna e como corrigir leitura e escrita com colunas explícitas, tabela de mensagens e colunas derivadas.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The large column that makes SELECT * slow: TOAST, jsonb and huge text read for no reason',
        excerpt:
          'The conversation listing of a customer service platform went from 40 ms to a 2.8 s p95 without any query change: SELECT * started bringing 380 KB of jsonb history per row, stored in TOAST and decompressed on every request, while EXPLAIN ANALYZE reported 3.1 ms. How TOAST works, why detoasting only shows up with EXPLAIN SERIALIZE on PostgreSQL 17, how to measure the weight of each column and how to fix reads and writes with explicit columns, a messages table and derived columns.',
        category: 'Architecture',
      },
      es: {
        title: 'La columna grande que vuelve lento el SELECT *: TOAST, jsonb y text gigantes leídos sin necesidad',
        excerpt:
          'El listado de conversaciones de una plataforma de atención pasó de 40 ms a 2,8 s de p95 sin cambiar la consulta: el SELECT * empezó a traer 380 KB de historial jsonb por fila, guardados en el TOAST y descomprimidos en cada request, mientras el EXPLAIN ANALYZE decía 3,1 ms. Cómo funciona el TOAST, por qué el detoast solo aparece con EXPLAIN SERIALIZE en PostgreSQL 17, cómo medir el peso de cada columna y cómo corregir lectura y escritura con columnas explícitas, tabla de mensajes y columnas derivadas.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'estatisticas-desatualizadas-depois-da-carga-em-massa-analyze-default-statistics-target-e-a-estimativa-que-erra-por-mil-vezes',
    date: '2026-11-15',
    readTime: '13 min',
    keywords: {
      pt: 'estatísticas desatualizadas, carga em massa, importação, analyze, autoanalyze, autovacuum_analyze_scale_factor, autovacuum_analyze_threshold, n_mod_since_analyze, default_statistics_target, set statistics, create statistics, estatísticas estendidas, pg_stats, most_common_vals, mcv, histograma, n_distinct, reltuples, estimativa de linhas, rows estimado, plano de consulta, nested loop, hash join, explain analyze, tabela temporária, tabela particionada, copy, pg-copy-streams, pg_upgrade, vacuumdb analyze-in-stages, auto_explain, node.js, postgres',
      en: 'stale statistics, bulk load, import, analyze, autoanalyze, autovacuum_analyze_scale_factor, autovacuum_analyze_threshold, n_mod_since_analyze, default_statistics_target, set statistics, create statistics, extended statistics, pg_stats, most_common_vals, mcv, histogram, n_distinct, reltuples, row estimate, estimated rows, query plan, nested loop, hash join, explain analyze, temporary table, partitioned table, copy, pg-copy-streams, pg_upgrade, vacuumdb analyze-in-stages, auto_explain, node.js, postgres',
      es: 'estadísticas desactualizadas, carga masiva, importación, analyze, autoanalyze, autovacuum_analyze_scale_factor, autovacuum_analyze_threshold, n_mod_since_analyze, default_statistics_target, set statistics, create statistics, estadísticas extendidas, pg_stats, most_common_vals, mcv, histograma, n_distinct, reltuples, estimación de filas, filas estimadas, plan de consulta, nested loop, hash join, explain analyze, tabla temporal, tabla particionada, copy, pg-copy-streams, pg_upgrade, vacuumdb analyze-in-stages, auto_explain, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Estatísticas desatualizadas depois da carga em massa: ANALYZE, default_statistics_target e a estimativa que erra por mil vezes',
        excerpt:
          'Uma importação de 3,9 milhões de pedidos numa tabela de 40 milhões terminou sem erro, e o relatório do cliente novo passou a levar 41 minutos: o planejador estimava 2.304 linhas e escolheu um nested loop. Como a estimativa nasce de reltuples, MCV, histograma e n_distinct, por que o autoanalyze não roda abaixo de 10% da tabela, quais tabelas ele nunca analisa, um job Node.js com COPY e ANALYZE na mesma transação e quando ajustar SET STATISTICS e estatísticas estendidas.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Stale statistics after a bulk load: ANALYZE, default_statistics_target and the estimate that is off by a thousand times',
        excerpt:
          'An import of 3.9 million orders into a 40 million row table finished without errors, and the new customer report started taking 41 minutes: the planner estimated 2,304 rows and picked a nested loop. How the estimate comes from reltuples, MCV, histogram and n_distinct, why autoanalyze does not run below 10% of the table, which tables it never analyzes, a Node.js job with COPY and ANALYZE in the same transaction and when to tune SET STATISTICS and extended statistics.',
        category: 'Architecture',
      },
      es: {
        title: 'Estadísticas desactualizadas después de una carga masiva: ANALYZE, default_statistics_target y la estimación que falla por mil veces',
        excerpt:
          'Una importación de 3,9 millones de pedidos en una tabla de 40 millones terminó sin errores, y el reporte del cliente nuevo pasó a tardar 41 minutos: el planificador estimaba 2.304 filas y eligió un nested loop. Cómo nace la estimación de reltuples, MCV, histograma y n_distinct, por qué el autoanalyze no se ejecuta por debajo del 10% de la tabla, qué tablas nunca analiza, un job Node.js con COPY y ANALYZE en la misma transacción y cuándo ajustar SET STATISTICS y estadísticas extendidas.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'dinheiro-em-float-que-nao-fecha-o-caixa-numeric-centavos-inteiros-e-arredondamento-no-lugar-certo',
    date: '2026-11-14',
    readTime: '13 min',
    keywords: {
      pt: 'dinheiro em float, valor monetário, double precision, ponto flutuante, ieee 754, 0.1 + 0.2, numeric, decimal, centavos inteiros, bigint, tipo money, lc_monetary, arredondamento, half-up, half-even, arredondamento bancário, round numeric, toFixed, Math.round, parseFloat, rateio, maior resto, parcelamento, conciliação financeira, fechamento de caixa, gateway de pagamento, nota fiscal, setTypeParser, BigInt, Intl.NumberFormat, node.js, postgres',
      en: 'money in float, monetary value, double precision, floating point, ieee 754, 0.1 + 0.2, numeric, decimal, integer cents, bigint, money type, lc_monetary, rounding, half-up, half-even, bankers rounding, round numeric, toFixed, Math.round, parseFloat, allocation, largest remainder, installments, financial reconciliation, month end close, payment gateway, invoice, setTypeParser, BigInt, Intl.NumberFormat, node.js, postgres',
      es: 'dinero en float, valor monetario, double precision, punto flotante, ieee 754, 0.1 + 0.2, numeric, decimal, centavos enteros, bigint, tipo money, lc_monetary, redondeo, half-up, half-even, redondeo bancario, round numeric, toFixed, Math.round, parseFloat, prorrateo, mayor resto, cuotas, conciliación financiera, cierre de caja, gateway de pago, factura, setTypeParser, BigInt, Intl.NumberFormat, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Dinheiro em float que não fecha o caixa: numeric, centavos inteiros e arredondamento no lugar certo',
        excerpt:
          'O fechamento de outubro de um e-commerce não bateu por R$ 20,69 em 41.380 pedidos: coluna double precision, soma com Number no Node, arredondamento só no total enquanto o gateway arredondava item a item e um parcelamento que cobrava R$ 99,99 de R$ 100,00. Por que float não representa centavo, quando usar numeric ou centavos inteiros, como arredondar uma vez e no lugar certo, um módulo em BigInt com rateio pelo maior resto e como migrar a coluna sem esconder a diferença.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Money in float that does not balance the books: numeric, integer cents and rounding in the right place',
        excerpt:
          'An e-commerce October close was off by R$ 20.69 across 41,380 orders: a double precision column, sums with Number in Node, rounding only on the total while the gateway rounded item by item, and installments that charged 99.99 for 100.00. Why float cannot represent a cent, when to use numeric or integer cents, how to round once and in the right place, a BigInt module with largest remainder allocation and how to migrate the column without hiding the difference.',
        category: 'Architecture',
      },
      es: {
        title: 'Dinero en float que no cuadra la caja: numeric, centavos enteros y redondeo en el lugar correcto',
        excerpt:
          'El cierre de octubre de un e-commerce no cuadró por R$ 20,69 en 41.380 pedidos: columna double precision, sumas con Number en Node, redondeo solo sobre el total mientras el gateway redondeaba ítem por ítem y cuotas que cobraban 99,99 de 100,00. Por qué float no representa un centavo, cuándo usar numeric o centavos enteros, cómo redondear una vez y en el lugar correcto, un módulo en BigInt con prorrateo por mayor resto y cómo migrar la columna sin esconder la diferencia.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'tabela-temporaria-e-consulta-pesada-que-estouram-o-disco-work-mem-spill-e-temp-file-limit',
    date: '2026-11-13',
    readTime: '14 min',
    keywords: {
      pt: 'work_mem, arquivo temporário, temp file, spill, disco cheio, no space left on device, pgsql_tmp, temp_file_limit, log_temp_files, temp_tablespaces, tabela temporária, create temp table, on commit drop, temp_buffers, hash_mem_multiplier, external merge, hash join batches, hashaggregate, explain analyze buffers, pg_ls_tmpdir, pg_stat_database temp_bytes, pg_stat_statements temp_blks_written, pg_cancel_backend, remove_temp_files_after_crash, panic pg_wal, metabase, node.js, postgres',
      en: 'work_mem, temporary file, temp file, spill, full disk, no space left on device, pgsql_tmp, temp_file_limit, log_temp_files, temp_tablespaces, temporary table, create temp table, on commit drop, temp_buffers, hash_mem_multiplier, external merge, hash join batches, hashaggregate, explain analyze buffers, pg_ls_tmpdir, pg_stat_database temp_bytes, pg_stat_statements temp_blks_written, pg_cancel_backend, remove_temp_files_after_crash, panic pg_wal, metabase, node.js, postgres',
      es: 'work_mem, archivo temporal, temp file, spill, disco lleno, no space left on device, pgsql_tmp, temp_file_limit, log_temp_files, temp_tablespaces, tabla temporal, create temp table, on commit drop, temp_buffers, hash_mem_multiplier, external merge, hash join batches, hashaggregate, explain analyze buffers, pg_ls_tmpdir, pg_stat_database temp_bytes, pg_stat_statements temp_blks_written, pg_cancel_backend, remove_temp_files_after_crash, panic pg_wal, metabase, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Tabela temporária e consulta pesada que estouram o disco: work_mem, spill e temp_file_limit',
        excerpt:
          'Uma primária caiu em PANIC com "No space left on device" depois que um relatório do BI com join sem condição de data escreveu 380 GB de arquivos temporários em 29 minutos, e o restart apagou a evidência. Como work_mem vira disco em sort, hash join e hash aggregate, por que tabela temporária não conta para temp_file_limit, como achar em minutos quem enche o pgsql_tmp com pg_ls_tmpdir, os limites por papel e o tablespace separado do pg_wal e um monitor Node.js que alerta e cancela antes de o disco encher.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The heavy query that overflows the disk: work_mem, spill and temp_file_limit',
        excerpt:
          'A primary went down in PANIC with "No space left on device" after a BI report with a join missing its date condition wrote 380 GB of temporary files in 29 minutes, and the restart erased the evidence. How work_mem turns into disk in sort, hash join and hash aggregate, why temporary tables do not count toward temp_file_limit, how to find within minutes who is filling pgsql_tmp with pg_ls_tmpdir, per role limits and a tablespace away from pg_wal, and a Node.js monitor that alerts and cancels before the disk fills.',
        category: 'Architecture',
      },
      es: {
        title: 'La consulta pesada que desborda el disco: work_mem, spill y temp_file_limit',
        excerpt:
          'Una primaria cayó en PANIC con "No space left on device" después de que un reporte de BI con un join sin condición de fecha escribiera 380 GB de archivos temporales en 29 minutos, y el reinicio borró la evidencia. Cómo work_mem se convierte en disco en sort, hash join y hash aggregate, por qué las tablas temporales no cuentan para temp_file_limit, cómo encontrar en minutos quién llena pgsql_tmp con pg_ls_tmpdir, los límites por rol y el tablespace separado de pg_wal, y un monitor Node.js que alerta y cancela antes de que se llene el disco.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'sequencia-que-da-saltos-e-colide-nextval-rollback-e-ids-que-nao-sao-continuos',
    date: '2026-11-12',
    readTime: '13 min',
    keywords: {
      pt: 'sequência postgres, nextval, rollback, buracos na sequência, ids não contínuos, salto de 32, failover, crash, cache de sequência, on conflict consome sequência, duplicate key value violates unique constraint, 23505, setval, identity, generated always, generated by default, overriding system value, serial, pg_depend, pg_sequence, replicação lógica, importação com id explícito, numeração sem buracos, nota fiscal, contador transacional, bigint, node.js, postgres',
      en: 'postgres sequence, nextval, rollback, sequence gaps, non contiguous ids, jump of 32, failover, crash, sequence cache, on conflict consumes sequence, duplicate key value violates unique constraint, 23505, setval, identity, generated always, generated by default, overriding system value, serial, pg_depend, pg_sequence, logical replication, import with explicit id, gapless numbering, invoice number, transactional counter, bigint, node.js, postgres',
      es: 'secuencia postgres, nextval, rollback, huecos en la secuencia, ids no contiguos, salto de 32, failover, crash, cache de secuencia, on conflict consume secuencia, duplicate key value violates unique constraint, 23505, setval, identity, generated always, generated by default, overriding system value, serial, pg_depend, pg_sequence, replicación lógica, importación con id explícito, numeración sin huecos, factura, contador transaccional, bigint, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Sequência que dá saltos e colide: nextval, rollback e IDs que não são contínuos',
        excerpt:
          'Um checkout passou duas horas e meia com "duplicate key value violates unique constraint" e voltou sozinho, e dois dias depois o financeiro achou 33 números de pedido faltando. Por que nextval nunca volta no rollback, de onde vem o salto de até 32 valores depois de crash ou failover, como ON CONFLICT e CACHE queimam a sequência, por que uma importação com IDs explícitos faz a sequência colidir, uma função que diagnostica e corrige todas as sequências do banco e como emitir numeração sem buracos com um contador transacional em Node.js.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The sequence that jumps and collides: nextval, rollback and IDs that are not contiguous',
        excerpt:
          'A checkout spent two and a half hours failing with "duplicate key value violates unique constraint" and recovered on its own, and two days later finance found 33 order numbers missing. Why nextval never goes back on rollback, where the jump of up to 32 values after a crash or failover comes from, how ON CONFLICT and CACHE burn the sequence, why an import with explicit IDs makes the sequence collide, a function that diagnoses and fixes every sequence in the database and how to issue gapless numbers with a transactional counter in Node.js.',
        category: 'Architecture',
      },
      es: {
        title: 'La secuencia que da saltos y colisiona: nextval, rollback e IDs que no son contiguos',
        excerpt:
          'Un checkout pasó dos horas y media fallando con "duplicate key value violates unique constraint" y se recuperó solo, y dos días después finanzas encontró 33 números de pedido faltantes. Por qué nextval nunca vuelve atrás en el rollback, de dónde viene el salto de hasta 32 valores después de un crash o failover, cómo ON CONFLICT y CACHE queman la secuencia, por qué una importación con IDs explícitos hace colisionar la secuencia, una función que diagnostica y corrige todas las secuencias de la base y cómo emitir una numeración sin huecos con un contador transaccional en Node.js.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu',
    date: '2026-11-11',
    readTime: '14 min',
    keywords: {
      pt: 'slot de replicação, replication slot, wal retido, pg_wal cheio, disco cheio, no space left on device, pg_replication_slots, restart_lsn, confirmed_flush_lsn, catalog_xmin, wal_status, safe_wal_size, max_slot_wal_keep_size, idle_replication_slot_timeout, pg_drop_replication_slot, pg_ls_waldir, pg_stat_archiver, wal_keep_size, replicação lógica, debezium, heartbeat, cdc, réplica física, monitoramento, node.js, postgres',
      en: 'replication slot, retained wal, full pg_wal, full disk, no space left on device, pg_replication_slots, restart_lsn, confirmed_flush_lsn, catalog_xmin, wal_status, safe_wal_size, max_slot_wal_keep_size, idle_replication_slot_timeout, pg_drop_replication_slot, pg_ls_waldir, pg_stat_archiver, wal_keep_size, logical replication, debezium, heartbeat, cdc, physical replica, monitoring, node.js, postgres',
      es: 'slot de replicación, replication slot, wal retenido, pg_wal lleno, disco lleno, no space left on device, pg_replication_slots, restart_lsn, confirmed_flush_lsn, catalog_xmin, wal_status, safe_wal_size, max_slot_wal_keep_size, idle_replication_slot_timeout, pg_drop_replication_slot, pg_ls_waldir, pg_stat_archiver, wal_keep_size, replicación lógica, debezium, heartbeat, cdc, réplica física, monitoreo, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Slot de replicação esquecido que enche o disco: WAL retido por um consumidor que morreu',
        excerpt:
          'Uma primária com 150 GB de dados parou às 3h42 com "No space left on device" porque o pg_wal tinha 320 GB, retidos por um slot lógico de um conector Debezium desligado nove dias antes. Como o slot segura WAL, xmin e catalog_xmin, como descobrir em minutos quem enche o pg_wal com pg_replication_slots e pg_stat_archiver, como remover o slot sem piorar o incidente, os tetos max_slot_wal_keep_size e idle_replication_slot_timeout e um monitor Node.js que alerta pelo nome do slot.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The forgotten replication slot that fills the disk: WAL retained by a consumer that died',
        excerpt:
          'A primary with 150 GB of data went down at 3:42 with "No space left on device" because pg_wal held 320 GB, retained by the logical slot of a Debezium connector turned off nine days earlier. How a slot holds WAL, xmin and catalog_xmin, how to find within minutes who is filling pg_wal with pg_replication_slots and pg_stat_archiver, how to drop the slot without making the incident worse, the max_slot_wal_keep_size and idle_replication_slot_timeout ceilings and a Node.js monitor that alerts by slot name.',
        category: 'Architecture',
      },
      es: {
        title: 'El slot de replicación olvidado que llena el disco: WAL retenido por un consumidor que murió',
        excerpt:
          'Una primaria con 150 GB de datos cayó a las 3:42 con "No space left on device" porque pg_wal tenía 320 GB, retenidos por el slot lógico de un conector Debezium apagado nueve días antes. Cómo el slot retiene WAL, xmin y catalog_xmin, cómo descubrir en minutos quién llena pg_wal con pg_replication_slots y pg_stat_archiver, cómo eliminar el slot sin empeorar el incidente, los techos max_slot_wal_keep_size e idle_replication_slot_timeout y un monitor Node.js que alerta por el nombre del slot.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'consulta-de-relatorio-na-replica-que-cancela-sozinha-conflito-de-recuperacao-e-hot-standby-feedback',
    date: '2026-11-10',
    readTime: '14 min',
    keywords: {
      pt: 'conflito de recuperação, canceling statement due to conflict with recovery, hot standby, hot_standby_feedback, max_standby_streaming_delay, max_standby_archive_delay, réplica de leitura, réplica de relatório, replay do wal, pg_stat_database_conflicts, confl_snapshot, confl_lock, vacuum_truncate, log_recovery_conflict_waits, pg_stat_replication, backend_xmin, slot de replicação, bloat, 40001, repeatable read, statement_timeout, node.js, postgres',
      en: 'recovery conflict, canceling statement due to conflict with recovery, hot standby, hot_standby_feedback, max_standby_streaming_delay, max_standby_archive_delay, read replica, reporting replica, wal replay, pg_stat_database_conflicts, confl_snapshot, confl_lock, vacuum_truncate, log_recovery_conflict_waits, pg_stat_replication, backend_xmin, replication slot, bloat, 40001, repeatable read, statement_timeout, node.js, postgres',
      es: 'conflicto de recuperación, canceling statement due to conflict with recovery, hot standby, hot_standby_feedback, max_standby_streaming_delay, max_standby_archive_delay, réplica de lectura, réplica de reportes, replay del wal, pg_stat_database_conflicts, confl_snapshot, confl_lock, vacuum_truncate, log_recovery_conflict_waits, pg_stat_replication, backend_xmin, slot de replicación, bloat, 40001, repeatable read, statement_timeout, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Consulta de relatório na réplica que cancela sozinha: conflito de recuperação e hot_standby_feedback',
        excerpt:
          'Um relatório de fechamento de 11 minutos, movido para a réplica de leitura, passou a falhar em 7 de cada 10 execuções com "canceling statement due to conflict with recovery". Por que o replay do WAL cancela consultas longas no hot standby, como medir o tipo de conflito com pg_stat_database_conflicts, o que hot_standby_feedback e max_standby_streaming_delay trocam de lugar (bloat na primária ou atraso na réplica), como separar a réplica de relatório da réplica da aplicação e como o código Node.js trata o 40001 com snapshot único e retentativa.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The report query on the replica that cancels itself: recovery conflicts and hot_standby_feedback',
        excerpt:
          'An 11 minute closing report, moved to the read replica, started failing in 7 out of 10 runs with "canceling statement due to conflict with recovery". Why WAL replay cancels long queries on a hot standby, how to measure the conflict type with pg_stat_database_conflicts, what hot_standby_feedback and max_standby_streaming_delay trade (bloat on the primary or lag on the replica), how to separate the reporting replica from the application replica and how Node.js code handles 40001 with a single snapshot and retry.',
        category: 'Architecture',
      },
      es: {
        title: 'La consulta de reporte en la réplica que se cancela sola: conflictos de recuperación y hot_standby_feedback',
        excerpt:
          'Un reporte de cierre de 11 minutos, movido a la réplica de lectura, empezó a fallar en 7 de cada 10 ejecuciones con "canceling statement due to conflict with recovery". Por qué el replay del WAL cancela consultas largas en el hot standby, cómo medir el tipo de conflicto con pg_stat_database_conflicts, qué intercambian hot_standby_feedback y max_standby_streaming_delay (bloat en la primaria o atraso en la réplica), cómo separar la réplica de reportes de la réplica de la aplicación y cómo el código Node.js trata el 40001 con snapshot único y reintento.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'alter-table-que-para-a-producao-a-fila-de-locks-atras-de-uma-migracao-inocente',
    date: '2026-11-09',
    readTime: '13 min',
    keywords: {
      pt: 'alter table, migração sem downtime, fila de locks, access exclusive, access share, lock_timeout, statement_timeout, 55P03, pg_blocking_pids, pg_locks, pg_stat_activity, not valid, validate constraint, create index concurrently, set not null, backfill em lotes, migração segura, deploy, node.js, postgres',
      en: 'alter table, zero downtime migration, lock queue, access exclusive, access share, lock_timeout, statement_timeout, 55P03, pg_blocking_pids, pg_locks, pg_stat_activity, not valid, validate constraint, create index concurrently, set not null, batch backfill, safe migration, deploy, node.js, postgres',
      es: 'alter table, migración sin downtime, cola de locks, access exclusive, access share, lock_timeout, statement_timeout, 55P03, pg_blocking_pids, pg_locks, pg_stat_activity, not valid, validate constraint, create index concurrently, set not null, relleno en lotes, migración segura, deploy, node.js, postgres',
    },
    content: {
      pt: {
        title: 'ALTER TABLE que para a produção: a fila de locks atrás de uma migração inocente',
        excerpt:
          'Uma migração de 40 ms em testes deixou a API 5 minutos e 40 segundos sem responder, com o health check em 200. Como a fila de locks do Postgres transforma um ACCESS EXCLUSIVE em espera para todo mundo, como enxergar a fila com pg_stat_activity e pg_locks, como fazer a migração desistir rápido e tentar de novo com lock_timeout e backoff, e os padrões de DDL (NOT VALID, CONCURRENTLY, backfill em lotes) que evitam o lock longo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The ALTER TABLE that halts production: the lock queue behind an innocent migration',
        excerpt:
          'A migration that took 40 ms in testing left the API unresponsive for 5 minutes and 40 seconds, with the health check answering 200. How the Postgres lock queue turns one ACCESS EXCLUSIVE into a wait for everyone, how to see the queue with pg_stat_activity and pg_locks, how to make the migration give up fast and retry with lock_timeout and backoff, and the DDL patterns (NOT VALID, CONCURRENTLY, batch backfill) that avoid the long lock.',
        category: 'Architecture',
      },
      es: {
        title: 'El ALTER TABLE que detiene producción: la cola de locks detrás de una migración inocente',
        excerpt:
          'Una migración que tardó 40 ms en pruebas dejó la API 5 minutos y 40 segundos sin responder, con el health check en 200. Cómo la cola de locks de Postgres convierte un ACCESS EXCLUSIVE en espera para todos, cómo ver la cola con pg_stat_activity y pg_locks, cómo hacer que la migración desista rápido y reintente con lock_timeout y backoff, y los patrones de DDL (NOT VALID, CONCURRENTLY, relleno en lotes) que evitan el lock largo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao',
    date: '2026-11-08',
    readTime: '15 min',
    keywords: {
      pt: 'transação longa, idle in transaction, transação aberta, pg_stat_activity, xact_start, backend_xmin, horizonte de xmin, vacuum impedido, tuplas mortas, bloat, fila de locks, access share, access exclusive, pg_locks, pg_blocking_pids, pg_terminate_backend, idle_in_transaction_session_timeout, statement_timeout, lock_timeout, transaction_timeout, application_name, pool de conexões, node-postgres, outbox, node.js, postgres',
      en: 'long transaction, idle in transaction, open transaction, pg_stat_activity, xact_start, backend_xmin, xmin horizon, blocked vacuum, dead tuples, bloat, lock queue, access share, access exclusive, pg_locks, pg_blocking_pids, pg_terminate_backend, idle_in_transaction_session_timeout, statement_timeout, lock_timeout, transaction_timeout, application_name, connection pool, node-postgres, outbox, node.js, postgres',
      es: 'transacción larga, idle in transaction, transacción abierta, pg_stat_activity, xact_start, backend_xmin, horizonte de xmin, vacuum impedido, tuplas muertas, bloat, cola de locks, access share, access exclusive, pg_locks, pg_blocking_pids, pg_terminate_backend, idle_in_transaction_session_timeout, statement_timeout, lock_timeout, transaction_timeout, application_name, pool de conexiones, node-postgres, outbox, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Transação longa que ninguém fecha: idle in transaction que segura vacuum, lock e conexão',
        excerpt:
          'Um SaaS de logística teve três incidentes no mesmo mês que pareciam sem relação: API travando por minutos, migração de 2 segundos presa por 35 minutos e tabela de pedidos crescendo 3 GB por semana sem ganhar linhas. A causa era uma transação aberta por um worker que chamava o ERP com um lock na mão. O que uma transação parada segura mesmo sem executar nada, como encontrar a sessão e o que ela trava com pg_stat_activity e pg_locks, de onde essas transações nascem no código Node.js, como garantir o fim pelo código com helper e efeito pendente e pelo servidor com limites por papel, e qual alerta chega antes de a API travar.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The long transaction nobody closes: idle in transaction holding back vacuum, locks and connections',
        excerpt:
          'A logistics SaaS had three incidents in the same month that looked unrelated: the API freezing for minutes, a 2 second migration stuck for 35 minutes and the orders table growing 3 GB a week without gaining rows. The cause was a transaction left open by a worker that called the ERP while holding a lock. What an idle transaction holds even while doing nothing, how to find the session and what it blocks with pg_stat_activity and pg_locks, where these transactions are born in Node.js code, how to guarantee the end from the code with a helper and pending effects and from the server with per role limits, and which alert arrives before the API freezes.',
        category: 'Architecture',
      },
      es: {
        title: 'La transacción larga que nadie cierra: idle in transaction que retiene vacuum, locks y conexiones',
        excerpt:
          'Un SaaS de logística tuvo tres incidentes en el mismo mes que parecían sin relación: la API congelada por minutos, una migración de 2 segundos atascada 35 minutos y la tabla de pedidos creciendo 3 GB por semana sin ganar filas. La causa era una transacción abierta por un worker que llamaba al ERP con un lock en la mano. Qué retiene una transacción detenida aunque no ejecute nada, cómo encontrar la sesión y qué bloquea con pg_stat_activity y pg_locks, de dónde nacen esas transacciones en el código Node.js, cómo garantizar el final desde el código con un helper y efectos pendientes y desde el servidor con límites por rol, y qué alerta llega antes de que la API se congele.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara',
    date: '2026-11-08',
    readTime: '14 min',
    keywords: {
      pt: 'índice sem uso, remover índice, índice não utilizado, custo de escrita, pg_stat_user_indexes, idx_scan, last_idx_scan, stats_reset, índice redundante, índice duplicado, update hot, wal, autovacuum, réplica de leitura, hypopg, hypopg_hide_index, drop index concurrently, create index concurrently, pg_get_indexdef, lock_timeout, consulta rara, node.js, postgres',
      en: 'unused index, drop index, unused postgres index, write cost, pg_stat_user_indexes, idx_scan, last_idx_scan, stats_reset, redundant index, duplicate index, hot update, wal, autovacuum, read replica, hypopg, hypopg_hide_index, drop index concurrently, create index concurrently, pg_get_indexdef, lock_timeout, rare query, node.js, postgres',
      es: 'índice sin uso, eliminar índice, índice no utilizado, costo de escritura, pg_stat_user_indexes, idx_scan, last_idx_scan, stats_reset, índice redundante, índice duplicado, update hot, wal, autovacuum, réplica de lectura, hypopg, hypopg_hide_index, drop index concurrently, create index concurrently, pg_get_indexdef, lock_timeout, consulta poco frecuente, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Índice que ninguém usa e toda escrita paga: encontrar e remover índices sem arriscar a consulta rara',
        excerpt:
          'A tabela de pedidos de um ERP tinha 22 índices somando 91 GB, p99 do INSERT em 19 ms e 2,3 TB de WAL por dia, e ninguém mexia nos índices desde que uma remoção baseada em idx_scan = 0 quebrou o fechamento fiscal na réplica. Quanto cada índice custa em toda escrita e no HOT, por que o contador do primário engana, como medir o uso em todos os nós durante um ciclo inteiro, achar redundantes por prefixo e remover com hypopg, DROP INDEX CONCURRENTLY e volta ensaiada.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The index nobody uses and every write pays for: finding and dropping indexes without risking the rare query',
        excerpt:
          'The orders table of an ERP had 22 indexes adding up to 91 GB, an INSERT p99 of 19 ms and 2.3 TB of WAL per day, and nobody had touched the indexes since a removal based on idx_scan = 0 broke the tax closing on the replica. How much each index costs every write and HOT, why the primary counter is misleading, how to measure usage on every node over a full cycle, find redundant indexes by prefix and drop them with hypopg, DROP INDEX CONCURRENTLY and a rehearsed way back.',
        category: 'Architecture',
      },
      es: {
        title: 'El índice que nadie usa y toda escritura paga: encontrar y eliminar índices sin arriesgar la consulta poco frecuente',
        excerpt:
          'La tabla de pedidos de un ERP tenía 22 índices que sumaban 91 GB, un p99 del INSERT de 19 ms y 2,3 TB de WAL por día, y nadie tocaba los índices desde que una eliminación basada en idx_scan = 0 rompió el cierre fiscal en la réplica. Cuánto cuesta cada índice en cada escritura y en el HOT, por qué el contador del primario engaña, cómo medir el uso en todos los nodos durante un ciclo completo, encontrar redundantes por prefijo y eliminarlos con hypopg, DROP INDEX CONCURRENTLY y una vuelta ensayada.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'linha-quente-que-serializa-a-aplicacao-contador-e-saldo-disputados-por-todas-as-transacoes',
    date: '2026-11-06',
    readTime: '15 min',
    keywords: {
      pt: 'linha quente, hot row, contenção de lock, disputa de lock, update concorrente, saldo disputado, contador concorrente, fila de lock, pg_stat_activity, pg_blocking_pids, log_lock_waits, pg_stat_statements, contador fatiado, livro-razão, ledger, consolidação de saldo, skip locked, read committed, vazão do checkout, node.js, postgres',
      en: 'hot row, lock contention, row lock, concurrent update, contended balance, concurrent counter, lock queue, pg_stat_activity, pg_blocking_pids, log_lock_waits, pg_stat_statements, sliced counter, ledger, balance consolidation, skip locked, read committed, checkout throughput, node.js, postgres',
      es: 'fila caliente, hot row, contención de locks, disputa de locks, update concurrente, saldo disputado, contador concurrente, cola de locks, pg_stat_activity, pg_blocking_pids, log_lock_waits, pg_stat_statements, contador por porciones, libro mayor, ledger, consolidación de saldo, skip locked, read committed, rendimiento del checkout, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Linha quente que serializa a aplicação: contador e saldo disputados por todas as transações',
        excerpt:
          'O checkout de um marketplace travou em 380 pedidos por segundo na Black Friday com a CPU do banco em 34%: toda venda atualizava a mesma conta da plataforma e o mesmo contador do dia. Por que uma linha quente limita a vazão ao inverso do tempo de lock, como provar a disputa com pg_stat_activity, pg_stat_statements e log_lock_waits, encurtar a posse do lock, dividir contadores em fatias e trocar o saldo disputado por livro-razão com consolidação.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The hot row that serializes the application: counters and balances contended by every transaction',
        excerpt:
          'A marketplace checkout stalled at 380 orders per second on Black Friday with database CPU at 34%: every sale updated the same platform account and the same daily counter. Why a hot row caps throughput at the inverse of lock time, how to prove the contention with pg_stat_activity, pg_stat_statements and log_lock_waits, shorten how long the lock is held, split counters into slices and replace the contended balance with a ledger and consolidation.',
        category: 'Architecture',
      },
      es: {
        title: 'La fila caliente que serializa la aplicación: contadores y saldos disputados por todas las transacciones',
        excerpt:
          'El checkout de un marketplace se estancó en 380 pedidos por segundo en Black Friday con la CPU de la base en 34%: cada venta actualizaba la misma cuenta de la plataforma y el mismo contador del día. Por qué una fila caliente limita el rendimiento al inverso del tiempo de lock, cómo probar la disputa con pg_stat_activity, pg_stat_statements y log_lock_waits, acortar la tenencia del lock, dividir contadores en porciones y reemplazar el saldo disputado por un libro mayor con consolidación.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'count-que-trava-a-listagem-mostrar-o-total-de-registros-sem-varrer-a-tabela-inteira',
    date: '2026-11-05',
    readTime: '14 min',
    keywords: {
      pt: 'count lento, count(*) postgres, total de registros, contagem de linhas, listagem lenta, paginação, contagem com teto, contagem estimada, reltuples, explain, plan rows, estatísticas estendidas, create statistics, index-only scan, visibility map, mvcc, contador por delta, trigger, skip locked, linha quente, node.js, postgres',
      en: 'slow count, postgres count(*), total records, row count, slow listing, pagination, capped count, estimated count, reltuples, explain, plan rows, extended statistics, create statistics, index-only scan, visibility map, mvcc, delta counter, trigger, skip locked, hot row, node.js, postgres',
      es: 'count lento, count(*) postgres, total de registros, conteo de filas, listado lento, paginación, conteo con tope, conteo estimado, reltuples, explain, plan rows, estadísticas extendidas, create statistics, index-only scan, visibility map, mvcc, contador por delta, trigger, skip locked, fila caliente, node.js, postgres',
    },
    content: {
      pt: {
        title: 'COUNT(*) que trava a listagem: mostrar o total de registros sem varrer a tabela inteira',
        excerpt:
          'A tela de pedidos de um marketplace traz 50 linhas em 9 ms e leva 4,2 segundos para dizer que são 12.384.917, recalculando o total a cada filtro e consumindo 41% do tempo do banco. Por que o COUNT(*) do Postgres precisa visitar cada linha visível, como medir o peso das contagens, decidir com o produto qual total a tela precisa e trocar a varredura por contagem com teto, navegação sem total, estimativa do planejador e contador mantido por deltas.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The COUNT(*) that stalls the listing: showing the total number of records without scanning the whole table',
        excerpt:
          'A marketplace orders screen fetches 50 rows in 9 ms and takes 4.2 seconds to say there are 12,384,917, recomputing the total on every filter and eating 41% of the database time. Why Postgres COUNT(*) has to visit every visible row, how to measure the weight of counts, decide with the product team which total the screen needs and replace the scan with capped counts, navigation without a total, planner estimates and a counter maintained through deltas.',
        category: 'Architecture',
      },
      es: {
        title: 'El COUNT(*) que traba el listado: mostrar el total de registros sin recorrer toda la tabla',
        excerpt:
          'La pantalla de pedidos de un marketplace trae 50 filas en 9 ms y tarda 4,2 segundos en decir que son 12.384.917, recalculando el total en cada filtro y consumiendo el 41% del tiempo de la base. Por qué el COUNT(*) de Postgres tiene que visitar cada fila visible, cómo medir el peso de los conteos, decidir con producto qué total necesita la pantalla y reemplazar el recorrido por conteo con tope, navegación sin total, estimación del planificador y contador mantenido por deltas.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'webhook-recebido-fora-de-ordem-reconciliar-o-estado-quando-o-evento-de-cancelamento-chega-antes-do-de-criacao',
    date: '2026-11-04',
    readTime: '15 min',
    keywords: {
      pt: 'webhook fora de ordem, ordem de entrega de webhook, evento fora de ordem, cancelamento antes da criação, reconciliação de estado, reentrega de webhook, backoff, idempotência, caixa de entrada, inbox pattern, outbox transacional, versão do evento, máquina de estados, estado terminal, advisory lock, pg_advisory_xact_lock, reconciliação periódica, integração e-commerce, node.js, postgres',
      en: 'out of order webhook, webhook delivery order, out of order events, cancellation before creation, state reconciliation, webhook redelivery, backoff, idempotency, inbox pattern, transactional outbox, event version, state machine, terminal state, advisory lock, pg_advisory_xact_lock, periodic reconciliation, e-commerce integration, node.js, postgres',
      es: 'webhook fuera de orden, orden de entrega de webhooks, eventos fuera de orden, cancelación antes de la creación, reconciliación de estado, reentrega de webhook, backoff, idempotencia, bandeja de entrada, inbox pattern, outbox transaccional, versión del evento, máquina de estados, estado terminal, advisory lock, pg_advisory_xact_lock, reconciliación periódica, integración e-commerce, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Webhook recebido fora de ordem: reconciliar o estado quando o evento de cancelamento chega antes do de criação',
        excerpt:
          'Uma integração de e-commerce com 1,4 milhão de webhooks por mês despachou 37 pedidos cancelados em outubro sem nenhum erro no log: o cancelamento chegou antes da criação e do pagamento. Por que a ordem de entrega não é garantida e como medir isso, por que tratar evento como comando perde o cancelamento, como trocar por fatos versionados, gravar antes de aplicar com advisory lock por pedido, disparar efeitos pela transição de estado via outbox e fechar as lacunas com reconciliação periódica na fonte.',
        category: 'Integrações',
      },
      en: {
        title: 'Webhooks received out of order: reconciling state when the cancellation event arrives before the creation one',
        excerpt:
          'An e-commerce integration handling 1.4 million webhooks a month shipped 37 canceled orders in October without a single error in the log: the cancellation arrived before the creation and the payment. Why delivery order is not guaranteed and how to measure it, why treating events as commands loses the cancellation, how to switch to versioned facts, store before applying with a per order advisory lock, trigger side effects from state transitions through an outbox and close the gaps with periodic reconciliation against the source.',
        category: 'Integrations',
      },
      es: {
        title: 'Webhooks recibidos fuera de orden: reconciliar el estado cuando el evento de cancelación llega antes que el de creación',
        excerpt:
          'Una integración de e-commerce con 1,4 millones de webhooks al mes despachó 37 pedidos cancelados en octubre sin ningún error en el log: la cancelación llegó antes que la creación y el pago. Por qué el orden de entrega no está garantizado y cómo medirlo, por qué tratar eventos como comandos pierde la cancelación, cómo pasar a hechos versionados, guardar antes de aplicar con advisory lock por pedido, disparar efectos desde la transición de estado mediante outbox y cerrar las brechas con reconciliación periódica contra la fuente.',
        category: 'Integraciones',
      },
    },
  },
  {
    slug: 'relatorio-pesado-que-derruba-a-api-mover-a-consulta-para-execucao-assincrona-com-resultado-em-cache',
    date: '2026-11-03',
    readTime: '15 min',
    keywords: {
      pt: 'relatório pesado, relatório assíncrono, api lenta, 202 accepted, job assíncrono, fila no postgres, skip locked, deduplicação de pedidos, chave de idempotência, pool de conexões, statement_timeout, réplica de leitura, cache de resultado, expiração de cache, polling, retry-after, node.js, postgres',
      en: 'heavy report, asynchronous report, slow api, 202 accepted, async job, postgres queue, skip locked, request deduplication, idempotency key, connection pool, statement_timeout, read replica, result cache, cache expiration, polling, retry-after, node.js, postgres',
      es: 'reporte pesado, reporte asíncrono, api lenta, 202 accepted, job asíncrono, cola en postgres, skip locked, deduplicación de pedidos, clave de idempotencia, pool de conexiones, statement_timeout, réplica de lectura, caché de resultado, expiración de caché, polling, retry-after, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Relatório pesado que derruba a API: mover a consulta para execução assíncrona com resultado em cache',
        excerpt:
          'Um relatório de vendas de 38 segundos ocupa 14 das 20 conexões do pool toda segunda-feira e faz login e emissão de pedido responderem 504. Por que a consulta síncrona sobrevive ao timeout do cliente e se multiplica a cada clique, como trocar o endpoint por um contrato 202 com id de job, deduplicar pedidos iguais pela chave dos parâmetros e do tenant, executar em um worker com fila no Postgres, SKIP LOCKED, réplica e limite por tenant, guardar o resultado com validade pelo período consultado e migrar quem consome o endpoint antigo sem quebrar ninguém.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The heavy report that takes down the API: moving the query to asynchronous execution with a cached result',
        excerpt:
          'A 38 second sales report holds 14 of the 20 pool connections every Monday and makes login and order creation return 504. Why the synchronous query outlives the client timeout and multiplies with every click, how to replace the endpoint with a 202 contract and a job id, deduplicate identical requests by a key built from parameters and tenant, run it in a worker with a Postgres queue, SKIP LOCKED, a replica and a per tenant limit, store the result with a validity based on the queried period and migrate consumers of the old endpoint without breaking anyone.',
        category: 'Architecture',
      },
      es: {
        title: 'El reporte pesado que tumba la API: mover la consulta a ejecución asíncrona con resultado en caché',
        excerpt:
          'Un reporte de ventas de 38 segundos ocupa 14 de las 20 conexiones del pool todos los lunes y hace que el login y la emisión de pedidos respondan 504. Por qué la consulta síncrona sobrevive al timeout del cliente y se multiplica con cada clic, cómo reemplazar el endpoint por un contrato 202 con id de job, deduplicar pedidos iguales por una clave de parámetros y tenant, ejecutarlo en un worker con cola en Postgres, SKIP LOCKED, réplica y límite por tenant, guardar el resultado con una validez según el período consultado y migrar a quienes consumen el endpoint antiguo sin romper a nadie.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'migracao-de-monolito-em-partes-extrair-um-modulo-para-servico-com-strangler-fig-sem-reescrever-tudo',
    date: '2026-11-02',
    readTime: '15 min',
    keywords: {
      pt: 'strangler fig, migração de monólito, extrair microsserviço, monólito para serviços, branch by abstraction, costura, leitura em sombra, shadow traffic, feature flag por tenant, posse de dados, schema por serviço, alter table set schema, view somente leitura, outbox transacional, monólito distribuído, modernização backend, node.js, postgres',
      en: 'strangler fig, monolith migration, extract microservice, monolith to services, branch by abstraction, seam, shadow reads, shadow traffic, per tenant feature flag, data ownership, schema per service, alter table set schema, read-only view, transactional outbox, distributed monolith, backend modernization, node.js, postgres',
      es: 'strangler fig, migración de monolito, extraer microservicio, monolito a servicios, branch by abstraction, costura, lectura en sombra, shadow traffic, feature flag por tenant, propiedad de los datos, schema por servicio, alter table set schema, vista de solo lectura, outbox transaccional, monolito distribuido, modernización backend, node.js, postgres',
    },
    content: {
      pt: {
        title: 'Migração de monólito em partes: extrair um módulo para serviço com strangler fig sem reescrever tudo',
        excerpt:
          'Um monólito Node.js de 410 mil linhas com deploy de 45 minutos e uma reescrita do faturamento abandonada depois de nove meses. Como escolher o primeiro módulo pelos dados, criar uma costura única dentro do monólito, comparar o serviço novo em sombra até a divergência zerar, cortar o tráfego por tenant com recuo de uma flag, transferir a posse das tabelas para um schema próprio sem copiar nada e apagar o código antigo sem criar um monólito distribuído.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Breaking up a monolith in pieces: extracting a module into a service with the strangler fig pattern without rewriting everything',
        excerpt:
          'A 410 thousand line Node.js monolith with a 45 minute deploy and a billing rewrite abandoned after nine months. How to choose the first module by its data, create a single seam inside the monolith, compare the new service in shadow mode until divergence reaches zero, cut traffic over per tenant with a one-flag rollback, transfer table ownership to a dedicated schema without copying anything and delete the old code without creating a distributed monolith.',
        category: 'Architecture',
      },
      es: {
        title: 'Romper un monolito por partes: extraer un módulo a un servicio con strangler fig sin reescribirlo todo',
        excerpt:
          'Un monolito Node.js de 410 mil líneas con un deploy de 45 minutos y una reescritura de facturación abandonada después de nueve meses. Cómo elegir el primer módulo por sus datos, crear una costura única dentro del monolito, comparar el servicio nuevo en sombra hasta que la divergencia llegue a cero, migrar el tráfico por tenant con retroceso de una flag, transferir la propiedad de las tablas a un schema propio sin copiar nada y eliminar el código antiguo sin crear un monolito distribuido.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'tabela-de-auditoria-que-virou-a-maior-do-banco-guardar-historico-de-alteracoes-sem-pesar-na-escrita',
    date: '2026-11-01',
    readTime: '16 min',
    keywords: {
      pt: 'tabela de auditoria, trilha de auditoria, gatilho de auditoria, postgres, trigger, jsonb diff, histórico de alterações, particionamento por mês, índice brin, retenção de dados, decodificação lógica, replica identity full, pg_logical_emit_message, security definer, set_config, pgbouncer, pgaudit, zstd',
      en: 'audit table, audit trail, audit trigger, postgres, trigger, jsonb diff, change history, monthly partitioning, brin index, data retention, logical decoding, replica identity full, pg_logical_emit_message, security definer, set_config, pgbouncer, pgaudit, zstd',
      es: 'tabla de auditoría, trazabilidad de auditoría, trigger de auditoría, postgres, trigger, jsonb diff, historial de cambios, particionamiento por mes, índice brin, retención de datos, decodificación lógica, replica identity full, pg_logical_emit_message, security definer, set_config, pgbouncer, pgaudit, zstd',
    },
    content: {
      pt: {
        title: 'Tabela de auditoria que virou a maior do banco: guardar histórico de alterações sem pesar na escrita',
        excerpt:
          'Uma tabela de auditoria de 2,1 TB e 6,4 bilhões de linhas, 58% do banco, grava a linha inteira antes e depois de cada alteração e acrescenta 5 ms a cada UPDATE. Onde está o custo e como medir, gravar só o que mudou e ignorar colunas ruidosas, informar o ator pela transação, partição mensal com índice BRIN, retenção em camadas com arquivo frio, decodificação lógica para tirar a gravação do caminho crítico e a migração sem janela.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The audit table that became the largest in the database: keeping change history without slowing down writes',
        excerpt:
          'A 2.1 TB audit table with 6.4 billion rows, 58% of the database, stores the whole row before and after every change and adds 5 ms to every UPDATE. Where the cost is and how to measure it, storing only what changed and ignoring noisy columns, passing the actor through the transaction, monthly partitions with a BRIN index, tiered retention with cold archive, logical decoding to take the write off the critical path and the migration with no window.',
        category: 'Architecture',
      },
      es: {
        title: 'La tabla de auditoría que se volvió la más grande de la base: guardar el historial de cambios sin penalizar la escritura',
        excerpt:
          'Una tabla de auditoría de 2,1 TB y 6,4 mil millones de filas, el 58% de la base, guarda la fila completa antes y después de cada cambio y agrega 5 ms a cada UPDATE. Dónde está el costo y cómo medirlo, guardar solo lo que cambió e ignorar columnas ruidosas, informar el actor por la transacción, partición mensual con índice BRIN, retención en capas con archivo frío, decodificación lógica para sacar la grabación del camino crítico y la migración sin ventana.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'tabela-que-cresceu-demais-particionar-por-data-no-postgres-sem-reescrever-a-aplicacao',
    date: '2026-10-29',
    readTime: '16 min',
    keywords: {
      pt: 'particionamento postgres, particionar por data, partition by range, attach partition, tabela grande, retenção de dados, drop table partição, poda de partições, partition pruning, partição padrão, create index concurrently, check not valid, lock_timeout, pg_partman, zero downtime',
      en: 'postgres partitioning, partition by date, partition by range, attach partition, large table, data retention, drop partition, partition pruning, default partition, create index concurrently, check not valid, lock_timeout, pg_partman, zero downtime',
      es: 'particionamiento postgres, particionar por fecha, partition by range, attach partition, tabla grande, retención de datos, drop partición, poda de particiones, partition pruning, partición predeterminada, create index concurrently, check not valid, lock_timeout, pg_partman, zero downtime',
    },
    content: {
      pt: {
        title: 'Tabela que cresceu demais: particionar por data no Postgres sem reescrever a aplicação',
        excerpt:
          'Uma tabela de eventos de 1,2 TB com retenção de 12 meses tem um DELETE diário que foi de 20 minutos para 9 horas e um índice de 310 GB que só cresce. Por que a tabela única sufoca, o que o particionamento resolve e o que não resolve, como usar a própria tabela como primeira partição sem copiar nada, a troca em uma transação de 410 ms, a rotina que cria partições à frente e vigia a partição padrão, e as armadilhas que desligam a poda.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The table that grew too large: partitioning by date in Postgres without rewriting the application',
        excerpt:
          'A 1.2 TB events table with 12 months of retention has a daily DELETE that went from 20 minutes to 9 hours and a 310 GB index that only grows. Why the single table chokes, what partitioning solves and what it does not, how to use the table itself as the first partition without copying anything, the swap in a 410 ms transaction, the routine that creates partitions ahead and watches the default partition, and the pitfalls that turn pruning off.',
        category: 'Architecture',
      },
      es: {
        title: 'La tabla que creció demasiado: particionar por fecha en Postgres sin reescribir la aplicación',
        excerpt:
          'Una tabla de eventos de 1,2 TB con retención de 12 meses tiene un DELETE diario que pasó de 20 minutos a 9 horas y un índice de 310 GB que solo crece. Por qué la tabla única se ahoga, qué resuelve el particionamiento y qué no, cómo usar la propia tabla como primera partición sin copiar nada, el cambio en una transacción de 410 ms, la rutina que crea particiones por adelantado y vigila la partición predeterminada, y las trampas que desactivan la poda.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'chave-primaria-int-que-vai-estourar-migrar-para-bigint-com-a-tabela-em-uso',
    date: '2026-10-28',
    readTime: '15 min',
    keywords: {
      pt: 'chave primaria int, estouro de sequencia, integer overflow, migrar para bigint, alter column type, postgres, serial, identity, nextval, reached maximum value of sequence, coluna nova, gatilho, backfill em lotes, create index concurrently, not null not valid, validate constraint, primary key using index, lock_timeout, node-postgres int8, zero downtime',
      en: 'int primary key, sequence overflow, integer overflow, migrate to bigint, alter column type, postgres, serial, identity, nextval, reached maximum value of sequence, new column, trigger, batched backfill, create index concurrently, not null not valid, validate constraint, primary key using index, lock_timeout, node-postgres int8, zero downtime',
      es: 'clave primaria int, desbordamiento de secuencia, integer overflow, migrar a bigint, alter column type, postgres, serial, identity, nextval, reached maximum value of sequence, columna nueva, trigger, backfill por lotes, create index concurrently, not null not valid, validate constraint, primary key using index, lock_timeout, node-postgres int8, zero downtime',
    },
    content: {
      pt: {
        title: 'Chave primária int que vai estourar: migrar para bigint com a tabela em uso',
        excerpt:
          'Uma tabela de eventos de rastreamento com 410 GB tem a sequência do id em 87% do limite do integer e 31 dias até todo INSERT falhar, e o ALTER COLUMN TYPE bigint ensaiado travou a tabela por 6 horas. Por que o limite chega antes do que o count(*) sugere, quais caminhos existem e quanto custam, o que muda na aplicação antes do banco, como trocar com coluna nova, gatilho, backfill em lotes, índice concorrente e NOT NULL sem varredura em uma troca de 380 ms, e como impedir que a próxima tabela chegue lá.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The int primary key about to overflow: migrating to bigint while the table is in use',
        excerpt:
          'A 410 GB tracking events table has its id sequence at 87% of the integer limit and 31 days before every INSERT fails, and the rehearsed ALTER COLUMN TYPE bigint locked the table for 6 hours. Why the limit arrives sooner than count(*) suggests, which paths exist and what they cost, what changes in the application before the database, how to swap with a new column, a trigger, batched backfill, a concurrent index and NOT NULL without a scan in a 380 ms swap, and how to keep the next table from getting there.',
        category: 'Architecture',
      },
      es: {
        title: 'La clave primaria int que va a desbordarse: migrar a bigint con la tabla en uso',
        excerpt:
          'Una tabla de eventos de rastreo con 410 GB tiene la secuencia del id al 87% del límite del integer y 31 días antes de que todo INSERT falle, y el ALTER COLUMN TYPE bigint ensayado bloqueó la tabla durante 6 horas. Por qué el límite llega antes de lo que sugiere el count(*), qué caminos existen y cuánto cuestan, qué cambia en la aplicación antes de la base, cómo hacer el cambio con columna nueva, trigger, backfill por lotes, índice concurrente y NOT NULL sin recorrido en un cambio de 380 ms, y cómo evitar que la próxima tabla llegue ahí.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'upgrade-de-versao-major-do-postgres-sem-janela-replicacao-logica-para-trocar-de-versao-com-trafego-ligado',
    date: '2026-10-27',
    readTime: '16 min',
    keywords: {
      pt: 'upgrade postgres, versao major, pg_upgrade, replicacao logica, publication, subscription, copy_data, replica identity, wal_level logical, slot de replicacao, wal retido, sequencias, setval, pgbouncer pause resume, corte sem janela, replicacao de volta, rollback, analyze em estagios, zero downtime, node.js',
      en: 'postgres upgrade, major version, pg_upgrade, logical replication, publication, subscription, copy_data, replica identity, wal_level logical, replication slot, retained wal, sequences, setval, pgbouncer pause resume, zero downtime cutover, reverse replication, rollback, analyze in stages, node.js',
      es: 'actualizacion postgres, version mayor, pg_upgrade, replicacion logica, publication, subscription, copy_data, replica identity, wal_level logical, slot de replicacion, wal retenido, secuencias, setval, pgbouncer pause resume, corte sin ventana, replicacion de vuelta, rollback, analyze por etapas, zero downtime, node.js',
    },
    content: {
      pt: {
        title: 'Upgrade de versão major do Postgres sem janela: replicação lógica para trocar de versão com tráfego ligado',
        excerpt:
          'Um SaaS de clínicas com 1,4 TB em um Postgres 12 sem suporte não aceita os 40 minutos do upgrade gerenciado nem a hora de banco lento depois do pg_upgrade. Como trocar da 12 para a 17 com replicação lógica: os pré-requisitos que derrubam o plano quando descobertos tarde, a cópia inicial de 1,4 TB sem derrubar a origem, o corte de 9 segundos por script com pgbouncer, marcador, sequências e replicação de volta, o que a replicação não leva e como provar que os dados batem.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Major Postgres version upgrade without downtime: logical replication to switch versions with traffic on',
        excerpt:
          'A clinic SaaS with 1.4 TB on an unsupported Postgres 12 accepts neither the 40 minutes of the managed upgrade nor the hour of a slow database after pg_upgrade. How to move from 12 to 17 with logical replication: the prerequisites that sink the plan when discovered late, the initial copy of 1.4 TB without hurting the source, the 9-second scripted cutover with pgbouncer, a marker, sequences and reverse replication, what replication does not carry and how to prove the data matches.',
        category: 'Architecture',
      },
      es: {
        title: 'Actualización de versión mayor de Postgres sin ventana: replicación lógica para cambiar de versión con el tráfico activo',
        excerpt:
          'Un SaaS de clínicas con 1,4 TB en un Postgres 12 sin soporte no acepta los 40 minutos de la actualización gestionada ni la hora de base lenta después del pg_upgrade. Cómo pasar de la 12 a la 17 con replicación lógica: los prerrequisitos que hunden el plan cuando se descubren tarde, la copia inicial de 1,4 TB sin castigar el origen, el corte de 9 segundos por script con pgbouncer, marcador, secuencias y replicación de vuelta, qué no transporta la replicación y cómo demostrar que los datos coinciden.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'busca-com-like-que-parou-de-escalar-full-text-search-no-postgres-antes-de-adicionar-um-motor-de-busca',
    date: '2026-10-26',
    readTime: '15 min',
    keywords: {
      pt: 'busca com like, like lento, full-text search, postgres, tsvector, tsquery, websearch_to_tsquery, ts_rank_cd, indice gin, pg_trgm, trigrama, unaccent, busca sem acento, autocomplete, erro de digitacao, create index concurrently, elasticsearch, motor de busca',
      en: 'like search, slow like query, full-text search, postgres, tsvector, tsquery, websearch_to_tsquery, ts_rank_cd, gin index, pg_trgm, trigram, unaccent, accent-insensitive search, autocomplete, typo tolerance, create index concurrently, elasticsearch, search engine',
      es: 'busqueda con like, like lento, full-text search, postgres, tsvector, tsquery, websearch_to_tsquery, ts_rank_cd, indice gin, pg_trgm, trigrama, unaccent, busqueda sin acentos, autocompletado, errores de tipeo, create index concurrently, elasticsearch, motor de busqueda',
    },
    content: {
      pt: {
        title: 'Busca com LIKE que parou de escalar: full-text search no Postgres antes de adicionar um motor de busca',
        excerpt:
          'Um catálogo cresceu de 300 mil para 4,2 milhões de produtos e a busca com ILIKE \'%termo%\' foi de 90 ms para 1,8 segundo, sem achar plural, acento ou erro de digitação. Por que o coringa à esquerda ignora o índice B-tree, como o pg_trgm resolve trecho, SKU e autocomplete, como montar full-text search com configuração sem acento, pesos por campo e índice GIN sem travar a tabela, como consultar com semelhança como plano B e teto de tempo, e quando um motor de busca dedicado passa a valer o custo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'LIKE search that stopped scaling: full-text search in Postgres before adding a search engine',
        excerpt:
          'A catalog grew from 300 thousand to 4.2 million products and the ILIKE \'%term%\' search went from 90 ms to 1.8 seconds, without handling plurals, accents or typos. Why a leading wildcard ignores the B-tree index, how pg_trgm handles fragments, SKUs and autocomplete, how to build full-text search with an accent-free configuration, per-field weights and a GIN index without locking the table, how to query with similarity as plan B and a time ceiling, and when a dedicated search engine becomes worth the cost.',
        category: 'Architecture',
      },
      es: {
        title: 'Búsqueda con LIKE que dejó de escalar: full-text search en Postgres antes de añadir un motor de búsqueda',
        excerpt:
          'Un catálogo creció de 300 mil a 4,2 millones de productos y la búsqueda con ILIKE \'%término%\' pasó de 90 ms a 1,8 segundos, sin encontrar plurales, acentos ni errores de tipeo. Por qué el comodín a la izquierda ignora el índice B-tree, cómo pg_trgm resuelve fragmentos, SKU y autocompletado, cómo montar full-text search con configuración sin acentos, pesos por campo e índice GIN sin bloquear la tabla, cómo consultar con similitud como plan B y techo de tiempo, y cuándo un motor de búsqueda dedicado empieza a valer su costo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'vizinho-barulhento-no-saas-multi-tenant-isolar-o-cliente-que-consome-o-banco-de-todos-sem-criar-um-banco-por-cliente',
    date: '2026-10-25',
    readTime: '15 min',
    keywords: {
      pt: 'vizinho barulhento, noisy neighbor, saas multi-tenant, postgres, pool de conexoes, limite de concorrencia por tenant, statement_timeout, pg_stat_activity, application_name, replica de leitura, banco dedicado, isolamento de recursos, row-level security, 429, retry-after, node.js',
      en: 'noisy neighbor, multi-tenant saas, postgres, connection pool, per-tenant concurrency limit, statement_timeout, pg_stat_activity, application_name, read replica, dedicated database, resource isolation, row-level security, 429, retry-after, node.js',
      es: 'vecino ruidoso, noisy neighbor, saas multi-tenant, postgres, pool de conexiones, limite de concurrencia por tenant, statement_timeout, pg_stat_activity, application_name, replica de lectura, base dedicada, aislamiento de recursos, row-level security, 429, retry-after, node.js',
    },
    content: {
      pt: {
        title: 'Vizinho barulhento no SaaS multi-tenant: isolar o cliente que consome o banco de todos sem criar um banco por cliente',
        excerpt:
          'Um cliente pede o relatório mensal, seis consultas varrem 38 milhões de linhas, a CPU do banco vai a 92% e os outros 399 clientes veem telas de 4 segundos. Como achar quem consome o banco com application_name e tempo de banco por tenant, como isolar com limite de concorrência por tenant, pools e papéis separados por classe de carga, quando promover um cliente para banco dedicado e como provar em teste que o isolamento funciona.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The noisy neighbor in a multi-tenant SaaS: isolating the customer who eats everyone\'s database without one database per customer',
        excerpt:
          'One customer requests the monthly report, six queries scan 38 million rows, database CPU hits 92% and the other 399 customers see 4-second screens. How to find who is consuming the database with application_name and per-tenant database time, how to isolate with a per-tenant concurrency limit and separate pools and roles per workload class, when to promote a customer to a dedicated database and how to prove in a test that the isolation works.',
        category: 'Architecture',
      },
      es: {
        title: 'El vecino ruidoso en un SaaS multi-tenant: aislar al cliente que consume la base de datos de todos sin una base por cliente',
        excerpt:
          'Un cliente pide el reporte mensual, seis consultas recorren 38 millones de filas, la CPU de la base llega al 92% y los otros 399 clientes ven pantallas de 4 segundos. Cómo encontrar quién consume la base con application_name y tiempo de base por tenant, cómo aislar con límite de concurrencia por tenant y pools y roles separados por clase de carga, cuándo promover un cliente a base dedicada y cómo demostrar en una prueba que el aislamiento funciona.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'log-que-derruba-o-servico-quando-a-escrita-de-log-sincrona-vira-o-gargalo-sob-carga',
    date: '2026-10-24',
    readTime: '14 min',
    keywords: {
      pt: 'log sincrono, gargalo de log, event loop, node.js, writesync, process.stdout, backpressure, highwatermark, drain, fila limitada, descarte de log, nivel de log, amostragem de log, pino, pino.transport, worker thread, pipe, kubernetes, fluent bit, rotacao de log, oomkilled',
      en: 'synchronous logging, logging bottleneck, event loop, node.js, writesync, process.stdout, backpressure, highwatermark, drain, bounded queue, log dropping, log level, log sampling, pino, pino.transport, worker thread, pipe, kubernetes, fluent bit, log rotation, oomkilled',
      es: 'log sincrono, cuello de botella de log, event loop, node.js, writesync, process.stdout, backpressure, highwatermark, drain, cola limitada, descarte de log, nivel de log, muestreo de log, pino, pino.transport, worker thread, pipe, kubernetes, fluent bit, rotacion de log, oomkilled',
    },
    content: {
      pt: {
        title: 'Log que derruba o serviço: quando a escrita de log síncrona vira o gargalo sob carga',
        excerpt:
          'Na Black Friday, a API de pedidos vai de 45 ms para 2,8 s de p99 com CPU a 35% e banco folgado: 61% da thread principal está em writeSync, por um debug esquecido escrevendo o carrinho inteiro em um disco dividido com 30 pods. A troca para escrita assíncrona devolve a latência e, 40 minutos depois, derruba os pods por OOM. Por onde a linha de log passa até o disco, como medir o custo do log antes de trocar de biblioteca, como cortar volume na origem, como tirar a escrita do caminho da requisição com fila limitada e descarte contado e como provar em teste que um destino lento não derruba o serviço.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Logging that takes the service down: when synchronous log writes become the bottleneck under load',
        excerpt:
          'On Black Friday, the orders API goes from 45 ms to 2.8 s at p99 with CPU at 35% and an idle database: 61% of the main thread is in writeSync, because of a forgotten debug level writing the whole cart to a disk shared with 30 pods. Switching to asynchronous writes brings latency back and, 40 minutes later, kills the pods with OOM. The path a log line takes to the disk, how to measure what logging costs before switching libraries, how to cut volume at the source, how to take writes off the request path with a bounded queue and counted dropping, and how to prove in a test that a slow destination does not take the service down.',
        category: 'Architecture',
      },
      es: {
        title: 'El log que tumba el servicio: cuando la escritura síncrona de logs se vuelve el cuello de botella bajo carga',
        excerpt:
          'En Black Friday, la API de pedidos pasa de 45 ms a 2,8 s de p99 con la CPU al 35% y la base de datos holgada: el 61% del hilo principal está en writeSync, por un debug olvidado que escribe el carrito completo en un disco compartido con 30 pods. Pasar a escritura asíncrona devuelve la latencia y, 40 minutos después, tumba los pods por OOM. Por dónde pasa una línea de log hasta el disco, cómo medir lo que cuesta el log antes de cambiar de librería, cómo recortar volumen en el origen, cómo sacar la escritura del camino de la petición con una cola limitada y descarte contado y cómo demostrar en una prueba que un destino lento no tumba el servicio.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'saga-sem-compensacao-desfazer-um-fluxo-distribuido-que-falhou-no-terceiro-de-cinco-passos',
    date: '2026-10-23',
    readTime: '16 min',
    keywords: {
      pt: 'saga, compensacao, transacao distribuida, orquestracao, coreografia, transacao pivo, passo compensavel, passo re-tentavel, chave de idempotencia, timeout incerto, lapide, bloqueio semantico, isolamento, two-phase commit, for update skip locked, arrendamento, pre-autorizacao, estorno, postgres, node.js',
      en: 'saga, compensation, distributed transaction, orchestration, choreography, pivot transaction, compensable step, retriable step, idempotency key, uncertain timeout, tombstone, semantic lock, isolation, two-phase commit, for update skip locked, lease, pre-authorization, refund, postgres, node.js',
      es: 'saga, compensacion, transaccion distribuida, orquestacion, coreografia, transaccion pivote, paso compensable, paso reintentable, clave de idempotencia, timeout incierto, lapida, bloqueo semantico, aislamiento, two-phase commit, for update skip locked, arrendamiento, preautorizacion, reembolso, postgres, node.js',
    },
    content: {
      pt: {
        title: 'Saga sem compensação: desfazer um fluxo distribuído que falhou no terceiro de cinco passos',
        excerpt:
          'Um checkout com cinco passos em quatro sistemas falha no terceiro e, uma semana depois, sobram 312 cartões cobrados sem pedido, 1.140 unidades reservadas para ninguém e 27 coletas agendadas por um timeout que escondeu o sucesso. Por que compensação não é rollback, como ordenar os passos em compensáveis, pivô e re-tentáveis, como persistir o estado da saga para sobreviver à queda do orquestrador, como compensar o que talvez tenha acontecido, o isolamento que a saga não tem e como provar em teste que nenhuma falha deixa efeito órfão.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Sagas without compensation: undoing a distributed flow that failed at step three of five',
        excerpt:
          'A checkout with five steps across four systems fails at step three and, a week later, there are 312 cards charged without an order, 1,140 units reserved for nobody and 27 pickups scheduled behind a timeout that hid the success. Why compensation is not rollback, how to order steps into compensable, pivot and retriable, how to persist saga state so it survives the orchestrator going down, how to compensate what may have happened, the isolation a saga does not have and how to prove in a test that no failure leaves an orphaned effect.',
        category: 'Architecture',
      },
      es: {
        title: 'Sagas sin compensación: deshacer un flujo distribuido que falló en el tercer paso de cinco',
        excerpt:
          'Un checkout con cinco pasos en cuatro sistemas falla en el tercero y, una semana después, quedan 312 tarjetas cobradas sin pedido, 1.140 unidades reservadas para nadie y 27 recogidas programadas tras un timeout que ocultó el éxito. Por qué compensar no es hacer rollback, cómo ordenar los pasos en compensables, pivote y reintentables, cómo persistir el estado de la saga para sobrevivir a la caída del orquestador, cómo compensar lo que quizá ocurrió, el aislamiento que la saga no tiene y cómo demostrar en una prueba que ningún fallo deja un efecto huérfano.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'coluna-json-que-virou-esquema-escondido-quando-o-campo-flexivel-passa-a-precisar-de-indice-validacao-e-migracao',
    date: '2026-10-22',
    readTime: '15 min',
    keywords: {
      pt: 'coluna json, jsonb, esquema escondido, campo flexivel, postgres, jsonb_object_keys, jsonb_typeof, tablesample, indice gin, jsonb_path_ops, indice de expressao, check constraint, not valid, validate constraint, coluna gerada, expandir migrar contrair, backfill em lotes, gatilho de sincronizacao, toast, node.js',
      en: 'json column, jsonb, hidden schema, flexible field, postgres, jsonb_object_keys, jsonb_typeof, tablesample, gin index, jsonb_path_ops, expression index, check constraint, not valid, validate constraint, generated column, expand migrate contract, batched backfill, sync trigger, toast, node.js',
      es: 'columna json, jsonb, esquema oculto, campo flexible, postgres, jsonb_object_keys, jsonb_typeof, tablesample, indice gin, jsonb_path_ops, indice de expresion, check constraint, not valid, validate constraint, columna generada, expandir migrar contraer, backfill por lotes, trigger de sincronizacion, toast, node.js',
    },
    content: {
      pt: {
        title: 'Coluna JSON que virou esquema escondido: quando o campo flexível passa a precisar de índice, validação e migração',
        excerpt:
          'Um campo atributos jsonb criado "para o que aparecer depois" chega a 40 milhões de linhas com um relatório que leva 38 segundos em varredura sequencial, 3% dos CPFs gravados como número e o endereço em três formatos diferentes. Como inventariar as chaves e os tipos que já existem dentro do JSON, qual índice responde a qual consulta e o que nenhum índice resolve, como impor validação com CHECK NOT VALID sem travar escrita, como promover uma chave a coluna com expandir, migrar e contrair enquanto o tráfego continua, qual critério decide o que sai do JSON e como provar em teste que a migração não divergiu uma linha.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The JSON column that became a hidden schema: when the flexible field starts needing indexes, validation and migrations',
        excerpt:
          'An atributos jsonb field created "for whatever comes later" reaches 40 million rows with a report that takes 38 seconds in a sequential scan, 3% of tax IDs stored as numbers and the address in three different shapes. How to inventory the keys and types that already exist inside the JSON, which index answers which query and what no index can fix, how to enforce validation with CHECK NOT VALID without blocking writes, how to promote a key to a column with expand, migrate and contract while traffic keeps flowing, which criterion decides what leaves the JSON, and how to prove in a test that the migration did not diverge a single row.',
        category: 'Architecture',
      },
      es: {
        title: 'La columna JSON que se convirtió en un esquema oculto: cuando el campo flexible empieza a necesitar índices, validación y migraciones',
        excerpt:
          'Un campo atributos jsonb creado "para lo que aparezca después" llega a 40 millones de filas con un informe que tarda 38 segundos en un recorrido secuencial, el 3% de los documentos guardados como número y la dirección en tres formatos distintos. Cómo inventariar las claves y los tipos que ya existen dentro del JSON, qué índice responde a qué consulta y qué no resuelve ningún índice, cómo imponer validación con CHECK NOT VALID sin bloquear la escritura, cómo promover una clave a columna con expandir, migrar y contraer mientras el tráfico sigue, qué criterio decide qué sale del JSON y cómo demostrar en una prueba que la migración no desvió una sola fila.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'limite-de-memoria-em-conteiner-o-processo-node-js-que-morre-por-oom-sem-nunca-ter-vazado-memoria',
    date: '2026-10-21',
    readTime: '14 min',
    keywords: {
      pt: 'limite de memoria, conteiner, oom, oomkilled, exit code 137, cgroup, memory.max, node.js, v8, heap, max-old-space-size, max-semi-space-size, rss, heapused, memoria fora do heap, buffers, worker_threads, kubernetes, docker, vazamento de memoria',
      en: 'memory limit, container, oom, oomkilled, exit code 137, cgroup, memory.max, node.js, v8, heap, max-old-space-size, max-semi-space-size, rss, heapused, off-heap memory, buffers, worker_threads, kubernetes, docker, memory leak',
      es: 'limite de memoria, contenedor, oom, oomkilled, exit code 137, cgroup, memory.max, node.js, v8, heap, max-old-space-size, max-semi-space-size, rss, heapused, memoria fuera del heap, buffers, worker_threads, kubernetes, docker, fuga de memoria',
    },
    content: {
      pt: {
        title: 'Limite de memória em contêiner: o processo Node.js que morre por OOM sem nunca ter vazado memória',
        excerpt:
          'O pod reinicia com OOMKilled e exit code 137, e o heap snapshot não mostra nenhum array crescendo: o V8 dimensiona o heap pela memória que acredita existir e deixa o lixo acumular até um teto maior do que o cgroup permite. Como diferenciar essa morte de um vazamento real, como o V8 decide o tamanho do heap e por que pode olhar para a máquina errada, o que entra na conta do cgroup além do heap, como derivar as flags do limite do contêiner no entrypoint, como dar orçamento ao que vive fora do heap e como provar em um contêiner com o mesmo limite da produção que o processo sobrevive.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Container memory limits: the Node.js process killed by OOM without ever leaking memory',
        excerpt:
          'The pod restarts with OOMKilled and exit code 137, and the heap snapshot shows no growing array: V8 sizes the heap by the memory it believes exists and lets garbage pile up to a ceiling larger than the cgroup allows. How to tell that death apart from a real leak, how V8 decides the heap size and why it may look at the wrong machine, what counts against the cgroup besides the heap, how to derive the flags from the container limit in the entrypoint, how to budget what lives outside the heap, and how to prove in a container with the same limit as production that the process survives.',
        category: 'Architecture',
      },
      es: {
        title: 'Límite de memoria en contenedor: el proceso Node.js que muere por OOM sin haber tenido nunca una fuga de memoria',
        excerpt:
          'El pod se reinicia con OOMKilled y exit code 137, y el heap snapshot no muestra ningún array creciendo: V8 dimensiona el heap con la memoria que cree que existe y deja que la basura se acumule hasta un techo mayor del que permite el cgroup. Cómo distinguir esa muerte de una fuga real, cómo V8 decide el tamaño del heap y por qué puede mirar a la máquina equivocada, qué entra en la cuenta del cgroup además del heap, cómo derivar las flags del límite del contenedor en el entrypoint, cómo dar presupuesto a lo que vive fuera del heap y cómo demostrar en un contenedor con el mismo límite que producción que el proceso sobrevive.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'reprocessamento-de-eventos-em-massa-reexecutar-um-dia-inteiro-de-mensagens-sem-duplicar-efeito-colateral',
    date: '2026-10-16',
    readTime: '15 min',
    keywords: {
      pt: 'reprocessamento de eventos, replay de eventos, reexecutar eventos, efeito colateral, idempotencia, ledger de efeitos, chave de idempotencia, consumer group, offset, kafka, guarda de versao, upsert, checkpoint, teto de vazao, simulacao, diff, outbox, postgres, node.js',
      en: 'event reprocessing, event replay, rerunning events, side effects, idempotency, effect ledger, idempotency key, consumer group, offset, kafka, version guard, upsert, checkpoint, throughput cap, dry run, diff, outbox, postgres, node.js',
      es: 'reprocesamiento de eventos, replay de eventos, reejecutar eventos, efectos secundarios, idempotencia, ledger de efectos, clave de idempotencia, consumer group, offset, kafka, guarda de version, upsert, checkpoint, techo de caudal, simulacion, diff, outbox, postgres, node.js',
    },
    content: {
      pt: {
        title: 'Reprocessamento de eventos em massa: reexecutar um dia inteiro de mensagens sem duplicar efeito colateral',
        excerpt:
          'Um bug de comissão errou 38 mil pedidos em um dia, e voltar o offset do consumidor reenviaria 210 mil mensagens, somaria o total vendido duas vezes e duplicaria os repasses do financeiro. Como classificar cada efeito antes de reexecutar, como um ledger com chave determinística faz o replay aplicar só o que falta, como rodar o replay ao lado do tráfego ao vivo com guarda de versão, checkpoint e teto de vazão, como simular e revisar o diff antes de aplicar e como provar em teste que o segundo replay não faz nada.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Mass event reprocessing: replaying a whole day of messages without duplicating side effects',
        excerpt:
          'A commission bug got 38,000 orders wrong in one day, and rewinding the consumer offset would resend 210,000 messages, add the sales total twice and duplicate finance payouts. How to classify every effect before rerunning, how a ledger with a deterministic key makes the replay apply only what is missing, how to run the replay next to live traffic with a version guard, checkpoint and throughput cap, how to simulate and review the diff before applying, and how to prove in a test that the second replay does nothing.',
        category: 'Architecture',
      },
      es: {
        title: 'Reprocesamiento masivo de eventos: reejecutar un día entero de mensajes sin duplicar efectos secundarios',
        excerpt:
          'Un bug de comisión erró 38.000 pedidos en un día, y retroceder el offset del consumidor reenviaría 210.000 mensajes, sumaría dos veces el total vendido y duplicaría los pagos de finanzas. Cómo clasificar cada efecto antes de reejecutar, cómo un ledger con clave determinista hace que el replay aplique solo lo que falta, cómo ejecutar el replay junto al tráfico en vivo con guarda de versión, checkpoint y techo de caudal, cómo simular y revisar el diff antes de aplicar y cómo demostrar en una prueba que el segundo replay no hace nada.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'cache-stampede-quando-a-chave-mais-quente-expira-e-mil-requisicoes-vao-ao-banco-ao-mesmo-tempo',
    date: '2026-10-15',
    readTime: '14 min',
    keywords: {
      pt: 'cache stampede, estampida de cache, thundering herd, dogpile, chave quente, expiracao de cache, single-flight, lock distribuido, redis, set nx px, ttl logico, stale-while-revalidate, expiracao antecipada probabilistica, xfetch, jitter, cache frio, aquecimento de cache, node.js',
      en: 'cache stampede, thundering herd, dogpile effect, hot key, cache expiration, single-flight, distributed lock, redis, set nx px, logical ttl, stale-while-revalidate, probabilistic early expiration, xfetch, jitter, cold cache, cache warm-up, node.js',
      es: 'cache stampede, estampida de cache, thundering herd, efecto dogpile, clave caliente, expiracion de cache, single-flight, lock distribuido, redis, set nx px, ttl logico, stale-while-revalidate, expiracion anticipada probabilistica, xfetch, jitter, cache fria, precalentamiento de cache, node.js',
    },
    content: {
      pt: {
        title: 'Cache stampede: quando a chave mais quente expira e mil requisições vão ao banco ao mesmo tempo',
        excerpt:
          'Com 2.000 requisições por segundo e uma consulta de 400 ms, a expiração de uma única chave dispara 800 consultas idênticas ao banco em meio segundo. Por que o jitter não resolve uma chave quente, como single-flight no processo e lock no Redis reduzem tudo a uma recomputação, como TTL lógico com folga física serve o valor velho sem ninguém esperar, como a expiração antecipada probabilística renova a chave antes de vencer, como sobreviver ao cache frio e como provar em teste que mil leituras viram uma consulta.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Cache stampede: when the hottest key expires and a thousand requests hit the database at the same time',
        excerpt:
          'With 2,000 requests per second and a 400 ms query, the expiration of a single key fires 800 identical queries at the database in half a second. Why jitter does not fix a hot key, how in-process single-flight and a Redis lock reduce everything to one recomputation, how a logical TTL with physical slack serves the stale value with nobody waiting, how probabilistic early expiration renews the key before it expires, how to survive a cold cache, and how to prove in a test that a thousand reads become one query.',
        category: 'Architecture',
      },
      es: {
        title: 'Cache stampede: cuando la clave más caliente expira y mil peticiones van a la base de datos al mismo tiempo',
        excerpt:
          'Con 2.000 peticiones por segundo y una consulta de 400 ms, la expiración de una sola clave dispara 800 consultas idénticas a la base en medio segundo. Por qué el jitter no resuelve una clave caliente, cómo el single-flight en el proceso y un lock en Redis lo reducen todo a un recálculo, cómo un TTL lógico con holgura física sirve el valor viejo sin que nadie espere, cómo la expiración anticipada probabilística renueva la clave antes de vencer, cómo sobrevivir a la caché fría y cómo demostrar en una prueba que mil lecturas se convierten en una consulta.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'configuracao-que-muda-em-producao-sem-deploy-recarregar-parametros-sem-reiniciar-e-sem-estado-inconsistente',
    date: '2026-10-14',
    readTime: '14 min',
    keywords: {
      pt: 'configuracao dinamica, recarregar configuracao, hot reload, sem deploy, sem reiniciar, snapshot imutavel, troca atomica, asynclocalstorage, estado inconsistente, ultima versao boa conhecida, validacao de configuracao, parameter store, consul, configmap, feature flag, pool de conexoes, node.js',
      en: 'dynamic configuration, configuration reload, hot reload, no deploy, no restart, immutable snapshot, atomic swap, asynclocalstorage, inconsistent state, last known good, configuration validation, parameter store, consul, configmap, feature flag, connection pool, node.js',
      es: 'configuracion dinamica, recargar configuracion, hot reload, sin despliegue, sin reiniciar, snapshot inmutable, intercambio atomico, asynclocalstorage, estado inconsistente, ultima version buena conocida, validacion de configuracion, parameter store, consul, configmap, feature flag, pool de conexiones, node.js',
    },
    content: {
      pt: {
        title: 'Configuração que muda em produção sem deploy: recarregar parâmetros sem reiniciar e sem estado inconsistente',
        excerpt:
          'Um limite de revisão baixou de R$ 1.000 para R$ 50 no meio de uma requisição, e a auditoria gravou que um pedido cobrado sem revisão tinha sido revisado. Por que ler a configuração campo a campo mistura versões, como um snapshot imutável com troca atômica e fixação por requisição via AsyncLocalStorage garante uma versão só do início ao fim, como recarregar da fonte com validação completa e última versão boa conhecida, como reconstruir pool e clientes sem derrubar o que está em voo e como provar em teste que nenhuma requisição vê duas versões.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Configuration that changes in production without a deploy: reloading parameters without restarting and without inconsistent state',
        excerpt:
          'A review threshold dropped from 1,000 to 50 in the middle of a request, and the audit log recorded that an order charged without review had been reviewed. Why reading configuration field by field mixes versions, how an immutable snapshot with an atomic swap and per-request pinning via AsyncLocalStorage guarantees a single version from start to finish, how to reload from the source with full validation and a last known good version, how to rebuild pools and clients without dropping what is in flight, and how to prove in a test that no request ever sees two versions.',
        category: 'Architecture',
      },
      es: {
        title: 'Configuración que cambia en producción sin despliegue: recargar parámetros sin reiniciar y sin estado inconsistente',
        excerpt:
          'Un umbral de revisión bajó de 1.000 a 50 en medio de una petición, y la auditoría registró que un pedido cobrado sin revisión había sido revisado. Por qué leer la configuración campo a campo mezcla versiones, cómo un snapshot inmutable con intercambio atómico y fijación por petición vía AsyncLocalStorage garantiza una sola versión de principio a fin, cómo recargar desde la fuente con validación completa y última versión buena conocida, cómo reconstruir pools y clientes sin tumbar lo que está en vuelo y cómo demostrar en una prueba que ninguna petición ve dos versiones.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'circuit-breaker-que-nunca-abre-proteger-o-servico-de-uma-dependencia-lenta-nao-so-da-que-caiu',
    date: '2026-10-13',
    readTime: '13 min',
    keywords: {
      pt: 'circuit breaker, disjuntor, dependencia lenta, taxa de chamadas lentas, slow call rate, janela deslizante, bulkhead, meio-aberto, half-open, sonda, timeout, abortsignal, lei de little, pool de conexoes, resiliencia, resilience4j, node.js',
      en: 'circuit breaker, slow dependency, slow call rate, sliding window, bulkhead, half-open, probe, timeout, abortsignal, little law, connection pool, resilience, resilience4j, node.js',
      es: 'circuit breaker, dependencia lenta, tasa de llamadas lentas, slow call rate, ventana deslizante, bulkhead, semiabierto, half-open, sonda, timeout, abortsignal, ley de little, pool de conexiones, resiliencia, resilience4j, node.js',
    },
    content: {
      pt: {
        title: 'Circuit breaker que nunca abre: proteger o serviço de uma dependência lenta, não só da que caiu',
        excerpt:
          'Um breaker configurado por taxa de erro nunca abre quando a dependência responde 200 em oito segundos, e o chamador morre com o pool esgotado e zero erros no gráfico. Por que latência precisa contar como falha, como uma janela deslizante com taxa de chamadas lentas abre o circuito a tempo, como um bulkhead limita o que está em voo enquanto a janela enche, como sondar no meio-aberto sem soltar a onda represada e como provar em teste, com relógio injetado, que o circuito abre com uma dependência que só demora.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The circuit breaker that never opens: protecting a service from a slow dependency, not only from a dead one',
        excerpt:
          'A breaker configured on error rate never opens when the dependency answers 200 in eight seconds, and the caller dies with an exhausted pool and zero errors on the graph. Why latency has to count as failure, how a sliding window with a slow call rate opens the circuit in time, how a bulkhead caps what is in flight while the window fills, how to probe in the half-open state without releasing the pent-up wave, and how to prove in a test, with an injected clock, that the circuit opens against a dependency that merely takes too long.',
        category: 'Architecture',
      },
      es: {
        title: 'El circuit breaker que nunca se abre: proteger el servicio de una dependencia lenta, no solo de la que se cayó',
        excerpt:
          'Un breaker configurado por tasa de error nunca se abre cuando la dependencia responde 200 en ocho segundos, y el llamador muere con el pool agotado y cero errores en la gráfica. Por qué la latencia tiene que contar como fallo, cómo una ventana deslizante con tasa de llamadas lentas abre el circuito a tiempo, cómo un bulkhead limita lo que está en vuelo mientras la ventana se llena, cómo sondear en el estado semiabierto sin soltar la ola represada y cómo demostrar en una prueba, con reloj inyectado, que el circuito se abre ante una dependencia que solo tarda.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'timeout-em-cascata-entre-servicos-quando-o-tempo-de-espera-de-um-vira-a-fila-do-outro',
    date: '2026-10-12',
    readTime: '12 min',
    keywords: {
      pt: 'timeout em cascata, timeout por salto, propagacao de prazo, orcamento de tempo, deadline, fila com prazo, backpressure, load shedding, lei de little, abortsignal, rejeicao precoce, teste de carga, node.js',
      en: 'cascading timeouts, per-hop timeout, deadline propagation, time budget, deadline, queue with deadline, backpressure, load shedding, little law, abortsignal, early rejection, load test, node.js',
      es: 'timeouts en cascada, timeout por salto, propagacion de plazo, presupuesto de tiempo, deadline, cola con plazo, backpressure, load shedding, ley de little, abortsignal, rechazo temprano, prueba de carga, node.js',
    },
    content: {
      pt: {
        title: 'Timeout em cascata entre serviços: quando o tempo de espera de um vira a fila do outro',
        excerpt:
          'Um serviço espera dois segundos por outro, que satura e enfileira as requisições. Quando o cliente desiste, o trabalho continua na fila sem que ninguém o espere. Como o prazo viaja pela cadeia como orçamento restante, por que a fila precisa descartar o que já venceu e rejeitar cedo quando está cheia, e como provar com carga acima da capacidade que nenhum item começa depois do prazo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Cascading timeouts between services: when the wait of one service becomes the queue of another',
        excerpt:
          'One service waits two seconds for another, which saturates and queues the requests. When the client gives up, the work stays in the queue with nobody waiting for it. How the deadline travels down the chain as a remaining budget, why the queue must discard what has already expired and reject early when full, and how to prove with load above capacity that no item starts after its deadline.',
        category: 'Architecture',
      },
      es: {
        title: 'Timeouts en cascada entre servicios: cuando la espera de uno se convierte en la cola del otro',
        excerpt:
          'Un servicio espera dos segundos por otro, que se satura y encola las peticiones. Cuando el cliente se rinde, el trabajo sigue en la cola sin que nadie lo espere. Cómo el plazo viaja por la cadena como presupuesto restante, por qué la cola debe descartar lo que ya venció y rechazar pronto cuando está llena, y cómo demostrar con carga por encima de la capacidad que ningún elemento empieza después de su plazo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'health-check-que-mente-o-servico-responde-200-enquanto-nao-consegue-atender-ninguem',
    date: '2026-10-11',
    readTime: '14 min',
    keywords: {
      pt: 'health check, endpoint de saude, liveness probe, readiness probe, dependencia compartilhada, degradacao, circuit breaker, pool de conexoes, event loop, monitorEventLoopDelay, kubernetes, balanceador, node.js',
      en: 'health check, health endpoint, liveness probe, readiness probe, shared dependency, degradation, connection pool, event loop, monitorEventLoopDelay, kubernetes, load balancer, node.js',
      es: 'health check, endpoint de salud, liveness probe, readiness probe, dependencia compartida, degradacion, pool de conexiones, event loop, monitorEventLoopDelay, kubernetes, balanceador, node.js',
    },
    content: {
      pt: {
        title: 'Health check que mente: o serviço responde 200 enquanto não consegue atender ninguém',
        excerpt:
          'Um endpoint de saúde devolvia 200 havia meses enquanto o pool do banco estava esgotado e as requisições esperavam quarenta segundos antes de falhar. Por que um 200 só prova que o processo está vivo, como separar liveness, readiness e alerta, o que medir sem tirar a frota inteira de circulação quando uma dependência compartilhada tropeça, um avaliador com prazo e cache em Node.js e os testes que simulam a falha real.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The health check that lies: the service returns 200 while it cannot serve anyone',
        excerpt:
          'A health endpoint kept returning 200 for months while the database pool was exhausted and requests waited forty seconds before failing. Why a 200 only proves the process is alive, how to separate liveness, readiness and alerting, what to measure without pulling the whole fleet out of rotation when a shared dependency stumbles, an evaluator with deadlines and cache in Node.js, and the tests that simulate the real failure.',
        category: 'Architecture',
      },
      es: {
        title: 'El health check que miente: el servicio responde 200 mientras no puede atender a nadie',
        excerpt:
          'Un endpoint de salud devolvía 200 desde hacía meses mientras el pool de la base de datos estaba agotado y las peticiones esperaban cuarenta segundos antes de fallar. Por qué un 200 solo prueba que el proceso está vivo, cómo separar liveness, readiness y alerta, qué medir sin sacar toda la flota de la rotación cuando una dependencia compartida tropieza, un evaluador con plazo y caché en Node.js y las pruebas que simulan la falla real.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'graceful-shutdown-que-ninguem-testou-deploy-que-corta-requisicao-no-meio-e-derruba-job-em-andamento',
    date: '2026-10-09',
    readTime: '16 min',
    keywords: {
      pt: 'graceful shutdown, encerramento gracioso, sigterm, sigkill, terminationgraceperiodseconds, prestop, readiness probe, liveness probe, drenagem de conexoes, keep-alive, closeidleconnections, deploy sem downtime, rolling update, worker, checkpoint, lease, pid 1, kubernetes, node.js',
      en: 'graceful shutdown, sigterm, sigkill, terminationgraceperiodseconds, prestop, readiness probe, liveness probe, connection draining, keep-alive, closeidleconnections, zero downtime deploy, rolling update, worker, checkpoint, lease, pid 1, kubernetes, node.js',
      es: 'graceful shutdown, apagado ordenado, sigterm, sigkill, terminationgraceperiodseconds, prestop, readiness probe, liveness probe, drenaje de conexiones, keep-alive, closeidleconnections, despliegue sin downtime, rolling update, worker, checkpoint, lease, pid 1, kubernetes, node.js',
    },
    content: {
      pt: {
        title: 'Graceful shutdown que ninguém testou: deploy que corta requisição no meio e derruba job em andamento',
        excerpt:
          'Uma plataforma de cobrança convivia com dezenas de 502 a cada deploy, chamados de ruído, até um SIGKILL derrubar a conciliação no meio e deixar 800 boletos presos em processando por dois dias. O que realmente acontece entre o SIGTERM e o SIGKILL, os três jeitos comuns de morrer errado, como drenar HTTP com readiness em 503, atraso de propagação, keep-alive e prazo, como parar um worker que interrompe no checkpoint e devolve o job para a fila, como encaixar tudo no terminationGracePeriodSeconds e como testar o caminho que só roda em produção.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The graceful shutdown nobody tested: deploys that cut requests mid-flight and kill running jobs',
        excerpt:
          'A billing platform lived with dozens of 502s on every deploy, called noise, until a SIGKILL killed reconciliation mid-run and left 800 invoices stuck in processing for two days. What actually happens between SIGTERM and SIGKILL, the three common ways to die wrong, how to drain HTTP with readiness at 503, a propagation delay, keep-alive handling and a deadline, how to stop a worker that interrupts at a checkpoint and returns the job to the queue, how to fit everything into terminationGracePeriodSeconds, and how to test the path that only runs in production.',
        category: 'Architecture',
      },
      es: {
        title: 'El graceful shutdown que nadie probó: despliegues que cortan peticiones a medias y matan jobs en curso',
        excerpt:
          'Una plataforma de cobros convivía con decenas de 502 en cada despliegue, llamados ruido, hasta que un SIGKILL tumbó la conciliación a mitad de camino y dejó 800 boletas atascadas en procesando durante dos días. Lo que realmente ocurre entre el SIGTERM y el SIGKILL, las tres formas comunes de morir mal, cómo drenar HTTP con readiness en 503, retraso de propagación, keep-alive y plazo, cómo detener un worker que se interrumpe en el checkpoint y devuelve el job a la cola, cómo encajar todo en terminationGracePeriodSeconds y cómo probar el camino que solo se ejecuta en producción.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'outbox-transacional-gravar-no-banco-e-publicar-o-evento-sem-perder-nenhum-dos-dois',
    date: '2026-10-08',
    readTime: '17 min',
    keywords: {
      pt: 'outbox transacional, padrao outbox, escrita dupla, dual write, evento de dominio, entrega ao menos uma vez, relay, for update skip locked, consumidor idempotente, inbox, cdc, debezium, kafka, rabbitmq, postgresql, node.js',
      en: 'transactional outbox, outbox pattern, dual write, domain event, at-least-once delivery, relay, for update skip locked, idempotent consumer, inbox, cdc, debezium, kafka, rabbitmq, postgresql, node.js',
      es: 'outbox transaccional, patron outbox, escritura doble, dual write, evento de dominio, entrega al menos una vez, relay, for update skip locked, consumidor idempotente, inbox, cdc, debezium, kafka, rabbitmq, postgresql, node.js',
    },
    content: {
      pt: {
        title: 'Outbox transacional: gravar no banco e publicar o evento sem perder nenhum dos dois',
        excerpt:
          'Um marketplace confirmou 37 pedidos durante uma manutenção de 4 minutos do broker e nunca os faturou, sem nenhum erro visível até a conciliação, três dias depois. Por que gravar no banco e publicar um evento são duas escritas que nunca serão atômicas, como o padrão outbox move o evento para a mesma transação do dado, como um relay com FOR UPDATE SKIP LOCKED publica com entrega ao menos uma vez e preserva a ordem por agregado, como o consumidor idempotente com inbox absorve a duplicata, como operar a tabela com alerta de idade e limpeza em lotes, quando preferir CDC, e como provar com falhas injetadas que nenhum evento se perde.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Transactional outbox: writing to the database and publishing the event without losing either one',
        excerpt:
          'A marketplace confirmed 37 orders during a 4-minute broker maintenance window and never invoiced them, with no visible error until reconciliation three days later. Why writing to the database and publishing an event are two writes that will never be atomic, how the outbox pattern moves the event into the same transaction as the data, how a relay using FOR UPDATE SKIP LOCKED publishes with at-least-once delivery and preserves per-aggregate order, how an idempotent consumer with an inbox absorbs the duplicate, how to operate the table with an age alert and batched cleanup, when to prefer CDC, and how to prove with injected failures that no event is lost.',
        category: 'Architecture',
      },
      es: {
        title: 'Outbox transaccional: guardar en la base de datos y publicar el evento sin perder ninguno de los dos',
        excerpt:
          'Un marketplace confirmó 37 pedidos durante un mantenimiento de 4 minutos del broker y nunca los facturó, sin ningún error visible hasta la conciliación, tres días después. Por qué guardar en la base de datos y publicar un evento son dos escrituras que nunca serán atómicas, cómo el patrón outbox mueve el evento a la misma transacción del dato, cómo un relay con FOR UPDATE SKIP LOCKED publica con entrega al menos una vez y preserva el orden por agregado, cómo el consumidor idempotente con inbox absorbe el duplicado, cómo operar la tabla con alerta de edad y limpieza por lotes, cuándo preferir CDC, y cómo demostrar con fallos inyectados que ningún evento se pierde.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'n-mais-1-que-so-aparece-em-producao-tela-rapida-em-teste-que-faz-mil-consultas-com-dados-reais',
    date: '2026-10-07',
    readTime: '16 min',
    keywords: {
      pt: 'n+1, problema n+1, consultas por requisicao, orm, lazy loading, eager loading, carregamento em lote, dataloader, where id = any, distinct on, pg_stat_statements, asynclocalstorage, teste de contagem de consultas, seed realista, pool de conexoes, postgresql, node.js',
      en: 'n+1, n+1 problem, queries per request, orm, lazy loading, eager loading, batch loading, dataloader, where id = any, distinct on, pg_stat_statements, asynclocalstorage, query count test, realistic seed, connection pool, postgresql, node.js',
      es: 'n+1, problema n+1, consultas por peticion, orm, lazy loading, eager loading, carga por lotes, dataloader, where id = any, distinct on, pg_stat_statements, asynclocalstorage, prueba de recuento de consultas, seed realista, pool de conexiones, postgresql, node.js',
    },
    content: {
      pt: {
        title: 'O N+1 que só aparece em produção: a tela rápida em teste que faz mil consultas com dados reais',
        excerpt:
          'Uma distribuidora lançou a tela de pedidos do dia: 40 milissegundos em teste, 6 segundos em produção para o maior cliente, e o pool de conexões esgotado derrubando as outras telas junto. Por que o N+1 é função dos dados e da latência até o banco e não do código, por isso invisível em teste e em staging, como contar consultas por requisição com AsyncLocalStorage e ler a assinatura dele em pg_stat_statements, como trocar o laço por carregamento em lote com WHERE id = ANY e DISTINCT ON, como resolver o N+1 que nasce em serializadores e resolvers com um carregador por requisição, e como travar a correção com um teste que falha quando a contagem de consultas cresce com o número de linhas.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The N+1 that only shows up in production: the screen that is fast in tests and runs a thousand queries with real data',
        excerpt:
          'A distributor shipped a daily orders screen: 40 milliseconds in tests, 6 seconds in production for the biggest customer, and an exhausted connection pool taking the other screens down with it. Why N+1 is a function of the data and of the latency to the database rather than of the code, which is why it is invisible in tests and staging, how to count queries per request with AsyncLocalStorage and read its signature in pg_stat_statements, how to replace the loop with batch loading using WHERE id = ANY and DISTINCT ON, how to solve the N+1 born in serializers and resolvers with a request-scoped loader, and how to lock the fix in with a test that fails when the query count grows with the number of rows.',
        category: 'Architecture',
      },
      es: {
        title: 'El N+1 que solo aparece en producción: la pantalla rápida en pruebas que hace mil consultas con datos reales',
        excerpt:
          'Una distribuidora lanzó la pantalla de pedidos del día: 40 milisegundos en pruebas, 6 segundos en producción para el cliente más grande, y el pool de conexiones agotado tumbando las demás pantallas con ella. Por qué el N+1 depende de los datos y de la latencia hasta la base de datos y no del código, y por eso es invisible en pruebas y en staging, cómo contar consultas por petición con AsyncLocalStorage y leer su firma en pg_stat_statements, cómo cambiar el bucle por carga por lotes con WHERE id = ANY y DISTINCT ON, cómo resolver el N+1 que nace en serializadores y resolvers con un cargador por petición, y cómo fijar la corrección con una prueba que falla cuando el recuento de consultas crece con el número de filas.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'processar-arquivo-enviado-pelo-usuario-sem-travar-a-api-fila-limite-de-recurso-e-arquivo-malicioso',
    date: '2026-10-07',
    readTime: '17 min',
    keywords: {
      pt: 'processamento de arquivo, upload de arquivo, importacao de planilha, fila, worker, resposta 202, bullmq, limite de memoria, processo filho, bomba de descompressao, zip bomb, zip slip, arquivo malicioso, clamav, quarentena, justica entre clientes, multi-tenant',
      en: 'file processing, file upload, spreadsheet import, queue, worker, 202 accepted, bullmq, memory limit, child process, decompression bomb, zip bomb, zip slip, malicious file, clamav, quarantine, tenant fairness, multi-tenant',
      es: 'procesamiento de archivos, subida de archivos, importacion de hojas de calculo, cola, worker, respuesta 202, bullmq, limite de memoria, proceso hijo, bomba de descompresion, zip bomb, zip slip, archivo malicioso, clamav, cuarentena, equidad entre clientes, multi-tenant',
    },
    content: {
      pt: {
        title: 'Processar arquivo enviado pelo usuário sem travar a API: fila, limite de recurso e arquivo malicioso',
        excerpt:
          'Um sistema contábil viu o p95 de toda a API subir de 180 milissegundos para 14 segundos quando um cliente importou uma planilha de 38 MB, e depois descobriu que um XLSX de 220 KB derrubava qualquer instância. Por que processar o arquivo dentro da requisição entrega ao usuário o controle sobre CPU, memória e tempo do processo que atende todo o sistema, como separar receber de processar com quarentena, fila e resposta 202, como dar ao worker um teto de heap e de tempo em um processo filho e não repetir falhas determinísticas, o que inspecionar antes de abrir um arquivo hostil, como impedir que um cliente ocupe a fila de todos e como provar com testes que esses limites seguram.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Processing user-uploaded files without stalling the API: queues, resource limits and malicious files',
        excerpt:
          'An accounting system watched the p95 of its entire API go from 180 milliseconds to 14 seconds when a customer imported a 38 MB spreadsheet, and later found out that a 220 KB XLSX took down any instance. Why processing the file inside the request hands the user control over the CPU, memory and time of the process that serves the whole system, how to separate receiving from processing with quarantine, a queue and a 202 response, how to give the worker heap and time ceilings in a child process and stop retrying deterministic failures, what to inspect before opening a hostile file, how to stop one customer from taking over everyone\'s queue and how to prove with tests that those limits hold.',
        category: 'Architecture',
      },
      es: {
        title: 'Procesar archivos subidos por el usuario sin bloquear la API: colas, límites de recursos y archivos maliciosos',
        excerpt:
          'Un sistema contable vio cómo el p95 de toda su API pasaba de 180 milisegundos a 14 segundos cuando un cliente importó una hoja de cálculo de 38 MB, y después descubrió que un XLSX de 220 KB tumbaba cualquier instancia. Por qué procesar el archivo dentro de la petición le entrega al usuario el control sobre la CPU, la memoria y el tiempo del proceso que atiende todo el sistema, cómo separar recibir de procesar con cuarentena, cola y respuesta 202, cómo darle al worker un techo de heap y de tiempo en un proceso hijo y no reintentar fallos deterministas, qué inspeccionar antes de abrir un archivo hostil, cómo impedir que un cliente ocupe la cola de todos y cómo demostrar con pruebas que esos límites aguantan.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'soft-delete-que-vaza-registro-apagado-que-volta-a-aparecer-em-consulta-relatorio-e-indice-unico',
    date: '2026-10-05',
    readTime: '16 min',
    keywords: {
      pt: 'soft delete, exclusao logica, deleted_at, indice unico parcial, postgresql, visao atualizavel, row-level security, tabela de arquivo, expurgo de dados, retencao de dados, lgpd, default scope, orm, relatorio de periodo',
      en: 'soft delete, logical deletion, deleted_at, partial unique index, postgresql, updatable view, row-level security, archive table, data purge, data retention, gdpr, default scope, orm, period report',
      es: 'soft delete, borrado logico, deleted_at, indice unico parcial, postgresql, vista actualizable, row-level security, tabla de archivo, purga de datos, retencion de datos, rgpd, default scope, orm, informe de periodo',
    },
    content: {
      pt: {
        title: 'Soft delete que vaza: registro apagado que volta a aparecer em consulta, relatório e índice único',
        excerpt:
          'Uma plataforma de gestão de escalas que cobra por usuário ativo recebeu três chamados no mesmo mês: uma fatura com 212 assentos para 187 usuários ativos, um e-mail já cadastrado ao reconvidar uma funcionária que voltou e um ex-funcionário ainda no autocompletar e no resumo semanal. Por que o soft delete troca uma garantia do banco por uma regra que cada consulta precisa lembrar, como reproduzir o vazamento no relatório, no JOIN e na restrição de unicidade, como devolver a unicidade aos vivos com um índice único parcial, como tirar o filtro da mão de quem escreve a consulta com uma visão e privilégios, o que fazer com filhos, credenciais, busca e relatórios de período, e como expurgar de verdade e provar com um teste que o apagado continua apagado.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Soft delete that leaks: deleted records that show up again in queries, reports and unique indexes',
        excerpt:
          'A shift scheduling platform that bills per active user got three tickets in the same month: an invoice with 212 seats for 187 active users, an email already registered when inviting back an employee who returned, and a former employee still in the autocomplete and the weekly summary. Why soft delete trades a database guarantee for a rule every query has to remember, how to reproduce the leak in the report, the JOIN and the uniqueness constraint, how to give uniqueness back to live rows with a partial unique index, how to take the filter out of the hands of whoever writes the query with a view and privileges, what to do with child rows, credentials, search and period reports, and how to purge for real and prove with a test that deleted stays deleted.',
        category: 'Architecture',
      },
      es: {
        title: 'Soft delete que se filtra: registros borrados que reaparecen en consultas, informes e índices únicos',
        excerpt:
          'Una plataforma de gestión de turnos que cobra por usuario activo recibió tres tickets en el mismo mes: una factura con 212 licencias para 187 usuarios activos, un correo ya registrado al volver a invitar a una empleada que regresó y un exempleado todavía en el autocompletado y en el resumen semanal. Por qué el soft delete cambia una garantía de la base de datos por una regla que cada consulta tiene que recordar, cómo reproducir la fuga en el informe, en el JOIN y en la restricción de unicidad, cómo devolver la unicidad a los vivos con un índice único parcial, cómo quitar el filtro de las manos de quien escribe la consulta con una vista y privilegios, qué hacer con los hijos, las credenciales, la búsqueda y los informes de período, y cómo purgar de verdad y demostrar con una prueba que lo borrado sigue borrado.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'deadlock-em-producao-quando-duas-transacoes-corretas-se-travam-uma-na-outra',
    date: '2026-10-04',
    readTime: '15 min',
    keywords: {
      pt: 'deadlock, deadlock em producao, transacoes, postgresql, 40P01, ordem de locks, select for update, retry de transacao, deadlock_timeout, log_lock_waits, pg_stat_database, concorrencia',
      en: 'deadlock, production deadlock, transactions, postgresql, 40P01, lock ordering, select for update, transaction retry, deadlock_timeout, log_lock_waits, pg_stat_database, concurrency',
      es: 'deadlock, deadlock en produccion, transacciones, postgresql, 40P01, orden de locks, select for update, retry de transacciones, deadlock_timeout, log_lock_waits, pg_stat_database, concurrencia',
    },
    content: {
      pt: {
        title: 'Deadlock em produção: quando duas transações corretas se travam uma na outra',
        excerpt:
          'Uma carteira digital recebia um chamado intermitente de transferência que falhava, e os logs mostravam deadlock detected em 3% das operações no pico e 11% no fechamento do mês, embora cada transferência, testada sozinha, estivesse correta. Por que duas transações corretas formam uma espera circular, o que o Postgres faz ao detectá-la e por que a vítima espera pelo menos um segundo, como reproduzir o problema, por que travar sempre as mesmas linhas na mesma ordem o elimina na raiz, quais construções escondem o ciclo (lotes sem ordem, upsert em lote, chave estrangeira, transação longa com chamada externa), como repetir a transação inteira com limite, backoff e jitter sem duplicar efeitos externos, e como enxergar e provar com log de esperas, contador de deadlocks e um teste de concorrência.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Deadlocks in production: when two correct transactions lock each other up',
        excerpt:
          'A digital wallet got an intermittent ticket about transfers that failed, and the logs showed deadlock detected on 3% of operations at peak and 11% at month end, even though each transfer, tested alone, was correct. Why two correct transactions form a circular wait, what Postgres does when it detects one and why the victim waits at least a second, how to reproduce the problem, why always locking the same rows in the same order removes it at the root, which constructs hide the cycle (unordered batches, bulk upserts, foreign keys, long transactions with an external call), how to retry the whole transaction with a limit, backoff and jitter without duplicating external effects, and how to see and prove it with a lock wait log, a deadlock counter and a concurrency test.',
        category: 'Architecture',
      },
      es: {
        title: 'Deadlock en producción: cuando dos transacciones correctas se bloquean entre sí',
        excerpt:
          'Una billetera digital recibía un ticket intermitente de transferencias que fallaban, y los logs mostraban deadlock detected en el 3% de las operaciones en el pico y el 11% en el cierre de mes, aunque cada transferencia, probada sola, era correcta. Por qué dos transacciones correctas forman una espera circular, qué hace Postgres al detectarla y por qué la víctima espera al menos un segundo, cómo reproducir el problema, por qué bloquear siempre las mismas filas en el mismo orden lo elimina de raíz, qué construcciones esconden el ciclo (lotes sin orden, upsert en lote, clave foránea, transacción larga con llamada externa), cómo repetir la transacción entera con límite, backoff y jitter sin duplicar efectos externos, y cómo verlo y demostrarlo con un log de esperas, un contador de deadlocks y una prueba de concurrencia.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'upload-grande-que-falha-nos-99-envio-retomavel-em-partes-com-url-pre-assinada',
    date: '2026-10-02',
    readTime: '17 min',
    keywords: {
      pt: 'upload grande, upload retomavel, url pre-assinada, multipart upload, s3, envio em partes, retomar upload, listparts, cors s3, ciclo de vida s3, abort incomplete multipart upload, backoff com jitter, playwright, minio',
      en: 'large upload, resumable upload, presigned url, multipart upload, s3, chunked upload, resume upload, listparts, s3 cors, s3 lifecycle, abort incomplete multipart upload, backoff with jitter, playwright, minio',
      es: 'subida grande, subida reanudable, url prefirmada, multipart upload, s3, subida por partes, reanudar subida, listparts, cors s3, ciclo de vida s3, abort incomplete multipart upload, backoff con jitter, playwright, minio',
    },
    content: {
      pt: {
        title: 'Upload grande que falha nos 99%: envio retomável em partes com URL pré-assinada',
        excerpt:
          'Instrutores de uma plataforma de cursos enviavam videoaulas de 2 a 6 GB e 31% das tentativas acima de 2 GB falhavam com a barra parada em 99%, cada nova tentativa recomeçando do zero. Por que a barra chega ao fim antes de o servidor responder e por que a chance de terminar um envio único despenca com a duração, como tirar a API do caminho dos bytes com URLs pré-assinadas, como dividir o arquivo com o multipart upload do S3, como montar no servidor uma sessão de upload com assinatura por parte e conclusão conferida no próprio S3, como o cliente envia em paralelo, tenta de novo com backoff e retoma depois de uma queda de rede ou de uma aba fechada, quais detalhes de CORS, partes órfãs, relógio, credenciais temporárias e validação quebram o fluxo em produção, e como provar com um teste que a retomada funciona.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Large uploads that fail at 99%: resumable multipart uploads with presigned URLs',
        excerpt:
          'Instructors on a course platform uploaded 2 to 6 GB video lessons and 31% of attempts above 2 GB failed with the bar stuck at 99%, every new attempt starting from zero. Why the bar reaches the end before the server answers and why the chance of finishing a single upload collapses with duration, how to take the API out of the byte path with presigned URLs, how to split the file with S3 multipart upload, how to build an upload session on the server with per-part signing and completion verified against S3 itself, how the client uploads in parallel, retries with backoff and resumes after a network drop or a closed tab, which CORS, orphan part, clock, temporary credential and validation details break the flow in production, and how to prove with a test that resuming works.',
        category: 'Architecture',
      },
      es: {
        title: 'Subidas grandes que fallan al 99%: carga reanudable por partes con URL prefirmada',
        excerpt:
          'Los instructores de una plataforma de cursos subían videoclases de 2 a 6 GB y el 31% de los intentos por encima de 2 GB fallaba con la barra detenida en el 99%, y cada nuevo intento empezaba de cero. Por qué la barra llega al final antes de que el servidor responda y por qué la probabilidad de terminar una subida única se desploma con la duración, cómo sacar la API del camino de los bytes con URL prefirmadas, cómo dividir el archivo con el multipart upload de S3, cómo montar en el servidor una sesión de subida con firma por parte y finalización verificada en el propio S3, cómo el cliente sube en paralelo, reintenta con backoff y reanuda después de un corte de red o de una pestaña cerrada, qué detalles de CORS, partes huérfanas, reloj, credenciales temporales y validación rompen el flujo en producción, y cómo demostrar con una prueba que la reanudación funciona.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'exportacao-relatorio-que-derruba-servidor-arquivo-grande-em-streaming-sem-estourar-memoria',
    date: '2026-10-01',
    readTime: '16 min',
    keywords: {
      pt: 'exportacao de relatorio, streaming, memoria, oom, cursor postgresql, pg-query-stream, backpressure, node.js stream pipeline, csv grande, xlsx streaming, exportacao assincrona, upload multipart s3, url pre-assinada',
      en: 'report export, streaming, memory, oom, postgresql cursor, pg-query-stream, backpressure, node.js stream pipeline, large csv, streaming xlsx, asynchronous export, s3 multipart upload, presigned url',
      es: 'exportacion de informes, streaming, memoria, oom, cursor postgresql, pg-query-stream, backpressure, node.js stream pipeline, csv grande, xlsx en streaming, exportacion asincrona, subida multipart s3, url prefirmada',
    },
    content: {
      pt: {
        title: 'Exportação de relatório que derruba o servidor: gerar arquivo grande em streaming sem estourar memória',
        excerpt:
          'A analista do financeiro exportou os pedidos do trimestre, um milhão e oitocentas mil linhas, clicou três vezes porque a tela não respondia e derrubou os três pods da API com OOMKilled, deixando o checkout em 502 por quase quatro minutos. Por que montar o relatório inteiro na memória antes do primeiro byte derruba o processo todo e não só a exportação, como gerar o arquivo em streaming do cursor do banco até o socket do cliente com backpressure e memória constante, como lidar com o cliente que desiste, o erro no meio do download, o CSV que o Excel abre errado, a injeção de fórmula e a transação longa no primário, como escrever XLSX de forma incremental, quando mover a exportação para um job assíncrono com upload multipart e link pré-assinado, e como provar com um teste que a memória não cresce mais com o tamanho do arquivo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The report export that takes the server down: streaming large files without running out of memory',
        excerpt:
          'A finance analyst exported the quarter\'s orders, one million eight hundred thousand rows, clicked three times because the screen did not respond and took down all three API pods with OOMKilled, leaving checkout returning 502 for almost four minutes. Why building the whole report in memory before the first byte takes down the entire process and not just the export, how to stream the file from the database cursor to the client socket with backpressure and constant memory, how to handle the client that gives up, the error in the middle of the download, the CSV that Excel opens incorrectly, formula injection and the long transaction on the primary, how to write XLSX incrementally, when to move the export to an asynchronous job with multipart upload and a presigned link, and how to prove with a test that memory no longer grows with file size.',
        category: 'Architecture',
      },
      es: {
        title: 'Exportación de informes que tumba el servidor: generar archivos grandes en streaming sin agotar la memoria',
        excerpt:
          'Una analista de finanzas exportó los pedidos del trimestre, un millón ochocientas mil filas, hizo clic tres veces porque la pantalla no respondía y tumbó los tres pods de la API con OOMKilled, dejando el checkout en 502 durante casi cuatro minutos. Por qué armar el informe entero en memoria antes del primer byte tumba el proceso completo y no solo la exportación, cómo generar el archivo en streaming desde el cursor de la base de datos hasta el socket del cliente con backpressure y memoria constante, cómo manejar al cliente que se rinde, el error en medio de la descarga, el CSV que Excel abre mal, la inyección de fórmulas y la transacción larga en el primario, cómo escribir XLSX de forma incremental, cuándo mover la exportación a un job asíncrono con subida multipart y enlace prefirmado, y cómo demostrar con una prueba que la memoria ya no crece con el tamaño del archivo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'estoque-negativo-condicao-de-corrida-entre-duas-compras-do-ultimo-item',
    date: '2026-09-30',
    readTime: '17 min',
    keywords: {
      pt: 'estoque negativo, condicao de corrida, venda duplicada, atualizacao perdida, update condicional, select for update, reserva de estoque, expiracao de reserva, deadlock, linha quente, postgresql',
      en: 'negative stock, race condition, overselling, lost update, conditional update, select for update, stock reservation, reservation expiry, deadlock, hot row, postgresql',
      es: 'stock negativo, condicion de carrera, sobreventa, actualizacion perdida, update condicional, select for update, reserva de stock, caducidad de reserva, deadlock, fila caliente, postgresql',
    },
    content: {
      pt: {
        title: 'Estoque negativo: a condição de corrida entre duas compras do último item',
        excerpt:
          'Uma cafeteira em promoção tinha trinta unidades, a campanha saiu para quatrocentos mil clientes e a loja registrou trinta e quatro pedidos pagos em onze minutos, com o saldo em menos quatro e a verificação de estoque exatamente no lugar certo. Por que ler o saldo, decidir na aplicação e gravar depois vende a mesma unidade duas vezes, e por que a variante com ORM esconde a venda a mais com saldo zero, por que nem a transação no isolamento padrão nem o SELECT comum protegem, como fazer a baixa atômica com um UPDATE condicional e restrições CHECK como última linha de defesa, como reservar estoque durante o pagamento com expiração e confirmação idempotente, como evitar deadlock em pedidos com vários itens e quando a linha quente pede fragmentação ou fila, e como provar com um teste de compras simultâneas que a corrida sumiu.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Negative stock: the race condition between two purchases of the last item',
        excerpt:
          'A coffee maker on sale had thirty units, the campaign went out to four hundred thousand customers and the store recorded thirty-four paid orders in eleven minutes, with a balance of minus four and the stock check exactly where it should be. Why reading the balance, deciding in the application and writing later sells the same unit twice, and why the ORM variant hides the oversale behind a zero balance, why neither a transaction at the default isolation level nor a plain SELECT protects you, how to make the decrement atomic with a conditional UPDATE and CHECK constraints as the last line of defense, how to reserve stock during payment with expiry and idempotent confirmation, how to avoid deadlocks in multi-item orders and when a hot row calls for sharding or a queue, and how to prove with a simultaneous purchase test that the race is gone.',
        category: 'Architecture',
      },
      es: {
        title: 'Stock negativo: la condición de carrera entre dos compras del último artículo',
        excerpt:
          'Una cafetera en promoción tenía treinta unidades, la campaña salió a cuatrocientos mil clientes y la tienda registró treinta y cuatro pedidos pagados en once minutos, con el saldo en menos cuatro y la verificación de stock exactamente en el lugar correcto. Por qué leer el saldo, decidir en la aplicación y grabar después vende la misma unidad dos veces, y por qué la variante con ORM esconde la sobreventa detrás de un saldo cero, por qué ni la transacción en el aislamiento por defecto ni el SELECT común te protegen, cómo hacer el descuento atómico con un UPDATE condicional y restricciones CHECK como última línea de defensa, cómo reservar stock durante el pago con caducidad y confirmación idempotente, cómo evitar deadlocks en pedidos con varios artículos y cuándo la fila caliente pide fragmentación o una cola, y cómo demostrar con una prueba de compras simultáneas que la carrera desapareció.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'webhook-de-saida-que-ninguem-confirma-cliente-lento-sem-fila-infinita',
    date: '2026-09-29',
    readTime: '18 min',
    keywords: {
      pt: 'webhook de saida, entrega de webhook, cliente lento, fila por destino, limite de concorrencia, retentativa com backoff, jitter, circuit breaker, fusao de eventos, postgresql skip locked, idade da fila',
      en: 'outbound webhooks, webhook delivery, slow consumer, per-destination queue, concurrency limit, retry with backoff, jitter, circuit breaker, event coalescing, postgresql skip locked, queue age',
      es: 'webhook saliente, entrega de webhooks, cliente lento, cola por destino, limite de concurrencia, reintento con backoff, jitter, circuit breaker, fusion de eventos, postgresql skip locked, antiguedad de la cola',
    },
    content: {
      pt: {
        title: 'Webhook de saída que ninguém confirma: entregar evento a cliente lento sem acumular fila infinita',
        excerpt:
          'O ERP de um único varejista passou a responder em vinte e oito segundos, os dezesseis workers de entrega ficaram presos nele, a fila passou de dois milhões de entregas e mil setecentos e noventa e nove outros clientes começaram a receber eventos com três horas de atraso, sem nenhuma chamada falhar. Por que a lei de Little explica como um destino lento captura a capacidade de todos, qual contrato de confirmação em cinco segundos um webhook de saída precisa publicar e como classificar cada resposta, como montar no PostgreSQL uma fila por destino com limite de concorrência e reserva intercalada, como retentar com recuo exponencial, jitter, Retry-After e prazo de validade, como pausar com sondagem, fundir eventos de estado e desativar destinos abandonados, e por que a idade da entrega pendente mais antiga por destino avisa antes do cliente.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Outbound webhooks nobody acknowledges: delivering events to slow clients without an endless queue',
        excerpt:
          'The ERP of a single retailer started responding in twenty-eight seconds, all sixteen delivery workers got stuck on it, the queue passed two million deliveries and one thousand seven hundred and ninety-nine other customers started receiving events three hours late, without a single call failing. Why Little\'s law explains how one slow destination captures everyone\'s capacity, what five second acknowledgement contract an outbound webhook needs to publish and how to classify each response, how to build a per-destination queue in PostgreSQL with a concurrency limit and interleaved claiming, how to retry with exponential backoff, jitter, Retry-After and an expiry, how to pause with probes, merge state events and disable abandoned destinations, and why the age of the oldest pending delivery per destination warns you before the customer does.',
        category: 'Architecture',
      },
      es: {
        title: 'Webhook saliente que nadie confirma: entregar eventos a clientes lentos sin acumular una cola infinita',
        excerpt:
          'El ERP de un solo minorista empezó a responder en veintiocho segundos, los dieciséis workers de entrega quedaron atrapados en él, la cola superó los dos millones de entregas y otros mil setecientos noventa y nueve clientes empezaron a recibir eventos con tres horas de retraso, sin que fallara ninguna llamada. Por qué la ley de Little explica cómo un destino lento captura la capacidad de todos, qué contrato de confirmación en cinco segundos debe publicar un webhook saliente y cómo clasificar cada respuesta, cómo montar en PostgreSQL una cola por destino con límite de concurrencia y reserva intercalada, cómo reintentar con backoff exponencial, jitter, Retry-After y caducidad, cómo pausar con sondeo, fusionar eventos de estado y desactivar destinos abandonados, y por qué la antigüedad de la entrega pendiente más vieja por destino avisa antes que el cliente.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou',
    date: '2026-09-28',
    readTime: '17 min',
    keywords: {
      pt: 'replica de leitura atrasada, atraso de replicacao, ler o que escreveu, read your writes, leituras monotonicas, lsn, pg_last_wal_replay_lsn, replicacao assincrona, postgresql, heartbeat de replicacao',
      en: 'read replica lag, replication lag, read your writes, monotonic reads, lsn, pg_last_wal_replay_lsn, asynchronous replication, postgresql, replication heartbeat, stale reads',
      es: 'replica de lectura atrasada, retraso de replicacion, leer lo que escribiste, read your writes, lecturas monotonicas, lsn, pg_last_wal_replay_lsn, replicacion asincrona, postgresql, heartbeat de replicacion',
    },
    content: {
      pt: {
        title: 'Réplica de leitura atrasada: quando o usuário salva e não vê o que acabou de salvar',
        excerpt:
          'Na semana em que as leituras passaram para duas réplicas do PostgreSQL, o suporte recebeu trezentos e quarenta chamados de endereço que não salva, pedidos recém-criados abriram em 404 e clientes compraram duas vezes porque o pedido não apareceu, sem que nenhum dado tivesse sido perdido. De onde vem o atraso da réplica e por que rajadas de escrita e consultas longas criam picos de oito a trinta segundos, quais sintomas ele produz que parecem bug de interface, de cache ou de regra de negócio, por que sleep, janela fixa no primário e remote_apply falham ou custam caro, como garantir a leitura da própria escrita com a posição do WAL como token, levado por cookie, sessão ou mensagem de fila, quais leituras precisam ir ao primário e como manter leituras monotônicas entre réplicas, e como medir o atraso real com heartbeat em vez de métricas que mentem com o primário ocioso.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The lagging read replica: when users save and do not see what they just saved',
        excerpt:
          'In the week reads moved to two PostgreSQL replicas, support received three hundred and forty tickets about addresses that would not save, newly created orders opened as a 404 and customers bought twice because the order did not show up, without any data being lost. Where replica lag comes from and why write bursts and long queries create spikes of eight to thirty seconds, which symptoms it produces that look like interface, cache or business rule bugs, why sleeps, a fixed primary window and remote_apply fail or cost too much, how to guarantee reading your own writes with the WAL position as a token, carried by cookie, session or queue message, which reads must go to the primary and how to keep monotonic reads across replicas, and how to measure real lag with a heartbeat instead of metrics that lie when the primary is idle.',
        category: 'Architecture',
      },
      es: {
        title: 'Réplica de lectura atrasada: cuándo el usuario guarda y no ve lo que acaba de guardar',
        excerpt:
          'En la semana en que las lecturas pasaron a dos réplicas de PostgreSQL, soporte recibió trescientos cuarenta tickets de direcciones que no se guardaban, pedidos recién creados abrieron con 404 y clientes compraron dos veces porque el pedido no apareció, sin que se perdiera ningún dato. De dónde viene el retraso de la réplica y por qué las ráfagas de escritura y las consultas largas crean picos de ocho a treinta segundos, qué síntomas produce que parecen bugs de interfaz, de caché o de regla de negocio, por qué el sleep, la ventana fija en el primario y remote_apply fallan o cuestan caro, cómo garantizar la lectura de la propia escritura con la posición del WAL como token, llevado por cookie, sesión o mensaje de cola, qué lecturas deben ir al primario y cómo mantener lecturas monotónicas entre réplicas, y cómo medir el retraso real con un heartbeat en lugar de métricas que mienten cuando el primario está inactivo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada',
    date: '2026-09-27',
    readTime: '17 min',
    keywords: {
      pt: 'autovacuum, tabela inchada, bloat, tuplas mortas, mvcc, horizonte de xmin, idle in transaction, slot de replicacao, pg_repack, postgresql',
      en: 'autovacuum, table bloat, dead tuples, mvcc, xmin horizon, idle in transaction, replication slot, pg_repack, hot update, postgresql',
      es: 'autovacuum, tabla hinchada, bloat, tuplas muertas, mvcc, horizonte de xmin, idle in transaction, slot de replicacion, pg_repack, postgresql',
    },
    content: {
      pt: {
        title: 'Autovacuum que não acompanha: quando a tabela incha e a consulta fica lenta sem mudar nada',
        excerpt:
          'A consulta de entregas pendentes passou de quinze milissegundos para dois segundos e trezentos em três semanas, e a tabela foi de vinte e dois para cento e setenta gigabytes, sem deploy, sem mudança de índice e com o mesmo número de linhas vivas, enquanto o autovacuum rodava cento e quarenta vezes sem remover nada. Por que todo UPDATE e todo DELETE deixam versões mortas no PostgreSQL e por que tabelas de status sem atualização HOT são as mais afetadas, por que o gatilho padrão do autovacuum chega tarde em tabelas grandes e por que o orçamento de I/O dividido entre workers o faz perder a corrida, como identificar a sessão ociosa em transação, o slot abandonado, a réplica ou a transação preparada que segura o horizonte de xmin, como ajustar o autovacuum por tabela com gatilho absoluto e fillfactor, como recuperar o espaço com pg_repack sem janela de manutenção, e quais sinais avisam semanas antes de a consulta ficar lenta.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Autovacuum that cannot keep up: when the table bloats and queries slow down with nothing changed',
        excerpt:
          'The pending deliveries query went from fifteen milliseconds to two point three seconds in three weeks, and the table went from twenty-two to one hundred and seventy gigabytes, with no deploy, no index change and the same number of live rows, while autovacuum ran one hundred and forty times without removing anything. Why every UPDATE and every DELETE leaves dead versions behind in PostgreSQL and why status tables without HOT updates are the most affected, why the default autovacuum trigger arrives late on large tables and why the I/O budget split among workers makes it lose the race, how to identify the session idle in transaction, the abandoned slot, the replica or the prepared transaction holding back the xmin horizon, how to tune autovacuum per table with an absolute trigger and fillfactor, how to reclaim the space with pg_repack without a maintenance window, and which signals warn you weeks before the query gets slow.',
        category: 'Architecture',
      },
      es: {
        title: 'Autovacuum que no da abasto: cuándo la tabla se hincha y la consulta se vuelve lenta sin que nada cambie',
        excerpt:
          'La consulta de entregas pendientes pasó de quince milisegundos a dos segundos y trescientos en tres semanas, y la tabla pasó de veintidós a ciento setenta gigabytes, sin despliegue, sin cambios de índice y con el mismo número de filas vivas, mientras el autovacuum se ejecutaba ciento cuarenta veces sin eliminar nada. Por qué cada UPDATE y cada DELETE dejan versiones muertas en PostgreSQL y por qué las tablas de estado sin actualización HOT son las más afectadas, por qué el umbral por defecto del autovacuum llega tarde en tablas grandes y por qué el presupuesto de I/O repartido entre workers le hace perder la carrera, cómo identificar la sesión inactiva en transacción, el slot abandonado, la réplica o la transacción preparada que retiene el horizonte de xmin, cómo ajustar el autovacuum por tabla con umbral absoluto y fillfactor, cómo recuperar el espacio con pg_repack sin ventana de mantenimiento, y qué señales avisan semanas antes de que la consulta se vuelva lenta.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'job-agendado-que-roda-duas-vezes-exclusao-mutua-distribuida-sem-trava-eterna',
    date: '2026-09-26',
    readTime: '18 min',
    keywords: {
      pt: 'job agendado duplicado, exclusao mutua distribuida, trava distribuida, lease, fencing token, numero de geracao, cron com varias replicas, postgresql, advisory lock, redis set nx, idempotencia de job',
      en: 'duplicate scheduled job, distributed mutual exclusion, distributed lock, lease, fencing token, generation number, cron with multiple replicas, postgresql, advisory lock, redis set nx, job idempotency',
      es: 'job programado duplicado, exclusion mutua distribuida, bloqueo distribuido, lease, fencing token, numero de generacion, cron con varias replicas, postgresql, advisory lock, redis set nx, idempotencia de job',
    },
    content: {
      pt: {
        title: 'Job agendado que roda duas vezes: exclusão mútua distribuída sem trava eterna',
        excerpt:
          'O fechamento de comissões passou a rodar três vezes quando o serviço ganhou três réplicas, e a trava no Redis criada às pressas prendeu o job por nove dias quando um pod morreu no meio da execução. De onde vêm as execuções duplicadas, entre réplicas, deploys, reentregas e recuperação de disparos perdidos, por que a trava sem prazo e a trava com prazo ingênuo falham de formas opostas, como implementar um lease no PostgreSQL com dono, renovação e número de geração, como usar a geração como cerca dentro da transação da escrita para barrar o dono que ficou parado, por que a trava impede concorrência mas não repetição e exige registro de execução por janela, e quais métricas por ausência avisam antes do cliente.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The scheduled job that runs twice: distributed mutual exclusion without a lock held forever',
        excerpt:
          'The commission close started running three times when the service got three replicas, and the Redis lock added in a hurry blocked the job for nine days when a pod died mid-run. Where duplicate runs come from, across replicas, deploys, redeliveries and missed-run recovery, why a lock with no deadline and a lock with a naive deadline fail in opposite ways, how to implement a PostgreSQL lease with owner, renewal and a generation number, how to use the generation as a fence inside the write transaction to stop an owner that stalled, why a lock prevents concurrency but not repetition and needs a run record per window, and which absence metrics warn you before the customer does.',
        category: 'Architecture',
      },
      es: {
        title: 'El job programado que corre dos veces: exclusión mutua distribuida sin un bloqueo eterno',
        excerpt:
          'El cierre de comisiones empezó a correr tres veces cuando el servicio pasó a tres réplicas, y el bloqueo en Redis creado a las apuradas trabó el job durante nueve días cuando un pod murió en medio de la ejecución. De dónde vienen las ejecuciones duplicadas, entre réplicas, despliegues, reentregas y recuperación de disparos perdidos, por qué el bloqueo sin plazo y el bloqueo con plazo ingenuo fallan de formas opuestas, cómo implementar un lease en PostgreSQL con dueño, renovación y número de generación, cómo usar la generación como barrera dentro de la transacción de la escritura para frenar al dueño que quedó detenido, por qué el bloqueo impide la concurrencia pero no la repetición y exige un registro de ejecución por ventana, y qué métricas por ausencia avisan antes que el cliente.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'paginacao-offset-tabela-grande-pagina-500-derruba-banco',
    date: '2026-09-25',
    readTime: '16 min',
    keywords: {
      pt: 'paginacao por offset, paginacao por chave, keyset pagination, cursor opaco, limit offset lento, postgresql, comparacao de linha, indice composto, contagem total cara, exportacao assincrona',
      en: 'offset pagination, keyset pagination, seek method, opaque cursor, slow limit offset, postgresql, row comparison, composite index, expensive total count, asynchronous export',
      es: 'paginacion por offset, paginacion por clave, keyset pagination, cursor opaco, limit offset lento, postgresql, comparacion de fila, indice compuesto, conteo total caro, exportacion asincrona',
    },
    content: {
      pt: {
        title: 'Paginação por offset em tabela grande: quando a página 500 derruba o banco',
        excerpt:
          'A listagem que respondia em quarenta milissegundos levou o banco a noventa e cinco por cento de CPU quando um script de exportação chegou à página quatro mil, lendo e descartando duzentas mil linhas para devolver cinquenta. Por que o custo do OFFSET cresce com a profundidade e nenhum índice resolve isso, quais defeitos ele esconde além da lentidão, como itens pulados e duplicados e cache contaminado, como funciona a paginação por chave com desempate único, comparação de linha e índice na mesma ordem, como expor um cursor opaco e assinado que não perde microssegundos entre PostgreSQL e JavaScript, como migrar clientes e telas que dependem de número de página com um teto de profundidade, e quando o OFFSET ainda é a escolha certa.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Offset pagination on a large table: when page 500 takes down the database',
        excerpt:
          'The listing that answered in forty milliseconds pushed the database to ninety-five percent CPU when an export script reached page four thousand, reading and discarding two hundred thousand rows to return fifty. Why OFFSET cost grows with depth and no index fixes it, which defects it hides besides slowness, such as skipped and duplicated items and a polluted cache, how keyset pagination works with a unique tiebreaker, a row comparison and an index in the same order, how to expose an opaque, signed cursor that does not lose microseconds between PostgreSQL and JavaScript, how to migrate clients and screens that depend on page numbers with a depth ceiling, and when OFFSET is still the right choice.',
        category: 'Architecture',
      },
      es: {
        title: 'Paginación por offset en una tabla grande: cuándo la página 500 tumba la base de datos',
        excerpt:
          'El listado que respondía en cuarenta milisegundos llevó la base al noventa y cinco por ciento de CPU cuando un script de exportación llegó a la página cuatro mil, leyendo y descartando doscientas mil filas para devolver cincuenta. Por qué el costo del OFFSET crece con la profundidad y ningún índice lo resuelve, qué defectos esconde además de la lentitud, como elementos saltados y duplicados y caché contaminada, cómo funciona la paginación por clave con desempate único, comparación de fila e índice en el mismo orden, cómo exponer un cursor opaco y firmado que no pierde microsegundos entre PostgreSQL y JavaScript, cómo migrar clientes y pantallas que dependen del número de página con un techo de profundidad, y cuándo el OFFSET sigue siendo la opción correcta.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'migracao-autenticacao-sem-deslogar-todo-mundo-trocar-esquema-token-producao',
    date: '2026-09-24',
    readTime: '19 min',
    keywords: {
      pt: 'migracao de autenticacao, troca de esquema de token, jwt, token de renovacao, confusao de algoritmo, validador duplo, expandir e contrair, deslogamento em massa, rotacao de chave, kid',
      en: 'authentication migration, token scheme swap, jwt, refresh token, algorithm confusion, dual validator, expand and contract, mass logout, key rotation, kid',
      es: 'migracion de autenticacion, cambio de esquema de token, jwt, token de renovacion, confusion de algoritmo, validador doble, expandir y contraer, desconexion masiva, rotacion de claves, kid',
    },
    content: {
      pt: {
        title: 'Migração de autenticação sem deslogar todo mundo: trocar o esquema de token em produção',
        excerpt:
          'O deploy trocou o token de trinta dias assinado com segredo compartilhado por um par moderno de acesso curto e renovação rotativa, e em quarenta minutos um milhão e quatrocentas mil sessões viraram 401, o login subiu trinta vezes e o serviço de autenticação caiu sob o custo do hash de senha, sem que o rollback resolvesse. Por que trocar o esquema de token é migrar estado que mora em navegadores, aplicativos e integrações que você não controla, qual ordem de deploy entre validação e emissão permite voltar atrás sem deslogar ninguém, como escrever um validador que aceita os dois formatos sem abrir a brecha de confusão de algoritmo, como converter o token antigo no próximo contato sem que abas concorrentes derrubem a sessão uma da outra, quais dependências escondidas no cliente quebram com um token maior ou diferente, e quais indicadores dizem quando é seguro desligar o caminho legado.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Auth migration without logging everyone out: swapping the token scheme in production',
        excerpt:
          'The deploy replaced the thirty day token signed with a shared secret with a modern pair of short access and rotating refresh tokens, and within forty minutes one million four hundred thousand sessions turned into 401s, logins rose thirtyfold and the authentication service went down under the cost of password hashing, with a rollback that did not help. Why swapping the token scheme means migrating state that lives in browsers, apps and integrations you do not control, which deploy order between validation and issuance lets you roll back without logging anyone out, how to write a validator that accepts both formats without opening the algorithm confusion hole, how to convert the old token on next contact without concurrent tabs killing each other\'s session, which hidden client dependencies break with a larger or different token, and which indicators tell you when it is safe to turn the legacy path off.',
        category: 'Architecture',
      },
      es: {
        title: 'Migración de autenticación sin desconectar a nadie: cambiar el esquema de token en producción',
        excerpt:
          'El despliegue reemplazó el token de treinta días firmado con secreto compartido por un par moderno de acceso corto y renovación rotativa, y en cuarenta minutos un millón cuatrocientas mil sesiones se convirtieron en 401, los inicios de sesión se multiplicaron por treinta y el servicio de autenticación cayó bajo el costo del hash de contraseñas, sin que el rollback lo resolviera. Por qué cambiar el esquema de token es migrar estado que vive en navegadores, aplicaciones e integraciones que no controlas, qué orden de despliegue entre validación y emisión permite volver atrás sin desconectar a nadie, cómo escribir un validador que acepte los dos formatos sin abrir la brecha de confusión de algoritmo, cómo convertir el token antiguo en el siguiente contacto sin que pestañas concurrentes se tiren la sesión entre sí, qué dependencias ocultas en el cliente se rompen con un token más grande o distinto, y qué indicadores dicen cuándo es seguro apagar el camino heredado.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'retentativa-sem-teto-cliente-insistente-vira-proprio-ataque',
    date: '2026-09-23',
    readTime: '17 min',
    keywords: {
      pt: 'retentativa sem teto, tempestade de retry, retry-after, controle de admissao, descarte de carga, impressao digital de requisicao, espera exponencial com variacao, fila offline, sdk de cliente, recuperacao de incidente',
      en: 'unbounded retries, retry storm, retry-after, admission control, load shedding, request fingerprint, exponential backoff with jitter, offline queue, client sdk, incident recovery',
      es: 'reintentos sin techo, tormenta de reintentos, retry-after, control de admision, descarte de carga, huella de peticion, espera exponencial con variacion, cola offline, sdk de cliente, recuperacion de incidentes',
    },
    content: {
      pt: {
        title: 'Retentativa sem teto: quando o cliente insistente vira o próprio ataque',
        excerpt:
          'A dependência ficou fora doze minutos e o serviço levou três horas para voltar, recebendo nove vezes o tráfego normal sem nenhum atacante: oitenta e cinco por cento eram clientes legítimos repetindo pedidos que tinham falhado. Por que a retentativa sem teto de clientes que você não controla transforma uma queda curta em uma longa e mantém o serviço caído com a carga produzida pela própria queda, de onde vem a insistência que ninguém escolheu e por que camadas que repetem se multiplicam em vez de se somar, como enxergar a repetição do lado do servidor com impressão digital da requisição quando o cliente não avisa, qual contrato de resposta com Retry-After espalhado por cliente e campo explícito de repetível ensina o cliente a parar, como reservar capacidade para pedidos originais e descartar tentativas primeiro quando a capacidade acaba, e o que corrigir na origem quando o cliente insistente é o seu próprio aplicativo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Retries with no ceiling: when the insistent client becomes the attack',
        excerpt:
          'The dependency was down for twelve minutes and the service took three hours to come back, receiving nine times its normal traffic with no attacker at all: eighty-five percent was legitimate clients repeating requests that had failed. Why unbounded retries from clients you do not control turn a short outage into a long one and keep the service down with load produced by the outage itself, where the insistence nobody chose comes from and why layers that retry multiply instead of adding up, how to see repetition on the server side with a request fingerprint when the client does not say it is retrying, which response contract with a per client spread Retry-After and an explicit retryable field teaches the client to stop, how to reserve capacity for original requests and shed retries first when capacity runs out, and what to fix at the source when the insistent client is your own app.',
        category: 'Architecture',
      },
      es: {
        title: 'Reintentos sin techo: cuándo el cliente insistente se convierte en el ataque',
        excerpt:
          'La dependencia estuvo caída doce minutos y el servicio tardó tres horas en volver, recibiendo nueve veces el tráfico normal sin ningún atacante: el ochenta y cinco por ciento eran clientes legítimos repitiendo peticiones que habían fallado. Por qué el reintento sin techo de clientes que no controlas convierte una caída corta en una larga y mantiene el servicio caído con la carga que produce la propia caída, de dónde viene la insistencia que nadie eligió y por qué las capas que reintentan se multiplican en lugar de sumarse, cómo ver la repetición del lado del servidor con una huella de la petición cuando el cliente no avisa, qué contrato de respuesta con Retry-After repartido por cliente y un campo explícito de reintentable le enseña al cliente a detenerse, cómo reservar capacidad para las peticiones originales y descartar primero los reintentos cuando se acaba la capacidad, y qué corregir en el origen cuando el cliente insistente es tu propia aplicación.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'chave-estrangeira-sem-indice-exclusao-que-trava-tabela-inteira',
    date: '2026-09-22',
    readTime: '17 min',
    keywords: {
      pt: 'chave estrangeira sem indice, exclusao lenta, bloqueio de tabela, varredura sequencial, on delete cascade, create index concurrently, indice invalido, fila de bloqueios, expurgo em lotes, postgresql',
      en: 'foreign key without index, slow delete, table lock, sequential scan, on delete cascade, create index concurrently, invalid index, lock queue, batched purge, postgresql',
      es: 'clave foranea sin indice, borrado lento, bloqueo de tabla, escaneo secuencial, on delete cascade, create index concurrently, indice invalido, cola de bloqueos, purga por lotes, postgresql',
    },
    content: {
      pt: {
        title: 'Chave estrangeira sem índice: a exclusão que trava a tabela inteira',
        excerpt:
          'O expurgo diário de pedidos cancelados sempre levou três minutos e numa terça-feira levou cinquenta e três, e um deploy rotineiro que adicionava uma coluna derrubou o checkout por dezoito minutos sem que o job ou a consulta tivessem mudado. Por que excluir uma linha no pai obriga o banco a varrer a tabela filha inteira quando a coluna da chave estrangeira não tem índice, por que o custo é o produto do volume de exclusões pelo tamanho da filha e nunca aparece em homologação, por que até excluir um pai sem nenhum filho custa a varredura completa, como uma transação longa somada a um comando de esquema na fila de bloqueios congela todo acesso à tabela, como ler as linhas de gatilho do EXPLAIN ANALYZE e a cadeia de bloqueios para fechar o diagnóstico, qual consulta de catálogo lista todas as chaves estrangeiras sem índice útil, como criar o índice de forma concorrente sem cair na armadilha do índice inválido, e quando dispensar o índice é legítimo desde que a exceção fique registrada e verificada no CI.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Foreign key without an index: the delete that locks the whole table',
        excerpt:
          'The daily purge of cancelled orders always took three minutes and one Tuesday it took fifty-three, and a routine deploy that added a column took checkout down for eighteen minutes with neither the job nor the query having changed. Why deleting one row in the parent forces the database to scan the entire child table when the foreign key column has no index, why the cost is the product of the delete volume and the child size and never shows up in staging, why even deleting a parent with no children costs the full scan, how a long transaction plus a schema change in the lock queue freezes all access to the table, how to read the EXPLAIN ANALYZE trigger lines and the blocking chain to close the diagnosis, which catalog query lists every foreign key without a usable index, how to build the index concurrently without falling into the invalid index trap, and when skipping the index is legitimate as long as the exception is recorded and checked in CI.',
        category: 'Architecture',
      },
      es: {
        title: 'Clave foránea sin índice: el borrado que bloquea la tabla entera',
        excerpt:
          'La purga diaria de pedidos cancelados siempre tardaba tres minutos y un martes tardó cincuenta y tres, y un despliegue rutinario que añadía una columna tumbó el checkout durante dieciocho minutos sin que el job ni la consulta hubieran cambiado. Por qué borrar una fila en el padre obliga a la base a recorrer la tabla hija entera cuando la columna de la clave foránea no tiene índice, por qué el costo es el producto del volumen de borrados por el tamaño de la hija y nunca aparece en preproducción, por qué incluso borrar un padre sin ningún hijo cuesta el escaneo completo, cómo una transacción larga sumada a un cambio de esquema en la cola de bloqueos congela todo acceso a la tabla, cómo leer las líneas de disparador del EXPLAIN ANALYZE y la cadena de bloqueos para cerrar el diagnóstico, qué consulta de catálogo lista todas las claves foráneas sin índice útil, cómo crear el índice de forma concurrente sin caer en la trampa del índice inválido, y cuándo omitir el índice es legítimo siempre que la excepción quede registrada y verificada en el CI.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'limite-tamanho-payload-quando-requisicao-legitima-passa-a-ser-recusada',
    date: '2026-09-21',
    readTime: '18 min',
    keywords: {
      pt: 'limite de tamanho de payload, erro 413, corpo da requisicao, limite efetivo, proxy reverso, bomba de descompressao, teto de memoria, envio em duas etapas, contrato de api, descoberta de limites',
      en: 'payload size limit, 413 error, request body, effective limit, reverse proxy, decompression bomb, memory ceiling, two step upload, api contract, limits discovery',
      es: 'limite de tamano de payload, error 413, cuerpo de la peticion, limite efectivo, proxy inverso, bomba de descompresion, techo de memoria, envio en dos pasos, contrato de api, descubrimiento de limites',
    },
    content: {
      pt: {
        title: 'Limite de tamanho de payload: quando a requisição legítima passa a ser recusada',
        excerpt:
          'O parceiro integrou em janeiro, rodou nove meses sem um único erro e na terça-feira passou a receber recusa em uma requisição a cada cem, sem que o cliente ou o servidor tivessem mudado. Por que o limite efetivo é o menor de uma cadeia de quatro ou cinco camadas e por que o valor que está no seu código quase nunca é o que decide, por que a recusa por tamanho é o erro mais pobre em informação de toda a família e por que ela some do log da aplicação justo quando o suporte mais precisa dela, qual é a diferença entre o limite que protege memória e o que protege tempo de ocupação e por que confundir os dois deixa uma brecha aberta, por que aumentar o número é a correção errada na maioria dos casos e como derivar da memória da instância o teto que ela realmente sustenta, como transformar um teto invisível em contrato publicado que o cliente consulta antes de enviar e anuncia proximidade antes da primeira falha, e quais cinco verificações separam crescimento legítimo de defeito de montagem em poucos minutos.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Payload size limits: when the legitimate request starts getting refused',
        excerpt:
          'The partner integrated in January, ran nine months without a single error and last Tuesday started getting refusals on one request out of a hundred, with neither the client nor the server having changed. Why the effective limit is the smallest of a chain of four or five layers and why the value in your code is almost never the one that decides, why size refusal is the least informative error of the whole family and why it disappears from the application log exactly when support needs it most, what the difference is between the limit that protects memory and the one that protects occupancy time and why confusing the two leaves a gap open, why raising the number is the wrong fix in most cases and how to derive from instance memory the ceiling it actually sustains, how to turn an invisible ceiling into a published contract the client queries before sending and that announces proximity before the first failure, and which five checks separate legitimate growth from an assembly defect in a few minutes.',
        category: 'Architecture',
      },
      es: {
        title: 'Límite de tamaño del payload: cuándo la petición legítima empieza a ser rechazada',
        excerpt:
          'El socio integró en enero, funcionó nueve meses sin un solo error y el martes pasado empezó a recibir rechazos en una petición de cada cien, sin que el cliente ni el servidor hubieran cambiado. Por qué el límite efectivo es el menor de una cadena de cuatro o cinco capas y por qué el valor que está en tu código casi nunca es el que decide, por qué el rechazo por tamaño es el error más pobre en información de toda la familia y por qué desaparece del registro de la aplicación justo cuando el soporte más lo necesita, cuál es la diferencia entre el límite que protege memoria y el que protege tiempo de ocupación y por qué confundirlos deja una brecha abierta, por qué subir el número es la corrección equivocada en la mayoría de los casos y cómo derivar de la memoria de la instancia el techo que realmente sostiene, cómo convertir un techo invisible en un contrato publicado que el cliente consulta antes de enviar y que anuncia proximidad antes del primer fallo, y qué cinco verificaciones separan crecimiento legítimo de defecto de montaje en pocos minutos.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'fuso-horario-que-corrompe-relatorio-fechamento-do-mes-nao-bate-entre-regioes',
    date: '2026-09-21',
    readTime: '18 min',
    keywords: {
      pt: 'fuso horario em relatorio, fechamento mensal, competencia contabil, data civil, instante absoluto, horario de verao, timestamptz, intervalo meio aberto, agregacao por periodo, base de fusos',
      en: 'time zone in reports, monthly close, accounting period, civil date, absolute instant, daylight saving, timestamptz, half open interval, period aggregation, time zone database',
      es: 'zona horaria en informes, cierre mensual, periodo contable, fecha civil, instante absoluto, horario de verano, timestamptz, intervalo semiabierto, agregacion por periodo, base de zonas horarias',
    },
    content: {
      pt: {
        title: 'Fuso horário que corrompe relatório: por que o fechamento do mês não bate entre regiões',
        excerpt:
          'O financeiro fechou setembro com quatro milhões e duzentos, o time de dados reportou quatro milhões e cento e oitenta e sete, e a diferença de treze mil voltou em outubro com outro valor. Ninguém errou conta: os dois somaram as mesmas linhas com duas definições diferentes do que é setembro. Por que o problema de fuso não é conversão de exibição e sim definição de intervalo e por que trocar o fuso do recorte muda o total enquanto trocar o de exibição não muda nada, por que guardar tudo em UTC resolve a metade do armazenamento e cria a metade do relatório, o que é a janela de ambiguidade em que a mesma venda pertence a dois meses ao mesmo tempo e por que ela explode justamente no mês da campanha, qual é a diferença entre instante e data civil e por que misturar os dois tipos na mesma coluna é a causa raiz que nenhuma correção de consulta resolve, por que o horário de verão faz um dia ter vinte e três ou vinte e cinco horas mesmo em país que suspendeu a prática, como escrever a consulta de fechamento com fuso explícito e intervalo meio aberto sem derrubar o índice, e quais cinco verificações detectam a corrupção antes de o número chegar ao financeiro.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The time zone that corrupts the report: why month end does not reconcile across regions',
        excerpt:
          'Finance closed September at four million two hundred thousand, the data team reported four million one hundred eighty-seven thousand, and the thirteen thousand gap came back in October with a different value. Nobody miscalculated: both summed the same rows under two different definitions of what September is. Why a time zone problem is not display conversion but interval definition and why changing the boundary zone changes the total while changing the display zone changes nothing, why storing everything in UTC solves the storage half and creates the reporting half, what the ambiguity window is in which one sale belongs to two months at once and why it explodes precisely in the campaign month, what the difference is between an instant and a civil date and why mixing both types in one column is the root cause no query fix resolves, why daylight saving makes a day twenty-three or twenty-five hours long even in a country that suspended the practice, how to write the closing query with an explicit zone and a half open interval without disabling the index, and which five checks catch the corruption before the number reaches finance.',
        category: 'Architecture',
      },
      es: {
        title: 'La zona horaria que corrompe el informe: por qué el cierre de mes no cuadra entre regiones',
        excerpt:
          'Finanzas cerró septiembre con cuatro millones doscientos mil, el equipo de datos reportó cuatro millones ciento ochenta y siete mil, y la diferencia de trece mil volvió en octubre con otro valor. Nadie se equivocó en la cuenta: los dos sumaron las mismas filas con dos definiciones distintas de qué es septiembre. Por qué el problema de zona horaria no es conversión de visualización sino definición de intervalo y por qué cambiar la zona del recorte cambia el total mientras cambiar la de visualización no cambia nada, por qué guardar todo en UTC resuelve la mitad del almacenamiento y crea la mitad del informe, qué es la ventana de ambigüedad en la que la misma venta pertenece a dos meses a la vez y por qué explota justo en el mes de la campaña, cuál es la diferencia entre instante y fecha civil y por qué mezclar los dos tipos en la misma columna es la causa raíz que ninguna corrección de consulta resuelve, por qué el horario de verano hace que un día tenga veintitrés o veinticinco horas incluso en un país que suspendió la práctica, cómo escribir la consulta de cierre con zona explícita e intervalo semiabierto sin deshabilitar el índice, y qué cinco verificaciones detectan la corrupción antes de que el número llegue a finanzas.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'migracao-indice-busca-sem-janela-trocar-motor-com-consulta-ligada',
    date: '2026-09-19',
    readTime: '18 min',
    keywords: {
      pt: 'migracao de indice de busca, reindexacao sem janela, escrita dupla, leitura sombra, relevancia de busca, analisador de texto, carga historica, fila de reparo, sobreposicao no topo, troca de motor de busca',
      en: 'search index migration, zero downtime reindex, dual write, shadow read, search relevance, text analyzer, historical backfill, repair queue, top overlap, search engine swap',
      es: 'migracion de indice de busqueda, reindexacion sin ventana, escritura doble, lectura en sombra, relevancia de busqueda, analizador de texto, carga historica, cola de reparacion, solapamiento en el tope, cambio de motor de busqueda',
    },
    content: {
      pt: {
        title: 'Migração de índice de busca sem janela: trocar o motor com consulta ligada',
        excerpt:
          'A reindexação começou às nove da noite com promessa de duas horas e às seis da manhã ainda faltavam quarenta por cento do catálogo. Apontaram a busca para o índice novo mesmo assim, a busca por tênis branco devolveu trezentos resultados em vez de onze mil, e ninguém percebeu por três horas porque a página não deu erro nenhum. Por que a troca de motor de busca falha em silêncio de um jeito que a troca de banco não tem e por que o painel de erros fica verde durante o incidente inteiro, como o índice paralelo mais a repetição de escrita eliminam a janela de manutenção e por que ligar a escrita antes da carga histórica é a inversão que resolve, por que a verificação por contagem de documentos aprova índice quebrado em cinco dos seis defeitos possíveis e qual comparação a substitui, por que a leitura sombra mede concordância e não qualidade e o que isso significa quando o objetivo era justamente mudar a relevância, qual sequência de sete etapas troca o motor com a consulta ligada e reverte em qualquer ponto, e quais cinco indicadores autorizam desligar o índice antigo sem quebrar a importação mensal que ninguém inventariou.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Search index migration with no window: swapping the engine with queries running',
        excerpt:
          'The reindex started at nine in the evening promising two hours, and by six in the morning forty percent of the catalog was still missing. They pointed search at the new index anyway, a search for white sneakers returned three hundred results instead of eleven thousand, and nobody noticed for three hours because the page threw no error at all. Why swapping a search engine fails silently in a way a database swap does not and why the error dashboard stays green through the entire incident, how a parallel index plus write replication remove the maintenance window and why turning writes on before the historical load is the inversion that solves it, why document count validation approves a broken index in five of the six possible defects and which comparison replaces it, why shadow reads measure agreement rather than quality and what that means when changing relevance was the whole point, which seven stage sequence swaps the engine with queries running and reverts at any point, and which five indicators authorize switching the old index off without breaking the monthly import nobody inventoried.',
        category: 'Architecture',
      },
      es: {
        title: 'Migración del índice de búsqueda sin ventana: cambiar el motor con consultas activas',
        excerpt:
          'La reindexación empezó a las nueve de la noche con la promesa de dos horas y a las seis de la mañana todavía faltaba el cuarenta por ciento del catálogo. Apuntaron la búsqueda al índice nuevo de todos modos, la búsqueda de zapatillas blancas devolvió trescientos resultados en lugar de once mil, y nadie lo notó durante tres horas porque la página no dio ningún error. Por qué el cambio de motor de búsqueda falla en silencio de una forma que el cambio de base de datos no tiene y por qué el panel de errores sigue en verde durante el incidente entero, cómo el índice paralelo más la replicación de escritura eliminan la ventana de mantenimiento y por qué activar la escritura antes de la carga histórica es la inversión que lo resuelve, por qué la validación por conteo de documentos aprueba un índice roto en cinco de los seis defectos posibles y qué comparación la sustituye, por qué la lectura en sombra mide concordancia y no calidad y qué significa eso cuando el objetivo era justamente cambiar la relevancia, qué secuencia de siete etapas cambia el motor con las consultas activas y revierte en cualquier punto, y qué cinco indicadores autorizan apagar el índice antiguo sin romper la importación mensual que nadie inventarió.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'teste-de-carga-que-mente-ensaio-passa-e-producao-cai-no-mesmo-volume',
    date: '2026-09-18',
    readTime: '18 min',
    keywords: {
      pt: 'teste de carga, omissao coordenada, laco aberto, laco fechado, ponto de saturacao, chegada de poisson, ensaio de resistencia, ensaio de rajada, percentil de latencia, vazao util',
      en: 'load testing, coordinated omission, open loop, closed loop, saturation point, poisson arrival, soak test, burst test, latency percentile, useful throughput',
      es: 'prueba de carga, omision coordinada, lazo abierto, lazo cerrado, punto de saturacion, llegada de poisson, ensayo de resistencia, ensayo de rafaga, percentil de latencia, rendimiento util',
    },
    content: {
      pt: {
        title: 'Teste de carga que mente: por que o ensaio passa e a produção cai no mesmo volume',
        excerpt:
          'O relatório aprovou mil requisições por segundo com mediana de quarenta e dois milissegundos e nenhum erro, e três dias depois o serviço quebrou com novecentas. Ninguém mentiu: o ensaio realmente passou naquele volume, e volume é a variável menos importante de um teste de carga. Por que o gerador de laço fechado reduz a pressão exatamente quando o serviço degrada e por isso nunca encontra o ponto de ruptura, o que é omissão coordenada e por que ela apaga do relatório justamente as piores medições, quais seis diferenças entre ensaio e produção transformam o mesmo número em resultados opostos, por que o intervalo constante remove a formação de fila que se quer medir e como o intervalo exponencial a devolve em três linhas, por que cinco minutos de duração são curtos demais para qualquer vazamento e quais quatro formatos de ensaio respondem a perguntas diferentes, qual critério de aprovação substitui o limiar de latência que todo mundo usa, e qual é a sequência de seis passos que transforma um relatório decorativo em evidência utilizável.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The load test that lies: why the rehearsal passes and production falls at the same volume',
        excerpt:
          'The report approved one thousand requests per second with a median of forty two milliseconds and no errors, and three days later the service broke at nine hundred. Nobody lied: the rehearsal really did pass at that volume, and volume is the least important variable in a load test. Why a closed loop generator lowers pressure exactly when the service degrades and therefore never finds the breaking point, what coordinated omission is and why it erases precisely the worst measurements from the report, which six differences between rehearsal and production turn the same number into opposite outcomes, why a constant interval removes the very queue formation you want to measure and how an exponential interval restores it in three lines, why five minutes of duration is far too short for any leak and which four rehearsal shapes answer different questions, which approval criterion replaces the latency threshold everyone uses, and what the six step sequence is that turns a decorative report into usable evidence.',
        category: 'Architecture',
      },
      es: {
        title: 'La prueba de carga que miente: por qué el ensayo pasa y la producción cae con el mismo volumen',
        excerpt:
          'El informe aprobó mil peticiones por segundo con mediana de cuarenta y dos milisegundos y ningún error, y tres días después el servicio se rompió con novecientas. Nadie mintió: el ensayo realmente pasó con ese volumen, y el volumen es la variable menos importante de una prueba de carga. Por qué el generador de lazo cerrado reduce la presión justo cuando el servicio se degrada y por eso nunca encuentra el punto de ruptura, qué es la omisión coordinada y por qué borra del informe precisamente las peores mediciones, qué seis diferencias entre ensayo y producción convierten el mismo número en resultados opuestos, por qué el intervalo constante elimina la formación de cola que se quiere medir y cómo el intervalo exponencial la devuelve en tres líneas, por qué cinco minutos de duración son demasiado poco para cualquier fuga y qué cuatro formatos de ensayo responden preguntas distintas, qué criterio de aprobación sustituye al umbral de latencia que todo el mundo usa, y cuál es la secuencia de seis pasos que convierte un informe decorativo en evidencia utilizable.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'compactacao-log-eventos-reduzir-armazenamento-sem-perder-reprocessamento',
    date: '2026-09-17',
    readTime: '18 min',
    keywords: {
      pt: 'compactacao de log, log compaction, retencao por tempo, lapide, tombstone, topico compactado, reprocessamento de eventos, chave do evento, arquivamento frio, event sourcing',
      en: 'log compaction, time based retention, tombstone, compacted topic, event reprocessing, event key, cold archive, event sourcing, retention policy, kafka compaction',
      es: 'compactacion de log, log compaction, retencion por tiempo, lapida, tombstone, topico compactado, reprocesamiento de eventos, clave del evento, archivado frio, event sourcing',
    },
    content: {
      pt: {
        title: 'Compactação de log de eventos: reduzir armazenamento sem perder a capacidade de reprocessar',
        excerpt:
          'O tópico saiu de quatrocentos gigabytes para dois terabytes em sete meses, alguém reduziu a retenção de trinta dias para sete numa sexta-feira, e na terça o serviço de recomendação não conseguiu mais reconstruir o próprio estado porque os eventos que precisava tinham vinte e dois dias. Por que retenção por tempo e compactação por chave resolvem problemas opostos e por que trocar uma pela outra é o erro mais caro dessa área, o que a compactação realmente garante e por que o resultado de um reprocessamento deixa de ser determinístico entre execuções, por que a lápide é o único jeito de apagar uma chave e por que ela tem prazo de validade que transforma exclusão registrada em exclusão não comprovada, como calcular a economia real antes de ligar qualquer coisa e por que abaixo de três eventos por chave a compactação custa mais do que devolve, por que a escolha da chave deixa de ser detalhe de particionamento e vira decisão irreversível de granularidade, qual é a topologia de dois tópicos mais arquivamento frio que preserva auditoria e reprocessamento ao mesmo tempo, e quais cinco indicadores mostram que a compactação parou de funcionar antes de o disco encher.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Event log compaction: shrinking storage without losing the ability to reprocess',
        excerpt:
          'The topic went from four hundred gigabytes to two terabytes in seven months, someone cut retention from thirty days to seven on a Friday, and by Tuesday the recommendation service could no longer rebuild its own state because the events it needed were twenty two days old. Why time based retention and key based compaction solve opposite problems and why swapping one for the other is the most expensive mistake in this area, what compaction actually guarantees and why the result of a reprocessing run stops being deterministic across executions, why the tombstone is the only way to erase a key and why its expiry turns a recorded deletion into an unproven one, how to compute the real saving before turning anything on and why below three events per key compaction costs more than it returns, why the key choice stops being a partitioning detail and becomes an irreversible granularity decision, what the two topic plus cold archive topology that preserves audit and reprocessing at the same time looks like, and which five indicators show that compaction stopped working before the disk fills up.',
        category: 'Architecture',
      },
      es: {
        title: 'Compactación del log de eventos: reducir almacenamiento sin perder la capacidad de reprocesar',
        excerpt:
          'El tópico pasó de cuatrocientos gigabytes a dos terabytes en siete meses, alguien redujo la retención de treinta días a siete un viernes, y el martes el servicio de recomendación ya no logró reconstruir su propio estado porque los eventos que necesitaba tenían veintidós días. Por qué la retención por tiempo y la compactación por clave resuelven problemas opuestos y por qué cambiar una por la otra es el error más caro de esta área, qué garantiza realmente la compactación y por qué el resultado de un reprocesamiento deja de ser determinista entre ejecuciones, por qué la lápida es la única forma de borrar una clave y por qué su caducidad convierte un borrado registrado en uno no comprobado, cómo calcular el ahorro real antes de activar nada y por qué por debajo de tres eventos por clave la compactación cuesta más de lo que devuelve, por qué la elección de la clave deja de ser un detalle de particionado y se vuelve una decisión irreversible de granularidad, cuál es la topología de dos tópicos más archivado frío que preserva auditoría y reprocesamiento al mismo tiempo, y qué cinco indicadores muestran que la compactación dejó de funcionar antes de que el disco se llene.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'esgotamento-porta-efemera-servidor-para-de-abrir-conexao-de-saida',
    date: '2026-09-16',
    readTime: '18 min',
    keywords: {
      pt: 'esgotamento de porta efemera, porta efemera, time wait, conexao de saida, cannot assign requested address, tupla de quatro elementos, keep alive, reuso de conexao, tcp tw reuse, faixa de portas locais',
      en: 'ephemeral port exhaustion, ephemeral ports, time wait, outbound connection, cannot assign requested address, four tuple, keep alive, connection reuse, tcp tw reuse, local port range',
      es: 'agotamiento de puertos efimeros, puerto efimero, time wait, conexion de salida, cannot assign requested address, tupla de cuatro elementos, keep alive, reutilizacion de conexion, tcp tw reuse, rango de puertos locales',
    },
    content: {
      pt: {
        title: 'Esgotamento de porta efêmera: quando o servidor para de abrir conexão de saída',
        excerpt:
          'O serviço parou de abrir conexão às onze e vinte de uma terça comum, sem pico de tráfego, sem deploy e com o banco respondendo em dois milissegundos. O reinício resolveu por quarenta minutos e o erro voltou no mesmo formato. Por que o esgotamento de porta de saída não move nenhum dos quatro indicadores do painel e por que a mensagem fala em endereço quando a causa é taxa de reciclagem, por que o intervalo estável entre falhas é a assinatura de um recurso finito e não de um vazamento, qual é a tupla de quatro elementos que realmente define a capacidade e por que o número de portas é só um dos fatores, por que a espera final existe e o que a redução dela quebra de verdade, por que o cliente HTTP criado por requisição é a causa em oito de cada dez casos e o que o reuso parcial esconde do diagnóstico, o que muda quando existe tradução de endereço no caminho e quem passa a ser o dono do problema, e qual sequência de seis passos produz contenção e evidência no mesmo incidente.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Ephemeral port exhaustion: when the server stops opening outbound connections',
        excerpt:
          'The service stopped opening connections at eleven twenty on an ordinary Tuesday, with no traffic spike, no deploy and the database answering in two milliseconds. A restart fixed it for forty minutes and the error came back in the same shape. Why outbound port exhaustion moves none of the four indicators on the dashboard and why the message talks about an address when the cause is a recycling rate, why a stable interval between failures is the signature of a finite resource rather than a leak, which four element tuple actually defines capacity and why the port count is only one of the factors, why the final wait state exists and what reducing it really breaks, why an HTTP client created per request is the cause in eight out of ten cases and what partial reuse hides from the diagnosis, what changes when address translation sits in the path and who then owns the problem, and which six step sequence produces containment and evidence within the same incident.',
        category: 'Architecture',
      },
      es: {
        title: 'Agotamiento de puertos efímeros: cuándo el servidor deja de abrir conexiones salientes',
        excerpt:
          'El servicio dejó de abrir conexiones a las once y veinte de un martes cualquiera, sin pico de tráfico, sin despliegue y con la base respondiendo en dos milisegundos. El reinicio lo resolvió durante cuarenta minutos y el error volvió con la misma forma. Por qué el agotamiento de puertos de salida no mueve ninguno de los cuatro indicadores del panel y por qué el mensaje habla de dirección cuando la causa es la tasa de reciclaje, por qué el intervalo estable entre fallos es la firma de un recurso finito y no de una fuga, cuál es la tupla de cuatro elementos que realmente define la capacidad y por qué el número de puertos es solo uno de los factores, por qué existe el estado de espera final y qué rompe de verdad reducirlo, por qué el cliente HTTP creado por petición es la causa en ocho de cada diez casos y qué esconde la reutilización parcial del diagnóstico, qué cambia cuando hay traducción de direcciones en el camino y quién pasa a ser el dueño del problema, y qué secuencia de seis pasos produce contención y evidencia dentro del mismo incidente.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'limite-taxa-por-cliente-na-borda-proteger-servico-sem-punir-parceiro',
    date: '2026-09-16',
    readTime: '18 min',
    keywords: {
      pt: 'limite de taxa, rate limit por cliente, balde de fichas, janela deslizante, 429, retry-after, cabecalhos ratelimit, multi-tenant, limitador distribuido, protecao de api',
      en: 'rate limiting, per customer rate limit, token bucket, sliding window, 429, retry-after, ratelimit headers, multi-tenant, distributed limiter, api protection',
      es: 'limite de tasa, rate limit por cliente, cubeta de fichas, ventana deslizante, 429, retry-after, cabeceras ratelimit, multi-tenant, limitador distribuido, proteccion de api',
    },
    content: {
      pt: {
        title: 'Limite de taxa por cliente na borda: proteger o serviço sem punir o parceiro certo',
        excerpt:
          'O teto global entrou numa sexta para conter um parceiro que disparava sessenta chamadas por segundo, a latência voltou ao normal, e na segunda o maior cliente da empresa abriu chamado porque a integração dele parou no mesmo horário. O limite funcionou: derrubou os dois. Por que o teto global é mecanismo de dano colateral e não de proteção e por que ele torna a qualidade de serviço impossível de documentar, por que a identidade do chamador precisa ser resolvida depois de validar a credencial e o que quebra quando ela é o endereço de rede, por que a janela fixa entrega o dobro do pico contratado e qual algoritmo escolher pelo formato de rajada que ele permite, como o contador atômico compartilhado sobrevive a várias instâncias de borda e o que fazer quando ele fica indisponível, por que rejeitar é só uma das cinco respostas possíveis ao excedente, quais cabeçalhos transformam a recusa em contrato que o integrador respeita sozinho, e quais quatro indicadores separam um limite que protege de um que apenas empurra o problema.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Per customer rate limiting at the edge: protecting the service without punishing the right partner',
        excerpt:
          'The global ceiling shipped on a Friday to contain a partner firing sixty calls per second, latency went back to normal, and on Monday the largest customer in the company filed a ticket because their integration stopped at the same hour. The limit worked: it took both down. Why a global ceiling is a collateral damage mechanism rather than a protection one and why it makes service quality impossible to document, why caller identity must be resolved after validating the credential and what breaks when that identity is the network address, why a fixed window delivers twice the contracted peak and which algorithm to pick based on the burst shape it permits, how a shared atomic counter survives multiple edge instances and what to do when it becomes unavailable, why rejecting is only one of five possible answers to overflow, which headers turn a refusal into a contract the integrator honors on their own, and which four indicators separate a limit that protects from one that merely displaces the problem.',
        category: 'Architecture',
      },
      es: {
        title: 'Límite de tasa por cliente en el borde: proteger el servicio sin castigar al socio correcto',
        excerpt:
          'El techo global entró un viernes para contener a un socio que disparaba sesenta llamadas por segundo, la latencia volvió a la normalidad, y el lunes el mayor cliente de la empresa abrió un ticket porque su integración se detuvo a la misma hora. El límite funcionó: tumbó a los dos. Por qué el techo global es un mecanismo de daño colateral y no de protección y por qué vuelve imposible documentar la calidad de servicio, por qué la identidad del llamador debe resolverse después de validar la credencial y qué se rompe cuando esa identidad es la dirección de red, por qué la ventana fija entrega el doble del pico contratado y qué algoritmo elegir según la forma de ráfaga que permite, cómo el contador atómico compartido sobrevive a varias instancias de borde y qué hacer cuando queda indisponible, por qué rechazar es solo una de las cinco respuestas posibles al excedente, qué cabeceras convierten la negativa en un contrato que el integrador respeta por su cuenta, y qué cuatro indicadores separan un límite que protege de uno que solo empuja el problema.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'backup-que-nunca-foi-restaurado-transformar-copia-em-garantia-de-recuperacao',
    date: '2026-09-11',
    readTime: '18 min',
    keywords: {
      pt: 'teste de restauracao, backup e recuperacao, ensaio de restauracao, objetivo de ponto de recuperacao, objetivo de tempo de recuperacao, rpo, rto, replica nao e backup, bloqueio de objeto, plano de recuperacao de desastre',
      en: 'restore testing, backup and recovery, restore drill, recovery point objective, recovery time objective, rpo, rto, replica is not a backup, object lock, disaster recovery plan',
      es: 'prueba de restauracion, backup y recuperacion, ensayo de restauracion, objetivo de punto de recuperacion, objetivo de tiempo de recuperacion, rpo, rto, replica no es backup, bloqueo de objeto, plan de recuperacion ante desastres',
    },
    content: {
      pt: {
        title: 'Backup que nunca foi restaurado: transformar cópia em garantia de recuperação',
        excerpt:
          'O painel mostrava setecentas e vinte execuções consecutivas com sucesso quando o disco falhou, e a restauração prevista para quarenta minutos terminou doze horas depois, com quatro horas de pedidos perdidos. Por que um backup nunca restaurado é uma hipótese e não uma garantia e por que a taxa de sucesso do job fica em cem por cento justamente enquanto a cópia está inútil, quais são as quatro propriedades que separam cópia de recuperação e por que quatro das cinco falhas só aparecem durante o incidente, como os objetivos de perda e de retorno deixam de ser números de slide e viram restrição de arquitetura, por que réplica não é backup e o que isso custa no dia do UPDATE sem WHERE, como montar o ensaio automatizado que verifica completude, consistência e atualidade em vez de apenas subir o banco, qual é a dependência circular entre a recuperação e o sistema caído que ninguém desenha, e quais quatro indicadores substituem a fé no painel verde.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The backup nobody ever restored: turning a copy into an actual recovery guarantee',
        excerpt:
          'The dashboard showed seven hundred and twenty consecutive successful runs when the disk failed, and a restore expected to take forty minutes finished twelve hours later, with four hours of orders lost. Why a backup that was never restored is a hypothesis rather than a guarantee and why job success rate sits at one hundred percent precisely while the copy is useless, which four properties separate a copy from a recovery and why four of the five failures only show up during the incident, how loss and return objectives stop being slide numbers and become architectural constraints, why a replica is not a backup and what that costs on the day of the UPDATE with no WHERE, how to build the automated drill that verifies completeness, consistency and freshness instead of merely starting the database, what the circular dependency between the recovery and the downed system is that nobody draws, and which four indicators replace faith in a green dashboard.',
        category: 'Architecture',
      },
      es: {
        title: 'El backup que nunca se restauró: convertir la copia en una garantía real de recuperación',
        excerpt:
          'El panel mostraba setecientas veinte ejecuciones consecutivas con éxito cuando el disco falló, y la restauración prevista para cuarenta minutos terminó doce horas después, con cuatro horas de pedidos perdidos. Por qué un backup nunca restaurado es una hipótesis y no una garantía y por qué la tasa de éxito del job se mantiene en el cien por ciento justamente mientras la copia está inservible, cuáles son las cuatro propiedades que separan una copia de una recuperación y por qué cuatro de los cinco fallos solo aparecen durante el incidente, cómo los objetivos de pérdida y de retorno dejan de ser números de presentación y se vuelven restricción de arquitectura, por qué una réplica no es un backup y qué cuesta eso el día del UPDATE sin WHERE, cómo montar el ensayo automatizado que verifica completitud, consistencia y actualidad en lugar de apenas arrancar la base, cuál es la dependencia circular entre la recuperación y el sistema caído que nadie dibuja, y qué cuatro indicadores sustituyen la fe en el panel verde.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'rotacao-segredo-sem-indisponibilidade-trocar-chave-em-producao',
    date: '2026-09-10',
    readTime: '18 min',
    keywords: {
      pt: 'rotacao de segredo, troca de chave, rotacao sem downtime, chaveiro de chaves, identificador de chave, kid, assinatura hmac, revogacao de chave, vazamento de credencial, gerenciador de segredos',
      en: 'secret rotation, key rollover, zero downtime rotation, keyring, key identifier, kid, hmac signature, key revocation, credential leak, secret manager',
      es: 'rotacion de secretos, cambio de clave, rotacion sin downtime, llavero de claves, identificador de clave, kid, firma hmac, revocacion de clave, filtracion de credencial, gestor de secretos',
    },
    content: {
      pt: {
        title: 'Rotação de segredo sem indisponibilidade: trocar chave em produção sem derrubar integração',
        excerpt:
          'A chave foi trocada às vinte e duas horas dentro da janela combinada, o novo valor entrou em produção em quarenta segundos, e três minutos depois quarenta por cento dos webhooks passaram a ser rejeitados por assinatura inválida. Por que a troca atômica é a origem da indisponibilidade e não a solução dela, por que a janela de propagação nunca tem duração zero e do que ela é feita, por que verificar precisa aceitar um conjunto de chaves enquanto emitir escolhe apenas uma e por que o identificador de chave é o que torna a rotação observável, quais são as quatro fases e por que só a retirada é irreversível, o que segura a chave antiga viva depois que todo mundo migrou e por que dado em repouso muda completamente o cálculo, como medir uso por identificador de chave e por origem transforma a retirada numa decisão de evidência, e como sobreviver ao parceiro externo que só aceita uma chave por vez.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Secret rotation without downtime: replacing a key in production without breaking integrations',
        excerpt:
          'The key was replaced at ten in the evening inside the agreed window, the new value reached production in forty seconds, and three minutes later forty percent of webhooks started being rejected for invalid signatures. Why the atomic swap is the cause of the outage rather than the cure, why the propagation window never has zero duration and what it is made of, why verification has to accept a set of keys while signing picks exactly one and why the key identifier is what makes rotation observable, what the four phases are and why only retirement is irreversible, what keeps the old key alive after everyone migrated and why data at rest changes the calculation completely, how measuring usage per key identifier and source turns retirement into an evidence based decision, and how to survive the external partner that accepts only one key at a time.',
        category: 'Architecture',
      },
      es: {
        title: 'Rotación de secretos sin indisponibilidad: cambiar una clave en producción sin tumbar integraciones',
        excerpt:
          'La clave se cambió a las veintidós horas dentro de la ventana acordada, el nuevo valor llegó a producción en cuarenta segundos, y tres minutos después el cuarenta por ciento de los webhooks empezó a ser rechazado por firma inválida. Por qué el cambio atómico es el origen de la indisponibilidad y no su solución, por qué la ventana de propagación nunca dura cero y de qué está compuesta, por qué verificar necesita aceptar un conjunto de claves mientras firmar elige solo una y por qué el identificador de clave es lo que vuelve observable la rotación, cuáles son las cuatro fases y por qué solo el retiro es irreversible, qué mantiene viva la clave antigua después de que todos migraron y por qué el dato en reposo cambia por completo el cálculo, cómo medir el uso por identificador de clave y por origen convierte el retiro en una decisión basada en evidencia, y cómo sobrevivir al socio externo que solo acepta una clave a la vez.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'limite-conexoes-banco-esgotado-pool-vira-gargalo-do-servico',
    date: '2026-09-09',
    readTime: '18 min',
    keywords: {
      pt: 'limite de conexoes, pool de conexoes, esgotamento de pool, too many clients, dimensionamento de pool, transacao longa, idle in transaction, pool centralizado, pgbouncer, tempo de espera do pool',
      en: 'connection limit, connection pool, pool exhaustion, too many clients, pool sizing, long transaction, idle in transaction, centralized pool, pgbouncer, pool wait time',
      es: 'limite de conexiones, pool de conexiones, agotamiento del pool, too many clients, dimensionamiento del pool, transaccion larga, idle in transaction, pool centralizado, pgbouncer, tiempo de espera del pool',
    },
    content: {
      pt: {
        title: 'Limite de conexões do banco esgotado: quando o pool vira o gargalo do serviço',
        excerpt:
          'O banco recusou a conexão às onze da manhã, o time aumentou o limite máximo, funcionou por quarenta minutos e depois voltou a recusar com a CPU em noventa por cento e consultas de dois milissegundos levando quatrocentos. Por que aumentar o limite é a única resposta que piora o problema de forma garantida e o que o erro realmente significa, qual conta dimensiona o pool a partir da capacidade do banco e por que o número correto é surpreendentemente pequeno, por que o tempo de espera do pool enxerga a saturação minutos antes da taxa de erro, como uma transação que espera resposta de HTTP esgota o pool sem que o tráfego mude e sem que o painel do banco mostre nada, qual é a diferença prática entre pool por processo e pool centralizado e o que quebra no modo por transação, qual sequência de seis passos separa demanda real de conexão retida e de conexão abandonada, e quais três alertas dão antecedência suficiente para agir.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Exhausted database connection limits: when the pool becomes the service bottleneck',
        excerpt:
          'The database refused the connection at eleven in the morning, the team raised the maximum limit, it worked for forty minutes and then it refused again with CPU at ninety percent and two millisecond queries taking four hundred. Why raising the limit is the one answer that reliably makes things worse and what the error actually means, which calculation sizes the pool from database capacity and why the correct number is surprisingly small, why pool wait time sees saturation minutes before the error rate does, how a transaction waiting on an HTTP response exhausts the pool without traffic changing and without the database dashboard showing anything, what the practical difference is between a per process pool and a centralized pool and what breaks in transaction mode, which six step sequence separates real demand from held connections and abandoned ones, and which three alerts give enough warning to act.',
        category: 'Architecture',
      },
      es: {
        title: 'Límite de conexiones de la base agotado: cuándo el pool se vuelve el cuello de botella del servicio',
        excerpt:
          'La base rechazó la conexión a las once de la mañana, el equipo aumentó el límite máximo, funcionó durante cuarenta minutos y después volvió a rechazar con la CPU al noventa por ciento y consultas de dos milisegundos tardando cuatrocientos. Por qué aumentar el límite es la única respuesta que empeora el problema de forma garantizada y qué significa realmente el error, qué cuenta dimensiona el pool a partir de la capacidad de la base y por qué el número correcto es sorprendentemente pequeño, por qué el tiempo de espera del pool ve la saturación minutos antes que la tasa de error, cómo una transacción que espera respuesta de HTTP agota el pool sin que el tráfico cambie y sin que el panel de la base muestre nada, cuál es la diferencia práctica entre pool por proceso y pool centralizado y qué se rompe en el modo por transacción, qué secuencia de seis pasos separa demanda real de conexión retenida y de conexión abandonada, y qué tres alertas dan anticipación suficiente para actuar.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'migracao-fila-sem-perder-mensagem-trocar-broker-com-trafego-ligado',
    date: '2026-09-07',
    readTime: '18 min',
    keywords: {
      pt: 'migracao de fila, trocar broker, mensageria, consumo duplo, ponte entre filas, idempotencia, ordem de mensagens, drenagem de fila, fila morta, migracao sem downtime',
      en: 'queue migration, broker swap, messaging, dual consumption, queue bridge, idempotency, message ordering, queue drain, dead letter queue, zero downtime migration',
      es: 'migracion de cola, cambiar broker, mensajeria, consumo doble, puente entre colas, idempotencia, orden de mensajes, drenaje de cola, cola muerta, migracion sin downtime',
    },
    content: {
      pt: {
        title: 'Migração de fila sem perder mensagem: trocar o broker com o tráfego ligado',
        excerpt:
          'A janela era de trinta minutos às duas da manhã, a fila antiga não drenou a tempo, alguém apontou o produtor mesmo assim, e na segunda-feira o financeiro encontrou dezenove cobranças duplicadas e sete pedidos parados. Por que a janela de manutenção é a estratégia mais arriscada disponível e por que a fila nunca drena em tempo previsível, quais quatro garantias precisam ser inventariadas antes de escolher o método e por que a de entrega é a que produz cobrança duplicada, por que a chave de idempotência tem que vir do payload e não do identificador do broker, como a fase de consumo duplo elimina a perda antes de mover qualquer tráfego, por que o roteamento por fatia estável de chave preserva a ordem que o percentual aleatório quebra, qual sequência de sete etapas migra com o tráfego ligado avançando por indicador e não por horário, e quais três indicadores autorizam desligar a fila antiga de verdade.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Queue migration without losing messages: swapping the broker with traffic on',
        excerpt:
          'The window was thirty minutes at two in the morning, the old queue did not drain in time, somebody pointed the producer anyway, and on Monday finance found nineteen duplicate charges and seven stalled orders. Why the maintenance window is the riskiest strategy available and why a queue never drains in predictable time, which four guarantees must be inventoried before choosing a method and why delivery is the one that produces duplicate charges, why the idempotency key must come from the payload and not from the broker identifier, how the dual consumption phase eliminates loss before moving any traffic, why stable key slice routing preserves the ordering that random percentage breaks, which seven stage sequence migrates with traffic on advancing by indicator instead of by the clock, and which three indicators genuinely authorize shutting down the old queue.',
        category: 'Architecture',
      },
      es: {
        title: 'Migración de cola sin perder mensajes: cambiar el broker con el tráfico encendido',
        excerpt:
          'La ventana era de treinta minutos a las dos de la madrugada, la cola antigua no drenó a tiempo, alguien apuntó el productor de todos modos, y el lunes finanzas encontró diecinueve cobros duplicados y siete pedidos detenidos. Por qué la ventana de mantenimiento es la estrategia más arriesgada disponible y por qué la cola nunca drena en tiempo previsible, qué cuatro garantías hay que inventariar antes de elegir el método y por qué la de entrega es la que produce cobros duplicados, por qué la clave de idempotencia tiene que venir del payload y no del identificador del broker, cómo la fase de consumo doble elimina la pérdida antes de mover tráfico alguno, por qué el enrutamiento por porción estable de clave preserva el orden que el porcentaje aleatorio rompe, qué secuencia de siete etapas migra con el tráfico encendido avanzando por indicador y no por horario, y qué tres indicadores autorizan apagar la cola antigua de verdad.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'sessao-pegajosa-balanceador-custo-de-amarrar-usuario-a-uma-instancia',
    date: '2026-09-07',
    readTime: '17 min',
    keywords: {
      pt: 'sessao pegajosa, afinidade de sessao, balanceador de carga, estado em memoria, sessao distribuida, hash consistente, escala automatica, distribuicao de carga, aplicacao sem estado, dispersao entre instancias',
      en: 'sticky session, session affinity, load balancer, in memory state, distributed session, consistent hashing, autoscaling, load distribution, stateless application, instance load spread',
      es: 'sesion pegajosa, afinidad de sesion, balanceador de carga, estado en memoria, sesion distribuida, hash consistente, escalado automatico, distribucion de carga, aplicacion sin estado, dispersion entre instancias',
    },
    content: {
      pt: {
        title: 'Sessão pegajosa no balanceador: o custo escondido de amarrar o usuário a uma instância',
        excerpt:
          'O time subiu quatro instâncias novas às nove da manhã de uma segunda-feira de campanha, e vinte minutos depois três delas estavam com dois por cento de CPU enquanto a antiga atendia noventa por cento do tráfego e devolvia erro. Por que a afinidade de sessão transforma capacidade em número enganoso e a média de CPU esconde exatamente o problema, quais quatro custos ela cobra e qual gatilho dispara cada um, por que o problema real nunca é o balanceador e sim o estado que ficou no processo, quais cinco categorias de estado em memória existem e para onde cada uma vai, qual sequência de cinco etapas migra para estado externo sem derrubar quem está logado, por que renovar a expiração é diferente de reescrever a sessão quando duas instâncias atendem o mesmo usuário, e quais três alertas mostram o desbalanceamento antes do cliente.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Sticky sessions at the load balancer: the hidden cost of pinning a user to one instance',
        excerpt:
          'The team brought up four new instances at nine in the morning on a campaign Monday, and twenty minutes later three of them sat at two percent CPU while the old one served ninety percent of the traffic and returned errors. Why session affinity turns capacity into a misleading number and average CPU hides exactly the problem, which four costs it charges and what triggers each one, why the real problem is never the balancer but the state left inside the process, which five categories of in memory state exist and where each one belongs, which five stage sequence migrates to external state without dropping logged in users, why renewing the expiry differs from rewriting the session when two instances serve the same user, and which three alerts surface the imbalance before the customer.',
        category: 'Architecture',
      },
      es: {
        title: 'Sesión pegajosa en el balanceador: el costo oculto de atar al usuario a una instancia',
        excerpt:
          'El equipo levantó cuatro instancias nuevas a las nueve de la mañana de un lunes de campaña, y veinte minutos después tres de ellas estaban al dos por ciento de CPU mientras la antigua atendía el noventa por ciento del tráfico y devolvía error. Por qué la afinidad de sesión convierte la capacidad en un número engañoso y la media de CPU esconde justamente el problema, qué cuatro costos cobra y qué disparador activa cada uno, por qué el problema real nunca es el balanceador sino el estado que quedó en el proceso, qué cinco categorías de estado en memoria existen y a dónde va cada una, qué secuencia de cinco etapas migra a estado externo sin tumbar a quien está conectado, por qué renovar la expiración es distinto de reescribir la sesión cuando dos instancias atienden al mismo usuario, y qué tres alertas muestran el desbalanceo antes que el cliente.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'indice-que-o-banco-decidiu-ignorar-plano-de-consulta-muda-sozinho',
    date: '2026-09-04',
    readTime: '17 min',
    keywords: {
      pt: 'plano de consulta, otimizador baseado em custo, estatistica desatualizada, indice ignorado, erro de estimativa, parametro capturado, estatistica estendida, correlacao entre colunas, explain analyze, desempenho de banco',
      en: 'query plan, cost based optimizer, stale statistics, ignored index, estimation error, parameter sniffing, extended statistics, column correlation, explain analyze, database performance',
      es: 'plan de consulta, optimizador basado en costo, estadistica desactualizada, indice ignorado, error de estimacion, parametro capturado, estadistica extendida, correlacion entre columnas, explain analyze, rendimiento de base de datos',
    },
    content: {
      pt: {
        title: 'Índice que o banco decidiu ignorar: quando o plano de consulta muda sozinho',
        excerpt:
          'A consulta rodava em quatro milissegundos havia dois anos, ninguém alterou o código, e numa quarta-feira ela passou a levar onze segundos com o índice intacto no lugar. Por que o plano é uma decisão recalculada e não uma propriedade da consulta, quais quatro entradas do otimizador mudam sozinhas em produção, por que a razão entre linhas estimadas e reais no plano executado diagnostica em segundos o que o plano estimado esconde, como o parâmetro capturado na primeira execução condena todas as seguintes e por que reiniciar o serviço inverte o sintoma, por que a estatística da coluna de data em tabela que só cresce mata justamente as consultas dos últimos sete dias, qual a ordem correta entre corrigir estatística, criar índice, reescrever a consulta e fixar o plano, e quais três alertas mostram a mudança de plano no dia em que ela acontece.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The index the database decided to ignore: when the query plan changes on its own',
        excerpt:
          'The query had been running in four milliseconds for two years, nobody changed the code, and on a Wednesday it started taking eleven seconds with the index intact and in place. Why the plan is a recomputed decision and not a property of the query, which four optimizer inputs change on their own in production, why the ratio between estimated and real rows in the executed plan diagnoses in seconds what the estimated plan hides, how the parameter captured on the first execution condemns every one after it and why restarting the service inverts the symptom, why statistics on the date column of an append-only table kill exactly the last seven days queries, what the correct order is between fixing statistics, creating an index, rewriting the query and pinning the plan, and which three alerts surface a plan change on the day it happens.',
        category: 'Architecture',
      },
      es: {
        title: 'El índice que la base decidió ignorar: cuándo el plan de consulta cambia solo',
        excerpt:
          'La consulta corría en cuatro milisegundos desde hacía dos años, nadie cambió el código, y un miércoles pasó a tardar once segundos con el índice intacto en su lugar. Por qué el plan es una decisión recalculada y no una propiedad de la consulta, qué cuatro entradas del optimizador cambian solas en producción, por qué la razón entre filas estimadas y reales en el plan ejecutado diagnostica en segundos lo que el plan estimado esconde, cómo el parámetro capturado en la primera ejecución condena a todas las siguientes y por qué reiniciar el servicio invierte el síntoma, por qué la estadística de la columna de fecha en una tabla que solo crece mata justamente las consultas de los últimos siete días, cuál es el orden correcto entre corregir estadística, crear índice, reescribir la consulta y fijar el plan, y qué tres alertas muestran el cambio de plan el día en que ocurre.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'contrato-api-sem-versao-evoluir-payload-sem-quebrar-cliente-antigo',
    date: '2026-09-03',
    readTime: '17 min',
    keywords: {
      pt: 'contrato de api, versionamento de api, compatibilidade retroativa, evoluir payload, expandir migrar contrair, cabecalho deprecation, cabecalho sunset, descontinuacao de campo, teste de contrato, quebra de integracao',
      en: 'api contract, api versioning, backward compatibility, payload evolution, expand migrate contract, deprecation header, sunset header, field deprecation, contract testing, integration breakage',
      es: 'contrato de api, versionado de api, compatibilidad retroactiva, evolucionar payload, expandir migrar contraer, cabecera deprecation, cabecera sunset, descontinuacion de campo, prueba de contrato, rotura de integracion',
    },
    content: {
      pt: {
        title: 'Contrato de API sem versão: evoluir o payload sem quebrar o cliente antigo',
        excerpt:
          'O campo foi renomeado numa terça-feira, o teste passou, e na quinta o parceiro que integra desde 2021 avisou que o valor do pedido chegava zerado. Por que colocar um número na URL não versiona o contrato e qual é o conjunto real de suposições que o cliente faz, quais sete mudanças de payload são compatíveis de verdade e por que o campo enumerado e o relaxamento de validação enganam, como a adição de um campo derruba o cliente estrito sem gerar um único erro do seu lado, quais três formas descobrem quem usa cada campo sem depender de formulário de integração, por que o relatório de uso zerado não autoriza a remoção sem a medida de cobertura da janela, e quais três alertas transformam a data de remoção em decisão por cliente em vez de por prazo anunciado.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Unversioned API contracts: evolving the payload without breaking the old client',
        excerpt:
          'The field was renamed on a Tuesday, the test passed, and on Thursday the partner integrating since 2021 reported the order amount arriving as zero. Why putting a number in the URL does not version the contract and what the real set of assumptions the client makes is, which seven payload changes are genuinely compatible and why the enumerated field and the relaxed validation are deceiving, how adding a field takes down the strict client without producing a single error on your side, which three methods reveal who uses each field without relying on an integration survey, why a zero-usage report does not authorize removal without the window coverage measure, and which three alerts turn the removal date into a per-client decision instead of an announced deadline.',
        category: 'Architecture',
      },
      es: {
        title: 'Contrato de API sin versión: evolucionar el payload sin romper al cliente antiguo',
        excerpt:
          'El campo se renombró un martes, la prueba pasó, y el jueves el socio que integra desde 2021 avisó que el importe del pedido llegaba en cero. Por qué poner un número en la URL no versiona el contrato y cuál es el conjunto real de supuestos que hace el cliente, qué siete cambios de payload son compatibles de verdad y por qué el campo enumerado y el relajamiento de validación engañan, cómo agregar un campo tumba al cliente estricto sin generar un solo error de tu lado, qué tres formas descubren quién usa cada campo sin depender de un formulario de integración, por qué el informe de uso en cero no autoriza la eliminación sin la medida de cobertura de la ventana, y qué tres alertas convierten la fecha de eliminación en una decisión por cliente en vez de por plazo anunciado.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'relogio-dessincronizado-entre-servicos-ordem-dos-eventos',
    date: '2026-09-02',
    readTime: '17 min',
    keywords: {
      pt: 'relogio dessincronizado, desvio de relogio, clock skew, salto de relogio, relogio monotonico, ordem de eventos, contador logico, ultima escrita vence, versionamento otimista, sincronizacao ntp',
      en: 'clock skew, clock drift, clock jump, monotonic clock, event ordering, logical counter, last write wins, optimistic versioning, NTP synchronization, causal order',
      es: 'reloj desincronizado, desvio de reloj, clock skew, salto de reloj, reloj monotonico, orden de eventos, contador logico, ultima escritura gana, versionado optimista, sincronizacion ntp',
    },
    content: {
      pt: {
        title: 'Relógio dessincronizado entre serviços: quando a ordem dos eventos deixa de existir',
        excerpt:
          'O cliente respondeu à mensagem trinta e quatro milissegundos antes de ela ter sido enviada, e os dois carimbos de tempo estavam corretos. Por que o carimbo de parede não é um mecanismo de ordenação e qual é o único parâmetro que decide se dois eventos são comparáveis, qual a diferença prática entre desvio e salto de relógio e por que só o segundo destrói dados, como um contador lógico por entidade resolve a ordenação e entrega detecção de lacuna que nenhum carimbo entrega, por que a regra de última escrita vence descarta a alteração correta sem gerar erro para ninguém, qual carimbo usar para ordenar e qual usar para auditar, e quais três alertas medem o desvio pela ordem causal em vez de confiar no que o NTP reporta.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Clock skew between services: when event ordering stops existing',
        excerpt:
          'The customer replied to the message thirty-four milliseconds before it was sent, and both timestamps were correct. Why a wall clock timestamp is not an ordering mechanism and what the single parameter is that decides whether two events are comparable, what the practical difference is between drift and a clock jump and why only the second destroys data, how a logical counter per entity solves ordering and delivers the gap detection no timestamp delivers, why last write wins discards the correct change without producing an error for anyone, which timestamp to use for ordering and which for auditing, and which three alerts measure drift through causal order instead of trusting what NTP reports.',
        category: 'Architecture',
      },
      es: {
        title: 'Relojes desincronizados entre servicios: cuándo el orden de los eventos deja de existir',
        excerpt:
          'El cliente respondió al mensaje treinta y cuatro milisegundos antes de que fuera enviado, y las dos marcas de tiempo eran correctas. Por qué la marca de pared no es un mecanismo de ordenación y cuál es el único parámetro que decide si dos eventos son comparables, cuál es la diferencia práctica entre desvío y salto de reloj y por qué solo el segundo destruye datos, cómo un contador lógico por entidad resuelve la ordenación y entrega la detección de huecos que ninguna marca entrega, por qué la regla de última escritura gana descarta el cambio correcto sin generar error para nadie, qué marca usar para ordenar y cuál para auditar, y qué tres alertas miden el desvío por el orden causal en vez de confiar en lo que reporta NTP.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'fila-morta-que-ninguem-le-mensagem-descartada-vira-correcao',
    date: '2026-09-01',
    readTime: '17 min',
    keywords: {
      pt: 'fila morta, dead letter queue, mensagem descartada, reprocessamento, triagem de erros, taxa de erro, envelope de descarte, alerta de fila, politica de tentativas, encerramento registrado',
      en: 'dead letter queue, DLQ, discarded message, replay, error triage, error rate, discard envelope, queue alert, retry policy, recorded disposition',
      es: 'cola muerta, dead letter queue, mensaje descartado, reprocesamiento, clasificacion de errores, tasa de error, envoltorio de descarte, alerta de cola, politica de intentos, cierre registrado',
    },
    content: {
      pt: {
        title: 'Fila morta que ninguém lê: transformar mensagem descartada em correção de verdade',
        excerpt:
          'A fila morta tinha quarenta e um mil mensagens, a mais antiga de catorze meses atrás, e o painel mostrava zero vírgula três por cento de erro. Por que a mensagem roteada para a fila morta sai do cálculo de sucesso e faz um sistema com dois por cento de falha real parecer saudável, quais cinco campos precisam envelopar o descarte para que ele seja diagnosticável meses depois, por que agrupar só por classe de erro junta um incidente de duas horas com um defeito de onze meses, qual campo do relatório decide entre reprocessar e corrigir o código primeiro, por que reprocessar tudo de uma vez derruba o serviço que acabou de se recuperar, e quais três alertas pegam tanto o incidente quanto o vazamento lento de dez mensagens por dia.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The dead letter queue nobody reads: turning discarded messages into real fixes',
        excerpt:
          'The dead letter queue held forty-one thousand messages, the oldest fourteen months old, and the dashboard showed a zero point three percent error rate. Why a message routed to the dead letter queue leaves the success calculation and makes a system with two percent real failure look healthy, which five fields have to envelope the discard so it stays diagnosable months later, why grouping by error class alone lumps a two-hour incident together with an eleven-month defect, which report field decides between replaying and fixing the code first, why replaying everything at once takes down the service that had just recovered, and which three alerts catch both the incident and the slow leak of ten messages a day.',
        category: 'Architecture',
      },
      es: {
        title: 'La cola muerta que nadie lee: convertir el mensaje descartado en una corrección real',
        excerpt:
          'La cola muerta tenía cuarenta y un mil mensajes, el más antiguo de hace catorce meses, y el panel mostraba cero coma tres por ciento de error. Por qué el mensaje enrutado a la cola muerta sale del cálculo de éxito y hace que un sistema con dos por ciento de falla real parezca saludable, qué cinco campos tienen que envolver el descarte para que siga siendo diagnosticable meses después, por qué agrupar solo por clase de error junta un incidente de dos horas con un defecto de once meses, qué campo del informe decide entre reprocesar y corregir el código primero, por qué reprocesar todo de golpe tumba el servicio que acababa de recuperarse, y qué tres alertas capturan tanto el incidente como la fuga lenta de diez mensajes por día.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'multi-regiao-escrita-unica-latencia-vira-decisao-de-produto',
    date: '2026-08-31',
    readTime: '17 min',
    keywords: {
      pt: 'multi-regiao, escrita unica, single writer, replica de leitura, atraso de replicacao, leitura da propria escrita, read your writes, failover de escrita, cercamento por epoca, quorum, residencia de dados',
      en: 'multi-region, single writer, read replica, replication lag, read your writes, write failover, epoch fencing, quorum, data residency, latency budget',
      es: 'multirregion, escritura unica, replica de lectura, retraso de replicacion, lectura de la propia escritura, failover de escritura, cercado por epoca, quorum, residencia de datos',
    },
    content: {
      pt: {
        title: 'Multi-região com escrita única: o que muda quando a latência vira decisão de produto',
        excerpt:
          'A leitura caiu de duzentos e trinta para dezoito milissegundos e três semanas depois o cliente passou a ver o valor antigo na tela seguinte ao salvar. Por que a escrita única é um contrato de consistência e não uma etapa provisória a caminho do multi-master, qual critério separa a operação que pode ler da réplica local da que precisa atravessar o oceano, por que fixar o usuário no primário por trinta segundos erra nas duas direções e como o token de posição do log se autoajusta no lugar disso, por que a promoção automática de réplica é indistinguível de uma partição de rede e o que o cercamento por época resolve, quantas idas e voltas ao primário uma jornada pode ter antes de a rede dominar a latência percebida, e por que o atraso de replicação em segundos reporta zero justamente na condição que precede a perda de dados.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Multi-region with a single writer: what changes when latency becomes a product decision',
        excerpt:
          'Reads dropped from two hundred and thirty to eighteen milliseconds, and three weeks later customers started seeing the old value on the screen right after saving. Why a single writer is a consistency contract and not a temporary stage on the way to multi-master, which criterion separates the operation that can read from the local replica from the one that has to cross the ocean, why pinning the user to the primary for thirty seconds is wrong in both directions and how the log position token self-adjusts instead, why automatic replica promotion is indistinguishable from a network partition and what epoch fencing solves, how many round trips to the primary a journey can afford before the network dominates perceived latency, and why replication lag in seconds reports zero in exactly the condition that precedes data loss.',
        category: 'Architecture',
      },
      es: {
        title: 'Multirregión con escritura única: qué cambia cuando la latencia se vuelve decisión de producto',
        excerpt:
          'La lectura bajó de doscientos treinta a dieciocho milisegundos y tres semanas después el cliente empezó a ver el valor antiguo en la pantalla siguiente al guardar. Por qué la escritura única es un contrato de consistencia y no una etapa provisional camino al multi-master, qué criterio separa la operación que puede leer de la réplica local de la que tiene que cruzar el océano, por qué fijar al usuario en el primario durante treinta segundos falla en las dos direcciones y cómo el token de posición del log se autoajusta en su lugar, por qué la promoción automática de réplica es indistinguible de una partición de red y qué resuelve el cercado por época, cuántas idas y vueltas al primario puede permitirse un recorrido antes de que la red domine la latencia percibida, y por qué el retraso de replicación en segundos reporta cero justo en la condición que precede a la pérdida de datos.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'chave-idempotencia-checkout-cobrar-uma-vez-sem-travar-o-fluxo',
    date: '2026-08-31',
    readTime: '16 min',
    keywords: {
      pt: 'chave de idempotencia, checkout, cobranca duplicada, duplo clique, restricao de unicidade, resposta armazenada, impressao digital do corpo, gateway de pagamento, retentativa apos timeout, teste de concorrencia',
      en: 'idempotency key, checkout, double charge, double click, uniqueness constraint, stored response, request fingerprint, payment gateway, retry after timeout, concurrency test',
      es: 'clave de idempotencia, checkout, cobro duplicado, doble clic, restriccion de unicidad, respuesta almacenada, huella del cuerpo, gateway de pago, reintento tras timeout, prueba de concurrencia',
    },
    content: {
      pt: {
        title: 'Chave de idempotência no checkout: cobrar uma vez sem travar o fluxo',
        excerpt:
          'A chave resolveu a cobrança dupla e criou uma tela travada por quarenta segundos no lugar dela. Por que a chave precisa nascer no cliente antes do primeiro envio e por que derivá-la do carrinho engole a compra repetida legítima, o que responder quando duas requisições com a mesma chave chegam ao mesmo tempo e por que esperar pelo bloqueio troca duplicidade por latência, por que o registro da chave tem que ser confirmado fora da transação que cria a cobrança, qual campo impede que o cliente receba a confirmação de um pedido que não fez, como derivar de forma determinística a chave que atravessa a borda até o gateway, e qual asserção do teste concorrente é a única que mede o efeito real em vez do formato da resposta.',
        category: 'Integrações',
      },
      en: {
        title: 'Idempotency key at checkout: charging once without freezing the flow',
        excerpt:
          'The key solved the double charge and created a screen frozen for forty seconds in its place. Why the key has to be born on the client before the first send and why deriving it from the cart swallows the legitimate repeat purchase, what to answer when two requests with the same key arrive at the same time and why waiting on the lock trades duplication for latency, why the key record has to be committed outside the transaction that creates the charge, which field stops the customer from receiving the confirmation of an order they never placed, how to deterministically derive the key that crosses the boundary to the gateway, and which assertion in the concurrent test is the only one measuring the real effect rather than the response shape.',
        category: 'Integrations',
      },
      es: {
        title: 'Clave de idempotencia en el checkout: cobrar una vez sin trabar el flujo',
        excerpt:
          'La clave resolvió el cobro duplicado y creó una pantalla congelada de cuarenta segundos en su lugar. Por qué la clave tiene que nacer en el cliente antes del primer envío y por qué derivarla del carrito absorbe la compra repetida legítima, qué responder cuando dos peticiones con la misma clave llegan al mismo tiempo y por qué esperar el bloqueo cambia duplicidad por latencia, por qué el registro de la clave tiene que confirmarse fuera de la transacción que crea el cobro, qué campo impide que el cliente reciba la confirmación de un pedido que no hizo, cómo derivar de forma determinista la clave que cruza el borde hacia el gateway, y qué aserción de la prueba concurrente es la única que mide el efecto real en vez de la forma de la respuesta.',
        category: 'Integraciones',
      },
    },
  },
  {
    slug: 'timeout-mal-calibrado-quando-tentar-de-novo-piora-o-incidente',
    date: '2026-08-28',
    readTime: '16 min',
    keywords: {
      pt: 'timeout mal calibrado, calibracao de timeout, orcamento de retry, retry budget, p99 de latencia, prazo propagado, deadline propagation, requisicao paralela antecipada, hedged request, pool de conexoes, circuit breaker',
      en: 'badly calibrated timeout, timeout calibration, retry budget, latency p99, deadline propagation, hedged request, connection pool, circuit breaker, retry amplification, fail fast',
      es: 'timeout mal calibrado, calibracion de timeout, presupuesto de reintentos, retry budget, p99 de latencia, plazo propagado, peticion paralela anticipada, pool de conexiones, circuit breaker',
    },
    content: {
      pt: {
        title: 'Timeout mal calibrado: quando tentar de novo piora o incidente',
        excerpt:
          'O timeout era de trinta segundos e a mediana da chamada era de oitenta milissegundos, e ninguém escolheu esse número. Por que o timeout protege o recurso compartilhado e não a requisição individual, qual conta do pool de conexões mostra que trinta segundos derrubam o serviço inteiro por causa de uma dependência lenta, por que calibrar sobre a média produz um timeout que corta tráfego saudável e qual percentil usar no lugar, por que três tentativas por requisição multiplicam a carga justamente quando a dependência tem menos capacidade e o que o orçamento de retry faz diferente, qual verificação antes da chamada transforma trabalho garantidamente inútil em erro instantâneo, e qual métrica do painel se move um minuto antes da taxa de erro.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Badly calibrated timeouts: when retrying makes the incident worse',
        excerpt:
          'The timeout was thirty seconds and the median call took eighty milliseconds, and nobody chose that number. Why the timeout protects the shared resource and not the individual request, which connection pool calculation shows that thirty seconds take the whole service down because of one slow dependency, why calibrating on the average produces a timeout that cuts healthy traffic and which percentile to use instead, why three attempts per request multiply load exactly when the dependency has the least capacity and what the retry budget does differently, which check before the call turns guaranteed useless work into an instant error, and which dashboard metric moves a minute before the error rate.',
        category: 'Architecture',
      },
      es: {
        title: 'Timeout mal calibrado: cuándo reintentar empeora el incidente',
        excerpt:
          'El timeout era de treinta segundos y la mediana de la llamada era de ochenta milisegundos, y nadie eligió ese número. Por qué el timeout protege al recurso compartido y no a la petición individual, qué cuenta del pool de conexiones muestra que treinta segundos tumban el servicio entero por una sola dependencia lenta, por qué calibrar sobre el promedio produce un timeout que corta tráfico saludable y qué percentil usar en su lugar, por qué tres intentos por petición multiplican la carga justo cuando la dependencia tiene menos capacidad y qué hace distinto el presupuesto de reintentos, qué verificación antes de la llamada convierte trabajo garantizadamente inútil en un error instantáneo, y qué métrica del panel se mueve un minuto antes que la tasa de error.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'feature-flag-que-virou-divida-remover-bandeira-sem-quebrar-producao',
    date: '2026-08-27',
    readTime: '16 min',
    keywords: {
      pt: 'feature flag, divida tecnica, remocao de feature flag, flag esquecida, kill switch, telemetria de avaliacao, motivo da decisao, flag orfa, limpeza de codigo, rollout',
      en: 'feature flag, technical debt, feature flag removal, stale flag, kill switch, evaluation telemetry, decision reason, orphaned flag, code cleanup, rollout',
      es: 'feature flag, deuda tecnica, remocion de feature flag, bandera olvidada, kill switch, telemetria de evaluacion, motivo de la decision, bandera huerfana, limpieza de codigo, rollout',
    },
    content: {
      pt: {
        title: 'Feature flag que virou dívida: como remover a bandeira sem quebrar produção',
        excerpt:
          'A busca retornou setenta e quatro ocorrências e o commit que criou a flag tinha vinte e dois meses. Por que a flag esquecida não é um if morto e sim um multiplicador de estados que ninguém testa, por que decidir pela memória do time não funciona e qual campo da telemetria de avaliação é o que realmente autoriza a remoção, por que kill switch e permissão precisam sair do relatório antes da análise e não depois, qual ordem de três passos impede que a requisição em voo caia no valor de fallback, o que fazer quando a mesma flag aparece em setenta e quatro pontos do código, e qual teste prova que apagar o condicional não apagou junto uma métrica do painel.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The feature flag that became debt: removing the flag without breaking production',
        excerpt:
          'The search returned seventy-four occurrences and the commit that created the flag was twenty-two months old. Why a forgotten flag is not a dead if but a state multiplier nobody tests, why deciding from team memory does not work and which evaluation telemetry field actually authorizes removal, why kill switches and entitlements have to leave the report before the analysis and not after, which three-step order stops the in-flight request from falling into the fallback value, what to do when the same flag appears in seventy-four places in the code, and which test proves that deleting the conditional did not delete a dashboard metric along with it.',
        category: 'Architecture',
      },
      es: {
        title: 'El feature flag que se volvió deuda: quitar la bandera sin romper producción',
        excerpt:
          'La búsqueda devolvió setenta y cuatro ocurrencias y el commit que creó la bandera tenía veintidós meses. Por qué la bandera olvidada no es un if muerto sino un multiplicador de estados que nadie prueba, por qué decidir por la memoria del equipo no funciona y qué campo de la telemetría de evaluación es el que realmente autoriza la remoción, por qué el kill switch y el permiso tienen que salir del reporte antes del análisis y no después, qué orden de tres pasos impide que la petición en vuelo caiga en el valor de fallback, qué hacer cuando la misma bandera aparece en setenta y cuatro puntos del código, y qué prueba demuestra que borrar el condicional no borró junto una métrica del panel.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'cache-invalidado-errado-dado-velho-custa-mais-caro-que-consulta',
    date: '2026-08-26',
    readTime: '16 min',
    keywords: {
      pt: 'invalidacao de cache, cache invalidado errado, dado velho, ttl, estampida de cache, cache stampede, revalidacao em segundo plano, outbox de invalidacao, cache local l1 l2, taxa de divergencia, leitura da propria escrita',
      en: 'cache invalidation, stale data, ttl, cache stampede, background revalidation, invalidation outbox, local cache l1 l2, divergence rate, read your writes, caching strategy',
      es: 'invalidacion de cache, cache invalidada mal, dato viejo, ttl, estampida de cache, revalidacion en segundo plano, outbox de invalidacion, cache local l1 l2, tasa de divergencia, lectura de la propia escritura',
    },
    content: {
      pt: {
        title: 'Cache invalidado errado: quando o dado velho custa mais caro que a consulta',
        excerpt:
          'O cache resolveu a latencia e criou uma segunda fonte de verdade que envelhece sozinha. Por que TTL e uma aposta sobre uma frequencia de escrita que voce nao controla e por que o pior caso e sempre o TTL inteiro, por que invalidar antes do commit envenena a entrada com o valor antigo carimbado como recente, por que a invalidacao precisa da mesma durabilidade do commit e como o outbox entrega isso, por que sobrescrever no lugar de invalidar quebra com escritas concorrentes fora de ordem, quais tres pecas diferentes resolvem estampida e por que implementar so o jitter nao basta, por que a taxa de acerto sobe justamente quando a invalidacao quebra e qual metrica revela o problema antes do suporte, e qual recorte de trafego precisa ignorar o cache por completo.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Wrongly invalidated cache: when stale data costs more than the query',
        excerpt:
          'The cache solved latency and created a second source of truth that ages on its own. Why TTL is a bet on a write frequency you do not control and why the worst case is always the full TTL, why invalidating before the commit poisons the entry with the old value stamped as fresh, why invalidation needs the same durability as the commit and how the outbox delivers it, why overwriting instead of invalidating breaks under concurrent out of order writes, which three distinct pieces solve stampede and why jitter alone is not enough, why the hit rate goes up exactly when invalidation breaks and which metric exposes the problem before support does, and which slice of traffic has to bypass the cache entirely.',
        category: 'Architecture',
      },
      es: {
        title: 'Cache invalidada mal: cuando el dato viejo cuesta mas caro que la consulta',
        excerpt:
          'La cache resolvio la latencia y creo una segunda fuente de verdad que envejece sola. Por que el TTL es una apuesta sobre una frecuencia de escritura que no controlas y por que el peor caso es siempre el TTL entero, por que invalidar antes del commit envenena la entrada con el valor antiguo sellado como reciente, por que la invalidacion necesita la misma durabilidad del commit y como el outbox lo entrega, por que sobrescribir en vez de invalidar se rompe con escrituras concurrentes fuera de orden, que tres piezas distintas resuelven la estampida y por que implementar solo el jitter no alcanza, por que la tasa de acierto sube justamente cuando la invalidacion se rompe y que metrica revela el problema antes que soporte, y que recorte de trafico tiene que ignorar la cache por completo.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'migracao-banco-sem-janela-expandir-migrar-contrair',
    date: '2026-08-25',
    readTime: '16 min',
    keywords: {
      pt: 'migracao de banco sem janela, zero downtime, expandir migrar contrair, expand and contract, backfill em lotes, escrita dupla, leitura em sombra, create index concurrently, constraint not valid, atraso de replicacao',
      en: 'zero downtime database migration, expand migrate contract, expand and contract, batched backfill, dual write, shadow read, create index concurrently, not valid constraint, replication lag, online schema change',
      es: 'migracion de base sin ventana, zero downtime, expandir migrar contraer, expand and contract, backfill por lotes, escritura doble, lectura en sombra, create index concurrently, constraint not valid, atraso de replicacion',
    },
    content: {
      pt: {
        title: 'Migração de banco sem janela: expandir, migrar e contrair sem derrubar escrita',
        excerpt:
          'A janela pedida era de quarenta minutos de madrugada e o sistema atende três fusos horários. Por que tirar a janela não elimina o problema e sim troca exclusividade por compatibilidade entre deploys vizinhos, por que adicionar uma coluna NOT NULL reescreve a tabela inteira sob lock enquanto a mesma coluna anulável termina em milissegundos, por que o lock exclusivo bloqueia o tráfego mesmo enquanto ainda está esperando na fila, o que separa uma escrita dupla verificável de uma esperançosa e qual contador autoriza a virada da leitura, por que o checkpoint do backfill precisa ser gravado depois do commit e nunca antes, e qual é o único passo da sequência que não tem rollback além de restaurar backup.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Zero downtime database migration: expand, migrate and contract without stopping writes',
        excerpt:
          'The window requested was forty minutes at dawn and the system serves three time zones. Why removing the window does not eliminate the problem but trades exclusivity for compatibility between neighboring deploys, why adding a NOT NULL column rewrites the entire table under a lock while the same nullable column finishes in milliseconds, why the exclusive lock blocks traffic even while it is still waiting in the queue, what separates a verifiable dual write from a hopeful one and which counter authorizes the read switch, why the backfill checkpoint has to be written after the commit and never before, and which is the only step in the sequence with no rollback beyond restoring a backup.',
        category: 'Architecture',
      },
      es: {
        title: 'Migración de base de datos sin ventana: expandir, migrar y contraer sin detener la escritura',
        excerpt:
          'La ventana pedida era de cuarenta minutos de madrugada y el sistema atiende tres husos horarios. Por qué quitar la ventana no elimina el problema sino que cambia exclusividad por compatibilidad entre despliegues vecinos, por qué agregar una columna NOT NULL reescribe la tabla entera bajo lock mientras la misma columna anulable termina en milisegundos, por qué el lock exclusivo bloquea el tráfico incluso mientras sigue esperando en la cola, qué separa una escritura doble verificable de una esperanzada y qué contador autoriza el cambio de lectura, por qué el checkpoint del backfill tiene que grabarse después del commit y nunca antes, y cuál es el único paso de la secuencia que no tiene rollback más allá de restaurar un backup.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'chave-particionamento-errada-fila-trava-cliente-sozinho-ocupa-tudo',
    date: '2026-08-24',
    readTime: '16 min',
    keywords: {
      pt: 'chave de particionamento, particao, kafka, desequilibrio de particao, partition skew, bloqueio de cabeca de fila, head-of-line blocking, vizinho barulhento, lag por particao, chave composta, fila multi-tenant',
      en: 'partition key, partition, kafka, partition skew, head-of-line blocking, noisy neighbor, per partition lag, composite key, multi-tenant queue, consumer lag',
      es: 'clave de particionamiento, particion, kafka, desequilibrio de particion, partition skew, bloqueo de cabeza de fila, vecino ruidoso, lag por particion, clave compuesta, cola multi-tenant',
    },
    content: {
      pt: {
        title: 'Chave de particionamento errada: a fila que trava porque um cliente sozinho ocupa tudo',
        excerpt:
          'Trinta e dois consumidores, doze por cento de CPU e dezoito minutos de atraso ao mesmo tempo. Por que a chave de particionamento decide quem espera por quem e não apenas o que fica ordenado, por que ordenar por cliente serializa conversas que nunca tiveram relação causal entre si, por que o lag total do grupo de consumidores esconde exatamente o caso que importa e quais três medidas o revelam, qual composição de chave espalha o volume sem quebrar a ordem que o negócio exige e por que a migração precisa drenar antes de cortar, por que subir o número de partições não muda nada para a chave concentrada e ainda introduz uma janela de reordenação, o que fazer com a entidade única que não cabe numa partição, e qual teste de vizinho barulhento roda em milissegundos sem broker.',
        category: 'Arquitetura',
      },
      en: {
        title: 'The wrong partition key: the queue that stalls because one customer takes it all',
        excerpt:
          'Thirty-two consumers, twelve percent CPU and eighteen minutes of delay at the same time. Why the partition key decides who waits for whom and not only what stays ordered, why keying by customer serializes conversations that never had any causal relationship, why total consumer group lag hides exactly the case that matters and which three measures expose it, which key composition spreads the volume without breaking the ordering the business requires and why the migration has to drain before cutting over, why raising the partition count changes nothing for the concentrated key and still introduces a reordering window, what to do with the single entity that does not fit in one partition, and which noisy neighbor test runs in milliseconds with no broker.',
        category: 'Architecture',
      },
      es: {
        title: 'Clave de particionamiento equivocada: la cola que se traba porque un cliente lo ocupa todo',
        excerpt:
          'Treinta y dos consumidores, doce por ciento de CPU y dieciocho minutos de atraso al mismo tiempo. Por qué la clave de particionamiento decide quién espera a quién y no solo qué queda ordenado, por qué ordenar por cliente serializa conversaciones que nunca tuvieron relación causal entre sí, por qué el lag total del grupo de consumidores esconde justamente el caso que importa y qué tres medidas lo revelan, qué composición de clave reparte el volumen sin romper el orden que el negocio exige y por qué la migración tiene que drenar antes de cortar, por qué subir el número de particiones no cambia nada para la clave concentrada y además introduce una ventana de reordenamiento, qué hacer con la entidad única que no cabe en una partición, y qué prueba de vecino ruidoso corre en milisegundos sin broker.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'orcamento-erro-atendimento-automatizado-quando-parar-de-lancar',
    date: '2026-08-24',
    readTime: '15 min',
    keywords: {
      pt: 'orcamento de erro, error budget, sli de atendimento, slo, taxa de queima, burn rate, politica de congelamento, janela deslizante, elegibilidade de conversa, confiabilidade de bot',
      en: 'error budget, support sli, slo, burn rate, freeze policy, sliding window, conversation eligibility, release policy, bot reliability, automated support',
      es: 'presupuesto de error, error budget, sli de atencion, slo, tasa de quema, burn rate, politica de congelamiento, ventana deslizante, elegibilidad de conversacion, confiabilidad de bot',
    },
    content: {
      pt: {
        title: 'Orçamento de erro em atendimento automatizado: quando parar de lançar',
        excerpt:
          'A decisão de pausar o roadmap sempre acaba sendo tomada por quem grita mais alto. Por que o SLI de atendimento não pode ser uptime e qual condição precisa de qualificador para o bot não aprender a nunca escalar, por que a lista de exclusões do denominador é a porta dos fundos mais fácil para maquiar o número, por que 99,9% em atendimento transforma o congelamento em permanente e como escolher o menor alvo que ainda mantém o cliente satisfeito, qual a diferença entre consumo e taxa de queima e por que cada um falha sozinho, de onde saem os patamares de 14,4x e 3x, e por que a política de três faixas precisa estar assinada antes do primeiro incidente.',
        category: 'Confiabilidade',
      },
      en: {
        title: 'Error budget in automated support: when to stop shipping',
        excerpt:
          'The decision to pause the roadmap always ends up being made by whoever shouts loudest. Why a support SLI cannot be uptime and which condition needs a qualifier so the bot does not learn to never escalate, why the denominator exclusion list is the easiest back door for faking the number, why 99.9% in support turns the freeze into a permanent one and how to pick the lowest target that still keeps the customer satisfied, what separates consumption from burn rate and why each fails on its own, where the 14.4x and 3x thresholds come from, and why the three band policy has to be signed before the first incident.',
        category: 'Reliability',
      },
      es: {
        title: 'Presupuesto de error en atención automatizada: cuándo dejar de desplegar',
        excerpt:
          'La decisión de pausar el roadmap siempre termina tomándola quien grita más fuerte. Por qué el SLI de atención no puede ser uptime y qué condición necesita un calificador para que el bot no aprenda a nunca escalar, por qué la lista de exclusiones del denominador es la puerta trasera más fácil para maquillar el número, por qué 99,9% en atención vuelve permanente el congelamiento y cómo elegir el objetivo más bajo que todavía mantiene al cliente satisfecho, qué separa el consumo de la tasa de quema y por qué cada uno falla por separado, de dónde salen los umbrales de 14,4x y 3x, y por qué la política de tres franjas tiene que estar firmada antes del primer incidente.',
        category: 'Confiabilidad',
      },
    },
  },
  {
    slug: 'timeout-cascata-retry-cliente-derruba-servico-que-ia-se-recuperar',
    date: '2026-08-22',
    readTime: '16 min',
    keywords: {
      pt: 'timeout em cascata, falha em cascata, retry, amplificacao de retry, prazo propagado, deadline, cancelamento, trabalho orfao, backoff com jitter, orcamento de tentativas',
      en: 'cascading timeout, cascading failure, retry, retry amplification, deadline propagation, deadline, cancellation, orphaned work, jittered backoff, retry budget',
      es: 'timeout en cascada, falla en cascada, retry, amplificacion de retry, plazo propagado, deadline, cancelacion, trabajo huerfano, backoff con jitter, presupuesto de reintentos',
    },
    content: {
      pt: {
        title: 'Timeout em cascata: por que o retry do cliente derruba o serviço que ia se recuperar',
        excerpt:
          'O banco ficou lento por quarenta segundos e o incidente durou vinte e dois minutos. Por que o timeout é uma decisão de quem espera e não interrompe o trabalho de quem executa, e por que esse trabalho órfão é a matéria-prima da cascata, por que timeouts configurados isoladamente em cada camada se compõem num pior caso que ninguém escreveu e o que muda quando o prazo entra pela borda como instante de expiração, por que retry em mais de uma camada multiplica a carga na dependência já degradada e qual orçamento substitui o contador local, por que o cancelamento precisa chegar até o banco e não só até o driver, por que rejeitar cedo vale mais que enfileirar mais, e qual teste de latência injetada prova que a cascata não volta.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Cascading timeouts: why the client retry takes down the service that was recovering',
        excerpt:
          'The database was slow for forty seconds and the incident lasted twenty-two minutes. Why a timeout is a decision made by the side that waits and does not interrupt the work on the side that executes, and why that orphaned work is the raw material of the cascade, why timeouts configured in isolation at each layer compose into a worst case nobody wrote and what changes when the deadline enters at the edge as an expiry instant, why retries in more than one layer multiply the load on the already degraded dependency and which budget replaces the local counter, why cancellation has to reach the database and not only the driver, why rejecting early beats queueing more, and which injected latency test proves the cascade does not come back.',
        category: 'Architecture',
      },
      es: {
        title: 'Timeout en cascada: por qué el retry del cliente tumba el servicio que iba a recuperarse',
        excerpt:
          'La base estuvo lenta durante cuarenta segundos y el incidente duró veintidós minutos. Por qué el timeout es una decisión de quien espera y no interrumpe el trabajo de quien ejecuta, y por qué ese trabajo huérfano es la materia prima de la cascada, por qué los timeouts configurados de forma aislada en cada capa se componen en un peor caso que nadie escribió y qué cambia cuando el plazo entra por el borde como instante de expiración, por qué el retry en más de una capa multiplica la carga en la dependencia ya degradada y qué presupuesto reemplaza al contador local, por qué la cancelación tiene que llegar hasta la base y no solo hasta el driver, por qué rechazar temprano vale más que encolar más, y qué prueba de latencia inyectada demuestra que la cascada no vuelve.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'contrato-saida-estruturada-quando-esquema-do-modelo-muda-sozinho',
    date: '2026-08-21',
    readTime: '16 min',
    keywords: {
      pt: 'contrato de saida estruturada, structured output, json schema, deriva de esquema, camada de adaptacao, coercao de tipo, enum desconhecido, teste de contrato, versao de modelo fixada, compatibilidade de schema',
      en: 'structured output contract, structured output, json schema, schema drift, adaptation layer, type coercion, unknown enum, contract testing, pinned model version, schema compatibility',
      es: 'contrato de salida estructurada, structured output, json schema, deriva de esquema, capa de adaptacion, coercion de tipo, enum desconocido, prueba de contrato, version de modelo fijada, compatibilidad de schema',
    },
    content: {
      pt: {
        title: 'Contrato de saída estruturada: quando o esquema do modelo muda sozinho',
        excerpt:
          'O parser quebrou às três da manhã e ninguém tinha feito deploy. Por que o schema declarado garante a sintaxe mas não a semântica, e qual camada de falha passa direto pelo seu alerta, por que o formato do provedor nunca pode ser o contrato que atravessa o sistema e o que muda quando existe um adaptador único, por que enum desconhecido precisa virar bucket contado em vez de exceção que derruba tráfego, qual assimetria separa campo opcional novo de campo obrigatório novo, como detectar deriva com métrica por campo contra linha de base congelada em vez de com try/catch, e qual suíte de contrato roda contra o provedor real fora do pipeline de deploy.',
        category: 'Arquitetura',
      },
      en: {
        title: 'Structured output contract: when the model schema changes on its own',
        excerpt:
          'The parser broke at three in the morning and nobody had deployed anything. Why a declared schema guarantees syntax but not semantics, and which failure layer walks straight past your alert, why the provider format can never be the contract that crosses the system and what changes when a single adapter exists, why an unknown enum has to become a counted bucket instead of an exception that takes down traffic, which asymmetry separates a new optional field from a new required one, how to detect drift with per-field metrics against a frozen baseline instead of with try/catch, and which contract suite runs against the real provider outside the deploy pipeline.',
        category: 'Architecture',
      },
      es: {
        title: 'Contrato de salida estructurada: cuándo el esquema del modelo cambia solo',
        excerpt:
          'El parser se rompió a las tres de la mañana y nadie había hecho deploy. Por qué el schema declarado garantiza la sintaxis pero no la semántica, y qué capa de falla pasa de largo frente a tu alerta, por qué el formato del proveedor nunca puede ser el contrato que atraviesa el sistema y qué cambia cuando existe un adaptador único, por qué un enum desconocido tiene que volverse bucket contado en vez de excepción que tumba tráfico, qué asimetría separa un campo opcional nuevo de uno obligatorio nuevo, cómo detectar deriva con métrica por campo contra una línea de base congelada en vez de con try/catch, y qué suite de contrato corre contra el proveedor real fuera del pipeline de deploy.',
        category: 'Arquitectura',
      },
    },
  },
  {
    slug: 'amostragem-trace-producao-guardar-o-que-explica-o-incidente',
    date: '2026-08-20',
    readTime: '16 min',
    keywords: {
      pt: 'amostragem de trace, tail-based sampling, head-based sampling, observabilidade, opentelemetry, w3c trace context, traceparent, cota de retencao, cauda de latencia, investigacao de incidente',
      en: 'trace sampling, tail-based sampling, head-based sampling, observability, opentelemetry, w3c trace context, traceparent, retention quota, latency tail, incident investigation',
      es: 'muestreo de trace, tail-based sampling, head-based sampling, observabilidad, opentelemetry, w3c trace context, traceparent, cuota de retencion, cola de latencia, investigacion de incidente',
    },
    content: {
      pt: {
        title: 'Amostragem de trace em produção: guardar o que explica o incidente',
        excerpt:
          'O incidente durou onze minutos e o painel só tem traces de requisições que funcionaram. Por que a amostragem uniforme preserva a distribuição do tráfego e por isso descarta justamente a classe rara que explica a falha, por que aumentar a taxa não resolve e a raiz do problema é decidir antes de saber o resultado, como escrever uma política que força retenção para erro e cauda de latência e limita o tráfego comum com cota por segundo em vez de porcentagem, por que a decisão precisa viajar no traceparent para o trace não sair pela metade entre serviços, o que quebra quando você calcula taxa de erro e percentil em cima de amostra enviesada, e quais testes e alertas provam que a política ainda guarda o raro.',
        category: 'Observabilidade',
      },
      en: {
        title: 'Trace sampling in production: keeping what explains the incident',
        excerpt:
          'The incident lasted eleven minutes and the explorer only has traces of requests that worked. Why uniform sampling preserves the traffic distribution and therefore discards exactly the rare class that explains the failure, why raising the rate does not fix it and the root problem is deciding before knowing the outcome, how to write a policy that forces retention for errors and the latency tail and caps ordinary traffic with a per-second quota instead of a percentage, why the decision has to travel in the traceparent so the trace does not come out half missing across services, what breaks when you compute error rate and percentiles on top of a biased sample, and which tests and alerts prove the policy still keeps the rare.',
        category: 'Observability',
      },
      es: {
        title: 'Muestreo de trace en producción: guardar lo que explica el incidente',
        excerpt:
          'El incidente duró once minutos y el panel solo tiene traces de peticiones que funcionaron. Por qué el muestreo uniforme preserva la distribución del tráfico y por eso descarta justamente la clase rara que explica la falla, por qué subir la tasa no lo resuelve y la raíz del problema es decidir antes de conocer el resultado, cómo escribir una política que fuerza la retención para el error y la cola de latencia y limita el tráfico común con una cuota por segundo en vez de un porcentaje, por qué la decisión tiene que viajar en el traceparent para que el trace no salga a medias entre servicios, qué se rompe cuando calculas tasa de error y percentiles sobre una muestra sesgada, y qué pruebas y alertas demuestran que la política sigue guardando lo raro.',
        category: 'Observabilidad',
      },
    },
  },
  {
    slug: 'chave-idempotencia-webhook-pagamento-cobrar-uma-vez-so',
    date: '2026-08-19',
    readTime: '16 min',
    keywords: {
      pt: 'chave de idempotencia, webhook de pagamento, entrega pelo menos uma vez, cobranca duplicada, restricao de unicidade, evento fora de ordem, tabela de saida, outbox transacional, teste de reentrega, integracao de pagamento',
      en: 'idempotency key, payment webhook, at-least-once delivery, duplicate charge, uniqueness constraint, out of order event, outbox table, transactional outbox, redelivery test, payment integration',
      es: 'clave de idempotencia, webhook de pago, entrega al menos una vez, cobro duplicado, restriccion de unicidad, evento fuera de orden, tabla de salida, outbox transaccional, prueba de reentrega, integracion de pago',
    },
    content: {
      pt: {
        title: 'Chave de idempotência em webhook de pagamento: cobrar uma vez só',
        excerpt:
          'O provedor entrega o mesmo evento três vezes e o cliente recebe três créditos, sem que ninguém tenha escrito um bug. Por que a reentrega é o contrato do provedor e não uma falha dele, por que deduplicar pelo identificador do evento falha quando dois eventos distintos descrevem o mesmo efeito e como derivar a chave de recurso, transição e referência externa, por que a checagem precisa ser uma restrição de unicidade dentro da mesma transação e não um SELECT antes do INSERT, por que idempotência não impede regressão de estado e qual guarda de ordem resolve isso, como tirar e-mail e chamada externa de dentro da transação com uma tabela de saída, e quais três testes provam que a duplicata não passa.',
        category: 'Integrações',
      },
      en: {
        title: 'Idempotency key in payment webhooks: charging exactly once',
        excerpt:
          'The provider delivers the same event three times and the customer gets three credits, without anyone having written a bug. Why redelivery is the provider contract and not a failure of it, why deduplicating by event identifier fails when two distinct events describe the same effect and how to derive the key from resource, transition and external reference, why the check must be a uniqueness constraint inside the same transaction rather than a SELECT before the INSERT, why idempotency does not prevent state regression and which ordering guard solves it, how to move email and external calls out of the transaction with an outbox table, and which three tests prove the duplicate does not get through.',
        category: 'Integrations',
      },
      es: {
        title: 'Clave de idempotencia en webhook de pago: cobrar una sola vez',
        excerpt:
          'El proveedor entrega el mismo evento tres veces y el cliente recibe tres créditos, sin que nadie haya escrito un bug. Por qué la reentrega es el contrato del proveedor y no una falla suya, por qué deduplicar por el identificador del evento falla cuando dos eventos distintos describen el mismo efecto y cómo derivar la clave de recurso, transición y referencia externa, por qué la verificación tiene que ser una restricción de unicidad dentro de la misma transacción y no un SELECT antes del INSERT, por qué la idempotencia no impide la regresión de estado y qué guarda de orden lo resuelve, cómo sacar el correo y la llamada externa de dentro de la transacción con una tabla de salida, y qué tres pruebas demuestran que el duplicado no pasa.',
        category: 'Integraciones',
      },
    },
  },
  {
    slug: 'sinal-abandono-chat-detectar-desistencia-antes-do-cliente-sumir',
    date: '2026-08-18',
    readTime: '15 min',
    keywords: {
      pt: 'sinal de abandono no chat, abandono silencioso, desistencia do cliente, limiar de silencio, escore de risco de abandono, intervencao proativa, grupo de controle, taxa de recuperacao, atendimento automatizado, anthropic',
      en: 'chat abandonment signal, silent abandonment, customer drop-off, silence threshold, abandonment risk score, proactive intervention, control group, recovery rate, automated support, anthropic',
      es: 'senal de abandono en el chat, abandono silencioso, desercion del cliente, umbral de silencio, score de riesgo de abandono, intervencion proactiva, grupo de control, tasa de recuperacion, atencion automatizada, anthropic',
    },
    content: {
      pt: {
        title: 'Sinal de abandono no chat: detectar a desistência antes do cliente sumir',
        excerpt:
          'O cliente que reclama é o barato de tratar; o caro é o que simplesmente para de responder e nunca aparece em métrica nenhuma. Por que o abandono não é um evento e sim a ausência de um, e o que isso exige da arquitetura do fluxo, por que um limiar único de silêncio quebra em canal assíncrono e como derivá-lo da distribuição real por canal e etapa, quais sinais aparecem antes do silêncio e por que um escore aditivo com componentes visíveis vence um modelo na primeira versão, por que a ação certa vem do componente dominante e não do total, e por que sem grupo de controle permanente a taxa de recuperação não significa nada.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Chat abandonment signal: detecting the drop-off before the customer leaves',
        excerpt:
          'The customer who complains is the cheap one to handle; the expensive one simply stops replying and never shows up in any metric. Why abandonment is not an event but the absence of one, and what that demands from the architecture of the flow, why a single silence threshold breaks on asynchronous channels and how to derive it from the real distribution per channel and stage, which signals appear before the silence and why an additive score with visible components beats a model in the first version, why the right action comes from the dominant component and not from the total, and why without a permanent control group the recovery rate means nothing.',
        category: 'Applied AI',
      },
      es: {
        title: 'Señal de abandono en el chat: detectar la deserción antes de que el cliente se vaya',
        excerpt:
          'El cliente que reclama es el barato de atender; el caro es el que simplemente deja de responder y nunca aparece en ninguna métrica. Por qué el abandono no es un evento sino la ausencia de uno, y qué exige eso de la arquitectura del flujo, por qué un umbral único de silencio se rompe en canal asíncrono y cómo derivarlo de la distribución real por canal y etapa, qué señales aparecen antes del silencio y por qué un score aditivo con componentes visibles le gana a un modelo en la primera versión, por qué la acción correcta viene del componente dominante y no del total, y por qué sin grupo de control permanente la tasa de recuperación no significa nada.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'quota-contexto-por-cliente-conversa-longa-vira-prejuizo',
    date: '2026-08-17',
    readTime: '15 min',
    keywords: {
      pt: 'quota de contexto, custo por conversa, conversa longa, custo quadratico de llm, janela de contexto, compressao de historico, fato duravel, conversa em laco, teto de gasto, anthropic',
      en: 'context quota, cost per conversation, long conversation, quadratic llm cost, context window, history compression, durable fact, looping conversation, spend cap, anthropic',
      es: 'cuota de contexto, costo por conversacion, conversacion larga, costo cuadratico de llm, ventana de contexto, compresion de historial, hecho durable, conversacion en bucle, techo de gasto, anthropic',
    },
    content: {
      pt: {
        title: 'Quota de contexto por cliente: quando a conversa longa vira prejuízo',
        excerpt:
          'A fatura subiu trinta por cento, o número de conversas ficou igual, e ninguém sabe explicar a diferença. Por que o custo de uma conversa cresce com o quadrado do número de turnos e não de forma linear, por que a média por conversa é inútil e a métrica que decide a política é a concentração na cauda, qual é a diferença entre quota de contexto, teto de gasto e limite de janela, como alocar o histórico em camadas onde a transcrição cede primeiro e os fatos duráveis nunca saem, por que resumir precisa acontecer antes do descarte e nunca depois, e por que a conversa em laço exige gatilho de saída em vez de mais compressão.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Per-customer context quota: when a long conversation becomes a loss',
        excerpt:
          'The bill went up thirty percent, the number of conversations stayed flat, and nobody can explain the difference. Why the cost of a conversation grows with the square of the number of turns rather than linearly, why the per-conversation average is useless and the metric that decides the policy is tail concentration, what separates a context quota from a spend cap and a window limit, how to allocate history in layers where the transcript gives way first and durable facts never leave, why summarizing must happen before the discard and never after, and why a looping conversation needs an exit trigger instead of more compression.',
        category: 'Applied AI',
      },
      es: {
        title: 'Cuota de contexto por cliente: cuándo la conversación larga se vuelve pérdida',
        excerpt:
          'La factura subió treinta por ciento, la cantidad de conversaciones quedó igual, y nadie sabe explicar la diferencia. Por qué el costo de una conversación crece con el cuadrado de la cantidad de turnos y no de forma lineal, por qué el promedio por conversación es inútil y la métrica que decide la política es la concentración en la cola, cuál es la diferencia entre cuota de contexto, techo de gasto y límite de ventana, cómo asignar el historial en capas donde la transcripción cede primero y los hechos durables nunca salen, por qué resumir tiene que ocurrir antes del descarte y nunca después, y por qué la conversación en bucle exige un disparador de salida en vez de más compresión.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'roteamento-conversa-entre-agentes-especializados-sem-perder-contexto',
    date: '2026-08-16',
    readTime: '15 min',
    keywords: {
      pt: 'roteamento entre agentes, agentes especializados, pacote de transferencia, handoff de conversa, perda de contexto, laco de transferencia, autoridade do agente, classificador de intencao, eval de roteamento, anthropic',
      en: 'agent routing, specialized agents, handoff package, conversation handoff, context loss, handoff loop, agent authority, intent classifier, routing eval, anthropic',
      es: 'enrutamiento entre agentes, agentes especializados, paquete de transferencia, handoff de conversacion, perdida de contexto, bucle de transferencia, autoridad del agente, clasificador de intencion, eval de enrutamiento, anthropic',
    },
    content: {
      pt: {
        title: 'Roteamento de conversa entre agentes especializados sem perder o contexto',
        excerpt:
          'O cliente explica o problema em quatro mensagens, o agente transfere e o próximo abre com "em que posso ajudar?". Por que trocar de agente não é trocar de prompt e quais três coisas se perdem de forma independente na fronteira, qual é a estrutura mínima de um pacote de transferência que separa fato de hipótese e de compromisso, por que autoridade nunca deve viajar junto com o contexto, como garantir terminação no roteador para o cliente não circular entre filas, por que cada transferência invalida o cache de prefixo e faz o custo crescer com o tamanho da conversa, e por que o roteador precisa de conjunto de avaliação próprio, separado dos especialistas que ele orquestra.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Routing conversations between specialized agents without losing context',
        excerpt:
          'The customer explains the problem across four messages, the agent transfers, and the next one opens with "how can I help you?". Why switching agents is not switching prompts and which three things are lost independently at the boundary, what the minimum structure of a handoff package that separates fact from hypothesis and commitment looks like, why authority must never travel with the context, how to guarantee termination in the router so the customer does not circle between queues, why every handoff invalidates the prefix cache and makes cost grow with conversation length, and why the router needs its own evaluation set, separate from the specialists it orchestrates.',
        category: 'Applied AI',
      },
      es: {
        title: 'Enrutamiento de conversación entre agentes especializados sin perder el contexto',
        excerpt:
          'El cliente explica el problema en cuatro mensajes, el agente transfiere y el siguiente abre con "¿en qué puedo ayudarte?". Por qué cambiar de agente no es cambiar de prompt y qué tres cosas se pierden de forma independiente en la frontera, cuál es la estructura mínima de un paquete de transferencia que separa hecho de hipótesis y de compromiso, por qué la autoridad nunca debe viajar junto con el contexto, cómo garantizar la terminación en el enrutador para que el cliente no circule entre filas, por qué cada transferencia invalida la caché de prefijo y hace crecer el costo con el tamaño de la conversación, y por qué el enrutador necesita su propio conjunto de evaluación, separado de los especialistas que orquesta.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'testes-regressao-ferramentas-agente-contrato-antes-do-prompt',
    date: '2026-08-15',
    readTime: '15 min',
    keywords: {
      pt: 'teste de regressao de ferramenta, contrato de tool use, snapshot de esquema de ferramenta, selecao de ferramenta do agente, caso negativo de ferramenta, contrato de retorno, portao de pipeline para agente, mineracao de casos de teste, versao do modelo e selecao, anthropic',
      en: 'tool regression testing, tool use contract, tool schema snapshot, agent tool selection, negative tool case, return contract, agent pipeline gate, test case mining, model version and selection, anthropic',
      es: 'prueba de regresion de herramienta, contrato de tool use, snapshot de esquema de herramienta, seleccion de herramienta del agente, caso negativo de herramienta, contrato de retorno, compuerta de pipeline para agente, mineria de casos de prueba, version del modelo y seleccion, anthropic',
    },
    content: {
      pt: {
        title: 'Testes de regressão para ferramentas do agente: contrato antes do prompt',
        excerpt:
          'O agente parou de consultar o rastreamento de pedido, ninguém mexeu no prompt e nenhum teste falhou, porque o que quebrou fica exatamente entre o teste de API e o eval de prompt. Por que uma ferramenta tem três contratos que envelhecem em ritmos diferentes e o time testa só um, como um snapshot de esquema com hashes separados para invocação e descoberta pega a quebra em milissegundos sem chamar o provedor, por que o caso negativo que quase ninguém escreve é o que impede o agente de consultar estoque para responder bom dia, por que o retorno da ferramenta também é contrato e o dublê que envelhece é pior que não ter teste, e por que trocar a versão do modelo precisa disparar a suíte completa mesmo sem uma linha de código alterada.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Regression tests for agent tools: contract before prompt',
        excerpt:
          'The agent stopped looking up order tracking, nobody touched the prompt and no test failed, because what broke sits exactly between the API test and the prompt eval. Why a tool has three contracts that age at different rates and the team tests only one, how a schema snapshot with separate hashes for invocation and discovery catches the break in milliseconds with no provider call, why the negative case almost nobody writes is what stops the agent from querying inventory to answer good morning, why the tool return is a contract too and an aging double is worse than no test, and why changing the model version must trigger the full suite even with no line of code altered.',
        category: 'Applied AI',
      },
      es: {
        title: 'Pruebas de regresión para herramientas del agente: contrato antes del prompt',
        excerpt:
          'El agente dejó de consultar el seguimiento de pedidos, nadie tocó el prompt y ninguna prueba falló, porque lo que se rompió está exactamente entre la prueba de API y el eval de prompt. Por qué una herramienta tiene tres contratos que envejecen a ritmos distintos y el equipo prueba solo uno, cómo un snapshot de esquema con hashes separados para invocación y descubrimiento atrapa la ruptura en milisegundos sin llamar al proveedor, por qué el caso negativo que casi nadie escribe es lo que impide que el agente consulte el inventario para responder buenos días, por qué el retorno de la herramienta también es contrato y un doble que envejece es peor que no tener prueba, y por qué cambiar la versión del modelo debe disparar la suite completa aunque no se haya alterado una línea de código.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'rollback-base-conhecimento-voltar-indice-sem-derrubar-atendimento',
    date: '2026-08-14',
    readTime: '15 min',
    keywords: {
      pt: 'rollback de base de conhecimento, versionar indice vetorial, indice imutavel, ponteiro de producao, rollback de embedding, reindexacao parcial, portao de qualidade de recuperacao, retencao de indice, versao de indice na interacao, anthropic',
      en: 'knowledge base rollback, vector index versioning, immutable index, production pointer, embedding rollback, partial reindexing, retrieval quality gate, index retention, index version on interaction, anthropic',
      es: 'rollback de base de conocimiento, versionado de indice vectorial, indice inmutable, puntero de produccion, rollback de embedding, reindexacion parcial, compuerta de calidad de recuperacion, retencion de indice, version de indice en la interaccion, anthropic',
    },
    content: {
      pt: {
        title: 'Rollback de base de conhecimento: voltar o índice sem derrubar o atendimento',
        excerpt:
          'A reindexação da terça trocou o parser, na quarta o agente cita a política antiga e a pergunta "dá para voltar o índice de ontem?" recebe um "não exatamente". Por que um índice escrito por upsert sobre coleção de nome fixo simplesmente não tem rollback, como um índice imutável identificado por hash de conteúdo, modelo, dimensão e chunking transforma três horas de reprocessamento numa troca de ponteiro em segundos, por que reindexar parcialmente ao trocar o modelo de embedding é a decisão que mais prolonga incidente, qual portão de recuperação pega a build ruim antes do cliente, e por que gravar a versão do índice em cada interação é o item mais barato hoje e impossível de reconstruir depois.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Knowledge base rollback: reverting the index without taking support down',
        excerpt:
          'Tuesday\'s reindex swapped the parser, on Wednesday the agent cites the old policy, and the question "can we roll back to yesterday\'s index?" gets a "not exactly". Why an index written by upsert over a fixed-name collection simply has no rollback, how an immutable index identified by a hash of content, model, dimensionality and chunking turns three hours of reprocessing into a seconds-long pointer swap, why partial reindexing when the embedding model changes is the decision that most prolongs an incident, which retrieval gate catches the bad build before the customer does, and why recording the index version on every interaction is the cheapest item today and impossible to reconstruct later.',
        category: 'Applied AI',
      },
      es: {
        title: 'Rollback de base de conocimiento: volver el índice sin tirar la atención',
        excerpt:
          'La reindexación del martes cambió el parser, el miércoles el agente cita la política vieja y la pregunta "¿se puede volver al índice de ayer?" recibe un "no exactamente". Por qué un índice escrito por upsert sobre una colección de nombre fijo simplemente no tiene rollback, cómo un índice inmutable identificado por hash de contenido, modelo, dimensión y chunking convierte tres horas de reprocesamiento en un cambio de puntero de segundos, por qué reindexar parcialmente al cambiar el modelo de embedding es la decisión que más prolonga el incidente, qué compuerta de recuperación atrapa la build mala antes que el cliente, y por qué grabar la versión del índice en cada interacción es lo más barato hoy e imposible de reconstruir después.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'orcamento-latencia-por-etapa-onde-cortar-quando-resposta-demora',
    date: '2026-08-13',
    readTime: '15 min',
    keywords: {
      pt: 'orcamento de latencia, latencia por etapa, caminho critico de agente, tempo ate o primeiro token, streaming de resposta, paralelizar etapas, adiar trabalho para fora do caminho critico, fila duravel, teto por rota, anthropic',
      en: 'latency budget, per stage latency, agent critical path, time to first token, response streaming, parallelizing stages, deferring work off the critical path, durable queue, per route ceiling, anthropic',
      es: 'presupuesto de latencia, latencia por etapa, camino critico del agente, tiempo hasta el primer token, streaming de respuesta, paralelizar etapas, diferir trabajo fuera del camino critico, cola durable, techo por ruta, anthropic',
    },
    content: {
      pt: {
        title: 'Orçamento de latência por etapa: onde cortar quando a resposta demora demais',
        excerpt:
          'O time otimiza duas semanas, a latência cai de nove segundos para oito e meio, e ninguém sabe explicar por que rendeu tão pouco. Por que um número agregado não é diagnosticável e um orçamento com teto por etapa é, por que a soma das etapas quase nunca fecha com o total e o que esse buraco revela sobre a sua infraestrutura, por que paralelizar o que é independente vem antes de cortar qualquer coisa, qual é a fronteira exata entre o que pode sair do caminho crítico e o que precisa ser verificado antes da resposta, e por que depois de tudo isso a decisão que sobra deixa de ser técnica e vira produto.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Latency budget per stage: where to cut when the answer takes too long',
        excerpt:
          'The team optimizes for two weeks, latency drops from nine seconds to eight and a half, and nobody can explain why it paid so little. Why an aggregate number is not diagnosable and a budget with a ceiling per stage is, why the sum of the stages almost never matches the total and what that gap reveals about your infrastructure, why parallelizing what is independent comes before cutting anything, where exactly the boundary sits between what can leave the critical path and what must be verified before the answer, and why after all of that the remaining decision stops being technical and becomes product.',
        category: 'Applied AI',
      },
      es: {
        title: 'Presupuesto de latencia por etapa: dónde cortar cuando la respuesta tarda demasiado',
        excerpt:
          'El equipo optimiza dos semanas, la latencia baja de nueve segundos a ocho y medio, y nadie sabe explicar por qué rindió tan poco. Por qué un número agregado no es diagnosticable y un presupuesto con techo por etapa sí lo es, por qué la suma de las etapas casi nunca cierra con el total y qué revela ese hueco sobre tu infraestructura, por qué paralelizar lo independiente viene antes de cortar cualquier cosa, dónde está exactamente la frontera entre lo que puede salir del camino crítico y lo que debe verificarse antes de la respuesta, y por qué después de todo eso la decisión que queda deja de ser técnica y se vuelve producto.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'fila-revisao-humana-quais-respostas-agente-merecem-auditoria',
    date: '2026-08-13',
    readTime: '15 min',
    keywords: {
      pt: 'fila de revisao humana, auditoria de respostas de agente, amostragem por prioridade, elevacao sobre aleatoria, orcamento de atencao, sinais preditivos de erro, conjunto de avaliacao a partir da revisao, concordancia entre revisores, cobertura de revisao, anthropic',
      en: 'human review queue, agent answer auditing, priority sampling, lift over random, attention budget, error predictive signals, evaluation set from review, inter reviewer agreement, review coverage, anthropic',
      es: 'fila de revision humana, auditoria de respuestas del agente, muestreo por prioridad, elevacion sobre aleatoria, presupuesto de atencion, senales predictivas de error, conjunto de evaluacion desde la revision, concordancia entre revisores, cobertura de revision, anthropic',
    },
    content: {
      pt: {
        title: 'Fila de revisão humana: escolher quais respostas do agente merecem auditoria',
        excerpt:
          'Duas pessoas conseguem revisar seiscentas respostas por mês num sistema que responde quarenta mil vezes, e a escolha padrão de sortear ao acaso faz o revisor passar o turno confirmando que respostas certas estão certas. Por que estimar a taxa de erro e encontrar erro são objetivos opostos que exigem fatias separadas do mesmo orçamento, quais três sinais já existem nos seus dados e rendem mais que a confiança do modelo, por que a fila precisa ser dimensionada pela capacidade do turno e o excedente descartado todo dia em vez de acumulado, como fazer cada veredito negativo já nascer como caso candidato do conjunto de avaliação, e por que a elevação sobre a aleatória é a única métrica que justifica a máquina inteira.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Human review queue: choosing which agent answers deserve an audit',
        excerpt:
          'Two people can review six hundred answers a month in a system that answers forty thousand times, and the default choice of drawing at random makes the reviewer spend the shift confirming that correct answers are correct. Why estimating the error rate and finding errors are opposite goals requiring separate slices of the same budget, which three signals already exist in your data and outperform model confidence, why the queue must be sized by shift capacity with the overflow discarded daily rather than accumulated, how to make every negative verdict be born as a candidate evaluation set case, and why lift over random is the only metric that justifies the whole machine.',
        category: 'Applied AI',
      },
      es: {
        title: 'Fila de revisión humana: elegir qué respuestas del agente merecen auditoría',
        excerpt:
          'Dos personas pueden revisar seiscientas respuestas por mes en un sistema que responde cuarenta mil veces, y la elección por defecto de sortear al azar hace que el revisor pase el turno confirmando que respuestas correctas están correctas. Por qué estimar la tasa de error y encontrar errores son objetivos opuestos que exigen porciones separadas del mismo presupuesto, qué tres señales ya existen en tus datos y rinden más que la confianza del modelo, por qué la fila debe dimensionarse por la capacidad del turno y el excedente descartarse todos los días en vez de acumularse, cómo hacer que cada veredicto negativo nazca ya como caso candidato del conjunto de evaluación, y por qué la elevación sobre la aleatoria es la única métrica que justifica toda la maquinaria.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'aquecimento-indice-vetorial-primeira-consulta-do-dia-lenta',
    date: '2026-08-11',
    readTime: '14 min',
    keywords: {
      pt: 'aquecimento de indice vetorial, partida fria em rag, latencia da primeira consulta, cache frio, prontidao e vivacidade, arquivo mapeado em memoria, indice quente parcial, percentil por estado, busca por vizinho aproximado, anthropic',
      en: 'vector index warm-up, rag cold start, first query latency, cold cache, readiness and liveness, memory mapped index file, partial hot index, percentile per state, approximate nearest neighbor search, anthropic',
      es: 'calentamiento de indice vectorial, arranque frio en rag, latencia de la primera consulta, cache fria, preparacion y vitalidad, archivo mapeado en memoria, indice caliente parcial, percentil por estado, busqueda por vecino aproximado, anthropic',
    },
    content: {
      pt: {
        title: 'Aquecimento de índice vetorial: por que a primeira consulta do dia é lenta',
        excerpt:
          'A primeira consulta da manhã leva oito segundos, a segunda leva quatrocentos milissegundos, e a média do dia esconde as duas. Por que o tempo não está só no modelo de embedding, mas em quatro caches frios independentes, por que uma consulta sintética no boot aquece a vizinhança de um único ponto do grafo e deixa o resto gelado, por que o teste de prontidão que responde pronto antes de aquecer joga o custo direto no primeiro cliente, quando pré-carregar tudo na memória perde para um índice quente parcial, e por que a única métrica que enxerga o problema é o percentil rotulado por estado do processo em vez do percentil agregado.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Vector index warm-up: why the first query of the day is slow',
        excerpt:
          'The first query of the morning takes eight seconds, the second takes four hundred milliseconds, and the daily average hides both. Why the time is not only in the embedding model but in four independent cold caches, why a synthetic query at boot warms the neighborhood of a single point in the graph and leaves the rest frozen, why a readiness probe that answers ready before warming throws the cost straight at the first customer, when preloading everything into memory loses to a partial hot index, and why the only metric that sees the problem is a percentile labeled by process state rather than the aggregate percentile.',
        category: 'Applied AI',
      },
      es: {
        title: 'Calentamiento de índice vectorial: por qué la primera consulta del día es lenta',
        excerpt:
          'La primera consulta de la mañana tarda ocho segundos, la segunda tarda cuatrocientos milisegundos, y el promedio del día esconde las dos. Por qué el tiempo no está solo en el modelo de embedding sino en cuatro cachés frías independientes, por qué una consulta sintética en el arranque calienta la vecindad de un único punto del grafo y deja el resto helado, por qué la prueba de preparación que responde listo antes de calentar tira el costo directo al primer cliente, cuándo precargar todo en memoria pierde contra un índice caliente parcial, y por qué la única métrica que ve el problema es el percentil etiquetado por estado del proceso en vez del percentil agregado.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'retencao-dados-sistema-ia-o-que-guardar-quanto-tempo-como-apagar',
    date: '2026-08-10',
    readTime: '15 min',
    keywords: {
      pt: 'retencao de dados, lgpd em sistema de ia, exclusao de dado pessoal, prazo de retencao, expurgo automatico, indice vetorial e privacidade, anonimizacao de eval, trace com conteudo redigido, backup e direito ao esquecimento, anthropic',
      en: 'data retention, privacy in ai systems, personal data deletion, retention period, automated purge, vector index and privacy, eval anonymization, redacted trace content, backup and right to erasure, anthropic',
      es: 'retencion de datos, privacidad en sistemas de ia, eliminacion de dato personal, plazo de retencion, purga automatica, indice vectorial y privacidad, anonimizacion de eval, trace con contenido redactado, backup y derecho al olvido, anthropic',
    },
    content: {
      pt: {
        title: 'Retenção de dados em sistema com IA: o que guardar, por quanto tempo e como apagar',
        excerpt:
          'A mesma frase do cliente está na conversa, no payload do webhook, no trace, no índice vetorial, na memória do agente, no cache, no eval e num log que alguém deixou verboso em março, e o time apaga só a primeira. Como inventariar as oito cópias com dono, propósito e prazo, por que derivar o prazo do propósito em vez do padrão da ferramenta de log, por que separar conteúdo de metadado resolve a tensão entre apagar e continuar operando, por que apagar de índice vetorial e de conjunto de avaliação é tecnicamente diferente de apagar de tabela, como rodar expurgo em lotes sem travar o banco, e por que a métrica certa é a idade do registro mais velho vivo em vez do número de linhas apagadas.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Data retention in an AI system: what to keep, for how long and how to delete it',
        excerpt:
          'The same customer sentence lives in the conversation, the webhook payload, the trace, the vector index, the agent memory, the cache, the eval and a log someone left verbose back in March, and the team deletes only the first one. How to inventory the eight copies with owner, purpose and deadline, why deadlines should come from purpose instead of the log tool default, why separating content from metadata resolves the tension between deleting and staying operational, why deleting from a vector index and an evaluation set is technically different from deleting from a table, how to run batched purges without locking the database, and why the right metric is the age of the oldest surviving record rather than the number of rows deleted.',
        category: 'Applied AI',
      },
      es: {
        title: 'Retención de datos en un sistema con IA: qué guardar, por cuánto tiempo y cómo borrarlo',
        excerpt:
          'La misma frase del cliente está en la conversación, en el payload del webhook, en el trace, en el índice vectorial, en la memoria del agente, en la caché, en el eval y en un log que alguien dejó verboso en marzo, y el equipo borra solo la primera. Cómo inventariar las ocho copias con dueño, propósito y plazo, por qué derivar el plazo del propósito en vez del valor por defecto de la herramienta de logs, por qué separar contenido de metadato resuelve la tensión entre borrar y seguir operando, por qué borrar de un índice vectorial y de un conjunto de evaluación es técnicamente distinto de borrar de una tabla, cómo correr purgas en lotes sin trabar la base, y por qué la métrica correcta es la edad del registro más viejo vivo y no la cantidad de filas borradas.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'congelar-conjunto-avaliacao-eval-envelhece-como-renovar',
    date: '2026-08-09',
    readTime: '15 min',
    keywords: {
      pt: 'conjunto de avaliacao, eval de llm, nucleo congelado, janela rotativa, holdout selado, vazamento de caso de teste, otimizacao contra a regua, versionamento de eval, saturacao de metrica, anthropic',
      en: 'evaluation set, llm eval, frozen core, rotating window, sealed holdout, test case leakage, optimizing against the ruler, eval versioning, metric saturation, anthropic',
      es: 'conjunto de evaluacion, eval de llm, nucleo congelado, ventana rotativa, holdout sellado, filtracion de caso de prueba, optimizacion contra la regla, versionado de eval, saturacion de metrica, anthropic',
    },
    content: {
      pt: {
        title: 'Congelar o conjunto de avaliação: por que o seu eval envelhece e como renovar',
        excerpt:
          'O eval passou de 78% para 94% em seis meses, e a explicação provável não é que o sistema melhorou: é que o conjunto envelheceu. Por que ele fica velho por deriva de tráfego, por vazamento de casos já corrigidos, por otimização contra a régua e por rótulo preso a uma política que mudou, como dividir o conjunto em núcleo congelado, janela rotativa e holdout selado com contratos de mudança diferentes, por que trocar a janela sem rodar o sistema atual nas duas versões destrói a série histórica, quais gatilhos dizem que chegou a hora, e por que reportar um índice único esconde exatamente a regressão que você menos pode deixar passar.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Freezing the evaluation set: why your eval ages and how to renew it',
        excerpt:
          'The eval went from 78% to 94% in six months, and the likely explanation is not that the system improved: it is that the set aged. Why it gets old through traffic drift, leakage of already fixed cases, optimizing against the ruler and labels tied to a policy that changed, how to split the set into a frozen core, a rotating window and a sealed holdout with different change contracts, why swapping the window without running the current system against both versions destroys the historical series, which triggers say it is time, and why reporting a single index hides exactly the regression you can least afford to miss.',
        category: 'Applied AI',
      },
      es: {
        title: 'Congelar el conjunto de evaluación: por qué tu eval envejece y cómo renovarlo',
        excerpt:
          'El eval pasó de 78% a 94% en seis meses, y la explicación probable no es que el sistema mejoró: es que el conjunto envejeció. Por qué se pone viejo por deriva de tráfico, por filtración de casos ya corregidos, por optimización contra la regla y por etiquetas atadas a una política que cambió, cómo dividir el conjunto en núcleo congelado, ventana rotativa y holdout sellado con contratos de cambio distintos, por qué cambiar la ventana sin correr el sistema actual en las dos versiones destruye la serie histórica, qué disparadores dicen que llegó el momento, y por qué reportar un índice único esconde justamente la regresión que menos podés dejar pasar.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'aquecimento-cache-prompt-pagar-prefixo-uma-vez',
    date: '2026-08-08',
    readTime: '14 min',
    keywords: {
      pt: 'cache de prompt, aquecimento de cache, prefixo estavel, ordenacao do prompt, taxa de acerto de cache, custo de llm, tempo de vida do cache, fragmentacao de prefixo, latencia ate o primeiro token, anthropic',
      en: 'prompt cache, cache warming, stable prefix, prompt ordering, cache hit rate, llm cost, cache lifetime, prefix fragmentation, time to first token, anthropic',
      es: 'cache de prompt, calentamiento de cache, prefijo estable, ordenacion del prompt, tasa de acierto de cache, costo de llm, tiempo de vida de la cache, fragmentacion de prefijo, tiempo hasta el primer token, anthropic',
    },
    content: {
      pt: {
        title: 'Aquecimento de cache de prompt: pagar o prefixo uma vez e reaproveitar',
        excerpt:
          'O cache de prompt é a otimização com melhor relação entre esforço e retorno em sistemas com LLM, e também a que mais gente liga errado: ele casa por prefixo exato de tokens desde a posição zero, então uma data com hora no topo do prompt do sistema já invalida tudo que vem depois. Por que ordenar o prompt por frequência de mudança é a única regra que importa, o que invalida o cache sem ninguém perceber e como travar isso com um teste de hash, por que o aquecimento com ping periódico só se paga acima de um volume por prefixo, como fatorar o bloco comum quando o sistema tem vinte e quatro prefixos concorrendo, e por que avaliar cache pela queda da fatura mistura tudo.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Prompt cache warming: paying for the prefix once and reusing it',
        excerpt:
          'Prompt caching is the best effort-to-return optimization in LLM systems, and also the one most people turn on incorrectly: it matches by exact token prefix from position zero, so a date with a time at the top of the system prompt already invalidates everything after it. Why ordering the prompt by frequency of change is the only rule that matters, what invalidates the cache without anyone noticing and how to lock it down with a hash test, why periodic-ping warming only pays off above a certain per-prefix volume, how to factor out the common block when the system has twenty-four prefixes competing, and why evaluating the cache by the drop in the bill mixes everything together.',
        category: 'Applied AI',
      },
      es: {
        title: 'Calentamiento de caché de prompt: pagar el prefijo una vez y reaprovecharlo',
        excerpt:
          'La caché de prompt es la optimización con mejor relación entre esfuerzo y retorno en sistemas con LLM, y también la que más gente activa mal: casa por prefijo exacto de tokens desde la posición cero, así que una fecha con hora arriba del prompt del sistema ya invalida todo lo que viene después. Por qué ordenar el prompt por frecuencia de cambio es la única regla que importa, qué invalida la caché sin que nadie lo note y cómo fijarlo con una prueba de hash, por qué el calentamiento con ping periódico solo se paga por encima de cierto volumen por prefijo, cómo factorizar el bloque común cuando el sistema tiene veinticuatro prefijos compitiendo, y por qué evaluar la caché por la caída de la factura lo mezcla todo.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'multi-idioma-bot-atendimento-detectar-responder-escalar',
    date: '2026-08-07',
    readTime: '14 min',
    keywords: {
      pt: 'bot de atendimento multi-idioma, deteccao de idioma, idioma como estado da conversa, detector com abstencao, rag multilingue, template por idioma, transbordo por idioma, metricas segmentadas por idioma, whatsapp cloud api, anthropic',
      en: 'multilingual support bot, language detection, language as conversation state, detector with abstention, multilingual rag, template per language, handoff per language, metrics segmented by language, whatsapp cloud api, anthropic',
      es: 'bot de atencion multiidioma, deteccion de idioma, idioma como estado de la conversacion, detector con abstencion, rag multilingue, plantilla por idioma, traspaso por idioma, metricas segmentadas por idioma, whatsapp cloud api, anthropic',
    },
    content: {
      pt: {
        title: 'Multi-idioma em bot de atendimento: detectar, responder e escalar sem misturar',
        excerpt:
          'O modelo já responde em qualquer idioma sem que você peça, e é justamente por isso que o projeto parece pronto no primeiro teste e quebra em produção. Por que o idioma é estado da conversa e não atributo da mensagem, por que o detector precisa poder dizer que não sabe em vez de chutar num "ok" de duas letras, por que a base de conhecimento é o gargalo real e quando índice separado por idioma deixa de ser preferência, como instruir a geração sem deixar o modelo espelhar o idioma do contexto, o que fazer quando o template não existe aprovado naquele idioma ou não há atendente na fila, e por que a média das métricas esconde exatamente o mercado que está quebrado.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Multilingual support bots: detecting, answering and escalating without mixing',
        excerpt:
          'The model already answers in any language without being asked, and that is precisely why the project looks finished on the first test and breaks in production. Why language is conversation state and not a message attribute, why the detector must be able to say it does not know instead of guessing on a two-letter "ok", why the knowledge base is the real bottleneck and when a separate index per language stops being a preference, how to instruct generation without letting the model mirror the context language, what to do when the template is not approved in that language or no agent is on the queue, and why the metric average hides exactly the market that is broken.',
        category: 'Applied AI',
      },
      es: {
        title: 'Bot de atención multiidioma: detectar, responder y escalar sin mezclar',
        excerpt:
          'El modelo ya responde en cualquier idioma sin que se lo pidas, y justamente por eso el proyecto parece listo en la primera prueba y se rompe en producción. Por qué el idioma es estado de la conversación y no atributo del mensaje, por qué el detector debe poder decir que no sabe en vez de adivinar en un "ok" de dos letras, por qué la base de conocimiento es el cuello de botella real y cuándo el índice separado por idioma deja de ser preferencia, cómo instruir la generación sin dejar que el modelo refleje el idioma del contexto, qué hacer cuando la plantilla no está aprobada en ese idioma o no hay agente en la fila, y por qué el promedio de las métricas esconde justamente el mercado que está roto.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'sandbox-ferramentas-limitar-o-que-agente-pode-executar',
    date: '2026-08-06',
    readTime: '14 min',
    keywords: {
      pt: 'sandbox de ferramentas, tool use seguro, agente de ia, autorizacao no ponto de execucao, validacao de argumento, isolamento de processo, teto de consumo por conversa, teste adversarial, prompt injection, anthropic',
      en: 'tool sandboxing, safe tool use, ai agent, authorization at execution point, argument validation, process isolation, per-conversation consumption cap, adversarial test, prompt injection, anthropic',
      es: 'sandbox de herramientas, tool use seguro, agente de ia, autorizacion en el punto de ejecucion, validacion de argumento, aislamiento de proceso, techo de consumo por conversacion, prueba adversarial, prompt injection, anthropic',
    },
    content: {
      pt: {
        title: 'Sandbox de ferramentas: limitar o que o agente pode executar de verdade',
        excerpt:
          'A ferramenta que você entregou ao agente executa, e nenhuma linha do prompt muda isso: o texto é uma sugestão estatística, o código que roda depois dela é uma execução real. Por que o prompt não é mecanismo de segurança e a entrada hostil nem precisa vir do cliente, como classificar ferramenta por efeito e não por nome, por que o identificador de quem pede nunca pode vir do argumento e a autorização precisa ser reavaliada no ponto de execução, como validar contra o esquema e depois contra o domínio, como isolar código gerado em processo com ambiente vazio e teto de tempo, memória e saída, e como testar a fuga em vez de torcer para o prompt segurar.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Tool sandboxing: bounding what the agent can actually execute',
        excerpt:
          'The tool you handed the agent executes, and no prompt line changes that: the text is a statistical suggestion, the code that runs after it is a real execution. Why the prompt is not a security mechanism and the hostile input does not even have to come from the customer, how to classify tools by effect and not by name, why the identifier of whoever is asking can never come from the argument and authorization has to be re-evaluated at the execution point, how to validate against the schema and then against the domain, how to isolate generated code in a process with an empty environment and ceilings on time, memory and output, and how to test the escape instead of hoping the prompt holds.',
        category: 'Applied AI',
      },
      es: {
        title: 'Sandbox de herramientas: acotar lo que el agente puede ejecutar de verdad',
        excerpt:
          'La herramienta que le entregaste al agente ejecuta, y ninguna línea del prompt cambia eso: el texto es una sugerencia estadística, el código que corre después es una ejecución real. Por qué el prompt no es mecanismo de seguridad y la entrada hostil ni siquiera necesita venir del cliente, cómo clasificar herramientas por efecto y no por nombre, por qué el identificador de quien pide nunca puede venir del argumento y la autorización debe reevaluarse en el punto de ejecución, cómo validar contra el esquema y después contra el dominio, cómo aislar código generado en un proceso con entorno vacío y techos de tiempo, memoria y salida, y cómo probar la fuga en vez de confiar en que el prompt aguante.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'feature-flag-fluxo-agente-ligar-comportamento-novo-para-poucos',
    date: '2026-08-05',
    readTime: '14 min',
    keywords: {
      pt: 'feature flag em agente de ia, rollout gradual, flag congelada na conversa, kill switch de ferramenta, ancora deterministica, conversao em ponto seguro, atribuicao por conversa, experimento em agente, estado do agente, anthropic',
      en: 'feature flag in ai agent, gradual rollout, flag frozen per conversation, tool kill switch, deterministic anchor, conversion at a safe point, per-conversation attribution, agent experiment, agent state, anthropic',
      es: 'feature flag en agente de ia, rollout gradual, flag congelada en la conversacion, kill switch de herramienta, ancla determinista, conversion en punto seguro, atribucion por conversacion, experimento en agente, estado del agente, anthropic',
    },
    content: {
      pt: {
        title: 'Feature flag em fluxo de agente: ligar comportamento novo para poucos',
        excerpt:
          'Num endpoint a flag é barata porque a decisão nasce e morre dentro da requisição; num fluxo de agente a unidade é a conversa, que dura dias, guarda estado entre os turnos e às vezes já executou uma ferramenta com efeito no mundo real. Por que avaliar a flag a cada turno produz um agente que troca de personalidade no meio, como congelar a decisão na criação da conversa e ancorá-la no identificador certo, quais flags podem virar no meio e quais não, como matar a variante ruim com conversão em ponto seguro em vez de quebrar quem está dentro, e por que a comparação entre variantes só significa algo com atribuição por desfecho.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Feature flags in an agent flow: turning new behavior on for a few',
        excerpt:
          'On an endpoint a flag is cheap because the decision is born and dies inside the request; in an agent flow the unit is the conversation, which lasts days, keeps state across turns and sometimes has already executed a tool with an effect in the real world. Why evaluating the flag on every turn produces an agent that changes personality midway, how to freeze the decision at conversation creation and anchor it on the right identifier, which flags may flip midway and which may not, how to kill the bad variant with conversion at a safe point instead of breaking whoever is inside, and why comparing variants only means something with per-outcome attribution.',
        category: 'Applied AI',
      },
      es: {
        title: 'Feature flag en flujo de agente: activar comportamiento nuevo para pocos',
        excerpt:
          'En un endpoint la flag es barata porque la decisión nace y muere dentro de la petición; en un flujo de agente la unidad es la conversación, que dura días, guarda estado entre los turnos y a veces ya ejecutó una herramienta con efecto en el mundo real. Por qué evaluar la flag en cada turno produce un agente que cambia de personalidad a mitad, cómo congelar la decisión al crear la conversación y anclarla en el identificador correcto, qué flags pueden cambiar a mitad y cuáles no, cómo matar la variante mala con conversión en punto seguro en vez de romper a quien está dentro, y por qué la comparación entre variantes solo significa algo con atribución por desenlace.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'testes-carga-sistema-llm-simular-provedor-sem-pagar',
    date: '2026-08-04',
    readTime: '14 min',
    keywords: {
      pt: 'teste de carga com llm, simular provedor de llm, dublê de api, perfil de latencia, cauda longa, tempo ate o primeiro token, injecao de falha deterministica, streaming em teste de carga, backpressure, capacidade',
      en: 'llm load testing, simulate llm provider, api stand-in, latency profile, long tail, time to first token, deterministic failure injection, streaming in load tests, backpressure, capacity',
      es: 'prueba de carga con llm, simular proveedor de llm, doble de api, perfil de latencia, cola larga, tiempo hasta el primer token, inyeccion de fallo determinista, streaming en prueba de carga, backpressure, capacidad',
    },
    content: {
      pt: {
        title: 'Testes de carga em sistema com LLM: simular o provedor sem pagar por ele',
        excerpt:
          'Testar dez mil conversas contra a API real custa o preço de dez mil conversas, e mesmo assim você mede o rate limit da sua conta em vez do limite do seu sistema. Por que chamar o provedor de verdade destrói a atribuição e a reprodutibilidade do teste, por que o dublê de latência constante invalida tudo que vem depois, como modelar as duas fases do tempo de resposta e a cauda longa que realmente quebra a fila, como reproduzir streaming evento a evento e injetar falha determinística por semente, o que medir do lado certo da fronteira e onde o dublê deixa de servir e você precisa da API real.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Load testing an LLM system: simulating the provider without paying for it',
        excerpt:
          'Testing ten thousand conversations against the real API costs the price of ten thousand conversations, and even then you measure your account rate limit instead of your system limit. Why calling the real provider destroys the attribution and the reproducibility of the test, why the constant-latency stand-in invalidates everything downstream, how to model both phases of response time and the long tail that actually breaks the queue, how to reproduce streaming event by event and inject deterministic failures by seed, what to measure on the right side of the boundary and where the stand-in stops serving and you need the real API.',
        category: 'Applied AI',
      },
      es: {
        title: 'Pruebas de carga en un sistema con LLM: simular el proveedor sin pagarlo',
        excerpt:
          'Probar diez mil conversaciones contra la API real cuesta el precio de diez mil conversaciones, y aun así mides el rate limit de tu cuenta en vez del límite de tu sistema. Por qué llamar al proveedor de verdad destruye la atribución y la reproducibilidad de la prueba, por qué el doble de latencia constante invalida todo lo que viene después, cómo modelar las dos fases del tiempo de respuesta y la cola larga que de verdad rompe la fila, cómo reproducir streaming evento a evento e inyectar fallo determinista por semilla, qué medir del lado correcto de la frontera y dónde el doble deja de servir y necesitas la API real.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'migrar-embeddings-sem-reindexar-tudo-de-uma-vez',
    date: '2026-08-03',
    readTime: '15 min',
    keywords: {
      pt: 'migrar embeddings, reindexacao incremental, versao de embedding, backfill retomavel, escrita dupla, espaco vetorial, paridade de retrieval, rollback de indice, rag, anthropic',
      en: 'migrate embeddings, incremental reindexing, embedding version, resumable backfill, dual write, vector space, retrieval parity, index rollback, rag, anthropic',
      es: 'migrar embeddings, reindexacion incremental, version de embedding, backfill reanudable, escritura doble, espacio vectorial, paridad de retrieval, rollback de indice, rag, anthropic',
    },
    content: {
      pt: {
        title: 'Migrar de embeddings sem reindexar tudo de uma vez',
        excerpt:
          'O modelo novo é mais barato e pontua melhor, e trocar parece uma linha de configuração: só que vetor gerado por um modelo não é comparável com vetor gerado por outro, e no instante da troca o retrieval não degrada aos poucos, ele vira ruído sem levantar um erro sequer. Por que dois espaços vetoriais não se misturam nem com a mesma dimensão, como versionar o vetor para os dois conviverem, como fazer o backfill retomável priorizando o que o tráfego realmente consulta, por que a escrita dupla é o que impede a fronteira de se renovar sozinha, como decidir a virada por paridade medida em sombra e por que o índice antigo é o seu rollback.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Migrating embeddings without reindexing everything at once',
        excerpt:
          'The new model is cheaper and scores better, and switching looks like one configuration line: except a vector produced by one model is not comparable with a vector produced by another, and at the moment of the switch retrieval does not degrade gradually, it turns into noise without raising a single error. Why two vector spaces do not mix even at the same dimension, how to version the vector so both can coexist, how to run a resumable backfill prioritizing what traffic actually queries, why dual write is what stops the frontier from renewing itself, how to decide the cutover by parity measured in shadow and why the old index is your rollback.',
        category: 'Applied AI',
      },
      es: {
        title: 'Migrar de embeddings sin reindexar todo de una vez',
        excerpt:
          'El modelo nuevo es más barato y puntúa mejor, y cambiar parece una línea de configuración: solo que un vector generado por un modelo no es comparable con uno generado por otro, y en el instante del cambio el retrieval no se degrada de a poco, se vuelve ruido sin levantar un solo error. Por qué dos espacios vectoriales no se mezclan ni con la misma dimensión, cómo versionar el vector para que ambos convivan, cómo hacer el backfill reanudable priorizando lo que el tráfico realmente consulta, por qué la escritura doble es lo que impide que la frontera se renueve sola, cómo decidir el cambio por paridad medida en sombra y por qué el índice viejo es tu rollback.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'janela-contexto-compartilhada-entre-canais-whatsapp-web-telefone',
    date: '2026-08-02',
    readTime: '14 min',
    keywords: {
      pt: 'janela de contexto compartilhada, atendimento multicanal, whatsapp web e telefone, continuidade entre canais, vinculo de identidade, numero reciclado, orcamento de contexto, fato duravel, resumo de episodio, anthropic',
      en: 'shared context window, multichannel support, whatsapp web and phone, cross-channel continuity, identity linking, recycled phone number, context budget, durable fact, episode summary, anthropic',
      es: 'ventana de contexto compartida, atencion multicanal, whatsapp web y telefono, continuidad entre canales, vinculo de identidad, numero reciclado, presupuesto de contexto, hecho durable, resumen de episodio, anthropic',
    },
    content: {
      pt: {
        title: 'Janela de contexto compartilhada entre canais: WhatsApp, web e telefone',
        excerpt:
          'O cliente explicou o problema no WhatsApp, mandou o comprovante pelo chat do site e ligou no dia seguinte: para ele é uma conversa só, para o seu sistema são três que nunca se encontraram. Por que continuidade é estado compartilhado e não histórico empilhado, como separar fato durável de resumo de episódio e de transcrição descartável, como vincular identidades sem juntar duas pessoas quando o número foi reciclado pela operadora, como montar a janela por orçamento com fatias reservadas, como escrever concorrente entre canais sem perder mensagem e quando compartilhar contexto é a decisão errada.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'A context window shared across channels: WhatsApp, web and phone',
        excerpt:
          'The customer explained the problem on WhatsApp, sent the receipt through the website chat and called the next day: to them it is one conversation, to your system it is three that never met. Why continuity is shared state and not stacked history, how to separate a durable fact from an episode summary and a disposable transcript, how to link identities without merging two people when the number was recycled by the carrier, how to assemble the window by budget with reserved slices, how to write concurrently across channels without losing anything and when sharing context is the wrong call.',
        category: 'Applied AI',
      },
      es: {
        title: 'Ventana de contexto compartida entre canales: WhatsApp, web y teléfono',
        excerpt:
          'El cliente explicó el problema por WhatsApp, mandó el comprobante por el chat del sitio y llamó al día siguiente: para él es una sola conversación, para tu sistema son tres que nunca se encontraron. Por qué la continuidad es estado compartido y no historial apilado, cómo separar hecho durable de resumen de episodio y de transcripción descartable, cómo vincular identidades sin juntar a dos personas cuando el número fue reciclado por la operadora, cómo armar la ventana por presupuesto con porciones reservadas, cómo escribir de forma concurrente entre canales sin perder nada y cuándo compartir contexto es la decisión equivocada.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'limite-gasto-por-cliente-cortar-abuso-sem-punir-uso-legitimo',
    date: '2026-08-01',
    readTime: '14 min',
    keywords: {
      pt: 'limite de gasto por cliente, teto de custo de ia, rate limit vs orcamento, reserva de custo, deteccao de abuso, degradacao por orcamento, projecao de estouro, multi-tenant, finops de llm, anthropic',
      en: 'spend cap per customer, ai cost ceiling, rate limit vs budget, cost reservation, abuse detection, budget degradation, overrun forecast, multi-tenant, llm finops, anthropic',
      es: 'limite de gasto por cliente, techo de costo de ia, rate limit vs presupuesto, reserva de costo, deteccion de abuso, degradacion por presupuesto, proyeccion de exceso, multi-tenant, finops de llm, anthropic',
    },
    content: {
      pt: {
        title: 'Limite de gasto por cliente: cortar o abuso sem punir o uso legítimo',
        excerpt:
          'Um cliente de plano básico gastou em três dias o equivalente a onze meses da mensalidade dele, e o sistema aceitou tudo porque nunca lhe foi ensinado a dizer não. Por que rate limit protege capacidade e teto de gasto protege margem, por que contar requisições nunca vai aproximar dinheiro, como reservar o custo estimado antes da chamada e acertar pelo real depois, quanto estouro vale a pena trocar por latência quando o contador é distribuído, quais sinais separam abuso automatizado de crescimento legítimo e por que o aviso precisa vir da projeção e não do percentual.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Spend caps per customer: cutting abuse without punishing legitimate use',
        excerpt:
          'A basic-plan customer spent in three days the equivalent of eleven months of their subscription, and the system accepted all of it because it was never taught to say no. Why rate limiting protects capacity and spend caps protect margin, why counting requests will never approximate money, how to reserve the estimated cost before the call and settle by the real one after, how much overshoot is worth trading for latency when the counter is distributed, which signals separate automated abuse from legitimate growth and why the warning has to come from the projection and not the percentage.',
        category: 'Applied AI',
      },
      es: {
        title: 'Límite de gasto por cliente: cortar el abuso sin castigar el uso legítimo',
        excerpt:
          'Un cliente de plan básico gastó en tres días el equivalente a once meses de su mensualidad, y el sistema aceptó todo porque nunca se le enseñó a decir que no. Por qué el rate limit protege capacidad y el techo de gasto protege margen, por qué contar peticiones nunca va a aproximar dinero, cómo reservar el costo estimado antes de la llamada y liquidar por el real después, cuánto exceso vale la pena cambiar por latencia cuando el contador es distribuido, qué señales separan abuso automatizado de crecimiento legítimo y por qué el aviso tiene que venir de la proyección y no del porcentaje.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'trilha-auditoria-agente-ia-provar-o-que-foi-decidido',
    date: '2026-07-31',
    readTime: '14 min',
    keywords: {
      pt: 'trilha de auditoria, agente de ia, log append-only, encadeamento por hash, integridade de registro, decisao auditavel, cripto-exclusao, versao de politica, lgpd, anthropic',
      en: 'audit trail, ai agent, append-only log, hash chaining, record integrity, auditable decision, crypto-erasure, policy version, gdpr, anthropic',
      es: 'traza de auditoria, agente de ia, log append-only, encadenamiento por hash, integridad de registro, decision auditable, cripto-eliminacion, version de politica, rgpd, anthropic',
    },
    content: {
      pt: {
        title: 'Trilha de auditoria em agente de IA: provar o que foi decidido e por quê',
        excerpt:
          'O cliente reclama que o bot negou o reembolso dele, e o log tem a duração da chamada, a contagem de tokens e o status duzentos, mas não tem a regra aplicada nem os documentos que o agente leu. Por que log de aplicação e trilha de auditoria respondem perguntas diferentes, por que a unidade certa de registro é a decisão e não a chamada ao modelo, quais campos tornam a decisão reconstituível sem o banco de produção, como encadear os eventos por hash para que a edição posterior apareça, como registrar sem virar depósito de dado pessoal e como sair da reclamação até o evento concreto em minutos.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Audit trail in an AI agent: proving what was decided and why',
        excerpt:
          'The customer complains that the bot denied their refund, and the log has the call duration, the token count and the two hundred status, but not the rule applied nor the documents the agent read. Why an application log and an audit trail answer different questions, why the right unit of record is the decision and not the model call, which fields make the decision reconstructible without the production database, how to chain events by hash so a later edit shows up, how to record without becoming a personal data warehouse and how to go from the complaint to the concrete event in minutes.',
        category: 'Applied AI',
      },
      es: {
        title: 'Traza de auditoría en un agente de IA: probar qué se decidió y por qué',
        excerpt:
          'El cliente reclama que el bot le negó el reembolso, y el log tiene la duración de la llamada, el conteo de tokens y el estado doscientos, pero no la regla aplicada ni los documentos que el agente leyó. Por qué un log de aplicación y una traza de auditoría responden preguntas distintas, por qué la unidad correcta de registro es la decisión y no la llamada al modelo, qué campos vuelven la decisión reconstruible sin la base de producción, cómo encadenar los eventos por hash para que la edición posterior aparezca, cómo registrar sin volverse depósito de dato personal y cómo ir del reclamo al evento concreto en minutos.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'modo-degradado-manter-atendimento-quando-ia-indisponivel',
    date: '2026-07-30',
    readTime: '14 min',
    keywords: {
      pt: 'modo degradado, atendimento sem ia, falhar aberto ou fechado, disjuntor, nivel de degradacao, histerese, sonda de recuperacao, resposta pronta por intencao, orcamento de tempo, anthropic',
      en: 'degraded mode, support without ai, fail open or closed, circuit breaker, degradation level, hysteresis, recovery probe, canned answer per intent, time budget, anthropic',
      es: 'modo degradado, atencion sin ia, fallar abierto o cerrado, disyuntor, nivel de degradacion, histeresis, sonda de recuperacion, respuesta prearmada por intencion, presupuesto de tiempo, anthropic',
    },
    content: {
      pt: {
        title: 'Modo degradado: manter o atendimento de pé quando a IA está indisponível',
        excerpt:
          'Quando o provedor cai, a pergunta que decide a qualidade do atendimento não é técnica, é de produto: o que o cliente vê. Quase tudo que o bot faz de útil não depende do modelo, e a base, o histórico, a fila de humanos e o formulário continuam lá. Por que falhar aberto é diferente de falhar fechado e por que isso se decide por capacidade, como classificar a falha antes de reagir, quais níveis de degradação valem a pena, como descer rápido e subir devagar sem ficar oscilando, o que dizer ao cliente em cada nível e como exercitar tudo isso antes da queda real.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Degraded mode: keeping support standing when the AI is unavailable',
        excerpt:
          'When the provider goes down, the question that decides support quality is not technical, it is a product question: what does the customer see. Almost everything useful the bot does does not depend on the model, and the knowledge base, the history, the human queue and the intake form are all still there. Why failing open differs from failing closed and why that is decided per capability, how to classify the failure before reacting, which degradation levels are worth it, how to step down fast and up slowly without oscillating, what to tell the customer at each level and how to exercise all of it before the real outage.',
        category: 'Applied AI',
      },
      es: {
        title: 'Modo degradado: mantener la atención en pie cuando la IA no está disponible',
        excerpt:
          'Cuando el proveedor se cae, la pregunta que decide la calidad de la atención no es técnica, es de producto: qué ve el cliente. Casi todo lo útil que hace el bot no depende del modelo, y la base, el historial, la fila de humanos y el formulario siguen ahí. Por qué fallar abierto es distinto de fallar cerrado y por qué eso se decide por capacidad, cómo clasificar el fallo antes de reaccionar, qué niveles de degradación valen la pena, cómo bajar rápido y subir despacio sin quedar oscilando, qué decirle al cliente en cada nivel y cómo ejercitar todo eso antes de la caída real.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'detectar-deriva-qualidade-bot-atendimento-antes-do-cliente-reclamar',
    date: '2026-07-29',
    readTime: '14 min',
    keywords: {
      pt: 'deriva de qualidade, drift em bot de atendimento, degradacao silenciosa de llm, conjunto de referencia congelado, taxa de reformulacao, eval de regressao, deteccao de deriva, falso positivo em alerta, causa raiz de regressao, anthropic',
      en: 'quality drift, support bot drift, silent llm degradation, frozen reference set, reformulation rate, regression eval, drift detection, alert false positive, regression root cause, anthropic',
      es: 'deriva de calidad, drift en bot de atencion, degradacion silenciosa de llm, conjunto de referencia congelado, tasa de reformulacion, eval de regresion, deteccion de deriva, falso positivo en alerta, causa raiz de regresion, anthropic',
    },
    content: {
      pt: {
        title: 'Detectar deriva de qualidade em bot de atendimento antes do cliente reclamar',
        excerpt:
          'O bot não cai, a latência não sobe e a taxa de erro é zero, mas a resposta de hoje é pior que a de três semanas atrás e ninguém percebeu porque nada quebrou. Por que os quatro sinais clássicos de observabilidade não se movem, quais sinais comportamentais sobem antes da reclamação chegar, por que usar a média do próprio tráfego como referência garante nunca detectar a queda lenta, como separar deriva real de flutuação com volume mínimo e persistência, e como fazer o alerta chegar com o caso concreto em vez de só uma nota que caiu.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Detecting quality drift in a support bot before the customer complains',
        excerpt:
          'The bot does not go down, latency does not rise and the error rate is zero, but today answer is worse than the one from three weeks ago and nobody noticed because nothing broke. Why the four classic observability signals do not move, which behavioral signals rise before the complaint arrives, why using your own traffic average as a reference guarantees you never detect the slow decline, how to separate real drift from fluctuation with minimum volume and persistence, and how to make the alert arrive with the concrete case instead of just a score that dropped.',
        category: 'Applied AI',
      },
      es: {
        title: 'Detectar deriva de calidad en un bot de atención antes de que el cliente reclame',
        excerpt:
          'El bot no se cae, la latencia no sube y la tasa de error es cero, pero la respuesta de hoy es peor que la de hace tres semanas y nadie lo notó porque nada se rompió. Por qué las cuatro señales clásicas de observabilidad no se mueven, qué señales conductuales suben antes de que llegue el reclamo, por qué usar el promedio del propio tráfico como referencia garantiza no detectar nunca la caída lenta, cómo separar deriva real de fluctuación con volumen mínimo y persistencia, y cómo lograr que la alerta llegue con el caso concreto en vez de solo una nota que cayó.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'custo-por-conversa-atribuir-fatura-ia-ao-valor',
    date: '2026-07-28',
    readTime: '14 min',
    keywords: {
      pt: 'custo por conversa, atribuicao de custo de ia, finops de llm, custo por resolucao, tokens por conversa, rateio de cache de prompt, custo nao atribuido, reconciliacao de fatura, asynclocalstorage, anthropic',
      en: 'cost per conversation, ai cost attribution, llm finops, cost per resolution, tokens per conversation, prompt cache allocation, unattributed cost, invoice reconciliation, asynclocalstorage, anthropic',
      es: 'costo por conversacion, atribucion de costo de ia, finops de llm, costo por resolucion, tokens por conversacion, prorrateo de cache de prompt, costo no atribuido, reconciliacion de factura, asynclocalstorage, anthropic',
    },
    content: {
      pt: {
        title: 'Custo por conversa: atribuir a fatura de IA ao que gerou valor',
        excerpt:
          'A fatura do provedor chega como um número só: diz quanto você gastou e não diz em quê, qual cliente, qual jornada, qual etapa, qual resposta resolveu e qual só queimou tokens antes do transbordo. Sem atribuição, toda economia vira aposta, e a mais comum delas economiza na etapa que já era barata. Qual unidade de custo faz sentido em atendimento, como propagar o escopo pelo contexto assíncrono sem poluir assinatura nenhuma, onde encaixar o custo de eval e reindexação que não pertence a cliente algum, como tratar cache e retentativa sem inventar precisão e como fechar o mês reconciliando o contabilizado com o cobrado.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Cost per conversation: attributing the AI bill to what created value',
        excerpt:
          'The provider invoice arrives as a single number: it says how much you spent and not what on, which customer, which journey, which step, which answer resolved the case and which merely burned tokens before the handoff. Without attribution, every saving is a bet, and the most common one saves on the step that was already cheap. Which cost unit makes sense in support, how to propagate the scope through async context without polluting a single signature, where to fit the eval and reindexing cost that belongs to no customer, how to handle cache and retries without inventing precision and how to close the month reconciling the accounted against the charged.',
        category: 'Applied AI',
      },
      es: {
        title: 'Costo por conversación: atribuir la factura de IA a lo que generó valor',
        excerpt:
          'La factura del proveedor llega como un número solo: dice cuánto gastaste y no dice en qué, qué cliente, qué recorrido, qué etapa, qué respuesta resolvió y cuál solo quemó tokens antes del traspaso. Sin atribución, todo ahorro es una apuesta, y el más común ahorra en la etapa que ya era barata. Qué unidad de costo tiene sentido en atención, cómo propagar el ámbito por el contexto asíncrono sin ensuciar ninguna firma, dónde encajar el costo de eval y reindexación que no pertenece a ningún cliente, cómo tratar cache y reintentos sin inventar precisión y cómo cerrar el mes reconciliando lo contabilizado con lo cobrado.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'anonimizacao-dados-antes-de-mandar-para-llm',
    date: '2026-07-27',
    readTime: '14 min',
    keywords: {
      pt: 'anonimizacao de dados, pii em llm, redacao de dado pessoal, marcador reversivel, lgpd, minimizacao de contexto, validador de cpf, luhn, vazamento de dado, anthropic',
      en: 'data anonymization, pii in llm, personal data redaction, reversible placeholder, gdpr, context minimization, tax id validator, luhn, data leakage, anthropic',
      es: 'anonimizacion de datos, pii en llm, redaccion de dato personal, marcador reversible, rgpd, minimizacion de contexto, validador de documento, luhn, filtracion de dato, anthropic',
    },
    content: {
      pt: {
        title: 'Anonimização de dados antes de mandar para o LLM',
        excerpt:
          'O prompt que sai do seu servidor carrega mais do que a mensagem atual: histórico inteiro, retorno de tool, trecho de RAG, e tudo isso vai parar em log de erro, cache de prompt e amostra de monitoramento que ninguém projetou como cofre. Por que regex sozinha erra dos dois lados e o validador do tipo corrige, por que o marcador precisa ser tipado e estável dentro da requisição sem virar pseudônimo permanente, como reidratar a resposta sem virar oráculo, por que minimizar vem antes de anonimizar e o teste que falha quando o dado real aparece no payload.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Data anonymization before sending it to the LLM',
        excerpt:
          'The prompt that leaves your server carries more than the current message: the whole history, tool results, RAG passages, and all of it ends up in error logs, prompt caches and monitoring samples nobody designed as a vault. Why regex alone gets it wrong on both sides and the type validator fixes it, why the placeholder must be typed and stable within the request without becoming a permanent pseudonym, how to rehydrate the answer without becoming an oracle, why minimizing comes before anonymizing and the test that fails when the real value appears in the payload.',
        category: 'Applied AI',
      },
      es: {
        title: 'Anonimización de datos antes de mandarlos al LLM',
        excerpt:
          'El prompt que sale de tu servidor lleva más que el mensaje actual: historial completo, retorno de tool, fragmento de RAG, y todo eso termina en log de error, cache de prompt y muestra de monitoreo que nadie diseñó como caja fuerte. Por qué la regex sola se equivoca de los dos lados y el validador del tipo lo corrige, por qué el marcador debe ser tipado y estable dentro de la petición sin volverse seudónimo permanente, cómo rehidratar la respuesta sin volverse oráculo, por qué minimizar viene antes de anonimizar y el test que falla cuando el valor real aparece en el payload.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'migracao-modelo-sem-quebrar-prompt-producao',
    date: '2026-07-26',
    readTime: '14 min',
    keywords: {
      pt: 'migracao de modelo, trocar de llm, prompt em producao, trafego sombra, shadow traffic, gate de paridade, regressao de formato, tool call, rollback de modelo, anthropic',
      en: 'model migration, switching llm, prompt in production, shadow traffic, parity gate, format regression, tool call, model rollback, anthropic',
      es: 'migracion de modelo, cambiar de llm, prompt en produccion, trafico sombra, gate de paridad, regresion de formato, tool call, rollback de modelo, anthropic',
    },
    content: {
      pt: {
        title: 'Migração de modelo sem quebrar o prompt em produção',
        excerpt:
          'Trocar o modelo parece uma linha de configuração, mas o prompt em produção foi lapidado contra um modelo específico e carrega meses de suposições que nunca viraram instrução escrita. A troca testa todas de uma vez nas bordas: o JSON que agora vem embrulhado em markdown, a resposta que dobrou de tamanho, a tool call que virou texto. Como listar as suposições tácitas, rodar o candidato em tráfego sombra sem risco ao cliente, comparar por contrato antes de comparar por qualidade, adaptar o prompt com mudanças cirúrgicas e cortar por trás de um gate de paridade por caso de uso.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Model migration without breaking the prompt in production',
        excerpt:
          'Swapping the model looks like one configuration line, but the prompt in production was polished against one specific model and carries months of assumptions that never became written instructions. The swap tests all of them at once at the edges: the JSON that now comes wrapped in markdown, the answer that doubled in size, the tool call that became text. How to list the tacit assumptions, run the candidate on shadow traffic with no risk to the customer, compare by contract before comparing by quality, adapt the prompt with surgical changes and cut over behind a per-use-case parity gate.',
        category: 'Applied AI',
      },
      es: {
        title: 'Migración de modelo sin romper el prompt en producción',
        excerpt:
          'Cambiar el modelo parece una línea de configuración, pero el prompt en producción fue pulido contra un modelo específico y carga meses de suposiciones que nunca se volvieron instrucción escrita. El cambio las prueba todas de una vez en los bordes: el JSON que ahora viene envuelto en markdown, la respuesta que duplicó su tamaño, la tool call que se volvió texto. Cómo listar las suposiciones tácitas, correr el candidato en tráfico sombra sin riesgo para el cliente, comparar por contrato antes de comparar por calidad, adaptar el prompt con cambios quirúrgicos y cortar detrás de un gate de paridad por caso de uso.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'backpressure-pipeline-ia-consumidor-nao-acompanha',
    date: '2026-07-25',
    readTime: '13 min',
    keywords: {
      pt: 'backpressure, pipeline de ia, fila limitada, consumidor lento, descarte de carga, histerese, retry-after, prioridade de fila, sobrecarga, anthropic',
      en: 'backpressure, ai pipeline, bounded queue, slow consumer, load shedding, hysteresis, retry-after, queue priority, overload, anthropic',
      es: 'backpressure, pipeline de ia, cola limitada, consumidor lento, descarte de carga, histeresis, retry-after, prioridad de cola, sobrecarga, anthropic',
    },
    content: {
      pt: {
        title: 'Backpressure em pipeline de IA: quando o consumidor não acompanha',
        excerpt:
          'O webhook aceita mil mensagens por minuto porque aceitar é barato, e a etapa que chama o modelo processa cem. A fila ilimitada não absorve essa diferença, ela só escolhe um momento pior para falhar: quando a memória acabou e o trabalho já aceito se perde junto. Por que a fila sem teto é adiamento e não solução, como medir pressão com histerese para o sinal não oscilar, quais políticas de descarte existem e quando cada uma está certa, como propagar o sinal até a borda e o que medir para saber se o freio funciona ou só esconde.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Backpressure in an AI pipeline: when the consumer cannot keep up',
        excerpt:
          'The webhook accepts a thousand messages per minute because accepting is cheap, and the stage that calls the model processes a hundred. The unbounded queue does not absorb that gap, it only picks a worse moment to fail: when memory has run out and the already accepted work is lost with it. Why a ceiling-free queue is postponement and not a solution, how to measure pressure with hysteresis so the signal does not oscillate, which shedding policies exist and when each one is right, how to propagate the signal up to the edge and what to measure to know whether the brake works or merely hides.',
        category: 'Applied AI',
      },
      es: {
        title: 'Backpressure en un pipeline de IA: cuando el consumidor no da abasto',
        excerpt:
          'El webhook acepta mil mensajes por minuto porque aceptar es barato, y la etapa que llama al modelo procesa cien. La cola ilimitada no absorbe esa diferencia, solo elige un momento peor para fallar: cuando la memoria se acabó y el trabajo ya aceptado se pierde junto. Por qué la cola sin techo es aplazamiento y no solución, cómo medir presión con histéresis para que la señal no oscile, qué políticas de descarte existen y cuándo cada una es la correcta, cómo propagar la señal hasta el borde y qué medir para saber si el freno funciona o solo esconde.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'deduplicacao-contexto-rag-cortar-trecho-repetido',
    date: '2026-07-24',
    readTime: '13 min',
    keywords: {
      pt: 'deduplicacao de contexto, rag, trecho repetido, top-k, jaccard, shingles, minhash, sobreposicao de chunk, diversidade de contexto, densidade de informacao, anthropic',
      en: 'context deduplication, rag, repeated passage, top-k, jaccard, shingles, minhash, chunk overlap, context diversity, information density, anthropic',
      es: 'deduplicacion de contexto, rag, fragmento repetido, top-k, jaccard, shingles, minhash, solapamiento de chunk, diversidad de contexto, densidad de informacion, anthropic',
    },
    content: {
      pt: {
        title: 'Deduplicação de contexto em RAG: cortar o trecho repetido',
        excerpt:
          'Você aumenta o top-k para garantir que a resposta está lá, e a qualidade não sobe: dos oito trechos recuperados, cinco dizem a mesma coisa. Repetição não é só token desperdiçado, é viés, porque um fato copiado cinco vezes parece mais confirmado do que o correto que aparece uma. Os três níveis de duplicata, a cascata que detecta barato antes de caro, por que fundir vence descartar, o freio que protege a exceção que parece cópia e por que medir densidade em vez de economia.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Context deduplication in RAG: cutting the repeated passage',
        excerpt:
          'You raise the top-k to make sure the answer is in there, and quality does not go up: of the eight retrieved passages, five say the same thing. Repetition is not only wasted tokens, it is bias, because a fact copied five times looks more confirmed than the correct one that appears once. The three levels of duplicate, the cascade that detects cheap before expensive, why merging beats discarding, the brake that protects the exception that looks like a copy and why to measure density instead of savings.',
        category: 'Applied AI',
      },
      es: {
        title: 'Deduplicación de contexto en RAG: cortar el fragmento repetido',
        excerpt:
          'Subes el top-k para asegurar que la respuesta está ahí, y la calidad no sube: de los ocho fragmentos recuperados, cinco dicen lo mismo. La repetición no es solo token desperdiciado, es sesgo, porque un hecho copiado cinco veces parece más confirmado que el correcto que aparece una vez. Los tres niveles de duplicado, la cascada que detecta barato antes que caro, por qué fusionar vence a descartar, el freno que protege la excepción que parece copia y por qué medir densidad en vez de ahorro.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'versionar-prompt-como-codigo-rollout-rollback-teste',
    date: '2026-07-23',
    readTime: '13 min',
    keywords: {
      pt: 'versionar prompt como codigo, rollout de prompt, rollback de prompt, versao imutavel, registro de prompt, manifesto de trafego, gate de eval, ci, teste de prompt, anthropic',
      en: 'version prompt as code, prompt rollout, prompt rollback, immutable version, prompt registry, traffic manifest, eval gate, ci, prompt testing, anthropic',
      es: 'versionar prompt como codigo, rollout de prompt, rollback de prompt, version inmutable, registro de prompt, manifiesto de trafico, gate de eval, ci, prueba de prompt, anthropic',
    },
    content: {
      pt: {
        title: 'Versionar prompt como código: rollout, rollback e teste',
        excerpt:
          'O prompt é o código mais crítico de um sistema com LLM e costuma ser o menos versionado: editado direto em produção porque parece só texto, sobrescrito sem histórico nem volta. Como tratar o prompt como código de verdade: a versão imutável com id derivado do conteúdo, o manifesto de tráfego que separa qual versão de quem a recebe, o rollout gradual comparado na mesma janela, o rollback que troca um ponteiro sem redeploy e o gate de eval que barra a regressão no CI antes de chegar ao cliente.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Versioning the prompt as code: rollout, rollback and testing',
        excerpt:
          'The prompt is the most critical code in an LLM system and tends to be the least versioned: edited straight in production because it looks like just text, overwritten with no history and no way back. How to treat the prompt as real code: the immutable version with a content-derived id, the traffic manifest that separates which version from who gets it, the gradual rollout compared in the same window, the rollback that flips a pointer without a redeploy and the eval gate that blocks the regression in CI before it reaches the customer.',
        category: 'Applied AI',
      },
      es: {
        title: 'Versionar el prompt como código: rollout, rollback y prueba',
        excerpt:
          'El prompt es el código más crítico de un sistema con LLM y suele ser el menos versionado: editado directo en producción porque parece solo texto, sobrescrito sin historial ni vuelta atrás. Cómo tratar el prompt como código de verdad: la versión inmutable con id derivado del contenido, el manifiesto de tráfico que separa qué versión de quién la recibe, el rollout gradual comparado en la misma ventana, el rollback que cambia un puntero sin redeploy y el gate de eval que bloquea la regresión en el CI antes de llegar al cliente.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'timeout-cancelamento-cadeia-chamadas-llm',
    date: '2026-07-22',
    readTime: '13 min',
    keywords: {
      pt: 'timeout em cadeia de llm, cancelamento propagado, abortsignal, deadline absoluto, orcamento de tempo, degradacao por etapa, tempo ate o primeiro token, chamada zumbi, pipeline de ia, anthropic',
      en: 'timeout in llm chain, propagated cancellation, abortsignal, absolute deadline, time budget, per-step degradation, time to first token, zombie call, ai pipeline, anthropic',
      es: 'timeout en cadena de llm, cancelacion propagada, abortsignal, deadline absoluto, presupuesto de tiempo, degradacion por etapa, tiempo hasta el primer token, llamada zombi, pipeline de ia, anthropic',
    },
    content: {
      pt: {
        title: 'Timeout e cancelamento em cadeia de chamadas de LLM',
        excerpt:
          'Cada etapa do pipeline tem um timeout razoável, mas a soma estoura a paciência do cliente, e quando ele desiste as chamadas continuam rodando para ninguém. Como tratar o tempo como orçamento único: o deadline absoluto que viaja pela cadeia, o AbortSignal que cancela de verdade o trabalho vencido, as fases de timeout de conexão, primeiro token e stream, o retry que só vale quando cabe, a degradação declarada por etapa e como testar que a cadeia responde algo útil dentro do prazo.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Timeout and cancellation across a chain of LLM calls',
        excerpt:
          'Each pipeline step has a reasonable timeout, but the sum blows the customer patience, and when they give up the calls keep running for nobody. How to treat time as a single budget: the absolute deadline that travels through the chain, the AbortSignal that truly cancels the expired work, the timeout phases for connection, first token and stream, the retry that is only worth it when it fits, the declared per-step degradation and how to test that the chain answers something useful within the deadline.',
        category: 'Applied AI',
      },
      es: {
        title: 'Timeout y cancelación en una cadena de llamadas de LLM',
        excerpt:
          'Cada etapa del pipeline tiene un timeout razonable, pero la suma revienta la paciencia del cliente, y cuando desiste las llamadas siguen corriendo para nadie. Cómo tratar el tiempo como presupuesto único: el deadline absoluto que viaja por la cadena, el AbortSignal que cancela de verdad el trabajo vencido, las fases de timeout de conexión, primer token y stream, el retry que solo vale cuando cabe, la degradación declarada por etapa y cómo probar que la cadena responde algo útil dentro del plazo.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'compressao-contexto-caber-mais-janela-sem-perder-sinal',
    date: '2026-07-21',
    readTime: '13 min',
    keywords: {
      pt: 'compressao de contexto, janela de contexto, janela deslizante, resumo de conversa, orcamento de tokens, ancora de fato, alucinacao em resumo, retencao de sinal, memoria de conversa, anthropic',
      en: 'context compression, context window, sliding window, conversation summary, token budget, fact anchor, summary hallucination, signal retention, conversation memory, anthropic',
      es: 'compresion de contexto, ventana de contexto, ventana deslizante, resumen de conversacion, presupuesto de tokens, ancla de hecho, alucinacion en resumen, retencion de senal, memoria de conversacion, anthropic',
    },
    content: {
      pt: {
        title: 'Compressão de contexto: caber mais na janela sem perder sinal',
        excerpt:
          'A conversa cresce a cada turno e cedo ou tarde não cabe mais na janela. Cortar as mensagens mais antigas parece resolver, até o bot esquecer o número do pedido que estava justamente ali. Como caber sem perder sinal: por que idade não mede importância, orçar a janela em tokens, o que nunca se comprime, resumir os turnos antigos em bloco, o freio contra o resumo que inventa fato e como medir se a compressão preservou o que importa.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Context compression: fitting more in the window without losing signal',
        excerpt:
          'The conversation grows every turn and sooner or later no longer fits the window. Cutting the oldest messages seems to solve it, until the bot forgets the order number that was right there. How to fit without losing signal: why age does not measure importance, budgeting the window in tokens, what should never be compressed, summarizing the old turns in a block, the brake against the summary that invents facts and how to measure whether the compression preserved what matters.',
        category: 'Applied AI',
      },
      es: {
        title: 'Compresión de contexto: caber más en la ventana sin perder señal',
        excerpt:
          'La conversación crece en cada turno y tarde o temprano ya no entra en la ventana. Cortar los mensajes más viejos parece resolverlo, hasta que el bot olvida el número de pedido que estaba justo ahí. Cómo entrar sin perder señal: por qué la edad no mide importancia, presupuestar la ventana en tokens, qué nunca se comprime, resumir los turnos viejos en bloque, el freno contra el resumen que inventa un hecho y cómo medir si la compresión preservó lo que importa.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'fallback-provedores-llm-sem-parar-atendimento',
    date: '2026-07-20',
    readTime: '13 min',
    keywords: {
      pt: 'fallback entre provedores de llm, alta disponibilidade de llm, retry vs fallback, circuit breaker, rate limit 429, retry-after, normalizacao de provedor, roteador de llm, resiliencia, anthropic',
      en: 'llm provider fallback, llm high availability, retry vs fallback, circuit breaker, rate limit 429, retry-after, provider normalization, llm router, resilience, anthropic',
      es: 'fallback entre proveedores de llm, alta disponibilidad de llm, retry vs fallback, circuit breaker, rate limit 429, retry-after, normalizacion de proveedor, router de llm, resiliencia, anthropic',
    },
    content: {
      pt: {
        title: 'Fallback entre provedores de LLM sem parar o atendimento',
        excerpt:
          'A API do provedor de LLM cai e o seu atendimento cai junto, mesmo com o resto da infra saudável. Como manter um segundo fornecedor pronto para assumir: por que só retry não basta, quais erros disparam o fallback e quais não, o circuit breaker que protege o secundário, a normalização entre APIs diferentes, o cuidado com o rate limit e como testar que a troca acontece sem o cliente perceber.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'LLM provider fallback without stopping support',
        excerpt:
          'The LLM provider API goes down and your support goes down with it, even with the rest of the infra healthy. How to keep a second vendor ready to take over: why retry alone is not enough, which errors trigger the fallback and which do not, the circuit breaker that protects the secondary, the normalization across different APIs, the care with rate limit and how to test that the switch happens without the customer noticing.',
        category: 'Applied AI',
      },
      es: {
        title: 'Fallback entre proveedores de LLM sin detener la atención',
        excerpt:
          'La API del proveedor de LLM se cae y tu atención se cae junto, aun con el resto de la infra sana. Cómo mantener un segundo proveedor listo para asumir: por qué solo retry no basta, qué errores disparan el fallback y cuáles no, el circuit breaker que protege al secundario, la normalización entre APIs diferentes, el cuidado con el rate limit y cómo probar que el cambio ocurre sin que el cliente lo perciba.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'prompt-injection-rag-defender-contexto-recuperado',
    date: '2026-07-20',
    readTime: '13 min',
    keywords: {
      pt: 'prompt injection em rag, injecao indireta, contexto recuperado, defender rag, delimitador, sanitizacao, menor privilegio, exfiltracao de system prompt, seguranca de llm, retrieval',
      en: 'prompt injection in rag, indirect injection, retrieved context, defend rag, delimiter, sanitization, least privilege, system prompt exfiltration, llm security, retrieval',
      es: 'prompt injection en rag, inyeccion indirecta, contexto recuperado, defender rag, delimitador, sanitizacion, menor privilegio, exfiltracion de system prompt, seguridad de llm, retrieval',
    },
    content: {
      pt: {
        title: 'Prompt injection em RAG: defender o contexto recuperado',
        excerpt:
          'A porta que traz conhecimento para o prompt traz também instruções plantadas por um atacante. Como defender o contexto recuperado: por que ele é território hostil, separar dado de instrução com delimitadores e marcação de confiança, sanitizar o trecho antes do modelo, o limite da injeção indireta e o menor privilégio, e como testar que o payload envenenado não sequestra o agente.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Prompt injection in RAG: defending the retrieved context',
        excerpt:
          'The door that brings knowledge into the prompt also brings instructions planted by an attacker. How to defend the retrieved context: why it is hostile territory, separating data from instruction with delimiters and trust marking, sanitizing the passage before the model, the limit of indirect injection and least privilege, and how to test that the poisoned payload does not hijack the agent.',
        category: 'Applied AI',
      },
      es: {
        title: 'Prompt injection en RAG: defender el contexto recuperado',
        excerpt:
          'La puerta que trae conocimiento al prompt trae también instrucciones plantadas por un atacante. Cómo defender el contexto recuperado: por qué es territorio hostil, separar dato de instrucción con delimitadores y marcado de confianza, sanitizar el fragmento antes del modelo, el límite de la inyección indirecta y el menor privilegio, y cómo probar que el payload envenenado no secuestra el agente.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'idempotencia-tool-use-evitar-acao-duplicada-agente',
    date: '2026-07-18',
    readTime: '13 min',
    keywords: {
      pt: 'idempotencia em tool use, acao duplicada do agente, chave de idempotencia, deduplicacao, retry, timeout, dupla cobranca, tool use, anthropic',
      en: 'idempotency in tool use, duplicated agent action, idempotency key, deduplication, retry, timeout, double charge, tool use, anthropic',
      es: 'idempotencia en tool use, accion duplicada del agente, clave de idempotencia, deduplicacion, retry, timeout, doble cobro, tool use, anthropic',
    },
    content: {
      pt: {
        title: 'Idempotência em tool use: evitar ação duplicada do agente',
        excerpt:
          'Retentar uma ferramenta que só lê é inofensivo; retentar uma que cobra o cartão duplica a cobrança. Como tornar o retry do agente seguro: por que o agente duplica ação com tanta facilidade, a chave de idempotência derivada da intenção, a janela de deduplicação que grava a primeira execução, o caso ambíguo do timeout e como testar que a duplicata não passa.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Idempotency in tool use: avoiding a duplicated agent action',
        excerpt:
          'Retrying a tool that only reads is harmless; retrying one that charges the card duplicates the charge. How to make the agent retry safe: why the agent duplicates actions so easily, the idempotency key derived from the intent, the deduplication window that stores the first execution, the ambiguous timeout case and how to test that the duplicate does not get through.',
        category: 'Applied AI',
      },
      es: {
        title: 'Idempotencia en tool use: evitar acción duplicada del agente',
        excerpt:
          'Reintentar una herramienta que solo lee es inofensivo; reintentar una que cobra la tarjeta duplica el cobro. Cómo volver seguro el retry del agente: por qué el agente duplica acción con tanta facilidad, la clave de idempotencia derivada de la intención, la ventana de deduplicación que guarda la primera ejecución, el caso ambiguo del timeout y cómo probar que el duplicado no pasa.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'reranking-rag-melhorar-retrieval-sem-trocar-modelo',
    date: '2026-07-17',
    readTime: '13 min',
    keywords: {
      pt: 'reranking em rag, cross-encoder, bi-encoder, reordenar retrieval, recuperar amplo, mrr, ndcg, recall, embedding, latencia',
      en: 'reranking in rag, cross-encoder, bi-encoder, reorder retrieval, retrieve wide, mrr, ndcg, recall, embedding, latency',
      es: 'reranking en rag, cross-encoder, bi-encoder, reordenar retrieval, recuperar amplio, mrr, ndcg, recall, embedding, latencia',
    },
    content: {
      pt: {
        title: 'Reranking em RAG: melhorar o retrieval sem trocar o modelo',
        excerpt:
          'A resposta certa muitas vezes é recuperada, só que na nona posição, e você corta o contexto nos três primeiros. Como reordenar por relevância real: por que o embedding erra a ordem, o cross-encoder que lê pergunta e trecho juntos, o padrão recuperar-amplo-reranquear-estreito, o custo em latência e a métrica de posição que diz se o reranking vale a pena.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Reranking in RAG: better retrieval without swapping the model',
        excerpt:
          'The right answer is often retrieved, only at ninth place, and you cut the context at the top three. How to reorder by real relevance: why the embedding gets the order wrong, the cross-encoder that reads question and passage together, the retrieve-wide-rerank-narrow pattern, the latency cost and the position metric that tells whether reranking pays off.',
        category: 'Applied AI',
      },
      es: {
        title: 'Reranking en RAG: mejorar el retrieval sin cambiar el modelo',
        excerpt:
          'La respuesta correcta muchas veces se recupera, solo que en la novena posición, y vos cortás el contexto en los tres primeros. Cómo reordenar por relevancia real: por qué el embedding equivoca el orden, el cross-encoder que lee pregunta y fragmento juntos, el patrón recuperar-amplio-reranquear-estrecho, el costo en latencia y la métrica de posición que dice si el reranking vale la pena.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'chunking-documento-rag-sem-perder-contexto',
    date: '2026-07-16',
    readTime: '13 min',
    keywords: {
      pt: 'chunking de documento, rag, corte por estrutura, sobreposicao, overlap, tamanho de chunk, metadado, recall, retrieval, embedding',
      en: 'document chunking, rag, structural cut, overlap, chunk size, metadata, recall, retrieval, embedding, ingestion',
      es: 'chunking de documento, rag, corte por estructura, solapamiento, overlap, tamano de chunk, metadato, recall, retrieval, embedding',
    },
    content: {
      pt: {
        title: 'Chunking de documento para RAG sem perder contexto',
        excerpt:
          'Cortar o documento a cada N caracteres parte a frase no meio e separa a definição da exceção. Como cortar por estrutura em vez de por tamanho: chunking recursivo pelas fronteiras do texto, overlap para costurar as emendas, o tamanho certo do chunk, o metadado que dá procedência e a métrica de recall que diz se o corte está ajudando o retrieval.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Document chunking for RAG without losing context',
        excerpt:
          'Cutting the document every N characters splits the sentence in half and separates the definition from its exception. How to cut by structure instead of by size: recursive chunking along the text boundaries, overlap to stitch the seams, the right chunk size, the metadata that gives provenance and the recall metric that tells whether the cut is helping retrieval.',
        category: 'Applied AI',
      },
      es: {
        title: 'Chunking de documento para RAG sin perder contexto',
        excerpt:
          'Cortar el documento cada N caracteres parte la frase a la mitad y separa la definición de su excepción. Cómo cortar por estructura en vez de por tamaño: chunking recursivo por las fronteras del texto, overlap para coser las junturas, el tamaño correcto del chunk, el metadato que da procedencia y la métrica de recall que dice si el corte está ayudando al retrieval.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'rate-limit-fila-prioridade-apis-llm',
    date: '2026-07-15',
    readTime: '13 min',
    keywords: {
      pt: 'rate limit de llm, fila de prioridade, token bucket, erro 429, backoff exponencial, jitter, retry-after, tokens por minuto, controle de vazao, anthropic',
      en: 'llm rate limit, priority queue, token bucket, 429 error, exponential backoff, jitter, retry-after, tokens per minute, throughput control, anthropic',
      es: 'rate limit de llm, cola de prioridad, token bucket, error 429, backoff exponencial, jitter, retry-after, tokens por minuto, control de caudal, anthropic',
    },
    content: {
      pt: {
        title: 'Rate limit e fila de prioridade para APIs de LLM',
        excerpt:
          'Retentar na hora um erro 429 é responder ao pedido de desacelerar acelerando. Como transformar o teto do provedor em vazão controlada: token bucket nas duas dimensões, fila com classes de prioridade e envelhecimento, backoff com jitter que respeita o Retry-After e as métricas que dizem se a cota está apertada.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Rate limit and priority queue for LLM APIs',
        excerpt:
          'Retrying a 429 immediately is answering a request to slow down by speeding up. How to turn the provider ceiling into controlled throughput: a token bucket on both dimensions, a queue with priority classes and aging, backoff with jitter that honors Retry-After and the metrics that tell you whether the quota is tight.',
        category: 'Applied AI',
      },
      es: {
        title: 'Rate limit y cola de prioridad para APIs de LLM',
        excerpt:
          'Reintentar al instante un error 429 es responder al pedido de desacelerar acelerando. Cómo transformar el techo del proveedor en caudal controlado: token bucket en las dos dimensiones, cola con clases de prioridad y envejecimiento, backoff con jitter que respeta el Retry-After y las métricas que dicen si la cuota está apretada.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'streaming-resposta-llm-sem-quebrar-ux',
    date: '2026-07-14',
    readTime: '12 min',
    keywords: {
      pt: 'streaming de llm, resposta em tempo real, server-sent events, sse, tempo ate o primeiro token, ttft, cancelamento, heartbeat, ux de chat, anthropic',
      en: 'llm streaming, real-time response, server-sent events, sse, time to first token, ttft, cancellation, heartbeat, chat ux, anthropic',
      es: 'streaming de llm, respuesta en tiempo real, server-sent events, sse, tiempo hasta el primer token, ttft, cancelacion, heartbeat, ux de chat, anthropic',
    },
    content: {
      pt: {
        title: 'Streaming de resposta de LLM sem quebrar a UX',
        excerpt:
          'A mesma resposta de LLM parece rápida quando começa a surgir em milissegundos e travada quando espera o texto todo. Como transmitir token a token sem quebrar a experiência: transporte SSE, servidor com heartbeat e cancelamento, cliente incremental e as regras de UX que fazem o streaming parecer suave.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'LLM response streaming without breaking the UX',
        excerpt:
          'The same LLM answer feels fast when it starts showing up in milliseconds and frozen when it waits for the full text. How to stream token by token without breaking the experience: SSE transport, a server with heartbeat and cancellation, an incremental client and the UX rules that make streaming feel smooth.',
        category: 'Applied AI',
      },
      es: {
        title: 'Streaming de respuesta de LLM sin romper la UX',
        excerpt:
          'La misma respuesta de LLM parece rápida cuando empieza a surgir en milisegundos y trabada cuando espera el texto entero. Cómo transmitir token a token sin romper la experiencia: transporte SSE, servidor con heartbeat y cancelación, cliente incremental y las reglas de UX que hacen que el streaming parezca suave.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'roteamento-modelos-modelo-certo-cada-tarefa',
    date: '2026-07-13',
    readTime: '12 min',
    keywords: {
      pt: 'roteamento de modelos, modelo certo para cada tarefa, custo de llm, classificacao de tarefa, fallback, escalonamento, modelo barato, modelo forte, anthropic',
      en: 'model routing, right model for each task, llm cost, task classification, fallback, escalation, cheap model, strong model, anthropic',
      es: 'ruteo de modelos, modelo correcto para cada tarea, costo de llm, clasificacion de tarea, fallback, escalonamiento, modelo barato, modelo fuerte, anthropic',
    },
    content: {
      pt: {
        title: 'Roteamento de modelos: modelo certo para cada tarefa',
        excerpt:
          'Mandar tudo para o modelo mais forte paga preço de raciocínio por trabalho de rotina. Roteamento casa cada tarefa com o modelo mais barato que ainda resolve: classificação por complexidade e risco, tabela de custo por tarefa, fallback validado e a métrica de escalonamento.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Model routing: the right model for each task',
        excerpt:
          'Sending everything to the strongest model pays reasoning price for routine work. Routing matches each task with the cheapest model that still solves it: classification by complexity and risk, cost-per-task table, validated fallback and the escalation metric.',
        category: 'Applied AI',
      },
      es: {
        title: 'Ruteo de modelos: el modelo correcto para cada tarea',
        excerpt:
          'Mandar todo al modelo más fuerte paga precio de razonamiento por trabajo de rutina. El ruteo casa cada tarea con el modelo más barato que aún la resuelve: clasificación por complejidad y riesgo, tabla de costo por tarea, fallback validado y la métrica de escalonamiento.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'cache-semantico-reduzir-custo-llm',
    date: '2026-07-12',
    readTime: '12 min',
    keywords: {
      pt: 'cache semantico, reduzir custo de llm, embedding, similaridade de cosseno, limiar, ttl, invalidacao, falso positivo, hit rate, anthropic',
      en: 'semantic cache, cut llm cost, embedding, cosine similarity, threshold, ttl, invalidation, false positive, hit rate, anthropic',
      es: 'cache semantico, reducir costo de llm, embedding, similitud de coseno, umbral, ttl, invalidacion, falso positivo, hit rate, anthropic',
    },
    content: {
      pt: {
        title: 'Cache semântico para reduzir custo de LLM',
        excerpt:
          'A mesma pergunta em mil formas vira mil chamadas ao modelo. Cache semântico casa por significado, não por texto: embedding, limiar calibrado por domínio, o que nunca pode ser cacheado, TTL com invalidação e a métrica de falso positivo.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Semantic cache to cut LLM cost',
        excerpt:
          'The same question in a thousand forms becomes a thousand model calls. Semantic cache matches by meaning, not text: embedding, a threshold calibrated per domain, what can never be cached, TTL with invalidation and the false positive metric.',
        category: 'Applied AI',
      },
      es: {
        title: 'Cache semantico para reducir el costo de LLM',
        excerpt:
          'La misma pregunta en mil formas se vuelve mil llamadas al modelo. El cache semantico casa por significado, no por texto: embedding, umbral calibrado por dominio, lo que nunca puede cachearse, TTL con invalidacion y la metrica de falso positivo.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'memoria-longo-prazo-agentes-atendimento',
    date: '2026-07-11',
    readTime: '13 min',
    keywords: {
      pt: 'memoria de longo prazo, agente de atendimento, janela de contexto, memoria persistente, embedding, recuperacao por relevancia, ttl, esquecimento, privacidade, anthropic',
      en: 'long-term memory, support agent, context window, persistent memory, embedding, relevance retrieval, ttl, forgetting, privacy, anthropic',
      es: 'memoria de largo plazo, agente de atencion, ventana de contexto, memoria persistente, embedding, recuperacion por relevancia, ttl, olvido, privacidad, anthropic',
    },
    content: {
      pt: {
        title: 'Memória de longo prazo para agentes de atendimento',
        excerpt:
          'O cliente não deveria repetir tudo a cada sessão. Como dar memória ao agente sem estourar contexto: janela contra memória persistente, gravar fato em vez de transcript, recuperar por relevância escopada ao usuário, atualizar e esquecer.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Long-term memory for support agents',
        excerpt:
          'The customer should not repeat everything every session. How to give the agent memory without blowing the context: window versus persistent memory, storing facts instead of transcript, retrieving by relevance scoped to the user, update and forget.',
        category: 'Applied AI',
      },
      es: {
        title: 'Memoria de largo plazo para agentes de atención',
        excerpt:
          'El cliente no debería repetir todo en cada sesión. Cómo darle memoria al agente sin reventar el contexto: ventana contra memoria persistente, grabar hecho en vez de transcript, recuperar por relevancia escopada al usuario, actualizar y olvidar.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'guardrails-saida-llm-validacao-recusa-segura',
    date: '2026-07-09',
    readTime: '13 min',
    keywords: {
      pt: 'guardrails de saida, validacao de llm, recusa segura, schema json, retry estruturado, fallback seguro, vazamento de dado, tool use, anthropic',
      en: 'output guardrails, llm validation, safe refusal, json schema, structured retry, safe fallback, data leakage, tool use, anthropic',
      es: 'guardrails de salida, validacion de llm, rechazo seguro, schema json, retry estructurado, fallback seguro, filtracion de dato, tool use, anthropic',
    },
    content: {
      pt: {
        title: 'Guardrails de saída em LLM: validação e recusa segura',
        excerpt:
          'A parte perigosa de um sistema com LLM não é o que entra, é o que sai. Validação de schema com retry, detecção de recusa e vazamento, bloqueio de ação perigosa e a regra de ouro: sempre um fallback seguro.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'LLM output guardrails: validation and safe refusal',
        excerpt:
          'The dangerous part of an LLM system is not the input, it is the output. Schema validation with retry, refusal and leakage detection, blocking a dangerous action and the golden rule: always a safe fallback.',
        category: 'Applied AI',
      },
      es: {
        title: 'Guardrails de salida en LLM: validacion y rechazo seguro',
        excerpt:
          'La parte peligrosa de un sistema con LLM no es lo que entra, es lo que sale. Validacion de schema con retry, deteccion de rechazo y filtracion, bloqueo de accion peligrosa y la regla de oro: siempre un fallback seguro.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'observabilidade-llm-tracing-custo-qualidade',
    date: '2026-07-08',
    readTime: '13 min',
    keywords: {
      pt: 'observabilidade de llm, tracing de llm, custo de tokens, qualidade de llm, llm como juiz, span, latencia, redacao de dados, alertas, anthropic',
      en: 'llm observability, llm tracing, token cost, llm quality, llm as judge, span, latency, data redaction, alerts, anthropic',
      es: 'observabilidad de llm, tracing de llm, costo de tokens, calidad de llm, llm como juez, span, latencia, redaccion de datos, alertas, anthropic',
    },
    content: {
      pt: {
        title: 'Observabilidade de LLM: tracing, custo e qualidade',
        excerpt:
          'Por que os tres pilares tradicionais nao bastam para LLM: latencia, custo e qualidade precisam ser observados juntos. Tracing por fase, custo por chamada, sinais de qualidade sem gabarito, log com redacao e alertas com contexto.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'LLM observability: tracing, cost and quality',
        excerpt:
          'Why the three classic pillars are not enough for LLMs: latency, cost and quality must be observed together. Per-phase tracing, per-call cost, quality signals without ground truth, redacted logging and alerts with context.',
        category: 'Applied AI',
      },
      es: {
        title: 'Observabilidad de LLM: tracing, costo y calidad',
        excerpt:
          'Por que los tres pilares clasicos no bastan para LLM: latencia, costo y calidad hay que observarlos juntos. Tracing por fase, costo por llamada, senales de calidad sin gabarito, log con redaccion y alertas con contexto.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'function-calling-vs-rag-dados-tempo-real',
    date: '2026-07-07',
    readTime: '12 min',
    keywords: {
      pt: 'function calling, tool use, rag, dados em tempo real, dado vivo, consulta ao vivo, roteamento por intencao, chatbot ia, anthropic',
      en: 'function calling, tool use, rag, real-time data, live data, live query, intent routing, ai chatbot, anthropic',
      es: 'function calling, tool use, rag, datos en tiempo real, dato vivo, consulta en vivo, ruteo por intencion, chatbot ia, anthropic',
    },
    content: {
      pt: {
        title: 'Function calling vs RAG para dados em tempo real',
        excerpt:
          'Por que RAG alucina status de pedido e saldo: retrieval e para dado estatico, function calling e para dado vivo. Comparacao por natureza do dado, exemplo real de tool use e roteamento por intencao.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Function calling vs RAG for real-time data',
        excerpt:
          'Why RAG hallucinates order status and balance: retrieval is for static data, function calling is for live data. Comparison by nature of the data, a real tool use example and intent routing.',
        category: 'Applied AI',
      },
      es: {
        title: 'Function calling vs RAG para datos en tiempo real',
        excerpt:
          'Por que RAG alucina estado de pedido y saldo: retrieval es para dato estatico, function calling es para dato vivo. Comparacion por naturaleza del dato, ejemplo real de tool use y ruteo por intencion.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'orquestracao-agentes-ia-producao',
    date: '2026-07-06',
    readTime: '13 min',
    keywords: {
      pt: 'orquestracao de agentes de ia, multi-agente, supervisor, estado duravel, tool runner, retry, guardrails, tracing de llm, producao',
      en: 'ai agent orchestration, multi-agent, supervisor, durable state, tool runner, retry, guardrails, llm tracing, production',
      es: 'orquestacion de agentes de ia, multi-agente, supervisor, estado durable, tool runner, retry, guardrails, tracing de llm, produccion',
    },
    content: {
      pt: {
        title: 'Orquestração de agentes de IA em produção',
        excerpt:
          'Como sair do agente único para uma orquestração confiável: padrões de coordenação, estado durável para retomar, tools blindadas com retry, guardrails de custo e tracing por passo.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Orchestrating AI agents in production',
        excerpt:
          'How to move from a single agent to a reliable orchestration: coordination patterns, durable state to resume, armored tools with retry, cost guardrails and per-step tracing.',
        category: 'Applied AI',
      },
      es: {
        title: 'Orquestacion de agentes de IA en produccion',
        excerpt:
          'Como pasar del agente unico a una orquestacion confiable: patrones de coordinacion, estado durable para retomar, tools blindadas con retry, guardrails de costo y tracing por paso.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'feature-store-personalizacao-atendimento',
    date: '2026-07-04',
    readTime: '12 min',
    keywords: {
      pt: 'feature store, personalizacao de atendimento, training-serving skew, point-in-time correctness, feature online, mlops, redis',
      en: 'feature store, support personalization, training-serving skew, point-in-time correctness, online feature, mlops, redis',
      es: 'feature store, personalizacion de atencion, training-serving skew, point-in-time correctness, feature online, mlops, redis',
    },
    content: {
      pt: {
        title: 'Feature store para personalização de atendimento',
        excerpt:
          'Como eliminar o training-serving skew na personalização de atendimento: registro único de features, serving online de baixa latência, point-in-time correctness no treino e a mesma transformação em treino e inferência.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Feature store for support personalization',
        excerpt:
          'How to eliminate training-serving skew in support personalization: a single feature registry, low-latency online serving, point-in-time correctness in training and the same transformation in training and inference.',
        category: 'Applied AI',
      },
      es: {
        title: 'Feature store para personalizacion de atencion',
        excerpt:
          'Como eliminar el training-serving skew en la personalizacion de atencion: registro unico de features, serving online de baja latencia, point-in-time correctness en el entrenamiento y la misma transformacion en entrenamiento e inferencia.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'avaliacao-continua-bots-eval-automatico',
    date: '2026-07-03',
    readTime: '13 min',
    keywords: {
      pt: 'avaliacao continua de bots, eval de llm, llm como juiz, gate de regressao, dataset de eval, ci, testes de bot ia',
      en: 'continuous bot evaluation, llm eval, llm as judge, regression gate, eval dataset, ci, ai bot testing',
      es: 'evaluacion continua de bots, eval de llm, llm como juez, gate de regresion, dataset de eval, ci, pruebas de bot ia',
    },
    content: {
      pt: {
        title: 'Avaliação contínua de bots: do eval manual ao automático',
        excerpt:
          'Como sair do eval manual e subjetivo para um harness automático: dataset versionado, métricas por tipo de caso, LLM como juiz calibrado e gate de regressão no CI.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'Continuous bot evaluation: from manual to automated eval',
        excerpt:
          'How to move from manual, subjective eval to an automated harness: versioned dataset, metrics per case type, calibrated LLM judge and a regression gate in CI.',
        category: 'Applied AI',
      },
      es: {
        title: 'Evaluacion continua de bots: del eval manual al automatico',
        excerpt:
          'Como pasar del eval manual y subjetivo a un harness automatico: dataset versionado, metricas por tipo de caso, LLM como juez calibrado y gate de regresion en el CI.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'camera-virtual-blur-auto-framing-mediapipe',
    date: '2026-06-22',
    readTime: '12 min',
    keywords: {
      pt: 'camera virtual, blur de fundo, auto-framing, mediapipe, nvidia broadcast alternativa, pyvirtualcam, opencv, python',
      en: 'virtual camera, background blur, auto-framing, mediapipe, nvidia broadcast alternative, pyvirtualcam, opencv, python',
      es: 'camara virtual, blur de fondo, auto-framing, mediapipe, alternativa nvidia broadcast, pyvirtualcam, opencv, python',
    },
    content: {
      pt: {
        title: 'Minha câmera virtual com blur e auto-framing: um NVIDIA Broadcast só para a câmera',
        excerpt:
          'Como construí em Python um app de webcam com blur de fundo e auto-framing via MediaPipe, exposto como câmera virtual, sem mexer no áudio e iniciando minimizado.',
        category: 'Visão Computacional',
      },
      en: {
        title: 'My virtual camera with blur and auto-framing: an NVIDIA Broadcast just for the camera',
        excerpt:
          'How I built a Python webcam app with background blur and auto-framing via MediaPipe, exposed as a virtual camera, without touching audio and starting minimized.',
        category: 'Computer Vision',
      },
      es: {
        title: 'Mi camara virtual con blur y auto-framing: un NVIDIA Broadcast solo para la camara',
        excerpt:
          'Como construi en Python una app de webcam con blur de fondo y auto-framing via MediaPipe, expuesta como camara virtual, sin tocar el audio e iniciando minimizada.',
        category: 'Vision Computacional',
      },
    },
  },
  {
    slug: 'cag-vs-rag-cache-contexto',
    date: '2026-06-16',
    readTime: '11 min',
    keywords: {
      pt: 'cag, rag, cache de contexto, prompt cache, retrieval, kv cache',
      en: 'cag, rag, context cache, prompt cache, retrieval, kv cache',
      es: 'cag, rag, cache de contexto, prompt cache, retrieval, kv cache',
    },
    content: {
      pt: {
        title: 'CAG x RAG: quando cache de contexto vence retrieval',
        excerpt:
          'Comparação prática entre Cache-Augmented Generation e RAG: latência, custo, frescor do dado e quando usar cada um.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'CAG vs RAG: when context cache beats retrieval',
        excerpt:
          'Practical comparison between Cache-Augmented Generation and RAG: latency, cost, data freshness and when to use each.',
        category: 'Applied AI',
      },
      es: {
        title: 'CAG vs RAG: cuando el cache de contexto le gana al retrieval',
        excerpt:
          'Comparacion practica entre Cache-Augmented Generation y RAG: latencia, costo, frescura del dato y cuando usar cada uno.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'chamadas-voz-whatsapp-baileys-caller',
    date: '2026-06-16',
    readTime: '13 min',
    keywords: {
      pt: 'whatsapp calling api, chamada de voz whatsapp cloud api, permissão de chamada whatsapp, baileys, baileys-caller',
      en: 'whatsapp calling api, whatsapp cloud api voice calls, whatsapp call permission, baileys, baileys-caller',
      es: 'whatsapp calling api, llamadas de voz whatsapp cloud api, permiso de llamada whatsapp, baileys, baileys-caller',
    },
    content: {
      pt: {
        title: 'Chamadas de voz no WhatsApp: Calling API oficial ou baileys-caller?',
        excerpt:
          'A Cloud API oficial já liga para o cliente, inclusive de números do Brasil. Veja requisitos, permissão, limites e cobrança, e quando o baileys-caller ainda faz sentido.',
        category: 'WhatsApp Avançado',
      },
      en: {
        title: 'WhatsApp voice calls: official Calling API or baileys-caller?',
        excerpt:
          'The official Cloud API can already call your customers, including from Brazilian numbers. See requirements, permission, limits and pricing, and when baileys-caller still makes sense.',
        category: 'Advanced WhatsApp',
      },
      es: {
        title: 'Llamadas de voz en WhatsApp: ¿Calling API oficial o baileys-caller?',
        excerpt:
          'La Cloud API oficial ya puede llamar a tus clientes. Mira los requisitos, el permiso, los límites y el cobro, y cuándo baileys-caller todavía tiene sentido.',
        category: 'WhatsApp Avanzado',
      },
    },
  },
  {
    slug: 'fila-picos-campanha-whatsapp',
    date: '2026-06-16',
    readTime: '12 min',
    keywords: {
      pt: 'fila whatsapp, picos de campanha, rate limit, backpressure, redis',
      en: 'whatsapp queue, campaign peaks, rate limit, backpressure, redis',
      es: 'cola whatsapp, picos de campana, rate limit, backpressure, redis',
    },
    content: {
      pt: {
        title: 'Arquitetura de fila para picos de campanha no WhatsApp',
        excerpt:
          'Como dimensionar fila, rate limit e backpressure para suportar disparos em massa sem bloqueio nem perda de mensagem.',
        category: 'Arquitetura Backend',
      },
      en: {
        title: 'Queue architecture for WhatsApp campaign peaks',
        excerpt:
          'How to size queue, rate limit and backpressure to handle mass sends without blocks or lost messages.',
        category: 'Backend Architecture',
      },
      es: {
        title: 'Arquitectura de colas para picos de campana en WhatsApp',
        excerpt:
          'Como dimensionar cola, rate limit y backpressure para soportar envios masivos sin bloqueos ni perdida de mensajes.',
        category: 'Arquitectura Backend',
      },
    },
  },
  {
    slug: 'slas-atendimento-bot-humano',
    date: '2026-06-16',
    readTime: '10 min',
    keywords: {
      pt: 'sla atendimento, bot humano, fila de atendimento, first response time',
      en: 'support sla, bot human, support queue, first response time',
      es: 'sla atencion, bot humano, cola de atencion, first response time',
    },
    content: {
      pt: {
        title: 'Como desenhar SLAs de atendimento com bot + humano',
        excerpt:
          'Modelo de SLA por estágio, priorização de fila e métricas para medir bot e humano sem cobrar o time pelo que não controla.',
        category: 'Operação',
      },
      en: {
        title: 'How to design support SLAs with bot + human team',
        excerpt:
          'SLA model by stage, queue prioritization and metrics to measure bot and human without blaming the team for what they do not control.',
        category: 'Operations',
      },
      es: {
        title: 'Como disenar SLAs de atencion con bot + equipo humano',
        excerpt:
          'Modelo de SLA por etapa, priorizacion de cola y metricas para medir bot y humano sin culpar al equipo por lo que no controla.',
        category: 'Operacion',
      },
    },
  },
  {
    slug: 'governanca-templates-times-grandes',
    date: '2026-06-16',
    readTime: '11 min',
    keywords: {
      pt: 'governanca templates whatsapp, versionamento, aprovacao meta, namespace',
      en: 'whatsapp template governance, versioning, meta approval, namespace',
      es: 'gobernanza plantillas whatsapp, versionado, aprobacion meta, namespace',
    },
    content: {
      pt: {
        title: 'Governança de templates em times grandes',
        excerpt:
          'Como versionar, aprovar e medir templates de WhatsApp quando vários times disputam o mesmo namespace.',
        category: 'Operação',
      },
      en: {
        title: 'Template governance in large teams',
        excerpt:
          'How to version, approve and measure WhatsApp templates when several teams compete for the same namespace.',
        category: 'Operations',
      },
      es: {
        title: 'Gobernanza de plantillas en equipos grandes',
        excerpt:
          'Como versionar, aprobar y medir plantillas de WhatsApp cuando varios equipos compiten por el mismo namespace.',
        category: 'Operacion',
      },
    },
  },
  {
    slug: 'integracao-erp-crm-sem-retrabalho',
    date: '2026-06-16',
    readTime: '12 min',
    keywords: {
      pt: 'integracao erp crm, sincronizacao, idempotencia, fonte da verdade',
      en: 'erp crm integration, synchronization, idempotency, source of truth',
      es: 'integracion erp crm, sincronizacion, idempotencia, fuente de verdad',
    },
    content: {
      pt: {
        title: 'Integração ERP + CRM sem retrabalho operacional',
        excerpt:
          'Padrões de sincronização, fonte da verdade e idempotência para ligar ERP e CRM sem duplicar dado nem cadastro manual.',
        category: 'Integrações',
      },
      en: {
        title: 'ERP + CRM integration without operational rework',
        excerpt:
          'Synchronization patterns, source of truth and idempotency to connect ERP and CRM without duplicate data or manual entry.',
        category: 'Integrations',
      },
      es: {
        title: 'Integracion ERP + CRM sin retrabajo operativo',
        excerpt:
          'Patrones de sincronizacion, fuente de verdad e idempotencia para conectar ERP y CRM sin duplicar datos ni carga manual.',
        category: 'Integraciones',
      },
    },
  },
  {
    slug: 'roi-real-automacao-ia',
    date: '2026-06-16',
    readTime: '9 min',
    keywords: {
      pt: 'roi automacao ia, calculo de retorno, custo operacional, payback',
      en: 'ai automation roi, return calculation, operational cost, payback',
      es: 'roi automatizacion ia, calculo de retorno, costo operativo, payback',
    },
    content: {
      pt: {
        title: 'Como calcular ROI real de automação com IA',
        excerpt:
          'Modelo prático para medir retorno de automação com IA: custo total, ganho por jornada, payback e armadilhas comuns.',
        category: 'Estratégia Técnica',
      },
      en: {
        title: 'How to calculate real ROI from AI automation',
        excerpt:
          'Practical model to measure AI automation return: total cost, gain per journey, payback and common pitfalls.',
        category: 'Technical Strategy',
      },
      es: {
        title: 'Como calcular el ROI real de automatizacion con IA',
        excerpt:
          'Modelo practico para medir retorno de automatizacion con IA: costo total, ganancia por jornada, payback y trampas comunes.',
        category: 'Estrategia Tecnica',
      },
    },
  },

  {
    slug: 'guia-whatsapp-cloud-api',
    date: '2026-03-03',
    readTime: '14 min',
    keywords: {
      pt: 'whatsapp cloud api, webhook whatsapp, templates whatsapp, integracao whatsapp crm',
      en: 'whatsapp cloud api, whatsapp webhook, whatsapp templates, whatsapp crm integration',
      es: 'whatsapp cloud api, webhook whatsapp, plantillas whatsapp, integracion whatsapp crm',
    },
    content: {
      pt: {
        title: 'Guia WhatsApp Cloud API: arquitetura, webhooks, templates e deploy',
        excerpt:
          'Arquitetura de produção para integrar WhatsApp Cloud API com webhook seguro, templates, filas e observabilidade.',
        category: 'WhatsApp Cloud API',
      },
      en: {
        title: 'WhatsApp Cloud API Guide: architecture, webhooks, templates and deployment',
        excerpt:
          'Production architecture to integrate WhatsApp Cloud API with secure webhook, templates, queues and observability.',
        category: 'WhatsApp Cloud API',
      },
      es: {
        title: 'Guia de WhatsApp Cloud API: arquitectura, webhooks, plantillas y despliegue',
        excerpt:
          'Arquitectura de produccion para integrar WhatsApp Cloud API con webhook seguro, plantillas, colas y observabilidad.',
        category: 'WhatsApp Cloud API',
      },
    },
  },
  {
    slug: 'meta-pixel-vs-capi-arquitetura',
    date: '2026-03-01',
    readTime: '11 min',
    keywords: {
      pt: 'meta pixel, capi, deduplicacao, events manager',
      en: 'meta pixel, capi, deduplication, events manager',
      es: 'meta pixel, capi, deduplicacion, events manager',
    },
    content: {
      pt: {
        title: 'Meta Pixel vs CAPI: arquitetura ideal para dados confiáveis',
        excerpt:
          'Como combinar Pixel e Conversions API com deduplicação para reduzir perda de eventos e melhorar atribuição.',
        category: 'Meta Ads',
      },
      en: {
        title: 'Meta Pixel vs CAPI: ideal architecture for reliable data',
        excerpt:
          'How to combine Pixel and Conversions API with deduplication to reduce event loss and improve attribution.',
        category: 'Meta Ads',
      },
      es: {
        title: 'Meta Pixel vs CAPI: arquitectura ideal para datos confiables',
        excerpt:
          'Como combinar Pixel y Conversions API con deduplicacion para reducir perdida de eventos y mejorar atribucion.',
        category: 'Meta Ads',
      },
    },
  },
  {
    slug: 'webhook-whatsapp-idempotencia-filas',
    date: '2026-02-27',
    readTime: '10 min',
    keywords: {
      pt: 'webhook whatsapp, idempotencia, filas, retry',
      en: 'whatsapp webhook, idempotency, queues, retry',
      es: 'webhook whatsapp, idempotencia, colas, retry',
    },
    content: {
      pt: {
        title: 'Webhook WhatsApp em produção: idempotência, filas e retry',
        excerpt:
          'Padrões técnicos para evitar mensagens duplicadas e manter estabilidade em alto volume de atendimento.',
        category: 'Arquitetura Backend',
      },
      en: {
        title: 'Production WhatsApp webhook: idempotency, queues and retry',
        excerpt:
          'Technical patterns to avoid duplicate messages and keep stability under high support volume.',
        category: 'Backend Architecture',
      },
      es: {
        title: 'Webhook de WhatsApp en produccion: idempotencia, colas y retry',
        excerpt:
          'Patrones tecnicos para evitar mensajes duplicados y mantener estabilidad con alto volumen de atencion.',
        category: 'Arquitectura Backend',
      },
    },
  },
  {
    slug: 'handoff-humano-whatsapp-ia',
    date: '2026-02-23',
    readTime: '9 min',
    keywords: {
      pt: 'handoff humano, whatsapp, chatbot ia, atendimento',
      en: 'human handoff, whatsapp, ai chatbot, support',
      es: 'handoff humano, whatsapp, chatbot ia, atencion',
    },
    content: {
      pt: {
        title: 'Handoff humano no WhatsApp: quando e como transferir sem perder contexto',
        excerpt:
          'Modelo operacional para chatbot com IA transferir para atendente humano no momento certo.',
        category: 'Chatbots e IA',
      },
      en: {
        title: 'Human handoff on WhatsApp: when and how to transfer without losing context',
        excerpt:
          'Operational model for AI chatbot flows to transfer to human agents at the right time.',
        category: 'Chatbots and AI',
      },
      es: {
        title: 'Handoff humano en WhatsApp: cuando y como transferir sin perder contexto',
        excerpt:
          'Modelo operativo para que el chatbot con IA transfiera al agente humano en el momento correcto.',
        category: 'Chatbots e IA',
      },
    },
  },
  {
    slug: 'rag-atendimento-whatsapp-producao',
    date: '2026-02-18',
    readTime: '13 min',
    keywords: {
      pt: 'rag, chatbot ia, base de conhecimento, whatsapp',
      en: 'rag, ai chatbot, knowledge base, whatsapp',
      es: 'rag, chatbot ia, base de conocimiento, whatsapp',
    },
    content: {
      pt: {
        title: 'RAG para atendimento no WhatsApp: desenho de produção sem alucinação',
        excerpt:
          'Como estruturar base de conhecimento, guardrails e avaliação contínua para bots mais precisos.',
        category: 'IA Aplicada',
      },
      en: {
        title: 'RAG for WhatsApp support: production design with fewer hallucinations',
        excerpt:
          'How to structure knowledge base, guardrails and continuous evaluation for more accurate bots.',
        category: 'Applied AI',
      },
      es: {
        title: 'RAG para atencion en WhatsApp: diseno de produccion con menos alucinaciones',
        excerpt:
          'Como estructurar base de conocimiento, guardrails y evaluacion continua para bots mas precisos.',
        category: 'IA Aplicada',
      },
    },
  },
  {
    slug: 'monitoramento-alertas-integracoes',
    date: '2026-02-13',
    readTime: '8 min',
    keywords: {
      pt: 'observabilidade, alertas, integracoes, slas',
      en: 'observability, alerts, integrations, slas',
      es: 'observabilidad, alertas, integraciones, slas',
    },
    content: {
      pt: {
        title: 'Monitoramento e alertas em integrações: o mínimo para não apagar incêndio',
        excerpt:
          'Painel e alertas essenciais para webhook, fila, worker e APIs externas com foco em tempo de resposta.',
        category: 'Observabilidade',
      },
      en: {
        title: 'Monitoring and alerts for integrations: the minimum to avoid firefighting',
        excerpt:
          'Essential dashboard and alerts for webhook, queue, worker and external APIs focused on response time.',
        category: 'Observability',
      },
      es: {
        title: 'Monitoreo y alertas en integraciones: el minimo para no apagar incendios',
        excerpt:
          'Dashboard y alertas esenciales para webhook, cola, worker y APIs externas con foco en tiempo de respuesta.',
        category: 'Observabilidad',
      },
    },
  },
  {
    slug: 'crm-whatsapp-playbook-vendas',
    date: '2026-02-08',
    readTime: '12 min',
    keywords: {
      pt: 'crm whatsapp, funil comercial, automacao vendas',
      en: 'crm whatsapp, sales funnel, sales automation',
      es: 'crm whatsapp, embudo comercial, automatizacion ventas',
    },
    content: {
      pt: {
        title: 'Playbook CRM + WhatsApp para acelerar vendas sem perder qualidade',
        excerpt:
          'Eventos, etapas e automações recomendadas para ligar atendimento, qualificação e fechamento comercial.',
        category: 'Automação Comercial',
      },
      en: {
        title: 'CRM + WhatsApp playbook to accelerate sales without losing quality',
        excerpt:
          'Recommended events, stages and automations to connect support, qualification and sales closing.',
        category: 'Revenue Automation',
      },
      es: {
        title: 'Playbook CRM + WhatsApp para acelerar ventas sin perder calidad',
        excerpt:
          'Eventos, etapas y automatizaciones recomendadas para conectar atencion, calificacion y cierre comercial.',
        category: 'Automatizacion Comercial',
      },
    },
  },
  {
    slug: 'seguranca-integracoes-meta-whatsapp',
    date: '2026-02-04',
    readTime: '10 min',
    keywords: {
      pt: 'seguranca api, whatsapp, meta, webhook signature',
      en: 'api security, whatsapp, meta, webhook signature',
      es: 'seguridad api, whatsapp, meta, firma webhook',
    },
    content: {
      pt: {
        title: 'Checklist de segurança para integrações Meta e WhatsApp',
        excerpt:
          'Boas práticas de assinatura, segregação de credenciais, rate limit e trilha de auditoria.',
        category: 'Segurança',
      },
      en: {
        title: 'Security checklist for Meta and WhatsApp integrations',
        excerpt:
          'Best practices for signatures, credential segregation, rate limiting and audit trail.',
        category: 'Security',
      },
      es: {
        title: 'Checklist de seguridad para integraciones de Meta y WhatsApp',
        excerpt:
          'Buenas practicas de firma, segregacion de credenciales, rate limit y trazabilidad de auditoria.',
        category: 'Seguridad',
      },
    },
  },
  {
    slug: 'custos-whatsapp-cloud-api-otimizacao',
    date: '2026-01-30',
    readTime: '10 min',
    keywords: {
      pt: 'custos whatsapp api, cobrança por mensagem whatsapp, mensagens de service, janela de 24 horas, free entry point, templates',
      en: 'whatsapp api costs, whatsapp per-message pricing, service messages, 24-hour window, free entry point, templates',
      es: 'costos whatsapp api, cobro por mensaje whatsapp, mensajes de service, ventana de 24 horas, free entry point, plantillas',
    },
    content: {
      pt: {
        title: 'Custos na WhatsApp Cloud API: como funciona a cobrança por mensagem e como gastar menos',
        excerpt:
          'A Meta cobra por mensagem entregue e, desde outubro de 2026, também pelas respostas de atendimento. Veja o que ainda é grátis, onde o dinheiro vaza e como medir custo por jornada resolvida.',
        category: 'Operação',
      },
      en: {
        title: 'WhatsApp Cloud API costs: how per-message billing works and how to spend less',
        excerpt:
          'Meta charges per delivered message and, since October 2026, for support replies too. See what is still free, where the money leaks and how to measure cost per resolved journey.',
        category: 'Operations',
      },
      es: {
        title: 'Costos en WhatsApp Cloud API: cómo funciona el cobro por mensaje y cómo gastar menos',
        excerpt:
          'Meta cobra por mensaje entregado y, desde octubre de 2026, también por las respuestas de atención. Mira qué sigue siendo gratis, dónde se fuga el dinero y cómo medir el costo por jornada resuelta.',
        category: 'Operacion',
      },
    },
  },
  {
    slug: 'testes-contrato-webhooks-apis',
    date: '2026-01-24',
    readTime: '9 min',
    keywords: {
      pt: 'teste de contrato, webhook, api integration',
      en: 'contract testing, webhook, api integration',
      es: 'pruebas de contrato, webhook, integracion api',
    },
    content: {
      pt: {
        title: 'Testes de contrato para webhooks e APIs: reduzindo regressão em integrações',
        excerpt:
          'Estratégia de testes para evitar quebra silenciosa quando parceiros mudam payload ou versão.',
        category: 'Qualidade',
      },
      en: {
        title: 'Contract testing for webhooks and APIs: reducing integration regressions',
        excerpt:
          'Testing strategy to avoid silent breakages when partners change payloads or versions.',
        category: 'Quality Engineering',
      },
      es: {
        title: 'Pruebas de contrato para webhooks y APIs: reduciendo regresiones en integraciones',
        excerpt:
          'Estrategia de pruebas para evitar quiebres silenciosos cuando partners cambian payload o version.',
        category: 'Calidad',
      },
    },
  },
  {
    slug: 'arquitetura-multi-tenant-whatsapp-saas',
    date: '2026-01-19',
    readTime: '12 min',
    keywords: {
      pt: 'multi tenant, saas whatsapp, arquitetura backend',
      en: 'multi tenant, whatsapp saas, backend architecture',
      es: 'multi tenant, saas whatsapp, arquitectura backend',
    },
    content: {
      pt: {
        title: 'Arquitetura multi-tenant para SaaS com WhatsApp',
        excerpt:
          'Padrões para isolamento de clientes, limites por tenant e governança de configurações.',
        category: 'SaaS Architecture',
      },
      en: {
        title: 'Multi-tenant architecture for WhatsApp SaaS',
        excerpt:
          'Patterns for tenant isolation, per-tenant limits and configuration governance.',
        category: 'SaaS Architecture',
      },
      es: {
        title: 'Arquitectura multi-tenant para SaaS con WhatsApp',
        excerpt:
          'Patrones para aislamiento de clientes, limites por tenant y gobernanza de configuraciones.',
        category: 'Arquitectura SaaS',
      },
    },
  },
  {
    slug: 'roadmap-automacao-suporte-ia-90-dias',
    date: '2026-01-12',
    readTime: '8 min',
    keywords: {
      pt: 'roadmap automacao, suporte ia, implementacao 90 dias',
      en: 'automation roadmap, ai support, 90-day implementation',
      es: 'roadmap automatizacion, soporte ia, implementacion 90 dias',
    },
    content: {
      pt: {
        title: 'Roadmap de 90 dias para automação de atendimento com IA',
        excerpt:
          'Plano em fases para sair do piloto e chegar em operação com métrica, governança e escala.',
        category: 'Estratégia Técnica',
      },
      en: {
        title: '90-day roadmap for AI support automation',
        excerpt:
          'Phased plan to move from pilot to production with metrics, governance and scale.',
        category: 'Technical Strategy',
      },
      es: {
        title: 'Roadmap de 90 dias para automatizacion de atencion con IA',
        excerpt:
          'Plan por fases para pasar de piloto a produccion con metricas, gobernanza y escala.',
        category: 'Estrategia Tecnica',
      },
    },
  },
];

const upcomingPostsByLanguage = {
  pt: [
    'Contrato de software sob medida: escopo, propriedade do código, manutenção e o que precisa estar escrito antes de pagar a primeira parcela',
    'Pedido pelo WhatsApp do catálogo ao ERP: carrinho, estoque e pagamento sem o vendedor redigitar nada',
    'App desktop que se atualiza sozinho: instalador assinado, canal de atualização e como voltar atrás quando a versão nova quebra',
  ],
  en: [
    'Custom software contracts: scope, code ownership, maintenance and what must be in writing before you pay the first installment',
    'WhatsApp orders from catalog to ERP: cart, stock and payment without the sales rep retyping anything',
    'A desktop app that updates itself: signed installer, update channel and how to roll back when the new version breaks',
  ],
  es: [
    'Contrato de software a medida: alcance, propiedad del código, mantenimiento y qué debe estar por escrito antes de pagar la primera cuota',
    'Pedidos por WhatsApp del catálogo al ERP: carrito, stock y pago sin que el vendedor vuelva a escribir nada',
    'App de escritorio que se actualiza sola: instalador firmado, canal de actualización y cómo volver atrás cuando la versión nueva falla',
  ],
};

const buildPublishedPosts = (language) =>
  publishedPostDefinitions.map((post) => ({
    slug: post.slug,
    date: post.date,
    readTime: post.readTime,
    title: post.content[language]?.title || post.content.pt.title,
    excerpt: post.content[language]?.excerpt || post.content.pt.excerpt,
    categoryId: post.content.pt.category,
    category: post.content[language]?.category || post.content.pt.category,
    keywords: post.keywords[language] || post.keywords.pt,
  }));

const blogByLanguage = {
  pt: {
    publishedPosts: buildPublishedPosts('pt'),
    upcomingPosts: upcomingPostsByLanguage.pt,
  },
  en: {
    publishedPosts: buildPublishedPosts('en'),
    upcomingPosts: upcomingPostsByLanguage.en,
  },
  es: {
    publishedPosts: buildPublishedPosts('es'),
    upcomingPosts: upcomingPostsByLanguage.es,
  },
};

const getBlogLanguageContent = (language = 'pt') => {
  const locale = toBaseLanguage(language);
  return blogByLanguage[locale] || blogByLanguage.pt;
};

export const getPublishedPosts = (language = 'pt') =>
  getBlogLanguageContent(language).publishedPosts;

export const getUpcomingPosts = (language = 'pt') =>
  getBlogLanguageContent(language).upcomingPosts;

export const getPostBySlug = (slug, language = 'pt') =>
  getPublishedPosts(language).find((post) => post.slug === slug);
