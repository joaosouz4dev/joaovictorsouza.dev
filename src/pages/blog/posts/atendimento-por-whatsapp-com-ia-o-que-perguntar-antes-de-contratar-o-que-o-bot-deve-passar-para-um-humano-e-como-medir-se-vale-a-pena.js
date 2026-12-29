// Conteudo do artigo: atendimento por WhatsApp com IA do ponto de vista de quem
// contrata. Triagem das conversas, divisao entre bot e humano, perguntas ao
// fornecedor, custo mensal, medicao da resolucao real e piloto de 30 dias.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }], repo?: { name, description, url } }

// O script e o mesmo nos tres idiomas; mudam comentarios, colunas e mensagens.
const buildMeasureCode = (t) => `// ${t.file} (${t.requirement})
// ${t.usage}: node ${t.file} ${t.csv}
// ${t.columnsLabel}: ${t.id};${t.customer};${t.topic};${t.start};${t.end};${t.outcome}
// ${t.dates}: 2026-12-01T09:10:00-03:00
import { readFileSync } from 'node:fs';

const WINDOW_MS = 72 * 60 * 60 * 1000;
const OUTCOMES = ['${t.byBot}', '${t.handedOff}', '${t.silent}'];

const [header, ...lines] = readFileSync(process.argv[2], 'utf8')
  .replace(/^\\uFEFF/, '')
  .split(/\\r?\\n/)
  .filter(Boolean)
  .map((line) => line.split(';'));

const conversations = lines.map((values, i) => {
  const row = Object.fromEntries(header.map((name, j) => [name, values[j]]));
  const start = Date.parse(row.${t.start});
  const end = Date.parse(row.${t.end});
  if (Number.isNaN(start) || Number.isNaN(end) || !OUTCOMES.includes(row.${t.outcome})) {
    throw new Error(\`${t.invalid} \${i + 2}\`);
  }
  return { customer: row.${t.customer}, topic: row.${t.topic}, outcome: row.${t.outcome}, start, end };
});

const byCustomer = Map.groupBy(conversations, (c) => c.customer);
const lastStart = conversations.reduce((max, c) => Math.max(max, c.start), 0);

// ${t.returnComment}
const cameBack = (c) =>
  byCustomer.get(c.customer).some((o) => o.start > c.start && o.start <= c.end + WINDOW_MS);

// ${t.matureComment}
const mature = conversations.filter((c) => c.end + WINDOW_MS <= lastStart);
const percent = (part, total) => \`\${Math.round((100 * part) / total)}%\`.padStart(12);

function print(name, group) {
  const noHuman = group.filter((c) => c.outcome !== '${t.handedOff}').length;
  const resolved = group.filter((c) => c.outcome === '${t.byBot}' && !cameBack(c)).length;
  console.log(
    name.padEnd(18) + String(group.length).padStart(10) +
      percent(noHuman, group.length) + percent(resolved, group.length),
  );
}

console.log('${t.topic}'.padEnd(18) + '${t.total}'.padStart(10) + '${t.noHuman}'.padStart(12) + '${t.resolved}'.padStart(12));
for (const [topic, group] of Map.groupBy(mature, (c) => c.topic)) print(topic, group);
if (mature.length) print('TOTAL', mature);
console.log(\`${t.ignored}: \${conversations.length - mature.length}\`);`;

const measureCodePt = buildMeasureCode({
  file: 'medir-bot.mjs',
  requirement: 'Node 21 ou superior, sem dependências',
  usage: 'Uso',
  csv: 'conversas.csv',
  columnsLabel: 'Colunas',
  id: 'conversa',
  customer: 'cliente',
  topic: 'assunto',
  start: 'inicio',
  end: 'fim',
  outcome: 'desfecho',
  dates: 'Datas em ISO com fuso',
  byBot: 'resolvido_bot',
  handedOff: 'transferido',
  silent: 'sem_resposta',
  invalid: 'data ou desfecho inválido na linha',
  returnComment: 'O cliente voltou em até 72 h, por qualquer assunto: não conta como resolvido.',
  matureComment: 'Conversa recente demais ainda pode ter retorno, então fica fora da conta.',
  total: 'conversas',
  noHuman: 'sem humano',
  resolved: 'resolvido',
  ignored: 'Ignoradas por serem recentes',
});

const measureCodeEn = buildMeasureCode({
  file: 'measure-bot.mjs',
  requirement: 'Node 21 or later, no dependencies',
  usage: 'Usage',
  csv: 'conversations.csv',
  columnsLabel: 'Columns',
  id: 'conversation',
  customer: 'customer',
  topic: 'topic',
  start: 'start',
  end: 'end',
  outcome: 'outcome',
  dates: 'ISO dates with offset',
  byBot: 'resolved_by_bot',
  handedOff: 'handed_off',
  silent: 'no_reply',
  invalid: 'invalid date or outcome on line',
  returnComment: 'The customer came back within 72 h, on any topic: not counted as resolved.',
  matureComment: 'A very recent conversation can still come back, so it is left out.',
  total: 'total',
  noHuman: 'no human',
  resolved: 'resolved',
  ignored: 'Skipped as too recent',
});

const measureCodeEs = buildMeasureCode({
  file: 'medir-bot.mjs',
  requirement: 'Node 21 o superior, sin dependencias',
  usage: 'Uso',
  csv: 'conversaciones.csv',
  columnsLabel: 'Columnas',
  id: 'conversacion',
  customer: 'cliente',
  topic: 'tema',
  start: 'inicio',
  end: 'fin',
  outcome: 'resultado',
  dates: 'Fechas ISO con zona horaria',
  byBot: 'resuelto_bot',
  handedOff: 'transferido',
  silent: 'sin_respuesta',
  invalid: 'fecha o resultado inválido en la línea',
  returnComment: 'El cliente volvió en hasta 72 h, por cualquier tema: no cuenta como resuelto.',
  matureComment: 'Una conversación muy reciente aún puede tener retorno, así que queda fuera.',
  total: 'total',
  noHuman: 'sin humano',
  resolved: 'resuelto',
  ignored: 'Ignoradas por ser recientes',
});

const pt = {
  intro:
    'A demonstração de um bot de atendimento quase sempre impressiona: a pergunta foi escolhida, a resposta sai na hora e ninguém está bravo do outro lado. O que decide se a contratação valeu a pena acontece depois, quando um cliente manda áudio, reclama de cobrança e pede para falar com uma pessoa. Este artigo é para quem vai assinar o contrato: como olhar as próprias conversas antes de falar com fornecedor, o que o bot deve resolver e o que deve passar adiante, quais perguntas separam proposta séria de promessa, quanto isso custa por mês e como medir o resultado sem depender do painel de quem vendeu. Os números usados ao longo do texto, de uma loja de autopeças com 2.400 conversas por mês, são um exemplo ilustrativo, não o caso de um cliente.',
  sections: [
    {
      title: 'Antes do fornecedor, leia 200 conversas suas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A primeira pergunta não é qual IA usar, é o que os seus clientes pedem. Separe 200 conversas de um mês comum, sorteadas em dias e horários diferentes, e classifique cada uma por assunto. Dá cerca de um dia de trabalho de quem já atende, e esse dia vale mais do que três reuniões comerciais. Para cada assunto, anote de onde vem a resposta: de um texto fixo, de um sistema ou do julgamento de alguém.',
        },
        {
          type: 'table',
          columns: ['Assunto no exemplo', 'Parte das conversas', 'De onde vem a resposta', 'O que isso exige do projeto'],
          rows: [
            ['Onde está meu pedido', '30%', 'Sistema de pedidos', 'Integração de consulta e confirmação de quem está perguntando'],
            ['Preço e disponibilidade de peça', '28%', 'ERP e tabela de preço', 'Integração e regra para peça parecida, que é onde se erra'],
            ['Horário, endereço e entrega', '14%', 'Texto fixo', 'Quase nada: uma resposta automática simples já resolve'],
            ['Troca e devolução', '16%', 'Política da loja e bom senso', 'Bot coleta os dados, pessoa decide'],
            ['Reclamação e negociação', '12%', 'Julgamento', 'Pessoa, desde a primeira mensagem'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A tabela muda a conversa com o fornecedor. Nesse exemplo, 58% do volume depende de consultar um sistema, então um bot sem integração só responderia bem a 14%, e com texto que nem precisa de IA. Se a maior parte das suas conversas cai na última linha, o melhor investimento provavelmente é organizar a fila e o histórico da equipe, e não automatizar a resposta.',
        },
      ],
    },
    {
      title: 'O que o bot resolve e o que ele deve passar para uma pessoa',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Uma boa regra de divisão usa duas perguntas: a resposta pode ser conferida em um sistema? Se o bot errar, dá para corrigir sem prejuízo? Dois "sim" liberam a automação. Um "não" pede uma pessoa, ainda que o bot prepare o terreno.',
        },
        {
          type: 'table',
          columns: ['Situação', 'Quem conduz', 'Papel do bot'],
          rows: [
            ['Consulta de pedido, prazo, segunda via', 'Bot', 'Confirma a identidade, consulta o sistema e responde'],
            ['Orçamento com regra clara', 'Bot, com limite', 'Monta com preço vindo do sistema, nunca calculado pelo modelo'],
            ['Desconto, exceção, estorno', 'Pessoa', 'Junta os dados e entrega o caso resumido'],
            ['Cancelamento, reclamação, ameaça de processo', 'Pessoa', 'Transfere sem tentar reter'],
            ['Risco à saúde, à segurança ou suspeita de fraude', 'Pessoa, com prioridade', 'Avisa a equipe e não dá orientação'],
            ['Cliente pediu um atendente', 'Pessoa', 'Transfere na hora, sem pergunta extra'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'As linhas com pessoa não podem depender da boa vontade do modelo. Estorno, por exemplo, não deve existir como ação disponível para o bot: se ele não tem a ferramenta, nenhum texto criativo do cliente o convence a usá-la. O mesmo vale para o pedido de atendente, que precisa ser reconhecido por uma regra fora da IA e funcionar mesmo quando ela estiver fora do ar.',
        },
        {
          type: 'paragraph',
          value:
            'Isso também é exigência da plataforma. A política de mensagens do WhatsApp Business permite automação dentro da janela de 24 horas, desde que haja um caminho rápido, claro e direto para outro atendimento, como transferência para uma pessoa na própria conversa, telefone, e-mail ou formulário de suporte. Em setores regulados, confirme com o jurídico as regras próprias de atendimento ao consumidor.',
        },
        {
          type: 'list',
          items: [
            'Fora do horário comercial, o bot deve dizer quando alguém vai responder, e não fingir que está procurando um atendente.',
            'A pessoa que assume precisa receber o resumo e os dados já coletados. Pedir o número do pedido de novo desfaz a boa impressão.',
            'Depois que uma pessoa assume, o bot fica calado até ela encerrar.',
          ],
        },
      ],
    },
    {
      title: 'Oito perguntas para fazer antes de contratar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Mande as perguntas por escrito e peça resposta por escrito. A qualidade das respostas diz mais do que a demonstração, e o que ficar vago hoje vira discussão depois.',
        },
        {
          type: 'table',
          columns: ['Pergunta', 'Resposta que tranquiliza', 'Sinal de alerta'],
          rows: [
            ['A conexão usa a API oficial da Meta ou uma sessão por QR Code?', 'Diz qual é e explica os riscos', 'Usa sessão não oficial e não menciona o risco de bloqueio do número'],
            ['A conta e o número ficam no nome de quem?', 'Na sua conta empresarial da Meta, com acesso dado ao fornecedor', 'Ficam no nome do fornecedor'],
            ['De onde o bot tira preço, prazo e estoque?', 'Consulta o seu sistema a cada resposta', 'De um PDF enviado uma vez'],
            ['O que ele faz quando não sabe?', 'Diz que não sabe e transfere, e mostra isso ao vivo', '"Ele sempre responde"'],
            ['Como vocês testam antes de mudar o bot?', 'Têm um conjunto de conversas reais repetido a cada mudança', 'Alguém manda umas mensagens e vê se ficou bom'],
            ['Para onde vão as conversas e por quanto tempo ficam?', 'Lista de empresas envolvidas, prazo de guarda e não uso em treino, em contrato', '"É tudo criptografado"'],
            ['Como vocês calculam a taxa de resolução?', 'Descontam abandono e cliente que volta', 'Contam toda conversa que não chegou a uma pessoa'],
            ['O que levo comigo se eu sair?', 'Número, histórico, base de respostas e regras, em formato aberto', 'Só o número, ou nem isso'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Na demonstração, leve cinco conversas difíceis da sua amostra, com os dados pessoais trocados. Inclua um áudio, uma pergunta com duas dúvidas juntas, um cliente irritado, uma pergunta sobre algo que você não vende e um pedido de desconto insistente. O objetivo não é ver o bot acertar tudo, e sim ver como ele se comporta quando não deveria responder.',
        },
        {
          type: 'paragraph',
          value:
            'Sobre dados pessoais: perante o cliente, a responsabilidade principal continua sendo da sua empresa, que decide por que e como os dados são tratados. E, se o bot decidir sozinho algo que afete o interesse da pessoa, como negar crédito, o artigo 20 da LGPD dá a ela o direito de pedir revisão. É mais um motivo para deixar esse tipo de decisão fora da automação.',
        },
      ],
    },
    {
      title: 'Quanto custa por mês, com a cobrança por mensagem na conta',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Uma mudança recente derruba muita planilha antiga. Desde 1º de outubro de 2026, a Meta voltou a cobrar pelas mensagens de atendimento enviadas na plataforma oficial, aquelas respostas livres dentro da janela de 24 horas. Cada número tem 1.000 mensagens dessas por mês sem custo, e a cobrança por mensagem entregue começa na de número 1.001. Vale para resposta escrita por pessoa e por IA de terceiros; o agente de IA da própria Meta tem tarifa separada. Mensagem recebida do cliente não entra nessa conta.',
        },
        {
          type: 'paragraph',
          value:
            'O efeito prático é que bot prolixo custa mais. Uma resposta quebrada em quatro balões são quatro mensagens. Pergunte quantas mensagens o bot envia, em média, por conversa, e peça para ver isso no relatório.',
        },
        {
          type: 'table',
          columns: ['Item (exemplo ilustrativo)', 'Conta', 'Valor por mês'],
          rows: [
            ['Plataforma e suporte', 'Mensalidade', 'R$ 1.200'],
            ['Modelo de IA', '2.400 conversas x R$ 0,15', 'R$ 360'],
            ['Mensagens do WhatsApp', '2.400 x 6 mensagens = 14.400, menos 1.000 grátis, x R$ 0,04', 'R$ 536'],
            ['Revisão das conversas e da base de respostas', '8 h x R$ 35', 'R$ 280'],
            ['Custo total', 'Soma das quatro linhas', 'R$ 2.376'],
            ['Tempo de equipe liberado', '35% de 2.400 = 840 conversas x 7 min = 98 h x R$ 35', 'R$ 3.430'],
            ['Diferença', 'R$ 3.430 menos R$ 2.376', 'R$ 1.054'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Com uma implantação de R$ 12.000, essa diferença se paga em pouco mais de 11 meses. Todos os valores são hipóteses: troque pelos seus, e consulte a tarifa por mensagem na tabela vigente da Meta, que pode mudar a cada trimestre. A conta é conservadora em um ponto, porque a sua equipe também enviaria mensagens pagas se respondesse pela mesma plataforma.',
        },
        {
          type: 'paragraph',
          value:
            'O número mais útil para levar à negociação é o ponto de equilíbrio. Cada conversa resolvida libera 7 minutos, ou R$ 4,08. Para cobrir R$ 2.376, o bot precisa resolver de verdade cerca de 582 conversas, 24% do total. Se resolver 20%, a operação perde R$ 416 por mês. E tempo liberado só vira dinheiro se tiver destino: uma contratação que deixa de ser necessária, hora extra que some ou vendedor que volta a vender.',
        },
      ],
    },
    {
      title: 'Como medir sem depender do painel do fornecedor',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O indicador mais mostrado é a contenção: conversas que não chegaram a uma pessoa. Ele soma no mesmo número quem foi atendido, quem desistiu e quem voltou no dia seguinte com o mesmo problema. O que interessa é a resolução real: o bot encerrou, e o cliente não precisou voltar em 72 horas.',
        },
        {
          type: 'paragraph',
          value:
            'Peça no contrato a exportação das conversas com seis colunas: conversa, cliente, assunto, início, fim e desfecho. O cliente pode ser um código, sem telefone. Com esse arquivo, o script abaixo calcula os dois números lado a lado, por assunto. Se você não programa, entregue a quem cuida da sua TI.',
        },
        { type: 'code', value: measureCodePt },
        {
          type: 'paragraph',
          value: 'Em um arquivo de teste com 13 conversas inventadas, a saída é esta:',
        },
        {
          type: 'code',
          value: `$ node medir-bot.mjs conversas.csv
assunto            conversas  sem humano   resolvido
status do pedido           5         80%         60%
preço de peça              4        100%         50%
troca                      3         33%          0%
TOTAL                     12         75%         42%
Ignoradas por serem recentes: 1`,
        },
        {
          type: 'paragraph',
          value:
            'O mesmo bot teria 75% no painel e 42% na vida real. Preço mostra 100% sem pessoa porque metade dos clientes simplesmente parou de responder. Troca aparece com 33%, mas o único caso encerrado pelo bot voltou depois. O critério é rígido de propósito: algum retorno será por outro motivo, e quem ficou em silêncio pode ter ficado satisfeito. Por isso, leia também 30 conversas sorteadas por semana, que é onde se descobre o porquê.',
        },
        {
          type: 'list',
          items: [
            'Tempo até uma pessoa assumir, contado do pedido do cliente. Se piorou, o bot virou barreira.',
            'Resposta errada com consequência: preço, prazo ou promessa que a empresa precisou honrar. Conte caso a caso.',
            'Vendas ou agendamentos nas conversas com bot, comparados ao período anterior. Economia com venda menor é prejuízo.',
          ],
        },
      ],
    },
    {
      title: 'Um piloto de 30 dias com regra para parar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Comece por um assunto, não por todos. No exemplo, seria "onde está meu pedido": tem volume, a resposta está em um sistema e um erro é fácil de corrigir. Combine por escrito, antes de ligar, o que faz avançar e o que faz parar.',
        },
        {
          type: 'diagram',
          value: `Período      O que acontece                       Avança quando
-----------  -----------------------------------  ------------------------------
Antes        mede 2 semanas sem bot: volume,      a linha de base está escrita
             tempo de resposta, vendas
Dias 1-7     bot sugere, a pessoa envia           9 em cada 10 sugestões saem
                                                  sem correção de conteúdo
Dias 8-14    bot responde 1 assunto,              nenhum erro grave e o pedido
             só no horário comercial              de atendente sempre funciona
Dias 15-30   mesmo assunto, dia inteiro           resolução real acima do
                                                  ponto de equilíbrio
Dia 30       decide: ampliar, ajustar ou parar

Para na hora: preço ou prazo inventado, dado de outro cliente
exposto ou cliente sem conseguir falar com uma pessoa.`,
        },
        {
          type: 'paragraph',
          value:
            'O ponto de equilíbrio do piloto precisa ser calculado sobre o assunto escolhido, e o custo fixo pesa mais com volume pequeno. Trinta dias servem para decidir se vale ampliar, não para provar o retorno do ano inteiro.',
        },
        {
          type: 'paragraph',
          value:
            'Defina também o dono interno. Alguém da sua equipe precisa ler conversas toda semana e atualizar as respostas quando a política de troca ou a tabela de frete mudar. Bot sem dono começa bem e piora em silêncio, porque a empresa muda e ele não.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'O bot precisa avisar que é um robô?',
      answer:
        'Recomendo que sim, logo na primeira mensagem e em uma frase. O cliente ajusta a forma de perguntar, entende por que a resposta é imediata e não se sente enganado quando descobre. Junto do aviso, diga como falar com uma pessoa.',
    },
    {
      question: 'Preciso de IA ou um menu com opções resolve?',
      answer:
        'Se a maior parte das conversas cabe em cinco ou seis opções com resposta fixa, o menu é mais barato, previsível e fácil de manter. A IA compensa quando as pessoas perguntam a mesma coisa de muitas formas, mandam áudio ou misturam assuntos. Os dois convivem bem: menu para o que é fixo, IA para entender texto livre.',
    },
    {
      question: 'Posso manter o número de WhatsApp que a empresa já usa?',
      answer:
        'Em geral, sim, mas o caminho depende de como o número é usado hoje. Antes de migrar, confirme com o fornecedor o que acontece com o histórico, se a equipe continuará usando o aplicativo no celular e quanto tempo o número pode ficar fora do ar. Se houver dúvida, faça o piloto com um número separado.',
    },
  ],
  conclusion: {
    title: 'Compre resolução, não conversa automatizada',
    description:
      'Um bom projeto de atendimento com IA começa pelas suas conversas, tem limites claros, transfere sem atrito e é medido por um número que você mesmo consegue recalcular. Com a amostra classificada, as oito perguntas respondidas e o ponto de equilíbrio na mão, a decisão deixa de depender da demonstração. A JVS Software desenha, integra e acompanha esse tipo de atendimento no WhatsApp, incluindo a conexão com o seu ERP e CRM. Se quiser uma leitura honesta das suas conversas, inclusive quando a resposta for que um menu simples basta, vamos conversar.',
    cta: 'Avaliar meu atendimento no WhatsApp',
  },
  related: [
    { label: 'Chatbots e IA', to: '/servicos/chatbots-e-ia' },
    { label: 'Case: WhatsApp + IA para atendimento com handoff inteligente', to: '/cases/whatsapp-ia-atendimento' },
    { label: 'Handoff humano no WhatsApp: quando e como transferir sem perder contexto', to: '/blog/handoff-humano-whatsapp-ia' },
  ],
};

const en = {
  intro:
    'A support bot demo almost always impresses: the question was handpicked, the answer is instant and nobody is angry on the other side. What decides whether the purchase was worth it happens later, when a customer sends a voice note, disputes a charge and asks to talk to a person. This article is for whoever signs the contract: how to look at your own conversations before talking to a vendor, what the bot should solve and what it should pass on, which questions separate a serious proposal from a promise, what it costs per month and how to measure the result without relying on the dashboard of whoever sold it. The numbers used throughout, from a Brazilian auto parts store with 2,400 conversations per month, are an illustrative example, not a client case.',
  sections: [
    {
      title: 'Before the vendor, read 200 of your own conversations',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The first question is not which AI to use, it is what your customers ask for. Take 200 conversations from a normal month, sampled across different days and times, and sort each one by topic. It takes about a day of work from someone who already handles support, and that day is worth more than three sales meetings. For each topic, write down where the answer comes from: a fixed text, a system or somebody\'s judgment.',
        },
        {
          type: 'table',
          columns: ['Topic in the example', 'Share of conversations', 'Where the answer comes from', 'What it demands from the project'],
          rows: [
            ['Where is my order', '30%', 'Order system', 'Lookup integration and a check on who is asking'],
            ['Part price and availability', '28%', 'ERP and price list', 'Integration and a rule for similar parts, which is where mistakes happen'],
            ['Opening hours, address and delivery', '14%', 'Fixed text', 'Almost nothing: a simple automatic reply already solves it'],
            ['Exchanges and returns', '16%', 'Store policy and common sense', 'Bot collects the data, a person decides'],
            ['Complaints and negotiation', '12%', 'Judgment', 'A person, from the first message'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The table changes the conversation with the vendor. In this example, 58% of the volume depends on querying a system, so a bot without integration would only answer 14% well, and with text that does not even need AI. If most of your conversations fall in the last row, the best investment is probably to organize the queue and the team\'s conversation history, not to automate the reply.',
        },
      ],
    },
    {
      title: 'What the bot solves and what it should hand to a person',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A good dividing rule uses two questions: can the answer be checked in a system? If the bot gets it wrong, can it be fixed without damage? Two "yes" answers clear it for automation. One "no" calls for a person, even if the bot prepares the ground.',
        },
        {
          type: 'table',
          columns: ['Situation', 'Who leads', 'Role of the bot'],
          rows: [
            ['Order status, delivery date, invoice copy', 'Bot', 'Confirms identity, queries the system and answers'],
            ['Quote with a clear rule', 'Bot, within limits', 'Builds it with prices from the system, never calculated by the model'],
            ['Discount, exception, refund', 'Person', 'Gathers the data and delivers a summarized case'],
            ['Cancellation, complaint, legal threat', 'Person', 'Hands off without trying to retain'],
            ['Health or safety risk, suspected fraud', 'Person, with priority', 'Alerts the team and gives no guidance'],
            ['Customer asked for an agent', 'Person', 'Hands off right away, with no extra question'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The rows led by a person cannot depend on the goodwill of the model. A refund, for instance, should not exist as an action available to the bot: if it does not have the tool, no creative message from a customer will talk it into using it. The same goes for the request for an agent, which must be recognized by a rule outside the AI and work even when the AI is down.',
        },
        {
          type: 'paragraph',
          value:
            'This is also a platform requirement. The WhatsApp Business messaging policy allows automation within the 24-hour window, as long as there is a prompt, clear and direct path to other support, such as transfer to a person in the same chat, phone, email or a support form. In regulated industries, confirm the specific customer service rules with your legal team.',
        },
        {
          type: 'list',
          items: [
            'Outside business hours, the bot should say when someone will reply, not pretend it is looking for an agent.',
            'Whoever takes over needs the summary and the data already collected. Asking for the order number again undoes the good impression.',
            'Once a person takes over, the bot stays quiet until they close the conversation.',
          ],
        },
      ],
    },
    {
      title: 'Eight questions to ask before hiring',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Send the questions in writing and ask for written answers. The quality of the answers says more than the demo, and whatever stays vague today becomes an argument later.',
        },
        {
          type: 'table',
          columns: ['Question', 'Reassuring answer', 'Warning sign'],
          rows: [
            ['Does the connection use the official Meta API or a QR code session?', 'States which one and explains the risks', 'Uses an unofficial session and never mentions that the number can be banned'],
            ['Who owns the account and the number?', 'Your own Meta business account, with access granted to the vendor', 'The vendor does'],
            ['Where does the bot get prices, dates and stock?', 'Queries your system for every answer', 'From a PDF uploaded once'],
            ['What does it do when it does not know?', 'Says so and hands off, and shows it live', '"It always answers"'],
            ['How do you test before changing the bot?', 'A set of real conversations is replayed on every change', 'Someone sends a few messages and sees if it looks fine'],
            ['Where do conversations go and how long are they kept?', 'List of companies involved, retention period and no use for training, in the contract', '"Everything is encrypted"'],
            ['How do you calculate the resolution rate?', 'Abandoned chats and returning customers are deducted', 'Every conversation that did not reach a person counts'],
            ['What do I take with me if I leave?', 'Number, history, answer base and rules, in an open format', 'Just the number, or not even that'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Bring five difficult conversations from your sample to the demo, with personal data replaced. Include a voice note, a message with two questions at once, an angry customer, a question about something you do not sell and an insistent request for a discount. The goal is not to see the bot get everything right, but to see how it behaves when it should not answer.',
        },
        {
          type: 'paragraph',
          value:
            'On personal data: towards the customer, the main responsibility still belongs to your company, which decides why and how the data is processed. In Brazil, if the bot makes a decision on its own that affects someone\'s interests, such as denying credit, article 20 of the LGPD, the national data protection law, gives that person the right to request a review. Other countries have similar rules. It is one more reason to keep this kind of decision out of the automation.',
        },
      ],
    },
    {
      title: 'What it costs per month, with per-message billing included',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A recent change breaks many old spreadsheets. Since October 1, 2026, Meta has gone back to charging for service messages sent on the official platform, the free-form replies inside the 24-hour window. Each number gets 1,000 of these messages per month at no cost, and billing per delivered message starts at number 1,001. It applies to replies written by a person and by third-party AI; the AI agent from Meta itself has a separate rate. Messages received from the customer are not part of this bill.',
        },
        {
          type: 'paragraph',
          value:
            'The practical effect is that a wordy bot costs more. One answer split into four bubbles is four messages. Ask how many messages the bot sends per conversation on average, and ask to see it in the report.',
        },
        {
          type: 'table',
          columns: ['Item (illustrative example)', 'Calculation', 'Amount per month'],
          rows: [
            ['Platform and support', 'Monthly fee', 'R$ 1,200'],
            ['AI model', '2,400 conversations x R$ 0.15', 'R$ 360'],
            ['WhatsApp messages', '2,400 x 6 messages = 14,400, minus 1,000 free, x R$ 0.04', 'R$ 536'],
            ['Reviewing conversations and the answer base', '8 h x R$ 35', 'R$ 280'],
            ['Total cost', 'Sum of the four rows', 'R$ 2,376'],
            ['Team time freed up', '35% of 2,400 = 840 conversations x 7 min = 98 h x R$ 35', 'R$ 3,430'],
            ['Difference', 'R$ 3,430 minus R$ 2,376', 'R$ 1,054'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'With a R$ 12,000 implementation, in Brazilian reais, that difference pays for itself in a little over 11 months. Every figure is an assumption: replace them with yours, and check the per-message rate in the current Meta rate card, which can change every quarter. The math is conservative on one point, because your team would also send paid messages if it replied through the same platform.',
        },
        {
          type: 'paragraph',
          value:
            'The most useful number to bring to the negotiation is the break-even point. Each resolved conversation frees up 7 minutes, or R$ 4.08. To cover R$ 2,376, the bot has to truly resolve about 582 conversations, 24% of the total. If it resolves 20%, the operation loses R$ 416 per month. And freed time only becomes money if it has a destination: a hire that is no longer needed, overtime that disappears or a sales rep who goes back to selling.',
        },
      ],
    },
    {
      title: 'How to measure without relying on the vendor dashboard',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The most displayed metric is containment: conversations that never reached a person. It adds up in the same number those who were helped, those who gave up and those who came back the next day with the same problem. What matters is true resolution: the bot closed the conversation, and the customer did not have to come back within 72 hours.',
        },
        {
          type: 'paragraph',
          value:
            'Require in the contract an export of the conversations with six columns: conversation, customer, topic, start, end and outcome. The customer can be a code, with no phone number. With that file, the script below calculates both numbers side by side, per topic. If you do not code, hand it to whoever takes care of your IT.',
        },
        { type: 'code', value: measureCodeEn },
        {
          type: 'paragraph',
          value: 'On a test file with 13 made-up conversations, this is the output:',
        },
        {
          type: 'code',
          value: `$ node measure-bot.mjs conversations.csv
topic                  total    no human    resolved
order status               5         80%         60%
part price                 4        100%         50%
exchange                   3         33%          0%
TOTAL                     12         75%         42%
Skipped as too recent: 1`,
        },
        {
          type: 'paragraph',
          value:
            'The same bot would show 75% on the dashboard and 42% in real life. Price shows 100% without a person because half of the customers simply stopped replying. Exchange shows 33%, but the only case closed by the bot came back later. The criterion is strict on purpose: some returns will be for another reason, and someone who went silent may have been satisfied. That is why you should also read 30 randomly picked conversations per week, which is where you find out why.',
        },
        {
          type: 'list',
          items: [
            'Time until a person takes over, counted from the customer\'s request. If it got worse, the bot became a barrier.',
            'Wrong answers with consequences: a price, date or promise the company had to honor. Count them case by case.',
            'Sales or bookings in conversations with the bot, compared with the previous period. Savings with lower sales are a loss.',
          ],
        },
      ],
    },
    {
      title: 'A 30-day pilot with a rule for stopping',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Start with one topic, not all of them. In the example, it would be "where is my order": it has volume, the answer lives in a system and a mistake is easy to fix. Agree in writing, before switching it on, on what makes you move forward and what makes you stop.',
        },
        {
          type: 'diagram',
          value: `Period       What happens                         Move on when
-----------  -----------------------------------  ------------------------------
Before       measure 2 weeks without the bot:     the baseline is written down
             volume, response time, sales
Days 1-7     bot suggests, a person sends         9 out of 10 suggestions go out
                                                  with no content correction
Days 8-14    bot answers 1 topic,                 no serious error and asking
             business hours only                  for an agent always works
Days 15-30   same topic, all day                  true resolution is above
                                                  the break-even point
Day 30       decide: expand, adjust or stop

Stop at once: a made-up price or date, data from another customer
exposed or a customer unable to reach a person.`,
        },
        {
          type: 'paragraph',
          value:
            'The break-even point of the pilot must be calculated on the chosen topic, and fixed costs weigh more on a small volume. Thirty days are enough to decide whether to expand, not to prove the return for the whole year.',
        },
        {
          type: 'paragraph',
          value:
            'Name an internal owner too. Someone on your team has to read conversations every week and update the answers when the exchange policy or the shipping table changes. A bot without an owner starts well and gets worse in silence, because the company changes and the bot does not.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does the bot have to say it is a bot?',
      answer:
        'I recommend it, in the very first message and in one sentence. Customers adjust how they ask, understand why the reply is instant and do not feel deceived when they find out. Along with the notice, say how to reach a person.',
    },
    {
      question: 'Do I need AI, or is a menu with options enough?',
      answer:
        'If most conversations fit into five or six options with a fixed answer, a menu is cheaper, predictable and easy to maintain. AI pays off when people ask the same thing in many ways, send voice notes or mix topics. The two work well together: a menu for what is fixed, AI to understand free text.',
    },
    {
      question: 'Can I keep the WhatsApp number the company already uses?',
      answer:
        'Usually yes, but the path depends on how the number is used today. Before migrating, confirm with the vendor what happens to the history, whether the team will keep using the mobile app and how long the number may be offline. If in doubt, run the pilot on a separate number.',
    },
  ],
  conclusion: {
    title: 'Buy resolution, not automated conversation',
    description:
      'A good AI support project starts from your conversations, has clear limits, hands off without friction and is measured by a number you can recalculate yourself. With the sample sorted, the eight questions answered and the break-even point in hand, the decision no longer depends on the demo. JVS Software designs, integrates and follows up this kind of WhatsApp support, including the connection to your ERP and CRM. If you want an honest reading of your conversations, even when the answer is that a simple menu is enough, let\'s talk.',
    cta: 'Assess my WhatsApp support',
  },
  related: [
    { label: 'Chatbots and AI', to: '/servicos/chatbots-e-ia' },
    { label: 'Case: WhatsApp + AI for support with smart handoff', to: '/cases/whatsapp-ia-atendimento' },
    { label: 'Human handoff on WhatsApp: when and how to transfer without losing context', to: '/blog/handoff-humano-whatsapp-ia' },
  ],
};

const es = {
  intro:
    'La demostración de un bot de atención casi siempre impresiona: la pregunta fue elegida, la respuesta sale al instante y nadie está enojado del otro lado. Lo que decide si la contratación valió la pena ocurre después, cuando un cliente manda un audio, reclama por un cobro y pide hablar con una persona. Este artículo es para quien va a firmar el contrato: cómo mirar las propias conversaciones antes de hablar con un proveedor, qué debe resolver el bot y qué debe pasar a otra persona, qué preguntas separan una propuesta seria de una promesa, cuánto cuesta por mes y cómo medir el resultado sin depender del panel de quien lo vendió. Los números usados a lo largo del texto, de una tienda brasileña de autopartes con 2.400 conversaciones por mes, son un ejemplo ilustrativo, no el caso de un cliente.',
  sections: [
    {
      title: 'Antes del proveedor, lea 200 conversaciones suyas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La primera pregunta no es qué IA usar, sino qué piden sus clientes. Separe 200 conversaciones de un mes normal, sorteadas en días y horarios distintos, y clasifique cada una por tema. Lleva cerca de un día de trabajo de alguien que ya atiende, y ese día vale más que tres reuniones comerciales. Para cada tema, anote de dónde sale la respuesta: de un texto fijo, de un sistema o del criterio de alguien.',
        },
        {
          type: 'table',
          columns: ['Tema en el ejemplo', 'Parte de las conversaciones', 'De dónde sale la respuesta', 'Qué le exige al proyecto'],
          rows: [
            ['Dónde está mi pedido', '30%', 'Sistema de pedidos', 'Integración de consulta y confirmación de quién pregunta'],
            ['Precio y disponibilidad de una pieza', '28%', 'ERP y lista de precios', 'Integración y una regla para piezas parecidas, que es donde se falla'],
            ['Horario, dirección y entrega', '14%', 'Texto fijo', 'Casi nada: una respuesta automática simple ya lo resuelve'],
            ['Cambios y devoluciones', '16%', 'Política de la tienda y sentido común', 'El bot reúne los datos, una persona decide'],
            ['Reclamos y negociación', '12%', 'Criterio', 'Una persona, desde el primer mensaje'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La tabla cambia la conversación con el proveedor. En este ejemplo, el 58% del volumen depende de consultar un sistema, así que un bot sin integración solo respondería bien el 14%, y con un texto que ni siquiera necesita IA. Si la mayor parte de sus conversaciones cae en la última fila, la mejor inversión probablemente sea ordenar la cola y el historial del equipo, y no automatizar la respuesta.',
        },
      ],
    },
    {
      title: 'Qué resuelve el bot y qué debe pasar a una persona',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Una buena regla de división usa dos preguntas: ¿la respuesta se puede comprobar en un sistema? Si el bot se equivoca, ¿se puede corregir sin perjuicio? Dos "sí" habilitan la automatización. Un "no" pide una persona, aunque el bot prepare el terreno.',
        },
        {
          type: 'table',
          columns: ['Situación', 'Quién conduce', 'Papel del bot'],
          rows: [
            ['Estado del pedido, plazo, copia de factura', 'Bot', 'Confirma la identidad, consulta el sistema y responde'],
            ['Presupuesto con regla clara', 'Bot, con límite', 'Lo arma con precios del sistema, nunca calculados por el modelo'],
            ['Descuento, excepción, reembolso', 'Persona', 'Reúne los datos y entrega el caso resumido'],
            ['Cancelación, reclamo, amenaza legal', 'Persona', 'Transfiere sin intentar retener'],
            ['Riesgo para la salud o la seguridad, sospecha de fraude', 'Persona, con prioridad', 'Avisa al equipo y no da indicaciones'],
            ['El cliente pidió un agente', 'Persona', 'Transfiere al instante, sin preguntas extra'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Las filas a cargo de una persona no pueden depender de la buena voluntad del modelo. Un reembolso, por ejemplo, no debería existir como acción disponible para el bot: si no tiene la herramienta, ningún mensaje creativo del cliente lo convence de usarla. Lo mismo vale para el pedido de un agente, que debe reconocerse con una regla fuera de la IA y funcionar incluso cuando esta se cae.',
        },
        {
          type: 'paragraph',
          value:
            'También es una exigencia de la plataforma. La política de mensajes de WhatsApp Business permite la automatización dentro de la ventana de 24 horas, siempre que haya un camino rápido, claro y directo hacia otra atención, como la transferencia a una persona en el mismo chat, teléfono, correo o un formulario de soporte. En sectores regulados, confirme con su equipo legal las reglas propias de atención al consumidor.',
        },
        {
          type: 'list',
          items: [
            'Fuera del horario comercial, el bot debe decir cuándo responderá alguien, y no fingir que está buscando un agente.',
            'Quien toma la conversación necesita recibir el resumen y los datos ya reunidos. Volver a pedir el número de pedido arruina la buena impresión.',
            'Cuando una persona toma la conversación, el bot se queda callado hasta que ella la cierre.',
          ],
        },
      ],
    },
    {
      title: 'Ocho preguntas para hacer antes de contratar',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Envíe las preguntas por escrito y pida las respuestas por escrito. La calidad de las respuestas dice más que la demostración, y lo que hoy queda vago mañana será una discusión.',
        },
        {
          type: 'table',
          columns: ['Pregunta', 'Respuesta que da tranquilidad', 'Señal de alerta'],
          rows: [
            ['¿La conexión usa la API oficial de Meta o una sesión por código QR?', 'Dice cuál es y explica los riesgos', 'Usa una sesión no oficial y no menciona el riesgo de bloqueo del número'],
            ['¿A nombre de quién quedan la cuenta y el número?', 'En su cuenta empresarial de Meta, con acceso otorgado al proveedor', 'A nombre del proveedor'],
            ['¿De dónde saca el bot precios, plazos y stock?', 'Consulta su sistema en cada respuesta', 'De un PDF cargado una sola vez'],
            ['¿Qué hace cuando no sabe?', 'Lo dice y transfiere, y lo muestra en vivo', '"Siempre responde"'],
            ['¿Cómo prueban antes de cambiar el bot?', 'Repiten un conjunto de conversaciones reales en cada cambio', 'Alguien manda unos mensajes y mira si quedó bien'],
            ['¿Adónde van las conversaciones y cuánto tiempo se guardan?', 'Lista de empresas involucradas, plazo de conservación y no uso para entrenamiento, en el contrato', '"Está todo cifrado"'],
            ['¿Cómo calculan la tasa de resolución?', 'Descuentan abandonos y clientes que vuelven', 'Cuentan toda conversación que no llegó a una persona'],
            ['¿Qué me llevo si me voy?', 'Número, historial, base de respuestas y reglas, en formato abierto', 'Solo el número, o ni eso'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Lleve a la demostración cinco conversaciones difíciles de su muestra, con los datos personales reemplazados. Incluya un audio, un mensaje con dos dudas juntas, un cliente enojado, una pregunta sobre algo que usted no vende y un pedido de descuento insistente. El objetivo no es ver al bot acertar todo, sino ver cómo se comporta cuando no debería responder.',
        },
        {
          type: 'paragraph',
          value:
            'Sobre los datos personales: ante el cliente, la responsabilidad principal sigue siendo de su empresa, que decide por qué y cómo se tratan los datos. En Brasil, si el bot decide por sí solo algo que afecte los intereses de la persona, como negar un crédito, el artículo 20 de la LGPD, la ley de protección de datos del país, le da derecho a pedir una revisión. Otros países tienen reglas parecidas. Es un motivo más para dejar ese tipo de decisión fuera de la automatización.',
        },
      ],
    },
    {
      title: 'Cuánto cuesta por mes, con el cobro por mensaje incluido',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Un cambio reciente deja desactualizadas muchas hojas de cálculo. Desde el 1 de octubre de 2026, Meta volvió a cobrar los mensajes de servicio enviados en la plataforma oficial, esas respuestas libres dentro de la ventana de 24 horas. Cada número tiene 1.000 de esos mensajes por mes sin costo, y el cobro por mensaje entregado empieza en el número 1.001. Vale para respuestas escritas por una persona y por una IA de terceros; el agente de IA de la propia Meta tiene una tarifa aparte. Los mensajes recibidos del cliente no entran en esa cuenta.',
        },
        {
          type: 'paragraph',
          value:
            'El efecto práctico es que un bot verborrágico cuesta más. Una respuesta partida en cuatro globos son cuatro mensajes. Pregunte cuántos mensajes envía el bot, en promedio, por conversación, y pida verlo en el informe.',
        },
        {
          type: 'table',
          columns: ['Concepto (ejemplo ilustrativo)', 'Cálculo', 'Valor por mes'],
          rows: [
            ['Plataforma y soporte', 'Cuota mensual', 'R$ 1.200'],
            ['Modelo de IA', '2.400 conversaciones x R$ 0,15', 'R$ 360'],
            ['Mensajes de WhatsApp', '2.400 x 6 mensajes = 14.400, menos 1.000 gratis, x R$ 0,04', 'R$ 536'],
            ['Revisión de conversaciones y de la base de respuestas', '8 h x R$ 35', 'R$ 280'],
            ['Costo total', 'Suma de las cuatro filas', 'R$ 2.376'],
            ['Tiempo de equipo liberado', '35% de 2.400 = 840 conversaciones x 7 min = 98 h x R$ 35', 'R$ 3.430'],
            ['Diferencia', 'R$ 3.430 menos R$ 2.376', 'R$ 1.054'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Con una implementación de R$ 12.000, en reales brasileños, esa diferencia se paga en poco más de 11 meses. Todos los valores son hipótesis: cámbielos por los suyos y consulte la tarifa por mensaje en la tabla vigente de Meta, que puede cambiar cada trimestre. El cálculo es conservador en un punto, porque su equipo también enviaría mensajes pagos si respondiera por la misma plataforma.',
        },
        {
          type: 'paragraph',
          value:
            'El número más útil para llevar a la negociación es el punto de equilibrio. Cada conversación resuelta libera 7 minutos, o R$ 4,08. Para cubrir R$ 2.376, el bot tiene que resolver de verdad unas 582 conversaciones, el 24% del total. Si resuelve el 20%, la operación pierde R$ 416 por mes. Y el tiempo liberado solo se convierte en dinero si tiene destino: una contratación que deja de ser necesaria, horas extra que desaparecen o un vendedor que vuelve a vender.',
        },
      ],
    },
    {
      title: 'Cómo medir sin depender del panel del proveedor',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El indicador que más se muestra es la contención: conversaciones que no llegaron a una persona. Suma en el mismo número a quien fue atendido, a quien desistió y a quien volvió al día siguiente con el mismo problema. Lo que interesa es la resolución real: el bot cerró la conversación y el cliente no tuvo que volver en 72 horas.',
        },
        {
          type: 'paragraph',
          value:
            'Pida en el contrato la exportación de las conversaciones con seis columnas: conversación, cliente, tema, inicio, fin y resultado. El cliente puede ser un código, sin teléfono. Con ese archivo, el script siguiente calcula los dos números lado a lado, por tema. Si usted no programa, entrégueselo a quien se ocupa de su área de TI.',
        },
        { type: 'code', value: measureCodeEs },
        {
          type: 'paragraph',
          value: 'En un archivo de prueba con 13 conversaciones inventadas, la salida es esta:',
        },
        {
          type: 'code',
          value: `$ node medir-bot.mjs conversaciones.csv
tema                   total  sin humano    resuelto
estado del pedido          5         80%         60%
precio de pieza            4        100%         50%
cambio                     3         33%          0%
TOTAL                     12         75%         42%
Ignoradas por ser recientes: 1`,
        },
        {
          type: 'paragraph',
          value:
            'El mismo bot tendría 75% en el panel y 42% en la vida real. Precio muestra 100% sin una persona porque la mitad de los clientes simplemente dejó de responder. Cambio aparece con 33%, pero el único caso cerrado por el bot volvió después. El criterio es estricto a propósito: algún retorno será por otro motivo, y quien se quedó en silencio puede haber quedado satisfecho. Por eso, lea también 30 conversaciones sorteadas por semana, que es donde se descubre el porqué.',
        },
        {
          type: 'list',
          items: [
            'Tiempo hasta que una persona toma la conversación, contado desde el pedido del cliente. Si empeoró, el bot se volvió una barrera.',
            'Respuestas equivocadas con consecuencias: un precio, plazo o promesa que la empresa tuvo que cumplir. Cuéntelas caso por caso.',
            'Ventas o reservas en las conversaciones con bot, comparadas con el período anterior. Un ahorro con menos ventas es una pérdida.',
          ],
        },
      ],
    },
    {
      title: 'Un piloto de 30 días con una regla para detenerse',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Empiece por un tema, no por todos. En el ejemplo sería "dónde está mi pedido": tiene volumen, la respuesta está en un sistema y un error es fácil de corregir. Acuerde por escrito, antes de encenderlo, qué hace avanzar y qué hace detenerse.',
        },
        {
          type: 'diagram',
          value: `Período      Qué ocurre                           Avanza cuando
-----------  -----------------------------------  ------------------------------
Antes        mide 2 semanas sin bot: volumen,     la línea de base está escrita
             tiempo de respuesta, ventas
Días 1-7     el bot sugiere, la persona envía     9 de cada 10 sugerencias salen
                                                  sin corrección de contenido
Días 8-14    el bot responde 1 tema,              ningún error grave y pedir un
             solo en horario comercial            agente siempre funciona
Días 15-30   el mismo tema, todo el día           resolución real por encima
                                                  del punto de equilibrio
Día 30       decide: ampliar, ajustar o detener

Se detiene al instante: precio o plazo inventado, datos de otro
cliente expuestos o un cliente que no logra hablar con una persona.`,
        },
        {
          type: 'paragraph',
          value:
            'El punto de equilibrio del piloto debe calcularse sobre el tema elegido, y el costo fijo pesa más con un volumen pequeño. Treinta días sirven para decidir si conviene ampliar, no para demostrar el retorno de todo el año.',
        },
        {
          type: 'paragraph',
          value:
            'Defina también un responsable interno. Alguien de su equipo tiene que leer conversaciones todas las semanas y actualizar las respuestas cuando cambie la política de cambios o la tabla de envíos. Un bot sin responsable empieza bien y empeora en silencio, porque la empresa cambia y él no.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿El bot tiene que avisar que es un robot?',
      answer:
        'Lo recomiendo, en el primer mensaje y en una frase. El cliente ajusta su forma de preguntar, entiende por qué la respuesta es inmediata y no se siente engañado cuando lo descubre. Junto con el aviso, diga cómo hablar con una persona.',
    },
    {
      question: '¿Necesito IA o alcanza con un menú de opciones?',
      answer:
        'Si la mayor parte de las conversaciones cabe en cinco o seis opciones con respuesta fija, el menú es más barato, previsible y fácil de mantener. La IA compensa cuando las personas preguntan lo mismo de muchas formas, mandan audios o mezclan temas. Los dos conviven bien: menú para lo que es fijo, IA para entender texto libre.',
    },
    {
      question: '¿Puedo mantener el número de WhatsApp que la empresa ya usa?',
      answer:
        'En general sí, pero el camino depende de cómo se usa el número hoy. Antes de migrar, confirme con el proveedor qué pasa con el historial, si el equipo seguirá usando la aplicación en el celular y cuánto tiempo puede quedar el número fuera de servicio. Ante la duda, haga el piloto con un número separado.',
    },
  ],
  conclusion: {
    title: 'Compre resolución, no conversación automatizada',
    description:
      'Un buen proyecto de atención con IA empieza por sus conversaciones, tiene límites claros, transfiere sin fricción y se mide con un número que usted mismo puede recalcular. Con la muestra clasificada, las ocho preguntas respondidas y el punto de equilibrio en la mano, la decisión deja de depender de la demostración. JVS Software diseña, integra y acompaña este tipo de atención en WhatsApp, incluida la conexión con su ERP y CRM. Si quiere una lectura honesta de sus conversaciones, incluso cuando la respuesta sea que alcanza con un menú simple, conversemos.',
    cta: 'Evaluar mi atención por WhatsApp',
  },
  related: [
    { label: 'Chatbots e IA', to: '/servicos/chatbots-e-ia' },
    { label: 'Caso: WhatsApp + IA para atención con handoff inteligente', to: '/cases/whatsapp-ia-atendimento' },
    { label: 'Handoff humano en WhatsApp: cuándo y cómo transferir sin perder contexto', to: '/blog/handoff-humano-whatsapp-ia' },
  ],
};

export default { pt, en, es };
