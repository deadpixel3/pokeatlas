#!/usr/bin/env python3
"""Extract Pokémon icons and missing item icons from LGPE SARC/BNTX archives.

Outputs:
  assets/sprites/lgpe/icons/<nat>.png and <nat>_<form>.png
  assets/sprites/pokemon/icons/{808,809}.png (if missing)
  assets/sprites/pokemon/front/{808,809}.png (if missing)
  assets/sprites/items/<slug>.png (only for items missing from assets/sprites/items/)
"""

import os
import re
import struct
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
ROMFS = ROOT / ".repo" / "lgpe" / "romfs" / "bin"
sys.path.insert(0, str(HERE))
from render_engine import _deswizzle_tegra  # noqa: E402


def read_text_file(path: Path) -> list:
    data = path.read_bytes()
    secs, nlines, totlen, initkey, sdo = struct.unpack_from("<HHIII", data, 0)
    lines = []
    key = 0x7C89
    for i in range(nlines):
        off, length, flags = struct.unpack_from("<IHH", data, sdo + 4 + i * 8)
        k = key
        chars = []
        pos = sdo + off
        j = 0
        while j < length:
            c = struct.unpack_from("<H", data, pos + j * 2)[0] ^ k
            k = ((k << 3) | (k >> 13)) & 0xFFFF
            j += 1
            if c == 0:
                break
            elif c == 0x0010:
                if j >= length:
                    break
                vlen = struct.unpack_from("<H", data, pos + j * 2)[0] ^ k
                k = ((k << 3) | (k >> 13)) & 0xFFFF
                j += 1
                for _ in range(vlen):
                    if j >= length:
                        break
                    _ = struct.unpack_from("<H", data, pos + j * 2)[0] ^ k
                    k = ((k << 3) | (k >> 13)) & 0xFFFF
                    j += 1
            elif c in (0xBE00, 0xBE01, 0xBE02, 0x000A):
                chars.append(" ")
            else:
                chars.append(chr(c))
        lines.append("".join(chars).strip())
        key = (key + 0x2983) & 0xFFFF
    return lines


def read_sarc_bntx_5551(path: Path) -> dict:
    d = path.read_bytes()
    assert d[:4] == b"SARC"
    hdr_sz, bom, fsz, data_off = struct.unpack_from("<HHII", d, 4)
    sfat_hdr, node_cnt, _ = struct.unpack_from("<HHI", d, hdr_sz + 4)
    out = {}
    for i in range(node_cnt):
        _, attr, start, end = struct.unpack_from("<IIII", d, hdr_sz + sfat_hdr + i * 16)
        b = d[data_off + start : data_off + end]
        if b[:4] != b"BNTX":
            continue
        count = struct.unpack_from("<I", b, 0x24)[0]
        info_ptrs = struct.unpack_from("<Q", b, 0x28)[0]
        for j in range(count):
            brti = struct.unpack_from("<Q", b, info_ptrs + j * 8)[0]
            flags, dim, tile_mode, swiz, mips, samples, fmt = struct.unpack_from("<BBHHHII", b, brti + 0x10)
            w, h, dep = struct.unpack_from("<III", b, brti + 0x24)
            blk_h_log2 = struct.unpack_from("<I", b, brti + 0x34)[0] & 0x7
            noff = struct.unpack_from("<Q", b, brti + 0x60)[0]
            nlen = struct.unpack_from("<H", b, noff)[0]
            name = b[noff + 2 : noff + 2 + nlen].decode("utf-8", "replace").split("^")[0]
            mip0 = struct.unpack_from("<Q", b, struct.unpack_from("<Q", b, brti + 0x70)[0])[0]
            if (fmt >> 8) == 0x05:
                lin = _deswizzle_tegra(w, h, 1, 1, 2, tile_mode, blk_h_log2, b[mip0:])
                u16 = np.frombuffer(lin, dtype=np.uint16).reshape(h, w)
                rgba = np.stack(
                    [
                        ((u16 >> 0) & 31) * 255 // 31,
                        ((u16 >> 5) & 31) * 255 // 31,
                        ((u16 >> 10) & 31) * 255 // 31,
                        ((u16 >> 15) & 1) * 255,
                    ],
                    axis=-1,
                ).astype(np.uint8)
                out[name] = Image.fromarray(rgba)
    return out


def trim_square(img: Image.Image, pad: int = 2) -> Image.Image:
    bbox = img.getbbox()
    if not bbox:
        return img
    cropped = img.crop(bbox)
    w, h = cropped.size
    side = max(w, h) + pad * 2
    out = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    out.paste(cropped, ((side - w) // 2, (side - h) // 2))
    return out


def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", str(s or "").lower().replace("é", "e"))


def main():
    out_icons = ROOT / "assets" / "sprites" / "lgpe" / "icons"
    out_front = ROOT / "assets" / "sprites" / "lgpe" / "front"
    out_icons.mkdir(parents=True, exist_ok=True)
    out_front.mkdir(parents=True, exist_ok=True)

    poke_imgs = read_sarc_bntx_5551(ROMFS / "app" / "icon_pokemon" / "dummy.arc")
    saved_poke = 0
    for name, img in sorted(poke_imgs.items()):
        m = re.match(r"^poke_icon_(\d+)_(\d+)([a-z])_n$", name)
        if not m:
            continue
        nat = int(m.group(1))
        form = int(m.group(2))
        gender = m.group(3)
        if nat == 0:
            continue
        # Prefer male / standard / genderless over female duplicate unless female is the only one
        key = f"{nat}" if form == 0 else f"{nat}_{form}"
        dst_icon = out_icons / f"{key}.png"
        if dst_icon.exists() and gender == "f":
            continue
        sq = trim_square(img, pad=2)
        sq.save(dst_icon)
        # Upscale 2x nearest-neighbor for crisp front sprite fallback (forms, Meltan, Melmetal)
        sq2 = sq.resize((sq.width * 2, sq.height * 2), Image.NEAREST)
        sq2.save(out_front / f"{key}.png")
        saved_poke += 1
        # Also populate shared pokemon icons/front for Meltan (808) & Melmetal (809)
        if nat in (808, 809) and form == 0:
            shared_i = ROOT / "assets" / "sprites" / "pokemon" / "icons" / f"{nat}.png"
            shared_f = ROOT / "assets" / "sprites" / "pokemon" / "front" / f"{nat}.png"
            if not shared_i.exists():
                sq.save(shared_i)
            if not shared_f.exists():
                sq2.save(shared_f)

    # Extract missing item icons into assets/sprites/items/
    item_names = read_text_file(ROMFS / "message" / "English" / "common" / "itemname.dat")
    item_imgs = read_sarc_bntx_5551(ROMFS / "app" / "icon_item" / "itemdummy.arc")
    items_dir = ROOT / "assets" / "sprites" / "items"
    items_dir.mkdir(parents=True, exist_ok=True)
    saved_items = 0
    for name, img in sorted(item_imgs.items()):
        m = re.match(r"^item_(\d+)$", name)
        if not m:
            continue
        iid = int(m.group(1))
        if 0 < iid < len(item_names):
            iname = item_names[iid]
            if not iname or iname.startswith("?"):
                continue
            sl = slug(iname)
            if not sl:
                continue
            dst = items_dir / f"{sl}.png"
            if not dst.exists():
                img.save(dst)
                saved_items += 1

    print(f"Extracted {saved_poke} LGPE Pokémon icons/fronts and {saved_items} new item icons.")


if __name__ == "__main__":
    main()
