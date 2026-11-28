export default {
  lang: "fr", locale: "fr_FR", dir: "ltr", native: "Français",
  meta: {
    title: "Kevin Hernández · Développeur logiciel et automatisation par IA",
    description: "Kevin Hernández (kevxngg), développeur logiciel à Bogotá. J'automatise les processus métier avec l'IA et je crée des applications web, des intégrations API, des applications de bureau et Android. Support informatique et cybersécurité.",
  },
  ui: { skip: "Aller au contenu", language: "Langue", menu: "Sections", backTop: "Retour en haut", palette: "Rechercher ou aller à…", noResults: "Aucun résultat", close: "Fermer", copyLink: "Copier le lien de cette page", copied: "Lien copié", goTo: "Aller à", languages: "Langues", links: "Liens", actions: "Actions rapides", localTime: "Heure locale à Bogotá", details: "Voir les détails" },
  bento: {available: "Disponible pour de nouveaux projets", now: "En ce moment", stack: "Mon quotidien", statProjects: "projets open source", statLangs: "langues sur ce site", featured: "Projet phare"},
  nav: { work: "Ce que je fais", experience: "Expérience", projects: "Projets", stack: "Technologies", contact: "Contact" },
  hero: {
    role: "Développeur logiciel · Automatisation par IA",
    lead: "Je transforme le travail manuel et répétitif en outils qui tournent tout seuls : agents d'IA, intégrations API et applications web sur mesure. Je fais aussi tourner les équipes grâce au support technique.",
    status: "Actuellement chez Motorflash Solutions",
    location: "Bogotá, Colombie",
    primary: "Voir les projets",
    secondary: "Me contacter",
    flowTitle: "Une automatisation type",
    flow: [
      ["Déclencheur", "Un ticket, un formulaire ou une heure planifiée"],
      ["Agent d'IA", "Lit, classe et décide"],
      ["Intégrations", "Dialogue avec vos systèmes via des API REST"],
      ["Terminé", "Enregistré, documenté et notifié"],
    ],
  },
  work: {
    kicker: "01", title: "Ce que je fais",
    intro: "De bout en bout : de la compréhension du problème au déploiement, aux tests et à la documentation de la solution.",
    items: [
      ["Automatisation par IA", "Des agents et des flux qui libèrent l'équipe des tâches répétitives. J'utilise l'IA générative au quotidien pour développer plus vite et mieux."],
      ["Développement web et intégrations", "Outils internes en PHP et JavaScript avec MySQL, et intégrations entre plateformes via des API REST."],
      ["Applications de bureau et Android", "Applications de bureau .NET et applications Android en Kotlin, avec compilation et publication automatisées (CI/CD)."],
      ["Support informatique et sécurité", "Diagnostic matériel, logiciel et réseau, gestion des tickets et renforcement de la sécurité."],
    ],
  },
  experience: {
    kicker: "02", title: "Expérience",
    items: [
      {
        role: "Développeur PHP et support technique informatique", org: "Motorflash Solutions", period: "juil. 2026 — aujourd'hui", place: "Bogotá, Colombie",
        points: [
          "Je développe des outils internes sur mesure qui automatisent des processus opérationnels et administratifs et réduisent le travail manuel.",
          "J'ai introduit l'IA et les agents d'IA dans les flux de développement, de support et de documentation.",
          "J'ai intégré des plateformes de sécurité des terminaux au système de gestion et d'inventaire informatique via des API REST.",
          "J'ai automatisé la compilation et le déploiement avec des pipelines CI/CD sur GitHub Actions.",
          "J'assure le support utilisateurs : diagnostic matériel, logiciel et réseau, et gestion des incidents par tickets.",
        ],
      },
      {
        role: "Technicien supérieur en analyse et développement de logiciels", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — aujourd'hui", place: "Colombie",
        points: [
          "Formation en analyse, conception et développement de logiciels : PHP, JavaScript, MySQL et applications web.",
          "Pratique des bases de données, des méthodologies de développement et du contrôle de version.",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "Projets choisis",
    intro: "Des produits open source que je conçois, développe et maintiens moi-même.",
    code: "Code source", site: "Site web", download: "Télécharger", all: "Tous les projets sur GitHub",
    latest: "Dernière build {b}",
    items: {
      monitor: ["Monitor", "Gestionnaire de tâches pour Android rooté", "Processus, CPU, GPU, RAM, réseau, batterie et températures en temps réel, avec superposition FPS flottante, mode jeu et mises à jour automatiques. Disponible en 11 langues."],
      dolby: ["Dolby Atmos", "Audio système pour Android rooté", "Débloque le moteur Dolby Atmos intégré : égaliseur en direct, basses, son surround et profils AutoEQ."],
      domaininfo: ["DomainInfo", "Audit de sécurité des domaines", "Reconnaissance et diagnostic de domaines et d'IP depuis le terminal : DNS, WHOIS, certificats et sécurité des e-mails. Fonctionne sous Linux, macOS, Windows et Termux."],
      spatial: ["Spatial Audio Pro", "Audio pour Windows", "Égaliseur paramétrique, spectre mesuré et son spatial binaural basés sur Equalizer APO, dans une application WPF native."],
      netscope: ["Netscope", "Diagnostic réseau", "Diagnostic et visualisation réseau en temps réel : latence, bande passante et goulots d'étranglement, depuis le terminal."],
    },
  },
  stack: {
    kicker: "04", title: "Technologies",
    groups: [
      ["IA et automatisation", ["IA générative", "Agents d'IA", "Ingénierie de prompts", "Automatisation des processus"]],
      ["Développement", ["PHP", "JavaScript", "MySQL / SQL", "HTML et CSS", "C# / .NET", "Kotlin", "API REST"]],
      ["DevOps et outils", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["Systèmes et support", ["Support technique", "Windows", "Réseaux", "Gestion des services informatiques", "Cybersécurité"]],
    ],
  },
  contact: {
    kicker: "05", title: "Un processus qui pourrait tourner tout seul ?",
    lead: "Parlez-m'en. Je réponds généralement en moins d'une journée.",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "Fait main en HTML, CSS et JavaScript." },
};
