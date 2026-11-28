// Todo o conteúdo do site, nos dois idiomas. Para atualizar o portfólio, mude só este arquivo.
// Regra de confidencialidade: trabalho no Mercado Eletrônico é descrito em termos genéricos
// (nada de nomes internos, clientes, rotas, números de escala, tickets ou código).

import githubRepos from "./github-repos.json";
import type { Diagram } from "../lib/diagram";
import type { ImageMetadata } from "astro";
import guerraTelao from "../assets/shots/guerra-telao.png";
import guerraCelular from "../assets/shots/guerra-celular.png";
import dashboardVisaoGeral from "../assets/shots/dashboard-visao-geral.png";
import dashboardGrafico from "../assets/shots/dashboard-grafico.png";

/** Captura de tela de um estudo de caso. `phone` = tela de celular (mostrada estreita ao lado da larga). */
export interface Shot {
  src: ImageMetadata;
  alt: T;
  phone?: boolean;
}

export type Lang = "pt" | "en";
export type T = Record<Lang, string>;

export const site = {
  name: "Eliseu Coelho",
  url: "https://eliseucoelho.vercel.app",
  github: "https://github.com/eliseu01",
  linkedin: "https://www.linkedin.com/in/eliseucoelhoo",
  // Deixe null para esconder o botão "Copiar e-mail".
  email: "eliseucoelho2006@gmail.com" as string | null,
  updated: { pt: "nov/2026", en: "Nov 2026" } satisfies T,
};

export const ui = {
  nav: {
    projects: { pt: "Projetos", en: "Projects" },
    experience: { pt: "Experiência", en: "Experience" },
    ai: { pt: "IA", en: "AI" },
    now: { pt: "Agora", en: "Now" },
    contact: { pt: "Contato", en: "Contact" },
  },
  skip: { pt: "Pular para o conteúdo", en: "Skip to content" },
  theme: { pt: "Alternar tema", en: "Toggle theme" },
  otherLang: { pt: "EN", en: "PT" },
  otherLangLabel: { pt: "Read in English", en: "Ler em português" },
  seeProjects: { pt: "Ver projetos", en: "See projects" },
  copyEmail: { pt: "Copiar e-mail", en: "Copy email" },
  copied: { pt: "Copiado", en: "Copied" },
  readCase: { pt: "Ler o estudo de caso", en: "Read the case study" },
  more: { pt: "Outros projetos", en: "More projects" },
  back: { pt: "Voltar ao início", en: "Back home" },
  next: { pt: "Próximo estudo de caso", en: "Next case study" },
  role: { pt: "Papel", en: "Role" },
  period: { pt: "Período", en: "Period" },
  stack: { pt: "Stack", en: "Stack" },
  status: { pt: "Status", en: "Status" },
  links: { pt: "Links", en: "Links" },
  privateRepo: { pt: "Código privado (dados pessoais)", en: "Private code (personal data)" },
  problem: { pt: "Problema", en: "Problem" },
  constraints: { pt: "Restrições", en: "Constraints" },
  architecture: { pt: "Arquitetura", en: "Architecture" },
  decisions: { pt: "Decisões", en: "Decisions" },
  decision: { pt: "Decisão", en: "Decision" },
  rejected: { pt: "Descartado", en: "Rejected" },
  why: { pt: "Por quê", en: "Why" },
  aiRole: { pt: "Como a IA entrou", en: "Where AI came in" },
  results: { pt: "Resultado", en: "Results" },
  differently: { pt: "O que eu faria diferente", en: "What I would do differently" },
  confidential: {
    pt: "Trabalho feito no Mercado Eletrônico. Por confidencialidade, descrevo o problema, os padrões e as decisões em termos genéricos: sem nomes internos, clientes, números de escala ou código.",
    en: "Work done at Mercado Eletrônico. For confidentiality, the problem, patterns and decisions are described in generic terms: no internal names, customers, scale figures or code.",
  },
  footer: { pt: "Feito com Astro, hospedado na Vercel.", en: "Built with Astro, hosted on Vercel." },
  source: { pt: "código-fonte", en: "source" },
  legendSync: { pt: "chamada", en: "call" },
  legendAsync: { pt: "assíncrono ou agendado", en: "async or scheduled" },
  legendStore: { pt: "dados", en: "data" },
  legendExternal: { pt: "externo", en: "external" },
} satisfies Record<string, T | Record<string, T>>;

export const hero = {
  title: {
    pt: "Engenheiro de software que constrói produtos de ponta a ponta e usa IA como ferramenta de engenharia, não como enfeite.",
    en: "Software engineer who ships products end to end and treats AI as an engineering tool, not decoration.",
  },
  body: {
    pt: "Desenvolvo integrações e serviços de back-end no Mercado Eletrônico, plataforma B2B de procurement. Fora do trabalho, coloco produtos no ar: um app de finanças com assistente no WhatsApp, um jogo serverless jogado ao vivo e um dashboard premiado. Estudo Engenharia de Software em São Luís (MA).",
    en: "I build integrations and backend services at Mercado Eletrônico, a B2B procurement platform. On the side I ship products: a finance app with a WhatsApp assistant, a serverless game played live and an award-winning dashboard. Software Engineering student in São Luís, Brazil.",
  },
  status: {
    pt: "Aberto a conversas sobre back-end, integrações e IA aplicada",
    en: "Open to conversations about backend, integrations and applied AI",
  },
} satisfies Record<string, T>;

export type Badge = "work" | "daily" | "live" | "award" | "study";
export const badges: Record<Badge, T> = {
  work: { pt: "No trabalho", en: "At work" },
  daily: { pt: "Em uso diário", en: "Used daily" },
  live: { pt: "Jogado ao vivo", en: "Played live" },
  award: { pt: "Premiado", en: "Award-winning" },
  study: { pt: "Estudo", en: "Study" },
};

export interface Decision {
  decision: T;
  rejected: T;
  why: T;
}

export interface Project {
  slug: string;
  name: T;
  badge: Badge;
  oneLiner: T;
  metric: T;
  tags: string[];
  confidential?: boolean;
  role: T;
  period: T;
  status: T;
  links: { label: string; href: string }[];
  problem: T;
  constraints: T[];
  flow: T[];
  /** Diagrama de arquitetura; sem ele, o estudo de caso mostra só o fluxo em lista. */
  diagram?: Diagram;
  flowNote: T;
  /** Capturas de tela reais, logo abaixo do resumo. Só para projetos sem dados sensíveis. */
  shots?: { items: Shot[]; caption: T };
  decisions: Decision[];
  ai: T;
  results: T[];
  differently: T[];
}

export const projects: Project[] = [
  {
    slug: "conector-agendado",
    name: { pt: "Conector agendado de ERPs", en: "Scheduled ERP connector" },
    badge: "work",
    confidential: true,
    oneLiner: {
      pt: "Uma plataforma de integração que só recebia dados passou a buscá-los nos ERPs, com um agendador distribuído que escala horizontalmente.",
      en: "An integration platform that could only receive data learned to pull it from ERPs, with a distributed, horizontally scalable scheduler.",
    },
    metric: {
      pt: "Da pesquisa ao deploy no Kubernetes, entregue de ponta a ponta",
      en: "From research to Kubernetes deploy, shipped end to end",
    },
    tags: [".NET", "Clean Architecture", "CQRS", "Kafka", "MongoDB", "Kubernetes"],
    role: {
      pt: "Conduzi a pesquisa, a POC e a entrega (back-end, front e deploy)",
      en: "Led the research, POC and delivery (backend, frontend and deploy)",
    },
    period: { pt: "out–nov/2026", en: "Oct–Nov 2026" },
    status: { pt: "Validado no primeiro ambiente", en: "Validated in the first environment" },
    links: [{ label: "Mercado Eletrônico", href: "https://www.me.com.br" }],
    problem: {
      pt: "A plataforma de integração (iPaaS) só recebia dados por webhook: o sistema do cliente precisava enviar cada evento. Muitos ERPs não fazem isso. Para atender esses clientes, a plataforma precisava ir buscar os dados periodicamente, de forma incremental e confiável, para milhares de clientes ao mesmo tempo.",
      en: "The integration platform (iPaaS) could only receive data through webhooks: the customer's system had to push every event. Many ERPs can't. To serve those customers the platform had to pull data on a schedule, incrementally and reliably, for thousands of customers at once.",
    },
    constraints: [
      { pt: "Multi-tenant: um cliente lento não pode atrasar os outros.", en: "Multi-tenant: one slow customer must not delay the others." },
      { pt: "Entrega pelo menos uma vez: reprocessar não pode duplicar dados.", en: "At-least-once delivery: reprocessing must never duplicate data." },
      { pt: "Rodar em várias réplicas sem disparar o mesmo agendamento duas vezes.", en: "Run on many replicas without firing the same schedule twice." },
      { pt: "Testar sem depender do ambiente de nenhum cliente.", en: "Test without depending on any customer's environment." },
    ],
    flow: [
      { pt: "Configuração no assistente de integração", en: "Setup in the integration wizard" },
      { pt: "Agendador distribuído (partições com lease)", en: "Distributed scheduler (leased partitions)" },
      { pt: "Fila", en: "Queue" },
      { pt: "Workers de leitura incremental", en: "Incremental read workers" },
      { pt: "ERP", en: "ERP" },
    ],
    diagram: {
      cols: [
        { pt: "Configuração", en: "Setup" },
        { pt: "Agendamento", en: "Scheduling" },
        { pt: "Fila", en: "Queue" },
        { pt: "Leitura", en: "Reading" },
        { pt: "Sistemas", en: "Systems" },
      ],
      nodes: [
        { id: "wizard", col: 0, row: 0, label: { pt: "Assistente de integração", en: "Integration wizard" }, sub: { pt: "cliente escolhe a frequência", en: "customer picks the frequency" } },
        { id: "sched", col: 1, row: 0, label: { pt: "Agendador", en: "Scheduler" }, sub: { pt: "N réplicas, partições com lease", en: "N replicas, leased partitions" } },
        { id: "state", col: 1, row: 1, kind: "store", label: { pt: "Estado", en: "State" }, sub: { pt: "leases, heartbeats e cursores", en: "leases, heartbeats and cursors" } },
        { id: "queue", col: 2, row: 0, kind: "store", label: { pt: "Fila", en: "Queue" }, sub: { pt: "jobs com disparo disperso", en: "jittered jobs" } },
        { id: "workers", col: 3, row: 0, label: { pt: "Workers", en: "Workers" }, sub: { pt: "leitura incremental por cursor", en: "incremental reads by cursor" } },
        { id: "erp", col: 4, row: 0, kind: "external", label: { pt: "ERP do cliente", en: "Customer ERP" }, sub: { pt: "só o que mudou desde o cursor", en: "only what changed since the cursor" } },
        { id: "platform", col: 4, row: 1, label: { pt: "Plataforma de integração", en: "Integration platform" }, sub: { pt: "segue o fluxo do cliente", en: "runs the customer's flow" } },
      ],
      edges: [
        { from: "wizard", to: "sched" },
        { from: "sched", to: "state" },
        { from: "sched", to: "queue", dashed: true },
        { from: "queue", to: "workers", dashed: true },
        { from: "workers", to: "erp" },
        { from: "workers", to: "platform" },
      ],
    },
    flowNote: {
      pt: "Diagrama genérico, desenhado para este site. Quem agenda só publica na fila; quem executa só consome. Cada parte escala de forma independente.",
      en: "Generic diagram drawn for this site. The scheduler only publishes to the queue; workers only consume. Each part scales independently.",
    },
    decisions: [
      {
        decision: { pt: "Separar quem agenda de quem executa, com uma fila no meio.", en: "Split scheduling from execution, with a queue in between." },
        rejected: { pt: "Um único serviço que agenda e executa a leitura.", en: "A single service that both schedules and runs the read." },
        why: {
          pt: "Uma leitura lenta num ERP não pode atrasar o relógio de todos os outros clientes. Separados, cada lado escala sozinho e a falha fica isolada. A divisão foi adotada pela liderança técnica.",
          en: "One slow ERP read must not delay everyone else's clock. Split apart, each side scales on its own and failures stay isolated. Technical leadership adopted the split.",
        },
      },
      {
        decision: { pt: "Partições com lease, heartbeat das instâncias e disparo com dispersão determinística.", en: "Leased partitions, instance heartbeats and deterministically jittered triggers." },
        rejected: { pt: "Trava global ou uma única instância agendadora.", en: "A global lock or a single scheduler instance." },
        why: {
          pt: "Réplicas dividem o trabalho de forma justa e assumem o de uma instância que caiu, sem coordenação central. A dispersão evita que milhares de agendamentos do mesmo horário virem um pico.",
          en: "Replicas share the work fairly and take over from a dead instance without central coordination. Jitter keeps thousands of same-minute schedules from turning into a spike.",
        },
      },
      {
        decision: { pt: "Leitura incremental por cursor, com trava por fluxo e prazo de expiração.", en: "Cursor-based incremental reads, with a per-flow lock and expiry." },
        rejected: { pt: "Ler tudo a cada execução.", en: "Reading everything on every run." },
        why: {
          pt: "Só o que mudou desde o último carimbo é lido. Se uma execução morrer no meio, a trava expira e a próxima continua de onde parou.",
          en: "Only what changed since the last timestamp is read. If a run dies halfway, the lock expires and the next run resumes where it stopped.",
        },
      },
    ],
    ai: {
      pt: "Usei Claude Code com o MCP do GitLab para pesquisar o código existente, escrever o plano da POC e acelerar testes. O desenho, as decisões de arquitetura e a revisão de cada mudança ficaram comigo e com o time.",
      en: "I used Claude Code with the GitLab MCP to explore the existing code, write the POC plan and speed up tests. The design, architecture decisions and review of every change stayed with me and the team.",
    },
    results: [
      { pt: "A POC virou merge requests aprovados e foi validada no primeiro ambiente.", en: "The POC became approved merge requests and was validated in the first environment." },
      { pt: "Testes de carga com pico de disparos mostraram atraso estável com várias instâncias.", en: "Load tests with trigger spikes showed stable delay across several instances." },
      { pt: "Ambiente local de ERP em Docker, com simulador da API de consulta, para testar sem cliente.", en: "A local Dockerized ERP with a query API simulator, to test without a customer." },
      { pt: "Front da opção agendada e chart Helm com deployments próprios e flags por ambiente.", en: "Scheduled-trigger UI and a Helm chart with dedicated deployments and per-environment flags." },
    ],
    differently: [
      { pt: "Escrever os testes de carga antes do agendador, para guiar o desenho com números desde o início.", en: "Write the load tests before the scheduler, so numbers guide the design from day one." },
      { pt: "Fechar o contrato de observabilidade (métricas e spans) junto com a primeira fase, não depois.", en: "Agree on the observability contract (metrics and spans) with the first phase, not after." },
    ],
  },
  {
    slug: "manager",
    name: { pt: "Manager", en: "Manager" },
    badge: "daily",
    oneLiner: {
      pt: "Finanças, metas e rotina num só app, com assistente no WhatsApp. Construído com um time de agentes de IA.",
      en: "Finances, goals and routines in one app, with a WhatsApp assistant. Built with a team of AI agents.",
    },
    metric: { pt: "4 bancos via Open Finance · 570+ testes automatizados", en: "4 banks via Open Finance · 570+ automated tests" },
    tags: ["Next.js", "Supabase", "Postgres + RLS", "Deno", "AI agents"],
    role: { pt: "Produto, design e engenharia (projeto pessoal)", en: "Product, design and engineering (personal project)" },
    period: { pt: "2026 – hoje", en: "2026 – present" },
    status: { pt: "Em uso diário", en: "Used daily" },
    // Repositório privado: contém dados financeiros reais nos documentos.
    links: [],
    problem: {
      pt: "Os dados existiam em quatro bancos, cartões, metas e rotinas, mas responder \"quanto posso gastar até o salário?\" exigia abrir vários apps, somar e lembrar de datas. O custo mental fazia as decisões serem adiadas. A promessa do Manager: não precisar pensar para saber como estou e o que fazer agora.",
      en: "The data lived in four banks, cards, goals and routines, but answering \"how much can I spend until payday?\" meant opening several apps, adding things up and remembering dates. The mental cost made decisions slip. Manager's promise: know where you stand and what to do now without thinking about it.",
    },
    constraints: [
      { pt: "Dados financeiros reais: segurança no banco, não no front.", en: "Real financial data: security in the database, not the frontend." },
      { pt: "Dinheiro nunca pode ser calculado por um modelo de linguagem.", en: "Money must never be computed by a language model." },
      { pt: "Um único desenvolvedor, com orçamento de créditos de IA limitado.", en: "A single developer with a limited AI budget." },
      { pt: "O app sugere; nada movimenta dinheiro sem o usuário confirmar.", en: "The app suggests; nothing moves money without the user confirming." },
    ],
    flow: [
      { pt: "Bancos (Open Finance)", en: "Banks (Open Finance)" },
      { pt: "Sync em Edge Functions", en: "Sync in Edge Functions" },
      { pt: "Postgres: RLS, RPCs e fila de decisões", en: "Postgres: RLS, RPCs and decision queue" },
      { pt: "PWA e WhatsApp com botões", en: "PWA and WhatsApp with buttons" },
    ],
    diagram: {
      cols: [
        { pt: "Fora do app", en: "Outside" },
        { pt: "Edge Functions", en: "Edge Functions" },
        { pt: "Postgres", en: "Postgres" },
        { pt: "App", en: "App" },
      ],
      nodes: [
        { id: "banks", col: 0, row: 0, kind: "external", label: { pt: "Bancos", en: "Banks" }, sub: { pt: "Open Finance via Pluggy", en: "Open Finance via Pluggy" } },
        { id: "wa", col: 0, row: 1.5, kind: "external", label: { pt: "WhatsApp", en: "WhatsApp" }, sub: { pt: "resumo e botões (Uazapi)", en: "digest and buttons (Uazapi)" } },
        { id: "sync", col: 1, row: 0, label: { pt: "pluggy-sync", en: "pluggy-sync" }, sub: { pt: "webhook e sincronização", en: "webhook and sync" } },
        { id: "notify", col: 1, row: 1, label: { pt: "notify", en: "notify" }, sub: { pt: "resumo, alertas e decisões", en: "digest, alerts and decisions" } },
        { id: "wh", col: 1, row: 2, label: { pt: "whatsapp-webhook", en: "whatsapp-webhook" }, sub: { pt: "cliques e comandos", en: "taps and commands" } },
        { id: "rpc", col: 2, row: 0, kind: "store", label: { pt: "RLS + RPCs", en: "RLS + RPCs" }, sub: { pt: "saldo, ciclo, orçamento", en: "balance, cycle, budget" } },
        { id: "queue", col: 2, row: 1, kind: "store", label: { pt: "Fila de decisões", en: "Decision queue" }, sub: { pt: "até 3, com recomendação", en: "up to 3, with a recommendation" } },
        { id: "cron", col: 2, row: 2, label: { pt: "pg_cron", en: "pg_cron" }, sub: { pt: "agenda sync e envios", en: "schedules sync and sends" } },
        { id: "pwa", col: 3, row: 0.5, label: { pt: "PWA (Next.js)", en: "PWA (Next.js)" }, sub: { pt: "Hoje, extrato, metas", en: "Today, statement, goals" } },
      ],
      edges: [
        { from: "banks", to: "sync", dashed: true },
        { from: "sync", to: "rpc" },
        { from: "rpc", to: "queue" },
        { from: "pwa", to: "rpc" },
        { from: "pwa", to: "queue" },
        { from: "cron", to: "notify", dashed: true },
        { from: "queue", to: "notify" },
        { from: "notify", to: "wa" },
        { from: "wa", to: "wh", dashed: true },
        { from: "wh", to: "queue" },
      ],
    },
    flowNote: {
      pt: "Os números saem do Postgres (SQL determinístico e testado). App e WhatsApp mostram a mesma fila de decisões e resolvem com um toque.",
      en: "Numbers come from Postgres (deterministic, tested SQL). The app and WhatsApp show the same decision queue and resolve it in one tap.",
    },
    decisions: [
      {
        decision: { pt: "Toda regra de dinheiro em SQL ou função pura testada; IA só explica e prioriza.", en: "Every money rule in SQL or a tested pure function; AI only explains and prioritizes." },
        rejected: { pt: "Deixar um LLM calcular saldos e sugestões.", en: "Letting an LLM compute balances and suggestions." },
        why: {
          pt: "Um número errado custa mais confiança do que qualquer bug visual. Lógica espelhada entre SQL e TypeScript é coberta por vetores de teste compartilhados.",
          en: "A wrong number costs more trust than any visual bug. Logic mirrored between SQL and TypeScript is covered by shared test vectors.",
        },
      },
      {
        decision: { pt: "Row Level Security em toda tabela e RPCs com search_path fixo.", en: "Row Level Security on every table and RPCs with a pinned search_path." },
        rejected: { pt: "Checagem de permissão no front ou numa API intermediária.", en: "Permission checks in the frontend or a middle API." },
        why: {
          pt: "Chaves públicas ficam no navegador; quem protege os dados é o banco. Testes SQL de integração rodam no remoto e sempre desfazem tudo.",
          en: "Public keys live in the browser; the database protects the data. SQL integration tests run against the remote and always roll back.",
        },
      },
      {
        decision: { pt: "Uma fila de decisões com até 3 itens, cada um com recomendação e botão.", en: "A decision queue of up to 3 items, each with a recommendation and a button." },
        rejected: { pt: "Dashboards e alertas soltos.", en: "Dashboards and scattered alerts." },
        why: {
          pt: "A métrica norte é decisões resolvidas com um toque. O mesmo clique funciona no app e no WhatsApp, e o dono vem do número, nunca da mensagem.",
          en: "The north-star metric is decisions resolved in one tap. The same click works in the app and on WhatsApp, and ownership comes from the phone number, never the message.",
        },
      },
    ],
    ai: {
      pt: "O Manager é construído por um time de 9 agentes de IA com papéis (produto, UX, back-end, front-end, QA, segurança, dados financeiros, release), cada um com modelo e esforço definidos por risco. Toda funcionalidade passa por história com critérios de aceite, aprovação humana antes de construir, testes, revisão de segurança e uma segunda aprovação antes de publicar. Os agentes aceleram; as decisões são minhas. A operação também é delegada: o CI roda as quatro checagens em todo pull request, um agente agendado confere a saúde do sistema toda semana (sincronização bancária, cron, envios de WhatsApp, logs) e outro analisa o uso real a cada ciclo para propor o backlog.",
      en: "Manager is built by a team of 9 AI agents with roles (product, UX, backend, frontend, QA, security, financial data, release), each with a model and effort level set by risk. Every feature goes through a story with acceptance criteria, human approval before building, tests, a security review and a second approval before shipping. Agents speed things up; I make the decisions. Operations are delegated too: CI runs the four checks on every pull request, a scheduled agent checks system health every week (bank sync, cron, WhatsApp sends, logs) and another one analyzes real usage every cycle to propose the backlog.",
    },
    results: [
      { pt: "570+ testes automatizados, mais testes SQL de integração e vetores espelhados SQL ⇄ TypeScript.", en: "570+ automated tests, plus SQL integration tests and mirrored SQL ⇄ TypeScript vectors." },
      { pt: "Resumo da manhã no WhatsApp com botões que resolvem decisões pela mesma RPC do app.", en: "Morning WhatsApp digest with buttons that resolve decisions through the same RPC as the app." },
      { pt: "Categorizador que aprende: corrigir uma vez cria a regra para as próximas.", en: "A categorizer that learns: correct once and it creates the rule for next time." },
      {
        pt: "Na primeira execução, a rotina de saúde achou uma queda do provedor de WhatsApp que o app não mostrava; a função de envio passou a registrar falhas em vez de responder sucesso.",
        en: "On its first run, the health routine found a WhatsApp provider outage the app did not show; the send function now records failures instead of reporting success.",
      },
    ],
    differently: [
      { pt: "Instrumentar eventos de uso desde o primeiro dia, para decidir o backlog por comportamento real.", en: "Instrument usage events from day one, so real behavior drives the backlog." },
      { pt: "Limitar o trabalho em andamento antes, não depois de sentir o custo de paralelizar agentes.", en: "Cap work in progress early, not after feeling the cost of parallel agents." },
    ],
  },
  {
    slug: "guerra-de-clusters",
    name: { pt: "Guerra de Clusters", en: "Guerra de Clusters" },
    badge: "live",
    oneLiner: {
      pt: "Cabo de guerra multiplayer ao vivo, 100% serverless na AWS, jogado pelo público pelo celular num evento.",
      en: "A live multiplayer tug-of-war, 100% serverless on AWS, played by the audience on their phones at an event.",
    },
    metric: { pt: "Dimensionado para 150 celulares · custo de centavos", en: "Sized for 150 phones · costs cents" },
    tags: ["Lambda", "API Gateway", "DynamoDB", "CloudFront", "S3"],
    role: { pt: "Tech Lead do Core Team do AWS Student Builder Group da UNDB", en: "Tech Lead, AWS Student Builder Group at UNDB core team" },
    period: { pt: "out–nov/2026", en: "Oct–Nov 2026" },
    status: { pt: "Jogado ao vivo em 04/11/2026", en: "Played live on Nov 4, 2026" },
    links: [{ label: "GitHub", href: "https://github.com/eliseu01/guerra-de-clusters" }],
    problem: {
      pt: "O primeiro evento do AWS Student Builder Group da UNDB precisava mostrar, em poucos minutos e na prática, o que é serverless. A resposta foi um jogo: duas equipes (Laranja Lambda × Verde DynamoDB) disputam 45 segundos tocando no celular, com o placar no telão.",
      en: "The first AWS Student Builder Group at UNDB event needed to show, in a few minutes and hands-on, what serverless means. The answer was a game: two teams (Orange Lambda × Green DynamoDB) tap their phones for 45 seconds, with the score on the big screen.",
    },
    constraints: [
      { pt: "Uma chance só: o jogo roda ao vivo, no palco, com o público.", en: "One shot: the game runs live, on stage, with the audience." },
      { pt: "Nenhum servidor ligado por hora e orçamento com alerta antes do primeiro deploy.", en: "No hourly servers, and a budget alert in place before the first deploy." },
      { pt: "HTTPS no celular sem configuração, entrando por QR code.", en: "HTTPS on any phone with zero setup, joined through a QR code." },
    ],
    flow: [
      { pt: "Celular, telão e admin", en: "Phone, big screen and admin" },
      { pt: "CloudFront (S3 + /api)", en: "CloudFront (S3 + /api)" },
      { pt: "API Gateway", en: "API Gateway" },
      { pt: "Lambda", en: "Lambda" },
      { pt: "DynamoDB on-demand", en: "DynamoDB on-demand" },
    ],
    diagram: {
      cols: [
        { pt: "Público", en: "Audience" },
        { pt: "Borda", en: "Edge" },
        { pt: "Origens", en: "Origins" },
        { pt: "Computação", en: "Compute" },
        { pt: "Dados", en: "Data" },
      ],
      nodes: [
        { id: "phone", col: 0, row: 0, kind: "external", label: { pt: "Celulares", en: "Phones" }, sub: { pt: "toques em lote, 1 req/s", en: "batched taps, 1 req/s" } },
        { id: "screen", col: 0, row: 1, kind: "external", label: { pt: "Telão", en: "Big screen" }, sub: { pt: "placar ao vivo", en: "live score" } },
        { id: "admin", col: 0, row: 2, kind: "external", label: { pt: "Admin", en: "Admin" }, sub: { pt: "conduz a partida", en: "runs the match" } },
        { id: "cf", col: 1, row: 1, label: { pt: "CloudFront", en: "CloudFront" }, sub: { pt: "um endereço, HTTPS, sem CORS", en: "one address, HTTPS, no CORS" } },
        { id: "s3", col: 2, row: 0.5, kind: "store", label: { pt: "S3", en: "S3" }, sub: { pt: "páginas estáticas", en: "static pages" } },
        { id: "api", col: 2, row: 1.5, label: { pt: "API Gateway", en: "API Gateway" }, sub: { pt: "rotas /api", en: "/api routes" } },
        { id: "lambda", col: 3, row: 1.5, label: { pt: "Lambda", en: "Lambda" }, sub: { pt: "jogo, antitrapaça, relógio", en: "game, anti-cheat, clock" } },
        { id: "ddb", col: 4, row: 1.5, kind: "store", label: { pt: "DynamoDB", en: "DynamoDB" }, sub: { pt: "on-demand", en: "on-demand" } },
      ],
      edges: [
        { from: "phone", to: "cf" },
        { from: "screen", to: "cf" },
        { from: "admin", to: "cf" },
        { from: "cf", to: "s3" },
        { from: "cf", to: "api" },
        { from: "api", to: "lambda" },
        { from: "lambda", to: "ddb" },
      ],
    },
    flowNote: {
      pt: "CloudFront com duas origens deixa páginas e API no mesmo endereço: HTTPS e sem CORS. Cada peça corresponde a uma \"caixinha\" da aula: armazenamento, serverless e banco.",
      en: "CloudFront with two origins serves pages and API from one address: HTTPS and no CORS. Each piece maps to a box from class: storage, serverless and database.",
    },
    shots: {
      items: [
        {
          src: guerraTelao,
          alt: {
            pt: "Telão do jogo: Laranja Lambda com 3.412 toques e 74 jogadores, Verde DynamoDB com 2.987 e 71, a corda no meio e 24 segundos restantes.",
            en: "Big screen: Orange Lambda with 3,412 taps and 74 players, Green DynamoDB with 2,987 and 71, the rope in the middle and 24 seconds left.",
          },
        },
        {
          src: guerraCelular,
          phone: true,
          alt: {
            pt: "Tela do celular de um jogador da equipe laranja: contagem regressiva e um botão grande escrito PUXA!",
            en: "A player's phone on the orange team: countdown and a big PUXA! (pull) button.",
          },
        },
      ],
      caption: {
        pt: "Telão e celular, com o código do jogo. A infraestrutura do evento já foi desligada, então a rodada foi simulada localmente para estas capturas.",
        en: "Big screen and phone, running the game's code. The event infrastructure has been torn down, so the round was simulated locally for these captures.",
      },
    },
    decisions: [
      {
        decision: { pt: "Polling com toques enviados em lote (1 requisição por segundo por celular).", en: "Polling, with taps sent in batches (1 request per second per phone)." },
        rejected: { pt: "WebSocket.", en: "WebSockets." },
        why: {
          pt: "Mais simples de operar e de explicar no palco. Em lote, 150 celulares geram cerca de 150 escritas por segundo por equipe, bem abaixo do limite de um item do DynamoDB.",
          en: "Simpler to run and to explain on stage. Batched, 150 phones produce about 150 writes per second per team, well under a single DynamoDB item's limit.",
        },
      },
      {
        decision: { pt: "Antitrapaça por jogador dentro da Lambda.", en: "Per-player anti-cheat inside the Lambda." },
        rejected: { pt: "WAF com limite por cliente.", en: "A WAF with per-client limits." },
        why: {
          pt: "HTTP API não limita por cliente e o WAF tem custo mensal. Regras simples (teto de toques por lote, intervalo mínimo) resolvem sem custo fixo.",
          en: "HTTP APIs don't rate-limit per client and a WAF has a monthly cost. Simple rules (max taps per batch, minimum interval) solve it with no fixed cost.",
        },
      },
      {
        decision: { pt: "Relógio do servidor como referência da contagem.", en: "The server clock drives the countdown." },
        rejected: { pt: "Confiar no relógio de cada celular.", en: "Trusting each phone's clock." },
        why: {
          pt: "O cliente calcula o tempo restante com o horário do servidor, corrigindo a diferença de relógio de cada aparelho. Todo mundo termina junto.",
          en: "Clients compute the time left from the server's clock, correcting each device's drift. Everyone finishes together.",
        },
      },
    ],
    ai: {
      pt: "O projeto foi planejado e construído com Claude Code a partir de documentos de contexto, escopo, arquitetura e critérios de aceite escritos antes do código. Um script de carga simula os celulares e mede perda, erros e latência antes do evento.",
      en: "The project was planned and built with Claude Code from context, scope, architecture and acceptance documents written before any code. A load script simulates the phones and measures loss, errors and latency before the event.",
    },
    results: [
      { pt: "Jogado ao vivo pelo público no primeiro evento do grupo.", en: "Played live by the audience at the group's first event." },
      { pt: "\"Quantos servidores ligamos? Nenhum. Quanto custou? Centavos.\"", en: "\"How many servers did we run? None. What did it cost? Cents.\"" },
      { pt: "Pilhas separadas de teste e de evento, com orçamento e alertas próprios.", en: "Separate test and event stacks, each with its own budget and alerts." },
    ],
    differently: [
      { pt: "Ensaiar com o público real mais cedo: o palco mostra problemas que o teste de carga não mostra.", en: "Rehearse with a real audience earlier: the stage surfaces issues load tests don't." },
    ],
  },
  {
    slug: "dashboard-varejo",
    name: { pt: "Dashboard de previsão de vendas", en: "Sales forecast dashboard" },
    badge: "award",
    oneLiner: {
      pt: "Painel de BI que transforma dados brutos de vendas em decisões para o gerente. Vencedor do desafio Pulse × Supermercado Mateus.",
      en: "A BI dashboard that turns raw sales data into decisions for a store manager. Winner of the Pulse × Supermercado Mateus challenge.",
    },
    metric: { pt: "1º lugar no desafio", en: "1st place in the challenge" },
    tags: ["React", "Vite", "TypeScript", "ApexCharts", "Python"],
    role: { pt: "Desenvolvimento do front-end e da visualização (equipe)", en: "Frontend and data visualization (team)" },
    period: { pt: "2025", en: "2025" },
    status: { pt: "Premiado · demo no ar", en: "Award-winning · live demo" },
    links: [
      { label: "Demo", href: "https://pulseminds.vercel.app" },
      { label: "GitHub", href: "https://github.com/eliseu01/dashboard" },
    ],
    problem: {
      pt: "No desafio proposto pela Pulse com o Supermercado Mateus, o gerente de vendas precisava sair de planilhas brutas para uma visão clara de faturamento, metas, vendas e desempenho por produto, para decidir mais rápido.",
      en: "In the challenge set by Pulse with Supermercado Mateus, the sales manager needed to go from raw spreadsheets to a clear view of revenue, goals, sales and product performance, to decide faster.",
    },
    constraints: [
      { pt: "Prazo de desafio e equipe pequena.", en: "Challenge deadline and a small team." },
      { pt: "Muitos dados para renderizar sem travar a interface.", en: "Large datasets to render without freezing the UI." },
    ],
    flow: [
      { pt: "Dados de vendas", en: "Sales data" },
      { pt: "Previsão e KPIs (Python)", en: "Forecast and KPIs (Python)" },
      { pt: "API", en: "API" },
      { pt: "Dashboard React + ApexCharts", en: "React + ApexCharts dashboard" },
    ],
    diagram: {
      cols: [
        { pt: "Dados", en: "Data" },
        { pt: "Análise", en: "Analysis" },
        { pt: "Serviço", en: "Service" },
        { pt: "Interface", en: "Interface" },
        { pt: "Decisão", en: "Decision" },
      ],
      nodes: [
        { id: "sales", col: 0, row: 0, kind: "store", label: { pt: "Vendas", en: "Sales" }, sub: { pt: "planilhas brutas do desafio", en: "raw challenge spreadsheets" } },
        { id: "py", col: 1, row: 0, label: { pt: "Python", en: "Python" }, sub: { pt: "previsão e KPIs", en: "forecast and KPIs" } },
        { id: "api", col: 2, row: 0, label: { pt: "API", en: "API" }, sub: { pt: "entrega os resultados", en: "serves the results" } },
        { id: "ui", col: 3, row: 0, label: { pt: "Dashboard", en: "Dashboard" }, sub: { pt: "React + ApexCharts", en: "React + ApexCharts" } },
        { id: "mgr", col: 4, row: 0, kind: "external", label: { pt: "Gerente", en: "Manager" }, sub: { pt: "faturamento, metas, produtos", en: "revenue, goals, products" } },
      ],
      edges: [
        { from: "sales", to: "py" },
        { from: "py", to: "api" },
        { from: "api", to: "ui" },
        { from: "ui", to: "mgr" },
      ],
    },
    flowNote: {
      pt: "O front consome uma API alimentada pelo modelo de previsão e pelos KPIs calculados em Python.",
      en: "The frontend consumes an API fed by the forecast model and KPIs computed in Python.",
    },
    shots: {
      items: [
        {
          src: dashboardVisaoGeral,
          alt: {
            pt: "Visão geral do dashboard: 96,3% de atendimento médio em 90 dias, previsão total de 12.204 kg, vendas de 12.123 kg e 17,2 kg estragados.",
            en: "Dashboard overview: 96.3% average fulfillment over 90 days, 12,204 kg forecast, 12,123 kg sold and 17.2 kg spoiled.",
          },
        },
        {
          src: dashboardGrafico,
          alt: {
            pt: "Gráfico de linhas comparando a previsão (azul, estável perto de 135 kg/dia) com as vendas realizadas (amarelo, oscilando entre 80 e 195 kg/dia) de 24/06 a 19/09.",
            en: "Line chart comparing the forecast (blue, steady around 135 kg/day) with actual sales (yellow, swinging between 80 and 195 kg/day) from Jun 24 to Sep 19.",
          },
        },
      ],
      caption: {
        pt: "Capturas da demo pública: visão geral e previsão × vendas dos últimos 90 dias.",
        en: "Captures from the public demo: overview and forecast × sales over the last 90 days.",
      },
    },
    decisions: [
      {
        decision: { pt: "TypeScript em todo o front.", en: "TypeScript across the frontend." },
        rejected: { pt: "JavaScript sem tipos.", en: "Untyped JavaScript." },
        why: {
          pt: "Num app guiado por dados, tipar as estruturas que chegam da API reduziu erros em tempo de execução e deixou o código mais fácil de manter.",
          en: "In a data-driven app, typing the structures coming from the API cut runtime errors and kept the code maintainable.",
        },
      },
      {
        decision: { pt: "Vite + React com ApexCharts.", en: "Vite + React with ApexCharts." },
        rejected: { pt: "Ferramenta de BI pronta.", en: "An off-the-shelf BI tool." },
        why: {
          pt: "Interatividade e identidade visual próprias, com iteração rápida nos gráficos durante o desafio.",
          en: "Custom interactivity and visual identity, with fast iteration on charts during the challenge.",
        },
      },
    ],
    ai: {
      pt: "Projeto anterior à minha adoção de agentes de IA no fluxo de desenvolvimento.",
      en: "This project predates my use of AI agents in the development workflow.",
    },
    results: [
      { pt: "Projeto vencedor, reconhecido pela completude, competência técnica e abordagem.", en: "Winning project, recognized for completeness, technical skill and approach." },
      { pt: "Demo pública no ar.", en: "Public demo online." },
    ],
    differently: [
      { pt: "Separar melhor dados de apresentação e escrever testes para os cálculos dos KPIs.", en: "Separate data from presentation more cleanly and test the KPI calculations." },
    ],
  },
];

// "Outros projetos" vem do GitHub: todo repositório público com o tópico "portfolio" entra sozinho
// (scripts/sync-github.mjs gera github-repos.json; o workflow semanal abre um PR quando muda).
// Aqui ficam só as descrições bilíngues escritas à mão; sem uma, vale a descrição do GitHub nos dois idiomas.
const moreProjectDesc: Record<string, T> = {
  "dotnet-estudo": { pt: "Worker em C# que sincroniza uma API externa com o Postgres via EF Core.", en: "C# worker that syncs an external API into Postgres with EF Core." },
  "work-up-connect": { pt: "Aplicação web em React, TypeScript e Tailwind.", en: "Web app in React, TypeScript and Tailwind." },
  house_price_prediction: { pt: "Previsão de preços de imóveis com machine learning.", en: "House price prediction with machine learning." },
  extracao_de_dados: { pt: "Extração e visualização de dados financeiros em Python.", en: "Financial data extraction and visualization in Python." },
};

// Repositórios que já têm estudo de caso (ou que são este site) não se repetem na lista.
const featured = new Set([...projects.flatMap((p) => p.links.map((l) => l.href)), `${site.github}/portifolio`]);

export const moreProjects: { name: string; href: string; desc: T; tags: string[] }[] = githubRepos
  .filter((r) => !featured.has(r.url))
  .map((r) => ({
    name: r.name,
    href: r.url,
    desc: moreProjectDesc[r.name] ?? { pt: r.description, en: r.description },
    tags: r.topics,
  }));

export interface Job {
  org: string;
  href?: string;
  role: T;
  period: T;
  body: T;
  tags: string[];
}

export const experience: Job[] = [
  {
    org: "Mercado Eletrônico",
    href: "https://www.me.com.br",
    role: { pt: "Desenvolvedor de software", en: "Software developer" },
    period: { pt: "2026 – hoje", en: "2026 – present" },
    body: {
      pt: "Plataforma B2B de procurement. Trabalho em integrações entre a plataforma e ERPs: conector agendado num iPaaS, microsserviços .NET com Clean Architecture e CQRS, consumidores Kafka idempotentes, cargas de dados em massa (do assistente de importação ao back-end) e automação de catálogo de serviços em dezenas de repositórios com agentes de IA.",
      en: "B2B procurement platform. I work on integrations between the platform and ERPs: a scheduled connector in an iPaaS, .NET microservices with Clean Architecture and CQRS, idempotent Kafka consumers, bulk data loads (from the import wizard to the backend) and service-catalog automation across dozens of repositories with AI agents.",
    },
    tags: [".NET", "Kafka", "RabbitMQ", "MongoDB", "Keycloak", "Vue/Nuxt", "Kubernetes", "OpenTelemetry"],
  },
  {
    org: "AWS Student Builder Group at UNDB",
    role: { pt: "Tech Lead do Core Team", en: "Tech Lead, core team" },
    period: { pt: "2026", en: "2026" },
    body: {
      pt: "Liderança técnica da comunidade: desenhei e construí o jogo serverless do primeiro evento e apoio projetos práticos de cloud com os estudantes.",
      en: "Technical lead for the community: designed and built the serverless game for the first event and support hands-on cloud projects with students.",
    },
    tags: ["AWS", "Serverless", "Community"],
  },
  {
    org: "Hackathons e desafios",
    role: { pt: "Participante", en: "Participant" },
    period: { pt: "2025", en: "2025" },
    body: {
      pt: "Vencedor do desafio Pulse × Supermercado Mateus (Jovem Tech) com o dashboard de previsão de vendas. Hackathon Trilhas Inova 2025 com o projeto A.R.G.O.",
      en: "Won the Pulse × Supermercado Mateus challenge (Jovem Tech) with the sales forecast dashboard. Trilhas Inova 2025 hackathon with project A.R.G.O.",
    },
    tags: ["Data", "BI", "Front-end"],
  },
  {
    org: "Engenharia de Software",
    role: { pt: "Graduação", en: "Bachelor's degree" },
    period: { pt: "em andamento", en: "in progress" },
    body: { pt: "São Luís (MA).", en: "São Luís, Brazil." },
    tags: [],
  },
];

export const aiSection = {
  title: { pt: "Como eu uso IA", en: "How I use AI" },
  body: {
    pt: "Uso IA para acelerar, não para decidir. No Manager, um time de 9 agentes trabalha com papéis, critérios de aceite e testes, com o modelo de cada um escolhido pelo risco. Toda mudança passa por checagens automáticas e revisão humana antes de ir ao ar. Dinheiro e regras de negócio são calculados de forma determinística; o texto gerado por IA só explica os números. No trabalho, uso Claude Code com skills próprias e o MCP do GitLab para investigar bugs, revisar código e automatizar mudanças repetitivas em lote. O trabalho recorrente também é delegado: agentes agendados checam a saúde do Manager e analisam o uso, e robôs no GitHub Actions mantêm este portfólio e meu perfil atualizados abrindo pull requests que eu reviso.",
    en: "I use AI to go faster, not to decide. In Manager, a team of 9 agents works with roles, acceptance criteria and tests, each one's model chosen by risk. Every change passes automated checks and human review before shipping. Money and business rules are computed deterministically; AI-generated text only explains the numbers. At work I use Claude Code with custom skills and the GitLab MCP to investigate bugs, review code and automate repetitive changes in batches. Recurring work is delegated too: scheduled agents check Manager's health and analyze usage, and GitHub Actions bots keep this portfolio and my profile up to date by opening pull requests I review.",
  },
  points: [
    { pt: "Especificação antes do código", en: "Spec before code" },
    { pt: "Processo proporcional ao risco", en: "Process proportional to risk" },
    { pt: "Números determinísticos e testados", en: "Deterministic, tested numbers" },
    { pt: "Humano aprova o que vai ao ar", en: "A human approves what ships" },
  ],
} satisfies { title: T; body: T; points: T[] };

export const now = {
  items: [
    {
      pt: "No trabalho: levando o conector agendado de ERPs do primeiro ambiente para produção.",
      en: "At work: taking the scheduled ERP connector from the first environment to production.",
    },
    {
      pt: "No Manager: levando os cofrinhos para a fila de decisões (cobrir a fatura do cartão com a reserva) e delegando a operação a agentes agendados.",
      en: "In Manager: bringing savings pots into the decision queue (cover the card bill from savings) and handing operations to scheduled agents.",
    },
    {
      pt: "Na comunidade: próximos projetos práticos do AWS Student Builder Group da UNDB.",
      en: "In the community: the next hands-on projects at the AWS Student Builder Group at UNDB.",
    },
  ] satisfies T[],
};

export const stack = [
  ".NET / C#", "TypeScript", "Node.js", "Vue / Nuxt", "React / Next.js", "Astro",
  "Kafka", "RabbitMQ", "MongoDB", "PostgreSQL", "SQL Server", "Redis",
  "Keycloak / OIDC", "Docker", "Kubernetes / Helm", "ArgoCD", "AWS", "Supabase",
  "OpenTelemetry", "Grafana", "Python", "Claude Code + MCP",
];

export const contact = {
  title: { pt: "Vamos conversar", en: "Let's talk" },
  body: {
    pt: "Quer conversar sobre uma vaga, um projeto ou IA aplicada? O caminho mais rápido é o LinkedIn.",
    en: "Want to talk about a role, a project or applied AI? LinkedIn is the fastest way to reach me.",
  },
} satisfies Record<string, T>;

export const paths = {
  home: { pt: "/", en: "/en" },
  project: (lang: Lang, slug: string) => (lang === "pt" ? `/projetos/${slug}` : `/en/projects/${slug}`),
};
