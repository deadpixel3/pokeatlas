#!/usr/bin/env python3
"""Paste the rendered panels into one image per map layer: .repo/sword/layers/<layer>.png"""

import sys

from PIL import Image

import layout
from render_maps import OUT, ROOT

LAYERS = ROOT / ".repo/sword/layers"


def size(layer):
    q = [p for p in layout.panels() if p.layer == layer]
    return max(p.px + p.w for p in q), max(p.py + p.h for p in q)


if __name__ == "__main__":
    LAYERS.mkdir(parents=True, exist_ok=True)
    Image.MAX_IMAGE_PIXELS = None
    for lid, L in layout.LAYERS.items():
        if sys.argv[1:] and lid not in sys.argv[1:]:
            continue
        im = Image.new("RGB", size(lid), L["bg"])
        for p in layout.panels():
            if p.layer == lid:
                q = Image.open(OUT / f"{p.id}.png")
                im.paste(q.convert("RGB"), (p.px, p.py), q.getchannel("A"))
        im.save(LAYERS / f"{lid}.png", compress_level=1)
        print(lid, im.size, flush=True)
