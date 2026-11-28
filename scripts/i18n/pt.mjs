export default {
  lang: "pt", locale: "pt_BR", dir: "ltr", native: "Português",
  meta: {
    title: "Kevin Hernández · Desenvolvedor de software e automação com IA",
    description: "Kevin Hernández (kevxngg), desenvolvedor de software em Bogotá. Automatizo processos empresariais com IA e crio aplicações web, integrações por API e apps para desktop e Android. Suporte de TI e cibersegurança.",
  },
  ui: { skip: "Pular para o conteúdo", language: "Idioma", menu: "Seções", backTop: "Voltar ao topo", palette: "Pesquise ou vá para…", noResults: "Nenhum resultado", close: "Fechar", copyLink: "Copiar o link desta página", copied: "Link copiado", goTo: "Ir para", languages: "Idiomas", links: "Links", actions: "Ações rápidas", localTime: "Hora local em Bogotá", details: "Ver detalhes" },
  bento: {available: "Disponível para novos projetos", now: "Agora", stack: "Meu dia a dia", statProjects: "projetos de código aberto", statLangs: "idiomas neste site", featured: "Projeto em destaque"},
  nav: { work: "O que faço", experience: "Experiência", projects: "Projetos", stack: "Tecnologias", contact: "Contato" },
  hero: {
    role: "Desenvolvedor de software · Automação com IA",
    lead: "Transformo trabalho manual e repetitivo em ferramentas que funcionam sozinhas: agentes de IA, integrações por API e aplicações web sob medida. Também mantenho as equipes funcionando com suporte técnico.",
    status: "Atualmente na Motorflash Solutions",
    location: "Bogotá, Colômbia",
    primary: "Ver projetos",
    secondary: "Entrar em contato",
    flowTitle: "Uma automação típica",
    flow: [
      ["Gatilho", "Um chamado, um formulário ou um horário agendado"],
      ["Agente de IA", "Lê, classifica e decide"],
      ["Integrações", "Conversa com seus sistemas por APIs REST"],
      ["Pronto", "Registrado, documentado e notificado"],
    ],
  },
  work: {
    kicker: "01", title: "O que faço",
    intro: "De ponta a ponta: desde entender o problema até implantar, testar e documentar a solução.",
    items: [
      ["Automação com IA", "Agentes e fluxos que tiram as tarefas repetitivas da equipe. Uso IA generativa todos os dias para desenvolver mais rápido e melhor."],
      ["Desenvolvimento web e integrações", "Ferramentas internas em PHP e JavaScript com MySQL, e integrações entre plataformas por APIs REST."],
      ["Apps para desktop e Android", "Aplicações desktop em .NET e apps Android em Kotlin, com compilação e publicação automatizadas (CI/CD)."],
      ["Suporte de TI e segurança", "Diagnóstico de hardware, software e redes, gestão de chamados e reforço da segurança."],
    ],
  },
  experience: {
    kicker: "02", title: "Experiência",
    items: [
      {
        role: "Desenvolvedor PHP e Suporte Técnico de TI", org: "Motorflash Solutions", period: "jul. 2026 — atual", place: "Bogotá, Colômbia",
        points: [
          "Desenvolvo ferramentas internas sob medida que automatizam processos operacionais e administrativos e reduzem o trabalho manual.",
          "Implantei o uso de IA e agentes de IA nos fluxos de desenvolvimento, suporte e documentação.",
          "Integrei plataformas de segurança de endpoints ao sistema de gestão e inventário de TI por APIs REST.",
          "Automatizei a compilação e a implantação com pipelines de CI/CD no GitHub Actions.",
          "Dou suporte aos usuários: diagnóstico de hardware, software e redes, e gestão de incidentes por chamados.",
        ],
      },
      {
        role: "Tecnólogo em Análise e Desenvolvimento de Software", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — atual", place: "Colômbia",
        points: [
          "Formação em análise, projeto e desenvolvimento de software: PHP, JavaScript, MySQL e aplicações web.",
          "Prática com bancos de dados, metodologias de desenvolvimento e controle de versão.",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "Projetos em destaque",
    intro: "Produtos de código aberto que projeto, desenvolvo e mantenho por conta própria.",
    code: "Código-fonte", site: "Site", download: "Baixar", all: "Todos os projetos no GitHub",
    latest: "Última build {b}",
    items: {
      monitor: ["Monitor", "Gerenciador de tarefas para Android com root", "Processos, CPU, GPU, RAM, rede, bateria e temperaturas em tempo real, com sobreposição flutuante de FPS, modo jogo e atualizações automáticas. Disponível em 11 idiomas."],
      dolby: ["Dolby Atmos", "Áudio do sistema para Android com root", "Desbloqueia o motor Dolby Atmos integrado: equalizador ao vivo, graves, som surround e perfis AutoEQ."],
      domaininfo: ["DomainInfo", "Auditoria de segurança de domínios", "Reconhecimento e diagnóstico de domínios e IPs pelo terminal: DNS, WHOIS, certificados e segurança de e-mail. Funciona em Linux, macOS, Windows e Termux."],
      spatial: ["Spatial Audio Pro", "Áudio para Windows", "Equalizador paramétrico, espectro medido e som espacial binaural sobre o Equalizer APO, em um app WPF nativo."],
      netscope: ["Netscope", "Diagnóstico de redes", "Diagnóstico e visualização de redes em tempo real: latência, largura de banda e gargalos, direto do terminal."],
    },
  },
  stack: {
    kicker: "04", title: "Tecnologias",
    groups: [
      ["IA e automação", ["IA generativa", "Agentes de IA", "Engenharia de prompts", "Automação de processos"]],
      ["Desenvolvimento", ["PHP", "JavaScript", "MySQL / SQL", "HTML e CSS", "C# / .NET", "Kotlin", "APIs REST"]],
      ["DevOps e ferramentas", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["Sistemas e suporte", ["Suporte técnico", "Windows", "Redes", "Gestão de serviços de TI", "Cibersegurança"]],
    ],
  },
  contact: {
    kicker: "05", title: "Tem um processo que poderia funcionar sozinho?",
    lead: "Me conte. Normalmente respondo em menos de um dia.",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "Feito à mão com HTML, CSS e JavaScript." },
};
