// Conteudo do artigo: custos-whatsapp-cloud-api-otimizacao
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections, faq, conclusion, related }
// Regras de cobranca conferidas em dezembro de 2026 na documentacao da Meta:
//   https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
//   https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages

const pt = {
  intro:
    'A WhatsApp Cloud API cobra por mensagem entregue, não por conversa. O modelo antigo, em que uma janela de 24 horas cobria quantas mensagens você quisesse, acabou em 1º de julho de 2025. E desde 1º de outubro de 2026 as respostas de atendimento (service) também são cobradas, com 1.000 grátis por número por mês, assim como os templates de utility enviados dentro da janela. Quem ainda planeja custo pela regra antiga subestima a conta, principalmente em bot que responde em vários balões. Este artigo aplica lógica de FinOps ao canal: entender a cobrança atual, mapear onde o dinheiro vaza, reduzir mensagens sem piorar o atendimento e medir custo por jornada resolvida. Regras conferidas na documentação da Meta em dezembro de 2026.',
  sections: [
    {
      title: 'Como funciona a cobrança por mensagem',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A unidade de cobrança é a mensagem entregue da empresa para o usuário. Mensagem enviada que não chega não é cobrada, e mensagem que o cliente manda para você também não. Cada mensagem pertence a uma única categoria e gera no máximo uma cobrança. A tarifa depende de dois fatores: a categoria e o país do número de quem recebe.',
        },
        {
          type: 'paragraph',
          value:
            'Três categorias são de template e podem ser enviadas a qualquer momento: marketing (promoções e reengajamento), utility (confirmação de pedido, aviso de entrega, fatura) e authentication (códigos de verificação). As mensagens sem template só podem ser enviadas com a janela de atendimento aberta: são service quando escritas por uma pessoa ou por IA de terceiros, e Meta Business Agent quando geradas pelo agente de IA da própria Meta.',
        },
        {
          type: 'table',
          columns: ['Categoria', 'Quando pode enviar', 'Como é cobrada', 'Como reduzir custo'],
          rows: [
            [
              'Marketing',
              'A qualquer momento (template)',
              'Por mensagem entregue',
              'Segmentar bem e enviar só para quem tem chance real de converter',
            ],
            [
              'Utility',
              'A qualquer momento (template)',
              'Por mensagem entregue, inclusive dentro da janela de 24h',
              'Juntar avisos em uma só mensagem e cortar os que ninguém usa',
            ],
            [
              'Authentication',
              'A qualquer momento (template)',
              'Por mensagem entregue',
              'Evitar reenvios causados por timeout curto demais',
            ],
            [
              'Service',
              'Só com a janela de 24h aberta',
              'Por mensagem entregue, após 1.000 grátis por número por mês',
              'Responder completo em menos mensagens',
            ],
            [
              'Meta Business Agent',
              'Só com a janela de 24h aberta',
              'Por tokens consumidos, sem franquia grátis',
              'Comparar com o custo total da IA de terceiros antes de escolher',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A janela de atendimento de 24 horas continua existindo, mas mudou de papel. Ela abre quando o cliente escreve ou liga, reinicia a cada novo contato dele e define o que você pode enviar: mensagem livre com a janela aberta, só template com ela fechada. Ela não é mais um pacote de mensagens grátis nem de preço fechado.',
        },
        {
          type: 'paragraph',
          value:
            'Os valores variam por país e categoria, e a Meta pode reajustá-los no primeiro dia de cada trimestre. Consulte a tabela vigente antes de fechar orçamento. Utility e authentication têm faixas de desconto por volume; service não tem.',
        },
      ],
    },
    {
      title: 'O que ainda é grátis',
      blocks: [
        {
          type: 'paragraph',
          value: 'Pela regra geral, a Meta deixa de cobrar uma mensagem da empresa em duas situações:',
        },
        {
          type: 'list',
          items: [
            'Franquia mensal de service: cada número comercial tem 1.000 mensagens de service entregues por mês sem custo. A cobrança começa na de número 1.001. O saldo não acumula para o mês seguinte.',
            'Janela de free entry point: quando o cliente chega por um anúncio que abre o WhatsApp, usando o aplicativo Android ou iOS, e você responde dentro da janela de atendimento, essa resposta é grátis e abre uma janela que pode durar até 7 dias. Nela, marketing, utility, authentication e service não são cobradas. O Meta Business Agent continua sendo cobrado.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Atenção a um detalhe operacional: sem forma de pagamento cadastrada na conta, a Meta entrega as mensagens de service da franquia e para de entregar as seguintes. O sintoma é o atendimento ficar mudo no meio do mês, sem que nada tenha mudado no seu código.',
        },
      ],
    },
    {
      title: 'Onde o dinheiro vaza',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de otimizar é preciso enxergar o desperdício. Na prática, o custo escapa por poucos pontos recorrentes, quase sempre mensagens que não precisavam existir ou que não geraram resultado.',
        },
        {
          type: 'list',
          items: [
            'Resposta quebrada em vários balões: saudação, explicação, link e "posso ajudar em algo mais?" enviados separados são quatro mensagens entregues, e quatro cobranças depois da franquia.',
            'Templates de marketing mal segmentados: disparar para a base inteira gera uma cobrança por mensagem entregue, mesmo para contatos sem qualquer intenção de compra. O custo escala com o tamanho da lista, não com a receita.',
            'Avisos fragmentados: pedido confirmado, em separação, embalado e enviado são quatro cobranças de utility. Estar dentro da janela de 24h não junta essas mensagens em uma só.',
            'Falta de resolução no primeiro contato: quando o assunto volta dias depois, toda a troca de mensagens se repete e multiplica o custo da mesma jornada.',
            'Categoria errada no template: tratar como marketing algo que seria utility muda a tarifa aplicada e pode encarecer a mensagem.',
            'Template onde cabia uma resposta livre: com a janela aberta, responder com template de marketing ou utility ignora a franquia de service e paga a tarifa da categoria do template.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Repare que nenhum desses vazamentos é sobre o preço unitário. Todos são sobre volume de mensagens que não ajudam o cliente. É aí que está a alavanca de FinOps, porque a tarifa é da Meta, mas a quantidade é decisão sua.',
        },
      ],
    },
    {
      title: 'Estratégias de otimização',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Com o mapa do desperdício em mãos, as estratégias seguem uma ordem lógica: primeiro cortar mensagens desnecessárias, depois usar as gratuidades que existem, depois classificar certo e, por fim, resolver de uma vez.',
        },
        {
          type: 'ordered',
          items: [
            'Responda completo em menos mensagens. Junte saudação, resposta e próximo passo em um texto curto e legível. No bot, monte a resposta inteira antes de enviar, em vez de mandar cada trecho gerado.',
            'Consolide avisos de utility. Envie os que mudam alguma coisa para o cliente (confirmado, saiu para entrega) e deixe os intermediários em uma página de acompanhamento.',
            'Com a janela aberta, prefira a resposta livre ao template. Ela conta como service e aproveita a franquia de 1.000 por número. Esgotada a franquia, a tarifa de service é igual à tarifa de tabela de utility no mesmo país, então o ganho passa a vir de enviar menos.',
            'Aproveite a janela de free entry point. Responda rápido a quem chega por anúncio e concentre ali a qualificação e o fechamento, enquanto as mensagens não são cobradas.',
            'Escolha a categoria certa do template. Uma confirmação de pedido é utility, não marketing. Classificar corretamente evita pagar tarifa de promoção por aviso transacional.',
            'Resolva no primeiro contato. Invista em respostas completas, contexto preservado e handoff humano no momento certo para fechar o assunto antes que ele volte.',
            'Segmente o marketing por intenção, não por tamanho de base. Menos volume bem direcionado costuma render mais receita com menos custo do que envio em massa.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Um exemplo com números: 2.000 conversas por mês em um mesmo número, com 4 respostas cada, são 8.000 mensagens de service. Tirando as 1.000 grátis, 7.000 são cobradas. Se o mesmo conteúdo couber em 2 respostas, são 4.000 mensagens e 3.000 cobradas, uma redução de 57% sem deixar de atender ninguém.',
        },
      ],
    },
    {
      title: 'A fórmula do custo por jornada resolvida',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O preço de uma mensagem isolada diz pouco. O que importa é quanto custa resolver uma jornada do cliente, que pode combinar um aviso utility, várias respostas service e talvez um reengajamento. O custo real é a soma das mensagens cobradas que aquela jornada precisou para chegar ao fim.',
        },
        {
          type: 'paragraph',
          value:
            'Não é preciso adivinhar o que foi cobrado. O webhook de status traz o objeto pricing com o tipo e a categoria: type igual a regular indica mensagem cobrada, free_customer_service indica service grátis e free_entry_point indica a janela de anúncio. A Meta recomenda usar type e category, porque o campo billable será descontinuado.',
        },
        {
          type: 'code',
          value: `// Custo por jornada resolvida, a partir do webhook de status.
// As tarifas mudam por pais e sao reajustadas pela Meta,
// entao trate-as como variaveis de entrada, nao como constantes.

const tarifaPorMensagem = {
  marketing: 0,       // preencha com o valor vigente do seu mercado
  utility: 0,
  authentication: 0,
  service: 0,         // cobrada apos 1.000 gratis por numero por mes
};

// Uma entrada por mensagem. O objeto pricing vem em um so dos status
// (sent ou delivered), por isso juntamos os eventos pelo id.
const mensagens = new Map();

function registrarStatus(status) {
  const atual = mensagens.get(status.id) ?? { entregue: false, pricing: null };
  if (status.pricing) atual.pricing = status.pricing;
  if (status.status === 'delivered' || status.status === 'read') {
    atual.entregue = true;
  }
  mensagens.set(status.id, atual);
}

// So conta mensagem entregue e com type "regular".
// Franquia de service e free entry point ficam de fora.
function custoDasMensagens(lista) {
  return lista
    .filter((m) => m.entregue && m.pricing?.type === 'regular')
    .reduce((total, m) => {
      const tarifa = tarifaPorMensagem[m.pricing.category];
      if (tarifa === undefined) {
        throw new Error('Categoria sem tarifa: ' + m.pricing.category);
      }
      return total + tarifa;
    }, 0);
}

// Custo por RESOLUCAO = custo das mensagens / jornadas resolvidas.
function custoPorResolucao(custoTotal, jornadasResolvidas) {
  if (jornadasResolvidas === 0) return Infinity; // gasto sem resultado
  return custoTotal / jornadasResolvidas;
}

// Para orcar: quantas mensagens de service serao cobradas no mes,
// em UM numero comercial.
function serviceCobradas(entreguesNoMes) {
  return Math.max(0, entreguesNoMes - 1000);
}`,
        },
        {
          type: 'diagram',
          value: `Jornada do cliente (1 problema a resolver)
        |
        v
+--------------------------------+
|  Mensagens entregues           |
|  utility   -> 1 mensagem       |
|  service   -> 4 mensagens      |
|  marketing -> 0..N mensagens   |
+--------------------------------+
        |
        |  tira as gratis (franquia, anuncio)
        |  soma as cobradas por categoria
        v
   Custo total da jornada
        |
        |  dividido por jornadas resolvidas
        v
+--------------------------------+
|   CUSTO POR RESOLUCAO          |  <-- metrica que importa
+--------------------------------+
   menos mensagens por jornada  => mais barato
   mais resolucao 1o contato    => mais barato`,
        },
        {
          type: 'paragraph',
          value:
            'O cálculo cobre apenas as categorias por mensagem e usa a tarifa cheia. Se você tem desconto por volume em utility ou authentication, aplique a tarifa da faixa. Se usa o Meta Business Agent, some o consumo de tokens à parte. A fatura da Meta continua sendo a referência final.',
        },
      ],
    },
    {
      title: 'Meça custo por resolução, não só por mensagem',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Com cobrança por mensagem, a contagem de mensagens voltou a ter relação direta com o gasto: uma conversa com 20 respostas custa mais do que uma com 2. Mas olhar só para esse número leva ao erro oposto, que é encurtar a resposta até ela deixar de resolver. O cliente volta, a troca recomeça e a economia some.',
        },
        {
          type: 'paragraph',
          value:
            'Por isso a métrica principal é custo por resolução: quanto você gastou em mensagens dividido pelas jornadas efetivamente resolvidas. Use mensagens por jornada como indicador de apoio e acompanhe os dois por categoria e por fluxo para descobrir onde o custo por resultado está alto.',
        },
        {
          type: 'table',
          columns: ['Sinal observado', 'Diagnóstico provável', 'Ação'],
          rows: [
            [
              'Muitas mensagens de marketing, poucas conversões',
              'Segmentação fraca; disparo por tamanho de base',
              'Segmentar por intenção e cortar envio em massa',
            ],
            [
              'Várias mensagens de utility por pedido',
              'Avisos fragmentados, um para cada etapa interna',
              'Manter só os avisos úteis e juntar o resto',
            ],
            [
              'Muitas mensagens de service por conversa',
              'Bot prolixo ou resposta quebrada em balões',
              'Montar a resposta completa antes de enviar',
            ],
            [
              'Custo por resolução subindo com o tempo',
              'Baixa resolução no primeiro contato; jornadas reabrem',
              'Melhorar respostas e handoff para fechar de uma vez',
            ],
            [
              'Template logo após o cliente escrever',
              'Janela aberta e franquia de service ignoradas',
              'Responder com mensagem livre enquanto a janela estiver aberta',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Quando o time otimiza custo por resolução, a pergunta deixa de ser "como mandar menos?" e passa a ser "qual mensagem ajuda a resolver?". O que sobra é um atendimento mais direto, que o cliente lê mais rápido e que custa menos.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'O WhatsApp cobra por mensagem ou por conversa?',
      answer:
        'Por mensagem entregue, desde 1º de julho de 2025. A cobrança por conversa, com janela de 24 horas de preço único, foi encerrada. A tarifa depende da categoria da mensagem e do país de quem recebe, e só vale para mensagens da empresa para o usuário. A exceção no cálculo é o Meta Business Agent, cobrado por tokens consumidos.',
    },
    {
      question: 'Responder o cliente dentro da janela de 24 horas é grátis?',
      answer:
        'Não por padrão. Desde 1º de outubro de 2026, mensagens de service são cobradas por mensagem entregue depois das 1.000 grátis por número por mês, e templates de utility dentro da janela são cobrados desde o primeiro. Continuam grátis as mensagens dessas categorias enviadas na janela de free entry point, aberta quando você responde a quem chegou por um anúncio que abre o WhatsApp. Órgãos públicos e organizações sem fins lucrativos elegíveis têm uma política própria, e provedores de IA também seguem regras separadas.',
    },
    {
      question: 'As 1.000 mensagens grátis são por conta ou por número?',
      answer:
        'Por número comercial, por mês. Elas valem só para mensagens de service, não acumulam e reiniciam na virada do mês, no fuso horário da conta. Sem forma de pagamento cadastrada, as mensagens de service acima da franquia não são entregues.',
    },
    {
      question: 'Como gastar menos sem piorar o atendimento?',
      answer:
        'Responda completo em menos mensagens, junte avisos de utility, use resposta livre em vez de template quando a janela estiver aberta e segmente o marketing. Acompanhe custo por jornada resolvida: se o número de mensagens cair e os clientes voltarem com a mesma dúvida, o corte foi longe demais.',
    },
    {
      question: 'Por que não falar em valores exatos de custo?',
      answer:
        'Porque as tarifas variam por país e categoria e a Meta pode atualizá-las a cada trimestre. Use a tabela oficial vigente como variável de entrada na conta. As regras também mudam: esta página reflete a documentação da Meta consultada em dezembro de 2026.',
    },
  ],
  conclusion: {
    title: 'Custo controlado é enviar menos e resolver mais',
    description:
      'Entender a cobrança por mensagem, aproveitar as gratuidades que restaram, cortar o que não ajuda o cliente e medir custo por resolução mantém o canal eficiente sem degradar a experiência. Se você quer enxergar onde o custo do seu WhatsApp está vazando e como otimizar, posso ajudar nessa análise.',
    cta: 'Falar sobre meus custos de WhatsApp',
  },
  related: [
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
    { label: 'ROI real de automação com IA', to: '/blog/roi-real-automacao-ia' },
    { label: 'Governança de templates em times grandes', to: '/blog/governanca-templates-times-grandes' },
  ],
};

const en = {
  intro:
    'The WhatsApp Cloud API charges per delivered message, not per conversation. The old model, where a 24-hour window covered as many messages as you wanted, ended on July 1, 2025. And since October 1, 2026, support replies (service) are charged too, with 1,000 free per number per month, and so are utility templates sent inside the window. Anyone still budgeting by the old rule underestimates the bill, especially with a bot that answers in several bubbles. This article applies FinOps thinking to the channel: understand current billing, map where the money leaks, reduce messages without hurting support and measure cost per resolved journey. Rules checked against the Meta documentation in December 2026.',
  sections: [
    {
      title: 'How per-message billing works',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The billing unit is the message delivered from the business to the user. A message that is sent but never arrives is not charged, and neither are the messages customers send to you. Each message belongs to a single category and generates at most one charge. The rate depends on two factors: the category and the country of the recipient number.',
        },
        {
          type: 'paragraph',
          value:
            'Three categories are templates and can be sent at any time: marketing (promotions and re-engagement), utility (order confirmation, delivery notice, invoice) and authentication (verification codes). Non-template messages can only be sent while the customer service window is open: they are service when written by a person or by third-party AI, and Meta Business Agent when generated by the AI agent from Meta itself.',
        },
        {
          type: 'table',
          columns: ['Category', 'When you can send it', 'How it is charged', 'How to reduce cost'],
          rows: [
            [
              'Marketing',
              'At any time (template)',
              'Per delivered message',
              'Segment well and send only to those with a real chance to convert',
            ],
            [
              'Utility',
              'At any time (template)',
              'Per delivered message, including inside the 24h window',
              'Combine notices into one message and drop those nobody uses',
            ],
            [
              'Authentication',
              'At any time (template)',
              'Per delivered message',
              'Avoid resends caused by a too-short timeout',
            ],
            [
              'Service',
              'Only while the 24h window is open',
              'Per delivered message, after 1,000 free per number per month',
              'Give complete answers in fewer messages',
            ],
            [
              'Meta Business Agent',
              'Only while the 24h window is open',
              'By tokens consumed, with no free tier',
              'Compare with the full cost of third-party AI before choosing',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The 24-hour customer service window still exists, but its role has changed. It opens when the customer writes or calls, resets with each new contact from them and defines what you can send: free-form messages while it is open, only templates once it closes. It is no longer a bundle of free or flat-price messages.',
        },
        {
          type: 'paragraph',
          value:
            'Rates vary by country and category, and Meta may adjust them on the first day of each quarter. Check the current rate card before closing a budget. Utility and authentication have volume discount tiers; service does not.',
        },
      ],
    },
    {
      title: 'What is still free',
      blocks: [
        {
          type: 'paragraph',
          value: 'As a general rule, there are two situations in which Meta does not charge for a business message:',
        },
        {
          type: 'list',
          items: [
            'Monthly service free tier: each business number gets 1,000 delivered service messages per month at no cost. Billing starts at number 1,001. Unused messages do not roll over to the next month.',
            'Free entry point window: when the customer arrives through an ad that clicks to WhatsApp, on the Android or iOS app, and you reply within the customer service window, that reply is free and opens a window that can last up to 7 days. Inside it, marketing, utility, authentication and service are not charged. Meta Business Agent is still charged.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Watch one operational detail: with no payment method on the account, Meta delivers the service messages in the free tier and stops delivering the ones after it. The symptom is support going silent mid-month with no change in your code.',
        },
      ],
    },
    {
      title: 'Where the money leaks',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Before optimizing you need to see the waste. In practice, cost escapes through a few recurring points, almost always messages that did not need to exist or that produced no result.',
        },
        {
          type: 'list',
          items: [
            'Answers split into several bubbles: a greeting, an explanation, a link and "anything else I can help with?" sent separately are four delivered messages, and four charges once the free tier is used up.',
            'Poorly segmented marketing templates: blasting the whole base generates one charge per delivered message, even for contacts with zero buying intent. Cost scales with list size, not with revenue.',
            'Fragmented notices: order confirmed, picking, packed and shipped are four utility charges. Being inside the 24h window does not merge those messages into one.',
            'No first-contact resolution: when the topic comes back days later, the whole exchange repeats and multiplies the cost of the same journey.',
            'Wrong template category: treating as marketing something that should be utility changes the rate applied and can make the message more expensive.',
            'A template where a free-form reply would do: with the window open, answering with a marketing or utility template skips the service free tier and pays the rate of the template category.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Note that none of these leaks is about unit price. They are all about the volume of messages that do not help the customer. That is where the FinOps lever sits, because Meta sets the rate, but you decide the quantity.',
        },
      ],
    },
    {
      title: 'Optimization strategies',
      blocks: [
        {
          type: 'paragraph',
          value:
            'With the waste map in hand, the strategies follow a logical order: first cut unnecessary messages, then use the free allowances that exist, then classify correctly and, finally, resolve in one go.',
        },
        {
          type: 'ordered',
          items: [
            'Give complete answers in fewer messages. Combine greeting, answer and next step in one short, readable text. In the bot, assemble the whole reply before sending instead of sending each generated chunk.',
            'Consolidate utility notices. Send the ones that change something for the customer (confirmed, out for delivery) and leave the intermediate steps on a tracking page.',
            'With the window open, prefer a free-form reply over a template. It counts as service and uses the free tier of 1,000 per number. Once the free tier is gone, the service rate equals the utility list rate in the same country, so savings come from sending less.',
            'Make the most of the free entry point window. Reply quickly to people arriving from ads and concentrate qualification and closing there, while messages are not charged.',
            'Choose the right template category. An order confirmation is utility, not marketing. Classifying correctly avoids paying a promotional rate for a transactional notice.',
            'Resolve on first contact. Invest in complete answers, preserved context and human handoff at the right moment to close the topic before it returns.',
            'Segment marketing by intent, not by base size. Less, well-targeted volume usually yields more revenue at lower cost than mass blasts.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'An example with numbers: 2,000 conversations per month on a single number, with 4 replies each, are 8,000 service messages. Take away the 1,000 free ones and 7,000 are charged. If the same content fits in 2 replies, that is 4,000 messages and 3,000 charged, a 57% reduction without leaving anyone unanswered.',
        },
      ],
    },
    {
      title: 'The cost-per-resolved-journey formula',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The price of a single message says little. What matters is how much it costs to resolve a customer journey, which may combine a utility notice, several service replies and maybe a re-engagement. The real cost is the sum of the charged messages that journey needed to reach the end.',
        },
        {
          type: 'paragraph',
          value:
            'You do not have to guess what was charged. The status webhook carries a pricing object with the type and the category: type equal to regular means a charged message, free_customer_service means free service and free_entry_point means the ad window. Meta recommends using type and category, because the billable field will be deprecated.',
        },
        {
          type: 'code',
          value: `// Cost per resolved journey, from the status webhook.
// Rates change by country and are adjusted by Meta,
// so treat them as input variables, not constants.

const ratePerMessage = {
  marketing: 0,       // fill in with the current rate for your market
  utility: 0,
  authentication: 0,
  service: 0,         // charged after 1,000 free per number per month
};

// One entry per message. The pricing object comes in only one of the
// statuses (sent or delivered), so we merge the events by id.
const messages = new Map();

function recordStatus(status) {
  const current = messages.get(status.id) ?? { delivered: false, pricing: null };
  if (status.pricing) current.pricing = status.pricing;
  if (status.status === 'delivered' || status.status === 'read') {
    current.delivered = true;
  }
  messages.set(status.id, current);
}

// Counts only delivered messages with type "regular".
// The service free tier and free entry point are left out.
function messagesCost(list) {
  return list
    .filter((m) => m.delivered && m.pricing?.type === 'regular')
    .reduce((total, m) => {
      const rate = ratePerMessage[m.pricing.category];
      if (rate === undefined) {
        throw new Error('Category without a rate: ' + m.pricing.category);
      }
      return total + rate;
    }, 0);
}

// Cost per RESOLUTION = message cost / resolved journeys.
function costPerResolution(totalCost, resolvedJourneys) {
  if (resolvedJourneys === 0) return Infinity; // spend with no result
  return totalCost / resolvedJourneys;
}

// For budgeting: how many service messages will be charged in the month,
// on ONE business number.
function chargedService(deliveredInMonth) {
  return Math.max(0, deliveredInMonth - 1000);
}`,
        },
        {
          type: 'diagram',
          value: `Customer journey (1 problem to solve)
        |
        v
+--------------------------------+
|  Delivered messages            |
|  utility   -> 1 message        |
|  service   -> 4 messages       |
|  marketing -> 0..N messages    |
+--------------------------------+
        |
        |  remove the free ones (free tier, ad)
        |  add up the charged ones per category
        v
   Total journey cost
        |
        |  divided by resolved journeys
        v
+--------------------------------+
|   COST PER RESOLUTION          |  <-- the metric that matters
+--------------------------------+
   fewer messages per journey    => cheaper
   more first-contact resolution => cheaper`,
        },
        {
          type: 'paragraph',
          value:
            'The calculation covers only the per-message categories and uses the list rate. If you have a volume discount on utility or authentication, apply the rate of your tier. If you use Meta Business Agent, add its token consumption separately. The Meta invoice remains the final reference.',
        },
      ],
    },
    {
      title: 'Measure cost per resolution, not just per message',
      blocks: [
        {
          type: 'paragraph',
          value:
            'With per-message billing, message count is directly related to spend again: a conversation with 20 replies costs more than one with 2. But looking only at that number leads to the opposite mistake, which is shortening the answer until it no longer resolves anything. The customer comes back, the exchange starts over and the savings vanish.',
        },
        {
          type: 'paragraph',
          value:
            'That is why the main metric is cost per resolution: how much you spent on messages divided by the journeys actually resolved. Use messages per journey as a supporting indicator and track both per category and per flow to find where cost per outcome is high.',
        },
        {
          type: 'table',
          columns: ['Observed signal', 'Likely diagnosis', 'Action'],
          rows: [
            [
              'Many marketing messages, few conversions',
              'Weak segmentation; sending by base size',
              'Segment by intent and cut mass blasts',
            ],
            [
              'Several utility messages per order',
              'Fragmented notices, one for each internal step',
              'Keep only the useful notices and combine the rest',
            ],
            [
              'Many service messages per conversation',
              'Wordy bot or answers split into bubbles',
              'Assemble the complete answer before sending',
            ],
            [
              'Cost per resolution rising over time',
              'Low first-contact resolution; journeys reopen',
              'Improve answers and handoff to close in one go',
            ],
            [
              'Template right after the customer writes',
              'Open window and service free tier ignored',
              'Reply with a free-form message while the window is open',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'When the team optimizes cost per resolution, the question stops being "how do we send less?" and becomes "which message helps to resolve this?". What remains is more direct support, which the customer reads faster and which costs less.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does WhatsApp charge per message or per conversation?',
      answer:
        'Per delivered message, since July 1, 2025. Conversation-based billing, with a single price for a 24-hour window, has ended. The rate depends on the message category and the country of the recipient, and applies only to messages from the business to the user. The exception in how it is calculated is Meta Business Agent, charged by tokens consumed.',
    },
    {
      question: 'Is replying to the customer inside the 24-hour window free?',
      answer:
        'Not by default. Since October 1, 2026, service messages are charged per delivered message after the 1,000 free per number per month, and utility templates inside the window are charged from the first one. Messages in these categories remain free in the free entry point window, which opens when you reply to someone who arrived through an ad that clicks to WhatsApp. Eligible government and non-profit organizations have their own policy, and AI providers also follow separate rules.',
    },
    {
      question: 'Are the 1,000 free messages per account or per number?',
      answer:
        'Per business number, per month. They apply only to service messages, do not roll over and reset at the start of the month in the account timezone. Without a payment method on file, service messages beyond the free tier are not delivered.',
    },
    {
      question: 'How do I spend less without hurting support?',
      answer:
        'Give complete answers in fewer messages, combine utility notices, use a free-form reply instead of a template while the window is open and segment your marketing. Track cost per resolved journey: if message count drops and customers come back with the same question, the cut went too far.',
    },
    {
      question: 'Why not state exact cost figures?',
      answer:
        'Because rates vary by country and category and Meta may update them every quarter. Use the current official rate card as an input variable in the calculation. The rules change too: this page reflects the Meta documentation consulted in December 2026.',
    },
  ],
  conclusion: {
    title: 'Controlled cost means sending less and resolving more',
    description:
      'Understanding per-message billing, using the free allowances that remain, cutting what does not help the customer and measuring cost per resolution keeps the channel efficient without degrading the experience. If you want to see where your WhatsApp cost is leaking and how to optimize, I can help with that analysis.',
    cta: 'Talk about my WhatsApp costs',
  },
  related: [
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
    { label: 'Real ROI of AI automation', to: '/blog/roi-real-automacao-ia' },
    { label: 'Template governance in large teams', to: '/blog/governanca-templates-times-grandes' },
  ],
};

const es = {
  intro:
    'La WhatsApp Cloud API cobra por mensaje entregado, no por conversación. El modelo antiguo, en el que una ventana de 24 horas cubría tantos mensajes como quisieras, terminó el 1 de julio de 2025. Y desde el 1 de octubre de 2026 las respuestas de atención (service) también se cobran, con 1.000 gratis por número por mes, igual que las plantillas de utility enviadas dentro de la ventana. Quien todavía presupuesta con la regla antigua subestima la cuenta, sobre todo con un bot que responde en varios globos. Este artículo aplica lógica de FinOps al canal: entender el cobro actual, mapear dónde se fuga el dinero, reducir mensajes sin empeorar la atención y medir el costo por jornada resuelta. Reglas verificadas en la documentación de Meta en diciembre de 2026.',
  sections: [
    {
      title: 'Cómo funciona el cobro por mensaje',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La unidad de cobro es el mensaje entregado de la empresa al usuario. Un mensaje enviado que no llega no se cobra, y los mensajes que el cliente te manda tampoco. Cada mensaje pertenece a una única categoría y genera como máximo un cobro. La tarifa depende de dos factores: la categoría y el país del número que recibe.',
        },
        {
          type: 'paragraph',
          value:
            'Tres categorías son de plantilla y se pueden enviar en cualquier momento: marketing (promociones y reenganche), utility (confirmación de pedido, aviso de entrega, factura) y authentication (códigos de verificación). Los mensajes sin plantilla solo se pueden enviar con la ventana de atención abierta: son service cuando los escribe una persona o una IA de terceros, y Meta Business Agent cuando los genera el agente de IA de la propia Meta.',
        },
        {
          type: 'table',
          columns: ['Categoría', 'Cuándo se puede enviar', 'Cómo se cobra', 'Cómo reducir costo'],
          rows: [
            [
              'Marketing',
              'En cualquier momento (plantilla)',
              'Por mensaje entregado',
              'Segmentar bien y enviar solo a quien tiene posibilidad real de convertir',
            ],
            [
              'Utility',
              'En cualquier momento (plantilla)',
              'Por mensaje entregado, incluso dentro de la ventana de 24h',
              'Juntar avisos en un solo mensaje y eliminar los que nadie usa',
            ],
            [
              'Authentication',
              'En cualquier momento (plantilla)',
              'Por mensaje entregado',
              'Evitar reenvíos causados por un timeout demasiado corto',
            ],
            [
              'Service',
              'Solo con la ventana de 24h abierta',
              'Por mensaje entregado, después de 1.000 gratis por número por mes',
              'Responder completo en menos mensajes',
            ],
            [
              'Meta Business Agent',
              'Solo con la ventana de 24h abierta',
              'Por tokens consumidos, sin cupo gratis',
              'Comparar con el costo total de la IA de terceros antes de elegir',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La ventana de atención de 24 horas sigue existiendo, pero cambió de papel. Se abre cuando el cliente escribe o llama, se reinicia con cada nuevo contacto suyo y define qué puedes enviar: mensaje libre con la ventana abierta, solo plantilla cuando está cerrada. Ya no es un paquete de mensajes gratis ni de precio cerrado.',
        },
        {
          type: 'paragraph',
          value:
            'Los valores varían por país y categoría, y Meta puede reajustarlos el primer día de cada trimestre. Consulta la tabla vigente antes de cerrar un presupuesto. Utility y authentication tienen tramos de descuento por volumen; service no.',
        },
      ],
    },
    {
      title: 'Qué sigue siendo gratis',
      blocks: [
        {
          type: 'paragraph',
          value: 'Por regla general, Meta no cobra un mensaje de la empresa en dos situaciones:',
        },
        {
          type: 'list',
          items: [
            'Cupo mensual de service: cada número comercial tiene 1.000 mensajes de service entregados por mes sin costo. El cobro empieza en el número 1.001. El saldo no se acumula para el mes siguiente.',
            'Ventana de free entry point: cuando el cliente llega por un anuncio que abre WhatsApp, usando la aplicación de Android o iOS, y respondes dentro de la ventana de atención, esa respuesta es gratis y abre una ventana que puede durar hasta 7 días. En ella no se cobran marketing, utility, authentication ni service. Meta Business Agent se sigue cobrando.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Atención a un detalle operativo: sin un método de pago registrado en la cuenta, Meta entrega los mensajes de service del cupo y deja de entregar los siguientes. El síntoma es que la atención se queda muda a mitad de mes, sin que nada haya cambiado en tu código.',
        },
      ],
    },
    {
      title: 'Dónde se fuga el dinero',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Antes de optimizar hay que ver el desperdicio. En la práctica, el costo se escapa por pocos puntos recurrentes, casi siempre mensajes que no necesitaban existir o que no generaron resultado.',
        },
        {
          type: 'list',
          items: [
            'Respuesta partida en varios globos: saludo, explicación, enlace y "¿te ayudo con algo más?" enviados por separado son cuatro mensajes entregados, y cuatro cobros una vez agotado el cupo.',
            'Plantillas de marketing mal segmentadas: disparar a toda la base genera un cobro por mensaje entregado, incluso a contactos sin ninguna intención de compra. El costo escala con el tamaño de la lista, no con los ingresos.',
            'Avisos fragmentados: pedido confirmado, en preparación, embalado y enviado son cuatro cobros de utility. Estar dentro de la ventana de 24h no junta esos mensajes en uno solo.',
            'Falta de resolución en el primer contacto: cuando el tema vuelve días después, todo el intercambio se repite y multiplica el costo de la misma jornada.',
            'Categoría equivocada en la plantilla: tratar como marketing algo que sería utility cambia la tarifa aplicada y puede encarecer el mensaje.',
            'Plantilla donde bastaba una respuesta libre: con la ventana abierta, responder con una plantilla de marketing o utility ignora el cupo de service y paga la tarifa de la categoría de la plantilla.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Fíjate en que ninguna de estas fugas es sobre el precio unitario. Todas son sobre el volumen de mensajes que no ayudan al cliente. Ahí está la palanca de FinOps, porque la tarifa la pone Meta, pero la cantidad la decides tú.',
        },
      ],
    },
    {
      title: 'Estrategias de optimización',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Con el mapa del desperdicio en mano, las estrategias siguen un orden lógico: primero eliminar mensajes innecesarios, luego usar lo que sigue siendo gratis, luego clasificar bien y, por último, resolver de una vez.',
        },
        {
          type: 'ordered',
          items: [
            'Responde completo en menos mensajes. Junta saludo, respuesta y próximo paso en un texto corto y legible. En el bot, arma la respuesta entera antes de enviarla, en vez de mandar cada fragmento generado.',
            'Consolida los avisos de utility. Envía los que cambian algo para el cliente (confirmado, en reparto) y deja los intermedios en una página de seguimiento.',
            'Con la ventana abierta, prefiere la respuesta libre a la plantilla. Cuenta como service y aprovecha el cupo de 1.000 por número. Agotado el cupo, la tarifa de service es igual a la tarifa de lista de utility en el mismo país, así que el ahorro pasa a venir de enviar menos.',
            'Aprovecha la ventana de free entry point. Responde rápido a quien llega por un anuncio y concentra ahí la calificación y el cierre, mientras los mensajes no se cobran.',
            'Elige la categoría correcta de la plantilla. Una confirmación de pedido es utility, no marketing. Clasificar bien evita pagar tarifa de promoción por un aviso transaccional.',
            'Resuelve en el primer contacto. Invierte en respuestas completas, contexto preservado y handoff humano en el momento justo para cerrar el tema antes de que vuelva.',
            'Segmenta el marketing por intención, no por tamaño de base. Menos volumen bien dirigido suele rendir más ingresos con menos costo que el envío masivo.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'Un ejemplo con números: 2.000 conversaciones por mes en un mismo número, con 4 respuestas cada una, son 8.000 mensajes de service. Quitando los 1.000 gratis, se cobran 7.000. Si el mismo contenido cabe en 2 respuestas, son 4.000 mensajes y 3.000 cobrados, una reducción del 57% sin dejar de atender a nadie.',
        },
      ],
    },
    {
      title: 'La fórmula del costo por jornada resuelta',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El precio de un mensaje aislado dice poco. Lo que importa es cuánto cuesta resolver una jornada del cliente, que puede combinar un aviso utility, varias respuestas service y tal vez un reenganche. El costo real es la suma de los mensajes cobrados que esa jornada necesitó para llegar al final.',
        },
        {
          type: 'paragraph',
          value:
            'No hace falta adivinar qué se cobró. El webhook de estado trae el objeto pricing con el tipo y la categoría: type igual a regular indica mensaje cobrado, free_customer_service indica service gratis y free_entry_point indica la ventana de anuncio. Meta recomienda usar type y category, porque el campo billable quedará obsoleto.',
        },
        {
          type: 'code',
          value: `// Costo por jornada resuelta, a partir del webhook de estado.
// Las tarifas cambian por pais y las reajusta Meta,
// asi que tratalas como variables de entrada, no como constantes.

const tarifaPorMensaje = {
  marketing: 0,       // completa con el valor vigente de tu mercado
  utility: 0,
  authentication: 0,
  service: 0,         // se cobra tras 1.000 gratis por numero por mes
};

// Una entrada por mensaje. El objeto pricing viene en uno solo de los
// estados (sent o delivered), por eso juntamos los eventos por id.
const mensajes = new Map();

function registrarEstado(estado) {
  const actual = mensajes.get(estado.id) ?? { entregado: false, pricing: null };
  if (estado.pricing) actual.pricing = estado.pricing;
  if (estado.status === 'delivered' || estado.status === 'read') {
    actual.entregado = true;
  }
  mensajes.set(estado.id, actual);
}

// Solo cuenta mensajes entregados y con type "regular".
// El cupo de service y el free entry point quedan fuera.
function costoDeMensajes(lista) {
  return lista
    .filter((m) => m.entregado && m.pricing?.type === 'regular')
    .reduce((total, m) => {
      const tarifa = tarifaPorMensaje[m.pricing.category];
      if (tarifa === undefined) {
        throw new Error('Categoria sin tarifa: ' + m.pricing.category);
      }
      return total + tarifa;
    }, 0);
}

// Costo por RESOLUCION = costo de los mensajes / jornadas resueltas.
function costoPorResolucion(costoTotal, jornadasResueltas) {
  if (jornadasResueltas === 0) return Infinity; // gasto sin resultado
  return costoTotal / jornadasResueltas;
}

// Para presupuestar: cuantos mensajes de service se cobraran en el mes,
// en UN numero comercial.
function serviceCobrados(entregadosEnElMes) {
  return Math.max(0, entregadosEnElMes - 1000);
}`,
        },
        {
          type: 'diagram',
          value: `Jornada del cliente (1 problema a resolver)
        |
        v
+--------------------------------+
|  Mensajes entregados           |
|  utility   -> 1 mensaje        |
|  service   -> 4 mensajes       |
|  marketing -> 0..N mensajes    |
+--------------------------------+
        |
        |  quita los gratis (cupo, anuncio)
        |  suma los cobrados por categoria
        v
   Costo total de la jornada
        |
        |  dividido por jornadas resueltas
        v
+--------------------------------+
|   COSTO POR RESOLUCION         |  <-- la metrica que importa
+--------------------------------+
   menos mensajes por jornada   => mas barato
   mas resolucion 1er contacto  => mas barato`,
        },
        {
          type: 'paragraph',
          value:
            'El cálculo cubre solo las categorías por mensaje y usa la tarifa de lista. Si tienes descuento por volumen en utility o authentication, aplica la tarifa de tu tramo. Si usas Meta Business Agent, suma aparte el consumo de tokens. La factura de Meta sigue siendo la referencia final.',
        },
      ],
    },
    {
      title: 'Mide costo por resolución, no solo por mensaje',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Con el cobro por mensaje, el conteo de mensajes volvió a tener relación directa con el gasto: una conversación con 20 respuestas cuesta más que una con 2. Pero mirar solo ese número lleva al error opuesto, que es acortar la respuesta hasta que deja de resolver. El cliente vuelve, el intercambio empieza de nuevo y el ahorro desaparece.',
        },
        {
          type: 'paragraph',
          value:
            'Por eso la métrica principal es el costo por resolución: cuánto gastaste en mensajes dividido por las jornadas efectivamente resueltas. Usa mensajes por jornada como indicador de apoyo y sigue ambos por categoría y por flujo para descubrir dónde el costo por resultado está alto.',
        },
        {
          type: 'table',
          columns: ['Señal observada', 'Diagnóstico probable', 'Acción'],
          rows: [
            [
              'Muchos mensajes de marketing, pocas conversiones',
              'Segmentación débil; envío por tamaño de base',
              'Segmentar por intención y cortar el envío masivo',
            ],
            [
              'Varios mensajes de utility por pedido',
              'Avisos fragmentados, uno por cada etapa interna',
              'Mantener solo los avisos útiles y juntar el resto',
            ],
            [
              'Muchos mensajes de service por conversación',
              'Bot verborrágico o respuesta partida en globos',
              'Armar la respuesta completa antes de enviarla',
            ],
            [
              'Costo por resolución subiendo con el tiempo',
              'Baja resolución en el primer contacto; las jornadas reabren',
              'Mejorar respuestas y handoff para cerrar de una vez',
            ],
            [
              'Plantilla justo después de que el cliente escribe',
              'Ventana abierta y cupo de service ignorados',
              'Responder con mensaje libre mientras la ventana esté abierta',
            ],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Cuando el equipo optimiza el costo por resolución, la pregunta deja de ser "¿cómo enviamos menos?" y pasa a ser "¿qué mensaje ayuda a resolver?". Lo que queda es una atención más directa, que el cliente lee más rápido y que cuesta menos.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿WhatsApp cobra por mensaje o por conversación?',
      answer:
        'Por mensaje entregado, desde el 1 de julio de 2025. El cobro por conversación, con un precio único para la ventana de 24 horas, terminó. La tarifa depende de la categoría del mensaje y del país de quien lo recibe, y solo se aplica a mensajes de la empresa al usuario. La excepción en el cálculo es Meta Business Agent, que se cobra por tokens consumidos.',
    },
    {
      question: '¿Responder al cliente dentro de la ventana de 24 horas es gratis?',
      answer:
        'No por defecto. Desde el 1 de octubre de 2026, los mensajes de service se cobran por mensaje entregado después de los 1.000 gratis por número por mes, y las plantillas de utility dentro de la ventana se cobran desde la primera. Siguen siendo gratis los mensajes de estas categorías enviados en la ventana de free entry point, que se abre cuando respondes a quien llegó por un anuncio que abre WhatsApp. Los organismos públicos y las organizaciones sin fines de lucro elegibles tienen una política propia, y los proveedores de IA también siguen reglas separadas.',
    },
    {
      question: '¿Los 1.000 mensajes gratis son por cuenta o por número?',
      answer:
        'Por número comercial, por mes. Valen solo para mensajes de service, no se acumulan y se reinician al comenzar el mes, en la zona horaria de la cuenta. Sin un método de pago registrado, los mensajes de service por encima del cupo no se entregan.',
    },
    {
      question: '¿Cómo gastar menos sin empeorar la atención?',
      answer:
        'Responde completo en menos mensajes, junta los avisos de utility, usa respuesta libre en vez de plantilla mientras la ventana esté abierta y segmenta el marketing. Sigue el costo por jornada resuelta: si baja el número de mensajes y los clientes vuelven con la misma duda, el recorte fue demasiado lejos.',
    },
    {
      question: '¿Por qué no dar valores exactos de costo?',
      answer:
        'Porque las tarifas varían por país y categoría y Meta puede actualizarlas cada trimestre. Usa la tabla oficial vigente como variable de entrada en el cálculo. Las reglas también cambian: esta página refleja la documentación de Meta consultada en diciembre de 2026.',
    },
  ],
  conclusion: {
    title: 'Controlar el costo es enviar menos y resolver más',
    description:
      'Entender el cobro por mensaje, aprovechar lo que sigue siendo gratis, eliminar lo que no ayuda al cliente y medir el costo por resolución mantiene el canal eficiente sin degradar la experiencia. Si quieres ver dónde se fuga el costo de tu WhatsApp y cómo optimizar, puedo ayudarte en ese análisis.',
    cta: 'Hablar sobre mis costos de WhatsApp',
  },
  related: [
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
    { label: 'ROI real de automatización con IA', to: '/blog/roi-real-automacao-ia' },
    { label: 'Gobernanza de plantillas en equipos grandes', to: '/blog/governanca-templates-times-grandes' },
  ],
};

export default { pt, en, es };
