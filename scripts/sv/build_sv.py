#!/usr/bin/env python3
"""Build the Pokémon Scarlet site data from the decoded inputs in .repo/scarlet.

Inputs (.repo/scarlet, not in git):
  map.json, dex.json      markers, areas, encounters and Pokédex, decoded from the game's own tables
  item_icons.json         item name -> item id, for held items that have no marker of their own
  icons/pokemon/*.webp    named <internal species id>_<form>
  icons/items/*.webp      named <item id>
  <layer>.png             the game's own map images

Outputs: assets/data/sv/{map,dex}.js and assets/sprites/sv/.
Run scripts/finalize_data.py sv afterwards to cut the map tiles.

Usage: .venv/bin/python scripts/sv/build_sv.py
"""

import datetime
import json
import shutil
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from finalize_data import norm, write_js  # noqa: E402

SRC = ROOT / ".repo" / "scarlet"
OUT = ROOT / "assets" / "data" / "sv"
SPRITES = ROOT / "assets" / "sprites" / "sv"
TOWNS = ["Mesagoza", "Cabo Poco", "Los Platos", "Cortondo", "Artazon", "Levincia", "Cascarrafa", "Porto Marinada",
         "Medali", "Zapapico", "Montenevera", "Alfornada", "Mossui Town", "Kitakami Hall", "Loyalty Plaza",
         "Central Plaza", "Savanna Plaza", "Coastal Plaza", "Canyon Plaza", "Polar Plaza"]


def sync(kind, keep, trim=False):
    """Copy the icons that are used (cut to a square around the drawing if trim) and remove the rest."""
    out = SPRITES / kind
    out.mkdir(parents=True, exist_ok=True)
    for name in keep:
        if not trim:
            shutil.copyfile(SRC / "icons" / kind / name, out / name)
            continue
        im = Image.open(SRC / "icons" / kind / name).convert("RGBA")
        x0, y0, x1, y1 = im.getchannel("A").point(lambda a: 255 if a > 16 else 0).getbbox()
        side = max(x1 - x0, y1 - y0)
        sq = Image.new("RGBA", (side, side))
        sq.paste(im.crop((x0, y0, x1, y1)), ((side - (x1 - x0)) // 2, (side - (y1 - y0)) // 2))
        sq.save(out / name, quality=90, method=4)
    for p in out.glob("*.webp"):
        if p.name not in keep:
            p.unlink()


FORM_PREVO = {
    "Alolan Ninetales": "Alolan Vulpix",
    "Alolan Golem": "Alolan Graveler",
    "Overqwil": "Hisuian Qwilfish",
    "Basculegion": "Basculin (White-Striped Form)",
}


def main():
    m = json.loads((SRC / "map.json").read_text(encoding="utf-8"))
    dex = json.loads((SRC / "dex.json").read_text(encoding="utf-8"))
    ids = json.loads((SRC / "item_icons.json").read_text(encoding="utf-8"))

    # Regional numbers of the two DLC dexes are stored as [number, group].
    for s in dex["species"]:
        nos = {r: n[0] if isinstance(n, list) else n for r, n in s.get("dexNo", {}).items()}
        s["dexNo"] = {r: n for r, n in nos.items() if n}

    # Regional and special forms that evolve from their own form, not from the standard one.
    for s in dex["species"]:
        s["prevo"] = FORM_PREVO.get(s["name"], s.get("prevo"))

    species = {s["name"] for s in dex["species"]}
    used = {mon["species"] for k in m["markers"] for mon in k.get("party", [])}
    used |= {k["species"] for k in m["markers"] if k.get("species")}
    used |= {s["species"] for L in m["layers"] for z in L["zones"]
             for t in z["encounters"].values() for rows in t.values() for s in rows}
    assert not used - species, f"not in the Pokédex: {sorted(used - species)}"

    old = {}
    if (OUT / "map.js").exists():
        from finalize_data import load_js
        old = {L["id"]: L.get("tiles") for L in load_js(OUT / "map.js", "map")["layers"]}
    for L in m["layers"]:
        # Dots instead of icons until zoomed in: these maps hold thousands of markers.
        L["farZoom"] = -1.6
        L["maxZoom"] = 1.5
        # The sea around the map: fills the page behind it and the unused part of the edge tiles.
        im = Image.open(SRC / f"{L['id']}.png").convert("RGB")
        L["bg"] = "#%02x%02x%02x" % im.getpixel((20, 20))
        for p in L["places"]:
            p["town"] = p["name"] in TOWNS
        if old.get(L["id"]):
            L["tiles"] = old[L["id"]]

    places = {p["name"]: (L["id"], p) for L in m["layers"] for p in L["places"]}
    m["quickJumps"] = [{"name": t, "layer": places[t][0], "x": places[t][1]["x"], "y": places[t][1]["y"]} for t in TOWNS]
    m["itemIcons"] = {norm(n): f"assets/sprites/sv/items/{i}.webp" for n, i in ids.items()}
    m["speciesTypes"] = {s["name"]: s["types"] for s in dex["species"]}
    m["meta"].update(generatedAt=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"), totalLayers=len(m["layers"]),
                     totalMarkers=len(m["markers"]), spriteBase="assets/sprites/sv/")

    icons = {Path(k["icon"]).name for k in m["markers"] if "/items/" in k.get("icon", "")}
    icons |= {Path(s["icon"]).name for k in m["markers"] for s in k.get("shop", []) if s.get("icon")}
    icons |= {Path(p).name for p in m["itemIcons"].values()}
    sync("items", icons)
    sync("pokemon", {f"{s['spriteKey']}.webp" for s in dex["species"]}, trim=True)

    OUT.mkdir(parents=True, exist_ok=True)
    write_js(OUT / "map.js", "sv", "map", m)
    write_js(OUT / "dex.js", "sv", "dex", dex)
    print(f"sv: {len(m['markers'])} markers, {len(dex['species'])} species, {len(icons)} item icons")


if __name__ == "__main__":
    main()
