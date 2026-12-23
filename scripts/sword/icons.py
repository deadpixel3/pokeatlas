#!/usr/bin/env python3
"""Export Sword's own Pokémon and item icons as small lossless WebP files.

Output: assets/sprites/sword/pokemon/<national>_<form>.webp, assets/sprites/sword/items/<item id>.webp
"""

import struct
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

from gfdata import BIN, decode_bntx, u
from mons import FORMS, SPECIES
from render_engine import _deswizzle_tegra

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "assets" / "sprites" / "sword"
PERSONAL = (BIN / "pml" / "personal" / "personal_total.bin").read_bytes()
REC = 0xB0
POKE = BIN / "appli" / "icon_pokemon"
ITEM = BIN / "appli" / "icon_item"


def bc1_alpha(d):
    """The see-through pixels of a BC1 icon, which decode_bntx returns as solid black."""
    brti = u(d, "Q", u(d, "Q", 0x28))
    tile = struct.unpack_from("<H", d, brti + 0x12)[0]
    fmt = u(d, "I", brti + 0x1C)
    w, h = struct.unpack_from("<II", d, brti + 0x24)
    if fmt >> 8 & 0xFF != 0x1A:
        return None
    raw = d[u(d, "Q", u(d, "Q", brti + 0x70)):]
    lin = _deswizzle_tegra(w, h, 4, 4, 8, tile, u(d, "I", brti + 0x34) & 7, raw)
    a = np.full((h, w), 255, np.uint8)
    for i in range(0, (w // 4) * (h // 4)):
        c0, c1, bits = struct.unpack_from("<HHI", lin, i * 8)
        if c0 <= c1:
            y, x = divmod(i, w // 4)
            for k in range(16):
                if bits >> (2 * k) & 3 == 3:
                    a[y * 4 + k // 4, x * 4 + k % 4] = 0
    return a


def load(path):
    d = path.read_bytes()
    px = next(iter(decode_bntx(d).values())).copy()
    a = bc1_alpha(d)
    if a is not None:
        px[..., 3] = a
        px[a == 0] = 0
    # The art is drawn at half size and doubled: keep the original pixels.
    half = px[::2, ::2]
    if (np.repeat(np.repeat(half, 2, 0), 2, 1) == px).all():
        px = half
    return Image.fromarray(px)


def square(im, least):
    im = im.crop(im.getbbox())
    s = max(im.width, im.height, least)
    out = Image.new("RGBA", (s, s))
    out.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    return out


def poke_file(nat, form):
    model = u(PERSONAL, "H", nat * REC + 0x4C)
    for f in dict.fromkeys((form, 0)):
        for sex in "nsmf":
            p = POKE / f"poke_icon_{model:04d}_{f:02d}{sex}_n.bntx"
            if p.exists():
                return p, f == form
    return None, False


def main():
    todo, fallback = [], []
    for nat in range(1, len(SPECIES)):
        if not PERSONAL[nat * REC + 0x21] & 0x40:
            continue
        for form in [0] + [f for n, f in FORMS if n == nat]:
            p, own = poke_file(nat, form)
            if not p:
                raise SystemExit(f"no icon for {nat} {SPECIES[nat]}")
            if not own:
                fallback.append((nat, form))
            todo.append((p, OUT / "pokemon" / f"{nat}_{form}.webp", 40))
    for p in sorted(ITEM.glob("item_[0-9]*.bntx")):
        todo.append((p, OUT / "items" / f"{int(p.stem[5:])}.webp", 0))
    for d in ("pokemon", "items"):
        (OUT / d).mkdir(parents=True, exist_ok=True)

    def one(t):
        src, dst, least = t
        im = load(src)
        if im.getbbox():
            (square(im, least) if least else im).save(dst, "WEBP", lossless=True, method=6)

    with ThreadPoolExecutor(4) as ex:
        list(ex.map(one, todo))
    print(len(todo), "icons; forms drawn as their base form:", fallback)


if __name__ == "__main__":
    main()
