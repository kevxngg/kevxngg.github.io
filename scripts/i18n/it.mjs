export default {
  lang: "it", locale: "it_IT", dir: "ltr", native: "Italiano",
  meta: {
    title: "Kevin Hernández · Sviluppatore software e automazione con IA",
    description: "Kevin Hernández (kevxngg), sviluppatore software a Bogotá. Automatizzo i processi aziendali con l'IA e creo applicazioni web, integrazioni API e app desktop e Android. Supporto IT e sicurezza informatica.",
  },
  ui: { skip: "Vai al contenuto", language: "Lingua", menu: "Sezioni", backTop: "Torna su", palette: "Cerca o vai a…", noResults: "Nessun risultato", close: "Chiudi", copyLink: "Copia il link di questa pagina", copied: "Link copiato", goTo: "Vai a", languages: "Lingue", links: "Link", actions: "Azioni rapide", localTime: "Ora locale a Bogotá", details: "Vedi i dettagli" },
  bento: {available: "Disponibile per nuovi progetti", now: "Ora", stack: "Il mio quotidiano", statProjects: "progetti open source", statLangs: "lingue su questo sito", featured: "Progetto in evidenza"},
  nav: { work: "Cosa faccio", experience: "Esperienza", projects: "Progetti", stack: "Tecnologie", contact: "Contatti" },
  hero: {
    role: "Sviluppatore software · Automazione con IA",
    lead: "Trasformo il lavoro manuale e ripetitivo in strumenti che funzionano da soli: agenti di IA, integrazioni API e applicazioni web su misura. Inoltre tengo in piedi i team con il supporto tecnico.",
    status: "Attualmente in Motorflash Solutions",
    location: "Bogotá, Colombia",
    primary: "Vedi i progetti",
    secondary: "Contattami",
    flowTitle: "Un'automazione tipica",
    flow: [
      ["Attivatore", "Un ticket, un modulo o un orario programmato"],
      ["Agente di IA", "Legge, classifica e decide"],
      ["Integrazioni", "Parla con i tuoi sistemi tramite API REST"],
      ["Fatto", "Registrato, documentato e notificato"],
    ],
  },
  work: {
    kicker: "01", title: "Cosa faccio",
    intro: "Dall'inizio alla fine: dalla comprensione del problema al rilascio, ai test e alla documentazione della soluzione.",
    items: [
      ["Automazione con IA", "Agenti e flussi che tolgono al team le attività ripetitive. Uso l'IA generativa ogni giorno per sviluppare più velocemente e meglio."],
      ["Sviluppo web e integrazioni", "Strumenti interni in PHP e JavaScript con MySQL e integrazioni tra piattaforme tramite API REST."],
      ["App desktop e Android", "Applicazioni desktop in .NET e app Android in Kotlin, con compilazione e pubblicazione automatizzate (CI/CD)."],
      ["Supporto IT e sicurezza", "Diagnosi di hardware, software e reti, gestione dei ticket e rafforzamento della sicurezza."],
    ],
  },
  experience: {
    kicker: "02", title: "Esperienza",
    items: [
      {
        role: "Sviluppatore PHP e supporto tecnico IT", org: "Motorflash Solutions", period: "lug 2026 — oggi", place: "Bogotá, Colombia",
        points: [
          "Sviluppo strumenti interni su misura che automatizzano processi operativi e amministrativi e riducono il lavoro manuale.",
          "Ho introdotto l'IA e gli agenti di IA nei flussi di sviluppo, supporto e documentazione.",
          "Ho integrato piattaforme di sicurezza degli endpoint con il sistema di gestione e inventario IT tramite API REST.",
          "Ho automatizzato compilazione e rilascio con pipeline CI/CD su GitHub Actions.",
          "Offro supporto agli utenti: diagnosi di hardware, software e reti e gestione degli incidenti tramite ticket.",
        ],
      },
      {
        role: "Tecnico superiore in analisi e sviluppo software", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — oggi", place: "Colombia",
        points: [
          "Formazione in analisi, progettazione e sviluppo software: PHP, JavaScript, MySQL e applicazioni web.",
          "Pratica con database, metodologie di sviluppo e controllo di versione.",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "Progetti in evidenza",
    intro: "Prodotti open source che progetto, sviluppo e mantengo da solo.",
    code: "Codice sorgente", site: "Sito web", download: "Scarica", all: "Tutti i progetti su GitHub",
    latest: "Ultima build {b}",
    items: {
      monitor: ["Monitor", "Task manager per Android con root", "Processi, CPU, GPU, RAM, rete, batteria e temperature in tempo reale, con overlay FPS fluttuante, modalità gioco e aggiornamenti automatici. Disponibile in 11 lingue."],
      dolby: ["Dolby Atmos", "Audio di sistema per Android con root", "Sblocca il motore Dolby Atmos integrato: equalizzatore dal vivo, bassi, audio surround e profili AutoEQ."],
      domaininfo: ["DomainInfo", "Audit di sicurezza dei domini", "Ricognizione e diagnosi di domini e IP dal terminale: DNS, WHOIS, certificati e sicurezza della posta. Funziona su Linux, macOS, Windows e Termux."],
      spatial: ["Spatial Audio Pro", "Audio per Windows", "Equalizzatore parametrico, spettro misurato e audio spaziale binaurale basati su Equalizer APO, in un'app WPF nativa."],
      netscope: ["Netscope", "Diagnosi di rete", "Diagnosi e visualizzazione della rete in tempo reale: latenza, larghezza di banda e colli di bottiglia, direttamente dal terminale."],
    },
  },
  stack: {
    kicker: "04", title: "Tecnologie",
    groups: [
      ["IA e automazione", ["IA generativa", "Agenti di IA", "Prompt engineering", "Automazione dei processi"]],
      ["Sviluppo", ["PHP", "JavaScript", "MySQL / SQL", "HTML e CSS", "C# / .NET", "Kotlin", "API REST"]],
      ["DevOps e strumenti", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["Sistemi e supporto", ["Supporto tecnico", "Windows", "Reti", "Gestione dei servizi IT", "Sicurezza informatica"]],
    ],
  },
  contact: {
    kicker: "05", title: "Hai un processo che potrebbe funzionare da solo?",
    lead: "Raccontamelo. Di solito rispondo entro un giorno.",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "Fatto a mano con HTML, CSS e JavaScript." },
};
