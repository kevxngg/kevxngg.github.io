export default {
  lang: "es", locale: "es_ES", dir: "ltr", native: "Español",
  meta: {
    title: "Kevin Hernández · Desarrollador de software y automatización con IA",
    description: "Kevin Hernández (kevxngg), desarrollador de software en Bogotá. Automatizo procesos empresariales con IA y creo aplicaciones web, integraciones por API y apps de escritorio y Android. Soporte TI y ciberseguridad.",
  },
  ui: { skip: "Saltar al contenido", language: "Idioma", menu: "Secciones", backTop: "Volver arriba", palette: "Busca o salta a…", noResults: "Sin resultados", close: "Cerrar", copyLink: "Copiar el enlace de esta página", copied: "Enlace copiado", goTo: "Ir a", languages: "Idiomas", links: "Enlaces", actions: "Acciones rápidas", localTime: "Hora local en Bogotá", details: "Ver detalles" },
  bento: {available: "Disponible para nuevos proyectos", now: "Ahora", stack: "Mi día a día", statProjects: "proyectos de código abierto", statLangs: "idiomas en esta web", featured: "Proyecto destacado"},
  nav: { work: "Qué hago", experience: "Experiencia", projects: "Proyectos", stack: "Tecnologías", contact: "Contacto" },
  hero: {
    role: "Desarrollador de software · Automatización con IA",
    lead: "Convierto el trabajo manual y repetitivo en herramientas que funcionan solas: agentes de IA, integraciones por API y aplicaciones web a medida. Además, mantengo a los equipos funcionando con soporte técnico.",
    status: "Actualmente en Motorflash Solutions",
    location: "Bogotá, Colombia",
    primary: "Ver proyectos",
    secondary: "Contactar",
    flowTitle: "Una automatización típica",
    flow: [
      ["Disparador", "Un ticket, un formulario o una hora programada"],
      ["Agente de IA", "Lee, clasifica y decide"],
      ["Integraciones", "Habla con tus sistemas por APIs REST"],
      ["Hecho", "Registrado, documentado y notificado"],
    ],
  },
  work: {
    kicker: "01", title: "Qué hago",
    intro: "De principio a fin: desde entender el problema hasta desplegar, probar y documentar la solución.",
    items: [
      ["Automatización con IA", "Agentes y flujos que le quitan al equipo las tareas repetitivas. Uso la IA generativa a diario para desarrollar más rápido y mejor."],
      ["Desarrollo web e integraciones", "Herramientas internas en PHP y JavaScript con MySQL, e integraciones entre plataformas mediante APIs REST."],
      ["Apps de escritorio y Android", "Aplicaciones de escritorio en .NET y apps Android en Kotlin, con compilación y publicación automatizadas (CI/CD)."],
      ["Soporte TI y seguridad", "Diagnóstico de hardware, software y redes, gestión de tickets y refuerzo de la seguridad."],
    ],
  },
  experience: {
    kicker: "02", title: "Experiencia",
    items: [
      {
        role: "Desarrollador PHP y Soporte Técnico TI", org: "Motorflash Solutions", period: "jul. 2026 — actualidad", place: "Bogotá, Colombia",
        points: [
          "Desarrollo herramientas internas a medida que automatizan procesos operativos y administrativos y reducen el trabajo manual.",
          "Implanté el uso de IA y agentes de IA en los flujos de desarrollo, soporte y documentación.",
          "Integré plataformas de seguridad de endpoints con el sistema de gestión e inventario TI mediante APIs REST.",
          "Automaticé la compilación y el despliegue con pipelines de CI/CD en GitHub Actions.",
          "Doy soporte a usuarios: diagnóstico de hardware, software y redes, y gestión de incidencias por tickets.",
        ],
      },
      {
        role: "Tecnólogo en Análisis y Desarrollo de Software", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — actualidad", place: "Colombia",
        points: [
          "Formación en análisis, diseño y desarrollo de software: PHP, JavaScript, MySQL y aplicaciones web.",
          "Práctica con bases de datos, metodologías de desarrollo y control de versiones.",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "Proyectos destacados",
    intro: "Productos de código abierto que diseño, desarrollo y mantengo por mi cuenta.",
    code: "Código fuente", site: "Sitio web", download: "Descargar", all: "Todos los proyectos en GitHub",
    latest: "Última build {b}",
    items: {
      monitor: ["Monitor", "Administrador de tareas para Android con root", "Procesos, CPU, GPU, RAM, red, batería y temperaturas en tiempo real, con monitor flotante de FPS, modo juego y actualizaciones automáticas. Disponible en 11 idiomas."],
      dolby: ["Dolby Atmos", "Audio del sistema para Android con root", "Desbloquea el motor Dolby Atmos integrado: ecualizador en vivo, graves, sonido envolvente y perfiles AutoEQ."],
      domaininfo: ["DomainInfo", "Auditoría de seguridad de dominios", "Reconocimiento y diagnóstico de dominios e IPs desde la terminal: DNS, WHOIS, certificados y seguridad del correo. Funciona en Linux, macOS, Windows y Termux."],
      spatial: ["Spatial Audio Pro", "Audio para Windows", "Ecualizador paramétrico, espectro medido y sonido espacial binaural sobre Equalizer APO, como app nativa WPF."],
      netscope: ["Netscope", "Diagnóstico de redes", "Diagnóstico y visualización de redes en tiempo real: latencia, ancho de banda y cuellos de botella, desde la terminal."],
    },
  },
  stack: {
    kicker: "04", title: "Tecnologías",
    groups: [
      ["IA y automatización", ["IA generativa", "Agentes de IA", "Ingeniería de prompts", "Automatización de procesos"]],
      ["Desarrollo", ["PHP", "JavaScript", "MySQL / SQL", "HTML y CSS", "C# / .NET", "Kotlin", "APIs REST"]],
      ["DevOps y herramientas", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["Sistemas y soporte", ["Soporte técnico", "Windows", "Redes", "Gestión de servicios TI", "Ciberseguridad"]],
    ],
  },
  contact: {
    kicker: "05", title: "¿Tienes un proceso que podría funcionar solo?",
    lead: "Cuéntamelo. Normalmente respondo en menos de un día.",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "Hecha a mano con HTML, CSS y JavaScript." },
};
