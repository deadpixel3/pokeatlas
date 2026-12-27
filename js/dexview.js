/* Pokédex view */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;
  const DV = (PX.dexView = { current: null });

  DV.onGameLoaded = () => {
    const sel = $("dex-type");
    sel.innerHTML = `<option value="">All types</option>` + PX.activeTypes().map((t) => `<option>${t}</option>`).join("");
    DV.current = null;
    renderList();
  };

  const hasDirectSource = (p) => PX.sourceCount(p.name) > 0;
  const isObtainable = (p) => PX.isObtainable(p.name);
  const isBreedable = (p) => {
    const eggs = (p.eggGroups || []).map((e) => e.toLowerCase());
    return !eggs.length || !eggs.every((e) => e.includes("undiscovered") || e.includes("no eggs"));
  };
  // nearest evolved form that can be bred to produce this species
  function obtainableEvolution(p) {
    const kids = (p.evolutions || []).map((e) => PX.species(e.into)).filter(Boolean);
    return (
      kids.find((k) => hasDirectSource(k) && isBreedable(k)) ||
      kids.find((k) => isObtainable(k) && isBreedable(k)) ||
      kids.map(obtainableEvolution).find(Boolean) ||
      null
    );
  }

  function getScopeState() {
    const d = PX.state.data;
    const rawQ = $("dex-search").value.trim();
    const q = PX.norm(rawQ);
    const type = $("dex-type").value;
    const av = $("dex-avail").value;
    const all = (d && d.dex && d.dex.species) || [];
    const scope = all.filter((p) => {
      if (q && !PX.norm(p.name).includes(q) && String(p.nat) !== rawQ) return false;
      if (type && !p.types.includes(type)) return false;
      if (av === "wild" || av === "missing_wild") return hasDirectSource(p);
      if (av === "evo") return isObtainable(p) && !hasDirectSource(p);
      if (av === "none") return !isObtainable(p);
      if (av === "all") return true;
      // default (""), "caught", "missing" -> scoped to obtainable in this game
      return isObtainable(p);
    });
    return { scope, av, type, q };
  }

  function updateCaughtProgress(state) {
    const d = PX.state.data;
    const txt = $("dex-caught-text");
    const lbl = $("dex-caught-label");
    const fill = $("dex-caught-fill");
    if (!txt || !fill || !d || !d.dex) return;
    const { scope, av, type, q } = state || getScopeState();
    const caughtSet = PX.caught();
    const got = scope.filter((p) => caughtSet.has(PX.norm(p.name))).length;
    const pct = scope.length ? (got / scope.length) * 100 : 0;
    txt.textContent = `${got} / ${scope.length} (${pct.toFixed(1)}%)`;
    fill.style.width = `${pct}%`;
    if (lbl) {
      const tags = [];
      if (av === "wild" || av === "missing_wild") tags.push("Catchable");
      else if (av === "evo") tags.push("Evo / Breed");
      else if (av === "all") tags.push("All");
      else if (av === "none") tags.push("Unobtainable");
      if (type) tags.push(type);
      if (q) tags.push("Search");
      lbl.textContent = tags.length ? `Caught · ${tags.join(" · ")}` : "Caught";
    }
  }

  function syncDetailCaught() {
    const btn = $("btn-toggle-caught");
    if (!btn || !btn.dataset.species) return;
    const on = PX.isCaught(btn.dataset.species);
    btn.classList.toggle("is-found", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "✓ Caught" : "Mark as caught";
  }

  function renderList() {
    const state = getScopeState();
    const { av } = state;
    const sort = $("dex-sort").value;
    let list = state.scope.filter((p) => {
      if (av === "caught") return PX.isCaught(p.name);
      if (av === "missing" || av === "missing_wild") return !PX.isCaught(p.name);
      return true;
    });
    const idx = { atk: 1, spa: 3, spe: 5 };
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "bst") list.sort((a, b) => b.bst - a.bst);
    else if (idx[sort] !== undefined) list.sort((a, b) => b.stats[idx[sort]] - a.stats[idx[sort]]);
    else list.sort((a, b) => a.nat - b.nat);
    $("dex-list").innerHTML =
      list
        .map(
          (p) => `<div class="dex-row ${DV.current === p.name ? "active" : ""} ${isObtainable(p) ? "" : "unavail"} ${PX.isCaught(p.name) ? "is-caught" : ""}" data-name="${esc(p.name)}" data-caught-row="${esc(PX.norm(p.name))}">
          ${PX.caughtCheckHtml(p.name)}
          <a href="#/${PX.state.game}/dex/${encodeURIComponent(p.name)}" class="dex-row-link">
            ${PX.img(PX.iconUrl(p.name), "poke-icon")}
            <span class="dex-no">#${String(p.nat).padStart(3, "0")}</span>
            <span class="dex-name">${esc(p.name)}</span>
            <span class="dex-types">${p.types.map((t) => `<i class="tdot" style="--tc:${PX.TYPE_COLORS[t]}" title="${t}"></i>`).join("")}</span>
            ${sort === "bst" ? `<span class="dex-bst">${p.bst}</span>` : ""}
          </a>
        </div>`
        )
        .join("") || `<div class="muted pad">No Pokémon match.</div>`;
    $("dex-list").dataset.count = list.length;
    updateCaughtProgress(state);
  }

  document.addEventListener("px:caught", (e) => {
    updateCaughtProgress();
    syncDetailCaught();
    if (e.detail && e.detail.all && PX.state.data && PX.state.data.dex) renderList();
  });

  ["dex-search", "dex-type", "dex-avail", "dex-sort"].forEach((id) =>
    document.addEventListener("DOMContentLoaded", () => {})
  );
  setTimeout(() => {
    ["dex-search", "dex-type", "dex-avail", "dex-sort"].forEach((id) => $(id).addEventListener("input", renderList));
  }, 0);

  function evoChain(p) {
    const d = PX.state.data;
    // walk to root
    let root = p;
    let guard = 0;
    while (root.prevo && guard++ < 5) {
      const pr = PX.species(root.prevo);
      if (!pr) break;
      root = pr;
    }
    function node(sp) {
      const kids = (sp.evolutions || []).map((e) => ({ e, p: PX.species(e.into) })).filter((x) => x.p);
      const me = `<a href="#/${PX.state.game}/dex/${encodeURIComponent(sp.name)}" class="evo-mon ${sp.name === p.name ? "cur" : ""} ${PX.isCaught(sp.name) ? "is-caught" : ""}" data-caught-row="${esc(PX.norm(sp.name))}">${PX.img(PX.frontUrl(sp.name), "evo-sprite")}<span>${esc(sp.name)}</span><span class="evo-caught" title="Caught" aria-label="Caught">✓</span></a>`;
      if (!kids.length) return `<div class="evo-node">${me}</div>`;
      return `<div class="evo-node">${me}<div class="evo-kids">${kids
        .map((k) => `<div class="evo-branch"><span class="evo-arrow">→<small>${esc(k.e.text)}</small></span>${node(k.p)}</div>`)
        .join("")}</div></div>`;
    }
    return node(root);
  }

  function moveRow(lvl, name, extra = "") {
    const mv = PX.move(name);
    if (!mv) return `<tr><td>${esc(lvl)}</td><td>${esc(name)}</td><td colspan="4"></td></tr>`;
    return `<tr><td class="lv">${lvl === 0 ? "Evo" : esc(lvl)}</td><td class="mvn">${esc(mv.name)}</td><td>${PX.typeBadge(mv.type, true)}</td>
      <td><span class="cat cat-${mv.cat.toLowerCase()}">${mv.cat}</span></td><td>${mv.power || "—"}</td><td>${mv.acc || "—"}</td><td>${mv.pp}</td></tr>`;
  }

  DV.show = (name) => {
    const d = PX.state.data;
    if (!d.dex || !d.dex.species.length) {
      $("dex-main").innerHTML = `<div class="empty">Pokédex data is not available for this game yet.</div>`;
      return;
    }
    let p = name ? PX.species(name) : null;
    if (!p) p = PX.species(DV.current) || d.dex.species.find(isObtainable) || d.dex.species[0];
    DV.current = p.name;
    renderList();
    const row = document.querySelector(`.dex-row[data-name="${CSS.escape(p.name)}"]`);
    if (row) row.scrollIntoView({ block: "nearest" });

    const k = PX.norm(p.name);
    const av = d.avail[k] || [];
    const gifts = d.giftAvail[k] || [];
    const dens = d.denAvail[k] || [];
    // group availability by zone
    const byZone = new Map();
    for (const a of av) {
      const key = a.zoneName + "|" + a.method;
      const cur = byZone.get(key) || { ...a, vers: new Set(), min: a.min, max: a.max, rate: 0, rateLabel: a.rateLabel || "", rates: a.rates || null, lure: !!a.lure, when: a.when || "" };
      cur.vers.add(a.ver);
      cur.min = Math.min(cur.min, a.min);
      cur.max = Math.max(cur.max, a.max);
      cur.rate = Math.max(cur.rate, a.rate);
      if (a.rateLabel) cur.rateLabel = a.rateLabel;
      if (a.rates && !cur.rates) cur.rates = a.rates;
      if (a.lure) cur.lure = true;
      if (a.when && !cur.when) cur.when = a.when;
      byZone.set(key, cur);
    }
    const multiVer = (d.map.meta.versions || []).length > 1;
    const rateTip = (a) => {
      if (!a.rates || PX.state.game !== "sword") return "";
      const parts = PX.SWORD_WEATHERS.filter((w) => Object.prototype.hasOwnProperty.call(a.rates, w.key)).map((w) => `${w.label}: ${a.rates[w.key]}%`);
      return parts.length ? ` title="${esc(parts.join(", "))}"` : "";
    };
    const locHtml =
      [...byZone.values()]
        .sort((a, b) => a.min - b.min)
        .map(
          (a) => `<a href="#" class="loc-row map-link" data-zone="${esc(a.zoneId)}">
          <span class="loc-zone">📍 ${esc(a.zoneName)}</span>
          <span class="loc-method">${PX.encLabel(a.method)}${a.lure && !String(a.method).startsWith("rare") ? ` <span class="lure-pill">🧪 Lure</span>` : ""}${a.when ? ` <span class="enc-tag">${PX.state.game === "sword" ? "⛅" : "🕑"} ${esc(a.when)}</span>` : ""}</span>
          ${multiVer ? `<span class="ver-pills">${(d.map.meta.versions || []).map((v) => `<span class="ver-pill ${v.toLowerCase()} ${a.vers.has(v) ? "on" : "off"}">${v}</span>`).join("")}</span>` : ""}
          <span class="loc-lv">Lv. ${a.min === a.max ? a.min : a.min + "–" + a.max}</span>
          <span class="loc-rate"${rateTip(a)}>${esc(a.rateLabel || `${a.rate}%`)}</span></a>`
        )
        .join("") +
      gifts
        .map((m) => {
          const spEntry = (m.spawns || []).find((s) => PX.norm(typeof s === "string" ? s : s.species) === k);
          const pickAttr = (m.spawns && m.spawns.length > 1) || (m.gives && m.gives.length > 1) ? ` data-pick="${esc(p.name)}"` : "";
          const label = spEntry
            ? `${m.sub || "Fixed spawn"}${spEntry.level != null ? ` (Lv. ${spEntry.level})` : ""}`
            : m.title;
          return `<a href="#" class="loc-row map-link" data-marker="${esc(m.id)}"${pickAttr}><span class="loc-zone">${m.trade || m.trades ? "⇄" : "⭐"} ${esc(m.map)}</span><span class="loc-method">${esc(label)}</span></a>`;
        })
        .join("") +
      dens
        .map(
          (m) => `<a href="#" class="loc-row map-link" data-marker="${esc(m.id)}"><span class="loc-zone">🔺 ${esc(m.map)}</span><span class="loc-method">Max Raid Battle</span></a>`
        )
        .join("");
    // evolution / breeding sources when not directly found in the wild, gifts, trades, or dens
    let evoNote = "";
    if (!hasDirectSource(p)) {
      let pr = p.prevo ? PX.species(p.prevo) : null;
      const chain = [];
      let obtPrevo = null;
      while (pr) {
        if (hasDirectSource(pr)) {
          chain.push(pr.name);
          break;
        }
        if (!obtPrevo && isObtainable(pr)) obtPrevo = pr.name;
        pr = pr.prevo ? PX.species(pr.prevo) : null;
      }
      const evoFrom = chain[0] || obtPrevo;
      const parent = !evoFrom && PX.state.game !== "lgpe" ? obtainableEvolution(p) : null; // no breeding in Let's Go
      evoNote = parent
        ? `<div class="note">Not found in the wild. Breed <a href="#" class="dex-link" data-species="${esc(parent.name)}">${esc(parent.name)}</a> ${{ sv: "on a picnic", sword: "at a Pokémon Nursery" }[PX.state.game] || "at the Day Care"} to get it as an Egg.</div>`
        : evoFrom
        ? `<div class="note">Not found in the wild. Evolve it from <a href="#" class="dex-link" data-species="${esc(evoFrom)}">${esc(evoFrom)}</a>.</div>`
        : `<div class="note warn">Not obtainable in this game (transfer or event only).</div>`;
    }

    const labels = ["HP", "Atk", "Def", "Sp.Atk", "Sp.Def", "Speed"];
    const tmCodes = p.tmhm || [];
    const tms = d.dex.tms || {};
    $("dex-main").innerHTML = `
      <div class="dex-detail">
        <div class="dex-hero card" style="--t1:${PX.TYPE_COLORS[p.types[0]]};--t2:${PX.TYPE_COLORS[p.types[1] || p.types[0]]}">
          <div class="dex-hero-art"><img src="${esc(PX.frontUrl(p.name))}" alt="${esc(p.name)}" /></div>
          <div class="dex-hero-info">
            <div class="dex-hero-no">#${String(p.nat).padStart(3, "0")}${p.category ? ` · ${esc(p.category)} Pokémon` : p.formTag ? ` · ${esc(p.formTag)} Form` : ""}</div>
            <h1>${esc(p.name)}</h1>
            <div class="dex-hero-types">${p.types.map((t) => PX.typeBadge(t)).join("")}</div>
            ${p.flavor ? `<p class="flavor">${esc(p.flavor)}</p>` : ""}
            <div class="facts">
              ${d.dex.noAbilities ? "" : `<span><b>Abilities</b>${esc(p.abilities.map((a) => (a === p.hiddenAbility ? `${a} (Hidden)` : a)).join(" / "))}</span>`}
              ${p.dexNo && Object.keys(p.dexNo).length ? `<span><b>Regional no.</b>${esc(Object.entries(p.dexNo).map(([r, n]) => `${r} #${n}`).join(", "))}</span>` : ""}
              ${p.height ? `<span><b>Height</b>${(p.height / 10).toFixed(1)} m</span><span><b>Weight</b>${(p.weight / 10).toFixed(1)} kg</span>` : ""}
              <span><b>Catch rate</b>${p.catchRate}</span><span><b>Growth</b>${esc(p.growth)}</span>
              ${p.eggGroups && p.eggGroups.length ? `<span><b>Egg groups</b>${esc(p.eggGroups.join(", "))}</span>` : ""}<span><b>Gender</b>${esc(p.gender || "")}</span>
              ${p.heldItems && p.heldItems.length ? `<span><b>Wild held</b>${esc(p.heldItems.join(", "))}</span>` : ""}
            </div>
            <div class="hero-actions">
              <button class="found-btn sm ${PX.isCaught(p.name) ? "is-found" : ""}" id="btn-toggle-caught" data-species="${esc(p.name)}" aria-pressed="${PX.isCaught(p.name)}">${PX.isCaught(p.name) ? "✓ Caught" : "Mark as caught"}</button>
              <button class="primary-btn sm" id="btn-add-team">＋ Add to team</button>
            </div>
          </div>
        </div>

        <div class="dex-grid">
          <div class="card"><h3>Base stats <small class="muted">BST ${p.bst}</small></h3>${p.stats.map((v, i) => PX.statBar(labels[i], v)).join("")}</div>
          <div class="card"><h3>Type defenses</h3>${PX.matchupHtml(p.types)}</div>
          <div class="card span2"><h3>Where to find</h3>${locHtml || ""}${evoNote}</div>
          <div class="card span2"><h3>Evolution</h3><div class="evo-chain">${evoChain(p)}</div>${d.dex.modNote ? `<div class="note" style="margin-top:8px">${esc(d.dex.modNote)}</div>` : ""}</div>
          <div class="card span2"><h3>Level-up moves</h3><table class="move-table"><thead><tr><th>Lv</th><th>Move</th><th>Type</th><th>Cat</th><th>Pow</th><th>Acc</th><th>PP</th></tr></thead><tbody>
            ${(p.learnset || []).map(([lv, mn]) => moveRow(lv, mn)).join("")}</tbody></table></div>
          <div class="card span2"><h3>${d.dex.gen >= 9 ? "TM" : d.dex.gen === 8 ? "TM / TR" : "TM / HM"} compatibility <small class="muted">${tmCodes.length}</small></h3><table class="move-table"><thead><tr><th>TM</th><th>Move</th><th>Type</th><th>Cat</th><th>Pow</th><th>Acc</th><th>PP</th></tr></thead><tbody>
            ${tmCodes.map((c) => moveRow(c, tms[c] || c)).join("")}</tbody></table></div>
          ${p.reminder && p.reminder.length ? `<div class="card"><h3>Move Reminder only</h3><div class="chip-list">${p.reminder.map((m) => moveChip(m)).join("")}</div></div>` : ""}
          ${p.tutor && p.tutor.length ? `<div class="card"><h3>Move tutors</h3><div class="chip-list">${p.tutor.map((m) => moveChip(m)).join("")}</div></div>` : ""}
          ${p.eggMoves && p.eggMoves.length ? `<div class="card"><h3>Egg moves</h3><div class="chip-list">${p.eggMoves.map((m) => moveChip(m)).join("")}</div></div>` : ""}
        </div>
      </div>`;
    $("btn-toggle-caught").addEventListener("click", () => {
      PX.toggleCaught(p.name);
    });
    $("btn-add-team").addEventListener("click", () => {
      PX.teamView.add(p.name);
    });
    $("dex-main").scrollTop = 0;
  };

  function moveChip(name) {
    const mv = PX.move(name);
    return `<span class="move-chip" style="--tc:${mv ? PX.TYPE_COLORS[mv.type] : "#475569"}" title="${mv ? `${mv.type} · ${mv.cat} · ${mv.power || "—"} pow` : ""}">${esc(name)}</span>`;
  }
})();
