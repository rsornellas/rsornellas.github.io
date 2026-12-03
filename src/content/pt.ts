import type { Content } from "./types";

export const pt: Content = {
  meta: {
    title: "Raphael Ornellas · Tech Lead & Full Stack",
    description:
      "Tech Lead e desenvolvedor Full Stack com ~9 anos em fintech, open banking, e-commerce e plataformas B2B. TypeScript, Node.js, NestJS, React, Next.js e AWS.",
  },
  nav: { about: "Sobre", work: "Projetos", experience: "Experiência", lab: "Lab", contact: "Contato" },
  preloader: "Carregando",
  hero: {
    hello: "Olá, eu sou",
    role: "Tech Lead · Full Stack",
    tagline:
      "Construo produtos financeiros e plataformas B2B de ponta a ponta: do banco de dados ao pixel, do deploy ao treinamento do cliente.",
    location: "Florianópolis, SC · remoto",
    ctaCv: "Baixar CV",
    ctaWork: "Ver projetos",
    scroll: "Role",
    available: "Aberto a novas oportunidades",
  },
  services: {
    kicker: "O que eu faço",
    title: "Do problema de negócio ao deploy",
    subtitle: "Seis frentes em que entrego com mão na massa e liderança.",
    items: [
      {
        icon: "R$",
        title: "Produtos fintech",
        text: "Antecipação de recebíveis, tabelas de taxa, pro rata diário, limites e fluxo de caixa previsto.",
      },
      {
        icon: "⇄",
        title: "Integrações e ERP",
        text: "Integrações com 50+ bancos, ERPs e arquivos EDI validados byte a byte com arquivo real.",
      },
      {
        icon: "λ",
        title: "AWS & serverless",
        text: "Lambda, Step Functions, SQS e SNS, Kubernetes (EKS) e ArgoCD. Mensageria e outbox sem evento duplicado.",
      },
      {
        icon: "</>",
        title: "Frontend React & Next.js",
        text: "Interfaces rápidas e testadas em Next.js e React, com SSR, Core Web Vitals e Design System.",
      },
      {
        icon: "◎",
        title: "Liderança técnica",
        text: "Liderei 10 devs por 4 anos, conduzi 50+ entrevistas e documento a arquitetura em ADRs.",
      },
      {
        icon: "✦",
        title: "Engenharia com IA",
        text: "Claude Code, Cursor e specs (OpenSpec) no dia a dia, com testes como rede de segurança.",
      },
    ],
  },
  manifesto: {
    kicker: "Sobre",
    text: "Sou Tech Lead com experiência em fintech, open banking e plataformas B2B. Trabalho de forma forward deployed: fico perto da TI do cliente, levo a dor da operação direto para o backlog e desenho as integrações com o ERP. Gosto de ownership de ponta a ponta, decisões documentadas e testes que bloqueiam deploy quebrado.",
  },
  stats: {
    kicker: "Em números",
    title: "Resultados que dá para contar",
    items: [
      { value: 9, prefix: "~", label: "anos construindo software", highlight: true },
      { value: 100, prefix: "R$ ", suffix: " mi", label: "em antecipações na plataforma que lidero" },
      { value: 2000, prefix: "~", label: "usuários do cliente na plataforma" },
      { value: 50, suffix: "+", label: "bancos e parceiros integrados" },
      { value: 10, label: "devs liderados por 4 anos" },
      { value: 50, suffix: "+", label: "entrevistas técnicas conduzidas" },
      { value: 80, suffix: "+", label: "ADRs de arquitetura" },
      { value: 1300, suffix: "+", label: "commits em 9 repositórios em 2026" },
    ],
  },
  experience: {
    kicker: "Trajetória",
    title: "Experiência",
    hint: "Role para navegar →",
    jobs: [
      {
        company: "Instivo",
        role: "Tech Lead",
        period: "02/2026 — atual",
        blurb: "Plataforma B2B que conecta grandes varejistas a seus fornecedores.",
        highlights: [
          "Tech Lead e principal engenheiro de 3 produtos: Agenda Financeira, Portal de Pedidos e Portal de Antecipação.",
          "Portal de Antecipação em produção para uma grande rede varejista, com liquidação automática via ERP.",
          "SSO usado por 5 produtos, 952 testes no backend e 50 contract tests de OpenAPI no CI.",
        ],
        stack: ["NestJS", "PostgreSQL", "Next.js", "EKS", "ArgoCD"],
      },
      {
        company: "Natural Extremo",
        role: "Head de Tecnologia",
        period: "10/2024 — 02/2026",
        blurb: "E-commerce de experiências de aventura com reserva por hora marcada.",
        highlights: [
          "Novo e-commerce em Next.js 15 e React 19 com 129 testes e Lighthouse 98 de performance.",
          "Vouchers: 486 vendidos e cerca de R$ 205 mil em venda antecipada.",
          "Automações de receita e reputação: de 57 para 305 avaliações no Google, nota 5,0.",
        ],
        stack: ["Next.js", "Lambda", "Step Functions", "Pagar.me", "Rails"],
      },
      {
        company: "Franq Openbank",
        role: "Tech Lead · Full Stack",
        period: "10/2019 — 09/2024",
        blurb: "Fintech de open banking integrada a bancos, fintechs e CRMs.",
        highlights: [
          "Primeiro programador do time: iniciei os produtos da empresa em Vue.js.",
          "Liderei 10 devs por 4 anos e a integração com 50+ bancos e parceiros em AWS serverless.",
          "50+ entrevistas, 10+ contratações e mentoria de novos líderes técnicos.",
        ],
        stack: ["Vue", "Nuxt", "React", "Node.js", "AWS"],
      },
      {
        company: "SaveLivez",
        role: "Desenvolvedor Full Stack",
        period: "09/2019 — 07/2022",
        blurb: "Data science para hospitais e bancos de sangue.",
        highlights: [
          "Liderei o frontend em Vue.js 3 com uma equipe de 3 pessoas.",
          "Na pandemia, crawlers de ocupação de leitos e um chatbot de triagem.",
        ],
        stack: ["Vue 3", "Lambda", "DynamoDB", "PostgreSQL"],
      },
      {
        company: "Sirius App",
        role: "Mobile Developer",
        period: "07/2020 — 01/2021",
        blurb: "App mobile, em paralelo à Franq.",
        highlights: ["Desenvolvimento mobile com React Native."],
        stack: ["React Native", "Expo"],
      },
      {
        company: "Reviewr",
        role: "Frontend → Full Stack",
        period: "12/2017 — 08/2019",
        blurb: "Inteligência de reviews de clientes em escala.",
        highlights: [
          "Migrei de Angular para Vue.js com Web Components: relatórios de 10 s para instantâneo.",
          "Crawlers serverless com Lambda, Step Functions e Puppeteer.",
        ],
        stack: ["Vue", "Node.js", "Lambda", "SQS"],
      },
    ],
  },
  cases: {
    kicker: "Projetos",
    title: "Trabalhos selecionados",
    subtitle: "Problema, solução e resultado. Só número verificado.",
    filters: { all: "Todos", fintech: "Fintech", ecommerce: "E-commerce", platform: "Plataforma" },
    labels: { problem: "Problema", solution: "Solução", result: "Resultado", open: "Ver case", close: "Fechar" },
    items: [
      {
        id: "antecipacao",
        category: "fintech",
        company: "Instivo",
        year: "2026",
        title: "Portal de Antecipação de Recebíveis",
        metric: "R$ 0,01",
        metricLabel: "conciliação de taxa ao centavo",
        problem:
          "Fornecedores de uma grande rede varejista precisavam antecipar recebíveis com tabelas de taxa, pro rata diário e limites por rede, tudo conciliado com o ERP do cliente.",
        solution:
          "Aprovação e liquidação automáticas a partir do ERP, Transactional Outbox multi-pod (SKIP LOCKED, backoff), arquivo bancário EDI validado por 14 testes byte a byte e 50 contract tests de OpenAPI bloqueando deploy.",
        result:
          "Em produção desde 16/11/2026, substituindo a solução de um fornecedor estabelecido. Trabalho forward deployed, junto da TI do cliente.",
        stack: ["NestJS", "PostgreSQL", "SQS", "Next.js", "EKS"],
      },
      {
        id: "sso",
        category: "platform",
        company: "Instivo",
        year: "2026",
        title: "Identidade multiproduto (SSO)",
        metric: "5",
        metricLabel: "produtos num único login",
        problem:
          "Cada produto novo precisava de login, permissões por empresa e loja e aceite de termos, sem duplicar autenticação.",
        solution:
          "SSO com OAuth2 + PKCE, JWT RS256 com JWKS, acesso por produto, empresa e loja e termos versionados. Decisões registradas em ADRs.",
        result: "Base de identidade de 5 produtos, com 31 modelos e mais de 80 ADRs documentando a arquitetura.",
        stack: ["OAuth2", "PKCE", "JWT/JWKS", "NestJS", "Prisma"],
      },
      {
        id: "bancos",
        category: "fintech",
        company: "Franq",
        year: "2020—2024",
        title: "Integração com 50+ bancos",
        metric: "50+",
        metricLabel: "bancos e parceiros",
        problem:
          "Uma plataforma de open banking precisava falar com dezenas de bancos, fintechs e CRMs, cada um com seu contrato e suas falhas.",
        solution:
          "Liderei, com mão na massa, integrações serverless em AWS (Lambda, Step Functions, SQS), com monitoramento proativo em CloudWatch e SNS.",
        result: "Mais de 50 integrações em produção, com um time de 10 devs liderado em parceria com o CTO.",
        stack: ["Lambda", "Step Functions", "SQS", "Node.js", "Django"],
      },
      {
        id: "ecommerce",
        category: "ecommerce",
        company: "Natural Extremo",
        year: "2025",
        title: "Novo e-commerce de aventura",
        metric: "98",
        metricLabel: "de performance no Lighthouse",
        problem:
          "O e-commerce legado de reservas por hora marcada precisava dar lugar a um site próprio, rápido e testado.",
        solution:
          "Site novo em Next.js 15 e React 19 com SSR, checkout multi-etapas em PIX e cartão, calendário de disponibilidade e prevenção de reserva duplicada.",
        result: "129 testes automatizados, Lighthouse 98/96/100/91 e 132 commits em cerca de 2 meses.",
        stack: ["Next.js 15", "React 19", "Vitest", "Playwright", "Vercel"],
      },
      {
        id: "vouchers",
        category: "ecommerce",
        company: "Natural Extremo",
        year: "2025",
        title: "Vouchers: receita antecipada",
        metric: "R$ 205 mil",
        metricLabel: "em venda antecipada",
        problem: "A empresa queria antecipar receita e vender experiências sem data marcada. A ideia nasceu num hackathon.",
        solution: "Vouchers sem data com pagamento via Pagar.me e fluxo pós-pagamento orquestrado em Step Functions.",
        result: "486 vouchers vendidos, cerca de R$ 205 mil antecipados.",
        stack: ["Pagar.me", "Step Functions", "Lambda", "Next.js"],
      },
      {
        id: "automacoes",
        category: "ecommerce",
        company: "Natural Extremo",
        year: "2025",
        title: "Automações de receita e reputação",
        metric: "57 → 305",
        metricLabel: "avaliações no Google, nota 5,0",
        problem: "Compras iniciadas e não concluídas se perdiam, e poucas pessoas avaliavam a experiência no Google.",
        solution:
          "Carrinho abandonado (N8N, depois Lambda com cron diário e e-mail via SendPulse) e convite automático de avaliação pós-experiência.",
        result: "781 e-mails geraram 22 pedidos e R$ 13,6 mil em 2 meses. Duas unidades foram de 57 para 305 avaliações.",
        stack: ["Lambda", "N8N", "SendPulse", "Google Chat"],
      },
    ],
  },
  lab: {
    kicker: "Lab",
    title: "Projetos pessoais",
    subtitle: "Onde testo ideias e stack nova fora do expediente.",
    private: "privado",
    items: [
      {
        name: "encontreseuguia.com.br",
        tag: "Produto no ar",
        description:
          "Diretório público de guias de turismo com SEO programático, PPR, full-text search no Postgres e i18n em 3 idiomas.",
        metric: "44 mil+ perfis",
        href: "https://encontreseuguia.com.br",
        stack: ["Next.js 16", "Supabase", "next-intl"],
      },
      {
        name: "cadastur-to-csv",
        tag: "Open source",
        description: "Extrator em Go da API pública do CADASTUR, com paginação, filtros e normalização de dados.",
        metric: "⭐ 9 no GitHub",
        href: "https://github.com/rsornellas/cadastur-to-csv",
        stack: ["Go"],
      },
      {
        name: "Strikeflow",
        tag: "IA + finanças",
        description:
          "App de opções da B3 com Black-Scholes, gregas e volatilidade implícita. Agentes de IA geram análises com guardrails.",
        metric: "~221 testes",
        stack: ["Next.js", "Drizzle", "Claude Code"],
      },
      {
        name: "Crawler de dados abertos",
        tag: "Dados",
        description: "100 workers concorrentes, retries e retomada, com remoção de dados pessoais antes de exportar.",
        metric: "~125 mil registros",
        stack: ["Node.js", "undici"],
      },
    ],
  },
  ai: {
    kicker: "Como eu trabalho",
    title: "Engenharia assistida por IA",
    text: "Uso agentes como parte do fluxo, não como atalho: specs antes do código, skills e comandos versionados, e suítes de testes grandes para validar o que a IA escreve. Foram mais de 1.300 commits em 9 repositórios só em 2026.",
    tools: ["Claude Code", "Cursor", "OpenSpec", "Skills & agentes", "TDD", "Contract tests"],
  },
  contact: {
    kicker: "Contato",
    title: ["Vamos", "conversar?"],
    text: "Procuro uma posição de Tech Lead ou Full Stack Sênior. Remoto ou Florianópolis.",
    email: "rsornellas91@gmail.com",
    cv: "Baixar CV (PDF)",
    footer: "Feito com Next.js e GSAP.",
  },
};
