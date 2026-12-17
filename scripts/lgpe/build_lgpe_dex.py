#!/usr/bin/env python3
"""Build Pokémon: Let's Go, Pikachu! & Let's Go, Eevee! Pokédex directly from RomFS.

Includes all 153 Kanto species (#1-151 + #808 Meltan & #809 Melmetal),
18 Alolan Forms, 15 Mega Evolutions, and Partner Pikachu / Partner Eevee,
plus the Modified Evolutions mod (GameBanana #529538) evolution pathways.

Output:
  assets/data/lgpe/dex.js
"""

import json
import re
import struct
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
ROMFS = ROOT / ".repo" / "lgpe" / "romfs" / "bin"
OUT_DIR = ROOT / "assets" / "data" / "lgpe"

sys.path.insert(0, str(HERE))
from render_engine import read_gfpak  # noqa: E402
from extract_sprites import read_text_file  # noqa: E402

TYPE_NAMES = [
    "Normal", "Fighting", "Flying", "Poison", "Ground", "Rock",
    "Bug", "Ghost", "Steel", "Fire", "Water", "Grass",
    "Electric", "Psychic", "Ice", "Dragon", "Dark", "Fairy",
]

MOVE_CATS = {0: "Status", 1: "Physical", 2: "Special"}

GROWTH_NAMES = {
    0: "Medium Fast",
    1: "Erratic",
    2: "Fluctuating",
    3: "Medium Slow",
    4: "Fast",
    5: "Slow",
}

EGG_GROUPS = {
    1: "Monster", 2: "Water 1", 3: "Bug", 4: "Flying", 5: "Field",
    6: "Fairy", 7: "Grass", 8: "Human-Like", 9: "Water 3", 10: "Mineral",
    11: "Amorphous", 12: "Water 2", 13: "Ditto", 14: "Dragon", 15: "Undiscovered",
}

# Exact Gen 7 (18-type) effectiveness chart: only non-1.0 entries stored
GEN7_TYPE_CHART = {
    "Normal":   {"Rock": 0.5, "Ghost": 0, "Steel": 0.5},
    "Fire":     {"Fire": 0.5, "Water": 0.5, "Grass": 2, "Ice": 2, "Bug": 2, "Rock": 0.5, "Dragon": 0.5, "Steel": 2},
    "Water":    {"Fire": 2, "Water": 0.5, "Grass": 0.5, "Ground": 2, "Rock": 2, "Dragon": 0.5},
    "Electric": {"Water": 2, "Electric": 0.5, "Grass": 0.5, "Ground": 0, "Flying": 2, "Dragon": 0.5},
    "Grass":    {"Fire": 0.5, "Water": 2, "Grass": 0.5, "Poison": 0.5, "Ground": 2, "Flying": 0.5, "Bug": 0.5, "Rock": 2, "Dragon": 0.5, "Steel": 0.5},
    "Ice":      {"Fire": 0.5, "Water": 0.5, "Grass": 2, "Ice": 0.5, "Ground": 2, "Flying": 2, "Dragon": 2, "Steel": 0.5},
    "Fighting": {"Normal": 2, "Ice": 2, "Poison": 0.5, "Flying": 0.5, "Psychic": 0.5, "Bug": 0.5, "Rock": 2, "Ghost": 0, "Dark": 2, "Steel": 2, "Fairy": 0.5},
    "Poison":   {"Grass": 2, "Poison": 0.5, "Ground": 0.5, "Rock": 0.5, "Ghost": 0.5, "Steel": 0, "Fairy": 2},
    "Ground":   {"Fire": 2, "Electric": 2, "Grass": 0.5, "Poison": 2, "Flying": 0, "Bug": 0.5, "Rock": 2, "Steel": 2},
    "Flying":   {"Electric": 0.5, "Grass": 2, "Fighting": 2, "Bug": 2, "Rock": 0.5, "Steel": 0.5},
    "Psychic":  {"Fighting": 2, "Poison": 2, "Psychic": 0.5, "Dark": 0, "Steel": 0.5},
    "Bug":      {"Fire": 0.5, "Grass": 2, "Fighting": 0.5, "Poison": 0.5, "Flying": 0.5, "Psychic": 2, "Ghost": 0.5, "Dark": 2, "Steel": 0.5, "Fairy": 0.5},
    "Rock":     {"Fire": 2, "Ice": 2, "Fighting": 0.5, "Ground": 0.5, "Flying": 2, "Bug": 2, "Steel": 0.5},
    "Ghost":    {"Normal": 0, "Psychic": 2, "Ghost": 2, "Dark": 0.5},
    "Dragon":   {"Dragon": 2, "Steel": 0.5, "Fairy": 0},
    "Dark":     {"Fighting": 0.5, "Psychic": 2, "Ghost": 2, "Dark": 0.5, "Fairy": 0.5},
    "Steel":    {"Fire": 0.5, "Water": 0.5, "Electric": 0.5, "Ice": 2, "Rock": 2, "Steel": 0.5, "Fairy": 2},
    "Fairy":    {"Fire": 0.5, "Fighting": 2, "Poison": 0.5, "Dragon": 2, "Dark": 2, "Steel": 0.5},
}

# Disambiguate the 3 LGPE TMs whose descriptions match another move
TM_DISAMBIG = {
    18: "U-turn",
    52: "Sludge Bomb",
    53: "Mega Drain",
}

# Alolan forms in LGPE: (nat, form_idx, display_name)
ALOLAN_FORMS = [
    (19, 1, "Alolan Rattata"),
    (20, 1, "Alolan Raticate"),
    (26, 1, "Alolan Raichu"),
    (27, 1, "Alolan Sandshrew"),
    (28, 1, "Alolan Sandslash"),
    (37, 1, "Alolan Vulpix"),
    (38, 1, "Alolan Ninetales"),
    (50, 1, "Alolan Diglett"),
    (51, 1, "Alolan Dugtrio"),
    (52, 1, "Alolan Meowth"),
    (53, 1, "Alolan Persian"),
    (74, 1, "Alolan Geodude"),
    (75, 1, "Alolan Graveler"),
    (76, 1, "Alolan Golem"),
    (88, 1, "Alolan Grimer"),
    (89, 1, "Alolan Muk"),
    (103, 1, "Alolan Exeggutor"),
    (105, 1, "Alolan Marowak"),
]

# Mega Evolutions in LGPE: (nat, form_idx, display_name, stone_name)
MEGA_FORMS = [
    (3, 1, "Mega Venusaur", "Venusaurite"),
    (6, 1, "Mega Charizard X", "Charizardite X"),
    (6, 2, "Mega Charizard Y", "Charizardite Y"),
    (9, 1, "Mega Blastoise", "Blastoisinite"),
    (15, 1, "Mega Beedrill", "Beedrillite"),
    (18, 1, "Mega Pidgeot", "Pidgeotite"),
    (65, 1, "Mega Alakazam", "Alakazite"),
    (80, 1, "Mega Slowbro", "Slowbronite"),
    (94, 1, "Mega Gengar", "Gengarite"),
    (115, 1, "Mega Kangaskhan", "Kangaskhanite"),
    (127, 1, "Mega Pinsir", "Pinsirite"),
    (130, 1, "Mega Gyarados", "Gyaradosite"),
    (142, 1, "Mega Aerodactyl", "Aerodactylite"),
    (150, 1, "Mega Mewtwo X", "Mewtwonite X"),
    (150, 2, "Mega Mewtwo Y", "Mewtwonite Y"),
]

# Partner forms & exclusive Move Tutor moves
PARTNER_FORMS = [
    (25, 8, "Partner Pikachu", ["Zippy Zap", "Splishy Splash", "Floaty Fall", "Pika Papow"]),
    (133, 1, "Partner Eevee", [
        "Bouncy Bubble", "Buzzy Buzz", "Sizzly Slide", "Glitzy Glow",
        "Baddy Bad", "Sappy Seed", "Freezy Frost", "Sparkly Swirl", "Veevee Volley",
    ]),
]

# Modified Evolutions mod (GameBanana #529538) overrides/additions
MOD_EVO_OVERRIDES = {
    "Kadabra": [{"into": "Alakazam", "text": "Level 42 (Mod) / Trade"}],
    "Machoke": [{"into": "Machamp", "text": "Level 42 (Mod) / Trade"}],
    "Graveler": [{"into": "Golem", "text": "Level 42 (Mod) / Trade"}],
    "Alolan Graveler": [{"into": "Alolan Golem", "text": "Level 42 (Mod) / Trade"}],
    "Haunter": [{"into": "Gengar", "text": "Level 42 (Mod) / Trade"}],
    "Meltan": [{"into": "Melmetal", "text": "Level 42 (Mod)"}],
}

MOD_EVO_ADDITIONS = {
    "Pikachu": [{"into": "Alolan Raichu", "text": "Ice Stone (Mod)"}],
    "Exeggcute": [{"into": "Alolan Exeggutor", "text": "Ice Stone (Mod)"}],
    "Cubone": [{"into": "Alolan Marowak", "text": "Ice Stone (Mod)"}],
}


def gender_str(g: int) -> str:
    if g == 255:
        return "Genderless"
    if g == 0:
        return "100% M"
    if g == 254:
        return "100% F"
    if g == 127:
        return "50% M, 50% F"
    if g == 31:
        return "87.5% M, 12.5% F"
    if g == 63:
        return "75% M, 25% F"
    if g == 191:
        return "25% M, 75% F"
    pct_f = round(g / 254.0 * 100.0, 1)
    pct_m = round(100.0 - pct_f, 1)
    return f"{pct_m:g}% M, {pct_f:g}% F"


def parse_waza_data(path: Path) -> list:
    """Parse BinLinker 'WD' waza_data.bin -> list of Move7 dicts."""
    b = path.read_bytes()
    assert b[:2] == b"WD"
    cnt = struct.unpack_from("<H", b, 2)[0]
    offs = [struct.unpack_from("<I", b, 4 + i * 4)[0] for i in range(cnt + 1)]
    out = []
    for i in range(cnt):
        chunk = b[offs[i] : offs[i + 1]]
        if len(chunk) < 0x28:
            out.append(None)
            continue
        t_idx = chunk[0]
        cat = MOVE_CATS.get(chunk[2], "Status")
        power = chunk[3]
        acc = chunk[4]
        pp = chunk[5]
        out.append({
            "type": TYPE_NAMES[t_idx] if t_idx < len(TYPE_NAMES) else "Normal",
            "cat": cat,
            "power": power,
            "acc": acc,
            "pp": pp,
        })
    return out


def parse_personal_entry(buf: bytes, idx: int) -> dict:
    off = idx * 0x54
    d = buf[off : off + 0x54]
    hp, atk, df, spe, spa, spd = d[0], d[1], d[2], d[3], d[4], d[5]
    t1 = TYPE_NAMES[d[6]] if d[6] < len(TYPE_NAMES) else "Normal"
    t2 = TYPE_NAMES[d[7]] if d[7] < len(TYPE_NAMES) else t1
    types = [t1] if t1 == t2 else [t1, t2]
    catch_rate = d[8]
    gender = d[0x12]
    growth = GROWTH_NAMES.get(d[0x15], "Medium Fast")
    eg1 = EGG_GROUPS.get(d[0x16])
    eg2 = EGG_GROUPS.get(d[0x17])
    egg_groups = [eg1] if (eg1 and eg1 == eg2) else [x for x in (eg1, eg2) if x]
    form_stats_index = struct.unpack_from("<H", d, 0x1C)[0]
    form_count = d[0x20]
    base_exp = struct.unpack_from("<H", d, 0x22)[0]
    height = struct.unpack_from("<H", d, 0x24)[0]
    weight = struct.unpack_from("<H", d, 0x26)[0]
    tm_bits = int.from_bytes(d[0x28:0x30], "little")
    tms = [f"TM{n:02d}" for n in range(1, 61) if (tm_bits >> (n - 1)) & 1]
    return {
        "stats": [hp, atk, df, spa, spd, spe],
        "types": types,
        "catchRate": catch_rate,
        "exp": base_exp,
        "growth": growth,
        "eggGroups": egg_groups,
        "gender": gender_str(gender),
        "height": height,
        "weight": weight,
        "formStatsIndex": form_stats_index,
        "formCount": form_count,
        "tmhm": tms,
    }


def parse_learnset(raw: bytes, move_names: list) -> list:
    out = []
    for i in range(0, len(raw) - 3, 4):
        mid, lv = struct.unpack_from("<HH", raw, i)
        if mid == 0xFFFF and lv == 0xFFFF:
            break
        if 0 < mid < len(move_names) and move_names[mid]:
            out.append([lv, move_names[mid]])
    return out


def parse_evolutions(path: Path, mon_names: list, item_names: list, alolan_by_nat: dict, is_alolan: bool = False) -> list:
    if not path.exists():
        return []
    b = path.read_bytes()
    out = []
    for i in range(0, len(b) - 7, 8):
        method, arg, sp, form_lv = struct.unpack_from("<HHHH", b, i)
        if method == 0 or sp == 0 or sp >= len(mon_names):
            continue
        form = form_lv & 0xFF
        lv = (form_lv >> 8) & 0xFF
        target_name = mon_names[sp]
        if (is_alolan or form == 1) and sp in alolan_by_nat and form != 0:
            target_name = alolan_by_nat[sp]
        if method == 4:  # Level up
            text = f"Level {lv}"
        elif method == 5:  # Trade
            text = "Trade"
        elif method == 8:  # Use item
            iname = item_names[arg] if arg < len(item_names) else f"Item #{arg}"
            text = iname
        elif method == 1:  # Friendship
            text = "High Friendship"
        else:
            text = f"Level {lv}" if lv else "Special"
        out.append({"into": target_name, "text": text})
    return out


def main():
    msg = ROMFS / "message" / "English" / "common"
    mon_names = read_text_file(msg / "monsname.dat")
    move_names = read_text_file(msg / "wazaname.dat")
    move_descs = read_text_file(msg / "wazainfo.dat")
    item_names = read_text_file(msg / "itemname.dat")
    item_descs = read_text_file(msg / "iteminfo.dat")
    zukan_flavor = read_text_file(msg / "zukan_comment_A.dat")

    # Resolve TM01..TM60 move names
    def normd(s):
        return re.sub(r"\s+", " ", s).strip()

    desc_to_move = {}
    for mid, d in enumerate(move_descs):
        if mid > 0 and d and mid < len(move_names) and move_names[mid]:
            desc_to_move.setdefault(normd(d), []).append(move_names[mid])

    tms = {}
    for n in range(1, 61):
        key = f"TM{n:02d}"
        if n in TM_DISAMBIG:
            tms[key] = TM_DISAMBIG[n]
        else:
            cands = desc_to_move.get(normd(item_descs[327 + n]), [])
            tms[key] = cands[0] if cands else key

    waza_raw = parse_waza_data(ROMFS / "pokelib" / "waza" / "waza_data.bin")
    personal_buf = (ROMFS / "pokelib" / "personal" / "personal_total.bin").read_bytes()
    learnsets_raw = read_gfpak(ROMFS / "archive" / "waza_oboe.gfpak")

    alolan_by_nat = {nat: name for nat, _, name in ALOLAN_FORMS}

    # Build ordered list of entries: #1..151 + #808 Meltan + #809 Melmetal, then Alolan forms, Partner forms, Mega forms
    species_list = []
    used_moves = set(tms.values())

    def make_entry(dex_id, nat, form_idx, p_idx, name, is_alolan=False, is_mega=False, tutor_moves=None, sprite_key=None):
        p = parse_personal_entry(personal_buf, p_idx)
        ls = parse_learnset(learnsets_raw[p_idx], move_names) if p_idx < len(learnsets_raw) else []
        for _, mname in ls:
            used_moves.add(mname)
        for tm in tutor_moves or []:
            used_moves.add(tm)

        if is_mega:
            evos = []
        elif name in MOD_EVO_OVERRIDES:
            evos = list(MOD_EVO_OVERRIDES[name])
        elif name.startswith("Partner "):
            evos = []
        else:
            evos = parse_evolutions(
                ROMFS / "pokelib" / "evolution" / f"evo_{p_idx:03d}.bin",
                mon_names, item_names, alolan_by_nat, is_alolan=is_alolan,
            )
            if name in MOD_EVO_ADDITIONS:
                evos.extend(MOD_EVO_ADDITIONS[name])

        # Add Mega Evolution links on base forms
        for m_nat, _, m_name, stone in MEGA_FORMS:
            if not is_alolan and not is_mega and not name.startswith("Partner ") and nat == m_nat:
                evos.append({"into": m_name, "text": f"Mega Evolve ({stone})"})

        flavor = zukan_flavor[nat] if nat < len(zukan_flavor) else ""
        if is_alolan:
            flavor = f"Alolan regional form. {flavor}".strip()
        elif is_mega:
            flavor = f"Mega Evolution (in-battle form). {flavor}".strip()
        elif name.startswith("Partner "):
            flavor = f"Starter partner Pokémon with boosted stats and exclusive Move Tutor moves. Cannot evolve."

        entry = {
            "id": dex_id,
            "nat": nat,
            "name": name,
            "types": p["types"],
            "stats": p["stats"],
            "abilities": [],
            "catchRate": p["catchRate"],
            "exp": p["exp"],
            "growth": p["growth"],
            "eggGroups": p["eggGroups"],
            "gender": p["gender"],
            "heldItems": [],
            "evolutions": evos,
            "learnset": ls,
            "tmhm": p["tmhm"],
            "tutor": list(tutor_moves or []),
            "eggMoves": [],
            "prevo": None,
            "category": "",
            "height": p["height"],
            "weight": p["weight"],
            "flavor": flavor,
        }
        if sprite_key:
            entry["spriteKey"] = sprite_key
        if is_alolan:
            entry["formTag"] = "Alolan"
        elif is_mega:
            entry["formTag"] = "Mega"
        elif name.startswith("Partner "):
            entry["formTag"] = "Partner"
        return entry

    # 1) Base 153 Kanto species
    base_nats = list(range(1, 152)) + [808, 809]
    dex_id = 1
    for nat in base_nats:
        species_list.append(make_entry(dex_id, nat, 0, nat, mon_names[nat]))
        dex_id += 1

    # 2) Partner Pikachu & Partner Eevee
    for nat, fidx, pname, t_moves in PARTNER_FORMS:
        base_p = parse_personal_entry(personal_buf, nat)
        p_idx = base_p["formStatsIndex"] + (fidx - 1)
        species_list.append(make_entry(dex_id, nat, fidx, p_idx, pname, tutor_moves=t_moves, sprite_key=str(nat)))
        dex_id += 1

    # 3) 18 Alolan Forms
    for nat, fidx, aname in ALOLAN_FORMS:
        base_p = parse_personal_entry(personal_buf, nat)
        p_idx = base_p["formStatsIndex"] + (fidx - 1)
        species_list.append(make_entry(dex_id, nat, fidx, p_idx, aname, is_alolan=True, sprite_key=f"{nat}_{fidx}"))
        dex_id += 1

    # 4) 15 Mega Evolutions
    for nat, fidx, mname, stone in MEGA_FORMS:
        base_p = parse_personal_entry(personal_buf, nat)
        p_idx = base_p["formStatsIndex"] + (fidx - 1)
        species_list.append(make_entry(dex_id, nat, fidx, p_idx, mname, is_mega=True, sprite_key=f"{nat}_{fidx}"))
        dex_id += 1

    # Fill prevo links from evolutions
    by_name = {s["name"]: s for s in species_list}
    for s in species_list:
        for ev in s["evolutions"]:
            tgt = by_name.get(ev["into"])
            if tgt and tgt["prevo"] is None:
                tgt["prevo"] = s["name"]

    # Build moves dict (all moves in waza_data that are real LGPE moves)
    moves_dict = {}
    for mid in range(1, min(len(waza_raw), len(move_names))):
        mname = move_names[mid]
        md = waza_raw[mid]
        if not mname or not md or mname.startswith("—") or mname == "-":
            continue
        # Include all moves used by species learnsets/TMs/tutors + standard Gen 1-7 moves up to 742
        if mname in used_moves or mid <= 742:
            if mname not in moves_dict:
                moves_dict[mname] = md

    dex_obj = {
        "gen": 7,
        "types": TYPE_NAMES,
        "noAbilities": True,
        "noHeldItems": True,
        "modNote": "Includes Modified Evolutions mod (GameBanana #529538): trade evolutions at Lv. 42, Meltan → Melmetal at Lv. 42, and Ice Stone → Alolan Raichu / Exeggutor / Marowak.",
        "species": species_list,
        "moves": moves_dict,
        "tms": tms,
        "typeChart": GEN7_TYPE_CHART,
    }

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "dex.js"
    js = (
        'window.GAME_DATA = window.GAME_DATA || {}; '
        'window.GAME_DATA["lgpe"] = window.GAME_DATA["lgpe"] || {};\n'
        'window.GAME_DATA["lgpe"].dex = ' + json.dumps(dex_obj, ensure_ascii=False, separators=(",", ":")) + ";\n"
    )
    out_path.write_text(js, encoding="utf-8")
    print(f"Wrote {out_path} ({len(species_list)} species/forms, {len(moves_dict)} moves, {len(tms)} TMs)")


if __name__ == "__main__":
    main()
