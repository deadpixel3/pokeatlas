"""Decodes the Sword game tables the map needs: trainers, wild encounters, raid dens, fixed Pokemon, gifts, trades, shops."""

import re
from bisect import bisect
from collections import defaultdict

import world as W
from gfdata import BIN, ROOT, ahtb, fnv, nums, pak, string, u, val, vec
from mons import ITEMS, MOVES, NATURES, TEXT, _d as ITEM_DAT, item, labels, mon, text


# ---------- trainers ----------
_T = BIN / "trainer"
TRAINER_NAME = [s.replace("’", "'") for s in text(TEXT / "trname.dat")]
TRAINER_CLASS = [s.replace("’", "'") for s in text(TEXT / "trtype.dat")]
_IDS = ahtb((_T / "trainer_id_hash_table.tbl").read_bytes())
TRAINER_ID = {h: i for i, h in enumerate(_IDS)}
TRAINER_LABEL = {i: n[5:] for i, n in enumerate(_IDS.values())}


def _find(folder, stem):
    hit = [p for p in _T.rglob(f"{stem}.bin")]
    return hit[0].read_bytes()


def trainer(i):
    """{name, cls, title, party, double} for one trainer id."""
    d, p = _find("trainer_data", f"trainer_data_{i:03d}"), _find("trainer_poke", f"trainer_poke_{i:03d}")
    party = []
    for o in range(0, len(p) - 31, 32):
        sp, form, held = u(p, "H", o + 12), u(p, "H", o + 14), u(p, "H", o + 16)
        if not sp:
            continue
        e = {"species": mon(sp, form), "level": u(p, "H", o + 10),
             "moves": [MOVES[m] for m in (u(p, "H", o + 18 + 2 * k) for k in range(4)) if m]}
        if held:
            e["item"] = item(held)
        if p[o + 9]:
            e["gmax"] = True
        party.append(e)
    cls = TRAINER_CLASS[u(d, "H", 0)]
    name = TRAINER_NAME[i]
    return {"name": name, "cls": cls, "title": f"{cls} {name}".strip(), "party": party, "double": d[2] == 1, "count": d[3]}


def is_dummy(t):
    return len(t["party"]) == 1 and t["party"][0]["species"] == "Skwovet" and t["party"][0]["level"] == 5


# ---------- wild encounters ----------
WEATHER = ["Normal", "Overcast", "Raining", "Thunderstorm", "Intense sun", "Snowing", "Snowstorm", "Sandstorm", "Fog",
           "Shaking trees", "Fishing"]
_DT = pak(BIN / "archive/field/resident/data_table.gfpak")


def encounter_tables(name):
    """ZoneID -> {weather: (min, max, [(species, form, probability)])}"""
    d = _DT[fnv(name)]
    out = {}
    for t in vec(d, u(d, "I", 0), 1):
        sub = {}
        for k, s in enumerate(vec(d, t, 1)):
            slots = [(val(d, x, 1, "i"), val(d, x, 2, "B"), val(d, x, 0, "B")) for x in vec(d, s, 2)]
            slots = [x for x in slots if x[0] and x[2]]
            if slots:
                sub[WEATHER[k]] = (val(d, s, 0, "B"), val(d, s, 1, "B"), slots)
        out[val(d, t, 0, "Q")] = sub
    return out


VISIBLE, HIDDEN = encounter_tables("encount_symbol_k.bin"), encounter_tables("encount_k.bin")

# ---------- raid dens ----------


def _dens():
    d = _DT[fnv("nest_hole_encount.bin")]
    out = {}
    for t in vec(d, u(d, "I", 0), 0):
        if val(d, t, 1, "I") != 1:  # 1 = Sword
            continue
        out[val(d, t, 0, "Q")] = [dict(species=mon(val(d, e, 1, "i"), val(d, e, 2, "i")), gmax=bool(val(d, e, 5, "B")),
                                       odds=nums(d, e, 8, "I")) for e in vec(d, t, 2) if val(d, e, 1, "i")]
    return out


DENS = _dens()

# ---------- fixed, gift and traded Pokemon ----------


def _statics():
    d = (BIN / "script_event_data/event_encount_data.bin").read_bytes()
    return {val(d, t, 11, "Q"): dict(species=mon(val(d, t, 17, "i"), val(d, t, 6, "B")), level=val(d, t, 15, "B"),
                                    gmax=bool(val(d, t, 13, "B")), item=val(d, t, 14, "i"))
            for t in vec(d, u(d, "I", 0), 0)}


STATIC = _statics()


def _trades():
    d = (BIN / "script_event_data/field_trade.bin").read_bytes()
    return [dict(species=mon(val(d, t, 8, "i"), val(d, t, 0, "B")), level=val(d, t, 7, "B"),
                 want=mon(val(d, t, 18, "i"), val(d, t, 17, "B")), item=val(d, t, 6, "i")) for t in vec(d, u(d, "I", 0), 0)]


TRADES = _trades()

# ---------- shops ----------


def price(i):
    e = u(ITEM_DAT, "I", 0x40) + u(ITEM_DAT, "H", 0x44 + 2 * i) * 0x30
    return dict(money=u(ITEM_DAT, "I", e), watts=u(ITEM_DAT, "H", e + 4), points=u(ITEM_DAT, "H", e + 8))


def _shops():
    names = {}
    for p in (ROOT / ".repo/pkNX").rglob("ShopInventory.cs"):
        names.update({int(a, 16): n for a, n in re.findall(r'0x([0-9A-Fa-f]+),?\s*"([^"]+)"', p.read_text())})
    d = (BIN / "appli/shop/bin/shop_data.bin").read_bytes()
    r = u(d, "I", 0)
    out = {}
    for t in vec(d, r, 0):
        h = val(d, t, 0, "Q")
        out[names.get(h, "%x" % h)] = [nums(d, vec_one(d, t), 0, "i")]
    for t in vec(d, r, 1):
        h = val(d, t, 0, "Q")
        out[names.get(h, "%x" % h)] = [nums(d, x, 0, "i") for x in vec(d, t, 1)]
    return out


def vec_one(d, t):
    from gfdata import tab
    return tab(d, t, 1)


SHOPS = _shops()

# ---------- which event script each placed object runs ----------


def events():
    """script name -> [(zone id, object)]"""
    d = (BIN / "script/param/script_id/script_id_record.bin").read_bytes()
    known = {val(d, t, 0, "Q"): string(d, t, 1).split("/")[-1][:-4] for t in vec(d, u(d, "I", 0), 0)}
    out = defaultdict(list)
    for a in W.AREAS:
        b = W._P[fnv(a + ".bin")]
        rows = [(o.m, z.id, o) for z in W.zones(a) for k in W.KINDS if k not in ("ladder", "popup", "critter") for o in z.all(k)]
        rows.sort(key=lambda r: r[0])
        starts = [r[0] for r in rows]
        for off in range(0, len(b) - 7, 4):
            q = u(b, "Q", off)
            if q in known:
                i = bisect(starts, off) - 1
                if i >= 0 and W.placed(rows[i][2]):
                    out[known[q]].append(rows[i][1:] + (q,))
    return out


if __name__ == "__main__":
    from collections import Counter
    print(Counter(u(_find("", f"trainer_data_{i:03d}"), "H", 2) for i in range(1, 437)))
    t = trainer(321)
    print(t["title"], t["double"], t["party"][:2])
    print(len(VISIBLE), len(HIDDEN), len(DENS), len(STATIC), len(TRADES), len(SHOPS))
    print(TRADES[:3], list(DENS.items())[:1])
    print({k: ([len(x) for x in v]) for k, v in SHOPS.items() if " " in k})
    zh = {z.hash: z.id for a in W.AREAS for z in W.zones(a)}
    print("hidden tables on a zone hash", sum(h in zh for h in HIDDEN), "visible", sum(h in zh for h in VISIBLE))
    print([(hex(h), W.ZONE_LABEL.get(h)) for h in list(VISIBLE)[:4]], NATURES[:2], ITEMS[1])
