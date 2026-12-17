/* Interactive type chart + dual-type calculator */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;
  const YV = (PX.typesView = { sel: [], atk: "" });

  YV.onGameLoaded = () => {};

  YV.show = () => render();

  function render() {
    const T = PX.activeTypes();
    const gen = (PX.state.data && PX.state.data.dex && PX.state.data.dex.gen) || PX.GAMES[PX.state.game]?.gen || 3;
    const splitNote =
      gen >= 6
        ? `Includes the <b>Fairy</b> type (immune to Dragon) and Gen 6+ Steel matchups (Ghost and Dark hit Steel neutrally). <span class="cat cat-physical">Physical</span>, <span class="cat cat-special">Special</span>, and <span class="cat cat-status">Status</span> are decided per move.`
        : gen >= 4
        ? `In Generation ${gen}, <span class="cat cat-physical">Physical</span>, <span class="cat cat-special">Special</span>, and <span class="cat cat-status">Status</span> are decided per move rather than by type.`
        : `Physical/Special is decided by the move's type in Gen 3: <span class="cat cat-physical">Physical</span> Normal, Fighting, Flying, Poison, Ground, Rock, Bug, Ghost, Steel · <span class="cat cat-special">Special</span> Fire, Water, Grass, Electric, Psychic, Ice, Dragon, Dark.`;
    let html = `<div class="page-head"><h1>⚡ Type Chart</h1><p class="muted">Generation ${gen} type matchups for <b>${esc(PX.GAMES[PX.state.game].label)}</b>. ${splitNote}</p></div>`;

    // calculator
    html += `<div class="card"><h3>Defensive calculator <small class="muted">pick one or two types</small></h3>
      <div class="type-picker">${T.map((t) => `<button class="tp ${YV.sel.includes(t) ? "on" : ""}" data-t="${t}" style="--tc:${PX.TYPE_COLORS[t]}">${t}</button>`).join("")}</div>`;
    if (YV.sel.length) {
      html += `<div class="calc-out">${PX.matchupHtml(YV.sel)}</div>`;
      const mons = PX.state.data.dex.species.filter((p) => p.types.length === YV.sel.length && YV.sel.every((t) => p.types.includes(t)));
      if (mons.length)
        html += `<div class="section-label">Pokémon with this typing</div><div class="mon-chips">${mons
          .map((p) => `<a href="#" class="mon-chip dex-link" data-species="${esc(p.name)}">${PX.img(PX.iconUrl(p.name), "poke-icon sm")}${esc(p.name)}</a>`)
          .join("")}</div>`;
    }
    html += `</div>`;

    // attack picker
    html += `<div class="card"><h3>Attacking with…</h3><div class="type-picker">${T.map((t) => `<button class="tpa ${YV.atk === t ? "on" : ""}" data-t="${t}" style="--tc:${PX.TYPE_COLORS[t]}">${t}</button>`).join("")}</div>`;
    if (YV.atk) {
      const g = { 2: [], 0.5: [], 0: [] };
      for (const d of T) {
        const m = PX.eff(YV.atk, [d]);
        if (g[m]) g[m].push(d);
      }
      html += `<div class="calc-out">
        ${g[2].length ? `<div class="matchup-row"><span class="matchup-label w2">Super effective</span><div class="matchup-types">${g[2].map((x) => PX.typeBadge(x, true)).join("")}</div></div>` : ""}
        ${g[0.5].length ? `<div class="matchup-row"><span class="matchup-label r2">Not very effective</span><div class="matchup-types">${g[0.5].map((x) => PX.typeBadge(x, true)).join("")}</div></div>` : ""}
        ${g[0].length ? `<div class="matchup-row"><span class="matchup-label im">No effect</span><div class="matchup-types">${g[0].map((x) => PX.typeBadge(x, true)).join("")}</div></div>` : ""}
      </div>`;
    }
    html += `</div>`;

    // full chart
    html += `<div class="card"><h3>Full chart <small class="muted">rows attack, columns defend · hover to highlight</small></h3><div class="table-scroll"><table class="type-chart"><thead><tr><th class="corner">ATK ↓ / DEF →</th>${T.map(
      (t) => `<th class="col-h" data-c="${t}"><span style="--tc:${PX.TYPE_COLORS[t]}">${t.slice(0, 3)}</span></th>`
    ).join("")}</tr></thead><tbody>${T.map(
      (a) => `<tr data-r="${a}"><th class="row-h">${PX.typeBadge(a, true)}</th>${T.map((d) => {
        const m = PX.eff(a, [d]);
        return `<td class="mult ${PX.multClass(m)}" data-c="${d}" title="${a} → ${d}: ${m}×">${m === 1 ? "" : PX.multLabel(m)}</td>`;
      }).join("")}</tr>`
    ).join("")}</tbody></table></div></div>`;

    $("types-main").innerHTML = html;
    const root = $("types-main");
    root.querySelectorAll(".tp").forEach((b) =>
      b.addEventListener("click", () => {
        const t = b.dataset.t;
        if (YV.sel.includes(t)) YV.sel = YV.sel.filter((x) => x !== t);
        else YV.sel = [...YV.sel, t].slice(-2);
        render();
      })
    );
    root.querySelectorAll(".tpa").forEach((b) =>
      b.addEventListener("click", () => {
        YV.atk = YV.atk === b.dataset.t ? "" : b.dataset.t;
        render();
      })
    );
    const tbl = root.querySelector(".type-chart");
    tbl.addEventListener("mouseover", (e) => {
      const td = e.target.closest("td");
      tbl.querySelectorAll(".hl").forEach((x) => x.classList.remove("hl"));
      if (!td) return;
      const c = td.dataset.c;
      td.parentElement.classList.add("hl");
      tbl.querySelectorAll(`[data-c="${c}"]`).forEach((x) => x.classList.add("hl"));
    });
  }
})();
