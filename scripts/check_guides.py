#!/usr/bin/env python3
"""Checks assets/data/<game>/guide.js against that game's map.js and dex.js.

    python3 scripts/check_guides.py            # every game
    python3 scripts/check_guides.py hgss sv    # just these

ERROR lines are broken references (area, link, boss, species, TM) and make the exit code 1.
CHECK lines are claims the map data does not back up (a level, an item): read them, they can be fine.
"""

import json
import re
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "assets/data"
GAMES = ["frlg", "emerald", "hgss", "lgpe", "sword", "sv"]
KINDS = {"warn", "missable", "puzzle", "boss", "tip"}
LINK = re.compile(r"\[\[([^|\]]+)\|(zone|marker|dex):([^\]]+)\]\]")


def norm(s):
    s = (s or "").lower().replace("♀", "f").replace("♂", "m").replace("é", "e")
    return re.sub(r"[^a-z0-9]", "", s)


def load(game, key):
    txt = (DATA / game / f"{key}.js").read_text(encoding="utf-8")
    return json.JSONDecoder().raw_decode(txt.split(f".{key} = ", 1)[1].lstrip())[0]


def in_zone(z, m):
    """Same hit test as PX.inZone in js/util.js."""
    x, y = m["x"], m["y"]
    if m["layer"] != z["layer"] or not (z["x"] <= x <= z["x"] + z["w"] and z["y"] <= y <= z["y"] + z["h"]):
        return False
    if not z.get("poly"):
        return True
    inside = False
    for ring in z["poly"]:
        for i, (xi, yi) in enumerate(ring):
            xj, yj = ring[i - 1]
            if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
                inside = not inside
    return inside


def strings(o):
    if isinstance(o, str):
        yield o
    elif isinstance(o, dict):
        for v in o.values():
            yield from strings(v)
    elif isinstance(o, list):
        for v in o:
            yield from strings(v)


def prose(c):
    """Everything a reader sees in a chapter's text."""
    yield from strings([c.get(k) for k in ("title", "summary", "steps", "tips")])
    for s in c.get("sections") or []:
        yield from strings([s.get("title"), s.get("intro"), s.get("steps"), [[x.get("label"), x.get("text")] for x in s.get("callouts") or []]])
    yield from (r.get("why") or "" for r in c.get("recommended") or [])


def base_item(title):
    t = re.sub(r"^(Inside [^:]+: )?((NPC Gift|Hidden|Gift): )?", "", title)
    return re.sub(r"\s*(×\s*\d+|x\d+|\([^)]*\))$", "", t).strip()


def check(game):
    guide, mp, dex = load(game, "guide"), load(game, "map"), load(game, "dex")
    zones = {}
    for layer in mp["layers"]:
        for z in layer.get("zones") or []:
            zones.setdefault(z["id"], {**z, "layer": layer["id"]})
    markers = {m["id"]: m for m in mp["markers"]}
    species = {norm(p["name"]): p for p in dex["species"]}
    moves = dex.get("moves") or {}
    moves = {norm(m["name"]) for m in (moves.values() if isinstance(moves, dict) else moves) if isinstance(m, dict) and m.get("name")}
    tms = {k: (v if isinstance(v, str) else v.get("move") or v.get("name")) for k, v in (dex.get("tms") or {}).items()} if isinstance(dex.get("tms"), dict) else {}
    names = "|".join(sorted((re.escape(p["name"]) for p in dex["species"]), key=len, reverse=True))
    level = re.compile(rf"\bLv\.? ?(\d+) (?:\*\*)?(?:\[\[)?({names})(?![\w])|\b({names})(?:\*\*)? \((?:about )?Lv\.? ?(\d+)\)")
    errors, checks = [], []
    chapters = guide["chapters"] + guide["postgame"]
    ids = [c["id"] for c in chapters]
    errors += [f"duplicate chapter id {i}" for i in set(ids) if ids.count(i) > 1]
    wanted = {m["availableFrom"] for m in mp["markers"] if m.get("availableFrom")}
    errors += [f"the map refers to a chapter that is gone: {i}" for i in sorted(wanted - set(ids))]

    words = 0
    said = norm(LINK.sub(r"\1", " ".join(t for c in chapters for t in prose(c))))
    told = set()  # items already reported by an earlier chapter
    for c in chapters:
        cid = c["id"]
        text = list(prose(c))
        words += len(" ".join(text).split())
        for a in c.get("areas") or []:
            if a not in zones:
                errors.append(f"{cid}: unknown area {a}")
        here = [zones[a] for a in c.get("areas") or [] if a in zones]
        near = [m for m in mp["markers"] if any(in_zone(z, m) for z in here)]
        if not c.get("steps") and not c.get("sections"):
            errors.append(f"{cid}: no steps")
        for i, s in enumerate(c.get("sections") or []):
            tag = f"{cid} section {i + 1}"
            if not s.get("title") or not s.get("steps"):
                errors.append(f"{tag}: needs a title and steps")
            if s.get("zone") and s["zone"] not in zones:
                errors.append(f"{tag}: unknown zone {s['zone']}")
            if s.get("marker") and s["marker"] not in markers:
                errors.append(f"{tag}: unknown marker {s['marker']}")
            errors += [f"{tag}: unknown callout kind {x.get('kind')}" for x in s.get("callouts") or [] if x.get("kind") not in KINDS]
            errors += [f"{tag}: callout {x.get('label')!r} placed after step {x['after']} of {len(s.get('steps') or [])}" for x in s.get("callouts") or [] if "after" in x and x["after"] not in range(len(s.get("steps") or []))]
        for b in c.get("bosses") or []:
            if not any(m.get("party") and norm(b["name"]) in norm(m["title"]) for m in mp["markers"]):
                errors.append(f"{cid}: no team on the map for boss {b['name']}")
        errors += [f"{cid}: unknown species {r['species']}" for r in c.get("recommended") or [] if norm(r["species"]) not in species]

        known = {(norm(x["species"]), x["level"]) for m in near for p in [m.get("party"), *(v.get("party") for v in (m.get("variants") or []) + (m.get("rematches") or []))] for x in p or []}
        fixed = {(norm(m.get("species")), int(m["level"])) for m in near if m.get("species") and m.get("level")}
        fixed |= {(norm(m.get("species")), int(x)) for m in near if m.get("species") for x in re.findall(r"Lv\.? ?(\d+)", m["title"] + " " + (m.get("details") or ""))}
        wild = [(norm(s["species"]), s["min"], s["max"]) for z in here for t in (z.get("encounters") or {}).values() for q in (t or {}).values() for s in q or []]
        for t in text:
            if "—" in t and game != "lgpe":
                errors.append(f"{cid}: em dash in: {t[:70]}")
            for label, kind, target in LINK.findall(t):
                if (kind == "zone" and target not in zones) or (kind == "marker" and target not in markers) or (kind == "dex" and norm(target) not in species):
                    errors.append(f"{cid}: broken link [[{label}|{kind}:{target}]]")
            if "[[" in LINK.sub("", t) or "]]" in LINK.sub("", t):
                errors.append(f"{cid}: malformed link in: {t[:70]}")
            if t.count("**") % 2:
                errors.append(f"{cid}: unclosed ** in: {t[:70]}")
            plain = LINK.sub(r"\1", t).replace("**", "")
            for code, mv in re.findall(r"\b((?:TM|HM|TR)\d{2,3}) \(?([A-Z][A-Za-z'\-]+(?: [A-Z][A-Za-z'\-]+)*)\)?", plain):
                real = tms.get(code)
                if real and not norm(mv).startswith(norm(real)):
                    errors.append(f"{cid}: {code} is {real}, not {mv}")
            for a, b, e, f in level.findall(plain):
                sp, lv = norm(b or e), int(a or f)
                if (sp, lv) not in known and (sp, lv) not in fixed and not any(s == sp and lo <= lv <= hi for s, lo, hi in wild):
                    checks.append(f"{cid}: Lv. {lv} {b or e} is not in this chapter's areas")
        # items the areas hold that the guide never names (open-world areas hold hundreds, so not there)
        if game not in ("sword", "sv"):
            miss = sorted({base_item(m["title"]) for m in near if m["category"] in ("item", "tm") and norm(base_item(m["title"])) not in said} - told)
            told |= set(miss)
            if miss:
                checks.append(f"{cid}: items never mentioned: {', '.join(miss)}")
    listed = {a for c in chapters for a in c.get("areas") or []}
    gone = [f"{z} ({v['name']})" for z, v in zones.items() if z not in listed]
    sections = sum(len(c.get("sections") or []) for c in chapters)
    print(f"== {game}: {len(chapters)} chapters, {sections} sections, {words} words ({words // len(chapters)} per chapter)")
    for e in errors:
        print("ERROR", e)
    for x in checks:
        print("CHECK", x)
    if gone:
        print("areas in no chapter:", ", ".join(gone))
    return len(errors)


if __name__ == "__main__":
    sys.exit(1 if sum(check(g) for g in sys.argv[1:] or GAMES) else 0)
