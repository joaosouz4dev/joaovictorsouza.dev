// Conteudo do artigo: WPPConnect Cloud por dentro, sessao como processo com
// estado, plano de controle, isolamento por conta, ciclo de vida, cota sob
// concorrencia, webhook assinado por sessao e cobranca por conexao.
// Formato: { pt, en, es }, cada idioma com
//   { intro, sections: [{ title, blocks: [...] }], faq: [{ question, answer }],
//     conclusion: { title, description, cta }, related: [{ label, to }], repo?: { name, description, url } }

// Os exemplos sao os mesmos nos tres idiomas: so os comentarios mudam.
const buildQuotaCode = ({ lock, retry, count }) => `CREATE TABLE subscriptions (
  workspace_id     uuid PRIMARY KEY,
  status           text NOT NULL,
  paid_connections int  NOT NULL CHECK (paid_connections >= 0)
);

CREATE TABLE sessions (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES subscriptions,
  request_id   uuid NOT NULL,
  state        text NOT NULL DEFAULT 'provisioning',
  released_at  timestamptz,
  UNIQUE (workspace_id, request_id)
);

CREATE FUNCTION allocate_session(p_workspace uuid, p_request uuid)
RETURNS uuid LANGUAGE plpgsql AS $$
DECLARE
  v_paid int;
  v_used int;
  v_id   uuid;
BEGIN
  -- ${lock}
  SELECT paid_connections INTO v_paid
    FROM subscriptions
   WHERE workspace_id = p_workspace AND status = 'active'
     FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'subscription_inactive';
  END IF;

  -- ${retry}
  SELECT id INTO v_id
    FROM sessions
   WHERE workspace_id = p_workspace AND request_id = p_request;
  IF FOUND THEN
    RETURN v_id;
  END IF;

  -- ${count}
  SELECT count(*) INTO v_used
    FROM sessions
   WHERE workspace_id = p_workspace AND released_at IS NULL;
  IF v_used >= v_paid THEN
    RAISE EXCEPTION 'quota_exceeded';
  END IF;

  INSERT INTO sessions (workspace_id, request_id)
  VALUES (p_workspace, p_request)
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;`;

const buildVerifyCode = ({ raw, window, constant }) => `import { createHmac, timingSafeEqual } from 'node:crypto';

// ${raw}
export function verifyEvent(rawBody, headers, secret, now = Date.now()) {
  const timestamp = headers['x-wpp-timestamp'] ?? '';
  const eventId = headers['x-wpp-event-id'] ?? '';
  const attempt = headers['x-wpp-attempt'] ?? '';
  const signature = headers['x-wpp-signature'] ?? '';

  if (!eventId || !/^\\d+$/.test(timestamp) || !/^\\d+$/.test(attempt)) return false;
  if (!/^v1=[a-f0-9]{64}$/.test(signature)) return false;
  // ${window}
  if (Math.abs(now / 1000 - Number(timestamp)) > 300) return false;

  const expected = createHmac('sha256', secret)
    .update(\`\${timestamp}.\${eventId}.\${attempt}.\`)
    .update(rawBody)
    .digest();
  // ${constant}
  return timingSafeEqual(expected, Buffer.from(signature.slice(3), 'hex'));
}`;

const buildPriceCode = ({ tiers, whole }) => `// ${tiers}
const TIERS = [
  { from: 100, cents: 500 },
  { from: 50, cents: 700 },
  { from: 1, cents: 999 },
];

// ${whole}
export function monthlyCents(connections) {
  if (!Number.isInteger(connections) || connections < 1) {
    throw new RangeError('connections must be a positive integer');
  }
  return connections * TIERS.find((tier) => connections >= tier.from).cents;
}`;

const pt = {
  intro:
    'Hospedar uma sessão de WhatsApp para você mesmo é simples: um servidor, um QR code e um processo que fica ligado. Hospedar para vários clientes é outro problema. Cada número é uma conexão viva, com credenciais próprias, que não pode cair porque o vizinho exagerou nem aparecer na conta errada. Este artigo usa o WPPConnect Cloud, API gerenciada mantida pela JVS Software, para explicar as decisões por trás desse tipo de serviço: separar controle e sessão, isolar cada conta, respeitar a cota e cobrar por conexão. O comportamento descrito do produto é o da documentação pública. O código é uma versão reduzida e didática dos padrões, não o código de produção. E um aviso que vale para todo o texto: o WPPConnect usa o WhatsApp Web, não a API oficial da Meta, e o WhatsApp pode restringir ou banir números que violem seus termos.',
  sections: [
    {
      title: 'Uma sessão é um processo com estado, não uma requisição',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Uma API HTTP comum escala com réplicas: qualquer instância atende qualquer chamada, e perder uma delas custa pouco. A sessão do WhatsApp Web quebra essa premissa. Ela mantém uma conexão aberta, guarda as chaves do aparelho vinculado e recebe eventos mesmo quando ninguém chama a API. Se dois processos abrirem a mesma sessão, eles disputam a conexão. Se o volume de dados sumir, o cliente precisa ler o QR code de novo.',
        },
        {
          type: 'table',
          columns: ['Aspecto', 'API sem estado', 'Sessão de WhatsApp'],
          rows: [
            ['Quem atende a chamada', 'Qualquer réplica', 'Só o processo dono daquela sessão'],
            ['Escala', 'Mais réplicas atrás do balanceador', 'Mais sessões distribuídas entre máquinas'],
            ['Reinício', 'Quase invisível', 'Reconexão, com intervalo sem receber eventos'],
            ['Perda do disco', 'Recria a instância', 'Novo pareamento, com o telefone do cliente na mão'],
            ['Custo em repouso', 'Próximo de zero', 'Memória e conexão ocupadas o mês inteiro'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'A última linha explica o modelo comercial. Um número que não envia nada ainda ocupa um processo, memória e disco. O custo acompanha a quantidade de conexões ativas, bem mais do que a quantidade de mensagens, e por isso faz sentido que a conexão seja a unidade de cobrança.',
        },
      ],
    },
    {
      title: 'Separe o plano de controle do plano de sessão',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A decisão que mais evita problema é não misturar as duas naturezas no mesmo processo. O plano de controle cuida de conta, chave de API, assinatura e cota: é uma aplicação web comum, com banco relacional. O plano de sessão roda os processos do WhatsApp. No WPPConnect Cloud, a criação passa por um gerenciador que encaminha a sessão para um contêiner dedicado.',
        },
        {
          type: 'diagram',
          value: `Sua aplicação
    |  Authorization: Bearer <chave>
    v
+------------------- plano de controle --------------------+
| API: autentica, resolve o workspace, confere o escopo    |
| Banco: contas, assinaturas, sessões, cota                |
| Gerenciador: decide onde a sessão roda e guarda o dono   |
+----------------------------------------------------------+
    |  rede privada
    v
+-------------------- plano de sessão ---------------------+
| [contêiner A]      [contêiner B]      [contêiner C]      |
|  sessão 1           sessão 2           sessão 3          |
|  volume 1           volume 2           volume 3          |
+----------------------------------------------------------+
    |  webhook assinado, um destino por sessão
    v
Seu servidor`,
        },
        {
          type: 'paragraph',
          value:
            'O ganho aparece no dia ruim. É possível publicar uma nova versão do painel sem derrubar conexão nenhuma, e um contêiner que trava não impede os outros clientes de consultar a fatura. A regra para manter essa separação honesta é ter um único dono para cada informação: o banco diz qual sessão deveria existir e de quem ela é, o contêiner diz em que estado ela está agora. Um processo de reconciliação compara os dois e corrige as sobras, como o contêiner que ficou de pé depois de uma exclusão interrompida.',
        },
      ],
    },
    {
      title: 'Isolar cada conta em todas as camadas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Isolamento costuma ser tratado como um filtro no SELECT. Para sessão hospedada, isso é só a primeira camada. O vazamento pode acontecer pelo identificador na URL, pelo disco, pela memória da máquina ou pelo destino do webhook, e cada caminho pede uma barreira diferente.',
        },
        {
          type: 'table',
          columns: ['Camada', 'O que pode dar errado', 'Barreira'],
          rows: [
            ['API', 'Cliente troca o sessionId da URL pelo de outra conta', 'O workspace vem da chave, nunca do corpo; sessão alheia responde 404'],
            ['Chave', 'Integração de leitura consegue apagar sessão', 'Escopos por operação: sessions:read, messages:send, sessions:delete'],
            ['Processo', 'Uma sessão com vazamento de memória derruba as demais', 'Um contêiner por sessão, com limite de memória e CPU'],
            ['Disco', 'Credenciais de duas contas no mesmo diretório', 'Volume próprio, montado somente no contêiner dono'],
            ['Rede de saída', 'URL de webhook apontando para endereço interno', 'Só HTTPS público na porta 443, sem redirecionamento e sem IP privado'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Responder 404, e não 403, para a sessão de outra conta é proposital: o 403 confirmaria que aquele identificador existe. Já a última linha é a mais esquecida. Quando o cliente escolhe a URL que o seu servidor vai chamar, ele ganha um jeito de sondar a sua rede interna. Validar o texto da URL não basta, porque o DNS pode mudar depois: a checagem precisa acontecer no endereço resolvido, a cada nova conexão.',
        },
        {
          type: 'paragraph',
          value:
            'Um contêiner por sessão custa mais memória do que várias sessões no mesmo processo, e essa é uma troca consciente. Você paga com densidade e recebe um raio de falha de uma única conta. Antes de definir preço, meça o consumo real por sessão depois de alguns dias de uso, com conversas e mídia, e reserve folga para a hora em que uma máquina cai e as sessões dela precisam caber nas outras.',
        },
      ],
    },
    {
      title: 'O ciclo de vida que o cliente precisa entender',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Boa parte das dúvidas de integração vem de tratar criar, conectar e desconectar como a mesma coisa. Criar uma sessão reserva o lugar, mas o WhatsApp só está conectado quando o status chega a CONNECTED. O QR code expira, e a reação certa é consultar o QR da mesma sessão outra vez, não criar outra.',
        },
        {
          type: 'table',
          columns: ['Operação', 'O telefone continua vinculado?', 'Libera a cota?', 'Como voltar'],
          rows: [
            ['POST /close', 'Sim', 'Não', 'POST /start na mesma sessão'],
            ['POST /logout', 'Não', 'Não', 'Novo pareamento por QR code'],
            ['DELETE na sessão', 'Não', 'Sim', 'Criar outra sessão e parear'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Separar logout de exclusão parece detalhe, mas protege o cliente. Quem desvincula o aparelho por engano recupera a conexão sem disputar vaga na cota, e quem quer mesmo parar de ocupar o lugar precisa dizer isso com todas as letras. Para o seu código, a orientação é curta:',
        },
        {
          type: 'list',
          items: [
            'Grave o sessionId assim que ele voltar e reutilize sempre.',
            'Confira o Content-Type da rota de QR code: ela devolve PNG quando há código e JSON quando ainda não há.',
            'Consulte o status com intervalo crescente e pare quando chegar a CONNECTED.',
            'Trate sucesso no envio como aceite do servidor, não como prova de entrega ou leitura.',
          ],
        },
      ],
    },
    {
      title: 'Cota que resiste a duas requisições simultâneas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'O cliente pagou três conexões e tem duas em uso. Dois cliques chegam no mesmo instante, os dois contam duas sessões, os dois concluem que cabe mais uma, e agora são quatro. Contar e inserir em passos separados sempre abre essa janela. A saída é fazer as alocações do mesmo workspace passarem em fila, travando a linha da assinatura:',
        },
        {
          type: 'code',
          value: buildQuotaCode({
            lock: 'Trava só a assinatura deste workspace: outras contas seguem em paralelo.',
            retry: 'Mesma requisição repetida devolve a mesma sessão, sem gastar outra vaga.',
            count: 'Com a trava na mão, esta contagem já enxerga quem passou antes.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'Em um teste local com Postgres, com oito conexões simultâneas e três vagas pagas, três alocações passaram e cinco receberam quota_exceeded. Com oito chamadas usando o mesmo request_id, todas devolveram a mesma sessão. O raciocínio depende do nível de isolamento padrão, READ COMMITTED, no qual cada comando dentro da função enxerga o que foi confirmado antes de ele começar.',
        },
        {
          type: 'paragraph',
          value:
            'Mantenha a criação do contêiner fora dessa transação. Primeiro a vaga é reservada com o estado provisioning, depois um worker sobe o processo e atualiza o estado. Se a subida falhar de vez, o worker preenche released_at e devolve a vaga. Segurar a trava enquanto uma imagem inicia faria o cliente esperar segundos por uma simples consulta à própria cota. Na API pública do produto, a cota cheia aparece como resposta 409.',
        },
      ],
    },
    {
      title: 'Webhook com destino e segredo por sessão',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Os eventos fazem o caminho inverso, do contêiner para o servidor do cliente. No WPPConnect Cloud, a URL e o segredo são informados na criação da sessão e valem só para ela, de modo que um segredo vazado compromete uma conexão, não a base inteira. A assinatura cobre o horário, o identificador do evento, o número da tentativa e o corpo original:',
        },
        {
          type: 'code',
          value: buildVerifyCode({
            raw: 'rawBody é o Buffer recebido, antes de qualquer JSON.parse.',
            window: 'Recusa entregas com mais de 5 minutos de diferença.',
            constant: 'Comparação em tempo constante, sobre 32 bytes dos dois lados.',
          }),
        },
        {
          type: 'paragraph',
          value: 'Com vários números na mesma aplicação, a ordem das etapas no receptor importa:',
        },
        {
          type: 'ordered',
          items: [
            'Use uma URL por sessão, com um identificador seu no caminho, e busque o segredo por ele. O corpo ainda não é confiável nesse momento.',
            'Valide a assinatura sobre os bytes originais. Interpretar e gerar o JSON de novo muda espaços e ordem, e a conta deixa de bater.',
            'Grave o X-WPP-Event-ID com restrição de unicidade, na mesma transação do trabalho pendente.',
            'Responda 2xx só depois de gravar, inclusive quando o evento for repetido.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'O identificador se mantém entre as tentativas, enquanto o horário e a assinatura mudam. Deduplicar pela assinatura, portanto, não funciona. Processar a mensagem fica para depois, em uma fila: o receptor deve ser rápido e fazer pouco.',
        },
      ],
    },
    {
      title: 'Cobrar por conexão sem criar surpresa na fatura',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Na data desta publicação, o WPPConnect Cloud cobra US$ 9,99 por número ao mês de 1 a 49 números, US$ 7 de 50 a 99 e US$ 5 a partir de 100, e a tarifa da faixa vale para todos os números da assinatura. Esse é o modelo por volume. A alternativa é a cobrança graduada, em que cada faixa só vale para as unidades dentro dela.',
        },
        {
          type: 'code',
          value: buildPriceCode({
            tiers: 'Valores inteiros em centavos de dólar, da maior faixa para a menor.',
            whole: 'Modelo por volume: a faixa alcançada vale para todas as conexões.',
          }),
        },
        {
          type: 'table',
          columns: ['Conexões', 'Por volume (modelo do produto)', 'Graduada, com as mesmas tarifas'],
          rows: [
            ['10', 'US$ 99,90', 'US$ 99,90'],
            ['49', 'US$ 489,51', 'US$ 489,51'],
            ['50', 'US$ 350,00', 'US$ 496,51'],
            ['100', 'US$ 500,00', 'US$ 844,51'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'O modelo por volume é fácil de explicar e recompensa quem cresce, mas cria um degrau: 50 conexões custam menos do que 49. Quem compra deve simular a faixa seguinte antes de fechar. Quem vende precisa aceitar esse degrau de propósito, porque ele aparece na primeira planilha de um cliente atento. A graduada não tem degrau, em troca de uma fatura mais difícil de conferir de cabeça.',
        },
        {
          type: 'paragraph',
          value: 'Três regras evitam que cobrança e operação se contradigam:',
        },
        {
          type: 'list',
          items: [
            'O acesso muda com o webhook assinado do provedor de pagamento, não com a página de sucesso do checkout, que qualquer pessoa pode abrir.',
            'Pagamento recusado bloqueia novas sessões primeiro. Desligar as existentes exige prazo e aviso, porque do outro lado há um atendimento funcionando.',
            'Redução de plano abaixo do uso atual pede escolha: o cliente indica quais números saem. Nunca deixe o sistema sortear.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'O WPPConnect Cloud substitui a API oficial do WhatsApp?',
      answer:
        'Não. Ele conecta pelo WhatsApp Web, não tem vínculo com a Meta, e o número pode sofrer restrição se violar os termos do WhatsApp. Para operação crítica, campanhas com templates ou exigência contratual de canal oficial, use a WhatsApp Cloud API. O WPPConnect atende quem já trabalha com ele, conhece esse risco e não quer manter servidor e sessão por conta própria.',
    },
    {
      question: 'Preciso de um contêiner por sessão para começar o meu próprio serviço?',
      answer:
        'Não necessariamente. Várias sessões por processo custam menos memória e servem para uso interno, em que todos os números são da mesma empresa. Quando as contas pertencem a clientes diferentes, o isolamento por contêiner reduz o alcance de uma falha e simplifica limites de memória, volume e destino de webhook. Migrar depois é possível, mas exige mover credenciais com cuidado.',
    },
    {
      question: 'O que acontece se o envio der timeout? Posso repetir?',
      answer:
        'Repetir às cegas pode duplicar a mensagem, porque o servidor talvez já tenha enviado. Nas rotas de texto, mídia e localização, envie um Idempotency-Key novo para cada mensagem pretendida e repita com a mesma chave e o mesmo corpo. Também dá para consultar o resultado salvo em send-result. Se o resultado for ambíguo, reconcilie antes de tentar outra chave.',
    },
  ],
  conclusion: {
    title: 'Vender conexão é assumir o que acontece com ela de madrugada',
    description:
      'A chamada que envia a mensagem é a menor parte de uma API de WhatsApp hospedada. O trabalho está em dar um dono a cada sessão, conter a falha em uma conta, impedir que a cota fure sob concorrência e fazer a fatura contar a mesma história que o banco. A JVS Software constrói e opera esse tipo de plataforma e também integra a WhatsApp Cloud API oficial, que costuma ser o caminho certo para operação crítica. Se você está decidindo entre contratar, hospedar ou construir, podemos avaliar o seu caso, com os riscos de cada opção na mesa.',
    cta: 'Discutir minha integração com WhatsApp',
  },
  related: [
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
    { label: 'Arquitetura multi-tenant para SaaS com WhatsApp', to: '/blog/arquitetura-multi-tenant-whatsapp-saas' },
    { label: 'Webhook WhatsApp em produção: idempotência, filas e retry', to: '/blog/webhook-whatsapp-idempotencia-filas' },
  ],
};

const en = {
  intro:
    'Hosting a WhatsApp session for yourself is simple: one server, one QR code and one process that stays on. Hosting it for many customers is a different problem. Each number is a live connection with its own credentials, and it must not drop because a neighbor went overboard or show up in the wrong account. This article uses WPPConnect Cloud, a managed API maintained by JVS Software, to explain the decisions behind this kind of service: separating control from sessions, isolating each account, enforcing the quota and billing per connection. The product behavior described here is what the public documentation states. The code is a reduced, teaching version of the patterns, not the production code. And one warning applies to the whole text: WPPConnect uses WhatsApp Web, not the official Meta API, and WhatsApp may restrict or ban numbers that break its terms.',
  sections: [
    {
      title: 'A session is a stateful process, not a request',
      blocks: [
        {
          type: 'paragraph',
          value:
            'An ordinary HTTP API scales with replicas: any instance can serve any call, and losing one costs little. A WhatsApp Web session breaks that premise. It keeps a connection open, stores the keys of the linked device and receives events even when nobody calls the API. If two processes open the same session, they fight over the connection. If the data volume disappears, the customer has to scan the QR code again.',
        },
        {
          type: 'table',
          columns: ['Aspect', 'Stateless API', 'WhatsApp session'],
          rows: [
            ['Who serves the call', 'Any replica', 'Only the process that owns that session'],
            ['Scaling', 'More replicas behind the load balancer', 'More sessions spread across machines'],
            ['Restart', 'Almost invisible', 'Reconnection, with a gap in incoming events'],
            ['Losing the disk', 'Recreate the instance', 'Pair again, with the customer\'s phone in hand'],
            ['Idle cost', 'Close to zero', 'Memory and a connection held all month'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The last row explains the business model. A number that sends nothing still occupies a process, memory and disk. Cost follows the number of active connections far more than the number of messages, which is why the connection makes sense as the billing unit.',
        },
      ],
    },
    {
      title: 'Separate the control plane from the session plane',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The decision that prevents the most trouble is keeping these two natures out of the same process. The control plane handles accounts, API keys, subscriptions and quotas: it is an ordinary web application with a relational database. The session plane runs the WhatsApp processes. In WPPConnect Cloud, creation goes through a manager that routes the session to a dedicated container.',
        },
        {
          type: 'diagram',
          value: `Your application
    |  Authorization: Bearer <key>
    v
+--------------------- control plane ----------------------+
| API: authenticates, resolves workspace, checks scope     |
| Database: accounts, subscriptions, sessions, quota       |
| Manager: decides where a session runs, records its owner |
+----------------------------------------------------------+
    |  private network
    v
+--------------------- session plane ----------------------+
| [container A]      [container B]      [container C]      |
|  session 1          session 2          session 3         |
|  volume 1           volume 2           volume 3          |
+----------------------------------------------------------+
    |  signed webhook, one destination per session
    v
Your server`,
        },
        {
          type: 'paragraph',
          value:
            'The benefit shows up on a bad day. You can ship a new version of the dashboard without dropping a single connection, and a stuck container does not stop other customers from checking their invoices. The rule that keeps this separation honest is having one owner for each piece of information: the database says which session should exist and whose it is, the container says what state it is in right now. A reconciliation process compares the two and cleans up leftovers, such as a container still running after an interrupted deletion.',
        },
      ],
    },
    {
      title: 'Isolate each account at every layer',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Isolation is often treated as a filter in the SELECT. For hosted sessions, that is only the first layer. A leak can happen through the identifier in the URL, the disk, the machine\'s memory or the webhook destination, and each path needs a different barrier.',
        },
        {
          type: 'table',
          columns: ['Layer', 'What can go wrong', 'Barrier'],
          rows: [
            ['API', 'A customer swaps the sessionId in the URL for another account\'s', 'The workspace comes from the key, never from the body; someone else\'s session returns 404'],
            ['Key', 'A read-only integration is able to delete a session', 'Scopes per operation: sessions:read, messages:send, sessions:delete'],
            ['Process', 'One session with a memory leak takes down the others', 'One container per session, with memory and CPU limits'],
            ['Disk', 'Credentials of two accounts in the same directory', 'Its own volume, mounted only in the owning container'],
            ['Outbound network', 'A webhook URL pointing to an internal address', 'Public HTTPS on port 443 only, no redirects and no private IPs'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Returning 404 rather than 403 for another account\'s session is deliberate: a 403 would confirm that the identifier exists. The last row is the one people forget most. When customers choose the URL your server will call, they gain a way to probe your internal network. Validating the URL text is not enough, because DNS can change later: the check has to run on the resolved address, on every new connection.',
        },
        {
          type: 'paragraph',
          value:
            'One container per session uses more memory than many sessions in one process, and that is a conscious trade. You pay in density and get a blast radius of a single account. Before setting a price, measure real consumption per session after a few days of use, with conversations and media, and keep headroom for the moment a machine fails and its sessions have to fit on the others.',
        },
      ],
    },
    {
      title: 'The lifecycle your customer needs to understand',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Many integration questions come from treating create, connect and disconnect as the same thing. Creating a session reserves the slot, but WhatsApp is only connected when the status reaches CONNECTED. The QR code expires, and the right reaction is to request the QR of the same session again, not to create another one.',
        },
        {
          type: 'table',
          columns: ['Operation', 'Is the phone still linked?', 'Does it free the quota?', 'How to come back'],
          rows: [
            ['POST /close', 'Yes', 'No', 'POST /start on the same session'],
            ['POST /logout', 'No', 'No', 'Pair again by QR code'],
            ['DELETE on the session', 'No', 'Yes', 'Create another session and pair it'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Separating logout from deletion looks like a detail, but it protects the customer. Someone who unlinks the device by mistake recovers the connection without competing for a quota slot, and someone who really wants to give up the slot has to say so explicitly. For your code, the guidance is short:',
        },
        {
          type: 'list',
          items: [
            'Store the sessionId as soon as it comes back and always reuse it.',
            'Check the Content-Type of the QR code route: it returns a PNG when there is a code and JSON when there is none yet.',
            'Poll the status with increasing intervals and stop when it reaches CONNECTED.',
            'Treat a successful send as acceptance by the server, not as proof of delivery or reading.',
          ],
        },
      ],
    },
    {
      title: 'A quota that survives two simultaneous requests',
      blocks: [
        {
          type: 'paragraph',
          value:
            'The customer paid for three connections and has two in use. Two clicks arrive at the same instant, both count two sessions, both conclude there is room for one more, and now there are four. Counting and inserting in separate steps always opens that window. The way out is to make allocations for the same workspace go through in single file, by locking the subscription row:',
        },
        {
          type: 'code',
          value: buildQuotaCode({
            lock: 'Locks only this workspace\'s subscription: other accounts run in parallel.',
            retry: 'The same request repeated returns the same session, with no extra slot used.',
            count: 'With the lock held, this count already sees whoever went first.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'In a local Postgres test with eight simultaneous connections and three paid slots, three allocations went through and five received quota_exceeded. With eight calls using the same request_id, all of them returned the same session. The reasoning relies on the default isolation level, READ COMMITTED, in which each statement inside the function sees what was committed before that statement began.',
        },
        {
          type: 'paragraph',
          value:
            'Keep container creation outside this transaction. First the slot is reserved in the provisioning state, then a worker starts the process and updates the state. If startup fails for good, the worker fills in released_at and returns the slot. Holding the lock while an image boots would make the customer wait seconds for a simple look at their own quota. In the product\'s public API, a full quota shows up as a 409 response.',
        },
      ],
    },
    {
      title: 'A webhook with its own destination and secret per session',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Events travel the other way, from the container to the customer\'s server. In WPPConnect Cloud, the URL and the secret are provided when the session is created and apply only to it, so a leaked secret compromises one connection rather than the whole customer base. The signature covers the timestamp, the event identifier, the attempt number and the original body:',
        },
        {
          type: 'code',
          value: buildVerifyCode({
            raw: 'rawBody is the received Buffer, before any JSON.parse.',
            window: 'Rejects deliveries more than 5 minutes apart from our clock.',
            constant: 'Constant-time comparison, over 32 bytes on both sides.',
          }),
        },
        {
          type: 'paragraph',
          value: 'With several numbers in the same application, the order of steps in the receiver matters:',
        },
        {
          type: 'ordered',
          items: [
            'Use one URL per session, with an identifier of your own in the path, and look up the secret by it. The body cannot be trusted at this point.',
            'Validate the signature over the original bytes. Parsing and regenerating the JSON changes spacing and order, and the result no longer matches.',
            'Store X-WPP-Event-ID under a unique constraint, in the same transaction as the pending work.',
            'Return 2xx only after storing it, including when the event is a repeat.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'The identifier stays the same across attempts, while the timestamp and the signature change. Deduplicating by signature therefore does not work. Processing the message comes later, in a queue: the receiver should be fast and do little.',
        },
      ],
    },
    {
      title: 'Billing per connection without surprises on the invoice',
      blocks: [
        {
          type: 'paragraph',
          value:
            'As of this publication, WPPConnect Cloud charges USD 9.99 per number per month for 1 to 49 numbers, USD 7 for 50 to 99 and USD 5 from 100 up, and the tier rate applies to every number in the subscription. This is the volume model. The alternative is graduated pricing, where each tier applies only to the units inside it.',
        },
        {
          type: 'code',
          value: buildPriceCode({
            tiers: 'Integer amounts in US dollar cents, from the highest tier to the lowest.',
            whole: 'Volume model: the tier reached applies to every connection.',
          }),
        },
        {
          type: 'table',
          columns: ['Connections', 'Volume (the product\'s model)', 'Graduated, with the same rates'],
          rows: [
            ['10', 'USD 99.90', 'USD 99.90'],
            ['49', 'USD 489.51', 'USD 489.51'],
            ['50', 'USD 350.00', 'USD 496.51'],
            ['100', 'USD 500.00', 'USD 844.51'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'The volume model is easy to explain and rewards growth, but it creates a step: 50 connections cost less than 49. Buyers should simulate the next tier before signing up. Sellers need to accept that step on purpose, because it shows up in the first spreadsheet of an attentive customer. Graduated pricing has no step, in exchange for an invoice that is harder to check in your head.',
        },
        {
          type: 'paragraph',
          value: 'Three rules keep billing and operations from contradicting each other:',
        },
        {
          type: 'list',
          items: [
            'Access changes with the signed webhook from the payment provider, not with the checkout success page, which anyone can open.',
            'A declined payment blocks new sessions first. Shutting down existing ones requires a deadline and a notice, because there is a working support channel on the other side.',
            'Downgrading below current usage calls for a choice: the customer says which numbers go. Never let the system pick at random.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Does WPPConnect Cloud replace the official WhatsApp API?',
      answer:
        'No. It connects through WhatsApp Web, has no affiliation with Meta, and the number may be restricted if it breaks WhatsApp\'s terms. For critical operations, template campaigns or a contractual requirement for an official channel, use the WhatsApp Cloud API. WPPConnect suits people who already work with it, understand that risk and do not want to run servers and sessions themselves.',
    },
    {
      question: 'Do I need one container per session to start my own service?',
      answer:
        'Not necessarily. Several sessions per process use less memory and are fine for internal use, where every number belongs to the same company. When the accounts belong to different customers, container isolation reduces the reach of a failure and simplifies memory limits, volumes and webhook destinations. Migrating later is possible, but it requires moving credentials carefully.',
    },
    {
      question: 'What happens if a send times out? Can I retry?',
      answer:
        'Retrying blindly can duplicate the message, because the server may already have sent it. On the text, media and location routes, send a new Idempotency-Key for each intended message and retry with the same key and the same body. You can also read the saved result from send-result. If the outcome is ambiguous, reconcile it before trying another key.',
    },
  ],
  conclusion: {
    title: 'Selling a connection means owning what happens to it at 3 a.m.',
    description:
      'The call that sends the message is the smallest part of a hosted WhatsApp API. The work lies in giving every session an owner, containing a failure to one account, keeping the quota intact under concurrency and making the invoice tell the same story as the database. JVS Software builds and operates this kind of platform and also integrates the official WhatsApp Cloud API, which is usually the right path for critical operations. If you are deciding between buying, hosting or building, we can assess your case with the risks of each option on the table.',
    cta: 'Discuss my WhatsApp integration',
  },
  related: [
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
    { label: 'Multi-tenant architecture for WhatsApp SaaS', to: '/blog/arquitetura-multi-tenant-whatsapp-saas' },
    { label: 'WhatsApp webhooks in production: idempotency, queues and retry', to: '/blog/webhook-whatsapp-idempotencia-filas' },
  ],
};

const es = {
  intro:
    'Alojar una sesión de WhatsApp para ti mismo es simple: un servidor, un código QR y un proceso que queda encendido. Alojarla para varios clientes es otro problema. Cada número es una conexión viva, con credenciales propias, que no puede caerse porque el vecino se excedió ni aparecer en la cuenta equivocada. Este artículo usa WPPConnect Cloud, API gestionada que mantiene JVS Software, para explicar las decisiones detrás de este tipo de servicio: separar control y sesión, aislar cada cuenta, respetar la cuota y cobrar por conexión. El comportamiento del producto que se describe es el de la documentación pública. El código es una versión reducida y didáctica de los patrones, no el código de producción. Y una advertencia que vale para todo el texto: WPPConnect usa WhatsApp Web, no la API oficial de Meta, y WhatsApp puede restringir o bloquear números que incumplan sus términos.',
  sections: [
    {
      title: 'Una sesión es un proceso con estado, no una solicitud',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Una API HTTP común escala con réplicas: cualquier instancia atiende cualquier llamada, y perder una cuesta poco. La sesión de WhatsApp Web rompe esa premisa. Mantiene una conexión abierta, guarda las claves del dispositivo vinculado y recibe eventos aunque nadie llame a la API. Si dos procesos abren la misma sesión, se disputan la conexión. Si el volumen de datos desaparece, el cliente tiene que escanear el código QR otra vez.',
        },
        {
          type: 'table',
          columns: ['Aspecto', 'API sin estado', 'Sesión de WhatsApp'],
          rows: [
            ['Quién atiende la llamada', 'Cualquier réplica', 'Solo el proceso dueño de esa sesión'],
            ['Escala', 'Más réplicas detrás del balanceador', 'Más sesiones repartidas entre máquinas'],
            ['Reinicio', 'Casi invisible', 'Reconexión, con un intervalo sin recibir eventos'],
            ['Pérdida del disco', 'Se recrea la instancia', 'Nueva vinculación, con el teléfono del cliente en la mano'],
            ['Costo en reposo', 'Cercano a cero', 'Memoria y conexión ocupadas todo el mes'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'La última fila explica el modelo comercial. Un número que no envía nada igual ocupa un proceso, memoria y disco. El costo acompaña la cantidad de conexiones activas mucho más que la cantidad de mensajes, y por eso tiene sentido que la conexión sea la unidad de cobro.',
        },
      ],
    },
    {
      title: 'Separa el plano de control del plano de sesión',
      blocks: [
        {
          type: 'paragraph',
          value:
            'La decisión que más problemas evita es no mezclar las dos naturalezas en el mismo proceso. El plano de control se ocupa de cuentas, claves de API, suscripciones y cuotas: es una aplicación web común, con base de datos relacional. El plano de sesión ejecuta los procesos de WhatsApp. En WPPConnect Cloud, la creación pasa por un gestor que dirige la sesión a un contenedor dedicado.',
        },
        {
          type: 'diagram',
          value: `Tu aplicación
    |  Authorization: Bearer <clave>
    v
+-------------------- plano de control --------------------+
| API: autentica, resuelve el workspace, revisa el alcance |
| Base: cuentas, suscripciones, sesiones, cuota            |
| Gestor: decide dónde corre la sesión y guarda el dueño   |
+----------------------------------------------------------+
    |  red privada
    v
+-------------------- plano de sesión ---------------------+
| [contenedor A]     [contenedor B]     [contenedor C]     |
|  sesión 1           sesión 2           sesión 3          |
|  volumen 1          volumen 2          volumen 3         |
+----------------------------------------------------------+
    |  webhook firmado, un destino por sesión
    v
Tu servidor`,
        },
        {
          type: 'paragraph',
          value:
            'La ventaja aparece en el día malo. Es posible publicar una nueva versión del panel sin cortar ninguna conexión, y un contenedor trabado no impide que los demás clientes consulten su factura. La regla para mantener honesta esa separación es tener un único dueño para cada dato: la base dice qué sesión debería existir y de quién es, el contenedor dice en qué estado está ahora. Un proceso de reconciliación compara ambos y corrige los restos, como el contenedor que quedó en pie tras una eliminación interrumpida.',
        },
      ],
    },
    {
      title: 'Aislar cada cuenta en todas las capas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El aislamiento suele tratarse como un filtro en el SELECT. Para sesiones alojadas, esa es solo la primera capa. La fuga puede ocurrir por el identificador en la URL, por el disco, por la memoria de la máquina o por el destino del webhook, y cada camino pide una barrera distinta.',
        },
        {
          type: 'table',
          columns: ['Capa', 'Qué puede salir mal', 'Barrera'],
          rows: [
            ['API', 'Un cliente cambia el sessionId de la URL por el de otra cuenta', 'El workspace sale de la clave, nunca del cuerpo; una sesión ajena responde 404'],
            ['Clave', 'Una integración de lectura logra borrar una sesión', 'Alcances por operación: sessions:read, messages:send, sessions:delete'],
            ['Proceso', 'Una sesión con fuga de memoria tumba a las demás', 'Un contenedor por sesión, con límite de memoria y CPU'],
            ['Disco', 'Credenciales de dos cuentas en el mismo directorio', 'Volumen propio, montado solo en el contenedor dueño'],
            ['Red de salida', 'URL de webhook que apunta a una dirección interna', 'Solo HTTPS público en el puerto 443, sin redirecciones y sin IP privadas'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Responder 404, y no 403, para la sesión de otra cuenta es a propósito: el 403 confirmaría que ese identificador existe. La última fila es la más olvidada. Cuando el cliente elige la URL que tu servidor va a llamar, obtiene una forma de sondear tu red interna. Validar el texto de la URL no alcanza, porque el DNS puede cambiar después: la revisión tiene que hacerse sobre la dirección resuelta, en cada conexión nueva.',
        },
        {
          type: 'paragraph',
          value:
            'Un contenedor por sesión consume más memoria que varias sesiones en el mismo proceso, y es un intercambio consciente. Pagas con densidad y recibes un radio de falla de una sola cuenta. Antes de definir el precio, mide el consumo real por sesión después de unos días de uso, con conversaciones y archivos, y reserva margen para el momento en que una máquina falla y sus sesiones tienen que caber en las otras.',
        },
      ],
    },
    {
      title: 'El ciclo de vida que el cliente necesita entender',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Buena parte de las dudas de integración viene de tratar crear, conectar y desconectar como lo mismo. Crear una sesión reserva el lugar, pero WhatsApp solo está conectado cuando el estado llega a CONNECTED. El código QR vence, y la reacción correcta es volver a pedir el QR de la misma sesión, no crear otra.',
        },
        {
          type: 'table',
          columns: ['Operación', '¿El teléfono sigue vinculado?', '¿Libera la cuota?', 'Cómo volver'],
          rows: [
            ['POST /close', 'Sí', 'No', 'POST /start en la misma sesión'],
            ['POST /logout', 'No', 'No', 'Nueva vinculación por código QR'],
            ['DELETE en la sesión', 'No', 'Sí', 'Crear otra sesión y vincularla'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'Separar el logout de la eliminación parece un detalle, pero protege al cliente. Quien desvincula el dispositivo por error recupera la conexión sin disputar un lugar en la cuota, y quien de verdad quiere dejar el lugar tiene que decirlo de forma explícita. Para tu código, la orientación es corta:',
        },
        {
          type: 'list',
          items: [
            'Guarda el sessionId apenas lo recibas y reutilízalo siempre.',
            'Revisa el Content-Type de la ruta del código QR: devuelve PNG cuando hay código y JSON cuando todavía no hay.',
            'Consulta el estado con intervalos crecientes y detente al llegar a CONNECTED.',
            'Trata el éxito del envío como aceptación del servidor, no como prueba de entrega o lectura.',
          ],
        },
      ],
    },
    {
      title: 'Una cuota que resiste dos solicitudes simultáneas',
      blocks: [
        {
          type: 'paragraph',
          value:
            'El cliente pagó tres conexiones y tiene dos en uso. Dos clics llegan en el mismo instante, ambos cuentan dos sesiones, ambos concluyen que cabe una más, y ahora son cuatro. Contar e insertar en pasos separados siempre abre esa ventana. La salida es hacer que las asignaciones del mismo workspace pasen en fila, bloqueando la fila de la suscripción en la tabla:',
        },
        {
          type: 'code',
          value: buildQuotaCode({
            lock: 'Bloquea solo la suscripción de este workspace: las otras cuentas siguen en paralelo.',
            retry: 'La misma solicitud repetida devuelve la misma sesión, sin gastar otro lugar.',
            count: 'Con el bloqueo tomado, este conteo ya ve a quien pasó antes.',
          }),
        },
        {
          type: 'paragraph',
          value:
            'En una prueba local con Postgres, con ocho conexiones simultáneas y tres lugares pagados, tres asignaciones pasaron y cinco recibieron quota_exceeded. Con ocho llamadas usando el mismo request_id, todas devolvieron la misma sesión. El razonamiento depende del nivel de aislamiento por defecto, READ COMMITTED, en el que cada sentencia dentro de la función ve lo que se confirmó antes de que ella empezara.',
        },
        {
          type: 'paragraph',
          value:
            'Mantén la creación del contenedor fuera de esa transacción. Primero se reserva el lugar en estado provisioning, después un worker levanta el proceso y actualiza el estado. Si el arranque falla de forma definitiva, el worker completa released_at y devuelve el lugar. Sostener el bloqueo mientras arranca una imagen haría que el cliente esperara segundos por una simple consulta a su propia cuota. En la API pública del producto, la cuota llena aparece como respuesta 409.',
        },
      ],
    },
    {
      title: 'Webhook con destino y secreto por sesión',
      blocks: [
        {
          type: 'paragraph',
          value:
            'Los eventos hacen el camino inverso, del contenedor al servidor del cliente. En WPPConnect Cloud, la URL y el secreto se informan al crear la sesión y valen solo para ella, de modo que un secreto filtrado compromete una conexión, no a todos los clientes. La firma cubre la hora, el identificador del evento, el número de intento y el cuerpo original:',
        },
        {
          type: 'code',
          value: buildVerifyCode({
            raw: 'rawBody es el Buffer recibido, antes de cualquier JSON.parse.',
            window: 'Rechaza entregas con más de 5 minutos de diferencia.',
            constant: 'Comparación en tiempo constante, sobre 32 bytes de ambos lados.',
          }),
        },
        {
          type: 'paragraph',
          value: 'Con varios números en la misma aplicación, importa el orden de los pasos en el receptor:',
        },
        {
          type: 'ordered',
          items: [
            'Usa una URL por sesión, con un identificador tuyo en la ruta, y busca el secreto con él. En ese momento el cuerpo todavía no es confiable.',
            'Valida la firma sobre los bytes originales. Interpretar y volver a generar el JSON cambia espacios y orden, y la cuenta deja de coincidir.',
            'Guarda el X-WPP-Event-ID con restricción de unicidad, en la misma transacción que el trabajo pendiente.',
            'Responde 2xx solo después de guardar, incluso cuando el evento sea repetido.',
          ],
        },
        {
          type: 'paragraph',
          value:
            'El identificador se mantiene entre intentos, mientras que la hora y la firma cambian. Deduplicar por la firma, entonces, no funciona. Procesar el mensaje queda para después, en una cola: el receptor debe ser rápido y hacer poco.',
        },
      ],
    },
    {
      title: 'Cobrar por conexión sin sorpresas en la factura',
      blocks: [
        {
          type: 'paragraph',
          value:
            'A la fecha de esta publicación, WPPConnect Cloud cobra USD 9,99 por número al mes de 1 a 49 números, USD 7 de 50 a 99 y USD 5 a partir de 100, y la tarifa del tramo vale para todos los números de la suscripción. Ese es el modelo por volumen. La alternativa es el cobro graduado, en el que cada tramo solo vale para las unidades que están dentro de él.',
        },
        {
          type: 'code',
          value: buildPriceCode({
            tiers: 'Valores enteros en centavos de dólar, del tramo mayor al menor.',
            whole: 'Modelo por volumen: el tramo alcanzado vale para todas las conexiones.',
          }),
        },
        {
          type: 'table',
          columns: ['Conexiones', 'Por volumen (modelo del producto)', 'Graduado, con las mismas tarifas'],
          rows: [
            ['10', 'USD 99,90', 'USD 99,90'],
            ['49', 'USD 489,51', 'USD 489,51'],
            ['50', 'USD 350,00', 'USD 496,51'],
            ['100', 'USD 500,00', 'USD 844,51'],
          ],
        },
        {
          type: 'paragraph',
          value:
            'El modelo por volumen es fácil de explicar y premia a quien crece, pero crea un escalón: 50 conexiones cuestan menos que 49. Quien compra debería simular el tramo siguiente antes de contratar. Quien vende tiene que aceptar ese escalón a propósito, porque aparece en la primera hoja de cálculo de un cliente atento. El graduado no tiene escalón, a cambio de una factura más difícil de verificar mentalmente.',
        },
        {
          type: 'paragraph',
          value: 'Tres reglas evitan que el cobro y la operación se contradigan:',
        },
        {
          type: 'list',
          items: [
            'El acceso cambia con el webhook firmado del proveedor de pagos, no con la página de éxito del checkout, que cualquiera puede abrir.',
            'Un pago rechazado bloquea primero las sesiones nuevas. Apagar las existentes exige plazo y aviso, porque del otro lado hay una atención funcionando.',
            'Bajar de plan por debajo del uso actual pide una elección: el cliente indica qué números salen. Nunca dejes que el sistema los sortee.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿WPPConnect Cloud reemplaza a la API oficial de WhatsApp?',
      answer:
        'No. Se conecta por WhatsApp Web, no tiene vínculo con Meta, y el número puede sufrir restricciones si incumple los términos de WhatsApp. Para operación crítica, campañas con plantillas o exigencia contractual de un canal oficial, usa la WhatsApp Cloud API. WPPConnect sirve a quien ya trabaja con él, conoce ese riesgo y no quiere mantener servidores y sesiones por su cuenta.',
    },
    {
      question: '¿Necesito un contenedor por sesión para empezar mi propio servicio?',
      answer:
        'No necesariamente. Varias sesiones por proceso consumen menos memoria y sirven para uso interno, donde todos los números son de la misma empresa. Cuando las cuentas pertenecen a clientes distintos, el aislamiento por contenedor reduce el alcance de una falla y simplifica los límites de memoria, el volumen y el destino del webhook. Migrar después es posible, pero exige mover credenciales con cuidado.',
    },
    {
      question: '¿Qué pasa si el envío da timeout? ¿Puedo repetirlo?',
      answer:
        'Repetir a ciegas puede duplicar el mensaje, porque el servidor quizá ya lo envió. En las rutas de texto, archivos y ubicación, envía un Idempotency-Key nuevo por cada mensaje que quieras mandar y repite con la misma clave y el mismo cuerpo. También puedes consultar el resultado guardado en send-result. Si el resultado es ambiguo, reconcilia antes de probar con otra clave.',
    },
  ],
  conclusion: {
    title: 'Vender una conexión es hacerse cargo de lo que le pasa de madrugada',
    description:
      'La llamada que envía el mensaje es la parte más pequeña de una API de WhatsApp alojada. El trabajo está en darle un dueño a cada sesión, contener la falla en una cuenta, impedir que la cuota se rompa bajo concurrencia y lograr que la factura cuente la misma historia que la base de datos. JVS Software construye y opera este tipo de plataforma y también integra la WhatsApp Cloud API oficial, que suele ser el camino correcto para operación crítica. Si estás decidiendo entre contratar, alojar o construir, podemos evaluar tu caso, con los riesgos de cada opción sobre la mesa.',
    cta: 'Hablar de mi integración con WhatsApp',
  },
  related: [
    { label: 'WhatsApp Cloud API', to: '/servicos/whatsapp-cloud-api' },
    { label: 'Arquitectura multi-tenant para SaaS con WhatsApp', to: '/blog/arquitetura-multi-tenant-whatsapp-saas' },
    { label: 'Webhook de WhatsApp en producción: idempotencia, colas y retry', to: '/blog/webhook-whatsapp-idempotencia-filas' },
  ],
};

export default { pt, en, es };
