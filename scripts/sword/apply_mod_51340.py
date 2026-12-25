#!/usr/bin/env python3
"""Apply GameBanana mod #51340 (Pokemon SwSh 1.3.2 Exclusives and Evolutions) to Sword data.

Reads the unpacked mod archive ("Pokemon Sword 1.3.2 Mods") and applies the three active
components directly to assets/data/sword/dex.js and assets/data/sword/map.js:
  1. Pokemon Sword 1.3.2 All Exclusives Added           -> wild encounter tables (data_table.gfpak)
  2. Pokemon Sword 1.3.2 Evolve without Trading + Alternatives -> evolution pathways (evo_*.bin)
  3. Pokemon Sword 1.3.2 Added Held Items               -> wild held items (personal_total.bin)

Usage:
  python3 scripts/sword/apply_mod_51340.py "/path/to/Pokemon Sword 1.3.2 Mods"
"""

import json
import re
import struct
import sys
import zlib
from collections import defaultdict
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DEX_PATH = ROOT / "assets" / "data" / "sword" / "dex.js"
MAP_PATH = ROOT / "assets" / "data" / "sword" / "map.js"

WEATHER = [
    "Normal", "Overcast", "Raining", "Thunderstorm", "Intense sun",
    "Snowing", "Snowstorm", "Sandstorm", "Fog", "Shaking trees", "Fishing",
]
FAIR = WEATHER[:9]
SHORT = {
    "Normal": "clear", "Overcast": "clouds", "Raining": "rain", "Thunderstorm": "thunderstorm",
    "Intense sun": "strong sun", "Snowing": "snow", "Snowstorm": "snowstorm",
    "Sandstorm": "sandstorm", "Fog": "fog",
}

# Item IDs referenced by personal_total.bin and evo_*.bin across all 725 Sword species.
ITEMS = {
    17: "Potion", 28: "Revive", 29: "Max Revive", 33: "Moomoo Milk", 43: "Berry Juice",
    80: "Sun Stone", 81: "Moon Stone", 83: "Thunder Stone", 84: "Water Stone",
    86: "Tiny Mushroom", 87: "Big Mushroom", 88: "Pearl", 89: "Big Pearl", 90: "Stardust",
    91: "Star Piece", 94: "Honey", 110: "Oval Stone",
    150: "Chesto Berry", 155: "Oran Berry", 156: "Persim Berry", 157: "Lum Berry", 158: "Sitrus Berry",
    217: "Quick Claw", 219: "Mental Herb", 221: "King's Rock", 222: "Silver Powder",
    228: "Smoke Ball", 229: "Everstone", 230: "Focus Band", 231: "Lucky Egg", 233: "Metal Coat",
    234: "Leftovers", 235: "Dragon Scale", 236: "Light Ball", 237: "Soft Sand", 238: "Hard Stone",
    239: "Miracle Seed", 240: "Black Glasses", 241: "Black Belt", 243: "Mystic Water",
    245: "Poison Barb", 246: "Never-Melt Ice", 247: "Spell Tag", 248: "Twisted Spoon",
    249: "Charcoal", 250: "Dragon Fang", 251: "Silk Scarf", 252: "Upgrade", 257: "Metal Powder",
    258: "Thick Club", 259: "Leek", 265: "Wide Lens", 269: "Light Clay", 271: "Power Herb",
    274: "Quick Powder", 278: "Iron Ball", 279: "Lagging Tail", 281: "Black Sludge",
    286: "Grip Claw", 288: "Sticky Barb", 295: "Shed Shell", 296: "Big Root",
    321: "Protector", 322: "Electirizer", 323: "Magmarizer", 324: "Dubious Disc",
    325: "Reaper Cloth", 326: "Razor Claw", 537: "Prism Scale", 545: "Absorb Bulb",
    546: "Cell Battery", 571: "Pretty Feather", 646: "Whipped Dream", 647: "Sachet",
    648: "Luminous Moss", 649: "Snowball", 849: "Ice Stone",
    881: "Electric Seed", 882: "Psychic Seed", 883: "Misty Seed", 884: "Grassy Seed",
    1103: "Rusted Sword", 1104: "Rusted Shield", 1110: "Love Sweet", 1111: "Berry Sweet",
    1114: "Star Sweet", 1116: "Sweet Apple", 1117: "Tart Apple", 1253: "Cracked Pot", 1254: "Chipped Pot",
}

# Exact mapping of all 124 symbol encounter tables in encount_symbol_k.bin -> [(zone_id, method, weight)]
# Weights match the exact spawn-point ratios produced by scripts/sword/build_sword_data.py.
SYMBOL_MAP = {
    0xCD6E4FBCE1466F32: [("r0101", "land", 1)],  # Route 1
    0xDF686EC613544BD1: [("r0201", "land", 1)],  # Route 2
    0xA26A4595F72EDAEA: [("r0202", "land", 1)],  # Route 2 (High Level)
    0xA4945486A2B97DFF: [("r0202", "water", 1)],  # Route 2 (Surfing)
    0x0E8392C0A57D5830: [("r0301", "land", 5)],  # Route 3
    0x56580C94EDFCE664: [("r0301", "land", 3)],  # Route 3 (Garbage)
    0x5B2BC38E044EC2B7: [("r0401", "land", 1)],  # Route 4
    0x8D68276C03A332BE: [("r0501", "land", 1)],  # Route 5
    0xE503416A1C05765D: [("r0601", "land", 1)],  # Route 6
    0x42312695C904658C: [("r0701", "land", 1)],  # Route 7
    0x1B95A78295F6F213: [("r0801", "land", 1)],  # Route 8
    0xAADAC3CB6A1DFE8A: [("r0901", "land", 1)],  # Route 8 (on Steamdrift Way)
    0x9116B224702CDCF1: [("r0902", "land", 1)],  # Route 9
    0xA93101EA38598995: [("r0902", "water", 1)],  # Route 9 (Surfing)
    0x5A3B8F8147272058: [("r0903", "land", 1)],  # Route 9 (in Outer Spikemuth)
    0xCDD3B5660D2E5E67: [("r0904", "land", 1)],  # Route 9 (in Circhester Bay)
    0xAC1187E9EC166853: [("r0904", "water", 1)],  # Route 9 (in Circhester Bay) (Surfing)
    0x0181225223DE5420: [("r1001", "land", 1)],  # Route 10 (Near Station)
    0xF79DE930E6F50533: [("r1002", "land", 1)],  # Route 10
    0x94289204B628522C: [("d0101", "land", 1)],  # Slumbering Weald (Low Level)
    0x5D02F15C043B872E: [("d0103", "land", 1)],  # Slumbering Weald (High Level)
    0x82A7A328A26B9057: [("d0201", "land", 1)],  # Galar Mine
    0x3D6D58A96894575E: [("d0301", "land", 1)],  # Motostoke Outskirts
    0x16D2FC4840A658A5: [("d0302", "land", 1)],  # Galar Mine No. 2
    0x201EF8E9D2A32D71: [("d0401", "land", 1)],  # Glimwood Tangle
    # Wild Area
    0xD602B2A66C268F7C: [("wr0102", "land", 122)],  # Rolling Fields
    0x1F174D36062B8C38: [("wr0102", "land", 2)],    # Rolling Fields (Ground)
    0x23017513039A78E7: [("wr0102", "land", 21)],   # Rolling Fields (2)
    0xCB38FEA3F71C3958: [("wr0102", "sky", 1)],     # Rolling Fields (Flying)
    0x6E121A9CE4F58F1E: [("wr0102", "sky", 2)],     # East Lake Axewell (Flying) Lv 8-11
    0x458C9CA2C0087385: [("wr0103", "land", 1)],    # Dappled Grove
    0xE20E6AE30AAA57D2: [("wr0104", "land", 1)],    # Watchtower Ruins
    0xF1BA4AAD9AAB2C1A: [("wr0104", "sky", 1)],     # Watchtower Ruins (Flying)
    0xEEEEAC06BAC8D0B3: [("wr0105", "land", 1)],    # East Lake Axewell
    0xCC0F8A437312B8AC: [("wr0105", "water", 1)],   # East Lake Axewell (Surfing)
    0x3D2E746F9D3F5CB5: [("wr0105", "sky", 1)],     # East Lake Axewell (Flying) Lv 12-15
    0xF8D1E527F7B21FA0: [("wr0106", "land", 1)],    # West Lake Axewell
    0xDA910F69A1B92FED: [("wr0106", "water", 1)],   # West Lake Axewell (Surfing)
    0xB6CFE90E0378FD79: [("wr0107", "land", 1)],    # Axew's Eye
    0x520D8DD522E9A4C6: [("wr0108", "land", 1)],    # South Lake Miloch
    0x198E4023A1B2DDEF: [("wr0108", "land", 4)],    # South Lake Miloch (2)
    0x7C17DB1B430F9543: [("wr0108", "water", 1)],   # South Lake Miloch (Surfing)
    0x3171A0C61793816E: [("wr0108", "sky", 1)],     # South Lake Miloch (Flying)
    0xBC7237A0392D8837: [("wr0109", "land", 1)],    # Giant's Seat
    0xB67C706F5BAE9E35: [("wr0110", "land", 1)],    # North Lake Miloch
    0x8BE2F6160986FB8E: [("wr0110", "water", 1)],   # North Lake Miloch (Surfing)
    0x6AA652641154B119: [("wr0121", "land", 1)],    # Motostoke Riverbank
    0xFAB1C08E70C0F1CA: [("wr0121", "water", 1)],   # Motostoke Riverbank (Surfing)
    0x36A5DC94335E1E72: [("wr0122", "land", 1)],    # Bridge Field
    0xB9F76CEE459CEC07: [("wr0122", "water", 1)],   # Bridge Field (Surfing)
    0x5F4E0AB29FD3F13A: [("wr0122", "sky", 1)],     # Bridge Field (Flying)
    0x1F0F1AE1818C4326: [("wr0131", "land", 35)],   # Stony Wilderness
    0xF603DEA4177200EA: [("wr0131", "land", 5)],    # Stony Wilderness (2)
    0x48B9525945EE48B5: [("wr0131", "land", 19)],   # Stony Wilderness (3)
    0x76EE4E28DD28374E: [("wr0131", "sky", 6)],     # Stony Wilderness (Flying)
    0xAD11B3F3B2AC662D: [("wr0132", "land", 1), ("wr0133", "land", 10)],  # Dusty Bowl (also on Giant's Mirror ledge)
    0x2D887A1CA9B1B99A: [("wr0132", "sky", 1)],     # Dusty Bowl (Flying)
    0x39F0170769BF4524: [("wr0132", "water", 1), ("wr0133", "water", 1)],  # Dusty Bowl & Giant's Mirror (Surfing)
    0xCD9719B2E64F2AA4: [("wr0133", "land", 12)],   # Giant's Mirror
    0x2BE7E6A8901ECC20: [("wr0133", "land", 3)],    # Giant's Mirror (Ground)
    0x3F264B6FCB5647B4: [("wr0133", "sky", 1), ("wr0131", "sky", 1)],  # Giant's Mirror (Flying)
    0xCD48625EDC10CBFB: [("wr0134", "land", 1)],    # Hammerlocke Hills
    0x066F97F8765BC22D: [("wr0134", "sky", 1)],     # Hammerlocke Hills (Flying)
    0x712F3056573E23FA: [("wr0135", "land", 27)],   # Giant's Cap
    0xB2067FBCF8D5C7BA: [("wr0135", "land", 3)],    # Giant's Cap (Ground)
    0xB5756B87989661E1: [("wr0135", "land", 4)],    # Giant's Cap (2)
    0x7AB83D18C831DDEB: [("wr0135", "land", 9)],    # Giant's Cap (3)
    0xDBEF8A8593377AAA: [("wr0135", "land", 1)],    # Giant's Cap (Lunatone/Solrock)
    0x593196758BA16B61: [("wr0136", "land", 1)],    # Lake of Outrage
    0x87A97AFF94BC6CF2: [("wr0136", "water", 1)],   # Lake of Outrage (Surfing)
    # Isle of Armor
    0x525D03DF0309D804: [("wr0201", "land", 1)],    # Fields of Honor
    0xB0621052994A5089: [("wr0201", "water", 1)],   # Fields of Honor (Surfing)
    0x91B1D1436BAF5871: [("wr0201", "beach", 1)],   # Fields of Honor (Beach)
    0xBECC9623CD3E8C77: [("wr0202", "land", 1)],    # Soothing Wetlands
    0x1C051CB6F97C2068: [("wr0202", "puddle", 1)],  # Soothing Wetlands (Puddles)
    0xBC028EF260AD9406: [("wr0203", "land", 1)],    # Forest of Focus
    0x32AB88FC9797DC83: [("wr0203", "water", 1)],   # Forest of Focus (Surfing)
    0x39D078468AA0DCC1: [("wr0204", "land", 1)],    # Challenge Beach
    0x273693DD91D7BD10: [("wr0204", "beach", 1)],   # Challenge Beach (Beach)
    0xD61582D408C39E60: [("wr0204", "water", 3)],   # Challenge Beach (Surfing - River)
    0x3BFB22D0FB5B42D2: [("wr0204", "water", 10)],  # Challenge Beach (Surfing - Ocean)
    0x2B1DF6E85F9BAE28: [("wr0205", "land", 1)],    # Brawlers' Cave
    0x36FE81B956D0DCB5: [("wr0205", "water", 1)],   # Brawlers' Cave (Surfing)
    0xBBAA199D0705405B: [("wr0206", "land", 1)],    # Challenge Road
    0xFB9A7FD6D979C6DA: [("wr0207", "land", 1)],    # Courageous Cavern
    0xBC0E1701C0276FCF: [("wr0207", "water", 1)],   # Courageous Cavern (Surfing)
    0xAC2ED08E980FCFC5: [("wr0208", "land", 1)],    # Loop Lagoon
    0x7D2E205E8E300EE1: [("wr0208", "water", 1)],   # Loop Lagoon (Surfing)
    0xC449DFAB894F632C: [("wr0208", "beach", 1)],   # Loop Lagoon (Beach)
    0x85E286D82C666BBC: [("wr0209", "land", 1)],    # Training Lowlands
    0x39AB700A9F1AB71F: [("wr0209", "water", 1)],   # Training Lowlands (Surfing)
    0x67E3FF10EB64FB79: [("wr0209", "beach", 1)],   # Training Lowlands (Beach)
    0x95E125D2EE3ED656: [("wr0210", "land", 1)],    # Warm-Up Tunnel
    0xA7F495799F209587: [("wr0211", "land", 1)],    # Potbottom Desert
    0x30AAD92559FCE81E: [("wr0221", "land", 1)],    # Workout Sea
    0x6F748A46C8E3802C: [("wr0221", "water", 20)],  # Workout Sea (Surfing)
    0xED1F9772AA35C3CD: [("wr0221", "water", 3)],   # Workout Sea (Sharpedo)
    0xF3036CD294CE9365: [("wr0222", "land", 1)],    # Stepping-Stone Sea
    0x97A3E0687E3C5B01: [("wr0222", "water", 55)],  # Stepping-Stone Sea (Surfing)
    0x96C6A2A36131F383: [("wr0222", "water", 8)],   # Stepping-Stone Sea (Sharpedo)
    0xDDDFF88957FD5B5C: [("wr0223", "land", 1)],    # Insular Sea
    0xFB9BB438425D58DA: [("wr0223", "water", 29)],  # Insular Sea (Surfing)
    0xC92D06352150C78A: [("wr0223", "water", 4)],   # Insular Sea (Sharpedo)
    0xC16C1E2A1B5FFE87: [("wr0224", "water", 47)],  # Honeycalm Sea (Surfing)
    0x9C0049D3E6129924: [("wr0224", "water", 6)],   # Honeycalm Sea (Sharpedo)
    0x081D7EF6A1C192B1: [("wr0231", "land", 1)],    # Honeycalm Island
    0x86EFBF49516B5555: [("wr0231", "water", 1)],   # Honeycalm Island (Surfing)
    # Crown Tundra
    0xD6EA3DE40B009E55: [("wr0301", "land", 1)],    # Slippery Slope
    0xADF616908BD308DF: [("wr0303", "land", 1)],    # Frostpoint Field
    0x308C5EB6A846D1F0: [("wr0304", "land", 1)],    # Giant's Bed
    0x50E781F91B97C049: [("wr0305", "land", 1)],    # Old Cemetery
    0xC303110BF1EC3322: [("wr0306", "land", 1)],    # Snowslide Slope
    0xB768660B0BF4C0C3: [("wr0307", "land", 1)],    # Tunnel to the Top
    0xFCB78AFCCECAF094: [("wr0308", "land", 1)],    # Path to the Peak
    0xA345459C03EA6673: [("wr0310", "land", 1)],    # Giant's Foot
    0xF8A59FCA719D1EAE: [("wr0304", "water", 1), ("wr0310", "water", 1)],  # Giant's Bed / Giant's Foot (Surfing)
    0xE4A982819ACF7292: [("wr0311", "land", 1)],    # Roaring-Sea Caves
    0x55D8F226A42368B7: [("wr0311", "water", 1)],   # Roaring-Sea Caves (Surfing)
    0x18AAF85178C7B839: [("wr0312", "land", 1)],    # Frigid Sea
    0x78536116469DC44D: [("wr0312", "water", 1)],   # Frigid Sea (Surfing)
    0x3EC6FCDC0C77D460: [("wr0313", "land", 1)],    # Three-Point Pass
    0xE5225F9325CCA74B: [("wr0321", "land", 1)],    # Ballimere Lake
    0x9BDD6D11FFBEDA3F: [("wr0321", "water", 1)],   # Ballimere Lake (Surfing)
    0x2F1B41507D695958: [("wr0322", "land", 1)],    # Lakeside Cave
}


# ---------- binary readers (pure Python, no external deps) ----------
def lz4_block_decompress(src, uncompressed_size):
    out = bytearray()
    i, n = 0, len(src)
    while i < n:
        token = src[i]
        i += 1
        lit_len = token >> 4
        if lit_len == 15:
            while True:
                b = src[i]
                i += 1
                lit_len += b
                if b != 255:
                    break
        out.extend(src[i : i + lit_len])
        i += lit_len
        if i >= n:
            break
        offset = src[i] | (src[i + 1] << 8)
        i += 2
        match_len = (token & 0x0F) + 4
        if match_len == 19:
            while True:
                b = src[i]
                i += 1
                match_len += b
                if b != 255:
                    break
        pos = len(out) - offset
        for _ in range(match_len):
            out.append(out[pos])
            pos += 1
    assert len(out) == uncompressed_size, (len(out), uncompressed_size)
    return bytes(out)


def fnv(s):
    h = 0xCBF29CE484222645
    for ch in s.encode("utf-8"):
        h = ((h ^ ch) * 0x00000100000001B3) & 0xFFFFFFFFFFFFFFFF
    return h


def u(d, f, o):
    return struct.unpack_from("<" + f, d, o)[0]


def fld(d, t, i):
    v = t - u(d, "i", t)
    s = 4 + 2 * i
    return t + u(d, "H", v + s) if s < u(d, "H", v) and u(d, "H", v + s) else 0


def tab(d, t, i):
    p = fld(d, t, i)
    return p + u(d, "I", p) if p else 0


def vec(d, t, i):
    p = tab(d, t, i)
    return [p + 4 + 4 * k + u(d, "I", p + 4 + 4 * k) for k in range(u(d, "I", p))] if p else []


def val(d, t, i, f, z=0):
    p = fld(d, t, i)
    return u(d, f, p) if p else z


def pak(path):
    d = Path(path).read_bytes()
    _, _, fcnt, foldercnt, ptr_ft, _ = struct.unpack_from("<IIIIQQ", d, 8)
    files = []
    for i in range(fcnt):
        _, ctype, sz_dec, sz_cmp, _, off = struct.unpack_from("<HBxIIIQ", d, ptr_ft + i * 24)
        raw = d[off : off + sz_cmp]
        if ctype == 0:
            dec = raw
        elif ctype == 1:
            dec = zlib.decompress(raw)
        elif ctype == 2:
            dec = lz4_block_decompress(raw, sz_dec)
        else:
            raise ValueError(f"Unsupported gfpak compression type {ctype}")
        files.append(dec)
    r = {}
    for k in range(foldercnt):
        q = struct.unpack_from("<Q", d, 40 + 8 * k)[0]
        cnt = struct.unpack_from("<I", d, q + 8)[0]
        for j in range(cnt):
            h, i = struct.unpack_from("<QI", d, q + 16 + 16 * j)
            r[h] = files[i]
    return r


def load_js(path, key):
    text = Path(path).read_text(encoding="utf-8")
    marker = f".{key} = "
    i = text.index(marker) + len(marker)
    return json.loads(text[i : text.rindex("}") + 1])


def save_js(path, key, data):
    header = (
        'window.GAME_DATA = window.GAME_DATA || {};\n'
        'window.GAME_DATA["sword"] = window.GAME_DATA["sword"] || {};\n'
        f'window.GAME_DATA["sword"].{key} = '
    )
    Path(path).write_text(
        header + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )


# ---------- evolution decoding ----------
def decode_evo_file(path, mon_fn, species_by_nat):
    b = Path(path).read_bytes()
    raw = []
    for o in range(0, len(b) - 7, 8):
        kind, arg, sp, form, lv = struct.unpack_from("<HHHBB", b, o)
        if not kind or kind == 16:  # 16 = high beauty (not possible in Sword)
            continue
        raw.append((kind, arg, sp, form, lv))

    # Collapse (19 = level up holding item day, 20 = level up holding item night) into one anytime method
    collapsed = []
    seen_day_night = set()
    for kind, arg, sp, form, lv in raw:
        if kind in (19, 20):
            key = (arg, sp, form, lv)
            has_both = any(k == 19 and (a, s, f, l) == key for k, a, s, f, l in raw) and any(
                k == 20 and (a, s, f, l) == key for k, a, s, f, l in raw
            )
            if has_both:
                if key in seen_day_night:
                    continue
                seen_day_night.add(key)
                collapsed.append(("hold_any", arg, sp, form, lv))
                continue
        collapsed.append((kind, arg, sp, form, lv))

    def fmt(kind, arg, lv):
        at = f"Level {lv}" if lv else "Level up"
        if kind == "hold_any":
            return f"{at} holding {ITEMS[arg]}"
        if kind == 1:
            return "Level up with high friendship"
        if kind == 2:
            return "Level up with high friendship (day)"
        if kind == 3:
            return "Level up with high friendship (night)"
        if kind == 4:
            return at
        if kind == 5:
            return "Trade"
        if kind == 6:
            return f"Trade holding {ITEMS[arg]}"
        if kind == 7:
            return "Trade Karrablast for Shelmet"
        if kind == 8:
            return ITEMS[arg]
        if kind == 19:
            return f"{at} holding {ITEMS[arg]} (day)"
        if kind == 20:
            return f"{at} holding {ITEMS[arg]} (night)"
        if kind == 22:
            return f"{at} with {species_by_nat[arg]} in the party"
        if kind == 26:
            return f"{at} in a forest"
        if kind == 28:
            return f"{at} holding the console upside down"
        if kind == 33:
            return f"{at} (night)"
        raise ValueError(f"Unhandled evolution kind {kind} (arg={arg}, lv={lv})")

    # Group by target species; put non-trade / simpler methods before Trade so readability and availability work cleanly
    grouped = defaultdict(list)
    for kind, arg, sp, form, lv in collapsed:
        into = mon_fn(sp, form)
        txt = fmt(kind, arg, lv)
        if txt not in grouped[into]:
            grouped[into].append(txt)

    out = []
    for into, methods in grouped.items():
        # Order: level/item/friendship/party methods first, upside-down / trade last
        def rank(t):
            if t.startswith("Trade"):
                return 3
            if "upside down" in t:
                return 2
            if "holding " in t and t.startswith("Level up"):
                return 1
            return 0
        methods.sort(key=rank)
        # Merge "Level up with X in the party" + "Level up with Y in the party" cleanly
        party_re = re.compile(r"^(Level(?: \d+| up)) with (.+) in the party$")
        merged = []
        party_prefix, party_mons = None, []
        for t in methods:
            m = party_re.match(t)
            if m:
                if party_prefix is None:
                    party_prefix = m.group(1)
                    party_mons.append(m.group(2))
                    merged.append("__PARTY__")
                elif m.group(1) == party_prefix:
                    party_mons.append(m.group(2))
                else:
                    merged.append(t)
            else:
                merged.append(t)
        if party_mons:
            idx = merged.index("__PARTY__")
            merged[idx] = f"{party_prefix} with {' or '.join(party_mons)} in the party"
        out.append({"into": into, "text": " or ".join(merged)})
    return out


# ---------- encounter blending (exact match to build_sword_data.py) ----------
def enc_tables(d):
    out = {}
    for t in vec(d, u(d, "I", 0), 1):
        sub = {}
        for k, s in enumerate(vec(d, t, 1)):
            slots = [(val(d, x, 1, "i"), val(d, x, 2, "B"), val(d, x, 0, "B")) for x in vec(d, s, 2)]
            slots = [x for x in slots if x[0] and x[2]]
            if slots:
                sub[WEATHER[k]] = (val(d, s, 0, "B"), val(d, s, 1, "B"), slots)
        out[val(d, t, 0, "Q")] = sub
    return out


# Fixed-weather Galar routes and story dungeons (the mod only edits their active in-game weather slots)
ZONE_WEATHERS = {
    **{z: ["Normal"] for z in (
        "r0101", "r0201", "r0202", "r0301", "r0401", "r0501", "r0601", "r0701", "r0801",
        "d0101", "d0103", "d0201", "d0301", "d0302", "d0401",
    )},
    "r0901": ["Snowing"],
    "r1001": ["Snowing", "Snowstorm"],
    "r1002": ["Snowing", "Snowstorm"],
}


def blend(tables, mon_fn, allowed_weathers=None):
    pool = allowed_weathers if allowed_weathers is not None else FAIR
    weathers = [w for w in pool if any(w in t for _, t in tables)]
    rate, lv, lv_w = defaultdict(dict), {}, defaultdict(dict)
    for w in weathers:
        use = [(k, t[w]) for k, t in tables if w in t]
        tot = sum(k * sum(s[2] for s in t[2]) / 100 for k, t in use) or 1
        for k, (lo, hi, slots) in use:
            for sp, form, p in slots:
                n = mon_fn(sp, form)
                rate[n][w] = rate[n].get(w, 0) + k * p / tot
                a = lv.setdefault(n, [lo, hi])
                a[0], a[1] = min(a[0], lo), max(a[1], hi)
                b = lv_w[n].setdefault(w, [lo, hi])
                b[0], b[1] = min(b[0], lo), max(b[1], hi)
    rows = []
    for n, r in rate.items():
        lo, hi = min(r.values()), max(r.values())
        row = dict(species=n, min=lv[n][0], max=lv[n][1], rate=round(hi, 1))
        a, b = max(round(lo), 1), max(round(hi), 1)
        if a != b:
            row["rateLabel"] = f"{a}–{b}%"
        if len(r) < len(weathers):
            row["when"] = ", ".join(SHORT[w] for w in weathers if w in r)
        per_rate = {}
        for w in weathers:
            if w in r:
                rv = round(r[w], 1)
                per_rate[SHORT[w]] = int(rv) if rv == int(rv) else rv
        if len(set(per_rate.values())) > 1:
            row["rates"] = per_rate
        per_lv = {SHORT[w]: lv_w[n][w] for w in weathers if w in lv_w[n]}
        if len({tuple(v) for v in per_lv.values()}) > 1:
            row["levels"] = per_lv
        rows.append(row)
    rows.sort(key=lambda r: -r["rate"])
    return rows


def single(table, w, mon_fn):
    lo, hi, slots = table[w]
    c = defaultdict(float)
    for sp, form, p in slots:
        c[mon_fn(sp, form)] += p
    return [dict(species=n, min=lo, max=hi, rate=round(p, 1)) for n, p in sorted(c.items(), key=lambda x: -x[1])]


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/sword/apply_mod_51340.py '/path/to/Pokemon Sword 1.3.2 Mods'")
        sys.exit(1)
    mod_dir = Path(sys.argv[1])
    gfpak_path = mod_dir / "Pokemon Sword 1.3.2 All Exclusives Added/0100ABF008968000/romfs/bin/archive/field/resident/data_table.gfpak"
    evo_dir = mod_dir / "Pokemon Sword 1.3.2 Evolve without Trading + Alternatives/0100ABF008968000/romfs/bin/pml/evolution"
    personal_path = mod_dir / "Pokemon Sword 1.3.2 Added Held Items/0100ABF008968000/romfs/bin/pml/personal/personal_total.bin"

    for p in (gfpak_path, evo_dir, personal_path):
        assert p.exists(), f"Missing mod path: {p}"

    dex = load_js(DEX_PATH, "dex")
    mp = load_js(MAP_PATH, "map")

    by_key = {}
    by_nat0 = {}
    for s in dex["species"]:
        nat, form = map(int, s["spriteKey"].split("_"))
        by_key[(nat, form)] = s["name"]
        if form == 0:
            by_nat0[nat] = s["name"]

    def mon_fn(sp, form=0):
        return by_key.get((sp, form), by_nat0[sp])

    # ---------- 1. Update dex.js: Held Items & Evolutions ----------
    pt = personal_path.read_bytes()
    REC = 0xB0

    # Map personal record index -> dex species dict
    by_idx = {}
    by_name = {s["name"]: s for s in dex["species"]}
    held_changed = 0
    for s in dex["species"]:
        nat, form = map(int, s["spriteKey"].split("_"))
        base = pt[nat * REC : (nat + 1) * REC]
        idx = nat if not form else u(base, "H", 0x1E) + form - 1
        by_idx[idx] = s
        p = pt[idx * REC : (idx + 1) * REC]
        held = {}
        for o, c in ((0x0C, 50), (0x0E, 5), (0x10, 1)):
            it = u(p, "H", o)
            if it:
                held[ITEMS[it]] = held.get(ITEMS[it], 0) + c
        if len(held) == 1 and sum(held.values()) == 56:
            held = {k: 100 for k in held}
        new_held = [f"{k} ({v}%)" for k, v in held.items()]
        if new_held != s["heldItems"]:
            s["heldItems"] = new_held
            held_changed += 1

    evo_changed = 0
    for f in sorted(evo_dir.glob("evo_*.bin")):
        idx = int(f.stem.split("_")[1])
        if idx not in by_idx:
            # e.g. evo_1172.bin is Antique Sinistea (merged under Sinistea in dex.js)
            continue
        s = by_idx[idx]
        new_evos = decode_evo_file(f, mon_fn, by_nat0)
        # Keep Antique Sinistea's Chipped Pot note if Sinistea
        if s["name"] == "Sinistea":
            new_evos = [{"into": "Polteageist", "text": "Cracked Pot or Chipped Pot (Antique) or Level 36"}]
        if new_evos != s["evolutions"]:
            s["evolutions"] = new_evos
            evo_changed += 1

    # Recompute prevo links (so Melmetal gets prevo = "Meltan")
    for s in dex["species"]:
        for e in s["evolutions"]:
            tgt = by_name.get(e["into"])
            if tgt and not tgt["prevo"]:
                tgt["prevo"] = s["name"]

    dex["modNote"] = (
        "Includes SwSh 1.3.2 Exclusives & Evolutions mod (GameBanana #51340): "
        "All Exclusives Added (Shield exclusives, starters, fossils, version/choice legendaries & mythicals in wild encounters), "
        "Evolve without Trading + Alternatives (level/friendship evolutions alongside original methods, Inkay at Lv. 30, "
        "Sinistea at Lv. 36, Applin by day/night friendship, Meltan → Melmetal), and Added Held Items "
        "(50%+ evolution items on wild Pokémon, Rusted Sword on Zacian, Rusted Shield on Zamazenta)."
    )

    save_js(DEX_PATH, "dex", dex)
    print(f"Updated dex.js: {held_changed} held-item changes, {evo_changed} evolution changes")

    # ---------- 2. Update map.js: Wild Encounters ----------
    dt = pak(gfpak_path)
    vis = enc_tables(dt[fnv("encount_symbol_k.bin")])
    hid = enc_tables(dt[fnv("encount_k.bin")])

    unmapped_vis = set(vis) - set(SYMBOL_MAP)
    assert not unmapped_vis, f"Unmapped symbol encounter hashes: {[hex(h) for h in unmapped_vis]}"

    zone_vis = defaultdict(lambda: defaultdict(list))
    for h, targets in SYMBOL_MAP.items():
        assert h in vis, f"Mapped hash not in encount_symbol_k.bin: {hex(h)}"
        for zid, meth, weight in targets:
            zone_vis[zid][meth].append((weight, vis[h]))

    zones_by_id = {z["id"]: z for l in mp["layers"] for z in l["zones"]}
    hid_by_zid = {}
    for zid in zones_by_id:
        h = fnv("z_" + zid)
        if h in hid:
            hid_by_zid[zid] = hid[h]
    assert len(hid_by_zid) == len(hid), f"Hidden tables matched {len(hid_by_zid)} / {len(hid)}"

    zones_updated = 0
    all_wild = set()
    for layer in mp["layers"]:
        for z in layer["zones"]:
            zid = z["id"]
            new_sw = {}
            # Preserve existing method ordering where possible, then add any new methods
            old_sw = z.get("encounters", {}).get("SW", {})
            for meth, tables in zone_vis.get(zid, {}).items():
                new_sw[meth] = blend(tables, mon_fn, ZONE_WEATHERS.get(zid))
            if zid in hid_by_zid:
                t = hid_by_zid[zid]
                grass = {w: v for w, v in t.items() if w in FAIR}
                if grass:
                    new_sw["hidden"] = blend([(1, grass)], mon_fn, ZONE_WEATHERS.get(zid))
                if "Shaking trees" in t:
                    new_sw["tree"] = single(t, "Shaking trees", mon_fn)
                if "Fishing" in t:
                    new_sw["fishing"] = single(t, "Fishing", mon_fn)
            if new_sw:
                # Re-order keys cleanly
                order = [k for k in old_sw if k in new_sw] + [k for k in new_sw if k not in old_sw]
                z["encounters"] = {"SW": {k: new_sw[k] for k in order}}
                z["hasEncounters"] = True
                for rows in new_sw.values():
                    for r in rows:
                        all_wild.add(r["species"])
                if new_sw != old_sw:
                    zones_updated += 1
            else:
                z["encounters"] = {}
                z["hasEncounters"] = False

    # Update speciesTypes in map.js so every newly added wild species has types/weaknesses rendered
    dex_types = {s["name"]: s["types"] for s in dex["species"]}
    used = set(mp.get("speciesTypes", {}).keys()) | all_wild
    mp["speciesTypes"] = {s: dex_types[s] for s in sorted(used) if s in dex_types}
    missing_types = sorted(s for s in all_wild if s not in dex_types)
    assert not missing_types, f"Wild species missing from dex: {missing_types}"

    mp["meta"]["source"] = "Pokémon Sword 1.3.2 + Mod #51340 (Exclusives, No-Trade Evos, Added Held Items)"
    mp["meta"]["mod"] = "GameBanana #51340"
    mp["meta"]["generatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    save_js(MAP_PATH, "map", mp)
    print(f"Updated map.js: {zones_updated} zones modified, {len(all_wild)} unique wild species, {len(mp['speciesTypes'])} speciesTypes")


if __name__ == "__main__":
    main()
