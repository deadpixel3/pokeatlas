#!/usr/bin/env python3
"""Builds assets/data/sword/map.js (layers, zones, encounters, markers) from the unpacked Sword files.

Run after compose.py and build_dex.py:  .venv/bin/python scripts/sword/build_sword_data.py
"""

import json
import math
import re
import struct
from collections import Counter, defaultdict, deque
from datetime import datetime

import numpy as np
from PIL import Image

import gamedata as G
import story as S
import world as W
from gfdata import BIN, ROOT, ahtb, fld, string, u, val, vec
from layout import LAYERS, panels
from mons import ITEM_HASH, ITEMS, MACHINE, MOVES, TEXT, TM_ITEMS, item, labels, text

Image.MAX_IMAGE_PIXELS = None
OUT = ROOT / "assets/data/sword/map.js"
ICONS = ROOT / "assets/sprites/sword/items"
VER = "SW"
DLC = {"isle": "Isle of Armor", "tundra": "Crown Tundra"}
ITEM_TEXT = [re.sub(r"\s+", " ", s.replace("’", "'")).strip() for s in text(TEXT / "iteminfo.dat")]
MOVE_TEXT = [re.sub(r"\s+", " ", s.replace("’", "'")).strip() for s in text(TEXT / "wazainfo.dat")]

# ---------- places ----------
PANELS = panels()
ZONES = {z.id: z for a in W.AREAS for z in W.zones(a)}
_names = labels("place_name_indirect")


def zone_name(zid):
    if zid in S.ZONE_NAMES:
        return S.ZONE_NAMES[zid]
    for k in (zid, zid.split("_")[0]):
        t = _names.get(f"PLACENAME_Z_{k.upper()}_02", "") if k.startswith("r") else ""
        t = t or _names.get(f"PLACENAME_Z_{k.upper()}_01", "")
        if t:
            t = re.sub(r"^(in|on|at|near|around) ", "", t.replace("’", "'")).strip()
            return re.sub(r"^(the |a )?((town|city) of )?", "", t)
    z = ZONES.get(zid)
    return (z and z.label) or zid


def panel_of(zone):
    return next((p for p in PANELS if p.has(zone)), None)


ZONE_PANEL = {zid: panel_of(z) for zid, z in ZONES.items()}


def warp_area(o):
    return string(o.d, o.m, 2)


def _links():
    """area -> [(zone, warp object, target area)]"""
    out = defaultdict(list)
    for z in ZONES.values():
        for o in z.all("warp"):
            if W.placed(o):
                out[z.area].append((z, o, warp_area(o)))
    return out


LINKS = _links()
_BACK = defaultdict(list)
for _a, _l in LINKS.items():
    for _z, _o, _t in _l:
        _BACK[_t].append((_z, _o))


def door(area):
    """The drawn warp that leads (through any number of rooms) to an area: (zone, warp)."""
    seen, todo = {area}, deque([area])
    while todo:
        a = todo.popleft()
        for z, o in _BACK.get(a, ()):
            if ZONE_PANEL[z.id]:
                return z, o
        for z, o in _BACK.get(a, ()):
            if z.area not in seen:
                seen.add(z.area)
                todo.append(z.area)
    return None


# rooms reached by an elevator or a cut scene instead of a door -> the room to go through
ROOM_OF = {"wr0201_i0110": "wr0201_i0101", "wr0201_i0120": "wr0201_i0101", "pl0102": "pl0101", "pl0110": "pl0101",
           "c0301_i0210": "c0301_i0201", "c0301_i0202": "c0301_i0201", "d0601": "c0201_g0201", "t0501_g0202": "t0501_g0101",
           "t0701_g0202": "t0701_g0101", "t0601_g0102": "t0601_g0101", "t0601_g0103": "t0601_g0101"}
ROOM_OF.update({z: re.sub(r"i(\d\d)\d\d$", r"i\g<1>01", z) for z in ZONES
                if re.match(r"(t0701_i0[89]|c0101_i02)\d\d$", z) and not z.endswith("01")})
_door_cache = {}


def spot(zid, pos=None):
    """-> (layer, x, y, zone shown, indoors) or None"""
    z = ZONES.get(zid)
    if not z:
        return None
    p = ZONE_PANEL[zid]
    if p:
        if pos is None:
            x, y = p.px + p.w / 2, p.py + p.h / 2
        else:
            x, y = p.pixel(pos)
            x, y = min(max(x, p.px + 24), p.px + p.w - 24), min(max(y, p.py + 24), p.py + p.h - 24)
        return p.layer, round(x), round(y), zid, False
    if zid in ROOM_OF:
        at = spot(ROOM_OF[zid])
        return at and at[:4] + (True,)
    if z.area not in _door_cache:
        _door_cache[z.area] = door(z.area)
    d = _door_cache[z.area]
    if not d:
        return None
    q = ZONE_PANEL[d[0].id]
    x, y = q.pixel(d[1].pos)
    return q.layer, round(x), round(y), d[0].id, True


# ---------- markers ----------
MARKERS, MISSED, USED = [], [], set()


def icon(i):
    if i in MACHINE:
        return f"assets/sprites/sword/items/{328 if i in TM_ITEMS else 1130}.webp"
    return f"assets/sprites/sword/items/{i}.webp" if (ICONS / f"{i}.webp").exists() else ""


def about(i):
    if i in MACHINE:
        return MOVE_TEXT[MOVES.index(MACHINE[i][1])]
    return ITEM_TEXT[i]


def add(mid, category, title, zid, pos=None, **kw):
    at = spot(zid, pos)
    if not at:
        MISSED.append((mid, zid))
        return None
    layer, x, y, shown, inside = at
    mid = f"sw:{mid}"
    if mid in USED:
        n = 2
        while f"{mid}:{n}" in USED:
            n += 1
        mid = f"{mid}:{n}"
    USED.add(mid)
    name = zone_name(shown)
    if layer in DLC and kw.pop("tag", False):
        name += f" ({DLC[layer]})"
    m = dict(id=mid, layer=layer, category=category, title=title, map=name, x=x, y=y)
    m.update({k: v for k, v in kw.items() if v not in (None, "", [], {})})
    m["_door"] = inside
    MARKERS.append(m)
    return m


def oid(o):
    return (W.OBJ.get(o.hash) or "%x" % o.hash).replace("z_", "", 1)


def item_kw(i, extra=""):
    return dict(icon=icon(i), itemId=i, details=" ".join(x for x in (about(i), extra) if x))


def items():
    for z in ZONES.values():
        for o in z.all("item"):
            hs, qs = W.nums(o.d, o.m, 6, "Q"), W.nums(o.d, o.m, 7, "I")
            got = [(ITEM_HASH[h], q) for h, q in zip(hs, qs) if ITEM_HASH.get(h)]
            if not got or not W.placed(o):
                continue
            i, q = got[0]
            title = item(i) + (f" ×{q}" if q > 1 else "")
            add("item:" + oid(o), "tm" if i in MACHINE else "item", title, z.id, o.pos, **item_kw(i))
        for o in z.all("hidden"):
            got = [(ITEM_HASH.get(val(o.d, t, 0, "Q")), val(o.d, t, 1, "I"), val(o.d, t, 2, "I")) for t in vec(o.d, o.m, 2)]
            got = [g for g in got if g[0]]
            if not got or not W.placed(o):
                continue
            tot = sum(g[1] for g in got) or 1
            got.sort(key=lambda g: -g[1])
            once = val(o.d, o.m, 3, "I") == 0xFFFFFFFF
            i, _, q = got[0]
            if len(got) == 1:
                add("hid:" + oid(o), "hidden_item", item(i) + (f" ×{q}" if q > 1 else ""), z.id, o.pos,
                    **item_kw(i, "" if once else "Comes back every day."), sub=None if once else "Daily")
            else:
                add("hid:" + oid(o), "hidden_item", f"{item(i)} or other", z.id, o.pos, icon=icon(i), itemId=i,
                    sub=None if once else "Daily",
                    details=("One of these" if once else "One of these each day") + ": "
                    + ", ".join(f"{item(a)}{f' ×{n}' if n > 1 else ''} {round(100 * c / tot) or '<1'}%" for a, c, n in got) + ".")
        for o in z.all("berry"):
            got = [(ITEM_HASH.get(val(o.d, t, 0, "Q")), val(o.d, t, 1, "I")) for t in vec(o.d, o.t, 1)]
            got = [g for g in got if g[0]]
            if not got or not W.placed(o):
                continue
            tot = sum(g[1] for g in got) or 1
            got.sort(key=lambda g: -g[1])
            add("berry:" + oid(o), "item", "Berry tree", z.id, o.pos, icon=icon(got[0][0]), sub="Berry tree",
                details="Shake it once a day. Drops " + ", ".join(f"{item(a)} {round(100 * c / tot)}%" for a, c in got)
                + ". Shake too often and a wild Pokémon jumps out.")


def team(i):
    return G.trainer(i)["party"]


BY_LABEL = {n: i for i, n in G.TRAINER_LABEL.items()}


def trainers():
    used = set()
    for key, title, zid, pos, cat, sub, names, note, *tabs in S.BATTLES:
        ids = [BY_LABEL[n] for n in names]
        used.update(ids)
        if tabs:
            tabs = tabs[0]
        elif len(names) == 3:
            tabs = S.STARTERS
        elif len(names) == 2 and names[1] == names[0] + "_2":
            tabs = ["Before Champion", "After Champion"]
        else:
            tabs = None
        multi = tabs is None and len(ids) > 1
        party = [m for i in ids for m in team(i)] if multi else team(ids[0])
        m = add("tr:" + key, cat, title, zid, pos, sub=sub, party=party, details=note,
                double=multi or G.trainer(ids[0])["double"])
        if m and tabs:
            m["label"] = tabs[0]
            m["variants"] = [dict(label=t, party=team(i), double=G.trainer(i)["double"]) for t, i in zip(tabs[1:], ids[1:])]
    for lab, title, zid, badge, tm, note in S.GYMS:
        i = BY_LABEL[lab]
        used.add(i)
        add("gym:" + lab.lower(), "gym", title, zid, S.PIERS_AT if zid == "t0801" else None, party=team(i), badge=badge,
            double=G.trainer(i)["double"], details=f"{note} Win for the {badge} and {item(tm)}.")
    for key, title, zid, pos, sub, tabs, note in S.SETS:
        def set_entry(spec):
            if isinstance(spec, list):
                ids = [BY_LABEL[n] for n in spec]
                used.update(ids)
                return [m for i in ids for m in team(i)], True
            i = BY_LABEL[spec]
            used.add(i)
            return team(i), G.trainer(i)["double"]

        p0, d0 = set_entry(tabs[0][1])
        m = add("tr:" + key, "trainer", title, zid, pos, sub=sub, party=p0, details=note, double=d0)
        if m:
            m["label"] = tabs[0][0]
            m["variants"] = []
            for lbl, spec in tabs[1:]:
                p, d = set_entry(spec)
                m["variants"].append(dict(label=lbl, party=p, double=d))
    # Overworld double-battle pairs (two separate trainer objects that fight together as one Double Battle)
    PAIR_TITLES = {
        "WREPORTERS01": "Interviewers",
        "WDOCTERS": "Medical Team",
        "WCOLLEAGUE": "Colleagues",
        "WMUSICUNIT": "Music Crew",
        "WKIMODAMESHI": "Daring Couple",
    }
    seen = set()
    for z in ZONES.values():
        if z.id in ("t0501_g0202", "t0701_g0202"):  # Shield's Gym missions
            continue
        zone_objs = []
        for o in z.all("trainer"):
            i = G.TRAINER_ID.get(val(o.d, o.t, 2, "Q"))
            if not i or i in used or not W.placed(o):
                continue
            t = G.trainer(i)
            if not t["party"] or G.is_dummy(t):
                continue
            zone_objs.append((i, G.TRAINER_LABEL[i], t, o))
        paired_done = set()
        by_lab = {lab: (i, t, o) for i, lab, t, o in zone_objs}
        for i, lab, t, o in zone_objs:
            if i in paired_done:
                continue
            prefix, _, num = lab.rpartition("_")
            if prefix in PAIR_TITLES and num.isdigit():
                n = int(num)
                partner_lab = f"{prefix}_{n + 1:02d}" if n % 2 == 1 else f"{prefix}_{n - 1:02d}"
                if partner_lab in by_lab:
                    if n % 2 == 0:
                        continue
                    i2, t2, o2 = by_lab[partner_lab]
                    paired_done.update((i, i2))
                    seen.update((i, i2))
                    mid_pos = tuple((a + b) / 2 for a, b in zip(o.pos, o2.pos))
                    pair_title = f"{PAIR_TITLES[prefix]} {t['name']} & {t2['name']}"
                    pair_note = f"Double Battle against {t['title']} and {t2['title']}."
                    add(f"tr:{lab.lower()}", "trainer", pair_title, z.id, mid_pos,
                        party=t["party"] + t2["party"], double=True, details=pair_note)
                    continue
            seen.add(i)
            twin = lab + "_2"
            gym = "_g0" in z.id
            m = add(f"tr:{lab.lower()}", "trainer", t["title"], z.id, o.pos, party=t["party"], double=t["double"],
                    sub="Gym Trainer" if gym else None)
            if m and twin in BY_LABEL:
                m["label"] = "Before Champion"
                m["variants"] = [dict(label="After Champion", party=team(BY_LABEL[twin]), double=G.trainer(BY_LABEL[twin])["double"])]
    return seen | used


def statics():
    for z in ZONES.values():
        for o in z.all("static"):
            got = [G.STATIC[h] for h in (val(o.d, t, 0, "Q") for t in vec(o.d, o.m, 5)) if h in G.STATIC]
            got = [g for g in got if g["species"] != "Kubfu"]
            if not got or not W.placed(o):
                continue
            per = {}
            for g in got:
                per.setdefault(g["species"], []).append(g["level"])
            main = Counter(g["species"] for g in got).most_common(1)[0][0]
            lo, hi = min(per[main]), max(per[main])
            lv = f"Lv. {lo}" if lo == hi else f"Lv. {lo}–{hi}"
            legend = main in S.LEGENDARY
            note = S.STATIC_NOTE.get(main)
            if not note:
                note = "Seen here in the overworld." if lo == hi else "Seen here in the overworld. Its level rises as you progress."
                if len(per) > 1:
                    note = "Seen here in the overworld: " + ", ".join(
                        f"{s} Lv. {min(v)}" + (f"–{max(v)}" if max(v) != min(v) else "") for s, v in per.items()) + ", depending on your progress."
            spawns = None
            if len(per) > 1:
                order = [main] + [s for s in per if s != main]
                spawns = [
                    {
                        "species": s,
                        "level": min(per[s]) if min(per[s]) == max(per[s]) else f"{min(per[s])}–{max(per[s])}",
                    }
                    for s in order
                ]
            add("fix:" + oid(o), "pokemon", f"{main} ({lv})", z.id, o.pos, species=main, level=hi, details=note,
                spawns=spawns, sub="Legendary" if legend else "Fixed spawn")
    for key, zid, pos, title, sp, lv, note in S.LEGENDS:
        add("leg:" + key, "pokemon", f"{title} (Lv. {lv})", zid, pos, species=sp, level=lv, details=note, sub="Legendary")
    for zid, pos, title, sp, lv, note in S.POKEMON_GIFTS:
        add("gift:" + title.split()[0].lower().strip(":,"), "pokemon", f"{title} (Lv. {lv})", zid, pos, species=sp, level=lv, details=note, sub="Gift")


def dens():
    """Raid den markers; each distinct table is stored once in `dens`."""
    out, ids = [], {}

    def table(h):
        rows = G.DENS.get(h)
        if not rows:
            return None
        key = json.dumps(rows, sort_keys=True)
        if key not in ids:
            ids[key] = len(out)
            merged = {}
            for r in rows:
                stars = [k + 1 for k, v in enumerate(r["odds"]) if v]
                k = (r["species"], r["gmax"])
                a = merged.setdefault(k, [set(), 0])
                a[0].update(stars)
                a[1] = max(a[1], max(r["odds"], default=0))
            out.append([[sp, min(st), max(st), odds] + ([1] if gm else []) for (sp, gm), (st, odds) in merged.items() if st])
        return ids[key]

    for z in ZONES.values():
        for o in z.all("nest"):
            if not W.placed(o):
                continue
            c, r = table(val(o.d, o.t, 3, "Q")), table(val(o.d, o.t, 4, "Q"))
            if c is None and r is None:
                continue
            add("den:" + oid(o), "den", "Pokémon Den", z.id, o.pos, den=[c, r],
                details="Red beam: common raids. Purple beam: rare raids. Stars go up with your badges.")
    return out


def shop_rows(ids, money, notes=None):
    rows = []
    for k, i in enumerate(ids):
        p = G.price(i)
        r = dict(name=item(i), icon=icon(i))
        if money == "money":
            r["price"] = p["money"]
        else:
            n = p["watts"] if money == "watts" else p["points"]
            r["priceText"] = f"{n:,} " + {"watts": "W", "bp": "BP", "dynite": "Dynite Ore"}[money]
        if notes and notes[k]:
            r["note"] = notes[k]
        rows.append(r)
    return rows


def mart_rows():
    first = {}
    for b, inv in enumerate(G.SHOPS["Poké Mart Inventories [0-8 Badges]"]):
        for i in inv:
            first.setdefault(i, b)
    ids = sorted(first, key=lambda i: (first[i],))
    return shop_rows(ids, "money", [f"{first[i]} badge{'s' if first[i] > 1 else ''}" if first[i] else None for i in ids])


def npcs(ev):
    mart = mart_rows()
    n = Counter(re.sub(r"_pc\d+$", "", z) for z in ZONES if re.search(r"_pc\d+$", z))
    for zid in sorted(z for z in ZONES if re.search(r"_pc\d+$", z)):
        town = re.sub(r"_pc\d+$", "", zid)
        extra = S.PC_CLERKS.get(zid)
        which = ""
        if n[town] > 1:
            which = {"c0101_pc0101": " (lower)", "c0101_pc0201": " (upper)", "c0201_pc0101": " (west)", "c0201_pc0201": " (central)",
                     "c0201_pc0301": " (east)", "c0301_pc0101": " (south)", "c0301_pc0201": " (north)"}.get(zid, "")
        rows = (shop_rows(G.SHOPS[extra][0], "money", ["second clerk"] * 99) if extra else []) + mart
        add("pc:" + zid, "npc", f"{zone_name(town)} Pokémon Center{which}", zid, sub="Pokémon Center", shop=rows,
            details="Heal, shop, Name Rater, move reminder and move deleter.")
    for zid, name in S.STATIONS.items():
        add("st:" + zid, "npc", name, zid, sub="Station", shop=mart, details="Train station with a Poké Mart clerk.")
    for zid, pos, title, inv, money, note in S.SHOPS:
        add("shop:" + zid + title[:12].replace(" ", "").lower(), "npc", title, zid, pos, sub="Shop", shop=shop_rows(G.SHOPS[inv][0], money), details=note)
    for z, o, _ in ev["circuit"]:
        balls = sorted({i for name, inv in G.SHOPS.items() if re.match(r"Watt Trader \d", name) for i in inv[0]
                        if i not in MACHINE and "Ball" in ITEMS[i]})
        rows = shop_rows(balls + _wishing(), "watts")
        trs = sorted({i for name, inv in G.SHOPS.items() if re.match(r"Watt Trader \d", name) for i in inv[0] if i in MACHINE})
        add(f"watt:{z}", "npc", "Watt Trader", z, o.pos, sub="Watt Trader", shop=rows + shop_rows(trs, "watts"),
            details="Sells one kind of ball, Wishing Pieces and five TRs a day. The list shows everything that can turn up. Also runs the Rotom Rally.")
    first = {}
    for b, inv in enumerate(G.SHOPS["Fields of Honor [Watt Trader, 0-8 Badges]"]):
        for i in inv:
            first.setdefault(i, b)
    ids = list(first)
    add("watt:isle", "npc", "Watt Trader", "wr0201", (73102, 1093, 77857), sub="Watt Trader",
        shop=shop_rows(ids, "watts", [f"{first[i]} badge{'s' if first[i] > 1 else ''}" if first[i] else None for i in ids]))
    hl = sorted({i for name, inv in G.SHOPS.items() if name.startswith("Snowslide Slope") for i in inv[0]}, key=lambda i: (i in MACHINE, i))
    add("watt:tundra", "npc", "Watt Trader", "wr0304", _snow_trader(), sub="Watt Trader", shop=shop_rows(hl, "watts"),
        details="Sells one highlight and ten TRs a day. The list shows everything that can turn up.")

    for want, get, zid, pos, nick, who in S.TRADES:
        t = next(t for t in G.TRADES if t["species"] == get and t["want"].split(" (")[0] == want)
        add("trade:" + get.lower().replace(" ", ""), "npc", f"Trade: {want} for {get}", zid, pos, sub="In-game trade",
            trade=dict(give=want, receive=get, nickname=nick, item=item(t["item"]) if t["item"] else None, note=f"Lv. {t['level']}. Original Trainer: {who}."))
    regina = [t for t in G.TRADES if t["level"] == 15 and t["species"] not in S.SHIELD_ONLY_REGINA]
    offers = [dict(give=t["want"], receive=t["species"]) for t in regina]
    spots = {}
    for z, o, _ in ev["field_trade"]:
        if z.startswith("wr02"):
            spots.setdefault((z, round(o.pos[0], -2), round(o.pos[2], -2)), (z, o))
    for z, o in spots.values():
        add("regina:" + oid(o), "npc", "Regina (regional form trades)", z, o.pos, sub="In-game trade", trades=offers,
            details="One of her possible spots. She moves every day and trades as often as you like. Pokémon arrive at Lv. 15.")

    for script, (title, sub, moves, cost, note) in S.SERVICES.items():
        done = set()
        for z, o, _ in ev[script]:
            if not W.placed(o) or o.kind not in ("npc", "unit") or (z, o.hash) in done:
                continue
            done.add((z, o.hash))
            add(f"svc:{script}:{z}", "npc", title, z, o.pos, sub=sub, details=" ".join(x for x in (note, f"Cost: {cost}." if cost else "") if x),
                tutorMoves=[dict(move=m, cost=cost) for m in moves] if moves else None)
            if script in S.SERVICE_ONE:
                break
    from mons import ARMOR_TUTORS
    script, title, cost = S.ARMOR_TUTOR
    z, o, _ = ev[script][0]
    add("svc:armor", "npc", title, z, o.pos, sub="Move tutor", details="Opens after the first trial. Costs 5 Armorite Ore a move.",
        tutorMoves=[dict(move=MOVES[m], cost="5 Armorite Ore") for m in ARMOR_TUTORS])

    for script, (title, sub, it, q, note) in S.GIFTS.items():
        want = S.GIFT_SPOT.get(script)
        cand = [(z, o) for z, o, _ in ev[script] if (oid(o) == want if want else o.kind in ("npc", "unit"))] or [(z, o) for z, o, _ in ev[script]]
        if not cand:
            MISSED.append((script, "no object"))
            continue
        z, o = cand[0]
        add("give:" + script, "npc", title, z, o.pos, sub=sub, icon=icon(it) if it else None,
            details=note + (f" {item(it)}: {about(it)}" if it else ""))
    for zid, ball in S.BALL_GUY.items():
        o = next(o for z, o, _ in ev["sub_event_014"] if z == zid)
        add("ballguy:" + zid, "npc", "Ball Guy", zid, o.pos, sub="Gift", icon=icon(ball), details=f"Gives you a {item(ball)}.")
    z, o, _ = next(e for e in ev["rigel1_sub_event_011"] if e[1].kind == "npc")
    add("diglett:owner", "npc", S.DIGLETT_REWARDS[0], z, o.pos, sub=S.DIGLETT_REWARDS[1], details=S.DIGLETT_REWARDS[2])
    for zid, name, pos in digletts():
        add("dig:" + name, "pokemon", "Alolan Diglett", zid, pos, species="Alolan Diglett", sub="Hidden Diglett",
            details="Look for three hairs poking out of the ground.")
    done = set()
    for z, o, _ in ev["kinoko"]:
        if (z, o.hash) not in done:
            done.add((z, o.hash))
            add("shroom:" + oid(o), "item", "Max Mushrooms", z, o.pos, icon=icon(1580), itemId=1580, sub="Max Mushrooms",
                details="Three make a Max Soup. They grow back in different spots.")


def digletts():
    """Hidden Alolan Diglett: critter records; the position sits 28 bytes before the name hash (24 when unrotated)."""
    for z in ZONES.values():
        for t in vec(z.d, z.t, W.KINDS["critter"]):
            for o in range(t + 40, t + 400, 4):
                n = W.OBJ.get(u(z.d, "Q", o), "")
                if "_F_DHIGUDA" in n or "_F_TRIO" in n:
                    pos = struct.unpack_from("<3f", z.d, o - 28)
                    yield z.id, n[2:], pos if math.isfinite(pos[0]) else struct.unpack_from("<3f", z.d, o - 24)
                    break


def _wishing():
    return [i for i, n in enumerate(ITEMS) if n == "Wishing Piece"][:1]


def _snow_trader():
    z = ZONES["wr0304"]
    for o in z.all("npc"):
        if oid(o).endswith("VILCHIEF"):
            return o.pos
    return (40512, 4924, 76005)


def places():
    per = defaultdict(list)
    for z in ZONES.values():
        for o in z.all("fly"):
            if W.placed(o) and ZONE_PANEL[z.id]:
                per[z.id].append(o)
    for zid, L in per.items():
        for k, o in enumerate(L):
            add("fly:" + oid(o), "location", zone_name(zid) + (f" ({k + 1})" if len(L) > 1 else ""), zid, o.pos, sub="Fly point",
                details="Flying Taxi stop once you have been here.")
    # doors between two drawn areas
    pairs = defaultdict(list)
    for z in ZONES.values():
        p = ZONE_PANEL[z.id]
        if not p:
            continue
        for o in z.all("warp"):
            t = warp_area(o)
            if not W.placed(o) or t == z.area:
                continue
            x, y = p.pixel(o.pos)
            if any(math.hypot(x - a, y - b) < 60 for a, b, *_ in pairs[p.id, t]):
                continue
            pairs[p.id, t].append((x, y, z, o))
    drawn = defaultdict(list)
    for p in PANELS:
        drawn[p.area].append(p)
    for (pid, t), L in sorted(pairs.items()):
        if t not in drawn:
            continue
        for k, (x, y, z, o) in enumerate(L):
            back = [b for q in drawn[t] for b in pairs.get((q.id, z.area), [])]
            if back:
                bx, by, bz, bo = back[min(k, len(back) - 1)]
                zid, tp = bz.id, ZONE_PANEL[bz.id]
            else:
                tp = drawn[t][0]
                zid = next(q.id for q in ZONES.values() if q.area == t and tp.has(q))
                bx, by = tp.px + tp.w / 2, tp.py + tp.h / 2
            name = zone_name(zid)
            if name == zone_name(z.id) and tp.layer == ZONE_PANEL[z.id].layer:
                continue
            add(f"door:{pid}:{t}", "location", f"To {name}", z.id, o.pos, sub="Entrance",
                targetPoint=dict(layer=tp.layer, x=round(bx), y=round(by), name=name))
    # Seamless DLC caves (same area as overworld, no warp object) and stadiums/Energy Plant (behind undrawn lobbies)
    extra_portals = [
        ("wr0210_south", "isle", "Training Lowlands", 9455, 4410, "Warm-Up Tunnel", 4750, 10610),
        ("wr0210_north", "isle", "Potbottom Desert", 9125, 3625, "Warm-Up Tunnel", 4230, 9625),
        ("wr0205_nw", "isle", "Training Lowlands", 8385, 5385, "Brawlers' Cave", 4340, 7385),
        ("wr0205_ne", "isle", "Challenge Road", 9325, 5775, "Brawlers' Cave", 6150, 7945),
        ("wr0205_sw", "isle", "Soothing Wetlands", 7865, 6545, "Brawlers' Cave", 3760, 8620),
        ("wr0205_se", "isle", "Workout Sea", 8715, 6595, "Brawlers' Cave", 4700, 8955),
        ("wr0207_n", "isle", "Challenge Beach", 5295, 6875, "Courageous Cavern", 4560, 880),
        ("wr0207_sw", "isle", "Loop Lagoon", 5210, 8130, "Courageous Cavern", 4480, 2825),
        ("wr0207_e", "isle", "Fields of Honor", 6825, 8500, "Courageous Cavern", 6045, 2895),
        ("wr0307_low", "tundra", "Snowslide Slope", 4185, 2275, "Tunnel to the Top", 230, 6530),
        ("wr0307_up", "tundra", "Snowslide Slope", 4130, 1965, "Tunnel to the Top", 225, 6085),
        ("wr0307_n", "tundra", "Path to the Peak", 5365, 1025, "Tunnel to the Top", 2110, 4710),
        ("wr0311_foot", "tundra", "Giant's Foot", 6175, 5040, "Roaring-Sea Caves", 5260, 6820),
        ("wr0311_pass", "tundra", "Three-Point Pass", 7225, 5240, "Roaring-Sea Caves", 6840, 7030),
        ("wr0311_sea", "tundra", "Frigid Sea", 7305, 4015, "Roaring-Sea Caves", 7060, 5180),
        ("wr0311_ledge", "tundra", "Frigid Sea", 7175, 3555, "Roaring-Sea Caves", 6770, 4760),
        ("wr0322_up", "tundra", "Ballimere Lake", 5050, 7930, "Lakeside Cave", 200, 10020),
        ("wr0322_low", "tundra", "Ballimere Lake", 5160, 8320, "Lakeside Cave", 225, 10580),
        ("t0301_g0102", "galar", "Turffield", 955, 8845, "Turffield Stadium", 3175, 3600),
        ("t0401_g0102", "galar", "Hulbury", 5991, 8685, "Hulbury Stadium", 3290, 10540),
        ("c0101_g0102", "galar", "Motostoke", 3699, 10895, "Motostoke Stadium", 2406, 11610),
        ("t0501_g0102", "galar", "Stow-on-Side", 841, 6610, "Stow-on-Side Stadium", 3922, 2950),
        ("t0601_g0104", "galar", "Ballonlea", 1980, 4800, "Ballonlea Stadium", 8495, 11250),
        ("t0701_g0102", "galar", "Circhester", 6610, 2050, "Circhester Stadium", 7958, 6740),
        ("d0602", "galar", "Hammerlocke", 4929, 6995, "Energy Plant", 2155, 10460),
    ]
    for slug, olayer, omap, ox, oy, imap, ix, iy in extra_portals:
        MARKERS.append(dict(id=f"sw:door:extra:{slug}:in", layer=olayer, category="location", title=f"To {imap}",
                            map=omap, x=ox, y=oy, sub="Entrance", targetPoint=dict(layer="dungeons", x=ix, y=iy, name=imap), _door=False))
        MARKERS.append(dict(id=f"sw:door:extra:{slug}:out", layer="dungeons", category="location", title=f"To {omap}",
                            map=imap, x=ix, y=iy, sub="Entrance", targetPoint=dict(layer=olayer, x=ox, y=oy, name=omap), _door=False))


# ---------- wild encounters ----------
FAIR = G.WEATHER[:9]
SHORT = {"Normal": "clear", "Overcast": "clouds", "Raining": "rain", "Thunderstorm": "thunderstorm", "Intense sun": "strong sun",
         "Snowing": "snow", "Snowstorm": "snowstorm", "Sandstorm": "sandstorm", "Fog": "fog"}


def method_of(label):
    m = re.search(r"\(([^)]*)\)$", label)
    s = m.group(1) if m else ""
    if re.search("Surfing|Sharpedo|Water", s):
        return "water"
    return {"Flying": "sky", "Beach": "beach", "Puddles": "puddle"}.get(s, "land")


def blend(tables):
    """[(weight, table)] -> slots with a rate per weather, merged into rows."""
    weathers = [w for w in FAIR if any(w in t for _, t in tables)]
    rate, lv, lv_w = defaultdict(dict), {}, defaultdict(dict)
    for w in weathers:
        use = [(k, t[w]) for k, t in tables if w in t]
        tot = sum(k * sum(s[2] for s in t[2]) / 100 for k, t in use) or 1
        for k, (lo, hi, slots) in use:
            for sp, form, p in slots:
                n = G.mon(sp, form)
                rate[n][w] = rate[n].get(w, 0) + k * p / tot
                a = lv.setdefault(n, [lo, hi])
                a[0], a[1] = min(a[0], lo), max(a[1], hi)
                b = lv_w[n].setdefault(w, [lo, hi])
                b[0], b[1] = min(b[0], lo), max(b[1], hi)
    rows = []
    for n, r in rate.items():
        lo, hi = min(r.values()), max(r.values())
        row = dict(species=n, min=lv[n][0], max=lv[n][1], rate=round(hi, 1))
        a, b = max(round(lo), 1), max(round(hi), 1)
        if a != b:
            row["rateLabel"] = f"{a}–{b}%"
        if len(r) < len(weathers):
            row["when"] = ", ".join(SHORT[w] for w in weathers if w in r)
        per_rate = {}
        for w in weathers:
            if w in r:
                rv = round(r[w], 1)
                per_rate[SHORT[w]] = int(rv) if rv == int(rv) else rv
        if len(set(per_rate.values())) > 1:
            row["rates"] = per_rate
        per_lv = {SHORT[w]: lv_w[n][w] for w in weathers if w in lv_w[n]}
        if len({tuple(v) for v in per_lv.values()}) > 1:
            row["levels"] = per_lv
        rows.append(row)
    rows.sort(key=lambda r: -r["rate"])
    return rows


def single(table, w):
    lo, hi, slots = table[w]
    c = defaultdict(float)
    for sp, form, p in slots:
        c[G.mon(sp, form)] += p
    return [dict(species=n, min=lo, max=hi, rate=round(p, 1)) for n, p in sorted(c.items(), key=lambda x: -x[1])]


def encounters():
    out = defaultdict(dict)
    vis = defaultdict(lambda: defaultdict(Counter))
    for z in ZONES.values():
        for o in z.all("symbol"):
            h = val(o.d, o.m, 7, "Q")
            if h in G.VISIBLE:
                vis[z.id][method_of(W.ZONE_LABEL.get(h, ""))][h] += 1
    for zid, meth in vis.items():
        for m, c in meth.items():
            out[zid][m] = blend([(n, G.VISIBLE[h]) for h, n in c.items()])
    byhash = {z.hash: z.id for z in ZONES.values()}
    for h, t in G.HIDDEN.items():
        zid = byhash.get(h)
        if not zid:
            continue
        grass = {w: v for w, v in t.items() if w in FAIR}
        if grass:
            out[zid]["hidden"] = blend([(1, grass)])
        if "Shaking trees" in t:
            out[zid]["tree"] = single(t, "Shaking trees")
        if "Fishing" in t:
            out[zid]["fishing"] = single(t, "Fishing")
    return {z: {VER: e} for z, e in out.items() if e}


# ---------- zone outlines ----------
CELL = 40


def rings(mask):
    """Outlines of a boolean grid as closed rings of cell corners."""
    nxt = defaultdict(list)
    H, L = mask.shape
    at = lambda r, c: 0 <= r < H and 0 <= c < L and mask[r, c]  # noqa: E731
    for r, c in zip(*np.nonzero(mask)):
        if not at(r - 1, c):
            nxt[c, r].append((c + 1, r))
        if not at(r, c + 1):
            nxt[c + 1, r].append((c + 1, r + 1))
        if not at(r + 1, c):
            nxt[c + 1, r + 1].append((c, r + 1))
        if not at(r, c - 1):
            nxt[c, r + 1].append((c, r))
    out = []
    while nxt:
        start = p = next(iter(nxt))
        ring = []
        while True:
            q = nxt[p].pop()
            if not nxt[p]:
                del nxt[p]
            ring.append(p)
            p = q
            if p == start:
                break
        # drop points on straight runs, then cut the stair corners
        k = len(ring)
        pts = [ring[i] for i in range(k) if (ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1])
               != (ring[(i + 1) % k][0] - ring[i][0], ring[(i + 1) % k][1] - ring[i][1])]
        k = len(pts)
        mid = []
        for i in range(k):
            (ax, ay), (bx, by) = pts[i], pts[(i + 1) % k]
            d = max(abs(bx - ax), abs(by - ay))
            if d <= 2:
                mid.append(((ax + bx) / 2, (ay + by) / 2))
            else:
                ux, uy = (bx - ax) / d, (by - ay) / d
                mid += [(ax + ux, ay + uy), (bx - ux, by - uy)]
        out.append(mid)
    return out


def outlines(p, zs, art):
    """Splits a panel between its zones: every drawn cell goes to the zone of the nearest placed object."""
    pts, own = [], []
    for k, z in enumerate(zs):
        for kind in W.SOLID + ("npc", "unit"):
            for o in z.all(kind):
                if W.placed(o):
                    x, y = p.pixel(o.pos)
                    if p.px <= x <= p.px + p.w and p.py <= y <= p.py + p.h:
                        pts.append((x, y))
                        own.append(k)
    pts, own = np.array(pts, np.float32), np.array(own)
    cols, rows = math.ceil(p.w / CELL), math.ceil(p.h / CELL)
    gx = p.px + (np.arange(cols) + 0.5) * CELL
    grid = np.full((rows, cols), -1)
    for r in range(rows):
        y = p.py + (r + 0.5) * CELL
        d = np.hypot(gx[:, None] - pts[None, :, 0], y - pts[None, :, 1])
        near = d.argmin(1)
        ok = d[np.arange(cols), near] < 900
        grid[r] = np.where(ok & art[r, :cols], own[near], -1)
    # smooth single-cell noise
    for _ in range(2):
        votes = np.stack([sum(np.roll(np.roll(grid == k, a, 0), b, 1).astype(int) for a in (-1, 0, 1) for b in (-1, 0, 1))
                          for k in range(len(zs))])
        best = votes.argmax(0)
        grid = np.where((grid >= 0) & (votes.max(0) >= 5), best, grid)
    return grid


def art_mask(layer, img, p):
    """Which cells of a panel show terrain rather than background. On the islands the background is sea, which counts."""
    if layer in DLC:
        return np.ones((math.ceil(p.h / CELL), math.ceil(p.w / CELL)), bool)
    bg = np.array(LAYERS[layer]["bg"])
    a = np.asarray(img.crop((p.px, p.py, p.px + p.w, p.py + p.h)).convert("RGB"))[::8, ::8]
    on = (np.abs(a.astype(int) - bg).sum(2) > 12)
    n = CELL // 8
    rows, cols = math.ceil(p.h / CELL), math.ceil(p.w / CELL)
    out = np.zeros((rows, cols), bool)
    for r in range(rows):
        for c in range(cols):
            out[r, c] = on[r * n:(r + 1) * n, c * n:(c + 1) * n].mean() > 0.15 if on[r * n:(r + 1) * n, c * n:(c + 1) * n].size else False
    return out


def layers(enc):
    out, seen = [], set()
    for lid, info in LAYERS.items():
        img = Image.open(ROOT / f".repo/sword/layers/{lid}.png")
        zones, names = [], []
        for p in (q for q in PANELS if q.layer == lid):
            zs = [z for z in ZONES.values() if p.has(z) and not re.search(r"dummydoor|loaddoor|camlimit|onload|_performance", z.id)
                  and any(z.all(k) for k in W.SOLID)] or [z for z in ZONES.values() if p.has(z) and z.id in S.ZONE_NAMES]
            if not zs:
                continue
            grid = outlines(p, zs, art_mask(lid, img, p)) if len(zs) > 1 else None
            for k, z in enumerate(zs):
                zd = dict(id=z.id, name=zone_name(z.id), x=p.px, y=p.py, w=p.w, h=p.h)
                if grid is not None:
                    mask = grid == k
                    if mask.sum() < 4:
                        continue
                    poly = [[[round(p.px + x * CELL), round(p.py + y * CELL)] for x, y in r] for r in rings(mask) if len(r) > 5]
                    rr, cc = np.nonzero(mask)
                    zd.update(x=int(p.px + cc.min() * CELL), y=int(p.py + rr.min() * CELL),
                              w=int((cc.max() - cc.min() + 1) * CELL), h=int((rr.max() - rr.min() + 1) * CELL), poly=poly)
                    # label on the cell deepest inside the zone
                    depth, cur = np.zeros(mask.shape, int), mask.copy()
                    while cur.any():
                        depth += cur
                        q = np.pad(cur, 1)
                        cur = q[1:-1, 1:-1] & q[:-2, 1:-1] & q[2:, 1:-1] & q[1:-1, :-2] & q[1:-1, 2:]
                    r, c = np.unravel_index(depth.argmax(), depth.shape)
                    zd["labelAt"] = [int(p.px + (c + 0.5) * CELL), int(p.py + (r + 0.5) * CELL)]
                e = enc.get(z.id)
                zd["hasEncounters"] = bool(e)
                zd["encounters"] = e or {}
                seen.add(z.id)
                zones.append(zd)
                lx, ly = zd.get("labelAt") or (p.px + p.w // 2, p.py - 34 if lid == "dungeons" else p.py + p.h // 2)
                names.append(dict(id=z.id, name=zd["name"], x=lx, y=ly, small=z.id.startswith(("r", "d0301")) or lid == "dungeons" and p.w < 1000))
        out.append(dict(id=lid, name=info["name"], width=img.width, height=img.height, zones=zones, places=names, farZoom=-1.6, pillZoom=-2.1, maxZoom=1.5,
                        bg="#%02x%02x%02x" % info["bg"]))
    lost = [z for z in enc if z not in seen]
    return out, lost


def spread():
    """Markers sharing one door fan out around it."""
    at = defaultdict(list)
    for m in MARKERS:
        at[m["layer"], m["x"], m["y"]].append(m)
    for (_, x, y), L in at.items():
        if len(L) < 2:
            continue
        n, rad = len(L), 34 if len(L) < 7 else 52
        for k, m in enumerate(L):
            a = 2 * math.pi * k / n - math.pi / 2
            m["x"], m["y"] = round(x + rad * math.cos(a)), round(y + rad * math.sin(a))


def main():
    ev = G.events()
    items()
    done = trainers()
    statics()
    den = dens()
    npcs(ev)
    places()
    spread()
    enc = encounters()
    L, lost = layers(enc)
    size = {q["id"]: (q["width"], q["height"]) for q in L}
    outside = [m["id"] for m in MARKERS if not (0 <= m["x"] <= size[m["layer"]][0] and 0 <= m["y"] <= size[m["layer"]][1])]
    for m in MARKERS:
        m.pop("_door")
        m["x"], m["y"] = min(max(m["x"], 0), size[m["layer"]][0]), min(max(m["y"], 0), size[m["layer"]][1])
    dex = json.loads((ROOT / "assets/data/sword/dex.js").read_text().split(".dex = ", 1)[1].rstrip().rstrip(";"))
    names = {s["name"]: s["types"] for s in (dex["species"].values() if isinstance(dex["species"], dict) else dex["species"])}
    used = {p["species"] for m in MARKERS for t in [m] + m.get("variants", []) for p in t.get("party", [])} \
        | {m["species"] for m in MARKERS if "species" in m} | {r[0] for t in den for r in t} \
        | {s["species"] for e in enc.values() for v in e[VER].values() for s in v}
    jumps = []
    for q in L:
        for pl in q["places"]:
            if re.match(r"[tc]\d{4}$", pl["id"]) and pl["id"] not in ("c0306", "c0102"):
                jumps.append(dict(name=pl["name"], layer=q["id"], x=pl["x"], y=pl["y"]))
    order = ["Postwick", "Wedgehurst", "Motostoke", "Turffield", "Hulbury", "Hammerlocke", "Stow-on-Side", "Ballonlea", "Circhester", "Spikemuth", "Wyndon"]
    jumps.sort(key=lambda j: order.index(j["name"]))
    for lid, name in (("wildarea", "Wild Area"), ("isle", "Isle of Armor"), ("tundra", "Crown Tundra")):
        q = next(q for q in L if q["id"] == lid)
        jumps.append(dict(name=name, layer=lid, x=q["width"] // 2, y=q["height"] // 2))
    norm = lambda s: re.sub(r"[^a-z0-9♀♂]", "", s.lower())  # noqa: E731
    icons = {}
    for i, n in enumerate(ITEMS):
        if n and icon(i):
            icons.setdefault(norm(item(i)), icon(i))
            icons.setdefault(norm(n), icon(i))
    data = dict(meta=dict(id="sword", game="Pokémon Sword", short="Sword", region="Galar", source="Pokémon Sword 1.3.2 game data",
                          versions=[VER], generatedAt=datetime.now().strftime("%Y-%m-%d %H:%M:%S"), totalLayers=len(L),
                          totalMarkers=len(MARKERS), spriteBase="assets/sprites/sword/"),
                layers=L, markers=MARKERS, dens=den, quickJumps=jumps, itemIcons=icons,
                speciesTypes={s: names[s] for s in sorted(used) if s in names})
    OUT.write_text('window.GAME_DATA = window.GAME_DATA || {};\nwindow.GAME_DATA["sword"] = window.GAME_DATA["sword"] || {};\n'
                   'window.GAME_DATA["sword"].map = ' + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(Counter((m["category"], m.get("sub")) for m in MARKERS))
    print("size", OUT.stat().st_size, "markers", len(MARKERS), "dens tables", len(den), "zones", sum(len(q["zones"]) for q in L))
    print("MISSED", MISSED[:20], len(MISSED))
    print("outside the picture", len(outside), outside[:10])
    print("encounter zones not drawn", lost)
    print("species without dex entry", sorted(s for s in used if s not in names))
    placed_ids = {i for i in done}
    left = [f"{i}:{G.TRAINER_LABEL[i]}" for i in range(1, 437) if i not in placed_ids and G.trainer(i)["party"] and not G.is_dummy(G.trainer(i))]
    print("trainers left out", len(left), left[:150])


if __name__ == "__main__":
    main()
