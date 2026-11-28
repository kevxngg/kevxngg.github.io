// Pruebas de la web en un Chrome real: node --test tests/
// Usa el Chrome instalado (CHROME_PATH o el canal "chrome") y sirve el repositorio en local.
// La API de GitHub se simula para que las pruebas no dependan de la red ni del límite de peticiones.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LANGS = ["en", "es", "fr", "pt", "de", "it", "ru", "ar", "zh", "ja", "ko"];
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const pagePath = (l) => (l === "en" ? "/" : `/${l}/`);

// Respuesta simulada de la API: una build nueva (999) de Monitor
const RELEASE = { tag_name: "build-999", published_at: "2026-12-01T10:00:00Z", html_url: "https://github.com/kevxngg/monitor-root/releases/tag/build-999", draft: false, prerelease: false };

let server, browser, base;

before(async () => {
  server = http.createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = normalize(join(ROOT, p));
    if (!file.startsWith(normalize(ROOT))) { res.writeHead(403).end(); return; }
    try { const body = await readFile(file); res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }).end(body); }
    catch { res.writeHead(404).end("not found"); }
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}`;
  const opts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };
  browser = await chromium.launch(opts);
});
after(async () => { await browser?.close(); server?.close(); });

async function open(lang, { width = 1440, height = 900, reducedMotion = "no-preference", js = true, apiDown = false, path, remember = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion, javaScriptEnabled: js, locale: lang });
  if (remember) await ctx.addInitScript((l) => { try { localStorage.setItem("lang", l); } catch (e) {} }, lang);
  await ctx.route("https://api.github.com/**", (route) => apiDown
    ? route.fulfill({ status: 403, contentType: "application/json", body: "{}" })
    : route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(RELEASE) }));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !apiDown) errors.push(m.text()); });
  page.on("requestfailed", (r) => errors.push(`failed: ${r.url()}`));
  page.on("response", (r) => { if (r.url().startsWith(base) && r.status() >= 400) errors.push(`${r.status()}: ${r.url()}`); });
  await page.goto(base + (path || pagePath(lang)), { waitUntil: "load" });
  return { page, ctx, errors };
}

for (const lang of LANGS) {
  test(`${lang}: carga sin errores, metadatos, estructura y enlaces entre idiomas`, async () => {
    const { page, ctx, errors } = await open(lang);
    await page.waitForTimeout(500);
    assert.deepEqual(errors, []);
    const m = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.hreflang),
      og: document.querySelector('meta[property="og:image"]')?.content,
      ld: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)["@type"],
      h1: document.querySelectorAll("h1").length,
      nav: document.querySelectorAll("[data-nav]").length,
      jobs: document.querySelectorAll(".job").length,
      projects: document.querySelectorAll(".row").length,
      drawers: document.querySelectorAll("dialog.drawer").length,
      langs: document.querySelectorAll("#lang-menu a").length,
      current: document.querySelector('#lang-menu a[aria-current="true"]')?.dataset.lang,
      t: typeof window.SITE_T === "object" && /\{b\}/.test(window.SITE_T.latest),
      title: document.title,
    }));
    assert.equal(m.lang, lang);
    assert.equal(m.dir, lang === "ar" ? "rtl" : "ltr");
    assert.equal(m.canonical, `https://kevxngg.github.io${pagePath(lang)}`);
    assert.equal(m.hreflang.length, 12);
    assert.match(m.og, /\/assets\/og\.jpg(\?v=\d+)?$/);
    assert.equal(m.ld, "Person");
    assert.equal(m.h1, 1);
    assert.equal(m.nav, 5);
    assert.equal(m.jobs, 2);
    assert.equal(m.projects, 5);
    assert.equal(m.drawers, 5);
    assert.equal(m.langs, 11);
    assert.equal(m.current, lang);
    assert.ok(m.t, "faltan los textos de la página (SITE_T)");
    assert.ok(!/Lord|Señor/.test(m.title), "el título no debe llevar el alias");
    await ctx.close();
  });

  // Con la fuente del sistema y con una más ancha (como DejaVu Sans en Linux o algunas de Android)
  for (const font of ["", "Verdana, 'DejaVu Sans'"]) {
    test(`${lang}: sin desbordamiento horizontal a 320 px${font ? " con fuente ancha" : ""}`, async () => {
      const { page, ctx } = await open(lang, { width: 320, height: 640 });
      if (font) { await page.addStyleTag({ content: `*{font-family:${font}!important}` }); await page.waitForTimeout(100); }
      const r = await page.evaluate(() => ({
        over: document.documentElement.scrollWidth - window.innerWidth,
        culprits: [...document.querySelectorAll("body *")].filter((e) => {
          const b = e.getBoundingClientRect();
          if (!b.width || (b.right <= innerWidth + 0.5 && b.left >= -0.5) || getComputedStyle(e).position === "fixed") return false;
          if (e.closest("#lang-menu")) return false;
          for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== "visible") return false;
          return true;
        }).slice(0, 4).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]}`),
      }));
      assert.ok(r.over <= 0, `desborda ${r.over}px: ${r.culprits.join(", ")}`);
      await ctx.close();
    });
  }
}

test("la etiqueta de Monitor muestra la última build de la API", async () => {
  const { page, ctx } = await open("es");
  await page.waitForFunction(() => !document.querySelector("[data-monitor-build]").hidden, null, { timeout: 5000 });
  assert.equal(await page.textContent("[data-monitor-build]"), "Última build 999");
  await ctx.close();
});

test("si la API de GitHub falla, la etiqueta queda oculta y no hay errores", async () => {
  const { page, ctx, errors } = await open("en", { apiDown: true });
  await page.waitForTimeout(600);
  assert.equal(await page.evaluate(() => document.querySelector("[data-monitor-build]").hidden), true);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("menú de idioma: abre, flechas, Escape devuelve el foco y Tab fuera lo cierra", async () => {
  const { page, ctx } = await open("es");
  const btn = page.locator(".lang-btn");
  assert.match(await btn.getAttribute("aria-label"), /Español/);
  await btn.click();
  assert.equal(await btn.getAttribute("aria-expanded"), "true");
  assert.equal(await page.evaluate(() => document.activeElement.dataset.lang), "es");
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.evaluate(() => document.activeElement.dataset.lang), "fr");
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => document.getElementById("lang-menu").hidden), true);
  assert.equal(await page.evaluate(() => document.activeElement.classList.contains("lang-btn")), true);
  await btn.click();
  await page.locator('#lang-menu a[data-lang="ko"]').focus();
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.getElementById("lang-menu").hidden), true);
  await ctx.close();
});

test("elegir un idioma lo recuerda y la portada en inglés redirige a él", async () => {
  const { page, ctx } = await open("es", { remember: false });
  await page.locator(".lang-btn").click();
  await Promise.all([page.waitForURL(/\/fr\/$/), page.locator('#lang-menu a[data-lang="fr"]').click()]);
  assert.equal(await page.evaluate(() => localStorage.getItem("lang")), "fr");
  await page.goto(base + "/");
  await page.waitForURL(/\/fr\/$/);
  await ctx.close();
});

test("el enlace para saltar al contenido es lo primero con Tab y se ve", async () => {
  const { page, ctx } = await open("en");
  await page.keyboard.press("Tab");
  await page.waitForTimeout(300); // la entrada del enlace dura 200 ms
  const r = await page.evaluate(() => ({ cls: document.activeElement.className, top: document.activeElement.getBoundingClientRect().top }));
  assert.equal(r.cls, "skip");
  assert.ok(r.top >= 0, "el enlace debe verse al recibir el foco");
  await ctx.close();
});

test("con movimiento reducido no queda contenido oculto tras recorrer la página", async () => {
  const { page, ctx } = await open("es", { reducedMotion: "reduce" });
  for (let y = 0; y < 12; y++) { await page.mouse.wheel(0, 900); await page.waitForTimeout(80); }
  await page.waitForTimeout(500);
  const hidden = await page.evaluate(() => [...document.querySelectorAll(".reveal, .h-in")].filter((e) => parseFloat(getComputedStyle(e).opacity) < 0.99).length);
  assert.equal(hidden, 0);
  await ctx.close();
});

test("sin JavaScript todo el contenido es visible", async () => {
  const { page, ctx } = await open("es", { js: false });
  const hidden = await page.evaluate(() => [...document.querySelectorAll(".reveal, .h-in")].filter((e) => getComputedStyle(e).opacity !== "1").length);
  assert.equal(hidden, 0);
  await ctx.close();
});

test("la navegación marca la sección visible", async () => {
  const { page, ctx } = await open("es");
  for (const id of ["experience", "projects", "contact"]) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ behavior: "instant" }), id);
    await page.waitForTimeout(150);
    assert.equal(await page.evaluate(() => document.querySelector('[data-nav][aria-current="true"]')?.dataset.nav), id);
  }
  await ctx.close();
});

test("el sitemap y robots apuntan a todas las páginas", async () => {
  const sm = await readFile(join(ROOT, "sitemap.xml"), "utf8");
  for (const l of LANGS) assert.ok(sm.includes(`<loc>https://kevxngg.github.io${pagePath(l)}</loc>`), l);
  assert.match(await readFile(join(ROOT, "robots.txt"), "utf8"), /Sitemap: https:\/\/kevxngg\.github\.io\/sitemap\.xml/);
});

test("cada proyecto abre su panel; Escape lo cierra y devuelve el foco", async () => {
  const { page, ctx, errors } = await open("es");
  await page.locator('.row-a[data-project="domaininfo"]').click();
  await page.waitForFunction(() => document.getElementById("d-domaininfo").open);
  assert.equal(page.url().includes("github.com"), false, "no debe salir a GitHub");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("d-domaininfo").open);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.project), "domaininfo");
  assert.equal(await page.evaluate(() => document.body.classList.contains("locked")), false);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("paleta de comandos: Ctrl+K, filtra, flechas y Enter abre el proyecto", async () => {
  const { page, ctx } = await open("es");
  await page.keyboard.press("Control+k");
  assert.equal(await page.evaluate(() => document.getElementById("cmd").open), true);
  await page.keyboard.type("spatial");
  const shown = await page.evaluate(() => [...document.querySelectorAll(".cmd-list li")].filter((l) => !l.hidden).map((l) => l.dataset.action));
  assert.deepEqual(shown, ["project:spatial"]);
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.getElementById("d-spatial").open);
  assert.equal(await page.evaluate(() => document.getElementById("cmd").open), false);
  await ctx.close();
});

test("paleta de comandos: sin resultados muestra el aviso y Escape la cierra", async () => {
  const { page, ctx } = await open("en");
  await page.locator(".cmd-btn").click();
  await page.keyboard.type("zzzz");
  assert.equal(await page.evaluate(() => document.querySelector(".cmd-empty").hidden), false);
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => document.getElementById("cmd").open), false);
  await ctx.close();
});

test("pestañas de servicios: flechas cambian de panel y solo uno es visible", async () => {
  const { page, ctx } = await open("es");
  await page.locator("#tab-0").focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  const r = await page.evaluate(() => ({
    focus: document.activeElement.id,
    selected: [...document.querySelectorAll(".tab")].filter((t) => t.getAttribute("aria-selected") === "true").map((t) => t.id),
    visible: [...document.querySelectorAll(".panel")].filter((p) => !p.hidden).map((p) => p.id),
  }));
  assert.equal(r.focus, "tab-2");
  assert.deepEqual(r.selected, ["tab-2"]);
  assert.deepEqual(r.visible, ["panel-2"]);
  await ctx.close();
});

test("la hora de Bogotá aparece en la tarjeta Ahora", async () => {
  const { page, ctx } = await open("es");
  assert.match(await page.textContent("[data-clock]"), /Bogotá · \d{1,2}:\d{2}/);
  await ctx.close();
});
