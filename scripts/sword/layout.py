"""Where every area is drawn: layers, panels, and world-to-pixel conversion."""

import numpy as np

import world as W

TILT = 0.55  # same tilt as sword_render
PAD = 2200
GALAR, WILD, DUNGEON = 0.11, 0.10, 0.16  # pixels per world unit

LAYERS = {
    "galar": dict(name="Galar (Towns & Routes)", bg=(38, 52, 48)),
    "wildarea": dict(name="Wild Area", bg=(38, 52, 48)),
    "isle": dict(name="Isle of Armor (DLC)", bg=(69, 148, 214)),
    "tundra": dict(name="Crown Tundra (DLC)", bg=(69, 148, 214)),
    "dungeons": dict(name="Caves, Gyms & Interiors", bg=(24, 27, 34)),
}

# caves that lie under the outdoor terrain: (panel id, area, model numbers, zone ids, height to cut at)
CAVES = [
    ("wr0210", "a_wr0201", ("06", "01", "02"), ("wr0210",), 900),
    ("wr0205", "a_wr0201", ("30", "00", "01", "02"), ("wr0205",), 2300),
    ("wr0207", "a_wr0201", ("31", "00", "01", "03"), ("wr0207",), 1000),
    ("wr0307", "a_wr0301", ("30",), ("wr0307", "wr0307_camlimit"), 13500),
    ("wr0311", "a_wr0301", ("31",), ("wr0311",), 3000),
    ("wr0322", "a_wr0301", ("32",), ("wr0322",), 2600),
]
_HIDE = ("30", "31", "32")  # not drawn outdoors

# indoor panels: area -> (padding, height above which geometry is cut away)
INDOOR = {
    "a_d0101": (2200, None), "a_d0102": (2600, None), "a_d0201": (1500, None), "a_d0302": (1500, None),
    "a_d0401": (1800, None), "a_d0501": (1200, None), "a_d0602": (3000, None), "a_d0701": (1500, None),
    "a_d0801": (1300, None), "a_d0802": (1300, None), "a_d0803": (1300, None), "a_d0811": (1300, None), "a_d0901": (1000, None),
    "a_t0301_g0102": (1500, 700), "a_t0401_g0102": (1500, 1500), "a_c0101_g0102": (1200, 700),
    "a_t0501_g0102": (1500, 3300), "a_t0601_g0104": (900, 500), "a_t0701_g0102": (1500, 1500),
    "a_c0201_g0102": (700, None), "a_c0301_i0201": (900, None), "a_pl0101": (1200, None), "a_wr0201_i0101": (700, None),
    "a_wr0201_i0201": (500, None), "a_wr0201_i0202": (500, None), "a_wr0201_i0203": (500, None), "a_wr0201_i0204": (500, None),
    "a_wr0201_i0205": (500, None), "a_wr0201_i0301": (500, None), "a_wr0201_i0302": (500, None), "a_wr0201_i0303": (500, None),
    "a_wr0201_i0304": (500, None), "a_wr0201_i0305": (500, None),
}

# main Galar areas: top-left corner of each panel in kilo-units, chosen so linked exits face each other
GALAR_AT = {
    "a_1101": (20, 0), "a_1106": (54, 3), "a_1201": (30, 25.5), "a_0901": (54, 16), "a_1001": (57.5, 70),
    "a_0802": (43, 41), "a_0801": (58.5, 57.5), "a_0501": (27, 57), "a_0601": (1, 54.5), "a_0701": (14, 41),
    "a_0301": (1, 75), "a_0401": (46, 76.5), "a_0201": (1, 93), "a_0101": (54, 92),
}


def proj(p):
    return p[0], p[2] - TILT * p[1]


def bounds(area, zone_ids=None, skip=(), pad=PAD, kinds=W.SOLID):
    q = [proj(o.pos) for z in W.zones(area) if (zone_ids is None or z.id in zone_ids) and z.id not in skip
         for k in kinds for o in z.all(k) if W.placed(o)]
    a = np.array(q)
    return (*(a.min(0) - pad), *(a.max(0) + pad))


class Panel:
    """A rectangle of one area drawn at (px, py) of a layer. box is in projected world units."""

    def __init__(self, pid, layer, area, box, at, scale, models=None, zone_ids=None, skip=(), ceil=None):
        self.ceil = ceil
        self.id, self.layer, self.area, self.box, self.scale = pid, layer, area, box, scale
        self.px, self.py = at
        self.models, self.zone_ids, self.skip = models, zone_ids, skip
        self.w, self.h = int((box[2] - box[0]) * scale), int((box[3] - box[1]) * scale)

    def has(self, zone):
        return zone.area == self.area and (zone.id in self.zone_ids if self.zone_ids else zone.id not in self.skip)

    def pixel(self, pos):
        x, y = proj(pos)
        return self.px + (x - self.box[0]) * self.scale, self.py + (y - self.box[1]) * self.scale


def outdoor():
    out = [Panel(a[2:], "galar", a, bounds(a), (int(x * 1000 * GALAR), int(z * 1000 * GALAR)), GALAR)
           for a, (x, z) in GALAR_AT.items()]
    for a, layer in (("a_wr0101", "wildarea"), ("a_wr0201", "isle"), ("a_wr0301", "tundra")):
        cz = tuple(z for _, ca, _, zs, _ in CAVES if ca == a for z in zs)
        out.append(Panel(a[2:], layer, a, bounds(a, skip=cz), (0, 0), WILD, models=None if a == "a_wr0101" else lambda s: s.split("_")[2] not in _HIDE, skip=cz))
    return out


def indoor(width=9000, gap=130, label=60):
    """Caves, gyms and rooms packed in rows; `label` leaves room for the name above each."""
    todo = [(pid, a, bounds(a, zs, pad=1500), c, (lambda s, m=ms: s.split("_")[2] in m), zs) for pid, a, ms, zs, c in CAVES]
    for a, (pad, ceil) in INDOOR.items():
        todo.append((a[2:], a, bounds(a, pad=pad, kinds=W.SOLID + ("npc",)), ceil, None, None))
    todo.sort(key=lambda t: -(t[2][3] - t[2][1]))
    out, x, y, rowh = [], gap, gap + label, 0
    for pid, a, box, ceil, models, zs in todo:
        p = Panel(pid, "dungeons", a, box, (0, 0), DUNGEON, models=models, zone_ids=zs, ceil=ceil)
        if x + p.w + gap > width:
            x, y, rowh = gap, y + rowh + gap + label, 0
        p.px, p.py = x, y
        x, rowh = x + p.w + gap, max(rowh, p.h)
        out.append(p)
    return out


def panels():
    return outdoor() + indoor()


if __name__ == "__main__":
    P = panels()
    for L in LAYERS:
        q = [p for p in P if p.layer == L]
        if q:
            print(L, max(p.px + p.w for p in q), max(p.py + p.h for p in q))
        for i, a in enumerate(q):
            for b in q[i + 1:]:
                ox, oy = min(a.px + a.w, b.px + b.w) - max(a.px, b.px), min(a.py + a.h, b.py + b.h) - max(a.py, b.py)
                if ox > 0 and oy > 0:
                    print("  overlap", a.id, b.id, ox, oy)
