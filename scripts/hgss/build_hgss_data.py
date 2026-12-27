#!/usr/bin/env python3
"""Build Pokémon HeartGold & SoulSilver maps, markers, and encounters directly
from Pokemon - HeartGold Version (USA).nds + pret/pokeheartgold decomp.

Outputs:
  assets/maps/hgss/johto.png
  assets/maps/hgss/kanto.png
  assets/data/hgss/map.js
"""

import csv
import json
import math
import os
import re
import struct
import sys
import time
from collections import defaultdict, deque
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
DECOMP = ROOT / ".repo" / "pokeheartgold"
sys.path.insert(0, str(HERE))
from nds import NdsRom  # noqa: E402
from render_engine import HgssRenderer, TILT, BASE_Y_OVERWORLD  # noqa: E402

GAME_ID = "hgss"
OUT_DATA = ROOT / "assets" / "data" / GAME_ID
OUT_MAPS = ROOT / "assets" / "maps" / GAME_ID
SPR_OW = "assets/sprites/hgss/ow/"
SPR_TR = "assets/sprites/hgss/trainers/"

# Excluded map prefixes / patterns (link rooms, Wi-Fi, unused, duplicates, dummy exteriors, battle-facility inner rooms, minigames)
EXCLUDE_MAP_RE = re.compile(
    r"^MAP_(EVERYWHERE|NOTHING|UNION$|DIRECT|WIFI|BATTLE_TOWER_(MULTI|BATTLE|CORRIDOR|ELEVATOR|SALON)|"
    r"BATTLE_HALL|BATTLE_CASTLE|BATTLE_ARCADE|BATTLE_FACTORY|BATTLE_FRONTIER_BATTLE_|"
    r"POKEATHLON_(COURSE|LOBBY|DOME_STADIUM|ROOMS|MEDAL)|"
    r"GLOBAL_TERMINAL|PAL_PARK_LOBBY|SAFARI_ZONE_(AREA|0\d|1\d|ENTRANCE_EXTERIOR$)|"
    r"NATIONAL_PARK_BUG_CATCHING_CONTEST$|MOUNT_MOON_SQUARE_CLEFAIRY_EVENT$|ROUTE_10_POWER_PLANT_BROKEN$|"
    r"POKEMON_CENTER_2F|.*_POKECENTER_(2F|B1F|UNUSED)|"
    r"UNKNOWN_|TEST_|.*_ELEVATOR$|.*_DIRECT|MYSTERY_ZONE|.*_SINJOH_EVENT|"
    r".*_GAME_CORNER_JP$|.*_EMPTY$|.*_UNUSED(?:_\w+)?$|.*_WIFI_ROOM$)"
)

# Maps whose interiors are copy-pasted standard Marts/PokéCenters (keep their shop/heal marker on overworld door)
COLLAPSE_INTERIOR_RE = re.compile(r"^MAP_.*_(POKECENTER_1F|POKEMART)$")

# Boss trainer classes
BOSS_CLASSES = {
    "TRAINERCLASS_LEADER_FALKNER", "TRAINERCLASS_LEADER_BUGSY", "TRAINERCLASS_LEADER_WHITNEY",
    "TRAINERCLASS_LEADER_MORTY", "TRAINERCLASS_LEADER_JASMINE", "TRAINERCLASS_LEADER_CHUCK",
    "TRAINERCLASS_LEADER_PRYCE", "TRAINERCLASS_LEADER_CLAIR",
    "TRAINERCLASS_LEADER_BROCK", "TRAINERCLASS_LEADER_MISTY", "TRAINERCLASS_LEADER_LT_SURGE",
    "TRAINERCLASS_LEADER_ERIKA", "TRAINERCLASS_LEADER_JANINE", "TRAINERCLASS_LEADER_SABRINA",
    "TRAINERCLASS_LEADER_BLAINE", "TRAINERCLASS_LEADER_BLUE",
    "TRAINERCLASS_ELITE_FOUR_WILL", "TRAINERCLASS_ELITE_FOUR_KOGA",
    "TRAINERCLASS_ELITE_FOUR_BRUNO", "TRAINERCLASS_ELITE_FOUR_KAREN",
    "TRAINERCLASS_CHAMPION", "TRAINERCLASS_PKMN_TRAINER_RED",
    "TRAINERCLASS_RIVAL", "TRAINERCLASS_PASSERBY",
    "TRAINERCLASS_EXECUTIVE_ARCHER", "TRAINERCLASS_EXECUTIVE_ARIANA",
    "TRAINERCLASS_EXECUTIVE_PETREL", "TRAINERCLASS_EXECUTIVE_PROTON",
    "TRAINERCLASS_ROCKET_BOSS", "TRAINERCLASS_KIMONO_GIRL", "TRAINERCLASS_MYSTICALMAN", "TRAINERCLASS_MYSTERY_MAN",
    "TRAINERCLASS_ELDER",
}

LAND_SLOT_RATES = [20, 20, 10, 10, 10, 10, 5, 5, 4, 4, 1, 1]
SURF_SLOT_RATES = [60, 30, 5, 4, 1]
ROCK_SLOT_RATES = [90, 10]
FISH_SLOT_RATES = [40, 30, 15, 10, 5]
HEADBUTT_SLOT_RATES = [50, 15, 15, 10, 5, 5]

# Nice human labels for map names when mapsec alone isn't specific enough
FLOOR_RE = re.compile(r"_(B?\d+F|ROOF|EXTERIOR|ENTRANCE|GATE|HALL|LOBBY|SUMMIT|CHAMBER|ROOM|TUNNEL|CABIN|DECK|ENGINE_ROOM|CORRIDOR|SOUTH|NORTH|EAST|WEST|CENTER|BASEMENT|UNDERGROUND|GYM|MART|LAB|HOUSE\w*|OFFICE|DEPT_STORE_\w+|RADIO_TOWER_\w+|GAME_CORNER|LIGHTHOUSE_\w+|SPROUT_TOWER_\w+|BELL_TOWER_\w+|BURNED_TOWER_\w+|SLOWPOKE_WELL_\w+|UNION_CAVE_\w+|MT_MORTAR_\w+|ICE_PATH_\w+|WHIRL_ISLANDS_\w+|DRAGONS_DEN_\w+|VICTORY_ROAD_\w+|MOUNT_SILVER_\w+|CERULEAN_CAVE_\w+|SEAFOAM_ISLANDS_\w+|ROCK_TUNNEL_\w+|DIGLETTS_CAVE_\w+|TOHJO_FALLS|POWER_PLANT|SILPH_CO_\w+)$")


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", str(s or "").lower().replace("♀", "f").replace("♂", "m").replace("é", "e"))


def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", str(s or "").lower().replace("é", "e"))


def load_msg(num: int):
    path = DECOMP / "files" / "msgdata" / "msg" / f"msg_{num:04d}.json"
    d = json.loads(path.read_text(encoding="utf-8"))
    out = []
    for entry in d.get("messages", []):
        t = entry.get("en_US", "")
        if isinstance(t, list):
            t = "".join(t)
        t = re.sub(r"\s+", " ", t.replace("\n", " ").replace("\r", " ").replace("\f", " ")).strip()
        out.append(t)
    return out


def parse_defines(rel_path: str, prefix: str):
    txt = (DECOMP / rel_path).read_text(encoding="utf-8")
    by_name, by_id = {}, {}
    for m in re.finditer(rf"#define\s+({prefix}\w+)\s+(\d+)", txt):
        by_name[m.group(1)] = int(m.group(2))
        by_id.setdefault(int(m.group(2)), m.group(1))
    return by_name, by_id


def pretty_map_name(map_const: str, mapsec_name: str = "") -> str:
    s = map_const[4:] if map_const.startswith("MAP_") else map_const
    parts = s.split("_")
    out = []
    for p in parts:
        if re.match(r"^B?\d+F$", p):
            out.append(p)
        elif p in ("SS", "HQ", "PC", "TM", "HM"):
            out.append(p)
        elif p == "POKECENTER":
            out.append("Pokémon Center")
        elif p == "POKEMON":
            out.append("Pokémon")
        elif p == "POKEATHLON":
            out.append("Pokéathlon")
        elif p == "DEPT":
            out.append("Dept.")
        elif p == "MT" or p == "MOUNT":
            out.append("Mt.")
        elif p == "ELMS":
            out.append("Elm's")
        elif p == "OAKS":
            out.append("Oak's")
        elif p == "KURTS":
            out.append("Kurt's")
        elif p == "BILLS":
            out.append("Bill's")
        elif p == "DRAGONS":
            out.append("Dragon's")
        elif p == "DIGLETTS":
            out.append("Diglett's")
        elif p == "PLAYERS":
            out.append("Player's")
        elif p == "LYRAS":
            out.append("Lyra's")
        elif p == "ETHANS":
            out.append("Ethan's")
        elif p == "CO":
            out.append("Co.")
        elif p == "ST":
            out.append("St.")
        elif p == "OF":
            out.append("of")
        elif p == "THE":
            out.append("the")
        else:
            out.append(p.title())
    if map_const == "MAP_ROUTE_10_POWER_PLANT_REPAIRED":
        return "Route 10 Power Plant"
    name = " ".join(out)
    # Clean town names: "New Bark" -> "New Bark Town", "Violet" -> "Violet City" if mapsec has suffix
    if mapsec_name and norm(mapsec_name).startswith(norm(name)) and len(mapsec_name) > len(name):
        return mapsec_name
    return name


def load_all_metadata(rom: NdsRom):
    # Load dex for canonical species/move/TM names
    dex_s = (OUT_DATA / "dex.js").read_text(encoding="utf-8")
    dex = json.loads(dex_s[dex_s.index(".dex = ") + 7:].rstrip().rstrip(";"))
    sp_by_id = {p["id"]: p["name"] for p in dex["species"]}
    sp_by_norm = {norm(p["name"]): p["name"] for p in dex["species"]}
    mv_by_norm = {norm(m): m for m in dex["moves"]}
    tm_moves = dex["tms"]

    sp_by_const, _ = parse_defines("include/constants/species.h", "SPECIES_")
    mv_by_const, _ = parse_defines("include/constants/moves.h", "MOVE_")
    item_by_const, item_const_by_id = parse_defines("include/constants/items.h", "ITEM_")
    map_by_const, map_const_by_id = parse_defines("include/constants/maps.h", "MAP_")
    mapsec_by_const, _ = parse_defines("include/constants/map_sections.h", "MAPSEC_")
    tc_by_const, _ = parse_defines("include/constants/trainer_class.h", "TRAINERCLASS_")
    tr_by_const, tr_const_by_id = parse_defines("include/constants/trainers.h", "TRAINER_")
    mmodel_by_const, _ = parse_defines("include/constants/mmodel.h", "MMODEL_")
    sprite_by_const, _ = parse_defines("include/constants/sprites.h", "SPRITE_")

    item_names = load_msg(222)
    item_descs = load_msg(221)
    mapsec_names = load_msg(279)
    tc_names = load_msg(730)
    move_names = load_msg(750)

    # Item prices from item_data.csv
    item_prices = {}
    with open(DECOMP / "files" / "itemtool" / "itemdata" / "item_data.csv", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            iid = item_by_const.get(row["item"])
            if iid is not None:
                item_prices[iid] = int(row["price"])

    # Map matrix macro -> id
    mx_dir = DECOMP / "files" / "fielddata" / "mapmatrix" / "map_matrix"
    mx_by_macro = {}
    for fn in sorted(os.listdir(mx_dir)):
        mm = re.match(r"map_matrix_(\d+)", fn)
        if mm:
            mx_by_macro["NARC_map_matrix_" + fn.replace(".", "_")] = int(mm.group(1))

    # Zone event macro -> json path
    ev_dir = DECOMP / "files" / "fielddata" / "eventdata" / "zone_event"
    ev_by_macro = {}
    for fn in sorted(os.listdir(ev_dir)):
        if fn.endswith(".json"):
            stem = fn[:-5]
            ev_by_macro[f"NARC_zone_event_{stem}_bin"] = ev_dir / fn

    # Script macro -> .s path
    scr_dir = DECOMP / "files" / "fielddata" / "script" / "scr_seq"
    scr_by_macro = {}
    for fn in sorted(os.listdir(scr_dir)):
        if fn.endswith(".s"):
            stem = fn[:-2]
            scr_by_macro[f"{stem}_bin"] = scr_dir / fn

    # Parse map_headers.h
    mh_txt = (DECOMP / "src" / "data" / "map_headers.h").read_text(encoding="utf-8")
    headers = {}
    for m in re.finditer(r"\[(MAP_\w+)\]\s*=\s*\{(.*?)\n\s*\},", mh_txt, re.S):
        cname = m.group(1)
        body = m.group(2)
        def get_field(f):
            fm = re.search(rf"\.{f}\s*=\s*([^,\n]+)", body)
            return fm.group(1).strip() if fm else ""
        mid = map_by_const.get(cname)
        if mid is None:
            continue
        enc_f = get_field("wildEncounterBank")
        enc_key = enc_f[len("ENCDATA_"):] if enc_f.startswith("ENCDATA_") and enc_f != "ENCDATA_NA" else None
        mapsec_c = get_field("mapsec")
        mapsec_id = mapsec_by_const.get(mapsec_c, 0)
        msec_nm = mapsec_names[mapsec_id] if mapsec_id < len(mapsec_names) else ""
        headers[cname] = {
            "id": mid,
            "const": cname,
            "name": pretty_map_name(cname, msec_nm),
            "mapsec": msec_nm,
            "region": get_field("regionNo"),
            "mapType": get_field("mapType"),
            "areaDataBank": int(get_field("areaDataBank") or 0),
            "matrixId": mx_by_macro.get(get_field("matrixId"), 0),
            "matrixMacro": get_field("matrixId"),
            "eventsFile": ev_by_macro.get(get_field("eventsBank")),
            "scriptFile": scr_by_macro.get(get_field("scriptsBank")),
            "encKey": enc_key,
        }

    # Parse std_script.h
    std_h = (DECOMP / "include" / "constants" / "std_script.h").read_text(encoding="utf-8")
    std_by_name = {m.group(1): int(m.group(2)) for m in re.finditer(r"#define\s+(std_\w+)\s+(\d+)", std_h)}

    # Parse itemballs from scr_seq_0141.s (script id 7000 + N)
    s141 = (scr_dir / "scr_seq_0141.s").read_text(encoding="utf-8")
    itemballs = {}
    for m in re.finditer(r"scr_seq_0141_(\d+):\s*\n\s*SetVar\s+VAR_SPECIAL_x8008,\s*(\d+)\s*\n\s*SetVar\s+VAR_SPECIAL_x8009,\s*(\d+)", s141):
        itemballs[7000 + int(m.group(1))] = (int(m.group(2)), int(m.group(3)))

    # Parse hidden items from src/data/fieldmap/hidden_items.h:
    # Each entry is { item, qty, unk2, unk3, script_offset } where scriptId == 8000 + script_offset!
    hi_txt = (DECOMP / "src" / "data" / "fieldmap" / "hidden_items.h").read_text(encoding="utf-8")
    hidden_items = {}
    for m in re.finditer(r"\{\s*(ITEM_\w+),\s*(\d+),\s*\d+,\s*\d+,\s*(\d+)\s*\}", hi_txt):
        hidden_items[8000 + int(m.group(3))] = (item_by_const.get(m.group(1), 0), int(m.group(2)))

    # Parse trainers.json
    tr_json = json.loads((DECOMP / "files" / "poketool" / "trainer" / "trainers.json").read_text(encoding="utf-8"))["trainers"]
    trainers = {}
    for tid, t in enumerate(tr_json):
        cls_c = t.get("class", "")
        cls_id = tc_by_const.get(cls_c, 0)
        cls_nm = tc_names[cls_id] if cls_id < len(tc_names) else cls_c.replace("TRAINERCLASS_", "").replace("_", " ").title()
        # Clean special HGSS glyphs in class names (e.g. "₧₦ Trainer" -> "Pokémon Trainer")
        cls_nm = cls_nm.replace("₧₦", "Pokémon").replace("♂", "♂").replace("♀", "♀").strip()
        raw_nm = (t.get("name") or "").replace("{TRNAME}", "").strip()
        party = []
        for mon in t.get("party", []):
            sid = sp_by_const.get(mon["species"], 0)
            if not sid:
                continue
            pentry = {"species": sp_by_id.get(sid, mon["species"]), "level": mon["level"]}
            it_c = mon.get("item")
            if it_c and it_c != "ITEM_NONE":
                iid = item_by_const.get(it_c, 0)
                if iid and iid < len(item_names):
                    pentry["item"] = item_names[iid]
            mvs = []
            for mc in mon.get("moves", []):
                if mc and mc != "MOVE_NONE":
                    mvid = mv_by_const.get(mc, 0)
                    if mvid and mvid < len(move_names):
                        mvs.append(mv_by_norm.get(norm(move_names[mvid]), move_names[mvid]))
            if mvs:
                pentry["moves"] = mvs
            party.append(pentry)
        tconst = tr_const_by_id.get(tid, f"TRAINER_{tid}")
        trainers[tid] = {
            "id": tid,
            "const": tconst,
            "classConst": cls_c,
            "classId": cls_id,
            "className": cls_nm,
            "name": raw_nm,
            "double": bool(t.get("double")),
            "party": party,
        }

    # Parse marts from src/scrcmd_mart.c
    mart_c = (DECOMP / "src" / "scrcmd_mart.c").read_text(encoding="utf-8")
    badge_mart = []
    bm_m = re.search(r"_020FBF22\[\]\s*=\s*\{(.*?)\n\};", mart_c, re.S)
    tier_tags = {1: "", 2: " · 1+ badges", 3: " · 3+ badges", 4: " · 5+ badges", 5: " · 7+ badges", 6: " · 8+ badges"}
    for m in re.finditer(r"\{\s*(ITEM_\w+),\s*(\d+)\s*\}", bm_m.group(1)):
        iid = item_by_const.get(m.group(1), 0)
        tier = int(m.group(2))
        if iid:
            badge_mart.append((iid, tier_tags.get(tier, "")))
    special_arrays = {}
    for m in re.finditer(r"const u16 (_020F\w+)\[\]\s*=\s*\{([^}]+)\};", mart_c, re.S):
        special_arrays[m.group(1)] = [item_by_const[c] for c in re.findall(r"ITEM_\w+", m.group(2)) if c in item_by_const]
    sp_idx_m = re.search(r"\*_0210FA3C\[\]\s*=\s*\{([^}]+)\};", mart_c, re.S)
    special_marts = [special_arrays.get(nm, []) for nm in re.findall(r"_020F\w+", sp_idx_m.group(1))]

    # Parse gs_enc_data.json (both HeartGold and SoulSilver!) indexed by map key (e.g. "R29", "D01R0101")
    enc_json = json.loads((DECOMP / "files" / "fielddata" / "encountdata" / "gs_enc_data.json").read_text(encoding="utf-8"))["encounters"]
    enc_by_key = {e["map"]: e for e in enc_json}

    # Parse headbutt trees from ROM a/2/5/2
    hb_narc = rom.read_narc("a/2/5/2")
    headbutt_by_map = {}
    for mid, raw in enumerate(hb_narc):
        if len(raw) < 4 + 18 * 4:
            continue
        nr, ns = struct.unpack_from("<HH", raw, 0)
        if nr == 0 and ns == 0:
            continue
        common = [struct.unpack_from("<HBB", raw, 4 + k * 4) for k in range(6)]
        rare = [struct.unpack_from("<HBB", raw, 4 + (6 + k) * 4) for k in range(6)]
        secret = [struct.unpack_from("<HBB", raw, 4 + (12 + k) * 4) for k in range(6)]
        headbutt_by_map[mid] = (nr, ns, common, rare, secret)

    # Parse in-game NPC trades from ROM a/1/1/2 + msg_0200 (0..12 nicknames, 13..25 OTs)
    tradelist_narc = rom.read_narc("a/1/1/2")
    trade_msgs = load_msg(200)
    natures = [
        "Hardy", "Lonely", "Brave", "Adamant", "Naughty",
        "Bold", "Docile", "Relaxed", "Impish", "Lax",
        "Timid", "Hasty", "Serious", "Jolly", "Naive",
        "Modest", "Mild", "Quiet", "Bashful", "Rash",
        "Calm", "Gentle", "Sassy", "Careful", "Quirky",
    ]
    npc_trades = {}
    num_trades = len(tradelist_narc)
    for ti, raw in enumerate(tradelist_narc):
        if len(raw) < 84:
            continue
        vals = struct.unpack_from("<21i", raw, 0)
        recv_sp = sp_by_id.get(vals[0], f"#{vals[0]}")
        ask_sp = sp_by_id.get(vals[19], f"#{vals[19]}")
        held_id = vals[15]
        held_nm = item_names[held_id] if 0 < held_id < len(item_names) else ""
        pid = vals[14] & 0xFFFFFFFF
        nick = trade_msgs[ti] if ti < len(trade_msgs) else ""
        ot = trade_msgs[ti + num_trades] if (ti + num_trades) < len(trade_msgs) else ""
        npc_trades[ti] = {
            "id": ti,
            "give": ask_sp,
            "receive": recv_sp,
            "nickname": nick,
            "ot": ot,
            "item": held_nm,
            "nature": natures[pid % 25],
            "ivs": list(vals[1:7]),
        }

    # Parse Battle Frontier & Headbutt Move Tutors from src/field/scrcmd_move_tutor.c
    move_tutors = defaultdict(list)
    mt_path = DECOMP / "src" / "field" / "scrcmd_move_tutor.c"
    if mt_path.exists():
        mt_txt = mt_path.read_text(encoding="utf-8", errors="ignore")
        mv_by_id = {v: mv_by_norm.get(norm(k[5:].replace("_", " ")), k[5:].replace("_", " ").title())
                    for k, v in mv_by_const.items() if k.startswith("MOVE_")}
        for m in re.finditer(r"\{\s*(MOVE_\w+),\s*(\d+),\s*(MOVE_TUTOR_NPC_\w+)\s*\}", mt_txt):
            mc, bp, npc_k = m.group(1), int(m.group(2)), m.group(3)
            raw_mv = mc[5:].replace("_", " ").title()
            mv_nm = mv_by_norm.get(norm(raw_mv), raw_mv)
            move_tutors[npc_k].append({"move": mv_nm, "cost": f"{bp} BP" if bp > 0 else "Free"})

    return {
        "dex": dex, "sp_by_id": sp_by_id, "sp_by_norm": sp_by_norm, "mv_by_norm": mv_by_norm,
        "tm_moves": tm_moves, "sp_by_const": sp_by_const, "mv_by_const": mv_by_const,
        "item_by_const": item_by_const, "item_const_by_id": item_const_by_id,
        "map_by_const": map_by_const, "map_const_by_id": map_const_by_id,
        "tc_by_const": tc_by_const, "tr_by_const": tr_by_const,
        "mmodel_by_const": mmodel_by_const, "sprite_by_const": sprite_by_const,
        "item_names": item_names, "item_descs": item_descs, "item_prices": item_prices,
        "tc_names": tc_names, "headers": headers, "std_by_name": std_by_name,
        "itemballs": itemballs, "hidden_items": hidden_items, "trainers": trainers,
        "badge_mart": badge_mart, "special_marts": special_marts,
        "enc_json": enc_json, "enc_by_key": enc_by_key, "headbutt_by_map": headbutt_by_map,
        "npc_trades": npc_trades, "move_tutors": dict(move_tutors),
    }


def resolve_ver_val(val, ver: str):
    if isinstance(val, dict):
        return val.get(ver)
    return val


def build_zone_encounters(meta, map_hdr):
    """Build {HG: {method: [...]}, SS: {method: [...]}} for a map header."""
    enc_key = map_hdr["encKey"]
    mid = map_hdr["id"]
    sp_by_const = meta["sp_by_const"]
    sp_by_id = meta["sp_by_id"]

    out = {"HG": {}, "SS": {}}

    def aggregate(slots, rates):
        agg = {}
        for slot, r in zip(slots, rates):
            sp, mn, mx = slot
            if not sp or r <= 0:
                continue
            cur = agg.get(sp)
            if cur:
                cur["min"] = min(cur["min"], mn)
                cur["max"] = max(cur["max"], mx)
                cur["rate"] += r
            else:
                agg[sp] = {"species": sp, "min": mn, "max": mx, "rate": r}
        return sorted(agg.values(), key=lambda x: (-x["rate"], x["min"], x["species"]))

    if enc_key and enc_key in meta["enc_by_key"]:
        e = meta["enc_by_key"][enc_key]
        for ver_key, ver_full in (("HG", "HEARTGOLD"), ("SS", "SOULSILVER")):
            tbl = out[ver_key]
            # Land (morn / day / nite)
            land = e.get("land", {})
            if land.get("rate", 0) > 0 and land.get("mons"):
                by_tod = {}
                for tod in ("morn", "day", "nite"):
                    slots = []
                    for mon in land["mons"]:
                        lv = resolve_ver_val(mon["level"], ver_full)
                        sp_c = resolve_ver_val(mon["species"][tod], ver_full)
                        sid = sp_by_const.get(sp_c, 0)
                        slots.append((sp_by_id.get(sid) if sid else None, lv, lv))
                    by_tod[tod] = aggregate(slots, LAND_SLOT_RATES)
                # If morn == day == nite (e.g. caves), keep a single clean 'land' table
                if by_tod["morn"] == by_tod["day"] == by_tod["nite"]:
                    if by_tod["day"]:
                        tbl["land"] = by_tod["day"]
                else:
                    if by_tod["morn"]:
                        tbl["land_morn"] = by_tod["morn"]
                    if by_tod["day"]:
                        tbl["land_day"] = by_tod["day"]
                    if by_tod["nite"]:
                        tbl["land_nite"] = by_tod["nite"]
            # Surf
            surf = e.get("surf", {})
            if surf.get("rate", 0) > 0 and surf.get("mons"):
                slots = []
                for mon in surf["mons"]:
                    sp_c = resolve_ver_val(mon["species"], ver_full)
                    sid = sp_by_const.get(sp_c, 0)
                    lv = mon["level"]
                    mn = resolve_ver_val(lv["min"], ver_full) if isinstance(lv, dict) else lv
                    mx = resolve_ver_val(lv["max"], ver_full) if isinstance(lv, dict) else lv
                    slots.append((sp_by_id.get(sid) if sid else None, mn, mx))
                res = aggregate(slots, SURF_SLOT_RATES)
                if res:
                    tbl["water"] = res
            # Rock Smash
            rs = e.get("rock_smash", {})
            if rs.get("rate", 0) > 0 and rs.get("mons"):
                slots = []
                for mon in rs["mons"]:
                    sp_c = resolve_ver_val(mon["species"], ver_full)
                    sid = sp_by_const.get(sp_c, 0)
                    lv = mon["level"]
                    mn = resolve_ver_val(lv["min"], ver_full) if isinstance(lv, dict) else lv
                    mx = resolve_ver_val(lv["max"], ver_full) if isinstance(lv, dict) else lv
                    slots.append((sp_by_id.get(sid) if sid else None, mn, mx))
                res = aggregate(slots, ROCK_SLOT_RATES)
                if res:
                    tbl["rock_smash"] = res
            # Fishing
            fish = e.get("fishing", {})
            for rod in ("old_rod", "good_rod", "super_rod"):
                rf = fish.get(rod, {})
                if rf.get("rate", 0) > 0 and rf.get("mons"):
                    slots = []
                    for mon in rf["mons"]:
                        sp_c = resolve_ver_val(mon["species"], ver_full)
                        sid = sp_by_const.get(sp_c, 0)
                        lv = mon["level"]
                        mn = resolve_ver_val(lv["min"], ver_full) if isinstance(lv, dict) else lv
                        mx = resolve_ver_val(lv["max"], ver_full) if isinstance(lv, dict) else lv
                        slots.append((sp_by_id.get(sid) if sid else None, mn, mx))
                    res = aggregate(slots, FISH_SLOT_RATES)
                    # At night one slot of the Good and Super Rod tables is replaced (encounter_check.c)
                    ni = {"good_rod": 3, "super_rod": 1}.get(rod)
                    if ni is not None and e.get("nightFish") and ni < len(slots):
                        night = sp_by_id.get(sp_by_const.get(resolve_ver_val(e["nightFish"], ver_full), 0))
                        if night and res is not None and not any(r["species"] == night for r in res):
                            rate = FISH_SLOT_RATES[ni]
                            res.append({"species": night, "min": slots[ni][1], "max": slots[ni][2], "rate": rate,
                                        "rateLabel": f"{rate}% at night"})
                    if res:
                        tbl[rod] = res

    # Headbutt trees (same in HG & SS except a couple version exclusives; ROM is HG)
    hb = meta["headbutt_by_map"].get(mid)
    if hb:
        nr, ns, common, rare, secret = hb
        hb_agg = {}
        # A species can fill several slots of one tree type: add those up, then keep the best tree type.
        def add_hb(slots, tag):
            tree = {}
            for (sid, mn, mx), r in zip(slots, HEADBUTT_SLOT_RATES):
                if not sid or sid not in sp_by_id:
                    continue
                t = tree.setdefault(sp_by_id[sid], [mn, mx, 0])
                t[0], t[1], t[2] = min(t[0], mn), max(t[1], mx), t[2] + r
            for sp, (mn, mx, r) in tree.items():
                cur = hb_agg.get(sp)
                if cur:
                    cur["min"] = min(cur["min"], mn)
                    cur["max"] = max(cur["max"], mx)
                    cur["rate"] = max(cur["rate"], r)
                else:
                    hb_agg[sp] = {"species": sp, "min": mn, "max": mx, "rate": r}
        if nr > 0:
            add_hb(common, "common")
            add_hb(rare, "rare")
        if ns > 0:
            add_hb(secret, "secret")
        if hb_agg:
            hb_list = sorted(hb_agg.values(), key=lambda x: (-x["rate"], x["min"], x["species"]))
            out["HG"]["headbutt"] = hb_list
            out["SS"]["headbutt"] = hb_list

    if not out["HG"] and not out["SS"]:
        return None
    return out


def sprite_to_mmodel_path(meta, sprite_const: str) -> str:
    if not sprite_const or not sprite_const.startswith("SPRITE_"):
        return ""
    suf = sprite_const[len("SPRITE_"):]
    # Direct match MMODEL_<suf>
    mid = meta["mmodel_by_const"].get("MMODEL_" + suf)
    if mid is None and suf.startswith("FOLLOWER_MON_STATIC_"):
        mid = meta["mmodel_by_const"].get("MMODEL_FOLLOWER_MON_" + suf[len("FOLLOWER_MON_STATIC_"):])
    if mid is None:
        aliases = {
            "POKEBALL": "MMODEL_MONSTARBALL",
            "MONSTERBALL": "MMODEL_MONSTARBALL",
            "ROCK": "MMODEL_ROCK",
            "BREAKROCK": "MMODEL_BREAKROCK",
            "TREE": "MMODEL_TREE",
            "RIVAL": "MMODEL_GSRIVEL",
            "SILVER": "MMODEL_GSRIVEL",
            "LEADER1": "MMODEL_GSLEADER1",
            "BABYBOY1_2": "MMODEL_GSBABYBOY1",
        }
        if suf in aliases:
            mid = meta["mmodel_by_const"].get(aliases[suf])
        elif "MMODEL_GS" + suf in meta["mmodel_by_const"]:
            mid = meta["mmodel_by_const"]["MMODEL_GS" + suf]
    if mid is not None and (ROOT / SPR_OW / f"{mid}.png").exists():
        return f"{SPR_OW}{mid}.png"
    return ""


def make_shop_items(meta, item_id_tags):
    out = []
    seen = set()
    for iid, tag in item_id_tags:
        if iid <= 0 or iid >= len(meta["item_names"]):
            continue
        nm = meta["item_names"][iid]
        tm_m = re.match(r"^(TM|HM)(\d\d)$", nm)
        if tm_m and nm in meta["tm_moves"]:
            nm_disp = f"{nm} ({meta['tm_moves'][nm]})"
            icon = f"assets/sprites/items/{nm.lower()}.png"
        else:
            nm_disp = nm
            icon = f"assets/sprites/items/{slug(nm)}.png"
        full = nm_disp + tag
        if full in seen:
            continue
        seen.add(full)
        out.append({"name": full, "price": meta["item_prices"].get(iid, 0), "icon": icon})
    return out


def format_item_marker_title(meta, iid: int, qty: int = 1, prefix: str = ""):
    nm = meta["item_names"][iid] if 0 < iid < len(meta["item_names"]) else f"Item #{iid}"
    tm_m = re.match(r"^(TM|HM)(\d\d)$", nm)
    is_tm = bool(tm_m)
    if is_tm and nm in meta["tm_moves"]:
        title = f"{nm} {meta['tm_moves'][nm]}"
        icon = f"assets/sprites/items/{nm.lower()}.png"
    else:
        title = f"{nm} ×{qty}" if qty > 1 else nm
        icon = f"assets/sprites/items/{slug(nm)}.png"
    if prefix:
        title = f"{prefix}{title}"
    desc = meta["item_descs"][iid] if 0 < iid < len(meta["item_descs"]) else ""
    return title, is_tm, icon, desc


def parse_script_events(meta, map_hdr, ev=None):
    """Inspect a map's scr_seq .s file via its ScrDef call graph to resolve exact
    triggering objects / coords for script-triggered battles (single + multi),
    wild static encounters, special marts, gifts, and hidden MovePerson actors.
    """
    empty = {
        "battles": [], "battle_events": [], "multi_events": [],
        "wilds": [], "wild_events": [],
        "marts": [], "mart_objs": {}, "badge_mart": False,
        "gifts": [], "heal": False,
        "moved_scr0_ids": set(), "move_targets": {},
    }
    sf = map_hdr.get("scriptFile")
    if not sf or not sf.exists():
        return empty
    txt = sf.read_text(encoding="utf-8", errors="replace")
    ev = ev or {}

    # Index objects, coords, bgs by _EV_<scrdef> + 1 and by obj id
    obj_by_id = {o["id"]: o for o in ev.get("objects", [])}
    objs_by_sd = defaultdict(list)
    for o in ev.get("objects", []):
        mm = re.match(r"_EV_(\w+)\s*\+\s*1", str(o.get("scriptId", "")))
        if mm:
            objs_by_sd[mm.group(1)].append(o)
    coords_by_sd = defaultdict(list)
    for c in ev.get("coords", []):
        mm = re.match(r"_EV_(\w+)\s*\+\s*1", str(c.get("scriptId", "")))
        if mm:
            coords_by_sd[mm.group(1)].append(c)

    # Track objects teleported by MovePerson / MovePersonFacing (so scr=0 staging actors aren't stamped at dummy coords)
    moved_all = set()
    move_targets = {}
    for m in re.finditer(r"\bMovePerson(?:Facing)?\s+(\w+),\s*(\d+),\s*(-?\d+),\s*(\d+)", txt):
        oid, mx, _, mz = m.group(1), int(m.group(2)), int(m.group(3)), int(m.group(4))
        moved_all.add(oid)
        move_targets[oid] = (mx, mz)
    moved_scr0_ids = {
        o["id"] for o in ev.get("objects", [])
        if str(o.get("scriptId", "")) == "0" and o["id"] in moved_all
    }

    # Parse label blocks in assembly order
    blocks = defaultdict(list)
    label_order = []
    cur_label = None
    for raw in txt.splitlines():
        line = re.sub(r"//.*|/\*.*?\*/", "", raw).strip()
        if not line:
            continue
        lm = re.match(r"^([A-Za-z_]\w*):\s*$", line)
        if lm:
            cur_label = lm.group(1)
            label_order.append(cur_label)
            continue
        if cur_label is not None:
            blocks[cur_label].append(line)

    next_label = {label_order[i]: label_order[i + 1] for i in range(len(label_order) - 1)}
    scrdefs = re.findall(r"^\s*ScrDef\s+(\w+)", txt, re.M)

    def trace_from(start_lbl):
        """DFS over reachable labels preserving sequential ApplyMovement / MovePerson context."""
        visited = set()
        found_battles = []  # (tid, tid2_str, moved_oid, move_pos)
        found_multis = []   # (partner_tid, enemy1_tid, enemy2_tid, moved_oid)
        found_wilds = []    # (sid, lv, is_shiny, moved_oid)
        found_marts = []    # (mart_idx,)

        def dfs(lbl, last_obj, last_pos):
            if lbl in visited or lbl not in blocks:
                return
            visited.add(lbl)
            cur_obj = last_obj
            cur_pos = dict(last_pos)
            terminated = False
            deferred = []
            for ins in blocks[lbl]:
                if re.match(r"^(End|Return|WhiteOut|EndMovement)\b", ins):
                    terminated = True
                    break
                mp = re.match(r"^MovePerson(?:Facing)?\s+(\w+),\s*(\d+),\s*(-?\d+),\s*(\d+)", ins)
                if mp:
                    oid = mp.group(1)
                    if oid in obj_by_id:
                        if oid not in moved_scr0_ids or cur_obj is None or cur_obj in moved_scr0_ids:
                            cur_obj = oid
                        cur_pos[oid] = (int(mp.group(2)), int(mp.group(4)))
                    continue
                am = re.match(r"^(?:ApplyMovement|ShowPerson)\s+(\w+)", ins)
                if am:
                    oid = am.group(1)
                    if oid in obj_by_id and (oid not in moved_scr0_ids or cur_obj is None or cur_obj in moved_scr0_ids):
                        cur_obj = oid
                    continue
                tbm = re.match(r"^TrainerBattle\s+(TRAINER_\w+),\s*(\w+)", ins)
                if tbm:
                    t1 = meta["tr_by_const"].get(tbm.group(1))
                    if t1:
                        found_battles.append((t1, tbm.group(2), cur_obj, cur_pos.get(cur_obj)))
                    continue
                mbm = re.match(r"^MultiBattle\s+(TRAINER_\w+),\s*(TRAINER_\w+),\s*(TRAINER_\w+)", ins)
                if mbm:
                    tp = meta["tr_by_const"].get(mbm.group(1))
                    te1 = meta["tr_by_const"].get(mbm.group(2))
                    te2 = meta["tr_by_const"].get(mbm.group(3))
                    if te1 and te2:
                        found_multis.append((tp, te1, te2, cur_obj))
                    continue
                wbm = re.match(r"^WildBattle\s+(SPECIES_\w+),\s*(\d+),\s*(\d+)", ins)
                if wbm:
                    sid = meta["sp_by_const"].get(wbm.group(1))
                    if sid:
                        found_wilds.append((sid, int(wbm.group(2)), int(wbm.group(3)), cur_obj))
                    continue
                mm = re.match(r"^(?:HoldMart|SpecialMart|PokeMart)\s+(\d+)", ins)
                if mm:
                    found_marts.append(int(mm.group(1)))
                    continue
                gm = re.match(r"^(?:GoTo|Call|GoToIf\w+|CallIf\w+)\s+(?:.*,\s*)?([A-Za-z_]\w*)$", ins)
                if gm:
                    tgt = gm.group(1)
                    if tgt in blocks:
                        if ins.startswith("GoTo ") or ins.startswith("Call "):
                            dfs(tgt, cur_obj, cur_pos)
                        else:
                            deferred.append((tgt, cur_obj, dict(cur_pos)))
                    if ins.startswith("GoTo "):
                        terminated = True
                        break
            if not terminated and lbl in next_label:
                dfs(next_label[lbl], cur_obj, cur_pos)
            for tgt, dobj, dpos in deferred:
                dfs(tgt, dobj, dpos)

        dfs(start_lbl, None, {})
        return found_battles, found_multis, found_wilds, found_marts

    def pick_best_obj(cands):
        """When multiple objects share one tile/scriptId (e.g. Fuchsia Gym disguised vs revealed,
        Radio Tower 5F Petrel vs Director, Snorlax vs movement=53 hitboxes), prefer the real sprite.
        """
        real = [o for o in cands if o.get("movement") != 53 and o.get("spriteId") not in ("SPRITE_STOP", "SPRITE_SIGNPOST")]
        if not real:
            return cands[0] if cands else None
        # Prefer revealed / executive sprites over disguise duplicates
        for o in real:
            if "RKANBU" in o.get("spriteId", "") or "REVEALED" in o.get("eventFlag", ""):
                return o
        return real[0]

    battles = []
    battle_events = []  # list of dicts with exact obj / coord / move_pos
    seen_battle_tids = set()
    multi_events = []
    seen_multis = set()
    wilds = []
    wild_events = []
    mart_objs = {}

    for sd in scrdefs:
        fb, fm, fw, fmart = trace_from(sd)
        sd_objs = objs_by_sd.get(sd, [])
        sd_coords = coords_by_sd.get(sd, [])
        direct_obj = pick_best_obj(sd_objs)
        direct_coord = sd_coords[0] if sd_coords else None

        # Distinct trainer IDs in this single ScrDef (e.g. 5 Kimono Girls or 3 Route 34 girls)
        distinct_tids = list(dict.fromkeys(b[0] for b in fb))
        multi_in_one_sd = len(distinct_tids) > 1

        for tid, tid2_str, moved_oid, move_pos in fb:
            if tid not in battles:
                battles.append(tid)
            if tid in seen_battle_tids:
                # If earlier hit had no object/coord and this one does, upgrade it
                for be in battle_events:
                    if be["tid"] == tid and be["obj"] is None and be["coord"] is None:
                        cand_obj = obj_by_id.get(moved_oid) if (multi_in_one_sd or direct_obj is None) else direct_obj
                        be["obj"] = cand_obj or direct_obj
                        be["coord"] = direct_coord
                        be["move_pos"] = move_pos
                continue
            seen_battle_tids.add(tid)
            # Choose the most specific object:
            # - If 1 ScrDef runs multiple distinct battles (Dance Theater, Route 34), use ApplyMovement's object!
            # - Otherwise prefer the direct talking object, falling back to ApplyMovement's object.
            if multi_in_one_sd and moved_oid and moved_oid in obj_by_id:
                chosen_obj = obj_by_id[moved_oid]
            elif direct_obj is not None:
                chosen_obj = direct_obj
            elif moved_oid and moved_oid in obj_by_id:
                chosen_obj = obj_by_id[moved_oid]
            else:
                chosen_obj = None
            battle_events.append({
                "tid": tid,
                "tid2": tid2_str,
                "obj": chosen_obj,
                "coord": direct_coord,
                "all_coords": sd_coords,
                "move_pos": move_pos,
            })

        for tp, te1, te2, moved_oid in fm:
            key = (te1, te2)
            if key not in seen_multis:
                seen_multis.add(key)
                multi_events.append({
                    "partner": tp, "tid1": te1, "tid2": te2,
                    "obj": direct_obj or (obj_by_id.get(moved_oid) if moved_oid else None),
                    "coord": direct_coord,
                })

        for sid, lv, is_shiny, moved_oid in fw:
            wilds.append((sid, lv, is_shiny))
            w_obj = direct_obj or (obj_by_id.get(moved_oid) if moved_oid else None)
            wild_events.append({"sid": sid, "lv": lv, "shiny": is_shiny, "obj": w_obj, "coord": direct_coord})

        for midx in fmart:
            if midx not in mart_objs and direct_obj is not None:
                mart_objs[midx] = direct_obj

    # Fallback scan for any TrainerBattle/WildBattle not reached from ScrDef (defensive)
    for m in re.finditer(r"\bTrainerBattle\s+(TRAINER_\w+),\s*(\w+)", txt):
        t1 = meta["tr_by_const"].get(m.group(1))
        if t1 and t1 not in seen_battle_tids:
            seen_battle_tids.add(t1)
            battles.append(t1)
            battle_events.append({"tid": t1, "tid2": m.group(2), "obj": None, "coord": None, "all_coords": [], "move_pos": None})

    marts = []
    for m in re.finditer(r"HoldMart\s+(\d+)", txt):
        idx = int(m.group(1))
        if idx not in marts:
            marts.append(idx)
    for m in re.finditer(r"SetVar\s+VAR_SPECIAL_x8004,\s*(\d+)\s*\n\s*(?:CallStd\s+std_special_mart|SpecialMartBuy)", txt):
        idx = int(m.group(1))
        if idx not in marts:
            marts.append(idx)
    for m in re.finditer(r"\b(?:SpecialMart|PokeMart)\s+(\d+)", txt):
        idx = int(m.group(1))
        if idx not in marts:
            marts.append(idx)

    badge_mart = bool(re.search(r"std_pokemart|MartBuy\b|OpenMart\b", txt))
    heal = bool(re.search(r"std_pkmn_center_nurse|HealParty\b", txt))

    gifts = []
    for m in re.finditer(r"(?:SetVar\s+VAR_SPECIAL_x8004,\s*(ITEM_\w+))\s*\n\s*SetVar\s+VAR_SPECIAL_x8005,\s*(\d+)\s*\n\s*CallStd\s+std_(?:give_item|obtain_item)", txt):
        iid = meta["item_by_const"].get(m.group(1), 0)
        if iid:
            gifts.append((iid, int(m.group(2))))

    return {
        "battles": battles, "battle_events": battle_events, "multi_events": multi_events,
        "wilds": wilds, "wild_events": wild_events,
        "marts": marts, "mart_objs": mart_objs, "badge_mart": badge_mart,
        "gifts": gifts, "heal": heal,
        "moved_scr0_ids": moved_scr0_ids, "move_targets": move_targets,
    }


def box_overlaps(a, b, pad=0):
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    return not (ax + aw + pad <= bx or bx + bw + pad <= ax or ay + ah + pad <= by or by + bh + pad <= ay)


def pack_submaps_into_block(submaps, gap=24):
    """Pack a group of related dungeon/building floors into a neat rectangular block.
    submaps: list of dict(cname, img, ox, oy, ...)
    Returns (block_w, block_h, offsets_dict[cname] = (dx, dy))
    """
    if len(submaps) == 1:
        im = submaps[0]["img"]
        return im.shape[1], im.shape[0], {submaps[0]["cname"]: (0, 0)}

    # Sort roughly by name/floor order so 1F, 2F, 3F sit side by side cleanly
    def floor_key(sm):
        nm = sm["cname"]
        m = re.search(r"_B(\d+)F$", nm)
        if m: return (0, -int(m.group(1)), nm)
        m = re.search(r"_(\d+)F$", nm)
        if m: return (1, int(m.group(1)), nm)
        return (2, 0, nm)
    ordered = sorted(submaps, key=floor_key)

    total_area = sum((s["img"].shape[1] + gap) * (s["img"].shape[0] + gap) for s in ordered)
    target_w = max(max(s["img"].shape[1] for s in ordered), int(math.sqrt(total_area) * 1.35))

    x = y = row_h = 0
    max_w = 0
    offs = {}
    for s in ordered:
        w, h = s["img"].shape[1], s["img"].shape[0]
        if x > 0 and x + w > target_w:
            x = 0
            y += row_h + gap
            row_h = 0
        offs[s["cname"]] = (x, y)
        x += w + gap
        max_w = max(max_w, x - gap)
        row_h = max(row_h, h)
    return max_w, y + row_h, offs


def build_exterior_ow_mask(ow_mask: np.ndarray, pad_cells: int = 4) -> np.ndarray:
    """Given boolean (GH, GW) overworld mask, fill any enclosed interior pockets so insets
    can only be placed strictly outside the overworld perimeter, then dilate by pad_cells.
    """
    gh, gw = ow_mask.shape
    exterior = np.zeros((gh, gw), dtype=bool)
    q = deque()
    for x in range(gw):
        if not ow_mask[0, x]:
            exterior[0, x] = True
            q.append((0, x))
        if not ow_mask[gh - 1, x]:
            exterior[gh - 1, x] = True
            q.append((gh - 1, x))
    for y in range(1, gh - 1):
        if not ow_mask[y, 0]:
            exterior[y, 0] = True
            q.append((y, 0))
        if not ow_mask[y, gw - 1]:
            exterior[y, gw - 1] = True
            q.append((y, gw - 1))
    while q:
        y, x = q.popleft()
        if y > 0 and not exterior[y - 1, x] and not ow_mask[y - 1, x]:
            exterior[y - 1, x] = True
            q.append((y - 1, x))
        if y + 1 < gh and not exterior[y + 1, x] and not ow_mask[y + 1, x]:
            exterior[y + 1, x] = True
            q.append((y + 1, x))
        if x > 0 and not exterior[y, x - 1] and not ow_mask[y, x - 1]:
            exterior[y, x - 1] = True
            q.append((y, x - 1))
        if x + 1 < gw and not exterior[y, x + 1] and not ow_mask[y, x + 1]:
            exterior[y, x + 1] = True
            q.append((y, x + 1))

    # Everything not reachable from the outer border is part of the overworld interior
    solid = ~exterior
    if pad_cells <= 0:
        return solid.astype(np.int32)
    # Separable 1D box dilation (fast O(GH*GW))
    p = pad_cells
    integ = np.pad(solid.astype(np.int32), ((p + 1, p), (p + 1, p)), mode="constant").cumsum(0).cumsum(1)
    k = 2 * p + 1
    dil = (integ[k:, k:] - integ[:-k, k:] - integ[k:, :-k] + integ[:-k, :-k]) > 0
    return dil.astype(np.int32)


def find_free_spot_grid(ax_c: float, ay_c: float, w_c: int, h_c: int, occ: np.ndarray, integ: np.ndarray = None):
    """Find the closest non-overlapping top-left cell (BX, BY) in `occ` for a (w_c, h_c) block,
    minimizing Euclidean distance from access point (ax_c, ay_c) to the nearest edge of the block.
    Returns (BX, BY, dist) or None.
    """
    gh, gw = occ.shape
    if w_c > gw or h_c > gh:
        return None
    if integ is None:
        integ = np.pad(occ, ((1, 0), (1, 0))).cumsum(0).cumsum(1)
    for R in (48, 96, 192, 384, max(gw, gh)):
        x0 = max(2, int(ax_c - w_c - R))
        x1 = min(gw - w_c - 2, int(ax_c + R))
        y0 = max(2, int(ay_c - h_c - R))
        y1 = min(gh - h_c - 2, int(ay_c + R))
        if x1 < x0 or y1 < y0:
            continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
        s = integ[Y + h_c, X + w_c] - integ[Y, X + w_c] - integ[Y + h_c, X] + integ[Y, X]
        free = s == 0
        if not free.any():
            continue
        dx = np.maximum(np.maximum(X - ax_c, ax_c - (X + w_c)), 0)
        dy = np.maximum(np.maximum(Y - ay_c, ay_c - (Y + h_c)), 0)
        edge_d = np.hypot(dx, dy)
        cost = edge_d + 0.08 * np.hypot(X + w_c / 2.0 - ax_c, Y + h_c / 2.0 - ay_c)
        cost[~free] = np.inf
        idx = np.unravel_index(np.argmin(cost), cost.shape)
        return int(X[idx]), int(Y[idx]), float(edge_d[idx])
    return None


# Curated static / gift Pokémon & special boss annotations that scripts handle dynamically.
# ALL (tx, tz) coordinates are exact map tile coordinates (global matrix coords for overworld maps,
# local matrix coords for insets) verified against pret/pokeheartgold zone_event JSONs!
CURATED_MARKERS = [
    # Starters in Elm's Lab (starter machine at (8,4) next to Prof. Elm at (6,5))
    ("MAP_NEW_BARK_ELMS_LAB_1F", "pokemon", "Gift: Chikorita, Cyndaquil or Totodile (Lv. 5)",
     "Chikorita", 8, 4, "Choose your Johto starter from Prof. Elm's machine: Chikorita (Grass), Cyndaquil (Fire), or Totodile (Water)."),
    ("MAP_NEW_BARK_ELMS_LAB_1F", "pokemon", "Gift: Cyndaquil (Lv. 5 — Starter choice)",
     "Cyndaquil", 9, 4, "One of Prof. Elm's three starter Pokémon."),
    ("MAP_NEW_BARK_ELMS_LAB_1F", "pokemon", "Gift: Totodile (Lv. 5 — Starter choice)",
     "Totodile", 10, 4, "One of Prof. Elm's three starter Pokémon."),
    # Togepi Egg (Violet City Poké Mart — warp at (469,257); place right beside Mart door at (470,257))
    ("MAP_VIOLET", "pokemon", "Gift: Togepi Egg (Violet Poké Mart, after Falkner)",
     "Togepi", 470, 257, "After beating Falkner, Prof. Elm's aide waits inside the Violet City Poké Mart and gives you the Mystery Egg, which hatches into Togepi (Lv. 1)."),
    # Kenya Spearow (Route 35 North Gate — guard obj_R35R0101_counterm at (1,8))
    ("MAP_ROUTE_35_GOLDENROD_GATEHOUSE", "pokemon", "Gift: Spearow (Lv. 20, \"Kenya\")",
     "Spearow", 1, 8, "The guard asks you to deliver Kenya (a Lv. 20 Spearow holding Mail) to his friend on Route 31. You receive TM44 Rest if you deliver it."),
    # Bill's Eevee (Goldenrod City Bill's House — Bill obj_T25R0401_masaki at (8,5))
    ("MAP_GOLDENROD_BILLS_HOUSE", "pokemon", "Gift: Eevee (Lv. 5, after meeting Bill in Ecruteak)",
     "Eevee", 8, 5, "After meeting Bill in the Ecruteak Pokémon Center, visit his house in Goldenrod City to receive a Lv. 5 Eevee."),
    # Shuckle ("Shuckie") in Cianwood City (obj_T24R0201_gsman2 at (5,5))
    ("MAP_CIANWOOD_KIRKS_HOUSE", "pokemon", "Gift: Shuckle (Lv. 20, \"Shuckie\")",
     "Shuckle", 5, 5, "Kirk lends you his Lv. 20 Shuckle for safekeeping; if it reaches high friendship he lets you keep it."),
    # ExtremeSpeed Dratini (Dragon's Den Shrine — Elder obj_D44R0103_chourou at (6,9))
    ("MAP_DRAGONS_DEN_SHRINE", "pokemon", "Gift: Dratini (Lv. 15, knows ExtremeSpeed)",
     "Dratini", 6, 9, "Return to the Dragon Shrine after Clair gives you the Rising Badge. Answer the Elder's questions kindly to receive a Lv. 15 Dratini that knows ExtremeSpeed!"),
    # Tyrogue (Mt. Mortar B1F — right beside Karate King Kiyo obj_D38R0104_gsfighter at (41,18))
    ("MAP_MOUNT_MORTAR_B1F", "pokemon", "Gift: Tyrogue (Lv. 10, defeat Karate King Kiyo)",
     "Tyrogue", 41, 17, "Defeat Karate King Kiyo deep inside Mt. Mortar (requires Surf & Waterfall) with an empty party slot to receive a Lv. 10 Tyrogue."),
    # Ho-Oh & Lugia (exact sprite coords: obj_D17R0110_hou_obj01 at (15,16), obj_D40R0107_lug_obj01 at (16,17))
    ("MAP_BELL_TOWER_ROOF", "pokemon", "Static: Ho-Oh (Lv. 45 HG / Lv. 70 SS)",
     "Ho-Oh", 15, 16, "Requires the Rainbow Wing (and Clear Bell in HeartGold). Appears at Lv. 45 during the main story in HeartGold, or Lv. 70 in Kanto postgame in SoulSilver."),
    ("MAP_WHIRL_ISLANDS_B3F_LUGIA_CAVE", "pokemon", "Static: Lugia (Lv. 45 SS / Lv. 70 HG)",
     "Lugia", 16, 17, "Requires the Silver Wing (and Tidal Bell in SoulSilver). Appears at Lv. 45 during the main story in SoulSilver, or Lv. 70 in Kanto postgame in HeartGold."),
    # Sudowoodo on Route 36 (exact obj_R36_usokky at (415,246))
    ("MAP_ROUTE_36", "pokemon", "Static: Sudowoodo (Lv. 20)",
     "Sudowoodo", 415, 246, "Blocking the crossroads on Route 36. Use the SquirtBottle (obtained from the Goldenrod Flower Shop after beating Whitney) to battle and catch it."),
    # Kanto Starters from Prof. Oak after beating Red (3 Poké Balls at (7,3), (8,3), (9,3))
    ("MAP_PALLET_TOWN_OAKS_LAB", "pokemon", "Gift: Bulbasaur, Charmander or Squirtle (Lv. 5, postgame after Red)",
     "Bulbasaur", 7, 3, "After defeating Red on Mt. Silver, Prof. Oak lets you pick one of the three Kanto starters."),
    ("MAP_PALLET_TOWN_OAKS_LAB", "pokemon", "Gift: Charmander (Lv. 5, postgame after Red)",
     "Charmander", 8, 3, "After defeating Red on Mt. Silver, Prof. Oak lets you pick one of the three Kanto starters."),
    ("MAP_PALLET_TOWN_OAKS_LAB", "pokemon", "Gift: Squirtle (Lv. 5, postgame after Red)",
     "Squirtle", 9, 3, "After defeating Red on Mt. Silver, Prof. Oak lets you pick one of the three Kanto starters."),
    # Hoenn Starters from Steven in Silph Co. after beating Red (Steven obj_T11R0701_daigo at (14,8))
    ("MAP_SAFFRON_SILPH_CO_HQ", "pokemon", "Gift: Treecko, Torchic or Mudkip (Lv. 5, postgame after Red)",
     "Treecko", 13, 8, "After defeating Red and talking to Copycat/Steven, Steven waits in Silph Co. HQ and gives you your choice of a Hoenn starter."),
    ("MAP_SAFFRON_SILPH_CO_HQ", "pokemon", "Gift: Torchic (Lv. 5, postgame after Red)",
     "Torchic", 14, 8, "Steven's Hoenn starter choice in Silph Co. HQ after defeating Red."),
    ("MAP_SAFFRON_SILPH_CO_HQ", "pokemon", "Gift: Mudkip (Lv. 5, postgame after Red)",
     "Mudkip", 15, 8, "Steven's Hoenn starter choice in Silph Co. HQ after defeating Red."),
    # Pewter City Enigma Stone event Latias / Latios (exact obj_T03_tsure_poke_static_latios/latias at (1039,83))
    ("MAP_PEWTER", "npc", "Event: Latias (HG) / Latios (SS) (Lv. 40 — Enigma Stone event)",
     None, 1039, 83, "Not obtainable in normal play without the Enigma Stone Wi-Fi event. Bring the Enigma Stone to Steven at the Pewter Museum to encounter Lv. 40 Latias (HeartGold) or Latios (SoulSilver) outside."),
    # Key HM & Tool Gift NPCs (exact NPC coords from zone_event JSONs)
    ("MAP_ILEX_FOREST", "tm", "Gift: HM01 Cut (Charcoal Maker's master & apprentice)",
     None, 11, 75, "Herd both runaway Farfetch'd back to the Charcoal Maker's apprentice in Ilex Forest to receive HM01 Cut."),
    ("MAP_CIANWOOD", "tm", "Gift: HM02 Fly (Chuck's wife, outside Cianwood Gym)",
     None, 173, 360, "After defeating Chuck in the Cianwood Gym, talk to his wife right outside the Gym door to receive HM02 Fly."),
    ("MAP_ECRUTEAK_DANCE_THEATER", "tm", "Gift: HM03 Surf (after beating Team Rocket grunt)",
     None, 8, 12, "Defeat the Team Rocket Grunt harassing the Kimono Girl on stage, then speak to the gentleman in the front row for HM03 Surf."),
    ("MAP_ROUTE_42", "tm", "Gift: HM04 Strength (Hiker at Mt. Mortar entrance)",
     None, 436, 171, "A Hiker bumps into you right outside the western Mt. Mortar entrance on Route 42 and hands you HM04 Strength."),
    ("MAP_TEAM_ROCKET_HEADQUARTERS_B2F", "tm", "Gift: HM05 Whirlpool (Lance, after Team Rocket Hideout)",
     None, 22, 14, "After shutting down the Electrode generators in Mahogany's Team Rocket HQ, Lance rewards you with HM05 Whirlpool."),
    ("MAP_ROUTE_36", "tm", "Gift: HM06 Rock Smash (man east of Sudowoodo)",
     None, 426, 246, "After clearing Sudowoodo on Route 36, talk to the rotund man standing nearby to receive HM06 Rock Smash."),
    ("MAP_PALLET_TOWN_OAKS_LAB", "tm", "Gift: HM08 Rock Climb (Prof. Oak, after all 16 Badges)",
     None, 8, 6, "Once you hold all 16 Johto & Kanto Gym Badges, Prof. Oak gives you HM08 Rock Climb and opens access to Mt. Silver."),
    ("MAP_GOLDENROD_BIKE_SHOP", "npc", "Gift: Bicycle",
     None, 8, 6, "The Bike Shop owner lends you a free Bicycle to help advertise his shop."),
    ("MAP_ROUTE_32", "npc", "Gift: Old Rod (Fisherman inside Route 32 Pokémon Center)",
     None, 469, 418, "Talk to the Fisherman inside the Route 32 Pokémon Center to receive the Old Rod."),
    ("MAP_OLIVINE_NORTHWEST_HOUSE", "npc", "Gift: Good Rod",
     None, 5, 5, "Talk to the Fishing Guru in Olivine City to receive the Good Rod."),
    ("MAP_ROUTE_12_FISHING_BROTHER_HOUSE", "npc", "Gift: Super Rod",
     None, 5, 5, "Talk to the Fishing Guru in the house on Route 12 to receive the Super Rod."),
    ("MAP_ECRUTEAK_DOWSING_MACHINE_HOUSE", "npc", "Gift: Dowsing MCHN (Itemfinder)",
     None, 5, 5, "A man in Ecruteak City gives you the Dowsing MCHN to locate hidden items."),
    ("MAP_ROUTE_30_MR_POKEMON_HOUSE", "npc", "Gift: Exp. Share (trade Red Scale from Lake of Rage)",
     None, 9, 7, "Bring the Red Scale (obtained after battling/catching the Red Gyarados at Lake of Rage) to Mr. Pokémon to receive the Exp. Share."),
    ("MAP_GOLDENROD_FLOWER_SHOP", "npc", "Gift: SquirtBottle (after Whitney's Plain Badge)",
     None, 3, 5, "After earning the Plain Badge from Whitney, the florist gives you the SquirtBottle needed to move Sudowoodo on Route 36."),
    ("MAP_ILEX_FOREST", "npc", "Move Tutor: Headbutt",
     None, 36, 37, "Teaches Headbutt to compatible Pokémon for free (unlimited uses) so you can shake Headbutt trees for wild Pokémon."),
    # Key NPC Gift Items & TMs (exact tile coords from pokeheartgold zone_event JSONs)
    ("MAP_GOLDENROD_DEPARTMENT_STORE_5F", "tm", "Gift: TM27 Return or TM21 Frustration (Sundays only)",
     None, 23, 5, "Appears behind the counter on Sundays only. Checks your lead Pokémon's friendship: high friendship (150+) receives TM27 Return; low friendship (≤50) receives TM21 Frustration."),
    ("MAP_AZALEA_CHARCOAL_KILN", "npc", "Gift: Charcoal",
     None, 2, 6, "After rescuing the runaway Farfetch'd in Ilex Forest, speak to the Charcoal Maker's master to receive Charcoal (boosts Fire-type moves by 20%)."),
    ("MAP_NATIONAL_PARK", "npc", "Gift: Quick Claw",
     None, 62, 76, "Talk to the woman sitting on the bench next to her Persian in the southeast corner of National Park to receive a Quick Claw."),
    ("MAP_SLOWPOKE_WELL_B2F", "npc", "Gift: King's Rock",
     None, 10, 7, "Deep inside Slowpoke Well B2F (requires Surf & Strength). Talk to the scientist to receive a King's Rock (evolves Poliwhirl → Politoed & Slowpoke → Slowking when traded)."),
    ("MAP_DARK_CAVE_ROUTE_45_SIDE", "npc", "Gift: BlackGlasses",
     None, 16, 12, "Enter Dark Cave from Route 45 and talk to the man wearing sunglasses to receive BlackGlasses (boosts Dark-type moves by 20%)."),
    ("MAP_CHERRYGROVE", "npc", "Gift: Mystic Water",
     None, 530, 406, "Surf out to the small island in western Cherrygrove City and talk to the man there to receive Mystic Water (boosts Water-type moves by 20%)."),
    ("MAP_ROUTE_30_APRICORN_HOUSE", "npc", "Gift: Apricorn Box",
     None, 5, 5, "Talk to the man inside this house on Route 30 to receive the Apricorn Box so you can collect Apricorns from trees for Kurt."),
    ("MAP_ROUTE_31", "tm", "Gift: TM44 Rest (deliver Kenya Spearow)",
     None, 540, 271, "Deliver Kenya (the Lv. 20 Spearow from the Route 35 North Gate guard) to the sleeping man on Route 31 to receive TM44 Rest (and an HP Up back from the guard)."),
    ("MAP_ROUTE_31_VIOLET_GATEHOUSE", "npc", "Gift: Vs. Recorder",
     None, 6, 4, "Lyra/Ethan meets you in the Route 31 gatehouse to Violet City and gives you the Vs. Recorder."),
    ("MAP_ROUTE_32", "npc", "Gift: Miracle Seed",
     None, 477, 305, "After defeating Falkner in Violet City, talk to this man on northern Route 32 to receive a Miracle Seed (boosts Grass-type moves by 20%)."),
    ("MAP_ROUTE_32", "tm", "Gift: TM05 Roar",
     None, 471, 312, "Cut the small tree on northern Route 32 and talk to the man inside the clearing to receive TM05 Roar."),
    ("MAP_ROUTE_34", "npc", "Gift: Power Herb (defeat the 3 Cooltrainer sisters)",
     None, 370, 476, "Surf south to the hidden beach on Route 34 and defeat all three sisters (Irene, Jenn & Kate) to receive a Power Herb."),
    ("MAP_ROUTE_34_ILEX_FOREST_GATEHOUSE", "tm", "Gift: TM12 Taunt",
     None, 9, 7, "Talk to the woman with the Butterfree inside the Ilex Forest gatehouse to receive TM12 Taunt."),
    ("MAP_ROUTE_36", "npc", "Gift: Berry Pots (after clearing Sudowoodo)",
     None, 415, 249, "After clearing Sudowoodo on Route 36, the florist appears here and gives you the Berry Pots (plus Oran & Pecha Berries) to grow Berries on the go."),
    ("MAP_ROUTE_43_GATEHOUSE", "tm", "Gift: TM36 Sludge Bomb (after clearing Rocket HQ)",
     None, 1, 8, "After clearing Team Rocket's Mahogany HQ, talk to the gate guard on Route 43 to receive TM36 Sludge Bomb."),
    ("MAP_LAKE_OF_RAGE_HIDDEN_POWER_HOUSE", "tm", "Gift: TM10 Hidden Power",
     None, 5, 5, "Cut the bushes west of the Lake of Rage to reach this hidden cabin and receive TM10 Hidden Power."),
    ("MAP_GOLDENROD_RADIO_TOWER_3F", "tm", "Gift: TM11 Sunny Day (after clearing Team Rocket)",
     None, 24, 14, "After driving Team Rocket out of the Goldenrod Radio Tower, talk to this woman on 3F to receive TM11 Sunny Day."),
    ("MAP_GOLDENROD_RADIO_TOWER_4F", "npc", "Gift: BrightPowder (from DJ Mary after Team Rocket)",
     None, 21, 11, "After liberating the Goldenrod Radio Tower, speak to DJ Mary on 4F to receive BrightPowder."),
    ("MAP_SS_AQUA_1F_NORTHWEST_ROOMS", "npc", "Gift: Metal Coat (S.S. Aqua quest)",
     None, 9, 8, "On your first S.S. Aqua voyage from Olivine to Vermilion, find the gentleman's lost granddaughter in the Captain's cabin to receive a Metal Coat (evolves Onix → Steelix & Scyther → Scizor)."),
    ("MAP_SS_AQUA_CAPTAIN_ROOM", "npc", "Gift: Arceus Type Plates / Nugget (S.S. Aqua voyages)",
     None, 9, 4, "On each subsequent S.S. Aqua voyage between Olivine and Vermilion, the Captain gives you one of the 16 elemental Plates (then a Nugget once you have all 16)."),
    ("MAP_PEWTER", "npc", "Gift: Silver Wing (HG) / Rainbow Wing (SS)",
     None, 1069, 94, "Talk to the old man on the eastern hill of Pewter City to receive the Silver Wing (HeartGold, unlocks Lv. 70 Lugia in Whirl Islands) or Rainbow Wing (SoulSilver, unlocks Lv. 70 Ho-Oh in Bell Tower)."),
    ("MAP_VERMILION", "npc", "Gift: PP Max",
     None, 1326, 309, "Talk to the man near the eastern side of Vermilion City to receive a PP Max."),
    ("MAP_VERMILION_POKEMON_FAN_CLUB", "npc", "Gift: Rare Candy (Chairman)",
     None, 14, 5, "Listen to the Pokémon Fan Club Chairman talk about his Rapidash to receive a Rare Candy."),
    ("MAP_VERMILION_POKEMON_FAN_CLUB", "npc", "Gift: Lost Item (Copycat's Poké Doll)",
     None, 5, 8, "After speaking with Copycat in Saffron City, talk to the man sitting at the table here to recover her Lost Item (Clefairy Doll)."),
    ("MAP_SAFFRON_COPYCAT_HOUSE_2F", "npc", "Gift: Magnet Train Pass",
     None, 5, 7, "Return Copycat's Lost Item from the Vermilion Pokémon Fan Club to receive the Pass for the Saffron–Goldenrod Magnet Train."),
    ("MAP_SAFFRON_MR_PSYCHIC_HOUSE", "tm", "Gift: TM29 Psychic",
     None, 8, 5, "Talk to Mr. Psychic in southeastern Saffron City to receive TM29 Psychic."),
    ("MAP_SAFFRON_SILPH_CO_HQ", "npc", "Gift: Up-Grade",
     None, 4, 4, "Talk to the Silph Co. security guard on the left side of the lobby to receive an Up-Grade (evolves Porygon → Porygon2 when traded)."),
    ("MAP_ROUTE_5_HOUSE", "npc", "Gift: Cleanse Tag",
     None, 3, 5, "Talk to the elderly woman in the Route 5 house south of Cerulean City to receive a Cleanse Tag."),
    ("MAP_ROUTE_5_UNDERGROUND_PATH", "tm", "Gift: TM64 Explosion (for a RageCandyBar)",
     None, 7, 27, "Bring a RageCandyBar (bought in Mahogany Town for ₽300) to the man inside the Route 5–6 Underground Path to trade it for TM64 Explosion."),
    ("MAP_ROUTE_10_POWER_PLANT_REPAIRED", "tm", "Gift: TM57 Charge Beam (restore Machine Part)",
     None, 13, 8, "Return the stolen Machine Part (hidden in the Cerulean Gym pool) to the Power Plant Manager to restore power to Kanto and receive TM57 Charge Beam."),
    ("MAP_ROUTE_14", "npc", "Gift: Lucky Punch (show a Chansey)",
     None, 1348, 387, "Show a Chansey in your party to the woman on Route 14 to receive a Lucky Punch."),
    ("MAP_ROUTE_2_HOUSE", "npc", "Gift: Nugget",
     None, 5, 5, "Talk to the man in the secluded Route 2 house (reached via Cut from Pewter/Diglett's Cave) to receive a Nugget."),
    ("MAP_ROUTE_2_SOUTHEAST_GATEHOUSE", "npc", "Gift: Sacred Ash (Oak's Aide)",
     None, 6, 7, "Talk to Professor Oak's Aide in the Route 2 gatehouse east of Diglett's Cave to receive a Sacred Ash."),
    ("MAP_ROUTE_27_HOUSE", "tm", "Gift: TM37 Sandstorm (high friendship)",
     None, 5, 5, "Show a lead Pokémon with high friendship to the old woman in the Route 27 house to receive TM37 Sandstorm."),
    ("MAP_ROUTE_28_HOUSE", "tm", "Gift: TM47 Steel Wing",
     None, 5, 5, "Cut the bush on Route 28 (west of Indigo Plateau, requires 16 badges) to find the celebrity's cabin and receive TM47 Steel Wing."),
    ("MAP_VIRIDIAN", "tm", "Gift: TM85 Dream Eater",
     None, 1008, 264, "Surf or Cut past the western pond in Viridian City and talk to the sleepy man to receive TM85 Dream Eater."),
    ("MAP_CELADON_CONDOMINIUMS_3F", "npc", "Gift: GB Sounds (after 16 Badges)",
     None, 14, 6, "Once you hold all 16 Gym Badges, speak to the Sound Designer in Game Freak HQ (Celadon Condominiums 3F) to receive GB Sounds (switches music to classic Game Boy chiptunes)."),
    ("MAP_CELADON_CONDOMINIUMS_ROOF_ROOM", "npc", "Gift: Spell Tag (at night)",
     None, 6, 6, "Visit the Celadon Condominiums rooftop room at night (8 PM – 4 AM) and listen to the man's ghost story to receive a Spell Tag."),
    ("MAP_MOUNT_MOON_SQUARE", "npc", "Monday Night Clefairy Dance (Moon Stone)",
     None, 11, 12, "Visit Mt. Moon Square on Monday nights (8 PM – 4 AM) to watch the Clefairy dance; use Rock Smash on the boulder they leave behind for a free Moon Stone every week."),
    ("MAP_MAHOGANY", "npc", "RageCandyBar Salesman (₽300)",
     None, 540, 175, "Sells RageCandyBar for ₽300 (heals status conditions; after beating Team Rocket, trade one in Kanto's Route 5 Underground Path for TM64 Explosion)."),
    # Week Siblings (give type-boosting held items on first meeting, then daily Ribbons once all 7 are met!)
    ("MAP_ROUTE_40", "npc", "Monica of Monday: Gift Sharp Beak (+ Alert Ribbon)",
     None, 238, 273, "Appears on Mondays only on Route 40. Gives a Sharp Beak on your first meeting, and awards the Alert Ribbon after you have met all 7 Week Siblings."),
    ("MAP_ROUTE_29", "npc", "Tuscany of Tuesday: Gift TwistedSpoon (+ Shock Ribbon)",
     None, 629, 405, "Appears on Tuesdays only on Route 29 (after earning the Zephyr Badge). Gives a TwistedSpoon on your first meeting, and awards the Shock Ribbon after meeting all 7 siblings."),
    ("MAP_LAKE_OF_RAGE", "npc", "Wesley of Wednesday: Gift Black Belt (+ Downcast Ribbon)",
     None, 495, 48, "Appears on Wednesdays only on the northwest shore of the Lake of Rage. Gives a Black Belt on your first meeting, and awards the Downcast Ribbon after meeting all 7 siblings."),
    ("MAP_ROUTE_36", "npc", "Arthur of Thursday: Gift Hard Stone (+ Careless Ribbon)",
     None, 431, 244, "Appears on Thursdays only on Route 36. Gives a Hard Stone on your first meeting, and awards the Careless Ribbon after meeting all 7 siblings."),
    ("MAP_ROUTE_32", "npc", "Frieda of Friday: Gift Poison Barb (+ Relax Ribbon)",
     None, 471, 409, "Appears on Fridays only behind the Route 32 Pokémon Center. Gives a Poison Barb on your first meeting, and awards the Relax Ribbon after meeting all 7 siblings."),
    ("MAP_BLACKTHORN", "npc", "Santos of Saturday: Gift Soft Sand (+ Snooze Ribbon)",
     None, 661, 155, "Appears on Saturdays only on the western ledge of Blackthorn City. Gives Soft Sand on your first meeting, and awards the Snooze Ribbon after meeting all 7 siblings."),
    ("MAP_ROUTE_37", "npc", "Sunny of Sunday: Gift Magnet (+ Smile Ribbon)",
     None, 404, 200, "Appears on Sundays only near the Apricorn trees on Route 37. Gives a Magnet on your first meeting, and awards the Smile Ribbon after meeting all 7 siblings."),
    # Roamers (field_roamer.c; released by scr_seq_0024_D18R0102.s and scr_seq_0776_T06.s)
    ("MAP_BURNED_TOWER_B1F", "pokemon", "Roaming: Raikou (Lv. 40, roams Johto)",
     "Raikou", 14, 14, "Flees when you find the three beasts here, then roams Johto. Once you have seen it, the Pokédex shows its current route."),
    ("MAP_BURNED_TOWER_B1F", "pokemon", "Roaming: Entei (Lv. 40, roams Johto)",
     "Entei", 16, 14, "Flees when you find the three beasts here, then roams Johto. Once you have seen it, the Pokédex shows its current route."),
    ("MAP_VERMILION", "pokemon", "Roaming: Latias (Lv. 35, HeartGold only, roams Kanto)",
     "Latias", 1298, 311, "HeartGold: starts roaming Kanto after you talk to Steven here."),
    ("MAP_VERMILION", "pokemon", "Roaming: Latios (Lv. 35, SoulSilver only, roams Kanto)",
     "Latios", 1298, 311, "SoulSilver: starts roaming Kanto after you talk to Steven here."),
]
# Gifts whose title is not a plain item name -> icon file
GIFT_ICONS = {"Arceus Type Plates / Nugget": "flameplate", "Silver Wing (HG) / Rainbow Wing": "silverwing",
              "Magnet Train Pass": "pass"}

# Important People / Service NPCs / Tutors / Trades / Special Exchanges in HGSS.
# Each entry: dict(map, tx, tz, title, sub, details, [trade_id], [trade_extra], [tutor_key], [tutor_moves], [shop], [availableFrom])
HGSS_IMPORTANT_NPCS = [
    # --- All 10 In-Game Trades (auto-enriched with ROM tradelist.narc stats/items/natures!) ---
    {"map": "MAP_VIOLET_BELLSPROUT_ONYX_TRADE_HOUSE", "tx": 8, "tz": 6, "trade_id": 0,
     "details": "Rudy trades his Onix (\"Rocky\", holding Persim Berry) for your Bellsprout. Great early counter for Falkner and Bugsy!"},
    {"map": "MAP_GOLDENROD_DEPARTMENT_STORE_5F", "tx": 2, "tz": 6, "trade_id": 1,
     "details": "Jose trades his Machop (\"Muscle\", holding a Macho Brace) for your Drowzee. Huge help against Whitney's Miltank!"},
    {"map": "MAP_OLIVINE_NORTH_HOUSE", "tx": 5, "tz": 5, "trade_id": 2,
     "details": "Richard trades his Voltorb (\"Billy\", holding Cheri Berry) for your Krabby."},
    {"map": "MAP_BLACKTHORN_EAST_HOUSE", "tx": 5, "tz": 5, "trade_id": 3,
     "trade_extra": {"giveNote": "Female only"},
     "details": "Ayana trades her Dodrio (\"Doris\", holding Smoke Ball) for a female Dragonair."},
    {"map": "MAP_OLIVINE_GYM", "tx": 7, "tz": 5, "trade_id": 5, "availableFrom": "hp01",
     "trade_extra": {"give": "Any Pokémon"},
     "details": "Post-game: after getting Jasmine's Pokégear number (Olivine Café 1–2 PM) and rematching her at the Fighting Dojo, visit her in Olivine Gym — she will trade her Steelix (\"Rusty\", holding Soothe Bell) for any Pokémon!"},
    {"map": "MAP_ROUTE_10_POWER_PLANT_REPAIRED", "tx": 6, "tz": 4, "trade_id": 8, "availableFrom": "hp01",
     "details": "The Power Plant engineer trades his Magneton (\"Maggie\", holding Metal Coat) for your Dugtrio."},
    {"map": "MAP_PEWTER", "tx": 1049, "tz": 106, "trade_id": 9, "availableFrom": "hp01",
     "title_prefix": "Inside Pewter Poké Center: ",
     "details": "Inside the Pewter City Pokémon Center: the man trades his Xatu (\"Paul\", holding Wacan Berry) for your Haunter."},
    {"map": "MAP_SAFFRON_MAGNET_TRAIN_STATION_1F", "tx": 19, "tz": 10, "trade_id": 10, "availableFrom": "hp01",
     "trade_extra": {"note": "Foreign (French) Pikachu · 31 Speed IV"},
     "details": "Post-game: after getting Lt. Surge's phone number outside the Power Plant (with a Pikachu in your lead) and rematching him, bring a Viridian Forest Pikachu to Saffron Station to trade for his foreign Pikachu (\"Volty\", holding Yellow Shard, 31 Speed IV)."},
    {"map": "MAP_DIGLETT_CAVE", "tx": 36, "tz": 4, "trade_id": 11, "availableFrom": "hp01",
     "trade_extra": {"note": "31 Attack IV · 0 Speed IV"},
     "details": "Post-game: after getting Brock's phone number in Diglett's Cave (Sat 5–8 PM) and rematching him, return here to trade a Bonsly for his Rhyhorn (\"Hornlette\", holding Passho Berry, 31 Attack IV)."},
    {"map": "MAP_SAFFRON_SILPH_CO_HQ", "tx": 14, "tz": 9, "trade_id": 12, "availableFrom": "hp14",
     "trade_extra": {"note": "High IVs · holds Dawn Stone"},
     "details": "Post-Red: after receiving your Hoenn starter from Steven in Silph Co. HQ and visiting Pewter Museum, return here to trade a Forretress for Steven's Beldum (\"Iron\", holding a Dawn Stone)."},

    # --- Blackthorn Move Tutor House (4 individual NPCs!) ---
    {"map": "MAP_BLACKTHORN_MOVE_TUTOR_HOUSE", "tx": 1, "tz": 4, "sub": "Service NPC",
     "title": "Move Deleter",
     "details": "Makes any Pokémon forget a move for free, including HM moves like Cut, Whirlpool, or Rock Smash."},
    {"map": "MAP_BLACKTHORN_MOVE_TUTOR_HOUSE", "tx": 3, "tz": 4, "sub": "Move Tutor",
     "title": "Move Relearner (Heart Scale)",
     "details": "Re-teaches any move a Pokémon could have learned at an earlier level (or missed prior to evolution) in exchange for 1 Heart Scale."},
    {"map": "MAP_BLACKTHORN_MOVE_TUTOR_HOUSE", "tx": 5, "tz": 5, "sub": "Move Tutor",
     "title": "Move Tutor: Draco Meteor",
     "tutor_moves": [{"move": "Draco Meteor", "cost": "Max Friendship (Dragon)"}],
     "details": "Teaches Draco Meteor for free to any Dragon-type Pokémon with maximum friendship."},
    {"map": "MAP_BLACKTHORN_MOVE_TUTOR_HOUSE", "tx": 8, "tz": 5, "sub": "Move Tutor",
     "title": "Ultimate Starter Move Tutor",
     "tutor_moves": [
         {"move": "Frenzy Plant", "cost": "Grass Starters"},
         {"move": "Blast Burn", "cost": "Fire Starters"},
         {"move": "Hydro Cannon", "cost": "Water Starters"},
     ],
     "details": "Teaches Frenzy Plant, Blast Burn, or Hydro Cannon to any fully evolved Grass/Fire/Water starter with maximum friendship."},

    # --- Battle Frontier Move Tutors (3 tutors in Frontier Access Move Tutor House!) ---
    {"map": "MAP_FRONTIER_ACCESS_MOVE_TUTOR_HOUSE", "tx": 5, "tz": 5, "sub": "Move Tutor",
     "title": "Battle Frontier Move Tutor (Elemental Punches & More)",
     "tutor_key": "MOVE_TUTOR_NPC_FRONTIER_TOP_LEFT",
     "details": "Teaches 14 Tutor moves in exchange for Battle Points (BP), including Fire Punch, Ice Punch, ThunderPunch, Zen Headbutt, Trick, Knock Off, Sucker Punch, and Icy Wind."},
    {"map": "MAP_FRONTIER_ACCESS_MOVE_TUTOR_HOUSE", "tx": 8, "tz": 5, "sub": "Move Tutor",
     "title": "Battle Frontier Move Tutor (Power Moves)",
     "tutor_key": "MOVE_TUTOR_NPC_FRONTIER_TOP_RIGHT",
     "details": "Teaches 21 Tutor moves in exchange for Battle Points (BP), including Outrage, Superpower, Earth Power, Heat Wave, Iron Head, Aqua Tail, Seed Bomb, Gunk Shot, and Bounce."},
    {"map": "MAP_FRONTIER_ACCESS_MOVE_TUTOR_HOUSE", "tx": 8, "tz": 6, "sub": "Move Tutor",
     "title": "Battle Frontier Move Tutor (Utility & Support)",
     "tutor_key": "MOVE_TUTOR_NPC_FRONTIER_BOTTOM_RIGHT",
     "details": "Teaches 16 Tutor moves in exchange for Battle Points (BP), including Pain Split, Heal Bell, Synthesis, Low Kick, Bug Bite, Super Fang, Gravity, Tailwind, and Magic Coat."},

    # --- Core Service NPCs ---
    {"map": "MAP_AZALEA_KURT_HOUSE", "tx": 4, "tz": 4, "sub": "Service NPC",
     "title": "Kurt (Apricorn Poké Ball Maker)",
     "details": "After clearing Slowpoke Well, bring Apricorns to Kurt to craft custom Poké Balls (ready the next day): Red → Level Ball, Blue → Lure Ball, Yellow → Moon Ball, Green → Friend Ball, Pink → Love Ball, White → Fast Ball, Black → Heavy Ball."},
    {"map": "MAP_ROUTE_34_DAYCARE", "tx": 3, "tz": 5, "sub": "Service NPC",
     "title": "Pokémon Day-Care (Lady)",
     "details": "Leave up to 2 Pokémon to gain 1 Exp. per step (₽100 + ₽100 per level gained) and breed Pokémon Eggs."},
    {"map": "MAP_ROUTE_34", "tx": 365, "tz": 410, "sub": "Service NPC",
     "title": "Pokémon Day-Care (Man — Eggs)",
     "details": "Checks compatibility of your two Pokémon in the Day-Care and hands over Eggs when they appear."},
    {"map": "MAP_GOLDENROD_NAME_RATER_HOUSE", "tx": 5, "tz": 3, "sub": "Service NPC",
     "title": "Name Rater (Johto)",
     "details": "Rates and renames any Pokémon caught by you (original trainer)."},
    {"map": "MAP_LAVENDER_NAME_RATER", "tx": 5, "tz": 3, "sub": "Service NPC",
     "title": "Name Rater (Kanto)",
     "details": "Rates and renames any Pokémon caught by you (original trainer)."},
    {"map": "MAP_GOLDENROD_FRIENDSHIP_CHECKER_HOUSE", "tx": 5, "tz": 5, "sub": "Service NPC",
     "title": "Friendship Rater",
     "details": "Evaluates how friendly your lead Pokémon is (useful for friendship evolutions like Golbat, Togepi, Eevee, Chansey, and for TM27 Return)."},
    {"map": "MAP_BLACKTHORN_EAST_HOUSE", "tx": 8, "tz": 5, "sub": "Service NPC",
     "title": "Effort Ribbon Woman",
     "details": "Awards the Effort Ribbon to your lead Pokémon once it has maxed out all 510 EVs."},
    {"map": "MAP_PEWTER_MUSEUM_OF_SCIENCE", "tx": 26, "tz": 9, "sub": "Service NPC",
     "title": "Fossil Reviver (Pewter Museum)",
     "gives": ["Omanyte", "Kabuto", "Aerodactyl", "Lileep", "Anorith", "Cranidos", "Shieldon"],
     "details": "Revives Fossils (found via Rock Smash in Ruins of Alph & Cliff Cave) into Lv. 20 Pokémon: Helix (Omanyte), Dome (Kabuto), Old Amber (Aerodactyl), Root (Lileep), Claw (Anorith), Skull (Cranidos), Armor (Shieldon)."},
    {"map": "MAP_BATTLE_TOWER", "tx": 2, "tz": 14, "sub": "Service NPC",
     "title": "IV Stat Judge",
     "details": "Evaluates a Pokémon's total IV potential and tells you its highest individual IV stat (and whether it is a perfect 31)."},
    {"map": "MAP_CELADON_PRIZE_CORNER", "tx": 6, "tz": 6, "sub": "Service NPC",
     "title": "Hidden Power Type Checker",
     "details": "Tells you the exact elemental type that Hidden Power will have for any Pokémon in your party."},
    {"map": "MAP_PALLET_TOWN_BLUES_HOUSE_1F", "tx": 6, "tz": 6, "sub": "Service NPC",
     "title": "Daisy's Grooming (3–4 PM Daily)",
     "details": "Visit between 3:00 PM and 4:00 PM daily for a free Pokémon grooming that boosts Friendship & Beauty. After 5 groomings, show a max-friendship Pokémon to get Blue's Pokégear number for rematches!"},
    {"map": "MAP_GOLDENROD_TUNNEL_B1F", "tx": 10, "tz": 17, "sub": "Poké Mart",
     "title": "Underground Bargain Shop (Monday Mornings)",
     "shop_preset": "bargain",
     "details": "Open Mondays 4:00 AM – 10:00 AM only. Sells valuable treasure items at a discount (1 each per week) — buy low and resell at any Poké Mart for profit!"},
    {"map": "MAP_GOLDENROD_TUNNEL_B1F", "tx": 10, "tz": 21, "sub": "Service NPC",
     "title": "Older Haircut Brother (Tue/Thu/Sat — ₽500)",
     "details": "Gives one Pokémon a haircut per day for ₽500 (available Tuesday, Thursday & Saturday). Greatly increases Friendship!"},
    {"map": "MAP_GOLDENROD_TUNNEL_B1F", "tx": 10, "tz": 22, "sub": "Service NPC",
     "title": "Younger Haircut Brother (Sun/Wed/Fri — ₽300)",
     "details": "Gives one Pokémon a haircut per day for ₽300 (available Sunday, Wednesday & Friday). Increases Friendship (variable boost)."},
    {"map": "MAP_GOLDENROD_RADIO_TOWER_1F", "tx": 13, "tz": 12, "sub": "Service NPC",
     "title": "Radio Card Quiz",
     "details": "Answer all 5 questions correctly to unlock the Radio Card for your Pokégear (Answers: Yes, Yes, No, Yes, No)."},
    {"map": "MAP_GOLDENROD_RADIO_TOWER_1F", "tx": 5, "tz": 12, "sub": "Service NPC",
     "title": "Pokémon ID Lottery Corner",
     "details": "Daily lottery matching your Pokémon's Trainer ID numbers: 1 digit = Backdrop, 2 = PP Up, 3 = Exp. Share, 4 = Max Revive, 5 = Master Ball!"},
    {"map": "MAP_GOLDENROD_RADIO_TOWER_2F", "tx": 24, "tz": 11, "sub": "Service NPC",
     "title": "Buena's Password",
     "details": "Gives you the Blue Card. Listen to Buena's Password on the Radio (2 AM, 5 AM, 8 AM, 11 AM, 2 PM, 5 PM, 8 PM, 11 PM) and tell her the password for points to redeem Rare Candies, Nuggets, Vitamins, and Full Restores (30 pts gets Buena's phone number)."},
    {"map": "MAP_GOLDENROD_DEPARTMENT_STORE_6F", "tx": 23, "tz": 7, "sub": "Service NPC",
     "title": "Daily Draw Lottery (₽300/day)",
     "details": "Once per day for ₽300: 1st prize is a rare TM (Sun: TM02 Dragon Claw, Mon: TM65 Shadow Claw, Tue: TM91 Flash Cannon, Wed: TM57 Charge Beam, Thu: TM60 Drain Punch, Fri: TM42 Facade, Sat: TM62 Silver Wind); 2nd prize = Specialty Poké Ball; 3rd prize = Berry."},
    {"map": "MAP_GOLDENROD_DEPARTMENT_STORE_6F", "tx": 10, "tz": 4, "sub": "Poké Mart",
     "title": "Rooftop Vending Machines",
     "shop_preset": "vending",
     "details": "Buy cheap healing drinks: Fresh Water (₽200, 50 HP), Soda Pop (₽300, 60 HP), and Lemonade (₽350, 80 HP) — much better value than Super/Hyper Potions!"},
    {"map": "MAP_CELADON_DEPARTMENT_STORE_ROOF", "tx": 16, "tz": 4, "sub": "Poké Mart",
     "title": "Celadon Rooftop Vending Machines",
     "shop_preset": "vending",
     "details": "Buy cheap healing drinks: Fresh Water (₽200), Soda Pop (₽300), and Lemonade (₽350)."},
    {"map": "MAP_ROUTE_39_MOOMOO_FARM_STABLE", "tx": 7, "tz": 5, "sub": "Service NPC",
     "title": "Sick Miltank (Feed 7 Oran Berries → Seal Case & Moomoo Milk)",
     "details": "Feed the sick Miltank 7 Oran Berries to nurse it back to health! You'll receive the Seal Case (+ Seals) from the girls and unlock Moomoo Milk sales in the farmhouse next door."},
    {"map": "MAP_ROUTE_39_MOOMOO_FARM_HOUSE", "tx": 6, "tz": 4, "sub": "Poké Mart",
     "title": "Moomoo Milk Shop (₽500 each / ₽6,000 dozen)",
     "shop_preset": "moomoo",
     "details": "After curing Miltank in the barn next door, buy Moomoo Milk for ₽500 (restores 100 HP — half the price of Hyper Potions!)."},
    {"map": "MAP_VIOLET", "tx": 500, "tz": 272, "sub": "Service NPC",
     "title": "Shard-for-Berry Juggler (Violet City)",
     "details": "Trades Shards (found via Rock Smash) for 3 Berries each: Red Shard → Cheri/Pecha/Leppa; Blue → Oran/Chesto/Wiki; Yellow → Aspear/Sitrus/Iapapa; Green → Rawst/Lum/Aguav."},
    {"map": "MAP_FUCHSIA", "tx": 1220, "tz": 411, "sub": "Service NPC",
     "title": "Shard-for-Berry Juggler (EV-Reducing Berries)",
     "details": "Trades Shards for 3 Berries each including EV-reducing Berries: Red Shard → Persim/Razz/Pomeg; Blue → Bluk/Kelpsy/Cornn; Yellow → Pinap/Grepa/Nomel; Green → Wepear/Hondew/Durin."},
    {"map": "MAP_VIOLET", "tx": 498, "tz": 271, "sub": "Service NPC",
     "title": "Inside Violet Poké Center: Primo (Secret Eggs & Wallpapers)",
     "details": "Talk to Primo next to the PC inside the Violet City Pokémon Center and enter your Trainer-ID-specific secret phrases to receive a Mareep Egg, Wooper Egg, Slugma Egg, and exclusive PC Box Wallpapers!"},
    {"map": "MAP_ROUTE_26_NORTH_HOUSE", "tx": 5, "tz": 5, "sub": "Healer",
     "title": "Route 26 Rest House (Free Healer)",
     "details": "Heals your entire party to full HP & PP for free right before entering Victory Road!"},
    {"map": "MAP_SS_AQUA_1F_SOUTHEAST_ROOMS", "tx": 4, "tz": 6, "sub": "Healer",
     "title": "Your Cabin Bed (Free Healer on S.S. Aqua)",
     "details": "Rest in your cabin bed aboard the S.S. Aqua to heal your party for free (and advance to port once the story event is done)."},
    {"map": "MAP_LAVENDER_RADIO_STATION", "tx": 9, "tz": 3, "sub": "Service NPC",
     "title": "Radio Director: Gift EXPN Card (Poké Flute Radio)",
     "details": "After restoring the Kanto Power Plant, talk to the Director in Lavender Radio Tower to receive the EXPN Card — tune to the Poké Flute channel to wake Snorlax on Route 11!"},
    {"map": "MAP_ROUTE_25_SEA_COTTAGE", "tx": 7, "tz": 7, "sub": "Service NPC",
     "title": "Bill's Grandpa (Evolution Stone Gifts)",
     "details": "Show him the Pokémon he describes in order to earn 5 rare stones: Lickitung → Everstone; Oddish → Leaf Stone; Staryu (SS) / Marill (HG) → Water Stone; Growlithe (HG) / Vulpix (SS) → Fire Stone; Pichu → Thunderstone."},
    {"map": "MAP_ROUTE_35_NATIONAL_PARK_POKEATHALON_GATEHOUSE", "tx": 21, "tz": 4, "sub": "Service NPC",
     "title": "Bug-Catching Contest (Tue / Thu / Sat)", "gives": ["Scyther", "Pinsir"],
     "details": "Enter every Tuesday, Thursday & Saturday to catch rare Bug Pokémon (Scyther, Pinsir; Nincada, Combee, Kricketot, Wurmple, etc. post-National Dex). 1st prize: Sun Stone (or any Evolution Stone post-National Dex)!"},
    {"map": "MAP_SAFFRON_SILPH_CO_ROTOM_ROOM", "tx": 8, "tz": 6, "sub": "Service NPC",
     "title": "Rotom's Secret Appliance Room",
     "details": "Bring a Rotom into the Silph Co. elevator to unlock this secret room and switch Rotom between Heat, Wash, Frost, Fan, and Mow forms!"},
    {"map": "MAP_POKEATHLON_DOME_INTERIOR_1F", "tx": 36, "tz": 8, "sub": "Poké Mart",
     "title": "Pokéathlon Athlete Shop (Daily Evolution Stones & Items)",
     "details": "Spend Athlete Points on daily rotating prizes — the easiest source of Evolution Stones (Fire, Water, Thunder, Leaf, Sun, Moon, Shiny, Dusk, Dawn), Heart Scales, Metal Coat, King's Rock, Dragon Scale, Rare Candy, and PP Up!"},
    {"map": "MAP_BATTLE_FRONTIER", "tx": 45, "tz": 37, "sub": "Service NPC",
     "title": "Battle Frontier Scratch-Off Card Tent",
     "details": "Spend 1 BP for 3 Scratch-Off Cards to win rare Berries (including EV-reducing Berries), Lava Cookies, Ultra Balls, and Nuggets."},
    # Game Corner Prize Exchanges & Battle Frontier BP Shops (populated with real item/Pokémon tables in main!)
    {"map": "MAP_GOLDENROD_GAME_CORNER", "tx": 13, "tz": 5, "sub": "Prize Exchange",
     "title": "Goldenrod Game Corner Prize Counter (Voltorb Flip)",
     "shop_preset": "goldenrod_gc",
     "details": "Play Voltorb Flip to earn Coins and exchange them for Pokémon (Abra, Ekans/Sandshrew, Dratini), top TMs (Flamethrower, Ice Beam, Thunderbolt, Swords Dance, Substitute, Rest), and held items!"},
    {"map": "MAP_CELADON_PRIZE_CORNER", "tx": 7, "tz": 3, "sub": "Prize Exchange",
     "title": "Celadon Game Corner Prize Corner (Voltorb Flip)",
     "shop_preset": "celadon_gc",
     "details": "Exchange Voltorb Flip Coins for rare Pokémon (Mr. Mime, Eevee, Porygon), TMs (Psychic, Hidden Power, Double Team, Gyro Ball, Giga Impact, Endure), and held items!"},
    {"map": "MAP_BATTLE_FRONTIER", "tx": 45, "tz": 43, "sub": "Prize Exchange",
     "title": "Battle Frontier BP Shop (Power Items, Held Items & Vitamins)",
     "shop_preset": "bf_items",
     "details": "Exchange Battle Points (BP) for Vitamins, EV-training Power Items, Rare Candies, Choice Band/Scarf, Focus Sash, Toxic/Flame Orb, Muscle Band, Razor Claw, and Razor Fang."},
    {"map": "MAP_BATTLE_FRONTIER", "tx": 52, "tz": 43, "sub": "Prize Exchange",
     "title": "Battle Frontier BP Shop (Competitive TMs)",
     "shop_preset": "bf_tms",
     "details": "Exchange Battle Points (BP) for 16 competitive TMs including Earthquake, Stone Edge, Shadow Ball, Energy Ball, Sludge Bomb, Dragon Pulse, U-turn, X-Scissor, Thunder Wave, Will-O-Wisp, Calm Mind, and Bulk Up."},
]

# Standard HGSS Gym Leaders -> Fighting Dojo Rematch trainer constants
GYM_REMATCH_MAP = {
    "TRAINER_LEADER_FALKNER_FALKNER": "TRAINER_LEADER_FALKNER_FALKNER_2",
    "TRAINER_LEADER_BUGSY_BUGSY": "TRAINER_LEADER_BUGSY_BUGSY_2",
    "TRAINER_LEADER_WHITNEY": "TRAINER_LEADER_WHITNEY_2",
    "TRAINER_LEADER_MORTY_MORTY": "TRAINER_LEADER_MORTY_MORTY_2",
    "TRAINER_LEADER_CHUCK_CHUCK": "TRAINER_LEADER_CHUCK_CHUCK_2",
    "TRAINER_LEADER_JASMINE_JASMINE": "TRAINER_LEADER_JASMINE_JASMINE_2",
    "TRAINER_LEADER_PRYCE_PRYCE": "TRAINER_LEADER_PRYCE_PRYCE_2",
    "TRAINER_LEADER_CLAIR_CLAIR": "TRAINER_LEADER_CLAIR_CLAIR_2",
    "TRAINER_LEADER_BROCK_BROCK": "TRAINER_LEADER_BROCK_BROCK_2",
    "TRAINER_LEADER_MISTY_MISTY": "TRAINER_LEADER_MISTY_MISTY_2",
    "TRAINER_LEADER_LT_SURGE_LT__SURGE": "TRAINER_LEADER_LT_SURGE_LT__SURGE_2",
    "TRAINER_LEADER_ERIKA_ERIKA": "TRAINER_LEADER_ERIKA_ERIKA_2",
    "TRAINER_LEADER_JANINE_JANINE": "TRAINER_LEADER_JANINE_JANINE_2",
    "TRAINER_LEADER_SABRINA_SABRINA": "TRAINER_LEADER_SABRINA_SABRINA_2",
    "TRAINER_LEADER_BLAINE_BLAINE": "TRAINER_LEADER_BLAINE_BLAINE_2",
    "TRAINER_LEADER_BLUE_BLUE": "TRAINER_LEADER_BLUE_BLUE_2",
    "TRAINER_ELITE_FOUR_WILL_WILL": "TRAINER_ELITE_FOUR_WILL_WILL_2",
    "TRAINER_ELITE_FOUR_KOGA_KOGA": "TRAINER_ELITE_FOUR_KOGA_KOGA_2",
    "TRAINER_ELITE_FOUR_BRUNO_BRUNO": "TRAINER_ELITE_FOUR_BRUNO_BRUNO_2",
    "TRAINER_ELITE_FOUR_KAREN_KAREN": "TRAINER_ELITE_FOUR_KAREN_KAREN_2",
    "TRAINER_CHAMPION_LANCE": "TRAINER_CHAMPION_LANCE_2",
}

RIVAL_STARTER_PICK = {}
for _picked, _line in (
    ("Chikorita", ("Cyndaquil", "Quilava", "Typhlosion")),
    ("Cyndaquil", ("Totodile", "Croconaw", "Feraligatr")),
    ("Totodile", ("Chikorita", "Bayleef", "Meganium")),
):
    for _s in _line:
        RIVAL_STARTER_PICK[_s] = _picked


def rival_pick_label(party):
    for mon in party:
        if mon["species"] in RIVAL_STARTER_PICK:
            return f"You chose {RIVAL_STARTER_PICK[mon['species']]}"
    return "Team"


def main():
    t0 = time.time()
    rom_path = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "Pokemon - HeartGold Version (USA).nds"
    print(f"Loading ROM {rom_path.name}...", flush=True)
    rom = NdsRom(rom_path)
    meta = load_all_metadata(rom)
    renderer = HgssRenderer(rom)
    headers = meta["headers"]
    map_const_by_id = meta["map_const_by_id"]

    # 1. Inspect Matrix 0 (main overworld)
    mw, mh, mhdrs, malts, mmdls = renderer.parse_matrix(0)
    ad_by_map_id = {h["id"]: h["areaDataBank"] for h in headers.values()}

    # Map each Matrix 0 map to its bounding cells and region layer ('johto' vs 'kanto')
    # Johto slice: x = 1..21, y = 0..15; Kanto slice: x = 22..45, y = 0..16
    JOHTO_BOX = (1, 21, 0, 15)   # 21 x 16 chunks = 10752 x 8192
    KANTO_BOX = (22, 45, 0, 16)  # 24 x 17 chunks = 12288 x 8704

    ow_cells = defaultdict(list)  # map_const -> [(cx, cy)]
    ow_layer = {}  # map_const -> 'johto' | 'kanto'
    for cy in range(mh):
        for cx in range(mw):
            mid = mhdrs[cy * mw + cx]
            mdl = mmdls[cy * mw + cx]
            if not mid or mdl == 65535:
                continue
            cname = map_const_by_id.get(mid)
            if not cname:
                continue
            ow_cells[cname].append((cx, cy))
            ow_layer[cname] = "johto" if cx <= 21 else "kanto"

    print(f"Matrix 0 overworld maps: {len(ow_cells)} ({sum(v=='johto' for v in ow_layer.values())} Johto, {sum(v=='kanto' for v in ow_layer.values())} Kanto)", flush=True)

    # 2. Parse all zone_event files + warp graph
    events_by_map = {}
    warps_out = defaultdict(list)  # src_cname -> [(dst_cname, sx, sz, dx, dz)]
    warps_in = defaultdict(list)   # dst_cname -> [(src_cname, sx, sz, dx, dz)]
    for cname, h in headers.items():
        ef = h.get("eventsFile")
        if not ef or not ef.exists():
            continue
        ev = json.loads(ef.read_text(encoding="utf-8"))
        events_by_map[cname] = ev
        for w in ev.get("warps", []):
            dst = w.get("header")
            if dst and dst in headers and dst != cname:
                warps_out[cname].append((dst, w["x"], w["z"]))
                warps_in[dst].append((cname, w["x"], w["z"]))

    # BFS from overworld maps to find each indoor/dungeon map's root overworld map & door coords
    # Traverse through ALL warps (including elevators) so upper floors like Radio Tower Observation Deck are reached!
    root_ow = {}  # cname -> (ow_cname, door_x, door_z, depth)
    q = deque()
    for ow_c in ow_cells:
        root_ow[ow_c] = (ow_c, None, None, 0)
        q.append(ow_c)
    while q:
        cur = q.popleft()
        ow_c, dx, dz, depth = root_ow[cur]
        for dst, sx, sz in warps_out[cur]:
            if dst not in root_ow:
                nd_x, nd_z = (sx, sz) if depth == 0 else (dx, dz)
                root_ow[dst] = (ow_c, nd_x, nd_z, depth + 1)
                q.append(dst)
        # Also traverse reverse warps for one-way drops / elevators (never use indoor local coords as overworld door!)
        for src, sx, sz in warps_in[cur]:
            if src not in root_ow and src not in ow_cells:
                nd_x, nd_z = (None, None) if depth == 0 else (dx, dz)
                root_ow[src] = (ow_c, nd_x, nd_z, depth + 1)
                q.append(src)

    # Fallback: assign any disconnected map by reverse warps
    for cname, h in headers.items():
        if cname not in root_ow and not EXCLUDE_MAP_RE.match(cname):
            for src, sx, sz in warps_in[cname]:
                if src in root_ow:
                    ow_c, dx, dz, dep = root_ow[src]
                    root_ow[cname] = (ow_c, None if dep == 0 else dx, None if dep == 0 else dz, dep + 1)
                    break

    # 3. Parse script events & encounters for every map to decide which indoor maps have real actionable content
    scr_info = {}
    enc_by_map = {}
    curated_maps = {c[0] for c in CURATED_MARKERS} | {n["map"] for n in HGSS_IMPORTANT_NPCS}
    rematch_targets = set(GYM_REMATCH_MAP.values())
    for cname, h in headers.items():
        if EXCLUDE_MAP_RE.match(cname):
            continue
        scr_info[cname] = parse_script_events(meta, h, events_by_map.get(cname, {}))
        enc = build_zone_encounters(meta, h)
        if enc:
            enc_by_map[cname] = enc

    def map_has_content(cname):
        if cname in ow_cells:
            return True
        if EXCLUDE_MAP_RE.match(cname) or COLLAPSE_INTERIOR_RE.match(cname):
            return False
        if cname in curated_maps or cname in enc_by_map:
            return True
        si = scr_info.get(cname, {})
        if si.get("multi_events"):
            return True
        for we in si.get("wild_events", []):
            sp_nm = meta["sp_by_id"].get(we["sid"])
            if sp_nm and sp_nm not in ("Ho-Oh", "Lugia", "Sudowoodo"):
                return True
        is_dojo = cname == "MAP_SAFFRON_FIGHTING_DOJO"
        for be in si.get("battle_events", []):
            t = meta["trainers"].get(be["tid"])
            if t and t["party"] and (is_dojo or t["const"] not in rematch_targets):
                return True
        if si.get("marts"):
            shop_items = []
            for midx in si["marts"]:
                if 0 <= midx < len(meta["special_marts"]):
                    shop_items.extend((iid, "") for iid in meta["special_marts"][midx])
            if make_shop_items(meta, shop_items):
                return True
        ev = events_by_map.get(cname, {})
        for o in ev.get("objects", []):
            sid = str(o.get("scriptId", ""))
            if sid.startswith("std_itemball_"):
                std_num = meta["std_by_name"].get(sid)
                if std_num and std_num in meta["itemballs"]:
                    return True
            tr_m = re.match(r"std_trainer(?:_2)?\((TRAINER_\w+)\)", sid)
            if tr_m:
                tid = meta["tr_by_const"].get(tr_m.group(1))
                if tid and tid in meta["trainers"] and meta["trainers"][tid]["party"]:
                    return True
        for b in ev.get("bgs", []):
            if b.get("type") == 2:
                std_num = meta["std_by_name"].get(str(b.get("scriptId", "")))
                if std_num and std_num in meta["hidden_items"]:
                    return True
        return False

    # Include ONLY indoor/dungeon maps that actually have something to do inside
    included_insets = {c for c in headers if c not in ow_cells and map_has_content(c) and c in root_ow}
    # Make sure we don't accidentally include overworld Matrix 0 maps as insets
    included_insets = {c for c in included_insets if headers[c]["matrixId"] != 0}
    print(f"Selected {len(included_insets)} meaningful indoor/dungeon maps as insets", flush=True)

    # 4. Group insets by their overworld entrance (ow_cname, door_x, door_z)
    inset_groups = defaultdict(list)  # (layer, anchor_key) -> [cname]
    group_anchor = {}  # (layer, anchor_key) -> (ow_cname, door_x, door_z)

    for cname in sorted(included_insets):
        ow_c, dx, dz, _ = root_ow[cname]
        layer = ow_layer.get(ow_c, "johto" if headers[cname]["region"] == "MAP_REGION_JOHTO" else "kanto")
        # Group multi-floor dungeons together by common name stem (e.g. MAP_BELL_TOWER_*, MAP_SPROUT_TOWER_*)
        stem = re.sub(r"_(B?\d+F|ROOF|EXTERIOR|ENTRANCE|HALL|LOBBY|SUMMIT|CHAMBER|ROOM|B\d+F_\w+|\d+F_\w+|SOUTH|NORTH|EAST|WEST|MIDDLE|UPPER|LOWER|TOP|BOTTOM)$", "", cname)
        # Keep multi-room buildings & dungeons grouped cleanly together
        if "DEPT_STORE" in cname or "DEPARTMENT_STORE" in cname:
            stem = re.sub(r"_(?:DEPT|DEPARTMENT)_STORE.*$", "_DEPARTMENT_STORE", cname)
        elif "RADIO_TOWER" in cname:
            stem = "MAP_GOLDENROD_RADIO_TOWER"
        elif "GOLDENROD_TUNNEL" in cname:
            stem = "MAP_GOLDENROD_TUNNEL"
        elif "POKEMON_LEAGUE" in cname:
            stem = "MAP_POKEMON_LEAGUE"
        elif "MOUNT_SILVER" in cname:
            stem = "MAP_MOUNT_SILVER_CAVE"
        elif "WHIRL_ISLANDS" in cname:
            stem = "MAP_WHIRL_ISLANDS"
        elif "RUINS_OF_ALPH" in cname:
            stem = "MAP_RUINS_OF_ALPH_INTERIOR"
        elif "SS_AQUA" in cname:
            stem = "MAP_SS_AQUA"
        elif "BATTLE_FRONTIER" in cname or "FRONTIER_ACCESS" in cname or cname == "MAP_BATTLE_TOWER":
            stem = "MAP_BATTLE_FRONTIER"
        elif "CELADON_CONDOMINIUMS" in cname:
            stem = "MAP_CELADON_CONDOMINIUMS"
        elif "MOOMOO_FARM" in cname:
            stem = "MAP_ROUTE_39_MOOMOO_FARM"
        elif "OLIVINE_LIGHTHOUSE" in cname:
            stem = "MAP_OLIVINE_LIGHTHOUSE"
        elif "MAHOGANY_GYM" in cname:
            stem = "MAP_MAHOGANY_GYM"
        elif "EMBEDDED_TOWER" in cname:
            stem = "MAP_EMBEDDED_TOWER"
        elif "DRAGONS_DEN" in cname:
            stem = "MAP_DRAGONS_DEN"
        elif "POKEATHLON_DOME" in cname:
            stem = "MAP_POKEATHLON_DOME"
        elif "SILPH_CO" in cname:
            stem = "MAP_SAFFRON_SILPH_CO"
        akey = (layer, ow_c, stem)
        inset_groups[akey].append(cname)
        if akey not in group_anchor and dx is not None:
            group_anchor[akey] = (ow_c, dx, dz)
        elif akey not in group_anchor:
            cs = ow_cells.get(ow_c, [(10, 10)])
            cx_avg = sum(c[0] for c in cs) / len(cs)
            cy_avg = sum(c[1] for c in cs) / len(cs)
            group_anchor[akey] = (ow_c, int(cx_avg * 32 + 16), int(cy_avg * 32 + 16))

    print(f"Grouped into {len(inset_groups)} inset blocks", flush=True)

    # 5. Render each inset map
    rendered_insets = {}
    t_ren = time.time()
    for cname in sorted(included_insets):
        h = headers[cname]
        img, ox, oy = renderer.render_inset(h["matrixId"], h["areaDataBank"], h["id"], ad_by_map_id)
        if img is not None and img.shape[0] >= 16 and img.shape[1] >= 16:
            rendered_insets[cname] = {"cname": cname, "img": img, "ox": ox, "oy": oy}
    print(f"Rendered {len(rendered_insets)} inset maps in {time.time() - t_ren:.1f}s", flush=True)

    # 6. Render overworld slices (Johto & Kanto) with generous exterior margin so every inset sits
    # cleanly OUTSIDE the overworld near its access point without overlapping any terrain/asset!
    CELL = 16
    MARGIN = 4608  # 9 chunks (288 cells) of dark canvas margin around overworld before tight crop
    OW_PAD_CELLS = 4   # 64px clean gap between overworld assets and any indoor map
    INSET_GAP_CELLS = 2  # 32px clean gap between neighboring indoor blocks
    layer_specs = [
        ("johto", "Johto Overworld & Dungeons", JOHTO_BOX),
        ("kanto", "Kanto, Indigo Plateau & Mt. Silver", KANTO_BOX),
    ]

    layers_out = []
    map_placement = {}  # cname -> dict(layer, x, y, w, h, ox, oy, is_ow, x0_chunk, y0_chunk)
    ow_canvases = {}

    for lid, lname, (x0, x1, y0, y1) in layer_specs:
        t_ow = time.time()
        # Keep only rendered chunks connected to this layer's playable chunks (drops detached border strips like Johto wall at cx=22 on Kanto)
        rendered_chunks = set()
        playable_chunks = set()
        for cy in range(y0, y1 + 1):
            for cx in range(x0, x1 + 1):
                mdl = mmdls[cy * mw + cx]
                if mdl != 65535:
                    rendered_chunks.add((cx, cy))
                    if mhdrs[cy * mw + cx] != 0:
                        playable_chunks.add((cx, cy))
        connected_chunks = set(playable_chunks)
        cq = deque(playable_chunks)
        while cq:
            ccx, ccy = cq.popleft()
            for ddx, ddy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                nb = (ccx + ddx, ccy + ddy)
                if nb in rendered_chunks and nb not in connected_chunks:
                    connected_chunks.add(nb)
                    cq.append(nb)
        skip_chunks = rendered_chunks - connected_chunks

        ow_img = renderer.render_overworld_slice(0, x0, x1, y0, y1, ad_by_map_id, default_ad=2, skip_cells=skip_chunks)
        ow_h, ow_w = ow_img.shape[:2]
        cw = ow_w + MARGIN * 2
        ch = ow_h + MARGIN * 2
        # Dark slate background matching PokéAtlas theme (#0f172a)
        canvas = np.empty((ch, cw, 4), dtype=np.uint8)
        canvas[..., 0] = 15
        canvas[..., 1] = 23
        canvas[..., 2] = 42
        canvas[..., 3] = 255

        # Alpha-composite overworld onto canvas at (MARGIN, MARGIN)
        sub = canvas[MARGIN:MARGIN + ow_h, MARGIN:MARGIN + ow_w]
        mask = ow_img[..., 3] > 0
        sub[mask] = ow_img[mask]

        # Build exact 16px-cell overworld occupancy mask:
        # 1) EVERY connected rendered overworld chunk (including trees/cliffs/ocean with mid==0!)
        # 2) EVERY rendered non-transparent pixel (catches 3D tilt extending past chunk edges)
        # 3) Fill enclosed interior pockets via border flood-fill so insets stay strictly OUTSIDE
        # 4) Dilate by OW_PAD_CELLS (64px) for clean visual separation
        gw, gh = cw // CELL, ch // CELL
        m_c = MARGIN // CELL
        ow_mask = np.zeros((gh, gw), dtype=bool)
        used_rects = []
        for cx, cy in connected_chunks:
            rx = MARGIN + (cx - x0) * 512
            ry = MARGIN + (cy - y0) * 512
            used_rects.append((rx, ry, 512, 512))
            gcx = m_c + (cx - x0) * 32
            gcy = m_c + (cy - y0) * 32
            ow_mask[gcy:gcy + 32, gcx:gcx + 32] = True
        px_cells = (ow_img[..., 3] > 0).reshape(ow_h // CELL, CELL, ow_w // CELL, CELL).any(axis=(1, 3))
        ow_mask[m_c:m_c + ow_h // CELL, m_c:m_c + ow_w // CELL] |= px_cells

        ow_occ = build_exterior_ow_mask(ow_mask, pad_cells=OW_PAD_CELLS)
        occ = ow_occ.copy()

        # Record overworld map zones
        for cname, cells in ow_cells.items():
            if ow_layer[cname] != lid:
                continue
            cxs = [c[0] for c in cells]
            cys = [c[1] for c in cells]
            zx = MARGIN + (min(cxs) - x0) * 512
            zy = MARGIN + (min(cys) - y0) * 512
            zw = (max(cxs) - min(cxs) + 1) * 512
            zh = (max(cys) - min(cys) + 1) * 512
            map_placement[cname] = {
                "layer": lid, "x": zx, "y": zy, "w": zw, "h": zh,
                "is_ow": True, "x0": x0, "y0": y0, "margin": MARGIN,
            }

        # Place inset blocks strictly OUTSIDE the overworld, closest to each block's access point!
        pad_f = 6
        my_groups = [
            (akey, [rendered_insets[c] for c in cnames if c in rendered_insets])
            for akey, cnames in inset_groups.items()
            if akey[0] == lid
        ]
        my_groups = [(ak, sms) for ak, sms in my_groups if sms]
        ow_integ = np.pad(ow_occ, ((1, 0), (1, 0))).cumsum(0).cumsum(1)
        packed = []
        for ak, sms in my_groups:
            bw, bh, offs = pack_submaps_into_block(sms, gap=24)
            ow_c, dx, dz = group_anchor[ak]
            # Validate anchor is within this layer's matrix slice
            if not (x0 * 32 <= dx < (x1 + 1) * 32 and y0 * 32 <= dz < (y1 + 1) * 32):
                cs = ow_cells.get(ow_c, [(x0, y0)])
                dx = int((sum(c[0] for c in cs) / len(cs)) * 32 + 16)
                dz = int((sum(c[1] for c in cs) / len(cs)) * 32 + 16)
            gy, _ = renderer.get_tile_height(0, int(dx), int(dz), default_y=BASE_Y_OVERWORLD)
            ax = MARGIN + (dx - x0 * 32) * 16 + 8
            ay = MARGIN + (dz - y0 * 32) * 16 + 8 - round(TILT * (gy - BASE_Y_OVERWORLD))
            w_c = math.ceil((bw + 2 * pad_f) / CELL)
            h_c = math.ceil((bh + 2 * pad_f) / CELL)
            ideal = find_free_spot_grid(ax / CELL, ay / CELL, w_c, h_c, ow_occ, integ=ow_integ)
            min_d = ideal[2] if ideal else 9999.0
            packed.append((min_d, bw * bh, ak, sms, bw, bh, w_c, h_c, offs, ax, ay))
        # Border/coastal doors claim their immediate exterior doorstep first; largest blocks first within each band
        packed.sort(key=lambda t: (int(t[0] // 32), -t[1]))

        connectors = []
        for _, _, ak, sms, bw, bh, w_c, h_c, offs, ax, ay in packed:
            spot = find_free_spot_grid(ax / CELL, ay / CELL, w_c, h_c, occ)
            if spot is None:
                print(f"WARNING: could not place inset block {ak}", flush=True)
                continue
            BX, BY, _ = spot
            occ[max(0, BY - INSET_GAP_CELLS):min(gh, BY + h_c + INSET_GAP_CELLS),
                max(0, BX - INSET_GAP_CELLS):min(gw, BX + w_c + INSET_GAP_CELLS)] = 1
            bx = BX * CELL + pad_f
            by = BY * CELL + pad_f
            used_rects.append((bx - pad_f, by - pad_f, bw + 2 * pad_f, bh + 2 * pad_f))
            # Draw subtle frame behind inset block
            fx0, fy0 = max(0, bx - pad_f), max(0, by - pad_f)
            fx1, fy1 = min(cw, bx + bw + pad_f), min(ch, by + bh + pad_f)
            canvas[fy0:fy1, fx0:fx1, :3] = (20, 30, 52)
            # Border
            canvas[fy0:fy0 + 2, fx0:fx1, :3] = (56, 75, 110)
            canvas[fy1 - 2:fy1, fx0:fx1, :3] = (56, 75, 110)
            canvas[fy0:fy1, fx0:fx0 + 2, :3] = (56, 75, 110)
            canvas[fy0:fy1, fx1 - 2:fx1, :3] = (56, 75, 110)

            for sm in sms:
                sx, sy = bx + offs[sm["cname"]][0], by + offs[sm["cname"]][1]
                im = sm["img"]
                ih, iw = im.shape[:2]
                dst = canvas[sy:sy + ih, sx:sx + iw]
                m = im[..., 3] > 0
                dst[m] = im[m]
                map_placement[sm["cname"]] = {
                    "layer": lid, "x": sx, "y": sy, "w": iw, "h": ih,
                    "ox": sm["ox"], "oy": sm["oy"], "is_ow": False,
                }
            # Connector line from overworld door (ax, ay) to nearest edge of inset box
            tx = max(bx, min(bx + bw, ax))
            ty = max(by, min(by + bh, ay))
            connectors.append({
                "from": [int(ax), int(ay)],
                "to": [int(tx), int(ty)],
                "box": [int(bx), int(by), int(bw), int(bh)],
            })

        # Tight-crop unused outer dark margin
        min_px = min(o[0] for o in used_rects) - 64
        min_py = min(o[1] for o in used_rects) - 64
        max_px = max(o[0] + o[2] for o in used_rects) + 64
        max_py = max(o[1] + o[3] for o in used_rects) + 64
        min_px = max(0, min_px)
        min_py = max(0, min_py)
        max_px = min(cw, max_px)
        max_py = min(ch, max_py)
        canvas = canvas[min_py:max_py, min_px:max_px]

        # Shift all coordinates in this layer by (-min_px, -min_py)
        for p in map_placement.values():
            if p["layer"] == lid:
                p["x"] -= min_px
                p["y"] -= min_py
                if p["is_ow"]:
                    p["margin_x"] = p["margin"] - min_px
                    p["margin_y"] = p["margin"] - min_py
        for c in connectors:
            c["from"][0] -= min_px
            c["from"][1] -= min_py
            c["to"][0] -= min_px
            c["to"][1] -= min_py
            c["box"][0] -= min_px
            c["box"][1] -= min_py

        ow_canvases[lid] = canvas
        layers_out.append({
            "id": lid, "name": lname, "group": "Overworld",
            "image": f"assets/maps/{GAME_ID}/{lid}.png",
            "width": int(canvas.shape[1]), "height": int(canvas.shape[0]),
            "zones": [], "connectors": connectors,
        })
        print(f"Layer {lid}: {canvas.shape[1]}x{canvas.shape[0]}, {len(connectors)} inset blocks ({time.time() - t_ow:.1f}s)", flush=True)

    # Helper: convert (cname, tx, tz, obj_y) to pixel (layer, px, py) with exact 3D BDHC elevation
    def tile_to_px(cname, tx, tz, obj_y=0):
        p = map_placement.get(cname)
        if not p:
            return None
        if p["is_ow"]:
            gy, _ = renderer.get_tile_height(0, int(tx), int(tz), obj_y_raw=obj_y, default_y=BASE_Y_OVERWORLD)
            px = p["margin_x"] + (tx - p["x0"] * 32) * 16 + 8
            py = p["margin_y"] + (tz - p["y0"] * 32) * 16 + 8 - round(TILT * (gy - BASE_Y_OVERWORLD))
        else:
            mx_id = headers[cname]["matrixId"]
            gy, _ = renderer.get_tile_height(mx_id, int(tx), int(tz), obj_y_raw=obj_y, default_y=0.0)
            px = p["x"] + tx * 16 + 8 - p["ox"]
            py = p["y"] + tz * 16 + 8 - round(TILT * gy) - p["oy"]
        return p["layer"], int(px), int(py)

    # 7. Stamp overworld NPC / item-ball sprites onto the map canvases AND build all markers!
    markers = []
    seen_ids = set()

    def add_marker(m):
        mid = m["id"]
        if mid in seen_ids:
            k = 2
            while f"{mid}_{k}" in seen_ids:
                k += 1
            m["id"] = f"{mid}_{k}"
        seen_ids.add(m["id"])
        markers.append(m)

    def stamp_sprite(lid, px, py, spr_path):
        if not spr_path:
            return
        full = ROOT / spr_path
        if not full.exists():
            return
        canvas = ow_canvases[lid]
        im = np.array(Image.open(full).convert("RGBA"))
        sh, sw = im.shape[:2]
        x0 = px - sw // 2
        y0 = py - sh + 6  # feet sit on the tile
        cx0, cy0 = max(0, x0), max(0, y0)
        cx1, cy1 = min(canvas.shape[1], x0 + sw), min(canvas.shape[0], y0 + sh)
        if cx1 <= cx0 or cy1 <= cy0:
            return
        src = im[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0]
        dst = canvas[cy0:cy1, cx0:cx1]
        a = src[..., 3:4].astype(np.float32) / 255.0
        dst[..., :3] = (src[..., :3] * a + dst[..., :3] * (1.0 - a)).astype(np.uint8)

    # Track placed trainers & hidden items so border-shared entries don't duplicate
    placed_trainers = set()  # (cname, tid)
    seen_hidden_keys = set()  # (lid, std_num)

    SKIP_STAMP_SPRITES = {"SPRITE_SIGNPOST", "SPRITE_STOP"}

    for cname, p in map_placement.items():
        h = headers[cname]
        ev = events_by_map.get(cname, {})
        si = scr_info.get(cname, {})
        mname = h["name"]
        moved_scr0 = si.get("moved_scr0_ids", set())

        # Pre-filter overlapping objects on the exact same tile (e.g. Fuchsia Gym disguised vs revealed,
        # Radio Tower 5F Director vs Petrel, Rocket HQ B3F Giovanni vs Petrel, Pewter Latios vs Latias)
        # so we only stamp the cleanest primary sprite per tile.
        objs_list = ev.get("objects", [])
        tile_primary_oid = {}
        by_tile = defaultdict(list)
        for o in objs_list:
            by_tile[(o["x"], o["z"])].append(o)
        for tkey, tobs in by_tile.items():
            if len(tobs) == 1:
                tile_primary_oid[tkey] = tobs[0]["id"]
            else:
                def stamp_prio(o):
                    sp = o.get("spriteId", "")
                    fl = o.get("eventFlag", "")
                    if o.get("movement") == 53 or sp in SKIP_STAMP_SPRITES or o["id"] in moved_scr0:
                        return -10
                    if "RKANBU" in sp:
                        return 10  # Prefer Executive Petrel over Director/Giovanni disguise
                    if "REVEALED" in fl:
                        return 9   # Prefer actual Fuchsia Gym trainer over Janine disguise
                    if "DANCER" in sp:
                        return 8   # Prefer Kimono Girl Zuki on stage at (7,6)
                    if "std_trainer" in str(o.get("scriptId", "")):
                        return 7
                    return 5
                best = max(tobs, key=stamp_prio)
                tile_primary_oid[tkey] = best["id"]

        # 7a. Object events: itemballs, trainers, sprites
        for idx, o in enumerate(objs_list):
            pt = tile_to_px(cname, o["x"], o["z"], o.get("y", 0))
            if not pt:
                continue
            lid, px, py = pt
            sp_const = o.get("spriteId", "")
            spr_path = sprite_to_mmodel_path(meta, sp_const)
            sid_str = str(o.get("scriptId", ""))

            # Stamp visible NPC/itemball onto canvas (skip invisible hitboxes, debug barriers,
            # hidden MovePerson cutscene staging actors, and same-tile disguise duplicates)
            should_stamp = (
                bool(spr_path)
                and sp_const not in SKIP_STAMP_SPRITES
                and o.get("movement") != 53
                and o["id"] not in moved_scr0
                and tile_primary_oid.get((o["x"], o["z"])) == o["id"]
            )
            if should_stamp:
                stamp_sprite(lid, px, py, spr_path)

            # Item ball?
            if sid_str.startswith("std_itemball_"):
                std_num = meta["std_by_name"].get(sid_str)
                if std_num and std_num in meta["itemballs"]:
                    iid, qty = meta["itemballs"][std_num]
                    title, is_tm, icon, desc = format_item_marker_title(meta, iid, qty)
                    add_marker({
                        "id": f"{cname}:item:{idx}", "layer": lid,
                        "category": "tm" if is_tm else "item",
                        "title": title, "map": mname, "x": px, "y": py,
                        "icon": icon, "itemId": iid, "details": desc,
                    })
                    continue

            # Regular or double trainer object?
            tr_m = re.match(r"std_trainer(?:_2)?\((TRAINER_\w+)\)", sid_str)
            if tr_m:
                tid = meta["tr_by_const"].get(tr_m.group(1))
                if tid and tid in meta["trainers"]:
                    t = meta["trainers"][tid]
                    if t["party"]:
                        placed_trainers.add((cname, tid))
                        is_boss = t["classConst"] in BOSS_CLASSES
                        title = f"{t['className']} {t['name']}".strip() if t["name"] else t["className"]
                        tr_pic = f"{SPR_TR}{t['classId']}.png" if (ROOT / SPR_TR / f"{t['classId']}.png").exists() else ""
                        mk = {
                            "id": f"{cname}:trainer:{tid}", "layer": lid,
                            "category": "gym" if is_boss else "trainer",
                            "title": title, "map": mname, "x": px, "y": py,
                            "double": t["double"], "party": t["party"],
                        }
                        if spr_path:
                            mk["sprite"] = spr_path
                        if tr_pic:
                            mk["trainerPic"] = tr_pic
                        add_marker(mk)
                continue

        # 7b. Background events: hidden items (type == 2)
        for idx, b in enumerate(ev.get("bgs", [])):
            if b.get("type") != 2:
                continue
            if p["is_ow"]:
                # Skip border-duplicated hidden items owned by a neighboring overworld map chunk
                bcx, bcy = b["x"] // 32, b["z"] // 32
                if 0 <= bcx < mw and 0 <= bcy < mh:
                    owner_cname = map_const_by_id.get(mhdrs[bcy * mw + bcx])
                    if owner_cname and owner_cname != cname and owner_cname in map_placement:
                        continue
            pt = tile_to_px(cname, b["x"], b["z"], b.get("y", 0))
            if not pt:
                continue
            lid, px, py = pt
            sid_str = str(b.get("scriptId", ""))
            std_num = meta["std_by_name"].get(sid_str)
            if std_num and std_num in meta["hidden_items"]:
                if (lid, std_num) in seen_hidden_keys:
                    continue
                seen_hidden_keys.add((lid, std_num))
                iid, qty = meta["hidden_items"][std_num]
                title, is_tm, icon, desc = format_item_marker_title(meta, iid, qty, prefix="Hidden: ")
                add_marker({
                    "id": f"{cname}:hidden:{idx}", "layer": lid,
                    "category": "hidden_item", "title": title, "map": mname,
                    "x": px, "y": py, "icon": icon, "itemId": iid,
                    "details": f"Hidden item (use Dowsing MCHN). {desc}".strip(),
                })

        # 7c. Script-triggered Bosses / Trainers (Gym Leaders, E4, Champion, Red, Rivals, Rockets, Kimono Girls, MultiBattles)
        battle_events = si.get("battle_events", [])
        be_by_tid = {be["tid"]: be for be in battle_events}

        # Group Rival starter variants on the same map into a single tabbed marker!
        rival_tids = [be["tid"] for be in battle_events if be["tid"] in meta["trainers"]
                      and meta["trainers"][be["tid"]]["classConst"] in ("TRAINERCLASS_RIVAL", "TRAINERCLASS_PASSERBY")]
        if rival_tids:
            r_objs = [meta["trainers"][tid] for tid in rival_tids if meta["trainers"][tid]["party"]]
            if r_objs:
                order = {"Chikorita": 0, "Cyndaquil": 1, "Totodile": 2}
                level_groups = []
                for ro in sorted(r_objs, key=lambda x: max(m["level"] for m in x["party"])):
                    ace = max(m["level"] for m in ro["party"])
                    placed_g = False
                    for g in level_groups:
                        if abs(g[0] - ace) <= 4 and len(g[1]) < 3:
                            g[1].append(ro)
                            placed_g = True
                            break
                    if not placed_g:
                        level_groups.append((ace, [ro]))
                # Resolve exact Rival location:
                # Prefer non-hidden visible rival object (Burned Tower 1F, Mt. Moon),
                # else use the exact ambush coord trigger (Cherrygrove, Azalea, Goldenrod Tunnel B2F,
                # Victory Road 3F, Pokémon League Entrance)!
                first_be = be_by_tid.get(rival_tids[0], {})
                riv_coord = first_be.get("coord")
                riv_obj = next(
                    (o for o in objs_list if ("RIVEL" in o.get("spriteId", "") or "RIVAL" in o.get("spriteId", "")) and o["id"] not in moved_scr0),
                    None,
                )
                # For Victory Road 3F the ambush happens at the north exit coord (37,21)
                if riv_coord and (riv_obj is None or cname == "MAP_VICTORY_ROAD_3F"):
                    cx = riv_coord["x"] + riv_coord.get("w", 1) // 2
                    cz = riv_coord["z"] + riv_coord.get("h", 1) // 2
                    pt = tile_to_px(cname, cx, cz)
                elif riv_obj:
                    pt = tile_to_px(cname, riv_obj["x"], riv_obj["z"], riv_obj.get("y", 0))
                else:
                    pt = (p["layer"], p["x"] + p["w"] // 2, p["y"] + p["h"] // 2)
                for gi, (_, grp) in enumerate(level_groups):
                    grp.sort(key=lambda x: order.get(RIVAL_STARTER_PICK.get(next((m["species"] for m in x["party"] if m["species"] in RIVAL_STARTER_PICK), ""), ""), 9))
                    first = grp[0]
                    lid, px, py = pt
                    tr_pic = f"{SPR_TR}{first['classId']}.png" if (ROOT / SPR_TR / f"{first['classId']}.png").exists() else ""
                    title = "Rival Silver" if len(level_groups) == 1 else f"Rival Silver (Battle {gi + 1})"
                    mk = {
                        "id": f"{cname}:rival:{gi}", "layer": lid, "category": "gym",
                        "title": title, "map": mname, "x": px + gi * 18, "y": py,
                        "double": False, "party": first["party"],
                        "label": rival_pick_label(first["party"]),
                        "variants": [{"label": rival_pick_label(o["party"]), "party": o["party"], "double": False} for o in grp[1:]],
                        "details": "Story battle against your rival Silver. His team depends on the starter you chose.",
                        "sprite": f"{SPR_OW}58.png" if (ROOT / SPR_OW / "58.png").exists() else "",
                    }
                    if tr_pic:
                        mk["trainerPic"] = tr_pic
                    add_marker(mk)
                    for ro in grp:
                        placed_trainers.add((cname, ro["id"]))

        # MultiBattles (Team Rocket HQ B2F Ariana+Grunt with Lance; Dragon's Den Lance+Clair with Silver)
        for mi, me in enumerate(si.get("multi_events", [])):
            t1 = meta["trainers"].get(me["tid1"])
            t2 = meta["trainers"].get(me["tid2"])
            tp = meta["trainers"].get(me["partner"]) if me.get("partner") else None
            if not t1 or not t2 or not t1["party"] or not t2["party"]:
                continue
            placed_trainers.add((cname, t1["id"]))
            placed_trainers.add((cname, t2["id"]))
            n1 = f"{t1['className']} {t1['name']}".strip() if t1["name"] and t1["className"].lower() != t1["name"].lower() else t1["className"]
            n2 = f"{t2['className']} {t2['name']}".strip() if t2["name"] and t2["className"].lower() != t2["name"].lower() else t2["className"]
            coord = me.get("coord")
            if coord:
                cx = coord["x"] + coord.get("w", 1) // 2
                cz = coord["z"] + coord.get("h", 1) // 2
                lid, px, py = tile_to_px(cname, cx, cz)
            else:
                lid, px, py = p["layer"], p["x"] + p["w"] // 2, p["y"] + p["h"] // 2
            # Choose representative sprite & portrait for the primary boss
            spr_path = ""
            if "ARIANA" in t1["const"]:
                spr_path = sprite_to_mmodel_path(meta, "SPRITE_RKANBUW")
            elif "LANCE" in t1["const"]:
                spr_path = sprite_to_mmodel_path(meta, "SPRITE_WATARU")
            tr_pic = f"{SPR_TR}{t1['classId']}.png" if (ROOT / SPR_TR / f"{t1['classId']}.png").exists() else ""
            variants = [{"label": n2, "party": t2["party"], "double": True}]
            if tp and tp["party"]:
                p_lbl = f"Partner: {tp['name'] or tp['className']}"
                variants.append({"label": p_lbl, "party": tp["party"], "double": False, "note": "Your AI partner in this Multi Battle."})
            partner_txt = f" alongside partner {tp['name'] or tp['className']}" if tp else ""
            mk = {
                "id": f"{cname}:multi:{t1['id']}_{t2['id']}", "layer": lid, "category": "gym",
                "title": f"{n1} & {n2}", "map": mname, "x": px, "y": py,
                "double": True, "party": t1["party"], "label": n1, "variants": variants,
                "details": f"Multi Battle against {n1} and {n2}{partner_txt}.",
            }
            if spr_path:
                mk["sprite"] = spr_path
            if tr_pic:
                mk["trainerPic"] = tr_pic
            add_marker(mk)

        # Other script battles (Gym Leaders, E4, Lance, Red, Rocket Executives, Kimono Girls,
        # Fuchsia/Cinnabar Gym trainers, Elder Li, Kiyo, Route 34/24/25, Rocket HQ B1F, Fighting Dojo rematches)
        rematch_targets = set(GYM_REMATCH_MAP.values())
        is_dojo = cname == "MAP_SAFFRON_FIGHTING_DOJO"
        other_script_bes = [
            be for be in battle_events
            if (cname, be["tid"]) not in placed_trainers
            and be["tid"] in meta["trainers"]
            and (is_dojo or meta["trainers"][be["tid"]]["const"] not in rematch_targets)
        ]

        # Track Persian statue trap coords on Rocket HQ B1F so the 2 trap Grunts sit on distinct traps
        b1f_statue_coords = [
            (c["x"], c["z"]) for c in ev.get("coords", [])
            if str(c.get("scriptId", "")) in ("_EV_scr_seq_D35R0102_000 + 1", "_EV_scr_seq_D35R0102_005 + 1")
        ]
        b1f_trap_idx = 0
        sb_offset = 0

        for be in other_script_bes:
            tid = be["tid"]
            t = meta["trainers"][tid]
            if not t["party"]:
                continue
            placed_trainers.add((cname, tid))
            is_boss = t["classConst"] in BOSS_CLASSES
            title = f"{t['className']} {t['name']}".strip() if t["name"] else t["className"]
            if t["className"].lower() == t["name"].lower():
                title = t["className"]
            if is_dojo:
                title = f"{title} (Dojo Rematch)"
            if t["const"] == "TRAINER_ROCKET_BOSS_GIOVANNI":
                title = "Rocket Boss Giovanni (Celebi event)"

            npc_o = be.get("obj")
            move_pos = be.get("move_pos") or (si.get("move_targets", {}).get(npc_o["id"]) if npc_o else None)
            coord = be.get("coord")
            extra_details = ""

            # Special coordinate & sprite resolution from traced script data
            if cname == "MAP_TEAM_ROCKET_HEADQUARTERS_B1F" and t["const"] in ("TRAINER_TEAM_ROCKET_GRUNT_20", "TRAINER_TEAM_ROCKET_GRUNT_21"):
                # Persian statue security camera trap grunts
                if b1f_trap_idx < len(b1f_statue_coords):
                    tx, tz = b1f_statue_coords[b1f_trap_idx]
                    b1f_trap_idx += 1
                    lid, px, py = tile_to_px(cname, tx, tz)
                else:
                    lid, px, py = p["layer"], p["x"] + p["w"] // 2 + sb_offset * 16, p["y"] + p["h"] // 2
                    sb_offset += 1
                spr_path = sprite_to_mmodel_path(meta, "SPRITE_ROCKETM")
                extra_details = "Triggered by walking past the Persian security statues on B1F until you flip the hidden switch."
            elif npc_o and npc_o["id"] in moved_scr0 and move_pos:
                # Cutscene boss teleported into the room (e.g. Giovanni in Tohjo Falls Hidden Room -> (6,6))
                lid, px, py = tile_to_px(cname, move_pos[0], move_pos[1])
                spr_path = sprite_to_mmodel_path(meta, npc_o.get("spriteId", ""))
                if spr_path:
                    stamp_sprite(lid, px, py, spr_path)
            elif npc_o:
                tx, tz = npc_o["x"], npc_o["z"]
                # In Ecruteak Dance Theater both Rocket Grunt and Kimono Girl Zuki share stage tile (7,6);
                # place the Rocket Grunt 1 tile south at (7,7) so both markers are cleanly clickable!
                if cname == "MAP_ECRUTEAK_DANCE_THEATER" and t["const"] == "TRAINER_TEAM_ROCKET_GRUNT_26":
                    tz += 1
                lid, px, py = tile_to_px(cname, tx, tz, npc_o.get("y", 0))
                spr_path = sprite_to_mmodel_path(meta, npc_o.get("spriteId", ""))
            elif coord:
                cx = coord["x"] + coord.get("w", 1) // 2
                cz = coord["z"] + coord.get("h", 1) // 2
                lid, px, py = tile_to_px(cname, cx, cz)
                # For Lance in Lance's Room, check if wataru object exists
                if "LANCE" in t["const"]:
                    wo = next((o for o in objs_list if o.get("spriteId") == "SPRITE_WATARU"), None)
                    if wo:
                        lid, px, py = tile_to_px(cname, wo["x"], wo["z"], wo.get("y", 0))
                        spr_path = sprite_to_mmodel_path(meta, "SPRITE_WATARU")
                    else:
                        spr_path = sprite_to_mmodel_path(meta, "SPRITE_WATARU")
                else:
                    spr_path = ""
            else:
                lid, px, py = p["layer"], p["x"] + p["w"] // 2 + sb_offset * 16, p["y"] + p["h"] // 2
                spr_path = ""
                sb_offset += 1

            # Helpful flavor details for disguised / special script trainers
            if cname == "MAP_FUCHSIA_GYM" and not is_boss:
                extra_details = "Disguised as Leader Janine inside Fuchsia Gym."
            elif cname == "MAP_GOLDENROD_RADIO_TOWER_5F" and t["const"] == "TRAINER_EXECUTIVE_PETREL_PETREL":
                extra_details = "Disguised as the Radio Tower Director in his 5F office."
            elif cname == "MAP_TEAM_ROCKET_HEADQUARTERS_B3F" and t["const"] == "TRAINER_EXECUTIVE_PETREL_PETREL_2":
                extra_details = "Disguised as Giovanni in the B3F Executive office; defeating him reveals the password."
            elif cname == "MAP_ROUTE_34" and t["const"] == "TRAINER_ACE_TRAINER_F_JENN":
                continue
            elif cname == "MAP_ROUTE_34" and t["const"] == "TRAINER_ACE_TRAINER_F_IRENE":
                jenn_id = meta["tr_by_const"].get("TRAINER_ACE_TRAINER_F_JENN")
                jenn = meta["trainers"].get(jenn_id) if jenn_id else None
                if jenn and jenn["party"]:
                    title = "Ace Trainers Irene & Jenn"
                    t = {**t, "double": True, "party": t["party"] + jenn["party"]}
                    j_obj = next((o for o in objs_list if o["id"] == be_by_tid.get(jenn_id, {}).get("obj")), None)
                    if j_obj:
                        jpt = tile_to_px(cname, j_obj["x"], j_obj["z"], j_obj.get("y", 0))
                        if jpt:
                            px = round((px + jpt[1]) / 2)
                            py = round((py + jpt[2]) / 2)
                extra_details = "Double Battle against Ace Trainer Irene and Ace Trainer Jenn when passing south of Ilex Forest Gatehouse with 2+ Pokémon (fought solo if you only have 1 Pokémon)."
            elif is_dojo:
                extra_details = "Post-game Fighting Dojo rematch after obtaining this Gym Leader's Pokégear phone number and calling during their rematch window."

            tr_pic = f"{SPR_TR}{t['classId']}.png" if (ROOT / SPR_TR / f"{t['classId']}.png").exists() else ""
            mk = {
                "id": f"{cname}:boss:{tid}", "layer": lid,
                "category": "gym" if is_boss else "trainer",
                "title": title, "map": mname, "x": px, "y": py,
                "double": t["double"], "party": t["party"],
            }
            if extra_details:
                mk["details"] = extra_details
            if spr_path:
                mk["sprite"] = spr_path
            if tr_pic:
                mk["trainerPic"] = tr_pic
            # Attach Rematch tab if Gym Leader / Elite Four / Champion (on their home map)!
            rem_const = None if is_dojo else GYM_REMATCH_MAP.get(t["const"])
            if rem_const:
                rem_id = meta["tr_by_const"].get(rem_const)
                if rem_id and rem_id in meta["trainers"] and meta["trainers"][rem_id]["party"]:
                    rt = meta["trainers"][rem_id]
                    note = ("Fighting Dojo rematch (Saffron City) after getting their Pokégear phone number in the post-game."
                            if "LEADER_" in t["const"]
                            else "Post-game Pokémon League rematch after earning all 16 Gym Badges.")
                    mk["label"] = "First battle"
                    mk["rematches"] = [{"label": "Rematch", "party": rt["party"], "double": rt["double"], "note": note}]
            add_marker(mk)

        # 7d. Script-triggered Static Wild Battles (Gyarados, Snorlax, Suicune, Lapras, Mewtwo, Birds, Electrodes, etc.)
        # Skip Ho-Oh / Lugia / Sudowoodo since they have curated version-aware markers with Lv.45/70 notes
        seen_wild_keys = set()
        for wi, we in enumerate(si.get("wild_events", [])):
            sid, lv, is_shiny = we["sid"], we["lv"], we["shiny"]
            sp_nm = meta["sp_by_id"].get(sid)
            if not sp_nm or sp_nm in ("Ho-Oh", "Lugia", "Sudowoodo"):
                continue
            sp_o = we.get("obj")
            # Deduplicate by (species, level, obj_id) so distinct static Electrodes each get their own marker!
            wkey = (sp_nm, lv, sp_o["id"] if sp_o else None)
            if wkey in seen_wild_keys:
                continue
            seen_wild_keys.add(wkey)
            if sp_o:
                lid, px, py = tile_to_px(cname, sp_o["x"], sp_o["z"], sp_o.get("y", 0))
            else:
                sp_o_fb = next((o for o in objs_list if norm(sp_nm) in norm(o.get("spriteId", "") + o.get("id", ""))), None)
                if sp_o_fb:
                    lid, px, py = tile_to_px(cname, sp_o_fb["x"], sp_o_fb["z"], sp_o_fb.get("y", 0))
                else:
                    lid, px, py = p["layer"], p["x"] + p["w"] // 2 + wi * 16, p["y"] + p["h"] // 2
            shiny_tag = "Shiny " if is_shiny else ""
            ver_note = ""
            if sp_nm == "Kyogre":
                ver_note = " (HeartGold only — Embedded Tower with Blue Orb)"
            elif sp_nm == "Groudon":
                ver_note = " (SoulSilver only — Embedded Tower with Red Orb)"
            elif sp_nm == "Rayquaza":
                ver_note = " (Embedded Tower with Jade Orb, after showing both Kyogre & Groudon to Prof. Oak)"
            elif sp_nm == "Lapras":
                ver_note = " (Fridays only, requires Surf)"
            elif sp_nm == "Snorlax" and cname == "MAP_ROUTE_12":
                ver_note = " (respawns here after Elite Four if defeated on Route 11)"
            elif sp_nm == "Suicune" and cname == "MAP_BURNED_TOWER_B1F":
                ver_note = " (respawns here after Elite Four if defeated on Route 25)"
            add_marker({
                "id": f"{cname}:wild:{sid}:{wi}", "layer": lid, "category": "pokemon",
                "species": sp_nm,
                "title": f"Static: {shiny_tag}{sp_nm} (Lv. {lv}){ver_note}",
                "map": mname, "x": px, "y": py,
                "details": f"Static encounter with a Lv. {lv} {shiny_tag}{sp_nm}.{ver_note}",
            })

        # 7e. Shops inside Dept Stores / special marts
        if si.get("marts"):
            shop_items = []
            for midx in si["marts"]:
                if 0 <= midx < len(meta["special_marts"]):
                    shop_items.extend((iid, "") for iid in meta["special_marts"][midx])
            shop_list = make_shop_items(meta, shop_items)
            if shop_list:
                mart_objs = si.get("mart_objs", {})
                clk = next((mart_objs[midx] for midx in si["marts"] if midx in mart_objs), None)
                if clk is None:
                    clk = next((o for o in objs_list if "SHOP" in o.get("spriteId", "") or "CLERK" in o.get("id", "").upper()), None)
                if clk is None and len(objs_list) == 1:
                    clk = objs_list[0]
                lid, px, py = tile_to_px(cname, clk["x"], clk["z"], clk.get("y", 0)) if clk else (p["layer"], p["x"] + p["w"] // 2, p["y"] + p["h"] // 2)
                stitle = mname if mname.endswith("Shop") else f"{mname} Shop"
                add_marker({
                    "id": f"{cname}:shop", "layer": lid, "category": "npc", "sub": "Poké Mart",
                    "title": stitle, "map": mname, "x": px, "y": py,
                    "shop": shop_list, "details": f"Sells {len(shop_list)} items.",
                    "sprite": f"{SPR_OW}23.png" if (ROOT / SPR_OW / "23.png").exists() else "",
                })

    # 7f. Collapsed overworld Poké Marts & Pokémon Centers (place right on overworld door!)
    for ow_c, p in map_placement.items():
        if not p["is_ow"]:
            continue
        ev = events_by_map.get(ow_c, {})
        seen_doors = set()
        for w in ev.get("warps", []):
            dst = w.get("header", "")
            if not COLLAPSE_INTERIOR_RE.match(dst) or dst in seen_doors:
                continue
            seen_doors.add(dst)
            pt = tile_to_px(ow_c, w["x"], w["z"], w.get("y", 0))
            if not pt:
                continue
            lid, px, py = pt
            if dst.endswith("_POKEMART"):
                dst_si = scr_info.get(dst, {})
                items_list = list(meta["badge_mart"])
                for midx in dst_si.get("marts", []):
                    if 0 <= midx < len(meta["special_marts"]):
                        items_list.extend((iid, " · specialty") for iid in meta["special_marts"][midx])
                shop_list = make_shop_items(meta, items_list)
                add_marker({
                    "id": f"{ow_c}:mart:{dst}", "layer": lid, "category": "npc", "sub": "Poké Mart",
                    "title": f"{headers[ow_c]['name']} Poké Mart", "map": headers[ow_c]["name"],
                    "x": px, "y": py, "shop": shop_list,
                    "details": f"Standard badge-tiered Poké Mart ({len(shop_list)} items total as you collect badges).",
                    "sprite": f"{SPR_OW}23.png" if (ROOT / SPR_OW / "23.png").exists() else "",
                })
            elif dst.endswith("_POKECENTER_1F"):
                pc_details = "Heal your Pokémon and access the PC."
                if ow_c == "MAP_OLIVINE":
                    pc_details += " Also features an optional trainer battle inside against Beauty Charlotte (Lv. 16 Bellossom)."
                add_marker({
                    "id": f"{ow_c}:pc:{dst}", "layer": lid, "category": "npc", "sub": "Pokémon Center",
                    "title": f"{headers[ow_c]['name']} Pokémon Center", "map": headers[ow_c]["name"],
                    "x": px, "y": py,
                    "details": pc_details,
                    "sprite": f"{SPR_OW}24.png" if (ROOT / SPR_OW / "24.png").exists() else "",
                })

    # 7g. Curated static/gift/HM/tutor markers (exact global/local tile coords with BDHC elevation)
    def find_obj_at(cname, tx, tz):
        ev = events_by_map.get(cname, {})
        for o in ev.get("objects", []):
            if o["x"] == tx and o["z"] == tz and o.get("spriteId") not in ("SPRITE_STOP", "SPRITE_SIGNPOST"):
                return o
        # Nearby within 1 tile fallback (e.g. offset trade marker next to Gym Leader)
        for o in ev.get("objects", []):
            if abs(o["x"] - tx) <= 1 and abs(o["z"] - tz) <= 1 and o.get("spriteId") not in ("SPRITE_STOP", "SPRITE_SIGNPOST"):
                return o
        return None

    for ci, (cname, cat, title, species, tx, tz, details) in enumerate(CURATED_MARKERS):
        p = map_placement.get(cname)
        if not p:
            continue
        near_obj = find_obj_at(cname, tx, tz)
        pt = tile_to_px(cname, tx, tz, near_obj.get("y", 0) if near_obj else 0)
        if not pt:
            continue
        lid, px, py = pt
        if not p["is_ow"]:
            # Clamp inside inset box so marker is always neatly inside the room
            px = max(p["x"] + 16, min(p["x"] + p["w"] - 16, px))
            py = max(p["y"] + 16, min(p["y"] + p["h"] - 16, py))
        mk = {
            "id": f"{cname}:curated:{ci}", "layer": lid, "category": cat,
            "title": title, "map": headers[cname]["name"], "x": int(px), "y": int(py),
            "details": details,
        }
        if near_obj and cat == "npc":
            spr = sprite_to_mmodel_path(meta, near_obj.get("spriteId", ""))
            if spr:
                mk["sprite"] = spr
        if species:
            mk["species"] = species
            if title.startswith("Roaming: Lati"):
                mk["availableFrom"] = "hp04"
            if "postgame after Red" in title:
                mk["availableFrom"] = "hp14"
            elif "Embedded Tower" in title:
                mk["availableFrom"] = "hp16"
            elif "after Falkner" in title:
                mk["availableFrom"] = "h05"
            elif "after meeting Bill" in title:
                mk["availableFrom"] = "h15"
        if cat == "tm":
            tm_m = re.search(r"(TM|HM)(\d\d)", title)
            if tm_m:
                mk["icon"] = f"assets/sprites/items/{tm_m.group(1).lower()}{tm_m.group(2)}.png"
        elif cat == "npc" and (title.startswith("Gift: ") or ": Gift " in title):
            mk["giftNpc"] = True
            gift_raw = title.split(": Gift ", 1)[1] if ": Gift " in title else title[len("Gift: "):]
            gift_item = re.sub(r"\s*\([^)]*\)\s*$", "", gift_raw).strip()
            gift_slug = slug(gift_item)
            gift_slug = GIFT_ICONS.get(gift_item, gift_slug)
            if gift_slug and (ROOT / "assets" / "sprites" / "items" / f"{gift_slug}.png").exists():
                mk["icon"] = f"assets/sprites/items/{gift_slug}.png"
        elif cat == "npc" and title == "Move Tutor: Headbutt":
            mk["sub"] = "Move Tutor"
            mk["tutorMoves"] = [{"move": "Headbutt", "cost": "Free"}]
        add_marker(mk)

    # 7g2. Important People: In-Game Trades, Move Tutors, Services & Prize Exchanges
    def _prize_item(item_const, price_text, extra_tag=""):
        iid = meta["item_by_const"].get(item_const, 0)
        if not iid or iid >= len(meta["item_names"]):
            return None
        nm = meta["item_names"][iid]
        if nm in meta["tm_moves"]:
            disp = f"{nm} ({meta['tm_moves'][nm]}){extra_tag}"
            ico = f"assets/sprites/items/{nm.lower()}.png"
        else:
            disp = f"{nm}{extra_tag}"
            ico = f"assets/sprites/items/{slug(nm)}.png"
        return {"name": disp, "priceText": price_text, "icon": ico}

    def _prize_mon(species_nm, price_text, extra_tag=""):
        sid = next((k for k, v in meta["sp_by_id"].items() if v == species_nm), None)
        ico = f"assets/sprites/pokemon/icons/{sid}.png" if sid else ""
        return {"name": f"{species_nm} (Lv. 15){extra_tag}", "priceText": price_text, "icon": ico, "species": species_nm}

    HGSS_SHOP_PRESETS = {
        "vending": make_shop_items(meta, [
            (meta["item_by_const"]["ITEM_FRESH_WATER"], ""),
            (meta["item_by_const"]["ITEM_SODA_POP"], ""),
            (meta["item_by_const"]["ITEM_LEMONADE"], ""),
        ]),
        "moomoo": make_shop_items(meta, [
            (meta["item_by_const"]["ITEM_MOOMOO_MILK"], ""),
        ]),
        "bargain": [x for x in [
            _prize_item("ITEM_NUGGET", "₽4,500"),
            _prize_item("ITEM_PEARL", "₽650"),
            _prize_item("ITEM_BIG_PEARL", "₽3,500"),
            _prize_item("ITEM_STARDUST", "₽900"),
            _prize_item("ITEM_STAR_PIECE", "₽4,600"),
        ] if x],
        "goldenrod_gc": [x for x in [
            _prize_mon("Abra", "200 Coins"),
            _prize_mon("Ekans", "700 Coins", " · SoulSilver"),
            _prize_mon("Sandshrew", "700 Coins", " · HeartGold"),
            _prize_mon("Dratini", "2,100 Coins"),
            _prize_item("ITEM_SILK_SCARF", "1,000 Coins"),
            _prize_item("ITEM_WIDE_LENS", "1,000 Coins"),
            _prize_item("ITEM_ZOOM_LENS", "1,000 Coins"),
            _prize_item("ITEM_METRONOME", "1,000 Coins"),
            _prize_item("ITEM_TM90", "2,000 Coins"),
            _prize_item("ITEM_TM75", "4,000 Coins"),
            _prize_item("ITEM_TM44", "6,000 Coins"),
            _prize_item("ITEM_TM35", "10,000 Coins"),
            _prize_item("ITEM_TM13", "10,000 Coins"),
            _prize_item("ITEM_TM24", "10,000 Coins"),
        ] if x],
        "celadon_gc": [x for x in [
            _prize_mon("Mr. Mime", "3,333 Coins"),
            _prize_mon("Eevee", "6,666 Coins"),
            _prize_mon("Porygon", "9,999 Coins"),
            _prize_item("ITEM_SILK_SCARF", "1,000 Coins"),
            _prize_item("ITEM_WIDE_LENS", "1,000 Coins"),
            _prize_item("ITEM_ZOOM_LENS", "1,000 Coins"),
            _prize_item("ITEM_METRONOME", "1,000 Coins"),
            _prize_item("ITEM_TM58", "2,000 Coins"),
            _prize_item("ITEM_TM32", "4,000 Coins"),
            _prize_item("ITEM_TM10", "6,000 Coins"),
            _prize_item("ITEM_TM29", "10,000 Coins"),
            _prize_item("ITEM_TM74", "10,000 Coins"),
            _prize_item("ITEM_TM68", "15,000 Coins"),
        ] if x],
        "bf_items": [x for x in [
            _prize_item("ITEM_PROTEIN", "1 BP"), _prize_item("ITEM_CALCIUM", "1 BP"),
            _prize_item("ITEM_IRON", "1 BP"), _prize_item("ITEM_ZINC", "1 BP"),
            _prize_item("ITEM_CARBOS", "1 BP"), _prize_item("ITEM_HP_UP", "1 BP"),
            _prize_item("ITEM_POWER_BRACER", "16 BP"), _prize_item("ITEM_POWER_BELT", "16 BP"),
            _prize_item("ITEM_POWER_LENS", "16 BP"), _prize_item("ITEM_POWER_BAND", "16 BP"),
            _prize_item("ITEM_POWER_ANKLET", "16 BP"), _prize_item("ITEM_POWER_WEIGHT", "16 BP"),
            _prize_item("ITEM_TOXIC_ORB", "16 BP"), _prize_item("ITEM_FLAME_ORB", "16 BP"),
            _prize_item("ITEM_WHITE_HERB", "32 BP"), _prize_item("ITEM_POWER_HERB", "32 BP"),
            _prize_item("ITEM_RARE_CANDY", "48 BP"), _prize_item("ITEM_BRIGHTPOWDER", "48 BP"),
            _prize_item("ITEM_FOCUS_BAND", "48 BP"), _prize_item("ITEM_FOCUS_SASH", "48 BP"),
            _prize_item("ITEM_CHOICE_BAND", "48 BP"), _prize_item("ITEM_CHOICE_SCARF", "48 BP"),
            _prize_item("ITEM_SCOPE_LENS", "48 BP"), _prize_item("ITEM_MUSCLE_BAND", "48 BP"),
            _prize_item("ITEM_RAZOR_CLAW", "48 BP"), _prize_item("ITEM_RAZOR_FANG", "48 BP"),
        ] if x],
        "bf_tms": [x for x in [
            _prize_item("ITEM_TM06", "32 BP"), _prize_item("ITEM_TM73", "32 BP"),
            _prize_item("ITEM_TM61", "32 BP"), _prize_item("ITEM_TM45", "32 BP"),
            _prize_item("ITEM_TM40", "40 BP"), _prize_item("ITEM_TM31", "40 BP"),
            _prize_item("ITEM_TM89", "40 BP"), _prize_item("ITEM_TM08", "48 BP"),
            _prize_item("ITEM_TM04", "48 BP"), _prize_item("ITEM_TM81", "64 BP"),
            _prize_item("ITEM_TM30", "64 BP"), _prize_item("ITEM_TM53", "64 BP"),
            _prize_item("ITEM_TM71", "80 BP"), _prize_item("ITEM_TM26", "80 BP"),
            _prize_item("ITEM_TM36", "80 BP"), _prize_item("ITEM_TM59", "80 BP"),
        ] if x],
    }

    for ni, spec in enumerate(HGSS_IMPORTANT_NPCS):
        cname = spec["map"]
        p = map_placement.get(cname)
        if not p:
            continue
        tx, tz = spec["tx"], spec["tz"]
        near_obj = find_obj_at(cname, tx, tz)
        pt = tile_to_px(cname, tx, tz, near_obj.get("y", 0) if near_obj else 0)
        if not pt:
            continue
        lid, px, py = pt
        if not p["is_ow"]:
            px = max(p["x"] + 16, min(p["x"] + p["w"] - 16, px))
            py = max(p["y"] + 16, min(p["y"] + p["h"] - 16, py))
        mk = {
            "id": f"{cname}:npc_imp:{ni}",
            "layer": lid,
            "category": "npc",
            "map": headers[cname]["name"],
            "x": int(px),
            "y": int(py),
            "details": spec["details"],
        }
        if spec.get("sub"):
            mk["sub"] = spec["sub"]
        if spec.get("gives"):
            mk["gives"] = spec["gives"]
        if spec.get("availableFrom"):
            mk["availableFrom"] = spec["availableFrom"]
        if near_obj:
            spr = sprite_to_mmodel_path(meta, near_obj.get("spriteId", ""))
            if spr:
                mk["sprite"] = spr

        # Trade NPC decoded directly from ROM tradelist.narc
        if "trade_id" in spec:
            tr_base = dict(meta["npc_trades"].get(spec["trade_id"], {}))
            if spec.get("trade_extra"):
                tr_base.update(spec["trade_extra"])
            mk["sub"] = "In-Game Trade"
            mk["trade"] = {
                "give": tr_base.get("give", ""),
                "receive": tr_base.get("receive", ""),
                "nickname": tr_base.get("nickname", ""),
                "item": tr_base.get("item", ""),
                "nature": tr_base.get("nature", ""),
                "ot": tr_base.get("ot", ""),
                **({"giveNote": tr_base["giveNote"]} if tr_base.get("giveNote") else {}),
                **({"note": tr_base["note"]} if tr_base.get("note") else {}),
            }
            pref = spec.get("title_prefix", "")
            nick_str = f' ("{mk["trade"]["nickname"]}")' if mk["trade"]["nickname"] else ""
            mk["title"] = f"{pref}Trade: {mk['trade']['give']} → {mk['trade']['receive']}{nick_str}"
        else:
            mk["title"] = spec["title"]

        if spec.get("tutor_key"):
            mk["tutorMoves"] = meta["move_tutors"].get(spec["tutor_key"], [])
        elif spec.get("tutor_moves"):
            mk["tutorMoves"] = spec["tutor_moves"]

        if spec.get("shop_preset"):
            mk["shop"] = HGSS_SHOP_PRESETS.get(spec["shop_preset"], [])

        add_marker(mk)

    # 7h. Entrances (warp markers from overworld -> inset, tracing through omitted empty entry rooms,
    # and cross-layer Johto <-> Kanto jumps!)
    def resolve_inset_target(start_dst):
        """Follow warps up to 4 hops through omitted empty indoor rooms (never crossing another overworld map)."""
        if start_dst in map_placement and not map_placement[start_dst]["is_ow"]:
            return start_dst
        if start_dst in ow_cells or COLLAPSE_INTERIOR_RE.match(start_dst) or EXCLUDE_MAP_RE.match(start_dst):
            return None
        visited = {start_dst}
        frontier = [start_dst]
        for _ in range(4):
            nxt = []
            hits = []
            for cur in frontier:
                for dst2, _, _ in warps_out.get(cur, []):
                    if dst2 in visited or dst2 in ow_cells or COLLAPSE_INTERIOR_RE.match(dst2) or EXCLUDE_MAP_RE.match(dst2):
                        continue
                    visited.add(dst2)
                    if dst2 in map_placement and not map_placement[dst2]["is_ow"]:
                        hits.append(dst2)
                    else:
                        nxt.append(dst2)
            if hits:
                hits.sort()
                return hits[0]
            frontier = nxt
            if not frontier:
                break
        return None

    seen_ent = set()
    for ow_c, p in map_placement.items():
        if not p["is_ow"]:
            continue
        ev = events_by_map.get(ow_c, {})
        for wi, w in enumerate(ev.get("warps", [])):
            raw_dst = w.get("header", "")
            dst = resolve_inset_target(raw_dst)
            if not dst:
                continue
            key = (ow_c, dst)
            if key in seen_ent:
                continue
            seen_ent.add(key)
            pt = tile_to_px(ow_c, w["x"], w["z"], w.get("y", 0))
            if not pt:
                continue
            lid, px, py = pt
            dp = map_placement[dst]
            add_marker({
                "id": f"{ow_c}:warp:{dst}", "layer": lid, "category": "location",
                "sub": "Entrance", "title": f"Entrance: {headers[dst]['name']}",
                "map": headers[ow_c]["name"], "x": px, "y": py,
                "targetPoint": {"layer": dp["layer"], "x": dp["x"] + dp["w"] // 2, "y": dp["y"] + dp["h"] // 2, "name": headers[dst]["name"]},
                "details": f"Placed nearby outside the overworld. Click below to pan straight to {headers[dst]['name']}.",
            })

    # Cross-layer entrances (New Bark <-> Route 27, Olivine <-> Vermilion S.S. Aqua, Goldenrod <-> Saffron Magnet Train)
    cross_links = [
        ("MAP_NEW_BARK", "MAP_ROUTE_27", "East to Route 27 (Kanto / Indigo Plateau)", "West to New Bark Town (Johto)"),
        ("MAP_OLIVINE", "MAP_VERMILION", "S.S. Aqua to Vermilion City (Kanto)", "S.S. Aqua to Olivine City (Johto)"),
        ("MAP_GOLDENROD", "MAP_SAFFRON", "Magnet Train to Saffron City (Kanto)", "Magnet Train to Goldenrod City (Johto)"),
    ]
    for a_c, b_c, a_lbl, b_lbl in cross_links:
        pa, pb = map_placement.get(a_c), map_placement.get(b_c)
        if pa and pb:
            ax, ay = pa["x"] + pa["w"] - 48, pa["y"] + pa["h"] // 2
            bx, by = pb["x"] + 48, pb["y"] + pb["h"] // 2
            add_marker({
                "id": f"{a_c}:cross:{b_c}", "layer": pa["layer"], "category": "location",
                "sub": "Region Travel", "title": a_lbl, "map": headers[a_c]["name"], "x": ax, "y": ay,
                "targetPoint": {"layer": pb["layer"], "x": bx, "y": by, "name": headers[b_c]["name"]},
                "details": f"Switch to the {pb['layer'].title()} map at {headers[b_c]['name']}.",
            })
            add_marker({
                "id": f"{b_c}:cross:{a_c}", "layer": pb["layer"], "category": "location",
                "sub": "Region Travel", "title": b_lbl, "map": headers[b_c]["name"], "x": bx, "y": by,
                "targetPoint": {"layer": pa["layer"], "x": ax, "y": ay, "name": headers[a_c]["name"]},
                "details": f"Switch to the {pa['layer'].title()} map at {headers[a_c]['name']}.",
            })

    # 8. Populate layer zones (overworld + insets) with encounters!
    layer_by_id = {L["id"]: L for L in layers_out}
    for cname, p in map_placement.items():
        h = headers[cname]
        enc = enc_by_map.get(cname)
        z = {
            "id": cname,
            "name": h["name"],
            "x": int(p["x"]), "y": int(p["y"]), "w": int(p["w"]), "h": int(p["h"]),
            "hasEncounters": bool(enc),
        }
        if not p["is_ow"]:
            z["inset"] = True
        if enc:
            z["encounters"] = enc
        layer_by_id[p["layer"]]["zones"].append(z)

    # 9. Quick Jumps for all major cities/landmarks in Johto & Kanto
    qj_order = [
        "MAP_NEW_BARK", "MAP_CHERRYGROVE", "MAP_VIOLET", "MAP_AZALEA", "MAP_GOLDENROD",
        "MAP_ECRUTEAK", "MAP_OLIVINE", "MAP_CIANWOOD", "MAP_MAHOGANY", "MAP_LAKE_OF_RAGE",
        "MAP_BLACKTHORN", "MAP_INDIGO_PLATEAU", "MAP_PALLET", "MAP_VIRIDIAN", "MAP_PEWTER",
        "MAP_CERULEAN", "MAP_VERMILION", "MAP_LAVENDER", "MAP_CELADON", "MAP_FUCHSIA",
        "MAP_SAFFRON", "MAP_CINNABAR", "MAP_MOUNT_SILVER",
    ]
    quick_jumps = []
    for cname in qj_order:
        p = map_placement.get(cname)
        if p:
            quick_jumps.append({
                "name": headers[cname]["name"], "layer": p["layer"],
                "x": int(p["x"] + p["w"] // 2), "y": int(p["y"] + p["h"] // 2),
            })

    # 10. Save full map PNGs (RGB for smaller size & fast tiling)
    OUT_MAPS.mkdir(parents=True, exist_ok=True)
    for lid, canvas in ow_canvases.items():
        out_png = OUT_MAPS / f"{lid}.png"
        Image.fromarray(canvas[..., :3]).save(out_png, optimize=False)
        print(f"Saved {out_png} ({out_png.stat().st_size // 1024} KB)", flush=True)

    # 11. Write assets/data/hgss/map.js
    map_data = {
        "meta": {
            "id": GAME_ID,
            "game": "Pokémon HeartGold & SoulSilver",
            "short": "HGSS",
            "region": "Johto & Kanto",
            "source": "Pokémon HeartGold (USA) ROM + pret/pokeheartgold",
            "generatedAt": time.strftime("%Y-%m-%d %H:%M:%S"),
            "versions": ["HG", "SS"],
            "totalLayers": len(layers_out),
            "totalMarkers": len(markers),
            "spriteBase": "assets/sprites/hgss/",
        },
        "speciesTypes": {p["name"]: p["types"] for p in meta["dex"]["species"]},
        "layers": layers_out,
        "quickJumps": quick_jumps,
        "markers": markers,
    }
    OUT_DATA.mkdir(parents=True, exist_ok=True)
    out_js = OUT_DATA / "map.js"
    with open(out_js, "w", encoding="utf-8") as f:
        f.write('window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["hgss"] = window.GAME_DATA["hgss"] || {};\n')
        f.write('window.GAME_DATA["hgss"].map = ')
        json.dump(map_data, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    # Summary stats
    by_cat = defaultdict(int)
    for m in markers:
        by_cat[m["category"]] += 1
    enc_zones = sum(1 for L in layers_out for z in L["zones"] if z.get("hasEncounters"))
    print(f"Wrote {out_js}: {len(markers)} markers ({dict(by_cat)}), {sum(len(L['zones']) for L in layers_out)} zones ({enc_zones} with encounters) in {time.time() - t0:.1f}s", flush=True)


if __name__ == "__main__":
    main()
