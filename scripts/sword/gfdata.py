"""Readers for the Pokemon Sword data formats used by the PokeAtlas builders (GFLXPACK, AHTB, FlatBuffers)."""

import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
BIN = ROOT / ".repo" / "sword" / "romfs" / "bin"
sys.path.insert(0, str(ROOT / "scripts" / "lgpe"))
from render_engine import _fnv1a_64 as fnv, decode_bntx, read_gfpak  # noqa: E402,F401


def u(d, f, o):
    return struct.unpack_from("<" + f, d, o)[0]


def fld(d, t, i):
    """Offset of field i of the table at t, or 0 when absent."""
    v = t - u(d, "i", t)
    s = 4 + 2 * i
    return t + u(d, "H", v + s) if s < u(d, "H", v) and u(d, "H", v + s) else 0


def tab(d, t, i):
    p = fld(d, t, i)
    return p + u(d, "I", p) if p else 0


def vec(d, t, i):
    """Offsets of the tables in a vector-of-tables field."""
    p = tab(d, t, i)
    return [p + 4 + 4 * k + u(d, "I", p + 4 + 4 * k) for k in range(u(d, "I", p))] if p else []


def nums(d, t, i, f):
    p = tab(d, t, i)
    return list(struct.unpack_from("<%d%s" % (u(d, "I", p), f), d, p + 4)) if p else []


def val(d, t, i, f, z=0):
    p = fld(d, t, i)
    return u(d, f, p) if p else z


def string(d, t, i):
    p = tab(d, t, i)
    return d[p + 4 : p + 4 + u(d, "I", p)].decode("utf-8", "replace") if p else ""


def ahtb(d):
    n = u(d, "I", 4)
    o, r = 8, {}
    for _ in range(n):
        h, ln = u(d, "Q", o), u(d, "H", o + 8)
        r[h] = d[o + 10 : o + 10 + ln].rstrip(b"\0").decode()
        o += 10 + ln
    return r


def pak(path):
    """GFLXPACK -> {fnv1a64(file name): bytes}, using the per-folder name tables."""
    d = Path(path).read_bytes()
    folders = u(d, "I", 20)
    files, r = read_gfpak(path), {}
    for k in range(folders):
        q = u(d, "Q", 40 + 8 * k)
        for j in range(u(d, "I", q + 8)):
            h, i = struct.unpack_from("<QI", d, q + 16 + 16 * j)
            r[h] = files[i]
    return r


def transform(d, t):
    """PlacementZoneMetaTripleXYZ -> (x,y,z, rx,ry,rz, sx,sy,sz, name hash)."""
    v = [val(d, t, i, "f", 1.0 if i > 5 else 0.0) for i in range(9)]
    return (*v, val(d, t, 9, "Q"))
