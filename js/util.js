/* Shared state + helpers for PokéAtlas */
(() => {
  "use strict";

  const PX = (window.PX = window.PX || {});
  PX.BUILD = ((document.currentScript && document.currentScript.src.match(/[?&]v=([^&]+)/)) || [])[1] || "0";

  PX.GAMES = {
    frlg: { id: "frlg", label: "FireRed & LeafGreen", short: "FRLG", files: ["map", "dex", "guide"], dataVer: "39", accent: "#f97316", gen: 3 },
    emerald: { id: "emerald", label: "Emerald", short: "Emerald", files: ["map", "dex", "guide"], dataVer: "41", accent: "#10b981", gen: 3 },
    hgss: { id: "hgss", label: "HeartGold & SoulSilver", short: "HGSS", files: ["map", "dex", "guide"], dataVer: "42", accent: "#eab308", gen: 4 },
    lgpe: { id: "lgpe", label: "Let's Go, Pikachu! & Eevee!", short: "LGPE", files: ["map", "dex", "guide"], dataVer: "54", accent: "#facc15", gen: 7 },
    sword: { id: "sword", label: "Sword", short: "Sword", files: ["map", "dex", "guide"], dataVer: "10", accent: "#22a7e0", gen: 8, openWorld: true,
      catLabels: { tm: "TMs & TRs", pokemon: "Fixed, Gift & Legendary Pokémon", location: "Fly Points & Entrances" } },
    sv: { id: "sv", label: "Scarlet", short: "Scarlet", files: ["map", "dex", "guide"], dataVer: "3", accent: "#e0483e", gen: 9, openWorld: true,
      catLabels: { tm: "TMs", pokemon: "Fixed & Legendary Pokémon", location: "Fly Points & Stakes" } },
  };

  PX.VER_LABELS = { FR: "FireRed", LG: "LeafGreen", HG: "HeartGold", SS: "SoulSilver", LGP: "Pikachu", LGE: "Eevee", SW: "Sword", S: "Scarlet" };

  PX.state = {
    game: null,
    view: "map",
    ver: "BOTH",
    data: null, // GAME_DATA[game]
    progress: {}, // game -> Set of ids
    caught: {}, // game -> Set of norm species names
    hiddenCats: {}, // game -> Set
    hiddenSubs: {}, // game -> Set of "cat::sub"
    mapFilterQuery: {}, // game -> string (session-only text filter on map)
    hideFound: false,
    showLabels: true,
    showZones: true,
    sidebarCollapsed: false,
    sidebarTab: "guide",
    encHideCaught: false,
    encSort: "rate_desc",
    encWeather: {}, // game -> weather/time key or ""
    encShowMatchups: false,
    encHideLocked: false,
  };

  PX.CATEGORIES = {
    item: { label: "Items", icon: "🔴", color: "#ef4444", count: true },
    tm: { label: "TMs & HMs", icon: "💿", color: "#a855f7", count: true },
    hidden_item: { label: "Hidden Items", icon: "✨", color: "#f59e0b", count: true },
    trainer: { label: "Trainers", icon: "⚔️", color: "#3b82f6", count: true },
    master: { label: "Master Trainers", icon: "👑", color: "#facc15", count: true },
    gym: { label: "Gyms & Bosses", icon: "🏆", color: "#f97316", count: true },
    den: { label: "Max Raid Dens", icon: "🔺", color: "#e11d8f", count: false },
    pokemon: { label: "Gift & Static Pokémon", icon: "⭐", color: "#10b981", count: true },
    npc: { label: "NPCs, Shops & Tutors", icon: "💬", color: "#06b6d4", count: false },
    location: { label: "Entrances", icon: "🚪", color: "#64748b", count: false },
  };
  PX.catLabel = (k) => ((PX.GAMES[PX.state.game] || {}).catLabels || {})[k] || (PX.CATEGORIES[k] || {}).label || k || "";

  PX.SUB_ICONS = {
    "In-Game Trade": "⇄",
    "In-game trade": "⇄",
    "Alolan Trade": "⇄",
    "Move Tutor": "🎓",
    "Move tutor": "🎓",
    "Secret Technique": "🎓",
    "Service NPC": "🔧",
    "Service": "🔧",
    "Prize Exchange": "🎰",
    "Healer": "💚",
    "Poké Mart": "🛒",
    "Shop": "🛒",
    "TM Shop": "💿",
    "Evolution Stones": "💎",
    "Pokémon Center": "🏥",
    "Fly point": "🚕",
    "Ominous Stake": "📌",
    "Watt Trader": "⚡",
    "Berry tree": "🍒",
    "Max Mushrooms": "🍄",
    "Daily": "🔄",
    "Station": "🚂",
    "Nursery": "🥚",
    "League Card": "🪪",
    "Diglett quest": "🔍",
    "Hidden Diglett": "🕳️",
    "Fixed spawn": "🐾",
    "Legendary": "✨",
    "Mythical": "✨",
    "Gift": "🎁",
    "Gimmighoul": "🪙",
    "Tera Pokémon": "💎",
    "Former Titan": "🗿",
    "Titan": "🗿",
    "Team Star": "⭐",
    "Loyal Three": "👹",
    "Story": "★",
    "Post-game": "🌟",
    "Champion": "👑",
    "Champion Cup": "🏆",
    "Pokémon League": "🏆",
    "BB League": "🏆",
    "Boss": "💀",
    "Gym Trainer": "⚔️",
    "Battle Café": "☕",
    "Roaming": "🏃",
    "Side battle": "⚔️",
    "Isle of Armor": "🥋",
    "Crown Tundra": "❄️",
    "Entrance": "🚪",
    "Exit": "↩",
    "Dungeon Entrance": "⛰️",
    "Region Travel": "🚢",
  };
  const EMPTY_SUB_LABELS = {
    item: "Regular items",
    hidden_item: "One-time hidden",
    trainer: "Regular trainers",
    gym: "Gyms",
    npc: "Other NPCs",
    tm: "TMs",
    pokemon: "Other Pokémon",
    location: "Other locations",
  };
  PX.subKeyId = (cat, sub) => `${cat}::${sub || ""}`;
  PX.subLabel = (cat, sub) => (sub ? sub : EMPTY_SUB_LABELS[cat] || "Other");
  PX.subIcon = (cat, sub) => (sub && PX.SUB_ICONS[sub]) || (PX.CATEGORIES[cat] && PX.CATEGORIES[cat].icon) || "•";

  PX.markerSearchHay = (m) => {
    if (m._hay !== undefined) return m._hay;
    const trExtra = m.trades
      ? m.trades.map((t) => `${t.give} ${t.receive} ${t.nickname || ""} ${t.item || ""}`).join(" ")
      : m.trade
      ? `${m.trade.give} ${m.trade.receive} ${m.trade.nickname || ""} ${m.trade.item || ""}`
      : "";
    const tutorExtra = (m.tutorMoves || []).map((t) => (typeof t === "string" ? t : t.move)).join(" ");
    const catLbl = PX.catLabel(m.category);
    m._hay = PX.norm(
      (m.title || "") +
        " " +
        (m.sub || "") +
        " " +
        catLbl +
        " " +
        (m.map || "") +
        " " +
        (m.double ? "double battle " : "") +
        trExtra +
        " " +
        tutorExtra +
        " " +
        PX.markerSpecies(m).join(" ") +
        " " +
        (m.party || []).map((x) => x.species).join(" ") +
        " " +
        (m.shop || []).map((s) => s.name).join(" ")
    );
    return m._hay;
  };

  PX.markerMatchesQuery = (m, query) => {
    const raw = String(query || "").trim();
    if (!raw) return true;
    const tokens = raw
      .split(/\s+/)
      .map(PX.norm)
      .filter(Boolean);
    if (!tokens.length) return true;
    const hay = PX.markerSearchHay(m);
    for (const tok of tokens) if (!hay.includes(tok)) return false;
    return true;
  };

  PX.ENC_LABELS = {
    land: "🌿 Grass / Cave",
    land_morn: "🌅 Morning Grass",
    land_day: "☀️ Day Grass",
    land_nite: "🌙 Night Grass",
    rare: "✨ Rare Spawns (Lure / Catch Combo)",
    water: "🌊 Surfing",
    rare_water: "✨ Rare Water Spawns (Lure / Catch Combo)",
    sky: "☁️ Sky (Post-Game Flying)",
    rare_sky: "✨ Rare Sky Spawns (Post-Game · Lure / Combo)",
    rock_smash: "🪨 Rock Smash",
    headbutt: "🌳 Headbutt (best odds, vary by tree)",
    old_rod: "🎣 Old Rod",
    good_rod: "🎣 Good Rod",
    super_rod: "🎣 Super Rod",
    special_fishing: "🎣 Special Fishing (6 tiles)",
    hidden: "❗ Hidden in grass (random encounters)",
    beach: "🏖️ Beach",
    puddle: "💧 Puddles",
    tree: "🌳 Shaking trees",
    fishing: "🎣 Fishing",
  };

  PX.TYPE_COLORS = {
    Normal: "#a8a77a", Fire: "#ee8130", Water: "#6390f0", Electric: "#f7d02c", Grass: "#7ac74c", Ice: "#96d9d6",
    Fighting: "#c22e28", Poison: "#a33ea1", Ground: "#e2bf65", Flying: "#a98ff3", Psychic: "#f95587", Bug: "#a6b91a",
    Rock: "#b6a136", Ghost: "#735797", Dragon: "#6f35fc", Dark: "#705746", Steel: "#b7b7ce", Fairy: "#ee99ac", Stellar: "#3f8f9b", "???": "#68a090",
  };
  PX.TYPES = ["Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting", "Poison", "Ground", "Flying",
    "Psychic", "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel"];
  PX.activeTypes = () => (PX.state.data && PX.state.data.dex && PX.state.data.dex.types) || PX.TYPES;

  // ---------- DOM ----------
  PX.$ = (id) => document.getElementById(id);
  PX.esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  PX.md = (s) =>
    PX.esc(s)
      .replace(/\[\[([^|\]]+)\|(zone|marker|dex):([^\]]+)\]\]/g, (_, label, kind, target) => {
        if (kind === "zone") return `<a href="#" class="inline-link map-link" data-zone="${target}">📍 ${label}</a>`;
        if (kind === "marker") return `<a href="#" class="inline-link map-link" data-marker="${target}">🗺️ ${label}</a>`;
        return `<a href="#" class="inline-link dex-link" data-species="${target}">${label}</a>`;
      })
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br>");
  PX.norm = (s) =>
    String(s || "").toLowerCase().replace(/♀/g, "f").replace(/♂/g, "m").replace(/é/g, "e").replace(/[^a-z0-9]/g, "");
  PX.slug = (s) => String(s || "").toLowerCase().replace(/é/g, "e").replace(/[^a-z0-9]/g, "");

  PX.toast = (msg, action = null) => {
    const t = PX.$("toast");
    t.innerHTML = "";
    const span = document.createElement("span");
    span.textContent = msg;
    t.appendChild(span);
    if (action && action.label && typeof action.onClick === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast-action";
      btn.textContent = action.label;
      btn.addEventListener("click", () => {
        clearTimeout(PX._toastT);
        t.classList.add("hidden");
        action.onClick();
      });
      t.appendChild(btn);
    }
    t.classList.remove("hidden");
    clearTimeout(PX._toastT);
    PX._toastT = setTimeout(() => t.classList.add("hidden"), action ? 3800 : 2200);
  };

  // ---------- Dex lookups ----------
  PX.buildIndexes = () => {
    const d = PX.state.data;
    const dex = d.dex || { species: [], moves: {} };
    d.speciesByNorm = {};
    for (const p of dex.species) {
      p.bst = p.stats.reduce((a, b) => a + b, 0);
      d.speciesByNorm[PX.norm(p.name)] = p;
    }
    d.movesByNorm = {};
    for (const [name, mv] of Object.entries(dex.moves || {})) {
      mv.name = name;
      d.movesByNorm[PX.norm(name)] = mv;
    }
    d.markersById = {};
    const catSubMaps = {};
    for (const m of d.map.markers) {
      d.markersById[m.id] = m;
      delete m._hay;
      const cat = m.category;
      const sub = m.sub || "";
      const sm = (catSubMaps[cat] = catSubMaps[cat] || {});
      let entry = sm[sub];
      if (!entry) {
        entry = sm[sub] = {
          cat,
          key: sub,
          id: PX.subKeyId(cat, sub),
          label: PX.subLabel(cat, sub),
          icon: PX.subIcon(cat, sub),
          count: 0,
          byLayer: {},
        };
      }
      entry.count++;
      entry.byLayer[m.layer] = (entry.byLayer[m.layer] || 0) + 1;
    }
    d.map.catSubs = {};
    d.map.allSubs = [];
    for (const cat of Object.keys(PX.CATEGORIES)) {
      const sm = catSubMaps[cat];
      if (!sm) continue;
      const list = Object.values(sm).sort((a, b) => {
        if (cat === "npc") {
          if (a.key === "" && b.key !== "") return 1;
          if (b.key === "" && a.key !== "") return -1;
        } else {
          if (a.key === "" && b.key !== "") return -1;
          if (b.key === "" && a.key !== "") return 1;
        }
        return b.count - a.count || a.label.localeCompare(b.label);
      });
      d.map.catSubs[cat] = list;
      if (list.length > 1) {
        for (const s of list) d.map.allSubs.push(s);
      }
    }
    d.zonesById = {};
    for (const L of d.map.layers) for (const z of L.zones || []) if (!d.zonesById[z.id]) d.zonesById[z.id] = { ...z, layer: L.id };
    // availability: species -> [{zoneId, zoneName, method, min, max, rate, ver}]
    d.avail = {};
    for (const L of d.map.layers) {
      for (const z of L.zones || []) {
        if (!z.encounters) continue;
        for (const [ver, tbl] of Object.entries(z.encounters)) {
          for (const [method, slots] of Object.entries(tbl || {})) {
            for (const s of slots) {
              const k = PX.norm(s.species);
              (d.avail[k] = d.avail[k] || []).push({ zoneId: z.id, zoneName: z.name, layer: L.id, method, ver, min: s.min, max: s.max, rate: s.rate, rateLabel: s.rateLabel, rates: s.rates, lure: !!s.lure, need: s.need, when: s.when });
            }
          }
        }
      }
    }
    // gift/static & in-game trade markers
    d.giftAvail = {};
    d.denAvail = {}; // species -> [first den marker of each area] (Max Raid Battles)
    for (const m of d.map.markers) {
      for (const k of new Set(PX.markerSpecies(m).map(PX.norm))) (d.giftAvail[k] = d.giftAvail[k] || []).push(m);
      for (const i of m.den || [])
        for (const row of (d.map.dens || [])[i] || []) {
          const k = PX.norm(row[0]);
          const list = (d.denAvail[k] = d.denAvail[k] || []);
          if (!list.some((x) => x.map === m.map)) list.push(m);
        }
    }
    // obtainable in this game: direct (wild / gift / static / trade / shop / den) + evolutions + breeding
    d.obtainableSet = new Set();
    for (const p of dex.species) {
      if (PX.sourceCount(p.name) > 0) d.obtainableSet.add(PX.norm(p.name));
    }
    const canBreed = PX.state.game !== "lgpe";
    let changed = true;
    while (changed) {
      changed = false;
      for (const p of dex.species) {
        const k = PX.norm(p.name);
        if (!d.obtainableSet.has(k)) continue;
        for (const ev of p.evolutions || []) {
          const ek = PX.norm(ev.into);
          if (d.speciesByNorm[ek] && !d.obtainableSet.has(ek)) {
            d.obtainableSet.add(ek);
            changed = true;
          }
        }
        if (canBreed && p.prevo) {
          const eggs = (p.eggGroups || []).map((e) => e.toLowerCase());
          const unbreedable = eggs.length > 0 && eggs.every((e) => e.includes("undiscovered") || e.includes("no eggs"));
          const pk = PX.norm(p.prevo);
          if (!unbreedable && d.speciesByNorm[pk] && !d.obtainableSet.has(pk)) {
            d.obtainableSet.add(pk);
            changed = true;
          }
        }
      }
    }
  };

  // every species a marker hands out: gifts and statics, "one of these" choices, random overworld spawns, trades, prize shops
  PX.markerSpecies = (m) => {
    const out = [...(m.gives || []), ...(m.spawns || []).map((s) => (typeof s === "string" ? s : s.species))];
    if (m.category === "pokemon" && !out.length) out.push(m.species || PX.speciesFromTitle(m.title));
    for (const tr of m.trades && m.trades.length ? m.trades : [m.trade]) if (tr) out.push(tr.receive);
    for (const s of m.shop || []) out.push(s.species);
    return out.filter(Boolean);
  };
  // number of places a species can be caught or received
  PX.sourceCount = (name) => {
    const d = PX.state.data;
    const k = PX.norm(name);
    return [d.avail, d.giftAvail, d.denAvail].reduce((n, ix) => n + ((ix && ix[k]) || []).length, 0);
  };
  // true if species can be obtained in this game (wild, gift, trade, den, evolution, or breeding)
  PX.isObtainable = (name) => {
    const d = PX.state.data;
    return !!(d && d.obtainableSet && d.obtainableSet.has(PX.norm(name)));
  };

  // zone hit test: bounding box, then the real outline when the zone has one
  PX.inZone = (z, x, y) => {
    if (x < z.x || x > z.x + z.w || y < z.y || y > z.y + z.h) return false;
    if (!z.poly) return true;
    let inside = false;
    for (const ring of z.poly)
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
    return inside;
  };

  PX.speciesFromTitle = (title) => {
    const d = PX.state.data;
    if (!d || !d.speciesByNorm) return null;
    const words = String(title || "").replace(/\(.*?\)/g, "").replace(/^(Gift|Static|Wild)\s+/i, "").split(/\s+/);
    for (let n = Math.min(3, words.length); n >= 1; n--) {
      for (let i = 0; i + n <= words.length; i++) {
        const cand = words.slice(i, i + n).join(" ");
        const p = d.speciesByNorm[PX.norm(cand)];
        if (p) return p.name;
      }
    }
    return null;
  };

  PX.species = (name) => {
    const d = PX.state.data;
    return d && d.speciesByNorm ? d.speciesByNorm[PX.norm(name)] : null;
  };
  PX.move = (name) => {
    const d = PX.state.data;
    return d && d.movesByNorm ? d.movesByNorm[PX.norm(name)] : null;
  };

  PX.iconUrl = (name) => {
    const p = PX.species(name);
    if (!p) return "";
    if (/^(sv|sword)$/.test(PX.state.game)) return `assets/sprites/${PX.state.game}/pokemon/${p.spriteKey}.webp?v=2`;
    if (p.spriteKey && p.spriteKey.includes("_")) return `assets/sprites/lgpe/icons/${p.spriteKey}.png`;
    return `assets/sprites/pokemon/icons/${p.nat}.png`;
  };
  PX.frontUrl = (name) => {
    const p = PX.species(name);
    if (!p) return "";
    if (/^(sv|sword)$/.test(PX.state.game)) return `assets/sprites/${PX.state.game}/pokemon/${p.spriteKey}.webp?v=2`;
    if (p.spriteKey && p.spriteKey.includes("_")) return `assets/sprites/lgpe/front/${p.spriteKey}.png`;
    return `assets/sprites/pokemon/front/${p.nat}.png`;
  };
  // "Poké Ball · after you get the Pokédex" -> name + small stage tag
  PX.shopName = (name) => {
    const m = /^(.+?) · (.+)$/.exec(String(name || ""));
    return m ? `${PX.esc(m[1])} <small class="shop-tag">${PX.esc(m[2])}</small>` : PX.esc(name);
  };
  PX.assetUrl = (src) => {
    if (!src || src.includes("?")) return src;
    if (src.startsWith("assets/sprites/items/")) return `${src}?v=${PX.BUILD}`;
    if (/^assets\/sprites\/(sword|sv)\/pokemon\//.test(src)) return `${src}?v=2`;
    return src;
  };
  PX.itemIconUrl = (name) => {
    let n = String(name || "")
      .replace(/^Inside [^:]*:\s*/i, "") // strip the "Inside <building>:" prefix of interior markers
      .replace(/^[^:]+:\s*Gift\s+/i, "") // e.g. "Monica of Monday: Gift Sharp Beak"
      .replace(/^(?:NPC\s+)?Gift:\s*/i, "")
      .replace(/^Hidden:\s*/i, "")
      .replace(/\s*·\s*.*$/, "")
      .replace(/\s*\([^)]*\)\s*$/, "")
      .replace(/\s*[×x]\s*\d+\s*$/i, "")
      .replace(/^\d+ Coins$/, "Coin Case")
      .trim();
    const own = PX.state.data && PX.state.data.map && PX.state.data.map.itemIcons;
    if (own) return own[PX.norm(n)] || "";
    const tm = n.match(/^(TM|HM)\s?(\d+)/i);
    if (tm) return PX.assetUrl(`assets/sprites/items/${tm[1].toLowerCase()}${tm[2].padStart(2, "0")}.png`);
    return PX.assetUrl(`assets/sprites/items/${PX.slug(n)}.png`);
  };

  PX.img = (src, cls = "", alt = "") =>
    src ? `<img src="${PX.esc(PX.assetUrl(src))}" class="${cls}" alt="${PX.esc(alt)}" loading="lazy" onerror="this.style.visibility='hidden'" />` : "";
  PX.pokeIcon = (name, cls = "poke-icon") => PX.img(PX.iconUrl(name), cls, name);

  PX.typeBadge = (t, small = false) =>
    `<span class="type-badge${small ? " sm" : ""}" style="--tc:${PX.TYPE_COLORS[t] || "#64748b"}">${PX.esc(t)}</span>`;
  PX.typeBadges = (name, small = true) => {
    const p = PX.species(name);
    return p ? p.types.map((t) => PX.typeBadge(t, small)).join("") : "";
  };

  // ---------- Type math ----------
  PX.typeChart = () => (PX.state.data && PX.state.data.dex && PX.state.data.dex.typeChart) || {};
  PX.eff = (atk, defTypes) => {
    const c = PX.typeChart()[atk] || {};
    let m = 1;
    for (const d of defTypes) if (c[d] !== undefined) m *= c[d];
    return m;
  };
  PX.defensive = (types) => {
    const out = {};
    for (const a of PX.activeTypes()) out[a] = PX.eff(a, types);
    return out;
  };
  PX.multLabel = (m) => (m === 0 ? "0" : m === 0.25 ? "¼" : m === 0.5 ? "½" : m === 1 ? "1" : m === 2 ? "2" : m === 4 ? "4" : String(m));
  PX.multClass = (m) => (m === 0 ? "m0" : m < 1 ? (m <= 0.25 ? "m025" : "m05") : m > 1 ? (m >= 4 ? "m4" : "m2") : "m1");

  PX.matchupHtml = (types) => {
    const T = PX.activeTypes();
    const def = PX.defensive(types);
    const groups = [
      ["4× weak", (m) => m >= 4, "w4"],
      ["2× weak", (m) => m === 2, "w2"],
      ["½× resist", (m) => m === 0.5, "r2"],
      ["¼× resist", (m) => m === 0.25, "r4"],
      ["Immune", (m) => m === 0, "im"],
    ];
    return groups
      .map(([label, f, cls]) => {
        const ts = T.filter((t) => f(def[t]));
        if (!ts.length) return "";
        return `<div class="matchup-row"><span class="matchup-label ${cls}">${label}</span><div class="matchup-types">${ts
          .map((t) => PX.typeBadge(t, true))
          .join("")}</div></div>`;
      })
      .join("");
  };

  // Compact defensive matchup strip (weaknesses, resists, immunities), shown on every Pokémon card
  PX.weakHtml = (types, opts = {}) => {
    if (!types || !types.length) return "";
    const T = PX.activeTypes();
    const def = PX.defensive(types);
    const w4 = T.filter((t) => def[t] >= 4);
    const w2 = T.filter((t) => def[t] === 2);
    const r4 = T.filter((t) => def[t] === 0.25);
    const r2 = T.filter((t) => def[t] === 0.5);
    const im = T.filter((t) => def[t] === 0);
    const wb = (t, x) =>
      `<span class="wk-badge${x ? " x4" : ""}" style="--tc:${PX.TYPE_COLORS[t]}" title="${t} moves hit ${x ? "4" : "2"}×">${x ? '<b class="wk-x">4×</b>' : ""}${t}</span>`;
    const rb = (t, q) =>
      `<span class="wk-badge ${q ? "r4" : "rs"}" style="--tc:${PX.TYPE_COLORS[t]}" title="${t} moves hit ${q ? "¼" : "½"}×">${q ? '<b class="wk-x">¼×</b>' : ""}${t}</span>`;
    const wChips = w4.map((t) => wb(t, true)).join("") + w2.map((t) => wb(t, false)).join("");
    const rChips = r4.map((t) => rb(t, true)).join("") + r2.map((t) => rb(t, false)).join("");
    let h = `<span class="wk-lbl">Weak to</span><span class="wk-chips">${wChips || '<span class="wk-none">nothing</span>'}</span>`;
    if (rChips)
      h += `<span class="wk-lbl rs">Resists</span><span class="wk-chips">${rChips}</span>`;
    if (im.length)
      h += `<span class="wk-lbl im">Immune</span><span class="wk-chips">${im.map((t) => `<span class="wk-badge im" style="--tc:${PX.TYPE_COLORS[t]}" title="${t} moves have no effect">${t}</span>`).join("")}</span>`;
    return `<${opts.tag || "div"} class="weak-row">${h}</${opts.tag || "div"}>`;
  };
  PX.weakOf = (name, opts) => {
    const p = PX.species(name);
    return p ? PX.weakHtml(p.types, opts) : "";
  };

  // ---------- Party rendering (trainers) ----------
  PX.partyHtml = (party, opts = {}) => {
    if (!party || !party.length) return `<div class="muted">No Pokémon data.</div>`;
    return `<div class="party">${party
      .map((mon) => {
        const p = PX.species(mon.species);
        const moves = (mon.moves || [])
          .map((mn) => {
            const mv = PX.move(mn);
            const tc = mv ? PX.TYPE_COLORS[mv.type] : "#475569";
            const tip = mv ? `${mv.type} · ${mv.cat}${mv.power ? " · " + mv.power + " pow" : ""}${mv.acc ? " · " + mv.acc + "%" : ""}` : "";
            return `<span class="move-chip" style="--tc:${tc}" title="${PX.esc(tip)}">${PX.esc(mn)}</span>`;
          })
          .join("");
        return `<div class="party-mon" data-species="${PX.esc(mon.species)}">
          <div class="pm-head">
            ${PX.pokeIcon(mon.species, "poke-icon lg")}
            <div class="pm-id">
              <div class="pm-name"><a href="#" class="dex-link" data-species="${PX.esc(mon.species)}">${PX.esc(mon.species)}</a> <span class="pm-lv">${mon.level == null ? "Lv. = your lead" : "Lv. " + mon.level}</span></div>
              <div class="pm-types">${p ? p.types.map((t) => PX.typeBadge(t, true)).join("") : ""}${mon.gmax ? `<span class="tera-pill">Gigantamax</span>` : ""}${mon.tera ? `<span class="tera-pill">Tera ${PX.typeBadge(mon.tera, true)}</span>` : ""}</div>
            </div>
            ${mon.item ? `<span class="pm-item" title="Held: ${PX.esc(mon.item)}">${PX.img(PX.itemIconUrl(mon.item), "item-icon")}<span>${PX.esc(mon.item)}</span></span>` : ""}
          </div>
          ${p ? PX.weakHtml(p.types) : ""}
          ${moves ? `<div class="pm-moves">${moves}</div>` : ""}
        </div>`;
      })
      .join("")}</div>`;
  };

  // Party with switchable team variants (starter-dependent rivals, rematches)
  PX.teamTabsHtml = (m) => {
    const tabs = [{ label: m.label || "Team", party: m.party, double: m.double }].concat(m.variants || []).concat(m.rematches || []);
    if (tabs.length < 2) return PX.partyHtml(m.party);
    const pane = (t) =>
      `${t.note ? `<div class="tab-note">${PX.esc(t.note)}</div>` : ""}${t.double ? '<div class="pill warn">Double Battle</div>' : ""}${PX.partyHtml(t.party)}`;
    const tabSet = (list, cls = "") =>
      `<div class="team-tabs ${cls}"><div class="tabs">${list
        .map((t, i) => `<button class="tab ${i === 0 ? "active" : ""}" data-i="${i}">${PX.esc(t.label || "Team")}</button>`)
        .join("")}</div>${list.map((t, i) => `<div class="tab-pane ${i === 0 ? "" : "hidden"}" data-pane="${i}">${t.html}</div>`).join("")}</div>`;
    // "Group · Choice" labels (e.g. which character you play · which starter you chose) -> two rows of tabs
    const split = tabs.map((t) => /^(.+?) · (.+)$/.exec(t.label || ""));
    const groups = [...new Set(split.map((s) => s && s[1]))];
    if (split.every(Boolean) && groups.length > 1)
      return tabSet(
        groups.map((g) => ({
          label: g,
          html: tabSet(tabs.filter((_, i) => split[i][1] === g).map((t) => ({ label: /^.+? · (.+)$/.exec(t.label)[1], html: pane(t) })), "sub"),
        })),
        "grouped"
      );
    return tabSet(tabs.map((t) => ({ label: t.label, html: pane(t) })));
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".team-tabs .tab");
    if (!b) return;
    const root = b.closest(".team-tabs");
    root.querySelectorAll(":scope > .tabs .tab").forEach((x) => x.classList.toggle("active", x === b));
    root.querySelectorAll(":scope > .tab-pane").forEach((p) => p.classList.toggle("hidden", p.dataset.pane !== b.dataset.i));
  });

  // ---------- Progress persistence ----------
  const PROG_KEY = "pokeatlas_progress_v2";
  const CAUGHT_KEY = "pokeatlas_caught_v1";
  let _lastSavedVer = null;
  PX.loadProgress = () => {
    let obj = {};
    try {
      obj = JSON.parse(localStorage.getItem(PROG_KEY) || "{}");
    } catch (_) {}
    // migrate legacy v1 map progress
    try {
      const old = JSON.parse(localStorage.getItem("frlg_plus_map_progress_v1") || "null");
      if (Array.isArray(old) && !obj.frlg) obj.frlg = old;
    } catch (_) {}
    let caughtObj = {};
    try {
      caughtObj = JSON.parse(localStorage.getItem(CAUGHT_KEY) || "{}");
    } catch (_) {}
    for (const g of Object.keys(PX.GAMES)) {
      PX.state.progress[g] = new Set(obj[g] || []);
      PX.state.caught[g] = new Set((caughtObj[g] || []).map(PX.norm).filter(Boolean));
    }
    try {
      const prefs = JSON.parse(localStorage.getItem("pokeatlas_prefs") || "{}");
      for (const g of Object.keys(PX.GAMES)) {
        PX.state.hiddenCats[g] = new Set((prefs.hiddenCats || {})[g] || []);
        PX.state.hiddenSubs[g] = new Set((prefs.hiddenSubs || {})[g] || []);
      }
      PX.state.hideFound = !!prefs.hideFound;
      PX.state.showLabels = prefs.showLabels !== false;
      PX.state.showZones = prefs.showZones !== false;
      PX.state.ver = prefs.ver || "BOTH";
      PX.state.sidebarCollapsed = !!prefs.sidebarCollapsed;
      PX.state.sidebarTab = prefs.sidebarTab === "filters" ? "filters" : "guide";
      PX.state.encHideCaught = !!prefs.encHideCaught;
      PX.state.encSort = prefs.encSort || "rate_desc";
      PX.state.encWeather = prefs.encWeather && typeof prefs.encWeather === "object" ? { ...prefs.encWeather } : {};
      PX.state.encShowMatchups = !!prefs.encShowMatchups;
      PX.state.encHideLocked = !!prefs.encHideLocked;
    } catch (_) {}
    _lastSavedVer = PX.state.ver || "BOTH";
  };
  PX.saveProgress = (fromToggle = false) => {
    const obj = {};
    for (const [g, s] of Object.entries(PX.state.progress)) obj[g] = [...s];
    try {
      localStorage.setItem(PROG_KEY, JSON.stringify(obj));
    } catch (_) {}
    if (!fromToggle && PX.sync) PX.sync.scheduleReplace();
  };
  PX.saveCaught = (fromToggle = false) => {
    const obj = {};
    for (const [g, s] of Object.entries(PX.state.caught)) obj[g] = [...s];
    try {
      localStorage.setItem(CAUGHT_KEY, JSON.stringify(obj));
    } catch (_) {}
    if (!fromToggle && PX.sync) PX.sync.scheduleReplace();
  };
  PX.savePrefs = (fromSync = false) => {
    const hc = {};
    const hs = {};
    for (const [g, s] of Object.entries(PX.state.hiddenCats)) hc[g] = [...s];
    for (const [g, s] of Object.entries(PX.state.hiddenSubs)) hs[g] = [...s];
    try {
      localStorage.setItem(
        "pokeatlas_prefs",
        JSON.stringify({
          hiddenCats: hc,
          hiddenSubs: hs,
          hideFound: PX.state.hideFound,
          showLabels: PX.state.showLabels,
          showZones: PX.state.showZones,
          ver: PX.state.ver,
          sidebarCollapsed: PX.state.sidebarCollapsed,
          sidebarTab: PX.state.sidebarTab,
          encHideCaught: PX.state.encHideCaught,
          encSort: PX.state.encSort,
          encWeather: PX.state.encWeather,
          encShowMatchups: PX.state.encShowMatchups,
          encHideLocked: PX.state.encHideLocked,
        })
      );
    } catch (_) {}
    const verChanged = _lastSavedVer !== null && _lastSavedVer !== PX.state.ver;
    _lastSavedVer = PX.state.ver;
    if (!fromSync && verChanged && PX.sync) PX.sync.markField("ver");
  };
  PX.found = () => PX.state.progress[PX.state.game] || new Set();
  PX.isFound = (id) => PX.found().has(id);
  PX.toggleFound = (id, val) => {
    const s = PX.found();
    const on = val === undefined ? !s.has(id) : val;
    if (on) s.add(id);
    else s.delete(id);
    PX.saveProgress(true);
    PX.sync && PX.sync.recordOp("progress", PX.state.game, id, on);
    document.dispatchEvent(new CustomEvent("px:progress", { detail: { id, on } }));
    return on;
  };

  PX.caught = () => PX.state.caught[PX.state.game] || (PX.state.caught[PX.state.game] = new Set());
  PX.isCaught = (name) => !!name && PX.caught().has(PX.norm(name));
  PX.toggleCaught = (name, val) => {
    const k = PX.norm(name);
    if (!k) return false;
    const s = PX.caught();
    const on = val === undefined ? !s.has(k) : !!val;
    if (on) s.add(k);
    else s.delete(k);
    PX.saveCaught(true);
    PX.sync && PX.sync.recordOp("caught", PX.state.game, k, on);
    document.dispatchEvent(new CustomEvent("px:caught", { detail: { key: k, name, on } }));
    return on;
  };
  PX.caughtCheckHtml = (name, cls = "") => {
    const k = PX.norm(name);
    const on = PX.isCaught(name);
    const label = on ? `Unmark ${name} as caught` : `Mark ${name} as caught`;
    return `<button type="button" class="caught-chk${on ? " is-caught" : ""}${cls ? " " + cls : ""}" data-caught-species="${PX.esc(name)}" data-caught-key="${PX.esc(k)}" aria-pressed="${on}" aria-label="${PX.esc(label)}" title="${on ? "Caught (click to unmark)" : "Mark as caught"}"><svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2 6.5 4.8 9.2 10 3"/></svg></button>`;
  };
  PX.syncCaughtUI = (key = null) => {
    const sel = key ? `.caught-chk[data-caught-key="${CSS.escape(key)}"]` : ".caught-chk[data-caught-key]";
    document.querySelectorAll(sel).forEach((btn) => {
      const sp = btn.dataset.caughtSpecies || "";
      const on = PX.isCaught(sp);
      btn.classList.toggle("is-caught", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? `Unmark ${sp} as caught` : `Mark ${sp} as caught`);
      btn.title = on ? "Caught (click to unmark)" : "Mark as caught";
    });
    const rowSel = key ? `[data-caught-row="${CSS.escape(key)}"]` : "[data-caught-row]";
    document.querySelectorAll(rowSel).forEach((el) => {
      el.classList.toggle("is-caught", PX.caught().has(el.dataset.caughtRow));
    });
  };
  document.addEventListener("px:caught", (e) => {
    PX.syncCaughtUI(e.detail && !e.detail.all ? e.detail.key : null);
  });

  // ---------- Drawer ----------
  PX.openDrawer = (badgeHtml, bodyHtml, color) => {
    const dr = PX.$("detail-drawer");
    const badge = PX.$("drawer-badge");
    badge.innerHTML = badgeHtml;
    badge.style.setProperty("--bc", color || "#38bdf8");
    PX.$("drawer-body").innerHTML = bodyHtml;
    PX.$("drawer-body").scrollTop = 0;
    dr.classList.remove("hidden");
  };
  PX.closeDrawer = () => {
    PX.$("detail-drawer").classList.add("hidden");
    document.dispatchEvent(new CustomEvent("px:drawerclose"));
  };

  // ---------- Clean SVG icons (no emoji chrome) ----------
  PX.SVG = {
    any: '<circle cx="12" cy="12" r="8" stroke-dasharray="2.5 2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>',
    clear: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
    clouds: '<path d="M6.5 18h10.2a4.3 4.3 0 0 0 .7-8.5A5.5 5.5 0 0 0 6.8 8.3 3.9 3.9 0 0 0 6.5 18z"/>',
    rain: '<path d="M6.2 14.5h10.8a3.8 3.8 0 0 0 .6-7.5A5 5 0 0 0 8 6.1a3.5 3.5 0 0 0-1.8 8.4z"/><path d="M8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3"/>',
    thunderstorm: '<path d="M6.2 14h10.8a3.8 3.8 0 0 0 .6-7.5A5 5 0 0 0 8 5.6a3.5 3.5 0 0 0-1.8 8.4z"/><path d="M13 13.5l-2.5 4.2h2.8L11.5 21.5"/>',
    "strong sun": '<circle cx="12" cy="12" r="5" fill="currentColor" fill-opacity=".22"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.8L12 7l2.5-2.2M9.5 19.2L12 17l2.5 2.2"/>',
    snowstorm: '<path d="M3.5 8.5h11a2.5 2.5 0 1 0-2.4-3M3.5 13h14a2.5 2.5 0 1 1-2.4 3"/><circle cx="7" cy="17.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="17.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/>',
    sandstorm: '<path d="M3 9c2.5-2 5.5-2 8 0s5.5 2 8 0M4 14c2.5-1.8 5.5-1.8 8 0s5.5 1.8 8 0"/><circle cx="6.5" cy="18" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1" fill="currentColor" stroke="none"/><circle cx="17.5" cy="17.5" r="1" fill="currentColor" stroke="none"/>',
    fog: '<path d="M3.5 8h17M5 12h14M3.5 16h17M7 20h10"/>',
    morning: '<path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 6v3M6.3 10.3l2 2M17.7 10.3l-2 2"/>',
    day: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
    evening: '<path d="M4 17h16M7 17a5 5 0 0 1 10 0M4 20.5h16M12 8v2.5"/>',
    night: '<path d="M19.5 14.8A7.8 7.8 0 0 1 9.2 4.5a7.8 7.8 0 1 0 10.3 10.3z"/>',
    land: '<path d="M4 19h16"/><path d="M12 19V7"/><path d="M12 19c-1.2-4.2-3.4-7-6-8.5"/><path d="M12 19c1.2-4.2 3.4-7 6-8.5"/>',
    hidden: '<path d="M12 5v8"/><circle cx="12" cy="17.5" r="1.2" fill="currentColor" stroke="none"/>',
    water: '<path d="M3 10c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0M3 15.5c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0"/>',
    fishing: '<path d="M7 20V7a4 4 0 0 1 8 0v4"/><path d="M15 11v4a3 3 0 0 1-6 0v-1"/>',
    sky: '<path d="M3 13c3-4 6-4 9 0 3-4 6-4 9 0"/><path d="M6 17c2-2 4-2 6 0 2-2 4-2 6 0"/>',
    tree: '<path d="M12 3l6 8h-3.5l4.5 6H5l4.5-6H6z"/><path d="M12 17v4"/>',
    rock: '<path d="M5 18l3-9 5-4 6 5-2 8z"/>',
    rare: '<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4M9.9 5.2A9.8 9.8 0 0 1 12 5c5.2 0 8.8 4.4 9.5 7-.3 1.1-1.3 2.9-3 4.3M6.3 6.3C4.2 7.8 3 10 2.5 12c.7 2.6 4.3 7 9.5 7 1.4 0 2.8-.3 4-.9"/>',
    shield: '<path d="M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6z"/>',
    sort: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M14 7h6M14 12h4.5M14 17h3"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    chevron: '<polyline points="6 9 12 15 18 9"/>',
    pin: '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
    check: '<polyline points="4.5 12.5 9.5 17.5 19.5 7.5"/>',
    filter: '<polygon points="3 5 21 5 14 13.2 14 19 10 21 10 13.2 3 5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/>',
    x: '<path d="M6 6l12 12M18 6l-12 12"/>',
  };
  PX.svg = (name, size = 14, cls = "") =>
    `<svg class="px-ico${cls ? " " + cls : ""}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PX.SVG[name] || PX.SVG.any}</svg>`;

  PX.SWORD_WEATHERS = [
    { key: "clear", short: "Clear", label: "Clear", icon: "clear" },
    { key: "clouds", short: "Clouds", label: "Overcast", icon: "clouds" },
    { key: "rain", short: "Rain", label: "Rain", icon: "rain" },
    { key: "thunderstorm", short: "Storm", label: "Thunderstorm", icon: "thunderstorm" },
    { key: "strong sun", short: "Sun", label: "Harsh Sun", icon: "strong sun" },
    { key: "snow", short: "Snow", label: "Snow", icon: "snow" },
    { key: "snowstorm", short: "Blizzard", label: "Snowstorm", icon: "snowstorm" },
    { key: "sandstorm", short: "Sand", label: "Sandstorm", icon: "sandstorm" },
    { key: "fog", short: "Fog", label: "Fog", icon: "fog" },
  ];
  PX.SWORD_WEATHER_MAP = Object.fromEntries(PX.SWORD_WEATHERS.map((w) => [w.key, w]));
  PX.SV_TIMES = [
    { key: "Morning", short: "Morning", label: "Morning", icon: "morning" },
    { key: "Day", short: "Day", label: "Day", icon: "day" },
    { key: "Evening", short: "Evening", label: "Evening", icon: "evening" },
    { key: "Night", short: "Night", label: "Night", icon: "night" },
  ];
  PX.HGSS_TIMES = [
    { key: "Morning", short: "Morning", label: "Morning", icon: "morning", method: "land_morn" },
    { key: "Day", short: "Day", label: "Day", icon: "day", method: "land_day" },
    { key: "Night", short: "Night", label: "Night", icon: "night", method: "land_nite" },
  ];

  // ---------- Encounters table & explorer ----------
  PX.ENC_METHOD_META = {
    land: { short: "Land", label: "Grass & Cave", swordLabel: "On land", swordShort: "Land", icon: "land" },
    land_morn: { short: "Morning", label: "Morning Grass", icon: "morning" },
    land_day: { short: "Day", label: "Day Grass", icon: "day" },
    land_nite: { short: "Night", label: "Night Grass", icon: "night" },
    hidden: { short: "Hidden", label: "Hidden in grass", icon: "hidden" },
    beach: { short: "Beach", label: "Beach", icon: "water" },
    puddle: { short: "Puddles", label: "Puddles", icon: "rain" },
    rare: { short: "Rare", label: "Rare Spawns (Lure / Combo)", icon: "rare" },
    water: { short: "Water", label: "Surfing", swordLabel: "In water", icon: "water" },
    rare_water: { short: "Rare water", label: "Rare Water Spawns", icon: "rare" },
    sky: { short: "Flying", label: "Sky (Post-Game)", swordLabel: "Flying", icon: "sky" },
    rare_sky: { short: "Rare sky", label: "Rare Sky Spawns", icon: "rare" },
    rock_smash: { short: "Rock Smash", label: "Rock Smash", icon: "rock" },
    headbutt: { short: "Headbutt", label: "Headbutt Trees", icon: "tree" },
    old_rod: { short: "Old Rod", label: "Old Rod", icon: "fishing" },
    good_rod: { short: "Good Rod", label: "Good Rod", icon: "fishing" },
    super_rod: { short: "Super Rod", label: "Super Rod", icon: "fishing" },
    special_fishing: { short: "Special", label: "Special Fishing (6 tiles)", icon: "fishing" },
    fishing: { short: "Fishing", label: "Fishing", icon: "fishing" },
    tree: { short: "Trees", label: "Shaking trees", icon: "tree" },
  };
  PX.encLabel = (method) => {
    const m = PX.ENC_METHOD_META[method];
    if (m) return (/^(sv|sword)$/.test(PX.state.game) && m.swordLabel) || m.label;
    return PX.ENC_LABELS[method] || method;
  };
  PX.encShortLabel = (method) => {
    const m = PX.ENC_METHOD_META[method];
    if (m) return (/^(sv|sword)$/.test(PX.state.game) && (m.swordShort || m.swordLabel)) || m.short;
    return method;
  };
  PX.encMethodIcon = (method) => (PX.ENC_METHOD_META[method] && PX.ENC_METHOD_META[method].icon) || "land";

  PX.zoneEncounterSpecies = (z, ver) => {
    const enc = (z && z.encounters) || {};
    const versions = Object.keys(enc);
    const multi = versions.length > 1;
    const showVers = multi && ver === "BOTH" ? versions : multi ? [ver] : versions;
    const keys = new Set();
    for (const v of showVers)
      for (const slots of Object.values(enc[v] || {}))
        for (const s of slots || []) if (s && s.species) keys.add(PX.norm(s.species));
    return [...keys];
  };

  const ENC_ORDER = ["land", "land_morn", "land_day", "land_nite", "hidden", "beach", "puddle", "rare", "water", "rare_water", "sky", "rare_sky", "rock_smash", "headbutt", "old_rod", "good_rod", "super_rod", "special_fishing", "fishing", "tree"];

  function parseWhenTokens(raw, game) {
    if (!raw) return null;
    const sep = game === "sword" ? "," : "/";
    const list = String(raw)
      .split(sep)
      .map((s) => (game === "sword" ? s.trim().toLowerCase() : s.trim()))
      .filter(Boolean);
    return list.length ? list : null;
  }

  PX.zoneEncounterData = (z, ver) => {
    const game = PX.state.game;
    const enc = (z && z.encounters) || {};
    const versions = Object.keys(enc);
    const multi = versions.length > 1;
    const showVers = multi && ver === "BOTH" ? versions : multi ? [ver] : versions;
    const entries = [];
    const methodsPresent = [];
    const methodNotes = {};
    let hasWhen = false;
    let hasWeatherRates = false;
    let hasLocked = false;
    let hasHgssTime = false;

    for (const method of ENC_ORDER) {
      const rows = new Map();
      for (const v of showVers) {
        for (const s of (enc[v] && enc[v][method]) || []) {
          const r = rows.get(s.species) || { species: s.species, per: {} };
          r.per[v] = s;
          rows.set(s.species, r);
        }
      }
      if (!rows.size) continue;
      methodsPresent.push(method);
      if (game === "hgss" && (method === "land_morn" || method === "land_day" || method === "land_nite")) {
        hasHgssTime = true;
      }
      const notes = new Set();
      for (const r of rows.values()) {
        const ss = Object.values(r.per);
        const mn = Math.min(...ss.map((s) => s.min));
        const mx = Math.max(...ss.map((s) => s.max));
        const hasLure = ss.some((s) => s.lure);
        const rateLabels = showVers.map((v) => (r.per[v] ? r.per[v].rateLabel || `${r.per[v].rate}%` : null));
        const uniqLabels = [...new Set(rateLabels.filter((x) => x !== null))];
        const rateStr = uniqLabels.length === 1 ? uniqLabels[0] : rateLabels.map((x) => (x === null ? "-" : x)).join(" / ");
        const maxRate = Math.max(...ss.map((s) => s.rate || 0));
        const rawWhens = [...new Set(ss.map((s) => s.when).filter(Boolean))];
        const whenTokens = rawWhens.length
          ? [...new Set(rawWhens.flatMap((w) => parseWhenTokens(w, game) || []))]
          : null;
        if (whenTokens && whenTokens.length) hasWhen = true;
        const rates = ss.find((s) => s.rates)?.rates || null;
        if (rates) hasWeatherRates = true;
        const needs = [...new Set(ss.map((s) => s.need).filter(Boolean))];
        if (needs.length) hasLocked = true;
        for (const s of ss) if (s.note) notes.add(s.note);
        const spObj = PX.species(r.species);
        let hgssTime = null;
        if (game === "hgss") {
          if (method === "land_morn") hgssTime = ["Morning"];
          else if (method === "land_day") hgssTime = ["Day"];
          else if (method === "land_nite") hgssTime = ["Night"];
        }
        entries.push({
          method,
          isRare: method === "rare" || method === "rare_water" || method === "rare_sky",
          species: r.species,
          norm: PX.norm(r.species),
          nat: spObj ? spObj.nat : 9999,
          per: r.per,
          min: mn,
          max: mx,
          hasLure,
          rateStr,
          maxRate,
          rates,
          whenTokens: hgssTime || whenTokens,
          needs,
        });
      }
      if (notes.size) methodNotes[method] = [...notes];
    }

    let condKind = null;
    let condOptions = [];
    if (game === "sword" && (hasWhen || hasWeatherRates)) {
      condKind = "weather";
      condOptions = PX.SWORD_WEATHERS;
    } else if (game === "sv" && hasWhen) {
      condKind = "time";
      condOptions = PX.SV_TIMES;
    } else if (game === "hgss" && hasHgssTime) {
      condKind = "time";
      condOptions = PX.HGSS_TIMES;
    }
    return { entries, methodsPresent, methodNotes, versions, multi, showVers, condKind, condOptions, hasLocked };
  };

  function sortEncEntries(list, sortKey) {
    const arr = [...list];
    const cmpName = (a, b) => a.species.localeCompare(b.species);
    arr.sort((a, b) => {
      if (sortKey === "rate_asc") return a.maxRate - b.maxRate || a.min - b.min || cmpName(a, b);
      if (sortKey === "uncaught") {
        const ca = PX.isCaught(a.species) ? 1 : 0;
        const cb = PX.isCaught(b.species) ? 1 : 0;
        return ca - cb || b.maxRate - a.maxRate || cmpName(a, b);
      }
      if (sortKey === "name") return cmpName(a, b);
      if (sortKey === "level_asc") return a.min - b.min || a.max - b.max || b.maxRate - a.maxRate || cmpName(a, b);
      if (sortKey === "level_desc") return b.max - a.max || b.min - a.min || b.maxRate - a.maxRate || cmpName(a, b);
      if (sortKey === "dex") return a.nat - b.nat || cmpName(a, b);
      return b.maxRate - a.maxRate || cmpName(a, b);
    });
    return arr;
  }

  function renderConditionMeta(entry, condKind, activeCond, clickable) {
    const game = PX.state.game;
    if (!condKind) return "";
    const rates = entry.rates || null;
    const rateSuffix = (k) => (rates && Object.prototype.hasOwnProperty.call(rates, k) ? ` (${rates[k]}%)` : "");
    if (!entry.whenTokens || !entry.whenTokens.length) {
      if (rates && game === "sword") {
        const tip = PX.SWORD_WEATHERS.filter((w) => Object.prototype.hasOwnProperty.call(rates, w.key))
          .map((w) => `${w.label}: ${rates[w.key]}%`)
          .join(", ");
        return `<span class="enc-cond all" title="${PX.esc(tip)}">All weather</span>`;
      }
      return `<span class="enc-cond all">${condKind === "weather" ? "All weather" : "All day"}</span>`;
    }
    const tokens = entry.whenTokens;
    const map = game === "sword" ? PX.SWORD_WEATHER_MAP : null;
    const fmt = (k) => {
      const m = map && map[k];
      return { key: k, label: m ? m.short : k, title: m ? m.label : k, icon: m ? m.icon : k.toLowerCase() };
    };
    // When filtered to a matching weather/time, show the active match cleanly + "+N more"
    if (activeCond && tokens.includes(activeCond)) {
      const cur = fmt(activeCond);
      const others = tokens.filter((t) => t !== activeCond).map((t) => `${fmt(t).title}${rateSuffix(t)}`);
      const more = others.length ? `<span class="enc-cond-more" title="Also in: ${PX.esc(others.join(", "))}">+${others.length}</span>` : "";
      const allTip = tokens.map((t) => `${fmt(t).title}${rateSuffix(t)}`).join(", ");
      return `<span class="enc-cond match" title="${PX.esc(allTip)}">${PX.svg(cur.icon, 12)}<span>${PX.esc(cur.label)}</span>${more}</span>`;
    }
    // In "Other weather" or "Any": show up to 3 chips (clickable when in "Other weather" to jump straight to that weather)
    const maxShow = clickable ? 3 : 2;
    const shown = tokens.slice(0, maxShow).map(fmt);
    const rest = tokens.slice(maxShow).map(fmt);
    const chipHtml = shown
      .map((item) =>
        clickable
          ? `<button type="button" class="enc-cond pick" data-pick-weather="${PX.esc(item.key)}" title="Switch to ${PX.esc(item.title + rateSuffix(item.key))}">${PX.svg(item.icon, 12)}<span>${PX.esc(item.label)}</span></button>`
          : `<button type="button" class="enc-cond" data-pick-weather="${PX.esc(item.key)}" title="Filter by ${PX.esc(item.title + rateSuffix(item.key))}">${PX.svg(item.icon, 12)}<span>${PX.esc(item.label)}</span></button>`
      )
      .join("");
    const moreHtml = rest.length
      ? `<span class="enc-cond-more" title="${PX.esc(rest.map((r) => `${r.title}${rateSuffix(r.key)}`).join(", "))}">+${rest.length}</span>`
      : "";
    return `<span class="enc-conds">${chipHtml}${moreHtml}</span>`;
  }

  PX.encounterHtml = (z, ver, opts = {}) => {
    const model = PX.zoneEncounterData(z, ver);
    if (!model.entries.length) return `<div class="enc-empty-state"><p>No wild Pokémon in this area.</p></div>`;

    const game = PX.state.game;
    const hideCaught = opts.hideCaught !== undefined ? !!opts.hideCaught : !!PX.state.encHideCaught;
    const hideLocked = opts.hideLocked !== undefined ? !!opts.hideLocked : !!PX.state.encHideLocked;
    const sortKey = opts.sort || PX.state.encSort || "rate_desc";
    const showMatchups = opts.showMatchups !== undefined ? !!opts.showMatchups : !!PX.state.encShowMatchups;
    const rawCond = opts.weather !== undefined ? opts.weather : (PX.state.encWeather && PX.state.encWeather[game]) || "";
    const validCondKeys = new Set(model.condOptions.map((c) => c.key));
    const activeCond = model.condKind && validCondKeys.has(rawCond) ? rawCond : "";
    const activeMethod = opts.method && model.methodsPresent.includes(opts.method) ? opts.method : "all";

    const matchesCond = (e, cond) => !cond || !e.whenTokens || e.whenTokens.includes(cond);
    const matchesLock = (e) => !hideLocked || !e.needs.length;
    const isObtainable = (e) => matchesCond(e, activeCond) && matchesLock(e);

    // Filter by method for list rendering
    const methodScoped = activeMethod === "all" ? model.entries : model.entries.filter((e) => e.method === activeMethod);

    // Compute counts per weather/time (unique species matching method + hideCaught + hideLocked)
    const condCounts = {};
    let anyCondSpecies = new Set();
    for (const e of methodScoped) {
      if (hideCaught && PX.isCaught(e.species)) continue;
      if (!matchesLock(e)) continue;
      anyCondSpecies.add(e.norm);
    }
    if (model.condKind) {
      for (const opt of model.condOptions) {
        const s = new Set();
        for (const e of methodScoped) {
          if (hideCaught && PX.isCaught(e.species)) continue;
          if (!matchesLock(e)) continue;
          if (matchesCond(e, opt.key)) s.add(e.norm);
        }
        condCounts[opt.key] = s.size;
      }
    }

    // Compute counts per method (unique species matching activeCond + hideCaught + hideLocked)
    const methodCounts = { all: new Set() };
    for (const m of model.methodsPresent) methodCounts[m] = new Set();
    for (const e of model.entries) {
      if (hideCaught && PX.isCaught(e.species)) continue;
      if (!isObtainable(e)) continue;
      methodCounts.all.add(e.norm);
      methodCounts[e.method].add(e.norm);
    }

    // Split obtainable vs unavailable (other weather / locked)
    const resolveForCond = (e) => {
      if (!activeCond) return e;
      const ss = Object.values(e.per);
      const hasRate = ss.some((s) => s.rates && Object.prototype.hasOwnProperty.call(s.rates, activeCond));
      const hasLv = ss.some((s) => s.levels && Object.prototype.hasOwnProperty.call(s.levels, activeCond));
      if (!hasRate && !hasLv) return e;
      let rateStr = e.rateStr;
      let maxRate = e.maxRate;
      if (hasRate) {
        const rateLabels = model.showVers.map((v) => {
          const s = e.per[v];
          if (!s) return null;
          if (s.rates && Object.prototype.hasOwnProperty.call(s.rates, activeCond)) return `${s.rates[activeCond]}%`;
          return s.rateLabel || `${s.rate}%`;
        });
        const uniqLabels = [...new Set(rateLabels.filter((x) => x !== null))];
        rateStr = uniqLabels.length === 1 ? uniqLabels[0] : rateLabels.map((x) => (x === null ? "-" : x)).join(" / ");
        maxRate = Math.max(
          ...ss.map((s) => (s.rates && Object.prototype.hasOwnProperty.call(s.rates, activeCond) ? s.rates[activeCond] : s.rate || 0))
        );
      }
      let min = e.min;
      let max = e.max;
      if (hasLv) {
        min = Math.min(...ss.map((s) => (s.levels && s.levels[activeCond] ? s.levels[activeCond][0] : s.min)));
        max = Math.max(...ss.map((s) => (s.levels && s.levels[activeCond] ? s.levels[activeCond][1] : s.max)));
      }
      return { ...e, rateStr, maxRate, min, max };
    };

    const obtainableAll = methodScoped.filter((e) => isObtainable(e)).map(resolveForCond);
    const unavailableAll = methodScoped.filter((e) => !isObtainable(e));

    const obtainableVisible = hideCaught ? obtainableAll.filter((e) => !PX.isCaught(e.species)) : obtainableAll;
    const unavailableVisible = hideCaught ? unavailableAll.filter((e) => !PX.isCaught(e.species)) : unavailableAll;

    const availUniqueTotal = new Set(obtainableAll.map((e) => e.norm)).size;
    const availUniqueUncaught = new Set(obtainableAll.filter((e) => !PX.isCaught(e.species)).map((e) => e.norm)).size;
    const unavailUniqueCount = new Set(unavailableVisible.map((e) => e.norm)).size;

    const renderRow = (e, mutedUnavailable = false) => {
      const caught = PX.isCaught(e.species);
      const lureBadge = e.isRare
        ? `<span class="enc-badge rare" title="Rare Spawn - use a Lure or Catch Combo">${PX.svg("rare", 11)}Rare</span>`
        : e.hasLure
        ? `<span class="enc-badge lure" title="1% rare slot - Lure boosts spawn rate">Lure</span>`
        : "";
      const needBadge = e.needs.length
        ? `<span class="enc-badge lock" title="${PX.esc(e.needs.join(", "))}">${PX.svg("lock", 11)}${PX.esc(e.needs[0])}</span>`
        : "";
      const verPills =
        model.multi && ver === "BOTH"
          ? `<span class="ver-pills">${model.versions.map((v) => `<span class="ver-pill ${v.toLowerCase()} ${e.per[v] ? "on" : "off"}">${v}</span>`).join("")}</span>`
          : "";
      const condHtml = renderConditionMeta(e, model.condKind, activeCond, mutedUnavailable);
      const weakBlock = PX.weakOf(e.species, { tag: "div" });
      return `<div class="enc-card${caught ? " is-caught" : ""}${mutedUnavailable ? " is-unavail" : ""}${e.isRare ? " is-rare" : ""}${showMatchups ? " show-matchups" : ""}" data-caught-row="${PX.esc(e.norm)}">
        <div class="enc-card-main">
          ${PX.caughtCheckHtml(e.species)}
          <a href="#" class="enc-sprite-box dex-link" data-species="${PX.esc(e.species)}" tabindex="-1" aria-hidden="true">${PX.pokeIcon(e.species)}</a>
          <div class="enc-info">
            <div class="enc-line1">
              <a href="#" class="enc-sp dex-link" data-species="${PX.esc(e.species)}">${PX.esc(e.species)}</a>
              <span class="enc-types">${PX.typeBadges(e.species)}</span>
              ${lureBadge}${needBadge}
            </div>
            <div class="enc-line2">
              <span class="enc-lv">Lv. ${e.min === e.max ? e.min : e.min + "–" + e.max}</span>
              ${verPills}
              ${condHtml}
            </div>
          </div>
          <div class="enc-right">
            <span class="enc-rate${e.isRare ? " rare-rate" : ""}">${PX.esc(e.rateStr)}</span>
            <span class="enc-bar"><span class="enc-bar-fill" style="width:${Math.min(100, Math.max(4, e.maxRate))}%"></span></span>
          </div>
          ${weakBlock ? `<button type="button" class="enc-exp-btn" aria-expanded="${showMatchups}" title="Toggle type matchups">${PX.svg("chevron", 14)}</button>` : ""}
        </div>
        ${weakBlock ? `<div class="enc-matchup-pane">${weakBlock}</div>` : ""}
      </div>`;
    };

    const renderGroups = (list, mutedUnavailable = false) => {
      if (!list.length) return "";
      // Group by method while preserving method order
      const byMethod = new Map();
      for (const e of list) {
        if (!byMethod.has(e.method)) byMethod.set(e.method, []);
        byMethod.get(e.method).push(e);
      }
      const showHeaders = activeMethod === "all" && (byMethod.size > 1 || model.methodsPresent.length > 1 || mutedUnavailable);
      let out = "";
      for (const [m, rows] of byMethod.entries()) {
        const sorted = sortEncEntries(rows, sortKey);
        const isRare = m === "rare" || m === "rare_water" || m === "rare_sky";
        out += `<div class="enc-group${isRare ? " is-rare" : ""}">`;
        if (showHeaders) {
          const uniqInGroup = new Set(sorted.map((x) => x.norm)).size;
          out += `<div class="enc-group-head">${PX.svg(PX.encMethodIcon(m), 14)}<span>${PX.esc(PX.encLabel(m))}</span><span class="enc-group-count">${uniqInGroup}</span></div>`;
        }
        out += `<div class="enc-list">${sorted.map((e) => renderRow(e, mutedUnavailable)).join("")}</div>`;
        if (!mutedUnavailable && model.methodNotes[m]) {
          out += model.methodNotes[m].map((n) => `<div class="enc-note">${PX.esc(n)}</div>`).join("");
        }
        out += `</div>`;
      }
      return out;
    };

    // Build Weather / Time-of-Day Deck
    let condHtml = "";
    if (model.condKind) {
      const heading = model.condKind === "weather" ? "Weather" : "Time of day";
      const activeObj = activeCond ? model.condOptions.find((c) => c.key === activeCond) : null;
      const summary = activeObj
        ? `<span class="cond-live"><span class="cond-dot"></span>${availUniqueTotal} obtainable in ${PX.esc(activeObj.label)}${hideCaught ? ` · ${availUniqueUncaught} left` : ""}</span>`
        : `<span class="cond-hint">Select ${model.condKind === "weather" ? "in-game weather" : "time"} to see what spawns now</span>`;
      const cols = model.condKind === "weather" ? "cols-5" : model.condOptions.length === 4 ? "cols-5" : "cols-4";
      condHtml = `<div class="enc-cond-deck">
        <div class="enc-cond-head">
          <span class="enc-deck-title">${heading}</span>
          ${summary}
        </div>
        <div class="enc-cond-grid ${cols}" role="radiogroup" aria-label="${heading}">
          <button type="button" class="cond-btn${!activeCond ? " active" : ""}" data-enc-weather="" role="radio" aria-checked="${!activeCond}" title="Show all ${heading.toLowerCase()}">
            ${PX.svg("any", 15)}<span class="cond-lbl">Any</span><span class="cond-cnt">${anyCondSpecies.size}</span>
          </button>
          ${model.condOptions
            .map((c) => {
              const cnt = condCounts[c.key] || 0;
              const isAct = activeCond === c.key;
              const zero = hideCaught && cnt === 0;
              return `<button type="button" class="cond-btn${isAct ? " active" : ""}${zero ? " is-zero" : ""}" data-enc-weather="${PX.esc(c.key)}" role="radio" aria-checked="${isAct}" title="${PX.esc(c.label)} (${cnt} ${hideCaught ? "uncaught" : "obtainable"})">
                ${PX.svg(c.icon, 15)}<span class="cond-lbl">${PX.esc(c.short)}</span><span class="cond-cnt">${cnt}</span>
              </button>`;
            })
            .join("")}
        </div>
      </div>`;
    }

    // Build Method filter pills (when 2+ methods exist)
    let methodBarHtml = "";
    if (model.methodsPresent.length > 1) {
      methodBarHtml = `<div class="enc-methods" role="tablist" aria-label="Encounter method">
        <button type="button" class="enc-method-pill${activeMethod === "all" ? " active" : ""}" data-enc-method="all">All <span class="mp-cnt">${methodCounts.all.size}</span></button>
        ${model.methodsPresent
          .map((m) => {
            const cnt = methodCounts[m].size;
            return `<button type="button" class="enc-method-pill${activeMethod === m ? " active" : ""}${cnt === 0 ? " is-zero" : ""}" data-enc-method="${PX.esc(m)}">${PX.svg(PX.encMethodIcon(m), 13)}<span>${PX.esc(PX.encShortLabel(m))}</span><span class="mp-cnt">${cnt}</span></button>`;
          })
          .join("")}
      </div>`;
    }

    // Build Action / Sort Toolbar
    const lockToggleHtml = model.hasLocked
      ? `<button type="button" class="enc-tool-btn${hideLocked ? " active" : ""}" id="btn-enc-hide-locked" aria-pressed="${hideLocked}" title="Hide post-game or story-locked spawns">${PX.svg("lock", 13)}<span>Now only</span></button>`
      : "";
    const toolbarHtml = `<div class="enc-toolbar">
      <div class="enc-tool-left">
        <button type="button" class="enc-tool-btn${hideCaught ? " active" : ""}" id="btn-enc-hide-caught" aria-pressed="${hideCaught}" title="Hide Pokémon you already caught">${PX.svg("eyeOff", 13)}<span>Hide caught</span></button>
        <button type="button" class="enc-tool-btn${showMatchups ? " active" : ""}" id="btn-enc-matchups" aria-pressed="${showMatchups}" title="Show type weaknesses and resistances on every row">${PX.svg("shield", 13)}<span>Matchups</span></button>
        ${lockToggleHtml}
      </div>
      <label class="enc-sort-wrap" title="Sort Pokémon">
        ${PX.svg("sort", 13)}
        <select id="sel-enc-sort" class="enc-sort-select" aria-label="Sort Pokémon">
          <option value="rate_desc"${sortKey === "rate_desc" ? " selected" : ""}>Chance: High-Low</option>
          <option value="rate_asc"${sortKey === "rate_asc" ? " selected" : ""}>Rarest first</option>
          <option value="uncaught"${sortKey === "uncaught" ? " selected" : ""}>Uncaught first</option>
          <option value="name"${sortKey === "name" ? " selected" : ""}>Name (A-Z)</option>
          <option value="level_asc"${sortKey === "level_asc" ? " selected" : ""}>Level: Low-High</option>
          <option value="level_desc"${sortKey === "level_desc" ? " selected" : ""}>Level: High-Low</option>
          <option value="dex"${sortKey === "dex" ? " selected" : ""}>Dex #</option>
        </select>
      </label>
    </div>`;

    // Main Obtainable List or Empty State
    let listHtml = renderGroups(obtainableVisible, false);
    if (!obtainableVisible.length) {
      const activeObj = activeCond ? model.condOptions.find((c) => c.key === activeCond) : null;
      const reason =
        obtainableAll.length > 0 && hideCaught
          ? activeObj
            ? `All ${availUniqueTotal} obtainable Pokémon in ${activeObj.label} are caught.`
            : `All ${availUniqueTotal} Pokémon in this view are caught.`
          : activeObj
          ? `No spawns match ${activeObj.label}${activeMethod !== "all" ? ` for ${PX.encShortLabel(activeMethod)}` : ""}.`
          : `No Pokémon match the active filters.`;
      listHtml = `<div class="enc-empty-state">
        <div class="enc-empty-ico">${PX.svg(obtainableAll.length > 0 && hideCaught ? "check" : "any", 18)}</div>
        <p>${PX.esc(reason)}</p>
        <div class="enc-empty-actions">
          ${hideCaught && obtainableAll.length > 0 ? `<button type="button" class="enc-empty-btn" data-enc-reset="caught">Show caught</button>` : ""}
          ${activeCond ? `<button type="button" class="enc-empty-btn" data-enc-reset="weather">Show all ${model.condKind === "weather" ? "weather" : "times"}</button>` : ""}
          ${activeMethod !== "all" ? `<button type="button" class="enc-empty-btn" data-enc-reset="method">All methods</button>` : ""}
        </div>
      </div>`;
    }

    // Collapsible Other Weather / Unavailable Section
    let unavailHtml = "";
    if (unavailableVisible.length) {
      const label = activeCond && hideLocked
        ? "Other weather or locked"
        : activeCond
        ? model.condKind === "weather"
          ? "Other weather"
          : "Other time of day"
        : "Unlocked later";
      unavailHtml = `<details class="enc-unavail-det">
        <summary><span>${PX.esc(label)}</span><span class="enc-unavail-cnt">${unavailUniqueCount} Pokémon</span>${PX.svg("chevron", 14, "det-chev")}</summary>
        <div class="enc-unavail-body">${renderGroups(unavailableVisible, true)}</div>
      </details>`;
    }

    let footNotes = "";
    if (game === "sv") footNotes += `<div class="enc-note">Rates estimate each species' spawn weight share across the area.</div>`;
    if (game === "sword") {
      const activeObj = activeCond ? model.condOptions.find((c) => c.key === activeCond) : null;
      footNotes += activeObj
        ? `<div class="enc-note">Overworld rates are averaged across spawn spots in the area for ${PX.esc(activeObj.label)}.</div>`
        : `<div class="enc-note">Overworld rates are averaged across spawn spots in the area. A range means odds vary by weather.</div>`;
    }
    if (z.note) footNotes += `<div class="enc-note">${PX.esc(z.note)}</div>`;

    return `<div class="enc-explorer" data-avail-total="${availUniqueTotal}" data-avail-uncaught="${availUniqueUncaught}">
      ${condHtml}
      ${methodBarHtml}
      ${toolbarHtml}
      <div class="enc-results">${listHtml}</div>
      ${unavailHtml}
      ${footNotes}
    </div>`;
  };

  PX.statBar = (label, v, max = 255) => {
    const pct = Math.min(100, (v / 180) * 100);
    const hue = Math.min(140, (v / 150) * 140);
    return `<div class="stat-row"><span class="stat-label">${label}</span><span class="stat-val">${v}</span><span class="stat-track"><span class="stat-fill" style="width:${pct}%;background:hsl(${hue} 70% 50%)"></span></span></div>`;
  };

  // Generic delegated click for caught checkboxes & dex/map links anywhere
  document.addEventListener("click", (e) => {
    const chk = e.target.closest(".caught-chk");
    if (chk && chk.dataset.caughtSpecies) {
      e.preventDefault();
      e.stopPropagation();
      PX.toggleCaught(chk.dataset.caughtSpecies);
      return;
    }
    const a = e.target.closest(".dex-link");
    if (a && a.dataset.species) {
      e.preventDefault();
      PX.go(`dex/${encodeURIComponent(a.dataset.species)}`);
    }
    const ml = e.target.closest(".map-link");
    if (ml) {
      e.preventDefault();
      if (ml.dataset.marker) {
        const sp = ml.dataset.pick ? `&sp=${encodeURIComponent(ml.dataset.pick)}` : "";
        PX.go(`map?m=${encodeURIComponent(ml.dataset.marker)}${sp}`);
      } else if (ml.dataset.zone) PX.go(`map?z=${encodeURIComponent(ml.dataset.zone)}`);
    }
  });

  PX.go = (path) => {
    const h = `#/${PX.state.game}/${path}`;
    if (location.hash === h) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else location.hash = h;
  };
})();
