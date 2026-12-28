/* App shell: routing, game loading, global search */
(() => {
  "use strict";
  window.__PX_BOOTED = true;
  const PX = window.PX;
  const { $, esc } = PX;
  const filePromises = {};
  const LOADING_DEFAULT_HTML = $("loading").innerHTML;
  let leafletPromise = null;

  function showLoading(msg) {
    const el = $("loading");
    if (!el.querySelector(".loading-ball")) el.innerHTML = LOADING_DEFAULT_HTML;
    const txt = $("loading-text");
    if (txt) txt.textContent = msg || "Loading…";
    el.classList.remove("hidden");
  }

  function hideLoading() {
    $("loading").classList.add("hidden");
  }

  function showLoadingError(msg) {
    const el = $("loading");
    el.innerHTML = `<div class="loading-error"><span>Failed to load data: ${esc(msg)}</span><div class="muted">The CDN or network may have stalled.</div><button class="primary-btn" id="btn-retry-load">Retry</button></div>`;
    el.classList.remove("hidden");
    $("btn-retry-load")?.addEventListener("click", () => {
      showLoading("Retrying…");
      route();
    });
  }

  function loadScriptOnce(src, timeoutMs = 15000, crossOrigin = false) {
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      let settled = false;
      const done = (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (err) {
          s.remove();
          rej(err);
        } else {
          res();
        }
      };
      const timer = setTimeout(() => done(new Error("timed out loading " + src)), timeoutMs);
      if (crossOrigin) s.crossOrigin = "";
      s.async = true;
      s.src = src;
      s.onload = () => done(null);
      s.onerror = () => done(new Error("failed " + src));
      document.head.appendChild(s);
    });
  }

  async function loadScript(src, { timeoutMs = 15000, retries = 1, crossOrigin = false } = {}) {
    let lastErr;
    for (let attempt = 0; attempt <= retries; attempt++) {
      const url = attempt === 0 ? src : `${src}${src.includes("?") ? "&" : "?"}_r=${attempt}&_t=${Date.now()}`;
      try {
        await loadScriptOnce(url, timeoutMs, crossOrigin);
        return;
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr;
  }

  function ensureLeaflet() {
    if (window.L) return Promise.resolve();
    if (!leafletPromise) {
      leafletPromise = loadScript("https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js", { timeoutMs: 8000, retries: 0, crossOrigin: true })
        .catch(() => loadScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", { timeoutMs: 10000, retries: 1, crossOrigin: true }))
        .then(() => {
          if (!window.L) throw new Error("Leaflet failed to initialize");
        })
        .catch((err) => {
          leafletPromise = null;
          throw err;
        });
    }
    return leafletPromise;
  }

  function ensureDataFile(game, file) {
    window.GAME_DATA = window.GAME_DATA || {};
    if (window.GAME_DATA[game] && window.GAME_DATA[game][file]) return Promise.resolve();
    const key = `${game}:${file}`;
    if (!filePromises[key]) {
      const ver = PX.GAMES[game].dataVer || PX.BUILD;
      filePromises[key] = loadScript(`assets/data/${game}/${file}.js?v=${ver}`, { timeoutMs: 15000, retries: 1 })
        .then(() => {
          if (!window.GAME_DATA[game] || !window.GAME_DATA[game][file]) {
            throw new Error(`missing ${game}/${file} data`);
          }
          if (file === "guide" && window.GAME_DATA[game]) {
            delete window.GAME_DATA[game]._chapAvail;
          }
        })
        .catch((err) => {
          delete filePromises[key];
          throw err;
        });
    }
    return filePromises[key];
  }

  async function loadGame(game, view) {
    const needsGuide = view === "map" || view === "guide" || view === "team";
    const required = needsGuide ? ["map", "dex", "guide"] : ["map", "dex"];
    const d0 = window.GAME_DATA && window.GAME_DATA[game];
    const missingAny = !window.L || required.some((f) => !(d0 && d0[f]));
    if (missingAny) showLoading(`Loading ${PX.GAMES[game].label}…`);

    await Promise.all([ensureLeaflet(), ...required.map((f) => ensureDataFile(game, f))]);

    // Preload guide in the background when landing on map/dex/types so switching tabs is instant
    if (!needsGuide) ensureDataFile(game, "guide").catch(() => {});

    const d = window.GAME_DATA[game];
    if (!d || !d.map) throw new Error("No data for " + game);
    PX.state.game = game;
    PX.state.data = d;
    if (!d._indexed) {
      PX.buildIndexes();
      d._indexed = true;
    }
    document.body.dataset.game = game;
    syncGameSwitch(game);
    document.title = `PokéAtlas · ${PX.GAMES[game].label}`;
    localStorage.setItem("pokeatlas_last_game", game);
    if ($("search-input")) $("search-input").value = "";
    $("search-results")?.classList.add("hidden");
    PX.closeDrawer();
    PX.mapView.onGameLoaded();
    PX.dexView && PX.dexView.onGameLoaded();
    PX.teamView && PX.teamView.onGameLoaded();
    PX.guideView && PX.guideView.onGameLoaded();
    PX.typesView && PX.typesView.onGameLoaded();
    hideLoading();
  }

  function syncGameSwitch(game) {
    const trigger = $("game-trigger");
    document.querySelectorAll(".game-btn").forEach((b) => {
      const on = b.dataset.game === game;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", String(on));
      if (!on) return;
      trigger.querySelector("img").src = b.querySelector("img").src;
      trigger.querySelector("b").textContent = PX.GAMES[game].short;
      trigger.querySelector("small").textContent = b.querySelector("small").textContent;
      trigger.title = PX.GAMES[game].label;
      trigger.setAttribute("aria-label", `Choose game, current: ${PX.GAMES[game].label}`);
    });
  }

  function bindGameMenu() {
    const trigger = $("game-trigger");
    const menu = $("game-menu");
    const items = [...menu.querySelectorAll(".game-btn")];
    const isOpen = () => !menu.classList.contains("hidden");
    const setOpen = (open) => {
      menu.classList.toggle("hidden", !open);
      trigger.setAttribute("aria-expanded", String(open));
    };
    const openAt = (item) => {
      setOpen(true);
      (item || items.find((b) => b.classList.contains("active")) || items[0]).focus();
    };

    trigger.addEventListener("click", () => (isOpen() ? setOpen(false) : openAt()));
    trigger.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      openAt();
    });
    menu.addEventListener("keydown", (e) => {
      const i = items.indexOf(document.activeElement);
      const next = {
        ArrowDown: items[(i + 1) % items.length],
        ArrowUp: items[(i - 1 + items.length) % items.length],
        Home: items[0],
        End: items[items.length - 1],
      }[e.key];
      if (next) {
        e.preventDefault();
        next.focus();
      } else if (e.key === "Escape") {
        // keep the global Escape handler from also closing the detail drawer
        e.stopPropagation();
        setOpen(false);
        trigger.focus();
      }
    });
    items.forEach((b) =>
      b.addEventListener("click", () => {
        setOpen(false);
        trigger.focus();
        location.hash = `#/${b.dataset.game}/${PX.state.view || "map"}`;
      })
    );
    // capture phase: the map swallows some pointer events before they bubble
    document.addEventListener("pointerdown", (e) => {
      if (isOpen() && !e.target.closest(".game-switch")) setOpen(false);
    }, true);
    menu.addEventListener("focusout", (e) => {
      if (e.relatedTarget && !e.relatedTarget.closest(".game-switch")) setOpen(false);
    });
  }

  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const [pathPart, query = ""] = h.split("?");
    const parts = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
    const params = new URLSearchParams(query);
    return { game: parts[0], view: parts[1], arg: parts.slice(2).join("/"), params };
  }

  function setView(view) {
    PX.state.view = view;
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${view}`));
    document.querySelectorAll(".view-tabs a").forEach((a) => {
      a.classList.toggle("active", a.dataset.view === view);
      a.href = `#/${PX.state.game}/${a.dataset.view}`;
    });
    document.body.dataset.view = view;
    if (view === "map" && PX.mapView.map) PX.mapView.onShown();
    if (view !== "map") {
      PX.closeDrawer();
      PX.mapView.closeFilterPopover && PX.mapView.closeFilterPopover();
    }
  }

  let routing = false;
  let reroute = false;
  async function route() {
    if (routing) {
      reroute = true;
      return;
    }
    routing = true;
    try {
      let { game, view, arg, params } = parseHash();
      if (!PX.GAMES[game]) {
        game = localStorage.getItem("pokeatlas_last_game") || "frlg";
        if (!PX.GAMES[game]) game = "frlg";
        history.replaceState(null, "", `#/${game}/map`);
        view = "map";
      }
      if (!["map", "guide", "dex", "team", "types"].includes(view)) view = "map";
      if (PX.state.game !== game) {
        await loadGame(game, view);
      } else if ((view === "map" || view === "guide" || view === "team") && !(PX.state.data && PX.state.data.guide)) {
        showLoading(`Loading ${PX.GAMES[game].short} walkthrough…`);
        await ensureDataFile(game, "guide");
        hideLoading();
      }
      setView(view);
      if (view === "map") {
        PX.guideView && PX.guideView.syncSidebar();
        const m = params.get("m");
        const z = params.get("z");
        const sp = params.get("sp");
        if (m) PX.mapView.selectMarker(m, true, sp);
        else if (z) PX.mapView.openZone(z, true);
      } else if (view === "dex") PX.dexView.show(arg);
      else if (view === "guide") PX.guideView.show(arg);
      else if (view === "team") PX.teamView.show(arg);
      else if (view === "types") PX.typesView.show(arg);
    } catch (e) {
      console.error(e);
      showLoadingError(e && e.message ? e.message : String(e));
    } finally {
      routing = false;
      if (reroute) {
        reroute = false;
        route();
      }
    }
  }

  // ---------------- Global search ----------------
  function runSearch(q) {
    const box = $("search-results");
    q = q.trim();
    if (q.length < 2) {
      box.classList.add("hidden");
      return;
    }
    const nq = PX.norm(q);
    const d = PX.state.data;
    if (!d || !d.speciesByNorm) return; // still loading
    const res = [];
    // Pokémon
    for (const p of d.dex.species) {
      if (PX.norm(p.name).includes(nq) || String(p.nat) === q) {
        const av = PX.sourceCount(p.name);
        res.push({ kind: "dex", score: PX.norm(p.name).startsWith(nq) ? 0 : 1, html: `${PX.pokeIcon(p.name)}<span class="sr-title">${esc(p.name)}</span><span class="sr-sub">#${p.nat} · ${av ? "Pokédex + " + av + " locations" : "Pokédex"}${PX.isCaught(p.name) ? " · ✓ Caught" : ""}</span>`, go: () => PX.go(`dex/${encodeURIComponent(p.name)}`) });
      }
    }
    // Zones
    const seenZ = new Set();
    for (const L of d.map.layers)
      for (const z of L.zones || []) {
        if (seenZ.has(z.name) || !PX.norm(z.name).includes(nq)) continue;
        seenZ.add(z.name);
        res.push({ kind: "zone", score: 0.5, html: `<span class="sr-emoji">📍</span><span class="sr-title">${esc(z.name)}</span><span class="sr-sub">${esc(L.name)}</span>`, go: () => PX.go(`map?z=${encodeURIComponent(z.id)}`) });
      }
    // Markers
    let markerMatches = 0;
    for (const m of d.map.markers) {
      if (m.category === "location" && !PX.GAMES[PX.state.game].openWorld) continue; // plain doorways; open-world games list fly points and stakes here
      if (!PX.markerMatchesQuery(m, q)) continue;
      markerMatches++;
      const c = PX.CATEGORIES[m.category] || {};
      const icon = m.trade ? "⇄" : (m.sub && PX.SUB_ICONS[m.sub]) || c.icon || "•";
      res.push({ kind: "marker", score: PX.norm(m.title).startsWith(nq) ? 1 : 2, html: `<span class="sr-emoji">${icon}</span><span class="sr-title">${esc(m.title)}</span><span class="sr-sub">${esc(m.map || "")}${PX.isFound(m.id) ? " · ✓" : ""}</span>`, go: () => PX.go(`map?m=${encodeURIComponent(m.id)}`) });
    }
    const goFilterMap = (fn) => {
      if (PX.state.view !== "map") {
        history.replaceState(null, "", `#/${PX.state.game}/map`);
        setView("map");
      }
      PX.closeDrawer();
      fn();
    };
    const subMatches = (d.map.allSubs || []).filter((s) => {
      const nl = PX.norm(s.label);
      return nl.includes(nq) || (nq.endsWith("s") && nl.includes(nq.slice(0, -1)));
    });
    const exactSub = subMatches.find((s) => {
      const nl = PX.norm(s.label);
      return nl === nq || nl + "s" === nq || nq + "s" === nl;
    }) || (subMatches.length === 1 && PX.norm(subMatches[0].label).startsWith(nq) ? subMatches[0] : null);
    const hasDexOrZone = res.some((r) => r.kind === "dex" || r.kind === "zone");
    if (exactSub) {
      res.push({
        kind: "filter",
        cls: "sr-filter-action",
        score: -1,
        html: `<span class="sr-emoji">${exactSub.icon}</span><span class="sr-title">Filter map: Only ${esc(exactSub.label)}</span><span class="sr-sub">Show only these ${exactSub.count} marker${exactSub.count === 1 ? "" : "s"} on the map</span>`,
        go: () => goFilterMap(() => PX.mapView.soloSub(exactSub.cat, exactSub.key, { force: true, autoSwitchLayer: true, fitMatches: true })),
      });
    } else if (markerMatches > 0) {
      res.push({
        kind: "filter",
        cls: "sr-filter-action",
        score: hasDexOrZone ? 0.8 : -1,
        html: `<span class="sr-emoji">${PX.svg("filter", 18)}</span><span class="sr-title">Filter map to “${esc(q)}”</span><span class="sr-sub">Show only ${markerMatches} matching marker${markerMatches === 1 ? "" : "s"} on the map</span>`,
        go: () => goFilterMap(() => PX.mapView.applyTextFilter(q, { clearCats: true, matchExactSub: true, autoSwitchLayer: true, fitMatches: true })),
      });
    }
    res.sort((a, b) => a.score - b.score);
    const top = res.slice(0, 40);
    box.innerHTML = top.length ? top.map((r, i) => `<button class="sr-row${r.cls ? " " + r.cls : ""}" data-i="${i}">${r.html}</button>`).join("") + (res.length > 40 ? `<div class="sr-more">+${res.length - 40} more…</div>` : "") : `<div class="sr-more">No results</div>`;
    box.classList.remove("hidden");
    box.querySelectorAll(".sr-row").forEach((b) =>
      b.addEventListener("click", () => {
        top[+b.dataset.i].go();
        box.classList.add("hidden");
        $("search-input").blur();
      })
    );
  }

  const mobileMq = window.matchMedia("(max-width: 820px)");

  function syncSidebarUI() {
    const mobile = mobileMq.matches;
    const open = mobile ? document.body.classList.contains("sidebar-open") : !PX.state.sidebarCollapsed;
    document.body.classList.toggle("sidebar-collapsed", !!PX.state.sidebarCollapsed);
    const menuBtn = $("btn-menu");
    const edgeBtn = $("btn-sidebar-toggle");
    const sidebar = $("sidebar");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.classList.toggle("active", open);
    }
    if (edgeBtn) {
      edgeBtn.setAttribute("aria-expanded", String(open));
      edgeBtn.setAttribute("aria-label", open ? "Collapse sidebar" : "Expand sidebar");
      edgeBtn.title = open ? "Collapse sidebar ([)" : "Expand sidebar ([)";
    }
    if (sidebar) sidebar.inert = !open;
  }

  function toggleSidebar() {
    if (mobileMq.matches) {
      document.body.classList.toggle("sidebar-open");
    } else {
      PX.state.sidebarCollapsed = !PX.state.sidebarCollapsed;
      PX.savePrefs();
    }
    syncSidebarUI();
    if (!mobileMq.matches && PX.mapView.map) {
      PX.mapView.map.invalidateSize({ animate: false, pan: false });
      setTimeout(() => {
        if (!PX.mapView.map) return;
        PX.mapView.map.invalidateSize({ animate: false, pan: false });
        PX.mapView.updateMinZoom(true);
        PX.mapView.syncViewport(false);
      }, 240);
    }
  }

  function syncSidebarTabUI() {
    const tab = PX.state.sidebarTab === "filters" ? "filters" : "guide";
    document.querySelectorAll(".side-tab[data-side-tab]").forEach((b) => {
      const on = b.dataset.sideTab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    $("sidebar-pane-guide")?.classList.toggle("hidden", tab !== "guide");
    $("sidebar-pane-filters")?.classList.toggle("hidden", tab !== "filters");
  }

  function setSidebarTab(tab) {
    PX.state.sidebarTab = tab === "filters" ? "filters" : "guide";
    PX.savePrefs();
    syncSidebarTabUI();
    if (PX.state.sidebarTab === "guide" && PX.guideView) PX.guideView.syncSidebar();
  }

  function bind() {
    bindGameMenu();
    $("btn-close-drawer").addEventListener("click", PX.closeDrawer);
    $("btn-menu").addEventListener("click", toggleSidebar);
    $("btn-sidebar-toggle")?.addEventListener("click", toggleSidebar);
    document.querySelectorAll(".side-tab[data-side-tab]").forEach((b) =>
      b.addEventListener("click", () => setSidebarTab(b.dataset.sideTab))
    );
    mobileMq.addEventListener?.("change", syncSidebarUI);
    const si = $("search-input");
    si.addEventListener("input", () => runSearch(si.value));
    si.addEventListener("focus", () => runSearch(si.value));
    si.addEventListener("keydown", (e) => {
      if (e.key === "Enter") $("search-results").querySelector(".sr-row")?.click();
      if (e.key === "Escape") {
        si.value = "";
        $("search-results").classList.add("hidden");
        si.blur();
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".global-search")) $("search-results").classList.add("hidden");
      if (
        mobileMq.matches &&
        document.body.classList.contains("sidebar-open") &&
        (e.target.closest("#leaflet-map") || e.target.closest("#sidebar .map-link, #sidebar .qj-btn"))
      ) {
        document.body.classList.remove("sidebar-open");
        syncSidebarUI();
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea, select")) return;
      if (e.key === "/") {
        e.preventDefault();
        si.focus();
      } else if (e.key === "[" && PX.state.view === "map") {
        e.preventDefault();
        toggleSidebar();
      } else if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey && PX.state.view === "map") {
        e.preventDefault();
        PX.mapView.toggleFilterPopover && PX.mapView.toggleFilterPopover();
      } else if (e.key === "Escape") {
        if (PX.sync && PX.sync.isModalOpen()) {
          PX.sync.closeModal();
          return;
        }
        if (PX.mapView.isFilterPopoverOpen && PX.mapView.isFilterPopoverOpen()) {
          PX.mapView.closeFilterPopover();
          return;
        }
        PX.closeDrawer();
        if (document.body.classList.contains("sidebar-open")) {
          document.body.classList.remove("sidebar-open");
          syncSidebarUI();
        }
      }
    });
    window.addEventListener("hashchange", route);
    // iPad Safari ignores user-scalable=no: stop page pinch-zoom so pinches reach the map
    ["gesturestart", "gesturechange", "gestureend"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
    // close mobile sidebar after picking something on the map
    document.addEventListener("touchend", (e) => {
      if (document.body.classList.contains("sidebar-open") && e.target.closest("#leaflet-map")) {
        document.body.classList.remove("sidebar-open");
        syncSidebarUI();
      }
    }, { passive: true });
  }

  PX.loadProgress();
  syncSidebarUI();
  syncSidebarTabUI();
  bind();
  PX.sync && PX.sync.init();
  route();
})();
