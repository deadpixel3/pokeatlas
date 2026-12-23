"""Placement data: areas, zones, and the position of every placed object, with hashes turned into names."""

import re

from gfdata import BIN, ROOT, ahtb, fld, fnv, nums, pak, string, tab, transform, u, val, vec

KINDS = dict(unit=1, critter=2, warp=3, item=6, trigger=7, trainer=8, fly=11, pc=12, npc_script=13, npc=16, fishing=18,
             hidden=19, symbol=20, nest=21, berry=22, ladder=23, popup=24, static=26)
# tables wrapping the transform, per kind
_DEPTH = dict(unit=1, critter=2, warp=1, item=1, trigger=1, trainer=2, fly=1, pc=1, npc_script=1, npc=2, fishing=1,
              hidden=1, symbol=1, nest=2, berry=2, ladder=1, popup=1, static=1)

_P = pak(BIN / "archive/field/resident/placement.gfpak")
AREA, ZONE, OBJ = (ahtb(_P[fnv(k + "NameHashTable.tbl")]) for k in ("Area", "Zone", "Object"))
# zone hash -> location name (pkNX documentation of the encounter tables)
ZONE_LABEL = {int(a, 16): b for a, b in re.findall(
    r'0x([0-9A-Fa-f]{16}),\s*"([^"]+)"', (ROOT / ".repo/pkNX/pkNX.Game/Misc/SWSHInfo.cs").read_text())}


class Obj:
    """One placed object: .d buffer, .t holder table, .m table that carries the fields, .pos, .rot, .scale, .hash."""

    __slots__ = ("d", "t", "m", "pos", "rot", "scale", "hash", "kind")

    def __init__(self, d, t, kind):
        self.d, self.t, self.kind = d, t, kind
        m = t
        for _ in range(_DEPTH[kind]):
            m = tab(d, m, 0)
        self.m = m
        v = transform(d, tab(d, m, 0))
        self.pos, self.rot, self.scale, self.hash = v[:3], v[3:6], v[6:9], v[9]


class Zone:
    def __init__(self, area, d, t):
        self.area, self.d, self.t = area, d, t
        self.hash = val(d, tab(d, t, 0), 1, "Q")
        self.id = ZONE.get(self.hash, "z_%x" % self.hash)[2:]
        self.label = ZONE_LABEL.get(self.hash, "")

    def all(self, kind):
        return [Obj(self.d, t, kind) for t in vec(self.d, self.t, KINDS[kind])]


def zones(area):
    d = _P.get(fnv(area + ".bin"))
    return [Zone(area, d, t) for t in vec(d, u(d, "I", 0), 0)] if d else []


AREAS = sorted(a for a in AREA.values() if fnv(a + ".bin") in _P)


def placed(o):
    """False for objects parked off the map until a script moves them."""
    x, y, z = o.pos
    return not (x == z == 100000 or y <= -9999 or x == z == 0)


SOLID = ("warp", "item", "trainer", "fly", "hidden", "symbol", "nest", "berry", "fishing", "static")
