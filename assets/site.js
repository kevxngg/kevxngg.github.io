// Comportamiento de la web: dock, idioma, pestañas, paneles de proyecto, paleta de comandos y datos en vivo.
(function () {
  "use strict";
  var T = window.SITE_T || {};
  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var y = $("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());

  // Hora local de Bogotá
  var clock = $("[data-clock]");
  if (clock && window.Intl) {
    var fmt;
    try { fmt = new Intl.DateTimeFormat(T.locale || undefined, { hour: "2-digit", minute: "2-digit", timeZone: "America/Bogota" }); } catch (e) { fmt = null; }
    var tick = function () { if (fmt) clock.textContent = "Bogotá · " + fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
  }

  // Foco de luz que sigue al puntero en las tarjetas (decorativo, solo con ratón)
  if (finePointer && !reduce) {
    $$(".tile").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  // Recorrido del punto del flujo: de la primera a la última etapa
  var pipe = $(".pipe");
  var dot = $(".pipe-dot");
  function measurePipe() {
    if (!pipe || !dot) return;
    var nodes = $$(".node", pipe);
    if (nodes.length < 2) return;
    var a = nodes[0].getBoundingClientRect(), b = nodes[nodes.length - 1].getBoundingClientRect();
    dot.style.setProperty("--run", Math.abs(b.left - a.left) + "px");
  }
  measurePipe();
  window.addEventListener("resize", measurePipe);

  // Menú de idioma
  var langBtn = $(".lang-btn");
  var langMenu = $("#lang-menu");
  function setLang(open, focusBtn) {
    if (!langBtn || !langMenu) return;
    langBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { langMenu.hidden = false; var cur = $('[aria-current="true"]', langMenu) || $("a", langMenu); if (cur) cur.focus(); }
    else { langMenu.hidden = true; if (focusBtn) langBtn.focus(); }
  }
  if (langBtn && langMenu) {
    langBtn.addEventListener("click", function () { setLang(langBtn.getAttribute("aria-expanded") !== "true"); });
    doc.addEventListener("click", function (e) { if (!langMenu.hidden && !langMenu.contains(e.target) && !langBtn.contains(e.target)) setLang(false); });
    langMenu.addEventListener("focusout", function (e) {
      if (!langMenu.hidden && (!e.relatedTarget || !langMenu.contains(e.relatedTarget)) && e.relatedTarget !== langBtn) setLang(false);
    });
    langMenu.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); setLang(false, true); return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      var items = $$("a", langMenu), i = items.indexOf(doc.activeElement);
      items[e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length].focus();
    });
    $$("a[data-lang]", langMenu).forEach(function (a) {
      a.addEventListener("click", function () { try { localStorage.setItem("lang", a.getAttribute("data-lang")); } catch (e) {} });
    });
  }

  // Entradas al aparecer en pantalla
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add("in"); });

  // Sección activa en el dock
  var navLinks = {};
  $$(".dock [data-nav]").forEach(function (a) { navLinks[a.getAttribute("data-nav")] = a; });
  var secs = ["home", "work", "experience", "projects", "contact"].map(function (id) { return doc.getElementById(id); }).filter(Boolean);
  function markActive() {
    var line = window.innerHeight * 0.4, cur = secs.length ? secs[0].id : null;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= line) cur = s.id; });
    if (window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 2 && secs.length) cur = secs[secs.length - 1].id;
    Object.keys(navLinks).forEach(function (id) {
      if (id === cur && id !== "home") navLinks[id].setAttribute("aria-current", "true"); else navLinks[id].removeAttribute("aria-current");
    });
  }
  markActive();
  window.addEventListener("scroll", markActive, { passive: true });
  window.addEventListener("resize", markActive);

  // Pestañas de servicios (patrón ARIA con flechas)
  var tablist = $(".tablist");
  if (tablist) {
    var tabs = $$(".tab", tablist), ind = $(".tab-ind", tablist);
    var moveInd = function (tab) { if (ind) ind.style.setProperty("--ty", (tab.offsetTop - 6) + "px"); };
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var p = doc.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      moveInd(tab);
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % tabs.length;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(tabs[n], true); }
      });
    });
    moveInd(tabs[0]);
    window.addEventListener("resize", function () { var s = $('.tab[aria-selected="true"]', tablist); if (s) moveInd(s); });
  }

  // Paneles laterales de proyectos
  var lastFocus = null;
  function openDrawer(id) {
    var d = doc.getElementById("d-" + id);
    if (!d || typeof d.showModal !== "function") return false;
    lastFocus = doc.activeElement;
    d.classList.remove("closing");
    d.showModal();
    doc.body.classList.add("locked");
    return true;
  }
  function closeDrawer(d) {
    if (!d.open || d.classList.contains("closing")) return;
    d.classList.add("closing");
    var done = function () { d.classList.remove("closing"); d.close(); };
    var ms = reduce ? 200 : 280;
    setTimeout(done, ms);
  }
  $$(".drawer").forEach(function (d) {
    d.addEventListener("cancel", function (e) { e.preventDefault(); closeDrawer(d); });
    d.addEventListener("click", function (e) { if (e.target === d) closeDrawer(d); });
    d.addEventListener("close", function () {
      doc.body.classList.remove("locked");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    $$("[data-close]", d).forEach(function (b) { b.addEventListener("click", function () { closeDrawer(d); }); });
  });
  $$("[data-project]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (openDrawer(a.getAttribute("data-project"))) e.preventDefault();
    });
  });

  // Aviso breve
  var toast = $(".toast"), toastTimer;
  function notify(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  // Paleta de comandos (Ctrl/⌘ + K o /)
  var cmd = $("#cmd");
  if (cmd && typeof cmd.showModal === "function") {
    var input = $("input", cmd), items = $$(".cmd-list li", cmd), empty = $(".cmd-empty", cmd), cmdBtn = $(".cmd-btn"), active = -1;
    var visible = function () { return items.filter(function (li) { return !li.hidden; }); };
    var highlight = function (i) {
      var v = visible();
      items.forEach(function (li) { li.setAttribute("aria-selected", "false"); });
      if (!v.length) { active = -1; input.removeAttribute("aria-activedescendant"); return; }
      active = (i + v.length) % v.length;
      v[active].setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", v[active].id);
      v[active].scrollIntoView({ block: "nearest" });
    };
    var norm = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var filter = function () {
      var q = norm(input.value.trim());
      items.forEach(function (li) { li.hidden = q && norm(li.textContent).indexOf(q) < 0; });
      empty.hidden = visible().length > 0;
      highlight(0);
    };
    var openCmd = function () {
      if (cmd.open) return;
      input.value = "";
      filter();
      cmd.showModal();
      input.focus();
      if (cmdBtn) cmdBtn.setAttribute("aria-expanded", "true");
    };
    var closeCmd = function () { if (cmd.open) cmd.close(); };
    cmd.addEventListener("close", function () { if (cmdBtn) cmdBtn.setAttribute("aria-expanded", "false"); });
    cmd.addEventListener("click", function (e) { if (e.target === cmd) closeCmd(); });
    var run = function (li) {
      if (!li) return;
      var a = li.getAttribute("data-action"), arg = a.slice(a.indexOf(":") + 1);
      closeCmd();
      if (a.indexOf("go:") === 0) {
        var t = doc.getElementById(arg);
        if (t) { t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
      } else if (a.indexOf("project:") === 0) {
        openDrawer(arg);
      } else if (a.indexOf("open:") === 0) {
        window.open(arg, "_blank", "noopener");
      } else if (a.indexOf("lang:") === 0) {
        try { localStorage.setItem("lang", arg); } catch (e) {}
        location.href = arg === "en" ? "/" : "/" + arg + "/";
      } else if (a === "copy") {
        var link = location.origin + location.pathname;
        var ok = function () { notify(T.copied || "Copied"); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(ok, ok); else ok();
      }
    };
    input.addEventListener("input", filter);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); highlight(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); highlight(active - 1); }
      else if (e.key === "Enter") { e.preventDefault(); run(visible()[active]); }
    });
    items.forEach(function (li) {
      li.addEventListener("click", function () { run(li); });
      li.addEventListener("pointermove", function () { var i = visible().indexOf(li); if (i !== active) highlight(i); });
    });
    if (cmdBtn) cmdBtn.addEventListener("click", openCmd);
    doc.addEventListener("keydown", function (e) {
      var tag = (doc.activeElement && doc.activeElement.tagName) || "";
      var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (doc.activeElement && doc.activeElement.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); if (cmd.open) closeCmd(); else openCmd(); }
      else if (e.key === "/" && !typing && !cmd.open && !$(".drawer[open]")) { e.preventDefault(); openCmd(); }
    });
  }

  // Última build de Monitor desde GitHub (si falla, la etiqueta queda oculta)
  var badge = $("[data-monitor-build]");
  if (badge && window.fetch && T.latest) {
    fetch("https://api.github.com/repos/kevxngg/monitor-root/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var m = d && typeof d.tag_name === "string" ? d.tag_name.match(/(\d+)/) : null;
        if (!m) return;
        badge.textContent = T.latest.replace("{b}", m[1]);
        badge.hidden = false;
      })
      .catch(function () {});
  }
})();
