export default {
  lang: "en", locale: "en_US", dir: "ltr", native: "English",
  meta: {
    title: "Kevin Hernández · Software developer & AI automation",
    description: "Kevin Hernández (kevxngg), software developer in Bogotá. I automate business processes with AI and build web apps, API integrations, desktop and Android apps. IT support and cybersecurity.",
  },
  ui: { skip: "Skip to content", language: "Language", menu: "Sections", backTop: "Back to top", palette: "Search or jump to…", noResults: "No results", close: "Close", copyLink: "Copy link to this page", copied: "Link copied", goTo: "Go to", languages: "Languages", links: "Links", actions: "Quick actions", localTime: "Local time in Bogotá", details: "See details" },
  bento: {available: "Open to new projects", now: "Now", stack: "Daily stack", statProjects: "open-source projects", statLangs: "languages on this site", featured: "Featured project"},
  nav: { work: "What I do", experience: "Experience", projects: "Projects", stack: "Stack", contact: "Contact" },
  hero: {
    role: "Software developer · AI automation",
    lead: "I turn manual, repetitive work into tools that run on their own: AI agents, API integrations and custom web apps. I also keep teams running with hands-on IT support.",
    status: "Currently at Motorflash Solutions",
    location: "Bogotá, Colombia",
    primary: "View projects",
    secondary: "Get in touch",
    flowTitle: "A typical automation",
    flow: [
      ["Trigger", "A ticket, a form or a schedule"],
      ["AI agent", "Reads, classifies and decides"],
      ["Integrations", "Talks to your systems via REST APIs"],
      ["Done", "Logged, documented and notified"],
    ],
  },
  work: {
    kicker: "01", title: "What I do",
    intro: "End to end: from understanding the problem to deploying, testing and documenting the solution.",
    items: [
      ["AI automation", "Agents and workflows that take repetitive tasks off the team, using generative AI every day to build faster and better."],
      ["Web development & integrations", "Internal tools in PHP and JavaScript with MySQL, and integrations between platforms through REST APIs."],
      ["Desktop & Android apps", ".NET desktop apps and Kotlin Android apps, with automated builds and releases (CI/CD)."],
      ["IT support & security", "Hardware, software and network troubleshooting, ticket management and security hardening."],
    ],
  },
  experience: {
    kicker: "02", title: "Experience",
    items: [
      {
        role: "PHP Developer & IT Support", org: "Motorflash Solutions", period: "Jul 2026 — Present", place: "Bogotá, Colombia",
        points: [
          "Build custom internal tools that automate operational and administrative processes and reduce manual work.",
          "Introduced AI and AI agents into development, support and documentation workflows.",
          "Integrated endpoint security platforms with the IT management and inventory system via REST APIs.",
          "Automated builds and deployments with CI/CD pipelines on GitHub Actions.",
          "Provide user support: hardware, software and network troubleshooting, plus ticket-based incident management.",
        ],
      },
      {
        role: "Software Analysis and Development (Technologist)", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — Present", place: "Colombia",
        points: [
          "Training in software analysis, design and development: PHP, JavaScript, MySQL and web applications.",
          "Hands-on practice with databases, software methodologies and version control.",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "Selected projects",
    intro: "Open-source products I design, build and maintain on my own.",
    code: "Source code", site: "Website", download: "Download", all: "All projects on GitHub",
    latest: "Latest build {b}",
    items: {
      monitor: ["Monitor", "Task manager for rooted Android", "Processes, CPU, GPU, RAM, network, battery and temperatures in real time, with a floating FPS overlay, game mode and automatic updates. Available in 11 languages."],
      dolby: ["Dolby Atmos", "System audio for rooted Android", "Unlocks the built-in Dolby Atmos engine: live equalizer, bass, surround and AutoEQ profiles."],
      domaininfo: ["DomainInfo", "Domain security auditing", "Reconnaissance and diagnostics for domains and IPs from the terminal: DNS, WHOIS, certificates and email security. Runs on Linux, macOS, Windows and Termux."],
      spatial: ["Spatial Audio Pro", "Audio for Windows", "Parametric equalizer, measured spectrum and binaural spatial sound on top of Equalizer APO, as a native WPF app."],
      netscope: ["Netscope", "Network diagnostics", "Real-time network diagnostics and visualization: latency, bandwidth and bottlenecks, straight from the terminal."],
    },
  },
  stack: {
    kicker: "04", title: "Stack",
    groups: [
      ["AI & automation", ["Generative AI", "AI agents", "Prompt engineering", "Process automation"]],
      ["Development", ["PHP", "JavaScript", "MySQL / SQL", "HTML & CSS", "C# / .NET", "Kotlin", "REST APIs"]],
      ["DevOps & tools", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["Systems & support", ["Technical support", "Windows", "Networking", "IT service management", "Cybersecurity"]],
    ],
  },
  contact: {
    kicker: "05", title: "Have a process that could run on its own?",
    lead: "Tell me about it. I usually reply within a day.",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "Built by hand with HTML, CSS and JavaScript." },
};
