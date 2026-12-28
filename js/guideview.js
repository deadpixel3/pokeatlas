/* Walkthrough view: chapters linked to the map, items, trainers, catches and counters */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;
  const GV = (PX.guideView = { current: null, _sidebarRendered: null });

  function guide() {
    return PX.state.data && PX.state.data.guide;
  }
  function allChapters() {
    const g = guide();
    if (!g) return [];
    return (g.chapters || []).map((c) => ({ ...c, post: false })).concat((g.postgame || []).map((c) => ({ ...c, post: true })));
  }
  const doneKey = () => `guide:${PX.state.game}`;
  const curKey = () => `pokeatlas_guide_cur:${PX.state.game}`;
  function doneSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem("pokeatlas_" + doneKey()) || "[]"));
    } catch (_) {
      return new Set();
    }
  }
  function saveDone(s) {
    try {
      localStorage.setItem("pokeatlas_" + doneKey(), JSON.stringify([...s]));
    } catch (_) {}
  }
  function loadSavedCurrent() {
    try {
      return localStorage.getItem(curKey()) || null;
    } catch (_) {
      return null;
    }
  }
  function saveCurrent(id) {
    try {
      if (!id) return;
      const prev = localStorage.getItem(curKey());
      localStorage.setItem(curKey(), id);
      if (prev !== id && PX.sync) PX.sync.markField(`guideCur:${PX.state.game}`);
    } catch (_) {}
  }

  function resolveChapterIndex(chs, id) {
    let idx = id ? chs.findIndex((c) => c.id === id) : -1;
    if (idx < 0 && GV.current) idx = chs.findIndex((c) => c.id === GV.current);
    if (idx < 0) {
      const saved = loadSavedCurrent();
      if (saved) idx = chs.findIndex((c) => c.id === saved);
    }
    if (idx < 0) {
      const done = doneSet();
      idx = Math.max(0, chs.findIndex((c) => !done.has(c.id)));
    }
    return idx;
  }

  function setChapterDone(chId, checked) {
    const s = doneSet();
    if (checked) s.add(chId);
    else s.delete(chId);
    saveDone(s);
    PX.sync && PX.sync.recordOp("guideDone", PX.state.game, chId, checked);
    if (PX.state.view === "guide") renderSide();
    syncSidebarHeader();
    // keep checkboxes synced between full-screen guide and map sidebar
    const mainChk = $("chk-ch-done");
    if (mainChk && GV.current === chId) mainChk.checked = checked;
    const sideChk = $("sidebar-pane-guide")?.querySelector(".sg-ch-done");
    if (sideChk && GV.current === chId) sideChk.checked = checked;
  }

  function buildChapterData(chs, idx) {
    const ch = chs[idx];
    const d = PX.state.data;
    const areas = (ch.areas || []).filter((z) => d.zonesById[z]);
    const done = doneSet();

    // markers in chapter areas
    const inAreas = d.map.markers.filter((m) => areas.some((z) => PX.markerInZone(m, z)));
    const items = inAreas.filter((m) => ["item", "tm", "hidden_item"].includes(m.category) || (m.category === "npc" && m.giftNpc));
    const trainers = inAreas.filter((m) => m.category === "trainer");
    const gifts = inAreas.filter((m) => m.category === "pokemon");
    const shops = inAreas.filter((m) => m.shop && m.shop.length);

    // wild catches (new in this chapter vs previous)
    const { first } = PX.chapterAvailability();
    const catches = new Map();
    for (const z of areas) {
      const zone = d.zonesById[z];
      if (!zone || !zone.encounters) continue;
      for (const [ver, tbl] of Object.entries(zone.encounters))
        for (const [method, slots] of Object.entries(tbl || {}))
          for (const s of slots) {
            const k = PX.norm(s.species);
            const c = catches.get(k) || { species: s.species, where: new Set(), min: s.min, max: s.max, vers: new Set(), rate: 0 };
            c.where.add(zone.name + " · " + PX.encLabel(method).replace(/^\S+\s/, ""));
            c.min = Math.min(c.min, s.min);
            c.max = Math.max(c.max, s.max);
            c.vers.add(ver);
            c.rate = Math.max(c.rate, s.rate);
            catches.set(k, c);
          }
    }
    const catchList = [...catches.values()].sort(
      (a, b) => (first[PX.norm(a.species)] === idx ? 0 : 1) - (first[PX.norm(b.species)] === idx ? 0 : 1) || a.min - b.min
    );
    const multiVer = (d.map.meta.versions || []).length > 1;

    // bosses
    const bossCards = (ch.bosses || [])
      .map((b) => {
        const m = PX.findBossMarker(b, ch);
        if (!m) return "";
        const pool = d.dex.species.filter((p) => (first[PX.norm(p.name)] ?? 9999) <= idx);
        const counters = PX.countersFor(m.party, pool, 5);
        return `<div class="boss-card card">
          <div class="boss-head">${m.trainerPic ? `<img class="trainer-pic" src="${esc(m.trainerPic)}" alt="" onerror="this.remove()"/>` : ""}
            <div><div class="boss-name">${esc(m.title)}</div><div class="muted small">${esc(m.map)}${m.double ? " · Double battle" : ""} · Ace Lv. ${Math.max(...m.party.map((x) => x.level))}</div>
            <a href="#" class="map-link small" data-marker="${esc(m.id)}">Show on map →</a></div></div>
          ${PX.teamTabsHtml(m)}
          ${counters.length ? `<div class="section-label">Counters available by now</div><div class="mon-chips">${counters
            .map(({ p }) => `<a href="#" class="mon-chip dex-link" data-species="${esc(p.name)}">${PX.img(PX.iconUrl(p.name), "poke-icon sm")}${esc(p.name)} ${p.types.map((t) => `<i class="tdot" style="--tc:${PX.TYPE_COLORS[t]}"></i>`).join("")}</a>`)
            .join("")}</div>` : ""}
        </div>`;
      })
      .join("");

    const recHtml = (ch.recommended || []).length
      ? `<div class="card"><h3>⭐ Recommended Pokémon</h3><div class="rec-list">${ch.recommended
          .map((r) => {
            const p = PX.species(r.species);
            return `<div class="rec">${p ? PX.img(PX.frontUrl(p.name), "rec-img") : ""}<div><a href="#" class="dex-link" data-species="${esc(r.species)}"><b>${esc(r.species)}</b></a> ${p ? p.types.map((t) => PX.typeBadge(t, true)).join("") : ""}<div class="muted small">${PX.md(r.why || "")}</div></div></div>`;
          })
          .join("")}</div></div>`
      : "";

    const itemRow = (m) => {
      const f = PX.isFound(m.id);
      const icon = m.icon || PX.itemIconUrl(m.title);
      return `<div class="list-row ${f ? "found" : ""}"><input type="checkbox" class="found-chk" data-id="${esc(m.id)}" ${f ? "checked" : ""} />
        ${PX.img(icon, "item-icon")}<span class="lr-title">${esc(m.title)}${m.category === "hidden_item" ? ' <small class="pill">hidden</small>' : ""}</span>
        <span class="lr-sub">${esc(m.map)}</span><a href="#" class="map-link" data-marker="${esc(m.id)}" title="Show on map">🗺️</a></div>`;
    };

    const catchRow = (c) => {
      const isNew = first[PX.norm(c.species)] === idx;
      const caught = PX.isCaught(c.species);
      return `<div class="catch-row ${caught ? "is-caught" : ""}" data-caught-row="${esc(PX.norm(c.species))}">${PX.caughtCheckHtml(c.species)}<a href="#" class="catch-row-link dex-link" data-species="${esc(c.species)}" title="${esc([...c.where].join("\n"))}">${PX.pokeIcon(c.species)}<span class="cr-main">
        <span class="cr-top"><span class="cr-sp">${esc(c.species)}${isNew ? ' <small class="new">NEW</small>' : ""}</span><span class="cr-meta">${multiVer && c.vers.size === 1 ? `<span class="ver-pill ${[...c.vers][0].toLowerCase()} on">${[...c.vers][0]}</span>` : ""}<span class="cr-lv">Lv. ${c.min === c.max ? c.min : c.min + "–" + c.max}</span></span></span>
        ${PX.weakOf(c.species, { tag: "span" })}</span></a></div>`;
    };

    const giftRow = (m) =>
      `<a href="#" class="list-row map-link" data-marker="${esc(m.id)}">${PX.pokeIcon(m.species || PX.speciesFromTitle(m.title))}<span class="lr-title">${esc(m.title)}${PX.weakOf(m.species || PX.speciesFromTitle(m.title), { tag: "span" })}</span><span class="lr-sub">${esc(m.map)}</span></a>`;

    const shopRow = (m) =>
      `<details class="shop-det"><summary>${esc(m.title)} · ${esc(m.map)}</summary><div class="shop-list">${m.shop
        .map((s) => `<div class="shop-row">${PX.img(s.icon || PX.itemIconUrl(s.name), "item-icon")}<span>${PX.shopName(s.name)}</span><span class="price">${s.priceText ? esc(s.priceText) : `₽${s.price}`}</span></div>`)
        .join("")}</div></details>`;

    const trainerRow = (m) =>
      `<details class="trainer-det"><summary><input type="checkbox" class="found-chk" data-id="${esc(m.id)}" ${PX.isFound(m.id) ? "checked" : ""}/> <span class="tr-name">${esc(m.title)}</span> <span class="mon-mini">${(m.party || []).map((x) => PX.pokeIcon(x.species, "poke-icon sm")).join("")}</span></summary>${PX.partyHtml(m.party)}<a href="#" class="map-link small" data-marker="${esc(m.id)}">Show on map →</a></details>`;

    const CALLOUT_META = {
      warn: { icon: "⚠️", label: "Warning" },
      missable: { icon: "❗", label: "Missable" },
      puzzle: { icon: "🧩", label: "Puzzle" },
      boss: { icon: "⚔️", label: "Battle Strategy" },
      tip: { icon: "💡", label: "Tip" },
    };

    const calloutsHtml = (list) =>
      list && list.length
        ? `<div class="callouts">${list
            .map((co) => {
              const kind = CALLOUT_META[co.kind] ? co.kind : "tip";
              const meta = CALLOUT_META[kind];
              const lbl = co.label || meta.label;
              return `<div class="callout callout-${kind}"><div class="callout-head">${meta.icon} <span>${esc(lbl)}</span></div><div class="callout-body">${PX.md(co.text || "")}</div></div>`;
            })
            .join("")}</div>`
        : "";

    // a callout with `after: n` sits under step n (0 = above the steps); one without it goes below them all
    const calloutsAfter = (sec, n) => calloutsHtml((sec.callouts || []).filter((co) => co.after === n));

    const renderWalkthroughBody = (doneInputHtml) => {
      const tipsBlock = (ch.tips || []).length
        ? `<div class="tips">${ch.tips.map((t) => `<div class="tip">💡 ${PX.md(t)}</div>`).join("")}</div>`
        : "";
      if (ch.sections && ch.sections.length) {
        const secs = ch.sections
          .map((sec) => {
            const mapJump = sec.marker
              ? `<a href="#" class="sec-map-btn map-link" data-marker="${esc(sec.marker)}" title="Show on map">🗺️ Map</a>`
              : sec.zone && d.zonesById[sec.zone]
              ? `<a href="#" class="sec-map-btn map-link" data-zone="${esc(sec.zone)}" title="Show ${esc(d.zonesById[sec.zone].name)} on map">📍 Map</a>`
              : "";
            return `<div class="card guide-sec">
              <div class="guide-sec-head"><h3>${esc(sec.title)}</h3>${mapJump}</div>
              ${sec.intro ? `<p class="sec-intro">${PX.md(sec.intro)}</p>` : ""}
              ${calloutsAfter(sec, 0)}
              ${(sec.steps || []).length ? `<ol class="steps">${sec.steps.map((s, i) => `<li>${PX.md(s)}${calloutsAfter(sec, i + 1)}</li>`).join("")}</ol>` : ""}
              ${calloutsHtml((sec.callouts || []).filter((co) => co.after == null))}
            </div>`;
          })
          .join("");
        return `<div class="guide-sections">${secs}</div>
          ${tipsBlock ? `<div class="card sg-tips-card"><h3>💡 Chapter Notes</h3>${tipsBlock}</div>` : ""}
          <div class="card done-card"><label class="checkbox-label done-toggle">${doneInputHtml} <span>Mark chapter complete</span></label></div>`;
      }
      return `<div class="card sg-steps-card">
        <h3>Steps</h3>
        <ol class="steps">${(ch.steps || []).map((s) => `<li>${PX.md(s)}</li>`).join("")}</ol>
        ${tipsBlock}
        <label class="checkbox-label done-toggle">${doneInputHtml} <span>Mark chapter complete</span></label>
      </div>`;
    };

    return {
      ch,
      d,
      areas,
      done,
      items,
      trainers,
      gifts,
      shops,
      catchList,
      bossCards,
      recHtml,
      itemRow,
      catchRow,
      giftRow,
      shopRow,
      trainerRow,
      renderWalkthroughBody,
      prev: chs[idx - 1],
      next: chs[idx + 1],
    };
  }

  function bindFoundChecks(root) {
    root.querySelectorAll(".found-chk").forEach((c) => {
      c.addEventListener("click", (e) => e.stopPropagation());
      c.addEventListener("change", () => {
        PX.toggleFound(c.dataset.id, c.checked);
        c.closest(".list-row")?.classList.toggle("found", c.checked);
      });
    });
  }

  function syncFoundIn(root) {
    if (!root) return;
    root.querySelectorAll(".found-chk[data-id]").forEach((c) => {
      const f = PX.isFound(c.dataset.id);
      c.checked = f;
      c.closest(".list-row")?.classList.toggle("found", f);
    });
    const itemSec = root.querySelector('[data-guide-sec="items"]');
    if (itemSec) {
      const chks = [...itemSec.querySelectorAll(".found-chk[data-id]")];
      const f = chks.filter((c) => c.checked).length;
      const cnt = itemSec.querySelector('[data-role="items-count"]');
      if (cnt) cnt.textContent = `${f}/${chks.length}`;
    }
    const trainerSec = root.querySelector('[data-guide-sec="trainers"]');
    if (trainerSec) {
      const chks = [...trainerSec.querySelectorAll(".found-chk[data-id]")];
      const f = chks.filter((c) => c.checked).length;
      const cnt = trainerSec.querySelector('[data-role="trainers-count"]');
      if (cnt) cnt.textContent = f ? `${f}/${chks.length}` : String(chks.length);
    }
  }

  function syncCaughtIn(root) {
    if (!root) return;
    const catchSec = root.querySelector('[data-guide-sec="catches"]');
    if (!catchSec) return;
    const rows = [...catchSec.querySelectorAll(".catch-row[data-caught-row]")];
    const caughtSet = PX.caught();
    const got = rows.filter((r) => caughtSet.has(r.dataset.caughtRow)).length;
    const cnt = catchSec.querySelector('[data-role="catches-count"]');
    if (cnt) cnt.textContent = `${got}/${rows.length}`;
  }

  GV.syncFound = () => {
    syncFoundIn($("guide-main"));
    syncFoundIn($("sidebar-pane-guide"));
  };

  GV.syncCaught = () => {
    syncCaughtIn($("guide-main"));
    syncCaughtIn($("sidebar-pane-guide"));
  };

  document.addEventListener("px:progress", () => {
    GV.syncFound();
  });
  document.addEventListener("px:caught", () => {
    GV.syncCaught();
  });
  document.addEventListener("px:sync", () => {
    if (!PX.state.data || !PX.state.data.guide) return;
    if (PX.state.view === "guide") GV.show(GV.current);
    GV.syncSidebar();
  });

  GV.onGameLoaded = () => {
    GV.current = null;
    GV._sidebarRendered = null;
    GV.renderSidebar();
  };

  function chapterSelectOptions(chs, done) {
    const main = chs.filter((c) => !c.post);
    const post = chs.filter((c) => c.post);
    const opt = (c, labelNum) =>
      `<option value="${esc(c.id)}"${GV.current === c.id ? " selected" : ""}>${done.has(c.id) ? "✓ " : ""}${labelNum} ${esc(c.title)}${c.levelCap ? ` (Lv${c.levelCap})` : ""}</option>`;
    let html = "";
    if (main.length && post.length) {
      html += `<optgroup label="Main Story">${main.map((c, i) => opt(c, `${i + 1}.`)).join("")}</optgroup>`;
      html += `<optgroup label="Post-game">${post.map((c) => opt(c, "★")).join("")}</optgroup>`;
    } else {
      html = chs.map((c, i) => opt(c, c.post ? "★" : `${i + 1}.`)).join("");
    }
    return html;
  }

  function syncSidebarHeader() {
    const pane = $("sidebar-pane-guide");
    if (!pane || !guide()) return;
    const chs = allChapters();
    const done = doneSet();
    const doneCount = chs.filter((c) => done.has(c.id)).length;
    const pct = chs.length ? Math.round((doneCount / chs.length) * 100) : 0;
    const sel = pane.querySelector(".sg-select");
    if (sel) {
      sel.innerHTML = chapterSelectOptions(chs, done);
      if (GV.current) sel.value = GV.current;
    }
    const fill = pane.querySelector(".sg-prog .progress-bar-fill");
    if (fill) fill.style.width = `${pct}%`;
    const txt = pane.querySelector(".sg-prog-txt");
    if (txt) txt.textContent = `${doneCount}/${chs.length} (${pct}%)`;
  }

  // ---------------- Map sidebar walkthrough ----------------
  GV.renderSidebar = (id, { scrollTop = true } = {}) => {
    const pane = $("sidebar-pane-guide");
    if (!pane) return;
    const g = guide();
    if (!g) {
      GV._sidebarRendered = null;
      pane.innerHTML = `<div class="empty sg-empty">Loading walkthrough…</div>`;
      return;
    }
    const chs = allChapters();
    if (!chs.length) {
      GV._sidebarRendered = null;
      pane.innerHTML = `<div class="empty sg-empty">The walkthrough for this game is still being written.</div>`;
      return;
    }
    const idx = resolveChapterIndex(chs, id);
    const m = buildChapterData(chs, idx);
    const { ch, d, areas, done, items, trainers, gifts, shops, catchList, bossCards, recHtml, itemRow, catchRow, giftRow, shopRow, trainerRow, renderWalkthroughBody, prev, next } = m;
    GV.current = ch.id;
    saveCurrent(ch.id);
    GV._sidebarRendered = `${PX.state.game}:${ch.id}`;

    const doneCount = chs.filter((c) => done.has(c.id)).length;
    const pct = chs.length ? Math.round((doneCount / chs.length) * 100) : 0;
    const foundItems = items.filter((x) => PX.isFound(x.id)).length;
    const foundTrainers = trainers.filter((x) => PX.isFound(x.id)).length;
    const caughtWild = catchList.filter((c) => PX.isCaught(c.species)).length;

    pane.innerHTML = `
      <div class="sg-head">
        <div class="sg-nav">
          <button type="button" class="icon-btn sm sg-prev" title="${prev ? `Previous: ${esc(prev.title)}` : "First chapter"}" aria-label="Previous chapter" ${prev ? "" : "disabled"}>←</button>
          <select class="select-input sm sg-select" aria-label="Walkthrough chapter">${chapterSelectOptions(chs, done)}</select>
          <button type="button" class="icon-btn sm sg-next" title="${next ? `Next: ${esc(next.title)}` : "Last chapter"}" aria-label="Next chapter" ${next ? "" : "disabled"}>→</button>
          <a class="icon-btn sm sg-expand" href="#/${PX.state.game}/guide/${esc(ch.id)}" title="Open full-screen walkthrough" aria-label="Open full-screen walkthrough">⤢</a>
        </div>
        <div class="sg-prog">
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          <span class="sg-prog-txt">${doneCount}/${chs.length} (${pct}%)</span>
        </div>
      </div>
      <div class="sg-body">
        <div class="sg-ch-head">
          <div class="muted small">${ch.post ? "Post-game" : `Chapter ${idx + 1} of ${(g.chapters || []).length}`}</div>
          <h2>${esc(ch.title)}</h2>
          ${ch.summary ? `<p class="sg-lead">${PX.md(ch.summary)}</p>` : ""}
          ${ch.levelCap || (ch.unlocks || []).length ? `<div class="chips">${ch.levelCap ? `<span class="pill lv">Suggested Lv. ${ch.levelCap}</span>` : ""}${(ch.unlocks || []).map((u) => `<span class="pill unlock">🔓 ${esc(u)}</span>`).join("")}</div>` : ""}
          ${areas.length ? `<div class="area-chips">${areas.map((z) => `<a href="#" class="area-chip map-link" data-zone="${esc(z)}">📍 ${esc(d.zonesById[z].name)}</a>`).join("")}</div>` : ""}
        </div>
        ${idx === 0 && g.intro ? `<details class="card sg-det"><summary><span>📖 About this walkthrough</span></summary><div class="sg-det-body intro small">${PX.md(g.intro)}</div></details>` : ""}
        ${renderWalkthroughBody(`<input type="checkbox" class="sg-ch-done" ${done.has(ch.id) ? "checked" : ""}/>`)}
        ${bossCards}
        ${recHtml}
        ${catchList.length ? `<details class="card sg-det" data-guide-sec="catches"><summary><span>🌿 Wild Pokémon here</span><small class="muted" data-role="catches-count">${caughtWild}/${catchList.length}</small></summary><div class="sg-det-body"><div class="catch-list">${catchList.map(catchRow).join("")}</div></div></details>` : ""}
        ${gifts.length ? `<details class="card sg-det"><summary><span>⭐ Gifts &amp; static encounters</span><small class="muted">${gifts.length}</small></summary><div class="sg-det-body">${gifts.map(giftRow).join("")}</div></details>` : ""}
        ${items.length ? `<details class="card sg-det" data-guide-sec="items"><summary><span>🎒 Items</span><small class="muted" data-role="items-count">${foundItems}/${items.length}</small></summary><div class="sg-det-body">${items.map(itemRow).join("")}</div></details>` : ""}
        ${shops.length ? `<details class="card sg-det"><summary><span>🛒 Shops</span><small class="muted">${shops.length}</small></summary><div class="sg-det-body">${shops.map(shopRow).join("")}</div></details>` : ""}
        ${trainers.length ? `<details class="card sg-det" data-guide-sec="trainers"><summary><span>⚔️ Trainers</span><small class="muted" data-role="trainers-count">${foundTrainers ? `${foundTrainers}/${trainers.length}` : trainers.length}</small></summary><div class="sg-det-body">${trainers.map(trainerRow).join("")}</div></details>` : ""}
        <div class="chapter-nav sg-foot-nav">
          ${prev ? `<button type="button" class="ghost-btn sg-jump" data-ch="${esc(prev.id)}">← ${esc(prev.title)}</button>` : "<span></span>"}
          ${next ? `<button type="button" class="primary-btn sg-jump" data-ch="${esc(next.id)}">${esc(next.title)} →</button>` : ""}
        </div>
      </div>`;

    const body = pane.querySelector(".sg-body");
    if (scrollTop && body) body.scrollTop = 0;

    pane.querySelector(".sg-select")?.addEventListener("change", (e) => {
      GV.renderSidebar(e.target.value, { scrollTop: true });
    });
    pane.querySelector(".sg-prev")?.addEventListener("click", () => {
      if (prev) GV.renderSidebar(prev.id, { scrollTop: true });
    });
    pane.querySelector(".sg-next")?.addEventListener("click", () => {
      if (next) GV.renderSidebar(next.id, { scrollTop: true });
    });
    pane.querySelectorAll(".sg-jump").forEach((b) =>
      b.addEventListener("click", () => GV.renderSidebar(b.dataset.ch, { scrollTop: true }))
    );
    pane.querySelector(".sg-ch-done")?.addEventListener("change", (e) => {
      setChapterDone(ch.id, e.target.checked);
    });
    bindFoundChecks(pane);
  };

  GV.syncSidebar = () => {
    const g = guide();
    if (!g) return;
    const desired = `${PX.state.game}:${GV.current || ""}`;
    if (GV._sidebarRendered !== desired || !GV.current) {
      GV.renderSidebar(GV.current, { scrollTop: true });
    } else {
      syncSidebarHeader();
      syncFoundIn($("sidebar-pane-guide"));
      syncCaughtIn($("sidebar-pane-guide"));
      const sideChk = $("sidebar-pane-guide")?.querySelector(".sg-ch-done");
      if (sideChk) sideChk.checked = doneSet().has(GV.current);
    }
  };

  // ---------------- Full-screen walkthrough view ----------------
  function renderSide() {
    const chs = allChapters();
    const done = doneSet();
    const pct = chs.length ? Math.round((chs.filter((c) => done.has(c.id)).length / chs.length) * 100) : 0;
    let html = `<div class="guide-side-head"><div class="section-label">${esc((guide() && guide().title) || "Walkthrough")}</div>
      <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div><div class="muted small">${pct}% complete</div></div><div class="chapter-list">`;
    let postShown = false;
    chs.forEach((c, i) => {
      if (c.post && !postShown) {
        html += `<div class="chapter-sep">Post-game</div>`;
        postShown = true;
      }
      html += `<a href="#/${PX.state.game}/guide/${c.id}" class="chapter-row ${GV.current === c.id ? "active" : ""} ${done.has(c.id) ? "done" : ""}">
        <span class="ch-num">${c.post ? "★" : i + 1}</span><span class="ch-title">${esc(c.title)}</span>${c.levelCap ? `<span class="ch-lv">Lv${c.levelCap}</span>` : ""}</a>`;
    });
    html += `</div>`;
    $("guide-side").innerHTML = html;
    $("guide-side").querySelector(".chapter-row.active")?.scrollIntoView({ block: "nearest" });
  }

  GV.show = (id) => {
    const g = guide();
    if (!g) {
      $("guide-side").innerHTML = "";
      $("guide-main").innerHTML = `<div class="empty">The walkthrough for this game is still being written.</div>`;
      return;
    }
    const chs = allChapters();
    const idx = resolveChapterIndex(chs, id);
    const m = buildChapterData(chs, idx);
    const { ch, d, areas, done, items, trainers, gifts, shops, catchList, bossCards, recHtml, itemRow, catchRow, giftRow, shopRow, trainerRow, renderWalkthroughBody, prev, next } = m;
    GV.current = ch.id;
    saveCurrent(ch.id);
    renderSide();

    const foundItems = items.filter((x) => PX.isFound(x.id)).length;
    const foundTrainers = trainers.filter((x) => PX.isFound(x.id)).length;
    const caughtWild = catchList.filter((c) => PX.isCaught(c.species)).length;

    $("guide-main").innerHTML = `
      <div class="guide-chapter">
        <div class="chapter-head">
          <div class="muted small">${ch.post ? "Post-game" : `Chapter ${idx + 1} of ${(g.chapters || []).length}`}</div>
          <h1>${esc(ch.title)}</h1>
          ${ch.summary ? `<p class="lead">${PX.md(ch.summary)}</p>` : ""}
          <div class="chips">${ch.levelCap ? `<span class="pill lv">Suggested Lv. ${ch.levelCap}</span>` : ""}${(ch.unlocks || []).map((u) => `<span class="pill unlock">🔓 ${esc(u)}</span>`).join("")}</div>
          <div class="area-chips">${areas.map((z) => `<a href="#" class="area-chip map-link" data-zone="${esc(z)}">📍 ${esc(d.zonesById[z].name)}</a>`).join("")}</div>
        </div>
        ${idx === 0 && g.intro ? `<div class="card intro">${PX.md(g.intro)}</div>` : ""}
        <div class="guide-cols">
          <div class="guide-col-main">
            ${renderWalkthroughBody(`<input type="checkbox" id="chk-ch-done" ${done.has(ch.id) ? "checked" : ""}/>`)}
            ${bossCards}
            ${recHtml}
          </div>
          <div class="guide-col-side">
            ${catchList.length ? `<div class="card" data-guide-sec="catches"><h3>🌿 Wild Pokémon here <small class="muted" data-role="catches-count">${caughtWild}/${catchList.length}</small></h3><div class="catch-list">${catchList.map(catchRow).join("")}</div></div>` : ""}
            ${gifts.length ? `<div class="card"><h3>⭐ Gifts & static encounters</h3>${gifts.map(giftRow).join("")}</div>` : ""}
            ${items.length ? `<div class="card" data-guide-sec="items"><h3>🎒 Items <small class="muted" data-role="items-count">${foundItems}/${items.length}</small></h3>${items.map(itemRow).join("")}</div>` : ""}
            ${shops.length ? `<div class="card"><h3>🛒 Shops</h3>${shops.map(shopRow).join("")}</div>` : ""}
            ${trainers.length ? `<div class="card" data-guide-sec="trainers"><h3>⚔️ Trainers <small class="muted" data-role="trainers-count">${foundTrainers ? `${foundTrainers}/${trainers.length}` : trainers.length}</small></h3>${trainers.map(trainerRow).join("")}</div>` : ""}
          </div>
        </div>
        <div class="chapter-nav">
          ${prev ? `<a class="ghost-btn" href="#/${PX.state.game}/guide/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
          ${next ? `<a class="primary-btn" href="#/${PX.state.game}/guide/${next.id}">${esc(next.title)} →</a>` : ""}
        </div>
      </div>`;
    const root = $("guide-main");
    root.scrollTop = 0;
    bindFoundChecks(root);
    $("chk-ch-done").addEventListener("change", (e) => {
      setChapterDone(ch.id, e.target.checked);
    });
  };
})();
