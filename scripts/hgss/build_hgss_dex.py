#!/usr/bin/env python3
"""Build assets/data/hgss/dex.js from the HeartGold ROM + pret/pokeheartgold decomp."""

import json
import re
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DECOMP = ROOT / ".repo" / "pokeheartgold"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from nds import NdsRom  # noqa: E402

TYPES = [
    "Normal", "Fighting", "Flying", "Poison", "Ground", "Rock", "Bug", "Ghost", "Steel",
    "???", "Fire", "Water", "Grass", "Electric", "Psychic", "Ice", "Dragon", "Dark",
]

TYPE_CONST_MAP = {
    "TYPE_NORMAL": "Normal", "TYPE_FIGHTING": "Fighting", "TYPE_FLYING": "Flying",
    "TYPE_POISON": "Poison", "TYPE_GROUND": "Ground", "TYPE_ROCK": "Rock",
    "TYPE_BUG": "Bug", "TYPE_GHOST": "Ghost", "TYPE_STEEL": "Steel",
    "TYPE_MYSTERY": "???", "TYPE_FIRE": "Fire", "TYPE_WATER": "Water",
    "TYPE_GRASS": "Grass", "TYPE_ELECTRIC": "Electric", "TYPE_PSYCHIC": "Psychic",
    "TYPE_ICE": "Ice", "TYPE_DRAGON": "Dragon", "TYPE_DARK": "Dark",
}

GROWTH_MAP = {
    "MEDIUM_FAST": "Medium Fast",
    "ERRATIC": "Erratic",
    "FLUCTUATING": "Fluctuating",
    "MEDIUM_SLOW": "Medium Slow",
    "FAST": "Fast",
    "SLOW": "Slow",
}

EGG_GROUP_MAP = {
    "EGG_GROUP_MONSTER": "Monster",
    "EGG_GROUP_WATER_1": "Water 1",
    "EGG_GROUP_BUG": "Bug",
    "EGG_GROUP_FLYING": "Flying",
    "EGG_GROUP_FIELD": "Field",
    "EGG_GROUP_FAIRY": "Fairy",
    "EGG_GROUP_GRASS": "Grass",
    "EGG_GROUP_HUMAN_LIKE": "Human-Like",
    "EGG_GROUP_WATER_3": "Water 3",
    "EGG_GROUP_MINERAL": "Mineral",
    "EGG_GROUP_AMORPHOUS": "Amorphous",
    "EGG_GROUP_WATER_2": "Water 2",
    "EGG_GROUP_DITTO": "Ditto",
    "EGG_GROUP_DRAGON": "Dragon",
    "EGG_GROUP_UNDISCOVERED": "No Eggs",
}

SPECIAL_SPECIES_NAMES = {
    29: "Nidoran♀",
    32: "Nidoran♂",
    83: "Farfetch'd",
    122: "Mr. Mime",
    233: "Porygon2",
    250: "Ho-Oh",
    439: "Mime Jr.",
    474: "Porygon-Z",
}

# Gen 4 type chart (identical to Gen 3; Physical/Special is per-move in Gen 4)
TYPE_CHART = {
    "Normal": {"Rock": 0.5, "Ghost": 0, "Steel": 0.5},
    "Fire": {"Fire": 0.5, "Water": 0.5, "Grass": 2, "Ice": 2, "Bug": 2, "Rock": 0.5, "Dragon": 0.5, "Steel": 2},
    "Water": {"Fire": 2, "Water": 0.5, "Grass": 0.5, "Ground": 2, "Rock": 2, "Dragon": 0.5},
    "Electric": {"Water": 2, "Electric": 0.5, "Grass": 0.5, "Ground": 0, "Flying": 2, "Dragon": 0.5},
    "Grass": {"Fire": 0.5, "Water": 2, "Grass": 0.5, "Poison": 0.5, "Ground": 2, "Flying": 0.5, "Bug": 0.5, "Rock": 2, "Dragon": 0.5, "Steel": 0.5},
    "Ice": {"Fire": 0.5, "Water": 0.5, "Grass": 2, "Ice": 0.5, "Ground": 2, "Flying": 2, "Dragon": 2, "Steel": 0.5},
    "Fighting": {"Normal": 2, "Ice": 2, "Poison": 0.5, "Flying": 0.5, "Psychic": 0.5, "Bug": 0.5, "Rock": 2, "Ghost": 0, "Dark": 2, "Steel": 2},
    "Poison": {"Grass": 2, "Poison": 0.5, "Ground": 0.5, "Rock": 0.5, "Ghost": 0.5, "Steel": 0},
    "Ground": {"Fire": 2, "Electric": 2, "Grass": 0.5, "Poison": 2, "Flying": 0, "Bug": 0.5, "Rock": 2, "Steel": 2},
    "Flying": {"Electric": 0.5, "Grass": 2, "Fighting": 2, "Bug": 2, "Rock": 0.5, "Steel": 0.5},
    "Psychic": {"Fighting": 2, "Poison": 2, "Psychic": 0.5, "Dark": 0, "Steel": 0.5},
    "Bug": {"Fire": 0.5, "Grass": 2, "Fighting": 0.5, "Poison": 0.5, "Flying": 0.5, "Psychic": 2, "Ghost": 0.5, "Dark": 2, "Steel": 0.5},
    "Rock": {"Fire": 2, "Ice": 2, "Fighting": 0.5, "Ground": 0.5, "Flying": 2, "Bug": 2, "Steel": 0.5},
    "Ghost": {"Normal": 0, "Psychic": 2, "Ghost": 2, "Dark": 0.5, "Steel": 0.5},
    "Dragon": {"Dragon": 2, "Steel": 0.5},
    "Dark": {"Fighting": 0.5, "Psychic": 2, "Ghost": 2, "Dark": 0.5, "Steel": 0.5},
    "Steel": {"Fire": 0.5, "Water": 0.5, "Electric": 0.5, "Ice": 2, "Rock": 2, "Steel": 0.5},
}


def load_msg(num: int):
    path = DECOMP / "files" / "msgdata" / "msg" / f"msg_{num:04d}.json"
    d = json.loads(path.read_text(encoding="utf-8"))
    out = []
    for entry in d.get("messages", []):
        t = entry.get("en_US", "")
        if isinstance(t, list):
            t = "".join(t)
        t = t.replace("\n", " ").replace("\r", " ").replace("\f", " ")
        t = re.sub(r"\s+", " ", t).strip()
        out.append(t)
    return out


def parse_constants(rel_path: str, prefix: str):
    txt = (DECOMP / rel_path).read_text(encoding="utf-8")
    by_name = {}
    by_id = {}
    for m in re.finditer(rf"#define\s+({prefix}\w+)\s+(\d+)", txt):
        nm, val = m.group(1), int(m.group(2))
        by_name[nm] = val
        by_id.setdefault(val, nm)
    return by_name, by_id


def clean_species_name(sp_id: int, raw: str) -> str:
    if sp_id in SPECIAL_SPECIES_NAMES:
        return SPECIAL_SPECIES_NAMES[sp_id]
    # MSG 0237 is ALL CAPS (e.g., BULBASAUR)
    s = raw.title()
    s = s.replace("'S", "'s")
    return s


def gender_text(ratio) -> str:
    # personal.json stores genderRatio as female fraction or string "GENDER_UNKNOWN"
    if isinstance(ratio, str):
        if "UNKNOWN" in ratio or "LESS" in ratio:
            return "Genderless"
        try:
            ratio = float(ratio)
        except ValueError:
            return "Genderless"
    if ratio is None or ratio < 0:
        return "Genderless"
    if ratio == 0:
        return "100% M"
    if ratio == 1:
        return "100% F"
    f_pct = round(ratio * 100, 1)
    m_pct = round((1 - ratio) * 100, 1)
    def fmt(v):
        return f"{int(v)}" if v == int(v) else f"{v:.1f}"
    return f"{fmt(m_pct)}% M, {fmt(f_pct)}% F"


def main():
    rom_path = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "Pokemon - HeartGold Version (USA).nds"
    rom = NdsRom(rom_path)

    sp_names_raw = load_msg(237)
    sp_cats_raw = load_msg(816)
    sp_flavors = load_msg(803)  # HeartGold Pokédex flavor entries
    move_names = load_msg(750)
    ability_names = load_msg(720)
    item_names = load_msg(222)

    sp_by_const, sp_const_by_id = parse_constants("include/constants/species.h", "SPECIES_")
    move_by_const, move_const_by_id = parse_constants("include/constants/moves.h", "MOVE_")
    item_by_const, _ = parse_constants("include/constants/items.h", "ITEM_")
    ab_by_const, _ = parse_constants("include/constants/abilities.h", "ABILITY_")

    species_names = {i: clean_species_name(i, sp_names_raw[i]) for i in range(1, 494)}

    def item_name_from_const(c: str) -> str:
        iid = item_by_const.get(c, 0)
        return item_names[iid] if 0 < iid < len(item_names) else c.replace("ITEM_", "").replace("_", " ").title()

    def move_name_from_const(c: str) -> str:
        mid = move_by_const.get(c, 0)
        return move_names[mid] if 0 < mid < len(move_names) else c.replace("MOVE_", "").replace("_", " ").title()

    def ability_name_from_const(c: str) -> str:
        aid = ab_by_const.get(c, 0)
        return ability_names[aid] if 0 < aid < len(ability_names) else c.replace("ABILITY_", "").replace("_", " ").title()

    # 1. Moves table from ROM a/0/1/1 (waza_tbl)
    wt = rom.read_narc("a/0/1/1")
    cat_map = {0: "Physical", 1: "Special", 2: "Status"}
    moves_out = {}
    for mid in range(1, min(len(wt), len(move_names))):
        mn = move_names[mid]
        if not mn or mn == "-" or len(wt[mid]) < 8:
            continue
        eff, cat, power, mtype, acc, pp, _ech, _rng = struct.unpack_from("<HBBBBBBH", wt[mid], 0)
        moves_out[mn] = {
            "type": TYPES[mtype] if mtype < len(TYPES) else "Normal",
            "cat": cat_map.get(cat, "Status"),
            "power": power,
            "acc": acc,
            "pp": pp,
        }

    # 2. TMs & HMs from src/item.c (sTMHMMoves)
    item_c = (DECOMP / "src" / "item.c").read_text(encoding="utf-8")
    tm_m = re.search(r"sTMHMMoves\[\]\s*=\s*\{([^}]+)\}", item_c, re.S)
    tm_consts = re.findall(r"MOVE_\w+", tm_m.group(1))
    tms_out = {}
    for idx, mc in enumerate(tm_consts):
        code = f"TM{idx + 1:02d}" if idx < 92 else f"HM{idx - 91:02d}"
        tms_out[code] = move_name_from_const(mc)

    # 3. Level-up learnsets from ROM a/0/3/3 (wotbl)
    wo = rom.read_narc("a/0/3/3")
    learnsets = {}
    for sp in range(1, 494):
        raw = wo[sp]
        entries = []
        for off in range(0, len(raw) - 1, 2):
            v, = struct.unpack_from("<H", raw, off)
            if v == 0xFFFF:
                break
            mid = v & 0x1FF
            lv = v >> 9
            if 0 < mid < len(move_names):
                entries.append([lv, move_names[mid]])
        learnsets[sp] = entries

    # 4. Egg moves from ROM a/2/2/9 (egg_move_list)
    egg_raw = rom.read_narc("a/2/2/9")[0]
    egg_u16 = struct.unpack(f"<{len(egg_raw) // 2}H", egg_raw)
    egg_moves = {}
    cur_sp = None
    for v in egg_u16:
        if v == 0xFFFF:
            break
        if v > 20000:
            cur_sp = v - 20000
            egg_moves[cur_sp] = []
        elif cur_sp is not None and 0 < v < len(move_names):
            egg_moves[cur_sp].append(move_names[v])

    # 5. Move tutors from files/fielddata/wazaoshie/waza_oshie.json
    wz = json.loads((DECOMP / "files" / "fielddata" / "wazaoshie" / "waza_oshie.json").read_text(encoding="utf-8"))
    tutors = {}
    for row in wz.get("tutor", []):
        sp_id = sp_by_const.get(row["mon"])
        if sp_id and 1 <= sp_id <= 493:
            tlist = []
            for tm in row.get("moves", []):
                mc = "MOVE_" + tm[len("TUTOR_"):] if tm.startswith("TUTOR_") else tm
                mn = move_name_from_const(mc)
                if mn not in tlist:
                    tlist.append(mn)
            tutors[sp_id] = tlist

    # 6. Evolutions from files/poketool/personal/evo.json
    evo_json = json.loads((DECOMP / "files" / "poketool" / "personal" / "evo.json").read_text(encoding="utf-8"))
    evos_by_sp = {}
    prevo_of = {}

    def fmt_evo(ev):
        m = ev["method"]
        p = ev.get("param", 0)
        if m == "EVO_LEVEL":
            return f"Level {p}"
        if m == "EVO_FRIENDSHIP":
            return "High friendship"
        if m == "EVO_FRIENDSHIP_DAY":
            return "High friendship (Day)"
        if m == "EVO_FRIENDSHIP_NIGHT":
            return "High friendship (Night)"
        if m == "EVO_STONE":
            return f"Use {item_name_from_const(p) if isinstance(p, str) else item_names[p]}"
        if m == "EVO_STONE_MALE":
            return f"Use {item_name_from_const(p) if isinstance(p, str) else item_names[p]} (Male)"
        if m == "EVO_STONE_FEMALE":
            return f"Use {item_name_from_const(p) if isinstance(p, str) else item_names[p]} (Female)"
        if m == "EVO_TRADE":
            return "Trade"
        if m == "EVO_TRADE_ITEM":
            return f"Trade holding {item_name_from_const(p) if isinstance(p, str) else item_names[p]}"
        if m == "EVO_LEVEL_ATK_GT_DEF":
            return f"Level {p} (Atk > Def)"
        if m == "EVO_LEVEL_ATK_EQ_DEF":
            return f"Level {p} (Atk = Def)"
        if m == "EVO_LEVEL_ATK_LT_DEF":
            return f"Level {p} (Atk < Def)"
        if m == "EVO_LEVEL_PID_LO":
            return f"Level {p} (random)"
        if m == "EVO_LEVEL_PID_HI":
            return f"Level {p} (random)"
        if m == "EVO_LEVEL_NINJASK":
            return f"Level {p}"
        if m == "EVO_LEVEL_SHEDINJA":
            return f"Level {p} (needs an empty party slot & Poké Ball)"
        if m == "EVO_BEAUTY":
            return f"High Beauty (≥{p})"
        if m == "EVO_ITEM_DAY":
            return f"Level up holding {item_name_from_const(p) if isinstance(p, str) else item_names[p]} (Day)"
        if m == "EVO_ITEM_NIGHT":
            return f"Level up holding {item_name_from_const(p) if isinstance(p, str) else item_names[p]} (Night)"
        if m == "EVO_HAS_MOVE":
            return f"Level up knowing {move_name_from_const(p) if isinstance(p, str) else move_names[p]}"
        if m == "EVO_OTHER_PARTY_MON":
            sid = sp_by_const.get(p, 0) if isinstance(p, str) else p
            return f"Level up with {species_names.get(sid, str(p))} in party"
        if m == "EVO_LEVEL_MALE":
            return f"Level {p} (Male)"
        if m == "EVO_LEVEL_FEMALE":
            return f"Level {p} (Female)"
        if m == "EVO_CORONET":
            return "Level up at Mt. Coronet (Sinnoh)"
        if m == "EVO_ETERNA":
            return "Level up at Moss Rock (Sinnoh)"
        if m == "EVO_ROUTE217":
            return "Level up at Ice Rock (Sinnoh)"
        return m

    for row in evo_json.get("evoTable", []):
        base_id = sp_by_const.get(row["baseSpecies"])
        if not base_id or base_id > 493:
            continue
        elist = []
        for ev in row.get("evos", []):
            tgt_id = sp_by_const.get(ev["target"])
            if not tgt_id or tgt_id > 493:
                continue
            elist.append({"into": species_names[tgt_id], "text": fmt_evo(ev)})
            prevo_of.setdefault(tgt_id, species_names[base_id])
        evos_by_sp[base_id] = elist

    # 7. Height / weight from zukan_data.json
    zk = json.loads((DECOMP / "files" / "application" / "zukanlist" / "zkn_data" / "zukan_data.json").read_text(encoding="utf-8"))
    hw_by_sp = {}
    for row in zk.get("mon_stats", []):
        sid = sp_by_const.get(row["species"])
        if sid:
            hw_by_sp[sid] = (row["height"], row["weight"])

    # 8. Personal stats from personal.json
    pers = json.loads((DECOMP / "files" / "poketool" / "personal" / "personal.json").read_text(encoding="utf-8"))["baseStats"]
    species_out = []
    for sp in range(1, 494):
        p = pers[sp]
        types = []
        for tc in p["types"]:
            tn = TYPE_CONST_MAP.get(tc, "Normal")
            if tn not in types:
                types.append(tn)
        abilities = []
        for ac in p["abilities"]:
            if ac != "ABILITY_NONE":
                an = ability_name_from_const(ac)
                if an not in abilities:
                    abilities.append(an)
        eggs = []
        for ec in p["eggGroups"]:
            en = EGG_GROUP_MAP.get(ec, ec)
            if en not in eggs:
                eggs.append(en)
        held = []
        for idx, ic in enumerate(p["items"]):
            if ic != "ITEM_NONE":
                nm = item_name_from_const(ic)
                tag = "50%" if idx == 0 else "5%"
                held.append(f"{nm} ({tag})")
        # Collapse duplicate common/rare held item (100% / 55%)
        if len(held) == 2 and p["items"][0] == p["items"][1]:
            held = [f"{item_name_from_const(p['items'][0])} (50% / 5%)"]
        tmhm = [f"TM{t:02d}" for t in p.get("tms", [])] + [f"HM{h:02d}" for h in p.get("hms", [])]
        cat_txt = sp_cats_raw[sp] if sp < len(sp_cats_raw) else ""
        cat_txt = re.sub(r"\s*Pokémon$", "", cat_txt).strip()
        flavor = sp_flavors[sp] if sp < len(sp_flavors) else ""
        h, w = hw_by_sp.get(sp, (0, 0))
        species_out.append({
            "id": sp,
            "nat": sp,
            "name": species_names[sp],
            "types": types,
            # PokéAtlas stat order: HP, Atk, Def, Sp.Atk, Sp.Def, Speed
            "stats": [p["hp"], p["atk"], p["def"], p["spatk"], p["spdef"], p["speed"]],
            "abilities": abilities,
            "catchRate": p["catchRate"],
            "exp": p["expYield"],
            "growth": GROWTH_MAP.get(p["growthRate"], p["growthRate"]),
            "eggGroups": eggs,
            "gender": gender_text(p["genderRatio"]),
            "heldItems": held,
            "evolutions": evos_by_sp.get(sp, []),
            "learnset": learnsets.get(sp, []),
            "tmhm": tmhm,
            "tutor": tutors.get(sp, []),
            "eggMoves": egg_moves.get(sp, []),
            "prevo": prevo_of.get(sp),
            "category": cat_txt,
            "height": h,
            "weight": w,
            "flavor": flavor,
        })

    dex_obj = {
        "gen": 4,
        "species": species_out,
        "moves": moves_out,
        "tms": tms_out,
        "typeChart": TYPE_CHART,
    }
    out_path = ROOT / "assets" / "data" / "hgss" / "dex.js"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write('window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["hgss"] = window.GAME_DATA["hgss"] || {};\n')
        f.write('window.GAME_DATA["hgss"].dex = ')
        json.dump(dex_obj, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")
    print(f"Wrote {out_path}: {len(species_out)} species, {len(moves_out)} moves, {len(tms_out)} TMs/HMs")
    # Spot check
    for sp in [1, 152, 249, 250, 448, 493]:
        s = species_out[sp - 1]
        print(f"  #{s['nat']} {s['name']}: {s['types']} stats={s['stats']} evos={s['evolutions']} ls={len(s['learnset'])} tm={len(s['tmhm'])} tut={len(s['tutor'])} egg={len(s['eggMoves'])}")


if __name__ == "__main__":
    main()
