export default {
  lang: "de", locale: "de_DE", dir: "ltr", native: "Deutsch",
  meta: {
    title: "Kevin Hernández · Softwareentwickler & KI-Automatisierung",
    description: "Kevin Hernández (kevxngg), Softwareentwickler in Bogotá. Ich automatisiere Geschäftsprozesse mit KI und entwickle Webanwendungen, API-Integrationen sowie Desktop- und Android-Apps. IT-Support und Cybersicherheit.",
  },
  ui: { skip: "Zum Inhalt springen", language: "Sprache", menu: "Abschnitte", backTop: "Nach oben", palette: "Suchen oder springen zu…", noResults: "Keine Ergebnisse", close: "Schließen", copyLink: "Link zu dieser Seite kopieren", copied: "Link kopiert", goTo: "Gehe zu", languages: "Sprachen", links: "Links", actions: "Schnellaktionen", localTime: "Ortszeit in Bogotá", details: "Details ansehen" },
  bento: {available: "Offen für neue Projekte", now: "Aktuell", stack: "Mein Alltag", statProjects: "Open-Source-Projekte", statLangs: "Sprachen auf dieser Website", featured: "Hauptprojekt"},
  nav: { work: "Was ich mache", experience: "Erfahrung", projects: "Projekte", stack: "Technologien", contact: "Kontakt" },
  hero: {
    role: "Softwareentwickler · KI-Automatisierung",
    lead: "Ich verwandle manuelle, wiederkehrende Arbeit in Werkzeuge, die von selbst laufen: KI-Agenten, API-Integrationen und maßgeschneiderte Webanwendungen. Außerdem halte ich Teams mit praktischem IT-Support am Laufen.",
    status: "Derzeit bei Motorflash Solutions",
    location: "Bogotá, Kolumbien",
    primary: "Projekte ansehen",
    secondary: "Kontakt aufnehmen",
    flowTitle: "Eine typische Automatisierung",
    flow: [
      ["Auslöser", "Ein Ticket, ein Formular oder ein Zeitplan"],
      ["KI-Agent", "Liest, klassifiziert und entscheidet"],
      ["Integrationen", "Spricht über REST-APIs mit Ihren Systemen"],
      ["Erledigt", "Protokolliert, dokumentiert und gemeldet"],
    ],
  },
  work: {
    kicker: "01", title: "Was ich mache",
    intro: "Von Anfang bis Ende: vom Verständnis des Problems bis zu Bereitstellung, Tests und Dokumentation der Lösung.",
    items: [
      ["KI-Automatisierung", "Agenten und Workflows, die dem Team wiederkehrende Aufgaben abnehmen. Ich nutze generative KI täglich, um schneller und besser zu entwickeln."],
      ["Webentwicklung & Integrationen", "Interne Tools in PHP und JavaScript mit MySQL sowie Integrationen zwischen Plattformen über REST-APIs."],
      ["Desktop- & Android-Apps", ".NET-Desktop-Apps und Android-Apps in Kotlin, mit automatisierten Builds und Releases (CI/CD)."],
      ["IT-Support & Sicherheit", "Fehleranalyse bei Hardware, Software und Netzwerken, Ticketverwaltung und Sicherheitshärtung."],
    ],
  },
  experience: {
    kicker: "02", title: "Erfahrung",
    items: [
      {
        role: "PHP-Entwickler & IT-Support", org: "Motorflash Solutions", period: "Juli 2026 — heute", place: "Bogotá, Kolumbien",
        points: [
          "Ich entwickle maßgeschneiderte interne Tools, die operative und administrative Prozesse automatisieren und manuelle Arbeit reduzieren.",
          "Einführung von KI und KI-Agenten in Entwicklungs-, Support- und Dokumentationsabläufe.",
          "Integration von Endpoint-Security-Plattformen in das IT-Management- und Inventarsystem über REST-APIs.",
          "Automatisierung von Builds und Deployments mit CI/CD-Pipelines in GitHub Actions.",
          "Anwendersupport: Fehleranalyse bei Hardware, Software und Netzwerken sowie ticketbasiertes Incident-Management.",
        ],
      },
      {
        role: "Techniker für Softwareanalyse und -entwicklung", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — heute", place: "Kolumbien",
        points: [
          "Ausbildung in Analyse, Design und Entwicklung von Software: PHP, JavaScript, MySQL und Webanwendungen.",
          "Praxis mit Datenbanken, Entwicklungsmethoden und Versionskontrolle.",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "Ausgewählte Projekte",
    intro: "Open-Source-Produkte, die ich selbst entwerfe, entwickle und pflege.",
    code: "Quellcode", site: "Website", download: "Herunterladen", all: "Alle Projekte auf GitHub",
    latest: "Neuester Build {b}",
    items: {
      monitor: ["Monitor", "Task-Manager für gerootetes Android", "Prozesse, CPU, GPU, RAM, Netzwerk, Akku und Temperaturen in Echtzeit, mit schwebender FPS-Anzeige, Spielmodus und automatischen Updates. In 11 Sprachen verfügbar."],
      dolby: ["Dolby Atmos", "Systemaudio für gerootetes Android", "Schaltet die integrierte Dolby-Atmos-Engine frei: Live-Equalizer, Bass, Surround-Sound und AutoEQ-Profile."],
      domaininfo: ["DomainInfo", "Sicherheitsaudit für Domains", "Aufklärung und Diagnose von Domains und IPs im Terminal: DNS, WHOIS, Zertifikate und E-Mail-Sicherheit. Läuft unter Linux, macOS, Windows und Termux."],
      spatial: ["Spatial Audio Pro", "Audio für Windows", "Parametrischer Equalizer, gemessenes Spektrum und binauraler Raumklang auf Basis von Equalizer APO, als native WPF-App."],
      netscope: ["Netscope", "Netzwerkdiagnose", "Netzwerkdiagnose und -visualisierung in Echtzeit: Latenz, Bandbreite und Engpässe, direkt im Terminal."],
    },
  },
  stack: {
    kicker: "04", title: "Technologien",
    groups: [
      ["KI & Automatisierung", ["Generative KI", "KI-Agenten", "Prompt Engineering", "Prozessautomatisierung"]],
      ["Entwicklung", ["PHP", "JavaScript", "MySQL / SQL", "HTML & CSS", "C# / .NET", "Kotlin", "REST-APIs"]],
      ["DevOps & Tools", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["Systeme & Support", ["Technischer Support", "Windows", "Netzwerke", "IT-Service-Management", "Cybersicherheit"]],
    ],
  },
  contact: {
    kicker: "05", title: "Haben Sie einen Prozess, der von selbst laufen könnte?",
    lead: "Erzählen Sie mir davon. Ich antworte meist innerhalb eines Tages.",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "Handgemacht mit HTML, CSS und JavaScript." },
};
