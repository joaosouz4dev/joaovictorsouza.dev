// Agregador de conteudo dos artigos do blog.
// Cada arquivo de post exporta { pt, en, es }, onde cada idioma tem o formato:
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }], repo?: { name, description, url } }
//
// Tipos de bloco suportados pelo renderer (blog-post/index.js):
//   { type: 'paragraph', value }
//   { type: 'list', items: [] }
//   { type: 'ordered', items: [] }
//   { type: 'code', value }
//   { type: 'diagram', value }
//   { type: 'table', columns: [], rows: [[]] }
//   { type: 'faq', items: [{ question, answer }] }

import guiaWhatsappCloudApi from './guia-whatsapp-cloud-api.js';
import metaPixelVsCapi from './meta-pixel-vs-capi-arquitetura.js';
import webhookIdempotencia from './webhook-whatsapp-idempotencia-filas.js';
import handoffHumano from './handoff-humano-whatsapp-ia.js';
import ragAtendimento from './rag-atendimento-whatsapp-producao.js';
import monitoramentoAlertas from './monitoramento-alertas-integracoes.js';
import crmPlaybook from './crm-whatsapp-playbook-vendas.js';
import segurancaIntegracoes from './seguranca-integracoes-meta-whatsapp.js';
import custosCloudApi from './custos-whatsapp-cloud-api-otimizacao.js';
import testesContrato from './testes-contrato-webhooks-apis.js';
import multiTenant from './arquitetura-multi-tenant-whatsapp-saas.js';
import roadmap90Dias from './roadmap-automacao-suporte-ia-90-dias.js';
import filaPicos from './fila-picos-campanha-whatsapp.js';
import slasBotHumano from './slas-atendimento-bot-humano.js';
import governancaTemplates from './governanca-templates-times-grandes.js';
import integracaoErpCrm from './integracao-erp-crm-sem-retrabalho.js';
import roiAutomacao from './roi-real-automacao-ia.js';
import cagVsRag from './cag-vs-rag-cache-contexto.js';
import baileysCaller from './chamadas-voz-whatsapp-baileys-caller.js';
import cameraVirtualBlur from './camera-virtual-blur-auto-framing-mediapipe.js';
import avaliacaoContinuaBots from './avaliacao-continua-bots-eval-automatico.js';
import featureStorePersonalizacao from './feature-store-personalizacao-atendimento.js';
import orquestracaoAgentes from './orquestracao-agentes-ia-producao.js';
import functionCallingVsRag from './function-calling-vs-rag-dados-tempo-real.js';
import observabilidadeLlm from './observabilidade-llm-tracing-custo-qualidade.js';
import guardrailsSaidaLlm from './guardrails-saida-llm-validacao-recusa-segura.js';
import memoriaLongoPrazo from './memoria-longo-prazo-agentes-atendimento.js';
import cacheSemantico from './cache-semantico-reduzir-custo-llm.js';
import cacheInvalidadoErrado from './cache-invalidado-errado-dado-velho-custa-mais-caro-que-consulta.js';
import testeDeCargaQueMente from './teste-de-carga-que-mente-ensaio-passa-e-producao-cai-no-mesmo-volume.js';
import migracaoIndiceBusca from './migracao-indice-busca-sem-janela-trocar-motor-com-consulta-ligada.js';
import fusoHorarioRelatorio from './fuso-horario-que-corrompe-relatorio-fechamento-do-mes-nao-bate-entre-regioes.js';
import roteamentoModelos from './roteamento-modelos-modelo-certo-cada-tarefa.js';
import streamingRespostaLlm from './streaming-resposta-llm-sem-quebrar-ux.js';
import rateLimitFilaPrioridade from './rate-limit-fila-prioridade-apis-llm.js';
import chunkingDocumentoRag from './chunking-documento-rag-sem-perder-contexto.js';
import rerankingRag from './reranking-rag-melhorar-retrieval-sem-trocar-modelo.js';
import idempotenciaToolUse from './idempotencia-tool-use-evitar-acao-duplicada-agente.js';
import promptInjectionRag from './prompt-injection-rag-defender-contexto-recuperado.js';
import fallbackProvedoresLlm from './fallback-provedores-llm-sem-parar-atendimento.js';
import compressaoContexto from './compressao-contexto-caber-mais-janela-sem-perder-sinal.js';
import timeoutCancelamentoCadeia from './timeout-cancelamento-cadeia-chamadas-llm.js';
import versionarPromptComoCodigo from './versionar-prompt-como-codigo-rollout-rollback-teste.js';
import deduplicacaoContextoRag from './deduplicacao-contexto-rag-cortar-trecho-repetido.js';
import backpressurePipelineIa from './backpressure-pipeline-ia-consumidor-nao-acompanha.js';
import migracaoModeloPrompt from './migracao-modelo-sem-quebrar-prompt-producao.js';
import anonimizacaoDadosLlm from './anonimizacao-dados-antes-de-mandar-para-llm.js';
import custoPorConversa from './custo-por-conversa-atribuir-fatura-ia-ao-valor.js';
import derivaQualidadeBot from './detectar-deriva-qualidade-bot-atendimento-antes-do-cliente-reclamar.js';
import modoDegradado from './modo-degradado-manter-atendimento-quando-ia-indisponivel.js';
import trilhaAuditoriaAgente from './trilha-auditoria-agente-ia-provar-o-que-foi-decidido.js';
import limiteGastoPorCliente from './limite-gasto-por-cliente-cortar-abuso-sem-punir-uso-legitimo.js';
import janelaContextoCompartilhada from './janela-contexto-compartilhada-entre-canais-whatsapp-web-telefone.js';
import migrarEmbeddings from './migrar-embeddings-sem-reindexar-tudo-de-uma-vez.js';
import testesCargaSistemaLlm from './testes-carga-sistema-llm-simular-provedor-sem-pagar.js';
import featureFlagFluxoAgente from './feature-flag-fluxo-agente-ligar-comportamento-novo-para-poucos.js';
import sandboxFerramentasAgente from './sandbox-ferramentas-limitar-o-que-agente-pode-executar.js';
import multiIdiomaBotAtendimento from './multi-idioma-bot-atendimento-detectar-responder-escalar.js';
import aquecimentoCachePrompt from './aquecimento-cache-prompt-pagar-prefixo-uma-vez.js';
import congelarConjuntoAvaliacao from './congelar-conjunto-avaliacao-eval-envelhece-como-renovar.js';
import retencaoDadosSistemaIa from './retencao-dados-sistema-ia-o-que-guardar-quanto-tempo-como-apagar.js';
import aquecimentoIndiceVetorial from './aquecimento-indice-vetorial-primeira-consulta-do-dia-lenta.js';
import filaRevisaoHumana from './fila-revisao-humana-quais-respostas-agente-merecem-auditoria.js';
import orcamentoLatenciaPorEtapa from './orcamento-latencia-por-etapa-onde-cortar-quando-resposta-demora.js';
import rollbackBaseConhecimento from './rollback-base-conhecimento-voltar-indice-sem-derrubar-atendimento.js';
import testesRegressaoFerramentas from './testes-regressao-ferramentas-agente-contrato-antes-do-prompt.js';
import roteamentoEntreAgentes from './roteamento-conversa-entre-agentes-especializados-sem-perder-contexto.js';
import quotaContextoPorCliente from './quota-contexto-por-cliente-conversa-longa-vira-prejuizo.js';
import sinalAbandonoChat from './sinal-abandono-chat-detectar-desistencia-antes-do-cliente-sumir.js';
import chaveIdempotenciaWebhookPagamento from './chave-idempotencia-webhook-pagamento-cobrar-uma-vez-so.js';
import amostragemTraceProducao from './amostragem-trace-producao-guardar-o-que-explica-o-incidente.js';
import contratoSaidaEstruturada from './contrato-saida-estruturada-quando-esquema-do-modelo-muda-sozinho.js';
import timeoutCascataRetry from './timeout-cascata-retry-cliente-derruba-servico-que-ia-se-recuperar.js';
import orcamentoErroAtendimento from './orcamento-erro-atendimento-automatizado-quando-parar-de-lancar.js';
import chaveParticionamentoErrada from './chave-particionamento-errada-fila-trava-cliente-sozinho-ocupa-tudo.js';
import migracaoBancoSemJanela from './migracao-banco-sem-janela-expandir-migrar-contrair.js';
import featureFlagQueVirouDivida from './feature-flag-que-virou-divida-remover-bandeira-sem-quebrar-producao.js';
import timeoutMalCalibrado from './timeout-mal-calibrado-quando-tentar-de-novo-piora-o-incidente.js';
import chaveIdempotenciaCheckout from './chave-idempotencia-checkout-cobrar-uma-vez-sem-travar-o-fluxo.js';
import multiRegiaoEscritaUnica from './multi-regiao-escrita-unica-latencia-vira-decisao-de-produto.js';
import filaMortaQueNinguemLe from './fila-morta-que-ninguem-le-mensagem-descartada-vira-correcao.js';
import relogioDessincronizado from './relogio-dessincronizado-entre-servicos-ordem-dos-eventos.js';
import contratoApiSemVersao from './contrato-api-sem-versao-evoluir-payload-sem-quebrar-cliente-antigo.js';
import indiceQueOBancoIgnorou from './indice-que-o-banco-decidiu-ignorar-plano-de-consulta-muda-sozinho.js';
import sessaoPegajosaBalanceador from './sessao-pegajosa-balanceador-custo-de-amarrar-usuario-a-uma-instancia.js';
import migracaoFilaSemPerderMensagem from './migracao-fila-sem-perder-mensagem-trocar-broker-com-trafego-ligado.js';
import limiteConexoesBanco from './limite-conexoes-banco-esgotado-pool-vira-gargalo-do-servico.js';
import rotacaoSegredoSemIndisponibilidade from './rotacao-segredo-sem-indisponibilidade-trocar-chave-em-producao.js';
import backupQueNuncaFoiRestaurado from './backup-que-nunca-foi-restaurado-transformar-copia-em-garantia-de-recuperacao.js';
import limiteTaxaPorClienteNaBorda from './limite-taxa-por-cliente-na-borda-proteger-servico-sem-punir-parceiro.js';
import esgotamentoPortaEfemera from './esgotamento-porta-efemera-servidor-para-de-abrir-conexao-de-saida.js';
import compactacaoLogEventos from './compactacao-log-eventos-reduzir-armazenamento-sem-perder-reprocessamento.js';
import limiteTamanhoPayload from './limite-tamanho-payload-quando-requisicao-legitima-passa-a-ser-recusada.js';
import chaveEstrangeiraSemIndice from './chave-estrangeira-sem-indice-exclusao-que-trava-tabela-inteira.js';
import retentativaSemTeto from './retentativa-sem-teto-cliente-insistente-vira-proprio-ataque.js';
import migracaoAutenticacaoSemDeslogar from './migracao-autenticacao-sem-deslogar-todo-mundo-trocar-esquema-token-producao.js';
import paginacaoOffsetTabelaGrande from './paginacao-offset-tabela-grande-pagina-500-derruba-banco.js';
import jobAgendadoRodaDuasVezes from './job-agendado-que-roda-duas-vezes-exclusao-mutua-distribuida-sem-trava-eterna.js';
import autovacuumQueNaoAcompanha from './autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada.js';
import replicaLeituraAtrasada from './replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou.js';
import webhookDeSaidaClienteLento from './webhook-de-saida-que-ninguem-confirma-cliente-lento-sem-fila-infinita.js';
import estoqueNegativoCorrida from './estoque-negativo-condicao-de-corrida-entre-duas-compras-do-ultimo-item.js';
import exportacaoRelatorioStreaming from './exportacao-relatorio-que-derruba-servidor-arquivo-grande-em-streaming-sem-estourar-memoria.js';
import uploadGrandeRetomavel from './upload-grande-que-falha-nos-99-envio-retomavel-em-partes-com-url-pre-assinada.js';
import deadlockProducao from './deadlock-em-producao-quando-duas-transacoes-corretas-se-travam-uma-na-outra.js';
import softDeleteQueVaza from './soft-delete-que-vaza-registro-apagado-que-volta-a-aparecer-em-consulta-relatorio-e-indice-unico.js';
import processarArquivoEnviado from './processar-arquivo-enviado-pelo-usuario-sem-travar-a-api-fila-limite-de-recurso-e-arquivo-malicioso.js';
import nMais1SoEmProducao from './n-mais-1-que-so-aparece-em-producao-tela-rapida-em-teste-que-faz-mil-consultas-com-dados-reais.js';
import outboxTransacional from './outbox-transacional-gravar-no-banco-e-publicar-o-evento-sem-perder-nenhum-dos-dois.js';
import gracefulShutdownNinguemTestou from './graceful-shutdown-que-ninguem-testou-deploy-que-corta-requisicao-no-meio-e-derruba-job-em-andamento.js';
import healthCheckQueMente from './health-check-que-mente-o-servico-responde-200-enquanto-nao-consegue-atender-ninguem.js';
import timeoutEmCascata from './timeout-em-cascata-entre-servicos-quando-o-tempo-de-espera-de-um-vira-a-fila-do-outro.js';
import circuitBreakerQueNuncaAbre from './circuit-breaker-que-nunca-abre-proteger-o-servico-de-uma-dependencia-lenta-nao-so-da-que-caiu.js';
import configuracaoQueMudaSemDeploy from './configuracao-que-muda-em-producao-sem-deploy-recarregar-parametros-sem-reiniciar-e-sem-estado-inconsistente.js';
import cacheStampedeChaveQuente from './cache-stampede-quando-a-chave-mais-quente-expira-e-mil-requisicoes-vao-ao-banco-ao-mesmo-tempo.js';
import reprocessamentoEventosEmMassa from './reprocessamento-de-eventos-em-massa-reexecutar-um-dia-inteiro-de-mensagens-sem-duplicar-efeito-colateral.js';
import limiteDeMemoriaEmConteiner from './limite-de-memoria-em-conteiner-o-processo-node-js-que-morre-por-oom-sem-nunca-ter-vazado-memoria.js';
import colunaJsonEsquemaEscondido from './coluna-json-que-virou-esquema-escondido-quando-o-campo-flexivel-passa-a-precisar-de-indice-validacao-e-migracao.js';
import sagaSemCompensacao from './saga-sem-compensacao-desfazer-um-fluxo-distribuido-que-falhou-no-terceiro-de-cinco-passos.js';
import logQueDerrubaOServico from './log-que-derruba-o-servico-quando-a-escrita-de-log-sincrona-vira-o-gargalo-sob-carga.js';
import buscaComLikeFullText from './busca-com-like-que-parou-de-escalar-full-text-search-no-postgres-antes-de-adicionar-um-motor-de-busca.js';
import vizinhoBarulhento from './vizinho-barulhento-no-saas-multi-tenant-isolar-o-cliente-que-consome-o-banco-de-todos-sem-criar-um-banco-por-cliente.js';
import upgradePostgresSemJanela from './upgrade-de-versao-major-do-postgres-sem-janela-replicacao-logica-para-trocar-de-versao-com-trafego-ligado.js';
import chavePrimariaIntBigint from './chave-primaria-int-que-vai-estourar-migrar-para-bigint-com-a-tabela-em-uso.js';
import tabelaParticionar from './tabela-que-cresceu-demais-particionar-por-data-no-postgres-sem-reescrever-a-aplicacao.js';
import tabelaAuditoria from './tabela-de-auditoria-que-virou-a-maior-do-banco-guardar-historico-de-alteracoes-sem-pesar-na-escrita.js';
import migracaoMonolitoStranglerFig from './migracao-de-monolito-em-partes-extrair-um-modulo-para-servico-com-strangler-fig-sem-reescrever-tudo.js';
import relatorioPesadoAssincrono from './relatorio-pesado-que-derruba-a-api-mover-a-consulta-para-execucao-assincrona-com-resultado-em-cache.js';
import webhookForaDeOrdem from './webhook-recebido-fora-de-ordem-reconciliar-o-estado-quando-o-evento-de-cancelamento-chega-antes-do-de-criacao.js';
import countTravaListagem from './count-que-trava-a-listagem-mostrar-o-total-de-registros-sem-varrer-a-tabela-inteira.js';
import linhaQuenteSerializa from './linha-quente-que-serializa-a-aplicacao-contador-e-saldo-disputados-por-todas-as-transacoes.js';
import indiceQueNinguemUsa from './indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara.js';
import transacaoLongaQueNinguemFecha from './transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao.js';
import alterTableQueParaProducao from './alter-table-que-para-a-producao-a-fila-de-locks-atras-de-uma-migracao-inocente.js';
import consultaReplicaQueCancela from './consulta-de-relatorio-na-replica-que-cancela-sozinha-conflito-de-recuperacao-e-hot-standby-feedback.js';
import slotReplicacaoEsquecido from './slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu.js';
import sequenciaSaltosColide from './sequencia-que-da-saltos-e-colide-nextval-rollback-e-ids-que-nao-sao-continuos.js';
import tabelaTemporariaDisco from './tabela-temporaria-e-consulta-pesada-que-estouram-o-disco-work-mem-spill-e-temp-file-limit.js';
import dinheiroEmFloat from './dinheiro-em-float-que-nao-fecha-o-caixa-numeric-centavos-inteiros-e-arredondamento-no-lugar-certo.js';
import estatisticasDesatualizadasCarga from './estatisticas-desatualizadas-depois-da-carga-em-massa-analyze-default-statistics-target-e-a-estimativa-que-erra-por-mil-vezes.js';
import colunaGrandeSelectLento from './coluna-grande-que-deixa-o-select-lento-toast-jsonb-e-text-gigantes-lidos-sem-necessidade.js';
import preparedStatementSextaExecucao from './prepared-statement-que-fica-lento-na-sexta-execucao-plano-generico-plan-cache-mode-e-parametros-desiguais.js';
import indiceParcialExpressao from './indice-parcial-e-indice-de-expressao-que-o-banco-nao-usa-predicado-tipo-do-parametro-e-a-consulta-que-nao-casa.js';
import collationGlibcReindex from './collation-que-muda-depois-da-atualizacao-do-sistema-operacional-glibc-indice-com-ordem-errada-e-reindex.js';
import sequenceIdAcabaBigint from './sequence-que-pula-numeros-e-id-que-acaba-cache-de-sequence-rollback-integer-que-estoura-e-a-migracao-para-bigint.js';
import rlsConsultaLentaLeakproof from './row-level-security-que-deixa-a-consulta-lenta-politicas-funcoes-nao-leakproof-e-o-indice-que-deixa-de-ser-usado.js';
import advisoryLockPresoPool from './advisory-lock-que-fica-preso-no-pool-pg-advisory-lock-de-sessao-pgbouncer-e-o-job-que-nunca-mais-roda.js';
import listenNotifyPerdeEvento from './listen-notify-que-perde-evento-notificacao-dentro-da-transacao-conexao-do-pool-e-o-worker-que-nao-reconecta.js';
import filaSkipLockedLenta from './fila-no-postgres-com-skip-locked-que-fica-lenta-tuplas-mortas-indice-inchado-e-o-worker-que-varre-o-que-ja-foi-processado.js';
import timeoutsNaoProtegemMigracao from './statement-timeout-e-lock-timeout-que-nao-protegem-a-migracao-onde-cada-limite-vale-e-o-comando-que-espera-para-sempre.js';
import upsertOnConflictLote from './upsert-com-on-conflict-que-desperdica-ids-e-trava-em-lote-sequence-consumida-indice-unico-parcial-e-a-ordem-das-linhas.js';
import checkpointDerrubaLatencia from './checkpoint-que-derruba-a-latencia-pico-de-escrita-full-page-writes-e-o-max-wal-size-pequeno-demais.js';
import indiceConcurrentlyInvalido from './indice-criado-com-concurrently-que-fica-invalido-build-que-falha-no-meio-duplicata-escondida-e-a-constraint-que-nunca-valeu.js';
import wraparoundTransacao from './wraparound-de-transacao-que-para-a-escrita-age-do-datfrozenxid-autovacuum-de-emergencia-e-o-multixact-esquecido.js';
import subtransacoesReplica from './subtransacoes-que-travam-a-replica-savepoint-em-laco-cache-de-64-e-a-consulta-que-fica-lenta-sob-carga.js';
import jitConsultaCurta from './jit-que-deixa-a-consulta-curta-lenta-custo-superestimado-compilacao-por-execucao-e-quando-desligar.js';

import hotUpdate from './hot-update-que-para-de-acontecer-fillfactor-coluna-indexada-e-o-indice-que-incha-a-cada-update.js';
import replicacaoSincrona from './replicacao-sincrona-que-trava-o-commit-synchronous-commit-replica-fora-do-ar-e-a-escrita-que-espera-para-sempre.js';
import planilhaVirouSistema from './planilha-que-virou-sistema-quando-o-excel-da-empresa-passa-do-ponto-o-que-migrar-primeiro-e-como-nao-parar-a-operacao.js';
import wppconnectCloud from './wppconnect-cloud-por-dentro-como-hospedar-sessoes-de-whatsapp-para-varios-clientes-isolar-cada-conta-e-cobrar-por-conexao.js';
import atendimentoWhatsappIa from './atendimento-por-whatsapp-com-ia-o-que-perguntar-antes-de-contratar-o-que-o-bot-deve-passar-para-um-humano-e-como-medir-se-vale-a-pena.js';
import extensaoManifestV3 from './extensao-de-navegador-do-zero-manifest-v3-service-worker-que-dorme-e-o-estado-que-some-entre-uma-aba-e-outra.js';

const postContentBySlug = {
  'extensao-de-navegador-do-zero-manifest-v3-service-worker-que-dorme-e-o-estado-que-some-entre-uma-aba-e-outra':
    extensaoManifestV3,
  'atendimento-por-whatsapp-com-ia-o-que-perguntar-antes-de-contratar-o-que-o-bot-deve-passar-para-um-humano-e-como-medir-se-vale-a-pena':
    atendimentoWhatsappIa,
  'wppconnect-cloud-por-dentro-como-hospedar-sessoes-de-whatsapp-para-varios-clientes-isolar-cada-conta-e-cobrar-por-conexao':
    wppconnectCloud,
  'planilha-que-virou-sistema-quando-o-excel-da-empresa-passa-do-ponto-o-que-migrar-primeiro-e-como-nao-parar-a-operacao':
    planilhaVirouSistema,
  'replicacao-sincrona-que-trava-o-commit-synchronous-commit-replica-fora-do-ar-e-a-escrita-que-espera-para-sempre':
    replicacaoSincrona,
  'hot-update-que-para-de-acontecer-fillfactor-coluna-indexada-e-o-indice-que-incha-a-cada-update':
    hotUpdate,
  'jit-que-deixa-a-consulta-curta-lenta-custo-superestimado-compilacao-por-execucao-e-quando-desligar':
    jitConsultaCurta,
  'subtransacoes-que-travam-a-replica-savepoint-em-laco-cache-de-64-e-a-consulta-que-fica-lenta-sob-carga':
    subtransacoesReplica,
  'wraparound-de-transacao-que-para-a-escrita-age-do-datfrozenxid-autovacuum-de-emergencia-e-o-multixact-esquecido':
    wraparoundTransacao,
  'indice-criado-com-concurrently-que-fica-invalido-build-que-falha-no-meio-duplicata-escondida-e-a-constraint-que-nunca-valeu':
    indiceConcurrentlyInvalido,
  'checkpoint-que-derruba-a-latencia-pico-de-escrita-full-page-writes-e-o-max-wal-size-pequeno-demais':
    checkpointDerrubaLatencia,
  'upsert-com-on-conflict-que-desperdica-ids-e-trava-em-lote-sequence-consumida-indice-unico-parcial-e-a-ordem-das-linhas':
    upsertOnConflictLote,
  'statement-timeout-e-lock-timeout-que-nao-protegem-a-migracao-onde-cada-limite-vale-e-o-comando-que-espera-para-sempre':
    timeoutsNaoProtegemMigracao,
  'fila-no-postgres-com-skip-locked-que-fica-lenta-tuplas-mortas-indice-inchado-e-o-worker-que-varre-o-que-ja-foi-processado':
    filaSkipLockedLenta,
  'listen-notify-que-perde-evento-notificacao-dentro-da-transacao-conexao-do-pool-e-o-worker-que-nao-reconecta':
    listenNotifyPerdeEvento,
  'advisory-lock-que-fica-preso-no-pool-pg-advisory-lock-de-sessao-pgbouncer-e-o-job-que-nunca-mais-roda':
    advisoryLockPresoPool,
  'row-level-security-que-deixa-a-consulta-lenta-politicas-funcoes-nao-leakproof-e-o-indice-que-deixa-de-ser-usado':
    rlsConsultaLentaLeakproof,
  'sequence-que-pula-numeros-e-id-que-acaba-cache-de-sequence-rollback-integer-que-estoura-e-a-migracao-para-bigint':
    sequenceIdAcabaBigint,
  'collation-que-muda-depois-da-atualizacao-do-sistema-operacional-glibc-indice-com-ordem-errada-e-reindex':
    collationGlibcReindex,
  'indice-parcial-e-indice-de-expressao-que-o-banco-nao-usa-predicado-tipo-do-parametro-e-a-consulta-que-nao-casa':
    indiceParcialExpressao,
  'prepared-statement-que-fica-lento-na-sexta-execucao-plano-generico-plan-cache-mode-e-parametros-desiguais':
    preparedStatementSextaExecucao,
  'coluna-grande-que-deixa-o-select-lento-toast-jsonb-e-text-gigantes-lidos-sem-necessidade':
    colunaGrandeSelectLento,
  'estatisticas-desatualizadas-depois-da-carga-em-massa-analyze-default-statistics-target-e-a-estimativa-que-erra-por-mil-vezes':
    estatisticasDesatualizadasCarga,
  'dinheiro-em-float-que-nao-fecha-o-caixa-numeric-centavos-inteiros-e-arredondamento-no-lugar-certo':
    dinheiroEmFloat,
  'tabela-temporaria-e-consulta-pesada-que-estouram-o-disco-work-mem-spill-e-temp-file-limit':
    tabelaTemporariaDisco,
  'sequencia-que-da-saltos-e-colide-nextval-rollback-e-ids-que-nao-sao-continuos':
    sequenciaSaltosColide,
  'slot-de-replicacao-esquecido-que-enche-o-disco-wal-retido-por-um-consumidor-que-morreu':
    slotReplicacaoEsquecido,
  'consulta-de-relatorio-na-replica-que-cancela-sozinha-conflito-de-recuperacao-e-hot-standby-feedback':
    consultaReplicaQueCancela,
  'alter-table-que-para-a-producao-a-fila-de-locks-atras-de-uma-migracao-inocente':
    alterTableQueParaProducao,
  'transacao-longa-que-ninguem-fecha-idle-in-transaction-que-segura-vacuum-lock-e-conexao':
    transacaoLongaQueNinguemFecha,
  'indice-que-ninguem-usa-e-toda-escrita-paga-encontrar-e-remover-indices-sem-arriscar-a-consulta-rara':
    indiceQueNinguemUsa,
  'linha-quente-que-serializa-a-aplicacao-contador-e-saldo-disputados-por-todas-as-transacoes':
    linhaQuenteSerializa,
  'count-que-trava-a-listagem-mostrar-o-total-de-registros-sem-varrer-a-tabela-inteira':
    countTravaListagem,
  'webhook-recebido-fora-de-ordem-reconciliar-o-estado-quando-o-evento-de-cancelamento-chega-antes-do-de-criacao':
    webhookForaDeOrdem,
  'relatorio-pesado-que-derruba-a-api-mover-a-consulta-para-execucao-assincrona-com-resultado-em-cache':
    relatorioPesadoAssincrono,
  'migracao-de-monolito-em-partes-extrair-um-modulo-para-servico-com-strangler-fig-sem-reescrever-tudo':
    migracaoMonolitoStranglerFig,
  'tabela-de-auditoria-que-virou-a-maior-do-banco-guardar-historico-de-alteracoes-sem-pesar-na-escrita':
    tabelaAuditoria,
  'tabela-que-cresceu-demais-particionar-por-data-no-postgres-sem-reescrever-a-aplicacao':
    tabelaParticionar,
  'chave-primaria-int-que-vai-estourar-migrar-para-bigint-com-a-tabela-em-uso':
    chavePrimariaIntBigint,
  'upgrade-de-versao-major-do-postgres-sem-janela-replicacao-logica-para-trocar-de-versao-com-trafego-ligado':
    upgradePostgresSemJanela,
  'busca-com-like-que-parou-de-escalar-full-text-search-no-postgres-antes-de-adicionar-um-motor-de-busca':
    buscaComLikeFullText,
  'vizinho-barulhento-no-saas-multi-tenant-isolar-o-cliente-que-consome-o-banco-de-todos-sem-criar-um-banco-por-cliente':
    vizinhoBarulhento,
  'log-que-derruba-o-servico-quando-a-escrita-de-log-sincrona-vira-o-gargalo-sob-carga':
    logQueDerrubaOServico,
  'saga-sem-compensacao-desfazer-um-fluxo-distribuido-que-falhou-no-terceiro-de-cinco-passos':
    sagaSemCompensacao,
  'coluna-json-que-virou-esquema-escondido-quando-o-campo-flexivel-passa-a-precisar-de-indice-validacao-e-migracao':
    colunaJsonEsquemaEscondido,
  'limite-de-memoria-em-conteiner-o-processo-node-js-que-morre-por-oom-sem-nunca-ter-vazado-memoria':
    limiteDeMemoriaEmConteiner,
  'reprocessamento-de-eventos-em-massa-reexecutar-um-dia-inteiro-de-mensagens-sem-duplicar-efeito-colateral':
    reprocessamentoEventosEmMassa,
  'cache-stampede-quando-a-chave-mais-quente-expira-e-mil-requisicoes-vao-ao-banco-ao-mesmo-tempo':
    cacheStampedeChaveQuente,
  'configuracao-que-muda-em-producao-sem-deploy-recarregar-parametros-sem-reiniciar-e-sem-estado-inconsistente':
    configuracaoQueMudaSemDeploy,
  'circuit-breaker-que-nunca-abre-proteger-o-servico-de-uma-dependencia-lenta-nao-so-da-que-caiu':
    circuitBreakerQueNuncaAbre,
  'timeout-em-cascata-entre-servicos-quando-o-tempo-de-espera-de-um-vira-a-fila-do-outro':
    timeoutEmCascata,
  'health-check-que-mente-o-servico-responde-200-enquanto-nao-consegue-atender-ninguem':
    healthCheckQueMente,
  'graceful-shutdown-que-ninguem-testou-deploy-que-corta-requisicao-no-meio-e-derruba-job-em-andamento':
    gracefulShutdownNinguemTestou,
  'outbox-transacional-gravar-no-banco-e-publicar-o-evento-sem-perder-nenhum-dos-dois':
    outboxTransacional,
  'n-mais-1-que-so-aparece-em-producao-tela-rapida-em-teste-que-faz-mil-consultas-com-dados-reais':
    nMais1SoEmProducao,
  'processar-arquivo-enviado-pelo-usuario-sem-travar-a-api-fila-limite-de-recurso-e-arquivo-malicioso':
    processarArquivoEnviado,
  'soft-delete-que-vaza-registro-apagado-que-volta-a-aparecer-em-consulta-relatorio-e-indice-unico':
    softDeleteQueVaza,
  'deadlock-em-producao-quando-duas-transacoes-corretas-se-travam-uma-na-outra':
    deadlockProducao,
  'upload-grande-que-falha-nos-99-envio-retomavel-em-partes-com-url-pre-assinada':
    uploadGrandeRetomavel,
  'exportacao-relatorio-que-derruba-servidor-arquivo-grande-em-streaming-sem-estourar-memoria':
    exportacaoRelatorioStreaming,
  'estoque-negativo-condicao-de-corrida-entre-duas-compras-do-ultimo-item': estoqueNegativoCorrida,
  'webhook-de-saida-que-ninguem-confirma-cliente-lento-sem-fila-infinita':
    webhookDeSaidaClienteLento,
  'replica-leitura-atrasada-usuario-salva-e-nao-ve-o-que-salvou': replicaLeituraAtrasada,
  'autovacuum-que-nao-acompanha-tabela-incha-consulta-lenta-sem-mudar-nada':
    autovacuumQueNaoAcompanha,
  'job-agendado-que-roda-duas-vezes-exclusao-mutua-distribuida-sem-trava-eterna':
    jobAgendadoRodaDuasVezes,
  'paginacao-offset-tabela-grande-pagina-500-derruba-banco': paginacaoOffsetTabelaGrande,
  'migracao-autenticacao-sem-deslogar-todo-mundo-trocar-esquema-token-producao':
    migracaoAutenticacaoSemDeslogar,
  'retentativa-sem-teto-cliente-insistente-vira-proprio-ataque': retentativaSemTeto,
  'chave-estrangeira-sem-indice-exclusao-que-trava-tabela-inteira': chaveEstrangeiraSemIndice,
  'limite-tamanho-payload-quando-requisicao-legitima-passa-a-ser-recusada': limiteTamanhoPayload,
  'compactacao-log-eventos-reduzir-armazenamento-sem-perder-reprocessamento':
    compactacaoLogEventos,
  'esgotamento-porta-efemera-servidor-para-de-abrir-conexao-de-saida':
    esgotamentoPortaEfemera,
  'limite-taxa-por-cliente-na-borda-proteger-servico-sem-punir-parceiro':
    limiteTaxaPorClienteNaBorda,
  'backup-que-nunca-foi-restaurado-transformar-copia-em-garantia-de-recuperacao':
    backupQueNuncaFoiRestaurado,
  'rotacao-segredo-sem-indisponibilidade-trocar-chave-em-producao':
    rotacaoSegredoSemIndisponibilidade,
  'limite-conexoes-banco-esgotado-pool-vira-gargalo-do-servico': limiteConexoesBanco,
  'migracao-fila-sem-perder-mensagem-trocar-broker-com-trafego-ligado': migracaoFilaSemPerderMensagem,
  'sessao-pegajosa-balanceador-custo-de-amarrar-usuario-a-uma-instancia': sessaoPegajosaBalanceador,
  'indice-que-o-banco-decidiu-ignorar-plano-de-consulta-muda-sozinho': indiceQueOBancoIgnorou,
  'contrato-api-sem-versao-evoluir-payload-sem-quebrar-cliente-antigo': contratoApiSemVersao,
  'relogio-dessincronizado-entre-servicos-ordem-dos-eventos': relogioDessincronizado,
  'fila-morta-que-ninguem-le-mensagem-descartada-vira-correcao': filaMortaQueNinguemLe,
  'multi-regiao-escrita-unica-latencia-vira-decisao-de-produto': multiRegiaoEscritaUnica,
  'chave-idempotencia-checkout-cobrar-uma-vez-sem-travar-o-fluxo': chaveIdempotenciaCheckout,
  'timeout-mal-calibrado-quando-tentar-de-novo-piora-o-incidente': timeoutMalCalibrado,
  'feature-flag-que-virou-divida-remover-bandeira-sem-quebrar-producao':
    featureFlagQueVirouDivida,
  'migracao-banco-sem-janela-expandir-migrar-contrair': migracaoBancoSemJanela,
  'chave-particionamento-errada-fila-trava-cliente-sozinho-ocupa-tudo': chaveParticionamentoErrada,
  'orcamento-erro-atendimento-automatizado-quando-parar-de-lancar': orcamentoErroAtendimento,
  'timeout-cascata-retry-cliente-derruba-servico-que-ia-se-recuperar': timeoutCascataRetry,
  'contrato-saida-estruturada-quando-esquema-do-modelo-muda-sozinho': contratoSaidaEstruturada,
  'amostragem-trace-producao-guardar-o-que-explica-o-incidente': amostragemTraceProducao,
  'chave-idempotencia-webhook-pagamento-cobrar-uma-vez-so': chaveIdempotenciaWebhookPagamento,
  'sinal-abandono-chat-detectar-desistencia-antes-do-cliente-sumir': sinalAbandonoChat,
  'quota-contexto-por-cliente-conversa-longa-vira-prejuizo': quotaContextoPorCliente,
  'roteamento-conversa-entre-agentes-especializados-sem-perder-contexto': roteamentoEntreAgentes,
  'testes-regressao-ferramentas-agente-contrato-antes-do-prompt': testesRegressaoFerramentas,
  'rollback-base-conhecimento-voltar-indice-sem-derrubar-atendimento': rollbackBaseConhecimento,
  'orcamento-latencia-por-etapa-onde-cortar-quando-resposta-demora': orcamentoLatenciaPorEtapa,
  'fila-revisao-humana-quais-respostas-agente-merecem-auditoria': filaRevisaoHumana,
  'aquecimento-indice-vetorial-primeira-consulta-do-dia-lenta': aquecimentoIndiceVetorial,
  'retencao-dados-sistema-ia-o-que-guardar-quanto-tempo-como-apagar': retencaoDadosSistemaIa,
  'congelar-conjunto-avaliacao-eval-envelhece-como-renovar': congelarConjuntoAvaliacao,
  'aquecimento-cache-prompt-pagar-prefixo-uma-vez': aquecimentoCachePrompt,
  'multi-idioma-bot-atendimento-detectar-responder-escalar': multiIdiomaBotAtendimento,
  'sandbox-ferramentas-limitar-o-que-agente-pode-executar': sandboxFerramentasAgente,
  'feature-flag-fluxo-agente-ligar-comportamento-novo-para-poucos': featureFlagFluxoAgente,
  'testes-carga-sistema-llm-simular-provedor-sem-pagar': testesCargaSistemaLlm,
  'migrar-embeddings-sem-reindexar-tudo-de-uma-vez': migrarEmbeddings,
  'janela-contexto-compartilhada-entre-canais-whatsapp-web-telefone': janelaContextoCompartilhada,
  'limite-gasto-por-cliente-cortar-abuso-sem-punir-uso-legitimo': limiteGastoPorCliente,
  'trilha-auditoria-agente-ia-provar-o-que-foi-decidido': trilhaAuditoriaAgente,
  'modo-degradado-manter-atendimento-quando-ia-indisponivel': modoDegradado,
  'detectar-deriva-qualidade-bot-atendimento-antes-do-cliente-reclamar': derivaQualidadeBot,
  'custo-por-conversa-atribuir-fatura-ia-ao-valor': custoPorConversa,
  'anonimizacao-dados-antes-de-mandar-para-llm': anonimizacaoDadosLlm,
  'migracao-modelo-sem-quebrar-prompt-producao': migracaoModeloPrompt,
  'backpressure-pipeline-ia-consumidor-nao-acompanha': backpressurePipelineIa,
  'deduplicacao-contexto-rag-cortar-trecho-repetido': deduplicacaoContextoRag,
  'versionar-prompt-como-codigo-rollout-rollback-teste': versionarPromptComoCodigo,
  'timeout-cancelamento-cadeia-chamadas-llm': timeoutCancelamentoCadeia,
  'compressao-contexto-caber-mais-janela-sem-perder-sinal': compressaoContexto,
  'fallback-provedores-llm-sem-parar-atendimento': fallbackProvedoresLlm,
  'prompt-injection-rag-defender-contexto-recuperado': promptInjectionRag,
  'idempotencia-tool-use-evitar-acao-duplicada-agente': idempotenciaToolUse,
  'reranking-rag-melhorar-retrieval-sem-trocar-modelo': rerankingRag,
  'chunking-documento-rag-sem-perder-contexto': chunkingDocumentoRag,
  'rate-limit-fila-prioridade-apis-llm': rateLimitFilaPrioridade,
  'streaming-resposta-llm-sem-quebrar-ux': streamingRespostaLlm,
  'roteamento-modelos-modelo-certo-cada-tarefa': roteamentoModelos,
  'guia-whatsapp-cloud-api': guiaWhatsappCloudApi,
  'meta-pixel-vs-capi-arquitetura': metaPixelVsCapi,
  'webhook-whatsapp-idempotencia-filas': webhookIdempotencia,
  'handoff-humano-whatsapp-ia': handoffHumano,
  'rag-atendimento-whatsapp-producao': ragAtendimento,
  'monitoramento-alertas-integracoes': monitoramentoAlertas,
  'crm-whatsapp-playbook-vendas': crmPlaybook,
  'seguranca-integracoes-meta-whatsapp': segurancaIntegracoes,
  'custos-whatsapp-cloud-api-otimizacao': custosCloudApi,
  'testes-contrato-webhooks-apis': testesContrato,
  'arquitetura-multi-tenant-whatsapp-saas': multiTenant,
  'roadmap-automacao-suporte-ia-90-dias': roadmap90Dias,
  'fila-picos-campanha-whatsapp': filaPicos,
  'slas-atendimento-bot-humano': slasBotHumano,
  'governanca-templates-times-grandes': governancaTemplates,
  'integracao-erp-crm-sem-retrabalho': integracaoErpCrm,
  'roi-real-automacao-ia': roiAutomacao,
  'cag-vs-rag-cache-contexto': cagVsRag,
  'chamadas-voz-whatsapp-baileys-caller': baileysCaller,
  'camera-virtual-blur-auto-framing-mediapipe': cameraVirtualBlur,
  'avaliacao-continua-bots-eval-automatico': avaliacaoContinuaBots,
  'feature-store-personalizacao-atendimento': featureStorePersonalizacao,
  'orquestracao-agentes-ia-producao': orquestracaoAgentes,
  'function-calling-vs-rag-dados-tempo-real': functionCallingVsRag,
  'observabilidade-llm-tracing-custo-qualidade': observabilidadeLlm,
  'guardrails-saida-llm-validacao-recusa-segura': guardrailsSaidaLlm,
  'memoria-longo-prazo-agentes-atendimento': memoriaLongoPrazo,
  'cache-semantico-reduzir-custo-llm': cacheSemantico,
  'cache-invalidado-errado-dado-velho-custa-mais-caro-que-consulta': cacheInvalidadoErrado,
  'teste-de-carga-que-mente-ensaio-passa-e-producao-cai-no-mesmo-volume': testeDeCargaQueMente,
  'migracao-indice-busca-sem-janela-trocar-motor-com-consulta-ligada': migracaoIndiceBusca,
  'fuso-horario-que-corrompe-relatorio-fechamento-do-mes-nao-bate-entre-regioes':
    fusoHorarioRelatorio,
};

export const getPostContentBySlug = (slug, language = 'pt') => {
  const post = postContentBySlug[slug];
  if (!post) return null;
  return post[language] || post.pt || null;
};

export default postContentBySlug;
