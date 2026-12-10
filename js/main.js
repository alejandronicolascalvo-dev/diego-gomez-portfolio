/**
 * Lógica del portfolio: idioma, pintado de contenido, filtros, navegación
 * y un pequeño router propio para las vistas de detalle.
 * Sin librerías externas: JavaScript nativo (ES6+).
 *
 * Cómo funcionan las URLs:
 *   #about, #races...           → anclas normales de la página principal (one-page)
 *   #/race/navalosa-2025        → vista de detalle de una carrera
 *   #/launch/scott-gambler      → vista de detalle de un viaje
 *   #/test/amflow-pr-carbon-pro → vista de detalle de una prueba
 */
(() => {
  "use strict";

  const LANGS = ["en", "es"];
  const LOCALES = { en: "en-GB", es: "es-ES" };

  // Cada tipo de ruta: de qué lista sale y a qué sección de la portada vuelve
  const COLLECTIONS = {
    race: { items: () => DATA.races, section: "races" },
    launch: { items: () => DATA.launches, section: "launches" },
    test: { items: () => DATA.tests, section: "tests" }
  };

  const mainEl = document.getElementById("main");
  const detailEl = document.getElementById("detail");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = detectLang();
  let currentFilter = "all";
  let currentRoute = null;       // { type, slug } cuando hay una vista de detalle abierta
  let savedScroll = null;        // { section, y }: dónde estaba el usuario antes de abrir un detalle

  /* ---------- Utilidades ---------- */

  // Escapa texto antes de meterlo en innerHTML (evita inyección de HTML)
  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Devuelve el texto en el idioma activo; acepta string u objeto {en, es}
  const tr = (value) => (typeof value === "string" ? value : value[lang] ?? value.en);

  const t = (key) => I18N[lang][key] ?? I18N.en[key] ?? key;

  const formatDate = (iso) =>
    new Intl.DateTimeFormat(LOCALES[lang], { month: "short", year: "numeric" }).format(new Date(iso));

  const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const ytUrl = (id) => `https://youtu.be/${id}`;
  const routeUrl = (type, slug) => `#/${type}/${slug}`;

  // Título grande de cada detalle. En carreras es el lugar, porque varias se llaman "Copa de España"
  const titleOf = (type, item) =>
    type === "race" ? tr(item.title) : type === "launch" ? `${item.brand} ${item.product}` : item.name;

  const ICONS = {
    article: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };

  /* ---------- Idioma ---------- */

  // Prioridad: ?lang= en la URL > elección guardada > idioma del navegador > inglés
  function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || "en").slice(0, 2);
    return LANGS.includes(nav) ? nav : "en";
  }

  function setLang(newLang) {
    lang = newLang;
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang);
    });

    renderAll();
    const route = parseRoute(location.hash);
    if (route && currentRoute) renderDetail(route); // re-traduce el detalle abierto
    else document.title = t("meta.title");
  }

  /* ---------- Pintado de la portada ---------- */

  function linkButton(type, url) {
    return `<a class="link-btn" href="${esc(url)}" target="_blank" rel="noopener">${ICONS[type]}<span>${esc(t("card." + type))}</span></a>`;
  }

  function thumb(id) {
    // Si la miniatura no carga (p. ej. YouTube bloqueado en China) se queda un fondo de color
    return `<div class="thumb">
      <img src="${ytThumb(id)}" alt="" loading="lazy" onerror="this.remove()">
      <span class="thumb-play">${ICONS.video}</span>
    </div>`;
  }

  function renderRaces() {
    document.getElementById("race-list").innerHTML = DATA.races
      .map((race) => `
        <li class="race reveal">
          <div class="race-meta">
            <time datetime="${race.date}">${esc(formatDate(race.date))}</time>
            ${race.first ? `<span class="tag">${esc(t("race.first"))}</span>` : ""}
          </div>
          <div class="race-body">
            <div class="race-text">
              <h3><a class="card-link" href="${routeUrl("race", race.slug)}">${esc(race.name)}</a> <small>· ${esc(tr(race.place))}</small></h3>
              <div class="results">${race.results.map((r) => `<span class="result">${esc(tr(r))}</span>`).join("")}</div>
              <p>${esc(tr(race.text))}</p>
              <span class="more">${esc(t("detail.more"))} ${ICONS.arrow}</span>
            </div>
            ${race.image ? `<figure class="race-photo"><img src="${race.image}" alt="" loading="lazy"></figure>` : ""}
          </div>
        </li>`)
      .join("");
  }

  function renderLaunches() {
    document.getElementById("launch-list").innerHTML = DATA.launches
      .map((l) => `
        <article class="launch-card reveal">
          ${thumb(l.video)}
          <div class="card-body">
            <p class="card-place"><span class="country">${esc(l.country)}</span>${esc(tr(l.place))}${l.cover ? coverTag() : ""}</p>
            <h3><a class="card-link" href="${routeUrl("launch", l.slug)}"><span>${esc(l.brand)}</span> ${esc(l.product)}</a></h3>
            <p>${esc(tr(l.text))}</p>
            <div class="card-links">
              ${l.articles.map((url) => linkButton("article", url)).join("")}
              ${linkButton("video", ytUrl(l.video))}
            </div>
          </div>
        </article>`)
      .join("");
  }

  function renderTests() {
    document.getElementById("test-list").innerHTML = DATA.tests
      .map((b) => `
        <article class="test-card reveal" data-cat="${b.cat}" ${currentFilter !== "all" && currentFilter !== b.cat ? "hidden" : ""}>
          ${thumb(b.video)}
          <div class="card-body">
            <div class="card-tags">${testTags(b)}</div>
            <h3><a class="card-link" href="${routeUrl("test", b.slug)}">${esc(b.name)}</a></h3>
            <p>${esc(tr(b.text))}</p>
            <div class="card-links">
              ${b.article ? linkButton("article", b.article) : ""}
              ${linkButton("video", ytUrl(b.video))}
            </div>
          </div>
        </article>`)
      .join("");
  }

  function testTags(b) {
    const cat = b.cat === "urban" ? t("filter.urban") : b.cat === "emtb" ? "eMTB" : "MTB";
    return `<span class="tag tag-cat">${esc(cat)}</span>` +
      (b.chinese ? `<span class="tag tag-cn">${esc(t("card.chinese"))}</span>` : "") +
      (b.cover ? coverTag() : "");
  }

  const coverTag = () => `<span class="tag tag-cover">${esc(t("card.cover"))}</span>`;

  // Todo lo que salió en portada de BIKE (viajes + pruebas), cada portada enlaza a su detalle
  function renderCovers() {
    const covers = [
      ...DATA.launches.filter((l) => l.cover).map((l) => ({ type: "launch", item: l })),
      ...DATA.tests.filter((b) => b.cover).map((b) => ({ type: "test", item: b }))
    ];
    document.getElementById("cover-list").innerHTML = covers
      .map(({ type, item }) => `
        <a class="cover reveal" href="${routeUrl(type, item.slug)}">
          <img src="${item.cover}" alt="${esc(t("detail.cover"))}: ${esc(titleOf(type, item))}" loading="lazy" width="600" height="800">
          <span class="cover-label">${esc(titleOf(type, item))}</span>
        </a>`)
      .join("");
  }

  function renderAll() {
    renderRaces();
    renderLaunches();
    renderCovers();
    renderTests();
    observeReveals();
  }

  /* ---------- Vista de detalle ---------- */

  function parseRoute(hash) {
    const match = /^#\/(race|launch|test)\/([\w-]+)$/.exec(hash);
    if (!match) return null;
    const [, type, slug] = match;
    const items = COLLECTIONS[type].items();
    const index = items.findIndex((item) => item.slug === slug);
    return index === -1 ? null : { type, slug, index, items, item: items[index] };
  }

  function detailHero(route) {
    const { type, item } = route;
    let meta = "";

    if (type === "race") {
      meta = `<p class="detail-meta">${esc(item.name)} · ${esc(formatDate(item.date))} · ${esc(tr(item.place))}</p>
        <div class="results">${item.results.map((r) => `<span class="result">${esc(tr(r))}</span>`).join("")}</div>`;
    } else if (type === "launch") {
      meta = `<p class="detail-meta"><span class="country">${esc(item.country)}</span>${esc(tr(item.place))}</p>`;
    } else {
      meta = `<div class="card-tags">${testTags(item)}</div>`;
    }

    // Fondo: la foto propia si la hay; si no, la miniatura del vídeo desenfocada; si no, el patrón de curvas
    let bg = "";
    let variant = "detail-hero--pattern";
    if (item.image) {
      bg = `<img class="detail-photo" src="${item.image}" alt=""${item.imagePos ? ` style="object-position:${esc(item.imagePos)}"` : ""}>` +
        (item.credit ? `<span class="photo-credit">${esc(t("photo.credit"))}: ${esc(item.credit)}</span>` : "");
      variant = "detail-hero--photo" + (item.heroAlign === "center" ? " detail-hero--center" : "");
    } else if (item.cover) {
      // Sin foto propia: la portada de BIKE desenfocada de fondo
      bg = `<img class="detail-bg" src="${item.cover}" alt="">`;
      variant = "";
    } else if (item.video) {
      bg = `<img class="detail-bg" src="${ytThumb(item.video)}" alt="" onerror="this.remove()">`;
      variant = "";
    }

    return `
      <header class="detail-hero ${variant}">
        ${bg}
        <div class="container detail-hero-inner">
          <a class="back-link" href="#${COLLECTIONS[type].section}">← ${esc(t("detail.back"))}</a>
          <p class="eyebrow">${esc(t("detail." + type))} · ${String(route.index + 1).padStart(2, "0")}/${String(route.items.length).padStart(2, "0")}</p>
          <h1 class="detail-title" tabindex="-1">${esc(titleOf(type, item))}</h1>
          ${meta}
        </div>
      </header>`;
  }

  function detailVideo(id, title) {
    // "Lite embed": solo se carga el iframe de YouTube al pulsar → la página va más rápida
    return `
      <div class="video-embed">
        <button type="button" class="video-poster" data-video="${id}" aria-label="${esc(t("detail.play"))}: ${esc(title)}">
          <img src="${ytThumb(id)}" alt="" loading="lazy" onerror="this.remove()">
          <span class="thumb-play thumb-play--big">${ICONS.video}</span>
        </button>
      </div>`;
  }

  function renderDetail(route) {
    const { type, item, items, index } = route;
    const title = titleOf(type, item);
    const paragraphs = item.story ? tr(item.story) : [tr(item.text)];

    const links = [
      ...(item.articles || (item.article ? [item.article] : [])).map((url) => linkButton("article", url)),
      item.video ? `<a class="link-btn" href="${ytUrl(item.video)}" target="_blank" rel="noopener">${ICONS.video}<span>${esc(t("detail.youtube"))}</span></a>` : ""
    ].join("");

    const prev = items[(index - 1 + items.length) % items.length];
    const next = items[(index + 1) % items.length];

    detailEl.innerHTML = `
      <article class="detail-view">
        ${detailHero(route)}
        <div class="container detail-body">
          <div class="detail-story">
            ${paragraphs.map((p, i) => `<p${i === 0 ? ' class="lead"' : ""}>${esc(p)}</p>`).join("")}
          </div>
          <aside class="detail-side">
            ${item.video ? detailVideo(item.video, title) : ""}
            ${item.cover ? `
              <figure class="detail-cover">
                <img src="${item.cover}" alt="${esc(t("detail.cover"))}: ${esc(title)}" loading="lazy">
                <figcaption>${esc(t("detail.cover"))}</figcaption>
              </figure>` : ""}
            ${links ? `<h2 class="side-title">${esc(t("detail.links"))}</h2><div class="card-links">${links}</div>` : ""}
          </aside>
        </div>
        <nav class="detail-pager container" aria-label="${esc(t("detail." + type))}">
          <a href="${routeUrl(type, prev.slug)}" class="pager-link">
            <small>← ${esc(t("detail.prev"))}</small><b>${esc(titleOf(type, prev))}</b>
          </a>
          <a href="${routeUrl(type, next.slug)}" class="pager-link pager-next">
            <small>${esc(t("detail.next"))} →</small><b>${esc(titleOf(type, next))}</b>
          </a>
        </nav>
      </article>`;

    document.title = `${title} — Diego Gómez`;
  }

  // Cambia el DOM con la View Transitions API si el navegador la soporta (Chrome, Edge, Safari 18+)
  // Devuelve una promesa que se cumple cuando el DOM ya está actualizado
  function withTransition(update, direction) {
    document.documentElement.dataset.direction = direction;
    if (!document.startViewTransition || reduceMotion) {
      update();
      return Promise.resolve();
    }
    const transition = document.startViewTransition(update);
    // Si la pestaña está oculta el navegador cancela la animación: no es un error, el DOM ya se actualizó
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
    return transition.updateCallbackDone;
  }

  function openDetail(route) {
    const wasOpen = Boolean(currentRoute);
    if (!wasOpen) savedScroll = { section: COLLECTIONS[route.type].section, y: scrollY };

    const direction = wasOpen && route.index < currentRoute.index ? "back" : "forward";
    currentRoute = { type: route.type, slug: route.slug, index: route.index };

    withTransition(() => {
      renderDetail(route);
      mainEl.hidden = true;
      detailEl.hidden = false;
      document.body.classList.add("is-detail");
      scrollTo({ top: 0, behavior: "instant" });
    }, direction).then(() => {
      // Mueve el foco al título para lectores de pantalla y teclado
      detailEl.querySelector(".detail-title")?.focus({ preventScroll: true });
    });
  }

  function closeDetail(targetHash) {
    const closing = currentRoute;
    currentRoute = null;

    const done = withTransition(() => {
      detailEl.hidden = true;
      detailEl.innerHTML = "";
      mainEl.hidden = false;
      document.body.classList.remove("is-detail");
      document.title = t("meta.title");

      // Si vuelve a la sección de la que salió (o con el botón "atrás" del navegador),
      // restaura el punto exacto donde estaba
      const section = targetHash.slice(1);
      if (savedScroll && (savedScroll.section === section || !location.hash)) {
        scrollTo({ top: savedScroll.y, behavior: "instant" });
      } else {
        document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
      }
    }, "back");

    // Devuelve el foco a la tarjeta que se abrió
    done.then(() => {
      if (closing) {
        document.querySelector(`.card-link[href="${routeUrl(closing.type, closing.slug)}"]`)?.focus({ preventScroll: true });
      }
    });
  }

  function router() {
    const route = parseRoute(location.hash);
    if (route) {
      openDetail(route);
    } else if (currentRoute) {
      closeDetail(location.hash || "#top");
    } else if (location.hash.startsWith("#/")) {
      history.replaceState(null, "", location.pathname + location.search); // ruta desconocida → portada
    }
  }

  function initDetailEvents() {
    // Carga el vídeo de YouTube solo al pulsar el póster
    detailEl.addEventListener("click", (e) => {
      const poster = e.target.closest(".video-poster");
      if (!poster) return;
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${poster.dataset.video}?autoplay=1&rel=0`;
      iframe.title = poster.getAttribute("aria-label");
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      poster.replaceWith(iframe);
    });

    // Atajos de teclado en el detalle: Esc = volver, ←/→ = anterior/siguiente
    addEventListener("keydown", (e) => {
      if (!currentRoute || e.target.closest?.("input, textarea, iframe")) return;
      if (e.key === "Escape") location.hash = "#" + COLLECTIONS[currentRoute.type].section;
      if (e.key === "ArrowLeft") detailEl.querySelector(".pager-link")?.click();
      if (e.key === "ArrowRight") detailEl.querySelector(".pager-next")?.click();
    });

    addEventListener("hashchange", router);
  }

  /* ---------- Filtros de pruebas ---------- */

  function initFilters() {
    document.querySelectorAll(".filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
        document.querySelectorAll(".test-card").forEach((card) => {
          card.hidden = currentFilter !== "all" && card.dataset.cat !== currentFilter;
        });
      });
    });
  }

  /* ---------- Navegación ---------- */

  function initNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", !open);
      nav.classList.toggle("is-open", !open);
    });
    // Cierra el menú móvil al pulsar un enlace
    nav.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });

    // Resalta en el menú la sección visible
    const links = [...nav.querySelectorAll("a")];
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("is-current", a.hash === "#" + entry.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((a) => {
      const section = document.querySelector(a.hash);
      if (section) spy.observe(section);
    });

    const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 10 || Boolean(currentRoute));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Animación de aparición ---------- */

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Inicio ---------- */

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
  // El PDF se genera con la hoja de estilos @media print (css/styles.css)
  // Antes de imprimir: muestra todo y carga ya las imágenes "lazy" para que no salgan huecos en el PDF
  function prepareForPrint() {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    const imgs = [...mainEl.querySelectorAll('img[loading="lazy"]')];
    imgs.forEach((img) => (img.loading = "eager"));
    return Promise.all(imgs.map((img) => (img.complete ? null : new Promise((ok) => {
      img.addEventListener("load", ok, { once: true });
      img.addEventListener("error", ok, { once: true });
    }))));
  }
  addEventListener("beforeprint", prepareForPrint); // también con Cmd+P
  document.getElementById("print-btn").addEventListener("click", async () => {
    await prepareForPrint();
    window.print();
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  initFilters();
  initNav();
  initDetailEvents();
  setLang(lang);
  router(); // por si se entra directamente con un enlace a un detalle
})();
