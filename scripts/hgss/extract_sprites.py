#!/usr/bin/env python3
"""Extract HGSS sprites from Pokemon - HeartGold Version (USA).nds:
- Pokémon party icons (387..493 -> assets/sprites/pokemon/icons/)
- Pokémon front sprites (387..493 -> assets/sprites/pokemon/front/)
- Gen 4 item icons (missing items -> assets/sprites/items/)
- Trainer class portraits (-> assets/sprites/hgss/trainers/)
- Overworld NPC sprites (-> assets/sprites/hgss/ow/)
"""

import json
import re
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent.parent
DECOMP = ROOT / ".repo" / "pokeheartgold"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from nds import NdsRom, BtxTexSet, parse_nclr, decode_ncgr  # noqa: E402


def slug(name: str) -> str:
    return re.sub(r"[^a-z0-9]", "", name.lower().replace("é", "e"))


def crop_alpha(arr: np.ndarray, pad: int = 0) -> np.ndarray:
    ys, xs = np.nonzero(arr[..., 3])
    if len(xs) == 0:
        return arr
    y0 = max(0, int(ys.min()) - pad)
    y1 = min(arr.shape[0], int(ys.max()) + 1 + pad)
    x0 = max(0, int(xs.min()) - pad)
    x1 = min(arr.shape[1], int(xs.max()) + 1 + pad)
    return arr[y0:y1, x0:x1]


def save_rgba(arr: np.ndarray, path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(arr).save(path, optimize=True)


def extract_pokemon_icons(rom: NdsRom):
    out_dir = ROOT / "assets" / "sprites" / "pokemon" / "icons"
    txt = (DECOMP / "src" / "pokemon_icon_idx.c").read_text(encoding="utf-8")
    m = re.search(r"u8\s+\w+\[\]\s*=\s*\{([^}]+)\}", txt, re.S)
    pal_idxs = [int(x) for x in re.findall(r"\d+", m.group(1))]

    pi = rom.read_narc("a/0/2/0")
    pal_raw = parse_nclr(pi[0])
    count = 0
    for sp in range(1, 494):
        dst = out_dir / f"{sp}.png"
        if dst.exists():
            continue
        pidx = pal_idxs[sp] if sp < len(pal_idxs) else 0
        # Member 7 + sp is 32x64 (two 32x32 frames); top 32x32 is idle frame 0
        rgba = decode_ncgr(pi[7 + sp], pal_raw, pal_idx=pidx, width=32, height=64)
        save_rgba(rgba[:32, :32], dst)
        count += 1
    print(f"Pokemon icons extracted: {count} new (total 493)")


def extract_pokemon_fronts(rom: NdsRom):
    out_dir = ROOT / "assets" / "sprites" / "pokemon" / "front"
    pg = rom.read_narc("a/0/0/4")
    count = 0
    for sp in range(1, 494):
        dst = out_dir / f"{sp}.png"
        if dst.exists():
            continue
        # 6*sp + 3 is male/genderless front sprite (fallback to +2 if empty/female-only)
        ncgr = pg[6 * sp + 3]
        if len(ncgr) < 64:
            ncgr = pg[6 * sp + 2]
        nclr = pg[6 * sp + 4]
        pal_raw = parse_nclr(nclr)
        # HGSS pokegra is 160x80 (two 80x80 frames side by side); frame 0 is [:, :80]
        rgba = decode_ncgr(ncgr, pal_raw, pal_idx=0, width=160, height=80, unscan="pthgss")
        frame = rgba[:, :80]
        if not np.any(frame[..., 3]):
            frame = rgba[:, 80:]
        # If male frame was empty, try female frame
        if not np.any(frame[..., 3]) and len(pg[6 * sp + 2]) >= 64:
            rgba = decode_ncgr(pg[6 * sp + 2], pal_raw, pal_idx=0, width=160, height=80, unscan="pthgss")
            frame = rgba[:, :80]
        save_rgba(crop_alpha(frame, pad=1), dst)
        count += 1
    print(f"Pokemon front sprites extracted: {count} new (total 493)")


def extract_item_icons(rom: NdsRom):
    out_dir = ROOT / "assets" / "sprites" / "items"
    items_h = (DECOMP / "include" / "constants" / "items.h").read_text(encoding="utf-8")
    const_to_id = {m.group(1): int(m.group(2)) for m in re.finditer(r"#define\s+(ITEM_\w+)\s+(\d+)", items_h)}

    msg = json.loads((DECOMP / "files" / "msgdata" / "msg" / "msg_0222.json").read_text(encoding="utf-8"))
    names = {}
    for idx, entry in enumerate(msg.get("messages", [])):
        t = entry.get("en_US", "")
        if isinstance(t, list):
            t = "".join(t)
        names[idx] = t

    itxt = (DECOMP / "src" / "item.c").read_text(encoding="utf-8")
    im = re.search(r"sItemNarcIds\[ITEMS_COUNT\]\[4\]\s*=\s*\{(.*?)\n\};", itxt, re.S)
    ii = rom.read_narc("a/0/1/8")

    entries = list(re.finditer(
        r"\[(ITEM_\w+)\]\s*=\s*\{[^,]+,\s*NARC_item_icon_item_icon_(\d+)_NCGR,\s*NARC_item_icon_item_icon_(\d+)_NCLR",
        im.group(1),
    ))
    q_pair = next(
        ((int(m.group(2)), int(m.group(3))) for m in entries if const_to_id.get(m.group(1)) == 0),
        None,
    )

    count = 0
    for m in entries:
        cname, ncgr_id, nclr_id = m.group(1), int(m.group(2)), int(m.group(3))
        iid = const_to_id.get(cname)
        if iid is None or iid == 0 or (ncgr_id, nclr_id) == q_pair:
            continue
        nm = names.get(iid, "")
        if not nm or nm == "?????":
            continue
        sl = slug(nm)
        if not sl:
            continue
        dst = out_dir / f"{sl}.png"
        if dst.exists():
            continue
        try:
            pal_raw = parse_nclr(ii[nclr_id])
            rgba = decode_ncgr(ii[ncgr_id], pal_raw, pal_idx=0, width=32, height=32)
            # Item icons occupy top-left 24x24 of the 32x32 sheet
            save_rgba(rgba[:24, :24], dst)
            count += 1
        except Exception as e:
            print(f"  warn item {cname} ({nm}): {e}")
    print(f"Item icons extracted: {count} new")


def extract_trainer_sprites(rom: NdsRom):
    out_dir = ROOT / "assets" / "sprites" / "hgss" / "trainers"
    tr = rom.read_narc("a/0/5/8")
    n_cls = len(tr) // 5
    count = 0
    for cls in range(n_cls):
        dst = out_dir / f"{cls}.png"
        try:
            # +1 is NCLR palette, +4 is 160x80 (two 80x80 frames), +0 is 80x80
            pal_raw = parse_nclr(tr[cls * 5 + 1])
            ncgr = tr[cls * 5 + 4]
            if len(ncgr) >= 6400:
                rgba = decode_ncgr(ncgr, pal_raw, pal_idx=0, width=160, height=80, unscan="dp")
                frame = rgba[:, :80]
                if not np.any(frame[..., 3]):
                    frame = rgba[:, 80:]
            else:
                rgba = decode_ncgr(tr[cls * 5 + 0], pal_raw, pal_idx=0, width=80, height=80, unscan="dp")
                frame = rgba
            if np.any(frame[..., 3]):
                save_rgba(crop_alpha(frame, pad=1), dst)
                count += 1
        except Exception as e:
            print(f"  warn trainer class {cls}: {e}")
    print(f"Trainer sprites extracted: {count} / {n_cls}")


def extract_overworld_sprites(rom: NdsRom):
    out_dir = ROOT / "assets" / "sprites" / "hgss" / "ow"
    mm = rom.read_narc("a/0/8/1")
    # Only extract humanoid/object sprites (0..296) + special overworld sprites; skip 500+ follower Pokémon duplicates
    # Wait: let's extract all valid BTX0 up to 310 plus any referenced by SPRITE_* constants!
    mmodel_h = (DECOMP / "include" / "constants" / "mmodel.h").read_text(encoding="utf-8")
    mmodel_ids = sorted({int(m.group(2)) for m in re.finditer(r"#define\s+(MMODEL_\w+)\s+(\d+)", mmodel_h)})
    targets = set(range(min(300, len(mm)))) | {i for i in mmodel_ids if i < len(mm)}
    count = 0
    for i in sorted(targets):
        raw = mm[i]
        if raw[:4] != b"BTX0":
            continue
        try:
            bt = BtxTexSet(raw)
            if not bt.tex_list:
                continue
            # Standard 16+/32-frame humanoids: 1-4 Up, 5-8 Down, 9-12 Left, 13-16 Right.
            # 4-8 frame sprites (e.g. Pokémon): 1-2 Up, 3-4 Down.
            by_name = {t["name"]: t for t in bt.tex_list}
            pref = next((t["name"].rsplit(".", 1)[0] for t in bt.tex_list if "." in t["name"]), None)
            tinfo = None
            if pref:
                if len(bt.tex_list) >= 12 and f"{pref}.5" in by_name:
                    tinfo = by_name[f"{pref}.5"]
                elif len(bt.tex_list) >= 4 and f"{pref}.3" in by_name:
                    tinfo = by_name[f"{pref}.3"]
                elif f"{pref}.1" in by_name:
                    tinfo = by_name[f"{pref}.1"]
            if tinfo is None:
                tinfo = bt.tex_list[0]
            p_name = bt.pal_list[0][0] if bt.pal_list else None
            rgba = bt.decode(tinfo["name"], p_name)
            if rgba is not None and np.any(rgba[..., 3]):
                save_rgba(crop_alpha(rgba, pad=0), out_dir / f"{i}.png")
                count += 1
        except Exception:
            pass
    print(f"Overworld sprites extracted: {count}")


def main():
    rom_path = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "Pokemon - HeartGold Version (USA).nds"
    rom = NdsRom(rom_path)
    extract_pokemon_icons(rom)
    extract_pokemon_fronts(rom)
    extract_item_icons(rom)
    extract_trainer_sprites(rom)
    extract_overworld_sprites(rom)


if __name__ == "__main__":
    main()
