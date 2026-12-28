/* Team builder: type coverage, weaknesses, boss matchups, suggestions */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;
  const TV = (PX.teamView = { bossKey: "", until: "" });

  const KEY = "pokeatlas_teams_v1";
  function teams() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch (_) {
      return {};
    }
  }
  function team() {
    return (teams()[PX.state.game] || []).filter((n) => PX.species(n)).slice(0, 6);
  }
  function setTeam(arr) {
    const t = teams();
    t[PX.state.game] = arr.slice(0, 6);
    localStorage.setItem(KEY, JSON.stringify(t));
    PX.sync && PX.sync.markField(`teams:${PX.state.game}`);
  }
  TV.add = (name) => {
    const t = team();
    if (t.includes(name)) return PX.toast(`${name} is already on your team`);
    if (t.length >= 6) return PX.toast("Team is full (6)");
    t.push(name);
    setTeam(t);
    PX.toast(`${name} added to team`);
  };

  // ---------- availability by guide chapter ----------
  PX.chapterAvailability = () => {
    const d = PX.state.data;
    if (d._chapAvail) return d._chapAvail;
    const chapters = ((d.guide && d.guide.chapters) || []).concat((d.guide && d.guide.postgame) || []);
    const first = {}; // norm species -> chapter index
    // an encounter method only counts from the chapter that unlocks its rod / field move
    const unlockAt = (re) => {
      const i = chapters.findIndex((ch) => (ch.unlocks || []).some((u) => re.test(u)));
      return i < 0 ? 0 : i;
    };
    const smashOut = chapters.some((ch) => (ch.unlocks || []).some((u) => /Rock Smash outside battle/i.test(u)));
    // open-world games: an area can hold Pokémon far above the chapter's level, or ones locked until later
    const open = !!PX.GAMES[PX.state.game].openWorld;
    const surfOut = chapters.some((ch) => (ch.unlocks || []).some((u) => /Surf outside battle/i.test(u)));
    const water = unlockAt(surfOut ? /Surf outside battle/i : /\b(Surf|Sea Skim|Bike on water|Koraidon: Swim)\b/i);
    const sky = open ? 0 : unlockAt(/Sky Spawns|Champion/i); // open-world "sky" is just what flies overhead
    const gate = {
      water,
      rare_water: water,
      sky,
      rare_sky: sky,
      headbutt: unlockAt(/Headbutt Tutor/i),
      special_fishing: unlockAt(/Old Rod/i),
      old_rod: unlockAt(/Old Rod/i),
      good_rod: unlockAt(/Good Rod/i),
      super_rod: unlockAt(/Super Rod/i),
      rock_smash: unlockAt(smashOut ? /Rock Smash outside battle/i : /Rock Smash/i),
    };
    // an area stays reachable once its first chapter opens it, so a method, level or gift
    // unlocked later counts from that later chapter
    const zoneAt = {};
    chapters.forEach((ch, i) => (ch.areas || []).forEach((z) => (zoneAt[z] ??= i)));
    const reachAt = (from, lv, need) => {
      if (!open) return from;
      if (need) return chapters.length;
      for (let i = from; i < chapters.length; i++) if ((+lv || 0) <= (+chapters[i].levelCap || 100) + 3) return i;
      return chapters.length;
    };
    const note = (k, i) => {
      if (i < chapters.length && !(first[k] <= i)) first[k] = i;
    };
    for (const [k, list] of Object.entries(d.avail))
      for (const a of list) if (a.zoneId in zoneAt) note(k, reachAt(Math.max(zoneAt[a.zoneId], gate[a.method] || 0), a.min, a.need));
    for (const [k, list] of Object.entries(d.giftAvail))
      for (const m of list) {
        if (m.noAvail) continue;
        const from = m.availableFrom ? chapters.findIndex((c) => c.id === m.availableFrom) : 0;
        const at = Math.min(chapters.length, ...Object.keys(zoneAt).filter((z) => markerInZone(m, z)).map((z) => zoneAt[z]));
        if (at < chapters.length) note(k, reachAt(Math.max(at, from), m.level));
      }
    // evolutions inherit availability from their pre-evolution, but a level evolution only
    // counts from the first chapter whose suggested level reaches it
    const levelAt = (lv) => {
      const i = chapters.findIndex((ch) => (+ch.levelCap || 0) >= lv);
      return i < 0 ? chapters.length : i;
    };
    // ...and an item evolution only from the first chapter whose areas hold that item (ball, gift or shop)
    const itemNames = chapters.map((ch) => {
      const names = [];
      for (const m of d.map.markers) {
        if (!(ch.areas || []).some((z) => markerInZone(m, z))) continue;
        if (["item", "hidden_item", "tm"].includes(m.category) || m.giftNpc) names.push(PX.norm(m.title));
        for (const s of m.shop || []) names.push(PX.norm(s.name));
      }
      return names;
    });
    const itemCache = {};
    const itemAt = (name) => {
      const n = PX.norm(name);
      if (!(n in itemCache)) {
        const i = itemNames.findIndex((list) => list.some((x) => x.includes(n)));
        itemCache[n] = i < 0 ? chapters.length : i; // never found in a chapter's areas: not counted
      }
      return itemCache[n];
    };
    const evoAtSingle = (text, p) => {
      const t = text.trim();
      if (/^Trade/.test(t)) return chapters.length; // needs a second game: never counts as available
      if (/^Mega Evolve/.test(t)) return unlockAt(/Key Stone|Mega Stone/i);
      const party = /^(?:Level (\d+)|Level up) with (.+?) in the party$/i.exec(t);
      if (party) {
        const reqLv = party[1] ? levelAt(+party[1]) : 0;
        const mates = party[2].split(/\s+or\s+/).map((n) => first[PX.norm(n)]).filter((v) => v !== undefined);
        return mates.length ? Math.max(reqLv, Math.min(...mates)) : chapters.length;
      }
      const lv = /^Level (\d+)/.exec(t);
      const held = /holding (?:a |an )?(.+?)(?: \(.*)?$/.exec(t);
      if (lv) {
        let at = levelAt(+lv[1]);
        if (open && held && !/upside down/i.test(held[1])) at = Math.max(at, itemAt(held[1]));
        return at;
      }
      let at = 0;
      if (open) {
        if (/not possible|Gimmighoul Coins/.test(t)) return chapters.length; // 999 coins: a long hunt, never "by now"
        const mvName = /(?:knowing|using) (.+?)(?: \d+ times| \(.*)?$/.exec(t);
        const learn = mvName && (p.learnset || []).find((x) => x[1] === mvName[1]);
        if (learn) return levelAt(learn[0]);
        if (held) return itemAt(held[1]);
      }
      const use = /^Use (.+?)(?: while holding (.+))?$/.exec(t);
      if (use) at = Math.max(itemAt(use[1]), use[2] ? itemAt(use[2]) : 0);
      else {
        const stone = /^([A-Za-z]+ Stone)/.exec(t);
        if (stone) at = itemAt(stone[1]);
      }
      return at;
    };
    const evoAt = (text, p) => {
      // Split top-level " or " alternatives without splitting "with X or Y in the party"
      const parts = String(text || "").split(/ or (?!(?:[^,]+?) in the party)/);
      return Math.min(...parts.map((part) => evoAtSingle(part, p)));
    };
    const spreadEvolutions = () => {
      let changed = true;
      while (changed) {
        changed = false;
        for (const p of d.dex.species) {
          const k = PX.norm(p.name);
          if (first[k] === undefined) continue;
          for (const e of p.evolutions || []) {
            const kk = PX.norm(e.into);
            const at = Math.max(first[k], evoAt(e.text || "", p));
            if (at < chapters.length && (first[kk] === undefined || first[kk] > at)) {
              first[kk] = at;
              changed = true;
            }
          }
        }
      }
    };
    spreadEvolutions();
    // the guide only recommends an unevolved Pokémon once you can get it (its tip says where),
    // and any other recommendation the map has no source for counts from its chapter on
    chapters.forEach((ch, i) => {
      for (const r of ch.recommended || []) {
        const p = PX.species(r.species);
        if (!p) continue;
        const k = PX.norm(p.name);
        if (first[k] === undefined || (!p.prevo && first[k] > i)) first[k] = i;
      }
    });
    spreadEvolutions();
    d._chapAvail = { first, chapters };
    return d._chapAvail;
  };
  function markerInZone(m, zoneId) {
    const z = PX.state.data.zonesById[zoneId];
    return z && m.layer === z.layer && PX.inZone(z, m.x, m.y);
  }
  PX.markerInZone = markerInZone;

  // ---------- bosses ----------
  PX.bossList = () => {
    const d = PX.state.data;
    if (d._bosses) return d._bosses;
    const out = [];
    const seen = new Set();
    const chapters = ((d.guide && d.guide.chapters) || []).concat((d.guide && d.guide.postgame) || []);
    chapters.forEach((ch, ci) => {
      for (const b of ch.bosses || []) {
        const m = PX.findBossMarker(b, ch);
        if (m && !seen.has(m.id)) {
          seen.add(m.id);
          out.push({ key: m.id, label: `${m.title}`, chapter: ci, chapterTitle: ch.title, marker: m, party: m.party });
        }
      }
    });
    if (!out.length) {
      for (const m of d.map.markers.filter((m) => m.category === "gym" && m.party && m.party.length)) {
        if (seen.has(m.id)) continue;
        seen.add(m.id);
        out.push({ key: m.id, label: m.title, marker: m, party: m.party });
      }
    }
    d._bosses = out;
    return out;
  };
  PX.findBossMarker = (b, ch) => {
    const d = PX.state.data;
    const nm = PX.norm(b.name);
    const cands = d.map.markers.filter((m) => m.party && m.party.length && PX.norm(m.title).includes(nm) && ["gym", "trainer", "master"].includes(m.category));
    if (!cands.length) return null;
    // first-time team unless the guide names a rematch explicitly
    if (!/rematch/i.test(b.name)) {
      const plain = cands.filter((m) => !/\((?:[^)]*\b)?rematch/i.test(m.title));
      if (plain.length) cands.splice(0, cands.length, ...plain);
    }
    if (b.map) {
      const inMap = cands.filter((m) => markerInZone(m, b.map));
      if (inMap.length) return inMap[0];
    }
    if (ch && ch.areas) {
      const inArea = cands.filter((m) => ch.areas.some((z) => markerInZone(m, z)));
      if (inArea.length) return inArea[0];
    }
    return cands.find((m) => m.category === "gym") || cands[0];
  };

  function bestStab(attacker, defender) {
    // best STAB multiplier attacker's types vs defender
    let best = 0,
      bt = null;
    for (const t of attacker.types) {
      const m = PX.eff(t, defender.types);
      if (m > best) {
        best = m;
        bt = t;
      }
    }
    return { m: best, t: bt };
  }
  PX.bestStab = bestStab;

  // Score candidate counters for a boss party
  PX.countersFor = (party, pool, limit = 6) => {
    const foes = party.map((m) => PX.species(m.species)).filter(Boolean);
    if (!foes.length) return [];
    const scored = [];
    for (const p of pool) {
      let off = 0,
        def = 0;
      for (const f of foes) {
        off += Math.log2(Math.max(0.25, bestStab(p, f).m));
        def -= Math.log2(Math.max(0.25, bestStab(f, p).m));
      }
      const score = (off * 1.2 + def) / foes.length + p.bst / 600;
      scored.push({ p, score, off: off / foes.length, def: def / foes.length });
    }
    scored.sort((a, b) => b.score - a.score);
    // de-duplicate evolution families: keep best member per family root
    const out = [];
    const famSeen = new Set();
    for (const s of scored) {
      let root = s.p,
        g = 0;
      while (root.prevo && g++ < 4) root = PX.species(root.prevo) || root;
      if (famSeen.has(root.name)) continue;
      famSeen.add(root.name);
      out.push(s);
      if (out.length >= limit) break;
    }
    return out;
  };

  TV.onGameLoaded = () => {
    TV.bossKey = "";
    TV.until = "";
  };

  TV.show = () => render();

  document.addEventListener("px:sync", () => {
    if (PX.state.view === "team" && PX.state.data) render();
  });

  function render() {
    const d = PX.state.data;
    const t = team().map((n) => PX.species(n));
    const { first, chapters } = PX.chapterAvailability();
    const bosses = PX.bossList();

    // ---- slots
    let html = `<div class="page-head"><h1>🛡️ Team Builder</h1><p class="muted">Plan a team for <b>${esc(PX.GAMES[PX.state.game].label)}</b>. Type matchups and encounter availability come straight from the game's data. Saved in your browser.</p></div>
    <div class="team-slots">`;
    for (let i = 0; i < 6; i++) {
      const p = t[i];
      html += p
        ? `<div class="slot filled" style="--t1:${PX.TYPE_COLORS[p.types[0]]};--t2:${PX.TYPE_COLORS[p.types[1] || p.types[0]]}">
            <button class="slot-x" data-i="${i}" title="Remove">✕</button>
            <a href="#/${PX.state.game}/dex/${encodeURIComponent(p.name)}"><img src="${esc(PX.frontUrl(p.name))}" alt="" /></a>
            <div class="slot-name">${esc(p.name)}</div><div>${p.types.map((x) => PX.typeBadge(x, true)).join("")}</div>
            <div class="muted small">BST ${p.bst}</div></div>`
        : `<div class="slot empty"><input class="text-input slot-input" list="species-dl" placeholder="Add Pokémon…" data-i="${i}" /></div>`;
    }
    html += `</div><datalist id="species-dl">${d.dex.species.map((p) => `<option value="${esc(p.name)}">`).join("")}</datalist>`;

    if (t.length) {
      // ---- defensive matrix
      const T = PX.activeTypes();
      html += `<div class="card"><h3>Defensive coverage <small class="muted">damage taken by each member</small></h3><div class="table-scroll"><table class="cov-table"><thead><tr><th>Attack</th>${t
        .map((p) => `<th>${PX.img(PX.iconUrl(p.name), "poke-icon")}</th>`)
        .join("")}<th>Weak</th><th>Resist</th></tr></thead><tbody>`;
      const dangers = [];
      for (const a of T) {
        const ms = t.map((p) => PX.eff(a, p.types));
        const weak = ms.filter((m) => m > 1).length;
        const res = ms.filter((m) => m < 1).length;
        if (weak >= 2 && weak > res) dangers.push(a);
        html += `<tr class="${weak >= 3 && res === 0 ? "danger" : ""}"><td>${PX.typeBadge(a, true)}</td>${ms
          .map((m) => `<td class="mult ${PX.multClass(m)}">${m === 1 ? "" : PX.multLabel(m) + "×"}</td>`)
          .join("")}<td class="${weak >= 3 ? "bad" : ""}">${weak || ""}</td><td class="${res >= 2 ? "good" : ""}">${res || ""}</td></tr>`;
      }
      html += `</tbody></table></div></div>`;

      // ---- offensive STAB coverage
      const covered = {};
      for (const def of T) {
        covered[def] = t.filter((p) => p.types.some((at) => PX.eff(at, [def]) > 1));
      }
      const uncovered = T.filter((x) => !covered[x].length);
      html += `<div class="card"><h3>Offensive STAB coverage</h3><div class="cov-grid">${T.map(
        (def) => `<div class="cov-cell ${covered[def].length ? "ok" : "miss"}">${PX.typeBadge(def, true)}<span>${covered[def]
          .map((p) => PX.img(PX.iconUrl(p.name), "poke-icon sm"))
          .join("") || "—"}</span></div>`
      ).join("")}</div>${uncovered.length ? `<p class="muted">No super-effective STAB against: ${uncovered.map((x) => PX.typeBadge(x, true)).join(" ")} — consider TMs or a teammate that covers them.</p>` : `<p class="good-text">Your STAB moves hit every type super-effectively. Nice.</p>`}</div>`;

      // ---- suggestions
      const untilIdx = TV.until === "" ? 999 : +TV.until;
      const pool = d.dex.species.filter((p) => !t.find((x) => x.name === p.name) && (first[PX.norm(p.name)] ?? 9999) <= untilIdx);
      const sugg = pool
        .map((p) => {
          let s = 0;
          for (const a of dangers) {
            const m = PX.eff(a, p.types);
            s += m < 1 ? (m === 0 ? 2 : 1.4) : m > 1 ? -1.5 : 0;
          }
          for (const u of uncovered) if (p.types.some((at) => PX.eff(at, [u]) > 1)) s += 1;
          return { p, s: s + p.bst / 500 };
        })
        .sort((a, b) => b.s - a.s)
        .slice(0, 8);
      html += `<div class="card"><h3>Suggested teammates</h3>
        <div class="row-controls"><label>Available by:</label><select id="team-until" class="select-input sm"><option value="">Anywhere in the game</option>${chapters
          .map((c, i) => `<option value="${i}" ${String(i) === TV.until ? "selected" : ""}>${i + 1}. ${esc(c.title)}</option>`)
          .join("")}</select></div>
        ${dangers.length ? `<p class="muted">Team is weak to ${dangers.map((x) => PX.typeBadge(x, true)).join(" ")}</p>` : ""}
        <div class="sugg-grid">${sugg
          .map(
            ({ p }) => `<div class="sugg"><a href="#/${PX.state.game}/dex/${encodeURIComponent(p.name)}">${PX.img(PX.frontUrl(p.name), "sugg-img")}</a>
              <div><b>${esc(p.name)}</b><div>${p.types.map((x) => PX.typeBadge(x, true)).join("")}</div><div class="muted small">BST ${p.bst}${first[PX.norm(p.name)] !== undefined && chapters[first[PX.norm(p.name)]] ? " · from " + esc(chapters[first[PX.norm(p.name)]].title) : ""}</div></div>
              <button class="mini-btn add-sugg" data-n="${esc(p.name)}">＋</button></div>`
          )
          .join("") || '<div class="muted">No candidates.</div>'}</div></div>`;
    } else {
      html += `<div class="card empty-team"><p>Add Pokémon above, or press <b>＋ Add to team</b> on any Pokédex page.</p></div>`;
    }

    // ---- boss matchups
    if (bosses.length) {
      const boss = bosses.find((b) => b.key === TV.bossKey) || bosses[0];
      TV.bossKey = boss.key;
      html += `<div class="card"><h3>Boss matchup</h3><div class="row-controls"><select id="team-boss" class="select-input">${bosses
        .map((b) => `<option value="${esc(b.key)}" ${b.key === boss.key ? "selected" : ""}>${esc(b.label)}${b.chapterTitle ? " — " + esc(b.chapterTitle) : ""}</option>`)
        .join("")}</select></div>`;
      const foes = boss.party.map((m) => ({ mon: m, p: PX.species(m.species) })).filter((x) => x.p);
      if (t.length) {
        html += `<div class="table-scroll"><table class="cov-table boss-table"><thead><tr><th>Their Pokémon</th>${t
          .map((p) => `<th>${PX.img(PX.iconUrl(p.name), "poke-icon")}</th>`)
          .join("")}</tr></thead><tbody>${foes
          .map(({ mon, p }) => {
            return `<tr><td class="foe">${PX.img(PX.iconUrl(p.name), "poke-icon")}<span>${esc(p.name)} <small>Lv.${mon.level}</small></span></td>${t
              .map((me) => {
                const o = bestStab(me, p).m,
                  dd = bestStab(p, me).m;
                const cls = o > 1 && dd <= 1 ? "great" : o > 1 ? "ok" : dd > 1 ? "bad" : "";
                return `<td class="mu ${cls}" title="You deal ${o}× (STAB) · You take ${dd}× (their STAB)"><span>${PX.multLabel(o)}×</span><small>${PX.multLabel(dd)}×</small></td>`;
              })
              .join("")}</tr>`;
          })
          .join("")}</tbody></table></div><p class="muted small">Top: best STAB damage you deal · bottom: their best STAB against you. Green = good matchup.</p>`;
      }
      // counters from availability
      const until = boss.chapter ?? 999;
      const pool = d.dex.species.filter((p) => (first[PX.norm(p.name)] ?? 9999) <= until);
      const cs = PX.countersFor(boss.party, pool.length ? pool : d.dex.species, 6);
      html += `<div class="section-label">Good counters${boss.chapter !== undefined ? " you can get by this point" : ""}</div><div class="sugg-grid">${cs
        .map(
          ({ p }) => `<div class="sugg"><a href="#/${PX.state.game}/dex/${encodeURIComponent(p.name)}">${PX.img(PX.frontUrl(p.name), "sugg-img")}</a><div><b>${esc(p.name)}</b><div>${p.types
            .map((x) => PX.typeBadge(x, true))
            .join("")}</div></div><button class="mini-btn add-sugg" data-n="${esc(p.name)}">＋</button></div>`
        )
        .join("")}</div></div>`;
    }

    $("team-main").innerHTML = html;
    const root = $("team-main");
    root.querySelectorAll(".slot-input").forEach((inp) =>
      inp.addEventListener("change", () => {
        const p = PX.species(inp.value);
        if (!p) return PX.toast("Unknown Pokémon");
        const arr = team();
        arr.push(p.name);
        setTeam(arr);
        render();
      })
    );
    root.querySelectorAll(".slot-x").forEach((b) =>
      b.addEventListener("click", () => {
        const arr = team();
        arr.splice(+b.dataset.i, 1);
        setTeam(arr);
        render();
      })
    );
    root.querySelectorAll(".add-sugg").forEach((b) =>
      b.addEventListener("click", () => {
        TV.add(b.dataset.n);
        render();
      })
    );
    $("team-boss")?.addEventListener("change", (e) => {
      TV.bossKey = e.target.value;
      render();
    });
    $("team-until")?.addEventListener("change", (e) => {
      TV.until = e.target.value;
      render();
    });
  }
})();
