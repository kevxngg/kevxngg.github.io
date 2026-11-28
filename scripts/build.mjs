// Genera index.html (inglés) y <idioma>/index.html a partir de una sola plantilla.
// Uso: node scripts/build.mjs   — los textos están en scripts/i18n/<idioma>.mjs
import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SITE = "https://kevxngg.github.io";
export const LANGS = ["en", "es", "fr", "pt", "de", "it", "ru", "ar", "zh", "ja", "ko"];
const GH = "https://github.com/kevxngg";
const LINKS = { linkedin: "https://www.linkedin.com/in/kevxngg", github: GH, telegram: "https://t.me/kevxngg" };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (l) => (l === "en" ? `${SITE}/` : `${SITE}/${l}/`);
const path = (l) => (l === "en" ? "/" : `/${l}/`);

const ICONS = {
  home: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1v-7.5Z"/>',
  spark: '<path d="M12 3c.4 4.6 2.4 6.6 7 7-4.6.4-6.6 2.4-7 7-.4-4.6-2.4-6.6-7-7 4.6-.4 6.6-2.4 7-7Z"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  device: '<rect x="3" y="4" width="13" height="10" rx="1.5"/><path d="M7 18h5M9.5 14v4"/><rect x="17.5" y="8" width="4" height="12" rx="1"/>',
  shield: '<path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12.5h18"/>',
  folder: '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-10Z"/>',
  layers: '<path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z"/><path d="m3 13 9 4.5 9-4.5"/>',
  chat: '<path d="M5 18.5V6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5v8a1.5 1.5 0 0 1-1.5 1.5H8l-3 2.5Z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M8 16 16 8M9 8h7v7"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.5v.01M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  send: '<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z"/><path d="m10 13 4.5-4.5"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  command: '<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6Z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const icon = (n, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`;

const PROJECTS = [
  { id: "monitor", year: "2026", tags: ["Kotlin", "Jetpack Compose", "Root"], img: "/assets/monitor/monitor-flotante.webp",
    links: [["download", `${GH}/monitor-root/releases/latest/download/MonitorRoot.apk`, "download"], ["site", `${SITE}/monitor-root/`, "globe"], ["code", `${GH}/monitor-root`, "github"]] },
  { id: "domaininfo", year: "2026", tags: ["Python", "Bash", "OSINT"], links: [["code", `${GH}/domaininfo`, "github"]] },
  { id: "dolby", year: "2026", tags: ["Kotlin", "Android", "DSP"], links: [["code", `${GH}/dolby-atmos-obsidian`, "github"]] },
  { id: "spatial", year: "2026", tags: ["C#", ".NET / WPF", "Audio"], links: [["code", `${GH}/spatial-audio-pro`, "github"]] },
  { id: "netscope", year: "2026", tags: ["Python", "Networking"], links: [["code", `${GH}/netscope`, "github"]] },
];
const WORK_ICONS = ["spark", "code", "device", "shield"];
const WORK_TAGS = [["LLM", "Agents", "Prompting", "Workflows"], ["PHP", "JavaScript", "MySQL", "REST"], [".NET", "Kotlin", "GitHub Actions", "CI/CD"], ["Windows", "Networking", "ITSM", "Security"]];
const MARQUEE = ["PHP", "JavaScript", "MySQL", "C#", ".NET", "Kotlin", "Python", "Bash", "PowerShell", "Git", "GitHub Actions", "Linux", "Windows", "REST APIs", "HTML", "CSS"];

function page(t, all) {
  const alt = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join("\n");
  const ogAlt = LANGS.filter((l) => l !== t.lang).map((l) => `<meta property="og:locale:alternate" content="${all[l].locale}">`).join("\n");
  const ld = {
    "@context": "https://schema.org", "@type": "Person", name: "Kevin Hernández", alternateName: "kevxngg",
    url: url(t.lang), image: `${SITE}/assets/og.jpg?v=2`, jobTitle: t.hero.role, description: t.meta.description,
    worksFor: { "@type": "Organization", name: "Motorflash Solutions" },
    address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressCountry: "CO" },
    knowsAbout: ["Generative AI", "AI agents", "Process automation", "PHP", "JavaScript", "MySQL", "REST APIs", "C#", ".NET", "Kotlin", "CI/CD", "IT support", "Cybersecurity"],
    sameAs: Object.values(LINKS),
  };
  const sections = [["home", "main", t.ui.backTop], ["work", "spark", t.nav.work], ["experience", "brief", t.nav.experience], ["projects", "folder", t.nav.projects], ["contact", "chat", t.nav.contact]];

  // Bento
  const pipe = t.hero.flow.map(([a], i) => `<li style="--i:${i}"><span class="node" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span>${esc(a)}</span></li>`).join("");
  const marquee = (hidden) => `<ul class="mq-row"${hidden ? ' aria-hidden="true"' : ""}>${MARQUEE.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const mon = t.projects.items.monitor;

  // Servicios en pestañas
  const tabs = t.work.items.map(([h], i) => `<button class="tab" role="tab" type="button" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${icon(WORK_ICONS[i])}<span>${esc(h)}</span></button>`).join("");
  const panels = t.work.items.map(([h, p], i) => `<div class="panel" role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}" tabindex="0"${i === 0 ? "" : " hidden"}>
<span class="panel-n" aria-hidden="true">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p><ul class="chips">${WORK_TAGS[i].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");

  const jobs = t.experience.items.map((e, i) => `<li class="job reveal" style="--i:${i}">
<div class="job-meta"><span class="job-period">${esc(e.period)}</span><span>${esc(e.place)}</span></div>
<div class="job-main"><h3>${esc(e.role)}</h3><p class="job-org">${esc(e.org)}</p><ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div></li>`).join("");

  const rows = PROJECTS.map((p, i) => {
    const [name, kind] = t.projects.items[p.id];
    const code = p.links.find(([k]) => k === "code")[1];
    return `<li class="row reveal" style="--i:${i}"><a class="row-a" href="${code}" data-project="${p.id}" aria-haspopup="dialog">
<span class="row-n">${String(i + 1).padStart(2, "0")}</span><span class="row-name">${esc(name)}</span><span class="row-kind">${esc(kind)}</span>
<span class="row-tags">${p.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</span>${icon("arrow", "i row-go flip")}</a></li>`;
  }).join("");

  const drawers = PROJECTS.map((p) => {
    const [name, kind, desc] = t.projects.items[p.id];
    const links = p.links.map(([k, href, ic], j) => `<a class="btn ${j === 0 ? "btn-solid" : "btn-line"}" href="${href}" rel="noopener"${k === "download" ? "" : ' target="_blank"'}>${icon(ic)}<span>${esc(t.projects[k])}</span></a>`).join("");
    return `<dialog class="drawer" id="d-${p.id}" aria-labelledby="dh-${p.id}">
<div class="drawer-in">
<div class="drawer-head"><p class="mono">${esc(kind)}${p.id === "monitor" ? ` <span class="badge" data-monitor-build hidden></span>` : ""}</p><button class="icon-btn" type="button" data-close aria-label="${esc(t.ui.close)}">${icon("close")}</button></div>
${p.img ? `<figure class="drawer-media"><img src="${p.img}" alt="${esc(name)} — ${esc(kind)}" width="720" height="480" loading="lazy" decoding="async"></figure>` : ""}
<h2 id="dh-${p.id}">${esc(name)}</h2><p class="drawer-desc">${esc(desc)}</p>
<ul class="chips">${p.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<div class="drawer-links">${links}</div>
</div></dialog>`;
  }).join("\n");

  // Paleta de comandos
  const cmd = [
    ...sections.map(([id, ic, l]) => ({ g: t.ui.goTo, l, ic, a: `go:${id}` })),
    ...PROJECTS.map((p) => ({ g: t.nav.projects, l: t.projects.items[p.id][0], ic: "folder", a: `project:${p.id}` })),
    { g: t.ui.links, l: "LinkedIn", ic: "linkedin", a: `open:${LINKS.linkedin}` },
    { g: t.ui.links, l: "GitHub", ic: "github", a: `open:${LINKS.github}` },
    { g: t.ui.links, l: "Telegram", ic: "send", a: `open:${LINKS.telegram}` },
    { g: t.ui.links, l: t.ui.copyLink, ic: "link", a: "copy" },
    ...LANGS.map((l) => ({ g: t.ui.languages, l: all[l].native, ic: "globe", a: `lang:${l}`, lang: l })),
  ];
  const cmdList = cmd.map((c, i) => `<li role="option" id="c-${i}" data-action="${esc(c.a)}" data-group="${esc(c.g)}" aria-selected="false"${c.lang ? ` lang="${c.lang}"` : ""}>${icon(c.ic)}<span>${esc(c.l)}</span><span class="cmd-g">${esc(c.g)}</span></li>`).join("");

  const langMenu = LANGS.map((l) => `<li><a href="${path(l)}" hreflang="${l}" lang="${l}" data-lang="${l}"${l === t.lang ? ' aria-current="true"' : ""}>${esc(all[l].native)}</a></li>`).join("");

  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
<meta name="author" content="Kevin Hernández">
<link rel="canonical" href="${url(t.lang)}">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta name="theme-color" content="#F3F2EE" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0A0A0B" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<script>
document.documentElement.classList.add("js");
${t.lang === "en" ? `(function () {
  try {
    var langs = ${JSON.stringify(LANGS)};
    var saved = localStorage.getItem("lang"), pick = null;
    if (saved && langs.indexOf(saved) >= 0) pick = saved;
    else if (!saved) {
      var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
      for (var i = 0; i < prefs.length && !pick; i++) { var p = String(prefs[i]).toLowerCase().split("-")[0]; if (langs.indexOf(p) >= 0) pick = p; }
    }
    if (pick && pick !== "en") location.replace(pick + "/");
  } catch (e) {}
})();` : ""}
</script>
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(t.meta.description)}">
<meta property="og:url" content="${url(t.lang)}">
<meta property="og:site_name" content="Kevin Hernández">
<meta property="og:image" content="${SITE}/assets/og.jpg?v=2">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.meta.title)}">
<meta property="og:locale" content="${t.locale}">
${ogAlt}
<meta property="profile:first_name" content="Kevin">
<meta property="profile:last_name" content="Hernández">
<meta property="profile:username" content="kevxngg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.meta.title)}">
<meta name="twitter:description" content="${esc(t.meta.description)}">
<meta name="twitter:image" content="${SITE}/assets/og.jpg?v=2">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="preload" href="/assets/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
<a class="skip" href="#main">${esc(t.ui.skip)}</a>

<nav class="dock" aria-label="${esc(t.ui.menu)}">
<a class="dock-brand" href="#home" data-nav="home" aria-label="Kevin Hernández — ${esc(t.ui.backTop)}">KH</a>
<ul class="dock-links">${sections.slice(1).map(([id, ic, l]) => `<li><a href="#${id}" data-nav="${id}">${icon(ic)}<span>${esc(l)}</span></a></li>`).join("")}</ul>
<span class="dock-sep" aria-hidden="true"></span>
<div class="lang">
<button class="dock-btn lang-btn" type="button" aria-expanded="false" aria-controls="lang-menu" aria-label="${esc(t.ui.language)}: ${esc(t.native)}">${icon("globe")}<span>${t.lang.toUpperCase()}</span></button>
<ul class="lang-menu" id="lang-menu" hidden>${langMenu}</ul>
</div>
<button class="dock-btn cmd-btn" type="button" aria-haspopup="dialog" aria-controls="cmd" aria-label="${esc(t.ui.actions)}" aria-keyshortcuts="Control+K Meta+K">${icon("command")}<kbd>K</kbd></button>
</nav>

<main id="main" tabindex="-1">
<section class="bento wrap" id="home" aria-labelledby="h-hero">
<article class="tile t-intro">
<p class="avail mono h-in" style="--i:0"><span class="dot" aria-hidden="true"></span>${esc(t.bento.available)}</p>
<h1 id="h-hero" class="h-in" style="--i:1">Kevin Hernández</h1>
<p class="role h-in" style="--i:2">${esc(t.hero.role)}</p>
<p class="lead h-in" style="--i:3">${esc(t.hero.lead)}</p>
<div class="cta h-in" style="--i:4"><a class="btn btn-solid" href="#projects"><span>${esc(t.hero.primary)}</span>${icon("arrow", "i flip")}</a><a class="btn btn-line" href="#contact">${esc(t.hero.secondary)}</a></div>
</article>
<article class="tile t-now h-in" style="--i:2">
<p class="tile-label mono">${esc(t.bento.now)}</p>
<p class="now-org">Motorflash Solutions</p>
<p class="now-role">${esc(t.experience.items[0].role)}</p>
<p class="now-time mono">${icon("clock")}<span data-clock>Bogotá</span><span class="sr">${esc(t.ui.localTime)}</span></p>
</article>
<article class="tile t-pipe h-in" style="--i:3" aria-labelledby="pipe-h">
<p class="tile-label mono" id="pipe-h">${esc(t.hero.flowTitle)}</p>
<ol class="pipe">${pipe}</ol>
<span class="pipe-dot" aria-hidden="true"></span>
</article>
<a class="tile t-feat h-in" style="--i:4" href="${GH}/monitor-root" data-project="monitor" aria-haspopup="dialog">
<div class="feat-txt"><p class="tile-label mono">${esc(t.bento.featured)}</p><h2>${esc(mon[0])}</h2><p>${esc(mon[1])}</p><span class="feat-go">${esc(t.ui.details)}${icon("arrow", "i flip")}</span></div>
<img src="/assets/monitor/monitor-flotante.webp" alt="" width="720" height="480" decoding="async">
</a>
<article class="tile t-stack h-in" style="--i:5" aria-labelledby="stack-h">
<p class="tile-label mono" id="stack-h">${esc(t.bento.stack)}</p>
<div class="mq"><div class="mq-track">${marquee(false)}${marquee(true)}</div></div>
<div class="mq mq-rev" aria-hidden="true"><div class="mq-track">${marquee(true)}${marquee(true)}</div></div>
</article>
<article class="tile t-stat h-in" style="--i:6">
<p class="stat"><span class="stat-n">5</span><span>${esc(t.bento.statProjects)}</span></p>
<p class="stat"><span class="stat-n">11</span><span>${esc(t.bento.statLangs)}</span></p>
</article>
<article class="tile t-cta h-in" style="--i:7">
<p class="tile-label mono">${esc(t.contact.kicker)} · ${esc(t.nav.contact)}</p>
<p class="cta-big">${esc(t.contact.title)}</p>
<a class="round" href="#contact" aria-label="${esc(t.hero.secondary)}">${icon("arrow", "i flip")}</a>
</article>
</section>

<section class="sec wrap" id="work" aria-labelledby="h-work">
<header class="sec-head reveal"><span class="mono kicker">${t.work.kicker} — ${esc(t.work.title)}</span><h2 id="h-work">${esc(t.work.intro)}</h2></header>
<div class="tabs reveal">
<div class="tablist" role="tablist" aria-label="${esc(t.work.title)}">${tabs}<span class="tab-ind" aria-hidden="true"></span></div>
<div class="panels">${panels}</div>
</div>
</section>

<section class="sec wrap" id="experience" aria-labelledby="h-exp">
<header class="sec-head reveal"><span class="mono kicker">${t.experience.kicker} — ${esc(t.experience.title)}</span><h2 id="h-exp">${esc(t.experience.title)}</h2></header>
<ol class="jobs">${jobs}</ol>
</section>

<section class="sec wrap" id="projects" aria-labelledby="h-proj">
<header class="sec-head reveal"><span class="mono kicker">${t.projects.kicker} — ${esc(t.projects.title)}</span><h2 id="h-proj">${esc(t.projects.intro)}</h2></header>
<ol class="rows">${rows}</ol>
<p class="more reveal"><a class="btn btn-line" href="${GH}?tab=repositories" target="_blank" rel="noopener">${icon("github")}<span>${esc(t.projects.all)}</span>${icon("ext")}</a></p>
</section>

<section class="sec wrap" id="contact" aria-labelledby="h-contact">
<div class="contact reveal">
<span class="mono kicker">${t.contact.kicker} — ${esc(t.nav.contact)}</span>
<h2 id="h-contact">${esc(t.contact.title)}</h2>
<p>${esc(t.contact.lead)}</p>
<ul class="contact-list">
<li><a href="${LINKS.linkedin}" target="_blank" rel="noopener me">${icon("linkedin")}<span>LinkedIn</span><span class="mono">/in/kevxngg</span>${icon("ext", "i ext")}</a></li>
<li><a href="${LINKS.telegram}" target="_blank" rel="noopener me">${icon("send")}<span>Telegram</span><span class="mono">@kevxngg</span>${icon("ext", "i ext")}</a></li>
<li><a href="${LINKS.github}" target="_blank" rel="noopener me">${icon("github")}<span>GitHub</span><span class="mono">kevxngg</span>${icon("ext", "i ext")}</a></li>
</ul>
</div>
</section>
</main>

<footer class="foot wrap"><p>© <span data-year>2026</span> Kevin Hernández</p><p>${esc(t.footer.built)}</p></footer>

${drawers}

<dialog class="cmd" id="cmd" aria-label="${esc(t.ui.actions)}">
<div class="cmd-in">
<label class="cmd-search">${icon("search")}<input type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${esc(t.ui.palette)}"><kbd>Esc</kbd></label>
<ul class="cmd-list" id="cmd-list" role="listbox" aria-label="${esc(t.ui.actions)}">${cmdList}</ul>
<p class="cmd-empty" hidden>${esc(t.ui.noResults)}</p>
</div>
</dialog>
<div class="toast" role="status" aria-live="polite"></div>

<script>window.SITE_T = ${JSON.stringify({ latest: t.projects.latest, copied: t.ui.copied, locale: t.lang })};</script>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

export async function build() {
  const all = {};
  for (const l of LANGS) all[l] = (await import(`./i18n/${l}.mjs`)).default;
  for (const l of LANGS) {
    const dir = l === "en" ? ROOT : join(ROOT, l);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "index.html"), page(all[l], all));
  }
  return all;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await build();
  console.log(`Generadas ${LANGS.length} páginas.`);
}
