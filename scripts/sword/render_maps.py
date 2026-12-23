"""Renders the map panels to .repo/sword/render/<panel>.png (cached; pass panel ids to redo some)."""

import re
import sys

import numpy as np
from PIL import Image

import layout
from gfdata import ROOT
from sword_render import Renderer

OUT = ROOT / ".repo/sword/render"
SS = 2  # supersampling
STRIP = 1536  # final rows per pass, to keep memory low


_SKIP = re.compile(r"mountain01|room_outside|dome\d|domeani|farleaves|fartree|light\w*_tp|_tp\w*light|shaft")
CEIL = {"a_1001": 700, "a_0701": 1700}  # outdoor areas with a roof or canopy over them


def skip(bone, mat):
    return bool(_SKIP.search(mat))


def render(p, ss=SS, shrink=1.0):
    """RGBA image of a panel."""
    s, w, h = p.scale * shrink, max(1, int(p.w * shrink)), max(1, int(p.h * shrink))
    rows = []
    for y in range(0, h, STRIP):
        n, r = min(STRIP, h - y), Renderer()
        r.begin(w * ss, n * ss, p.box[0], p.box[1] + y / s, s * ss)
        r.area(p.area, skip=skip, models=p.models, ceil=p.ceil or CEIL.get(p.area),
               open_top=p.layer == "dungeons" and bool(p.zone_ids))
        c = r.canvas.reshape(n, ss, w, ss, 4).astype(np.uint16)
        a = c[..., 3:] > 0
        k = a.sum((1, 3))
        rgb = (c[..., :3] * a).sum((1, 3)) // np.maximum(k, 1)
        rows.append(np.concatenate([rgb, k * 255 // (ss * ss)], 2).astype(np.uint8))
    return Image.fromarray(np.concatenate(rows)), r.missing


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    want = sys.argv[1:]
    for p in layout.panels():
        if p.id in want or not want:
            im, miss = render(p)
            im.save(OUT / f"{p.id}.png", compress_level=1)
            print(p.id, im.size, "missing", miss, flush=True)
