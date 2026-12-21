#!/usr/bin/env python3
"""Build Pokémon: Let's Go, Pikachu! & Let's Go, Eevee! maps, markers, and encounters
directly from the unpacked Switch RomFS.

Outputs:
  assets/maps/lgpe/kanto.png
  assets/maps/lgpe/dungeons.png
  assets/data/lgpe/map.js
"""

import json
import math
import os
import re
import struct
import sys
import time
from collections import defaultdict
from pathlib import Path

import lz4.block
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
ROMFS = ROOT / ".repo" / "lgpe" / "romfs" / "bin"
OUT_DATA = ROOT / "assets" / "data" / "lgpe"
OUT_MAPS = ROOT / "assets" / "maps" / "lgpe"

sys.path.insert(0, str(HERE))
from render_engine import (  # noqa: E402
    LgpeRenderer, AREA_OFFSETS, TILT, read_gfpak,
)
from extract_sprites import read_text_file  # noqa: E402

GAME_ID = "lgpe"
SCALE_OW = 0.22
SCALE_DUNGEON = 0.20

# Human-readable zone names for overworld & dungeon zones
ZONE_NAMES = {
    "town001": "Pallet Town",
    "town002": "Viridian City",
    "town003": "Pewter City",
    "town004": "Cerulean City",
    "town005": "Lavender Town",
    "town006": "Vermilion City",
    "town007": "Celadon City",
    "town008": "Fuchsia City",
    "town009": "Cinnabar Island",
    "town010": "Indigo Plateau",
    "town011": "Saffron City",
    "road001": "Route 1",
    "road002_1": "Route 2 (South)",
    "road002_2": "Route 2 (North)",
    "road003": "Route 3",
    "road004_1": "Route 4 (West)",
    "road004_2": "Route 4 (East)",
    "road005": "Route 5",
    "road006": "Route 6",
    "road007": "Route 7",
    "road008": "Route 8",
    "road009": "Route 9",
    "road010_1": "Route 10 (South)",
    "road010_2": "Route 10 (North)",
    "road011_1": "Route 11 (West)",
    "road011_2": "Route 11 (East)",
    "road012": "Route 12 (North)",
    "road012_2": "Route 12 (Mid)",
    "road012_3": "Route 12 (South)",
    "road013": "Route 13",
    "road014": "Route 14",
    "road015_1": "Route 15 (East)",
    "road015_2": "Route 15 (West)",
    "road016_1": "Route 16 (West)",
    "road016_2": "Route 16 (East)",
    "road017": "Route 17 (Pokémon Road)",
    "road018_1": "Route 18 (West)",
    "road018_2": "Route 18 (East)",
    "road019": "Route 19",
    "road020": "Route 20 (East)",
    "road020_2": "Route 20 (West)",
    "road021": "Route 21",
    "road022": "Route 22",
    "road023": "Route 23 (South)",
    "road023_2": "Route 23 (North)",
    "road024": "Route 24 (Nugget Bridge)",
    "road025": "Route 25",
    "t006r0301": "Vermilion Harbor (S.S. Anne Pier)",
    # Dungeons & Gyms
    "forest001": "Viridian Forest",
    "r004d0101": "Mt. Moon 1F",
    "r004d0102": "Mt. Moon B1F",
    "r004d0103": "Mt. Moon B2F",
    "r011d0101": "Diglett's Cave",
    "r011d0102": "Diglett's Cave (Route 2 Exit)",
    "r011d0103": "Diglett's Cave (Route 11 Exit)",
    "r010d0101": "Rock Tunnel 1F",
    "r010d0102": "Rock Tunnel B1F",
    "r010r0101": "Power Plant",
    "r020d0101": "Seafoam Islands 1F",
    "r020d0102": "Seafoam Islands B1F",
    "r020d0103": "Seafoam Islands B2F",
    "r020d0104_1": "Seafoam Islands B3F (West)",
    "r020d0104_2": "Seafoam Islands B3F (East)",
    "r020d0105_1": "Seafoam Islands B4F (West)",
    "r020d0105_2": "Seafoam Islands B4F (East)",
    "r023d0101": "Victory Road 1F",
    "r023d0102": "Victory Road 2F",
    "r023d0103": "Victory Road 3F",
    "t004d0101": "Cerulean Cave 1F",
    "t004d0102": "Cerulean Cave 2F",
    "t004d0103": "Cerulean Cave B1F",
    "t005r0301": "Pokémon Tower 1F",
    "t005r0302": "Pokémon Tower 2F",
    "t005r0303": "Pokémon Tower 3F",
    "t005r0304": "Pokémon Tower 4F",
    "t005r0305": "Pokémon Tower 5F",
    "t005r0306": "Pokémon Tower 6F",
    "t005r0307": "Pokémon Tower 7F",
    "t007r0601": "Celadon Game Corner",
    "t007r0801": "Rocket Hideout B1F",
    "t007r0802": "Rocket Hideout B2F",
    "t007r0803": "Rocket Hideout B3F",
    "t007r0804": "Rocket Hideout B4F",
    "t009r0201": "Pokémon Mansion 1F",
    "t009r0202": "Pokémon Mansion 2F",
    "t009r0203": "Pokémon Mansion 3F",
    "t009r0204": "Pokémon Mansion B1F",
    "t011r0401": "Silph Co. 1F",
    "t011r0402": "Silph Co. 2F",
    "t011r0403": "Silph Co. 3F",
    "t011r0404": "Silph Co. 4F",
    "t011r0405": "Silph Co. 5F",
    "t011r0406": "Silph Co. 6F",
    "t011r0407": "Silph Co. 7F",
    "t011r0408": "Silph Co. 8F",
    "t011r0409": "Silph Co. 9F",
    "t011r0410": "Silph Co. 10F",
    "t011r0411": "Silph Co. 11F",
    "t010champ01": "Indigo Plateau Lobby",
    "t010champ02": "Elite Four: Lorelei",
    "t010champ03": "Elite Four: Bruno",
    "t010champ04": "Elite Four: Agatha",
    "t010champ05": "Elite Four: Lance",
    "t010champ06": "Champion's Room",
    "t010champ07": "Hall of Fame",
    "t003gym01": "Pewter City Gym",
    "t004gym01": "Cerulean City Gym",
    "t006gym01": "Vermilion City Gym",
    "t007gym01": "Celadon City Gym",
    "t008gym01": "Fuchsia City Gym",
    "t011gym01": "Saffron City Gym",
    "t009gym01": "Cinnabar Island Gym",
    "t002gym01": "Viridian City Gym",
    "t011r0501": "Saffron Fighting Dojo",
    "t003r0101": "Pewter Museum 1F",
    "t003r0102": "Pewter Museum 2F",
    "gogo_park": "GO Park Complex",
    "underground01": "Underground Path (Routes 7–8)",
    "underground02": "Underground Path (Routes 5–6)",
    "t006r0302": "S.S. Anne 1F Corridor",
    "t006r0303": "S.S. Anne 2F Corridor",
    "t006r0304": "S.S. Anne 3F Corridor",
    "t006r0305": "S.S. Anne B1F Corridor",
    "t006r0306": "S.S. Anne Deck",
    "t006r0307": "S.S. Anne Kitchen",
    "t006r0308": "S.S. Anne Captain's Office",
    "t006r0309": "S.S. Anne 1F Cabin 1",
    "t006r0311": "S.S. Anne 1F Cabin 2",
    "t006r0312": "S.S. Anne 1F Cabin 3",
    "t006r0313": "S.S. Anne 1F Cabin 4",
    "t006r0314": "S.S. Anne 1F Cabin 5",
    "t006r0315": "S.S. Anne 1F Cabin 6",
    "t006r0310": "S.S. Anne 1F Cabin 7",
    "t006r0316": "S.S. Anne 2F Cabin 1",
    "t006r0317": "S.S. Anne 2F Cabin 2",
    "t006r0318": "S.S. Anne 2F Cabin 3",
    "t006r0319": "S.S. Anne 2F Cabin 4",
    "t006r0320": "S.S. Anne 2F Cabin 5",
    "t006r0321": "S.S. Anne 2F Cabin 6",
    "t006r0322": "S.S. Anne B1F Cabin 1",
    "t006r0323": "S.S. Anne B1F Cabin 2",
    "t006r0324": "S.S. Anne B1F Cabin 3",
    "t006r0325": "S.S. Anne B1F Cabin 4",
    "t006r0326": "S.S. Anne B1F Cabin 5",
}

AREA_DISPLAY_NAMES = {
    "forest": "Viridian Forest",
    "r004d01": "Mt. Moon",
    "r011d01": "Diglett's Cave",
    "r010d01": "Rock Tunnel",
    "r010r01": "Power Plant",
    "r020d01": "Seafoam Islands",
    "r023d01": "Victory Road",
    "t004d01": "Cerulean Cave",
    "t005r03": "Pokémon Tower",
    "t007r06": "Celadon Game Corner & Rocket Hideout",
    "t007r08": "Team Rocket Hideout",
    "t009r02": "Pokémon Mansion",
    "t011r04": "Silph Co.",
    "t010champ": "Indigo Plateau (Pokémon League)",
    "t003gym": "Pewter City Gym",
    "t004gym": "Cerulean City Gym",
    "t006gym": "Vermilion City Gym",
    "t007gym": "Celadon City Gym",
    "t008gym": "Fuchsia City Gym",
    "t011gym": "Saffron City Gym",
    "t009gym": "Cinnabar Island Gym",
    "t002gym": "Viridian City Gym",
    "t011r05": "Fighting Dojo",
    "t003r01": "Pewter Museum of Science",
    "gogo_park": "GO Park Complex",
    "com_chika": "Underground Paths",
    "t006r0302": "S.S. Anne",
    # Small town buildings (for door-attached indoor markers)
    "t001r01": "Player's House",
    "t001r02": "Rival's House",
    "t001r03": "Oak's Lab",
    "t002r01": "Viridian Trainer School",
    "t002r02": "Viridian House",
    "t004r01": "Cerulean House",
    "t004r02": "Cerulean Bike Shop",
    "t004r03": "Cerulean Bulbasaur House",
    "t004r04": "Cerulean Robbed House",
    "t004r05": "Cerulean House",
    "t005r01": "Mr. Fuji's House",
    "t005r02": "Lavender House",
    "t005r04": "Lavender House",
    "t006r01": "Pokémon Fan Club",
    "t006r02": "Vermilion House",
    "t006r04": "Vermilion House",
    "t006r05": "Vermilion House",
    "t007r03": "Celadon Restaurant",
    "t007r04": "Celadon House",
    "t007r05": "Celadon Dept. Store",
    "t007r01": "Celadon Condominiums",
    "t007r07": "Celadon Hotel",
    "t008r01": "Warden's House",
    "t008r02": "Fuchsia House",
    "t008r03": "Fuchsia House",
    "t008r04": "Fuchsia House",
    "t008r05": "Fuchsia House",
    "t009r01": "Cinnabar Pokémon Lab",
    "t011r01": "Copycat's House",
    "t011r02": "Mr. Psychic's House",
    "t011r03": "Saffron House",
    "t011r06": "Saffron House",
    "r005r01": "Pokémon Day Care",
    "r012r01": "Route 12 Fishing House",
    "r016r01": "Route 16 Secret House",
    "r025r01": "Bill's Sea Cottage",
    "s001r01": "GO Park Reception",
    # Gates, PokéCenters & PokéMarts
    "r002g01": "Viridian Forest South Gate",
    "r002g02": "Viridian Forest North Gate",
    "r002g03": "Route 2 Gate",
    "r003pc01": "Route 4 Pokémon Center",
    "r009pc01": "Route 10 Pokémon Center",
    "r011g01": "Route 11 Gate",
    "r012g01": "Route 12 Gate",
    "r015g01": "Route 15 Gate",
    "r016g01": "Route 16 Gate",
    "r016g02": "Route 16 North Gate",
    "r018g01": "Route 18 Gate",
    "r022g01": "Route 22 Reception Gate",
    "t002pc01": "Viridian Pokémon Center",
    "t002fs01": "Viridian Poké Mart",
    "t003pc01": "Pewter Pokémon Center",
    "t003fs01": "Pewter Poké Mart",
    "t003r02": "Pewter House",
    "t003r03": "Pewter House",
    "t004pc01": "Cerulean Pokémon Center",
    "t004fs01": "Cerulean Poké Mart",
    "t005pc01": "Lavender Pokémon Center",
    "t005fs01": "Lavender Poké Mart",
    "t006pc01": "Vermilion Pokémon Center",
    "t006fs01": "Vermilion Poké Mart",
    "t007pc01": "Celadon Pokémon Center",
    "t008pc01": "Fuchsia Pokémon Center",
    "t008fs01": "Fuchsia Poké Mart",
    "t009pc01": "Cinnabar Pokémon Center",
    "t009fs01": "Cinnabar Poké Mart",
    "t011pc01": "Saffron Pokémon Center",
    "t011fs01": "Saffron Poké Mart",
    "t011g01": "Saffron North Gate",
    "t011g02": "Saffron South Gate",
    "t011g03": "Saffron West Gate",
    "t011g04": "Saffron East Gate",
}

# Dungeon layer groups: (section_title, [(area_id, model_stem_filter_or_None, scale), ...])
DUNGEON_SECTIONS = [
    ("Viridian Forest", [("forest", None, 0.16)]),
    ("Mt. Moon", [("r004d01", None, 0.18)]),
    ("Diglett's Cave & Underground Paths", [("r011d01", None, 0.18), ("com_chika", None, 0.22)]),
    ("Rock Tunnel & Power Plant", [("r010d01", None, 0.18), ("r010r01", None, 0.20)]),
    ("S.S. Anne", [
        ("t006r0302", None, 0.22), ("t006r0303", None, 0.22), ("t006r0304", None, 0.22),
        ("t006r0305", None, 0.22), ("t006r0306", None, 0.22), ("t006r0307", None, 0.24),
        ("t006r0308", None, 0.24),
        # 1F Cabins (left-to-right along 1F Corridor)
        ("t006r0309", None, 0.18), ("t006r0311", None, 0.18), ("t006r0312", None, 0.18),
        ("t006r0313", None, 0.18), ("t006r0314", None, 0.18), ("t006r0315", None, 0.18),
        ("t006r0310", None, 0.18),
        # 2F Cabins (left-to-right along 2F Corridor)
        ("t006r0316", None, 0.18), ("t006r0317", None, 0.18), ("t006r0318", None, 0.18),
        ("t006r0319", None, 0.18), ("t006r0320", None, 0.18), ("t006r0321", None, 0.18),
        # B1F Cabins (left-to-right along B1F Corridor)
        ("t006r0322", None, 0.18), ("t006r0323", None, 0.18), ("t006r0324", None, 0.18),
        ("t006r0325", None, 0.18), ("t006r0326", None, 0.18),
    ]),
    ("Celadon Game Corner & Team Rocket Hideout", [("t007r06", None, 0.22), ("t007r08", None, 0.20)]),
    ("Pokémon Tower", [("t005r03", None, 0.20)]),
    ("Silph Co.", [("t011r04", None, 0.18)]),
    ("Seafoam Islands", [("r020d01", None, 0.17)]),
    ("Pokémon Mansion", [("t009r02", None, 0.20)]),
    ("Victory Road", [("r023d01", None, 0.18)]),
    ("Indigo Plateau (Pokémon League)", [("t010champ", None, 0.20)]),
    ("Cerulean Cave", [("t004d01", None, 0.16)]),
    ("Kanto Gyms & Fighting Dojo", [
        ("t003gym", None, 0.24), ("t004gym", None, 0.24), ("t006gym", None, 0.24), ("t007gym", None, 0.22),
        ("t008gym", None, 0.22), ("t011gym", None, 0.18), ("t009gym", None, 0.22), ("t002gym", None, 0.22),
        ("t011r05", None, 0.24), ("t003r01", None, 0.22), ("gogo_park", None, 0.14),
    ]),
]

DUNGEON_AREA_SET = {a for _, items in DUNGEON_SECTIONS for a, _, _ in items}

# Explicit world-space crop boxes (minx, miny, minz, maxx, maxy, maxz) for dungeon/interior
# models that include huge outdoor backdrops (e.g. S.S. Anne Deck's surrounding ocean & pier).
DUNGEON_WORLD_BOUNDS = {
    "t006r0306": (100.0, -730.0, -450.0, 3650.0, 560.0, 1450.0),
    "t011gym01": (-2350.0, 0.0, -1850.0, 2350.0, 1820.0, 2900.0),
}

# Overworld bones to skip when stitching adjacent areas in the shared Z-buffer:
# - Saffron City's east backdrop cliff tiers bury Route 8's Underground Path.
# - Saffron City's duplicate Route 5 backdrop meshes bury Route 5's Day Care, stairs, and Underground Path.
OVERWORLD_SKIP_BONES = {
    "town011_00": {
        # East backdrop cliff burying Route 8 Underground Path
        "d8b5edd3d473ed73c95c4f7",
        "ba54c1f241adb9bdd05",
        "ec3dd71925005adbf34ca4",
        # Duplicate Route 5 backdrop meshes burying real Route 5 (y=-300)
        "road005_00_step_001",
        "road005_00_step_002",
        "road005_00_yuka",
        "road005_00_signboard_facility",
        "combldg_gate02_doorway_03",
        "combldg_gate02_roof",
        "combldg_gate02_wall_01",
        "f58fa16d5c5f4c2b505d2dded2",
    },
}

# Per-bone world-space (min_x, max_x, min_z, max_z) clips for backdrop slabs that spill into
# neighboring areas and bury wild grass, buildings, or roads in the shared Z-buffer.
OVERWORLD_BONE_CLIPS = {
    "town011_00": {
        # Spill W over Route 7 (burying all 24 wild grass cells) and N over Route 5
        "road005_00_yuka1": (21100.0, None, -14950.0, None),
        "b9c87bb0b5786f5278f851b92": (None, None, -14950.0, None),
    },
    "road006_00": {
        # Spill N over Route 7's Underground Path and South Saffron City
        "f0cd1c100e9d05bd4c104ff06d": (None, None, -9400.0, None),
    },
    "road015_2_00": {
        # Spill E over Route 15 (burying wild grass, fence, and path)
        "road015_2_00_yuka": (None, 20700.0, None, None),
        "d861b1d07d5725d249aa47b5f": (None, 20700.0, None, None),
    },
    "road011_2_00": {
        # Spill W over Route 11 (burying edge grass cell)
        "beaa0714c554a2ae6415478": (32300.0, None, None, None),
        "road011_2_00_yuka_001": (32300.0, None, None, None),
    },
}

# Alolan form lookup for trainer teams & encounters
ALOLAN_NAMES = {
    19: "Alolan Rattata", 20: "Alolan Raticate", 26: "Alolan Raichu",
    27: "Alolan Sandshrew", 28: "Alolan Sandslash", 37: "Alolan Vulpix",
    38: "Alolan Ninetales", 50: "Alolan Diglett", 51: "Alolan Dugtrio",
    52: "Alolan Meowth", 53: "Alolan Persian", 74: "Alolan Geodude",
    75: "Alolan Graveler", 76: "Alolan Golem", 88: "Alolan Grimer",
    89: "Alolan Muk", 103: "Alolan Exeggutor", 105: "Alolan Marowak",
}
MEGA_NAMES = {
    (3, 1): "Mega Venusaur", (6, 1): "Mega Charizard X", (6, 2): "Mega Charizard Y",
    (9, 1): "Mega Blastoise", (15, 1): "Mega Beedrill", (18, 1): "Mega Pidgeot",
    (65, 1): "Mega Alakazam", (80, 1): "Mega Slowbro", (94, 1): "Mega Gengar",
    (115, 1): "Mega Kangaskhan", (127, 1): "Mega Pinsir", (130, 1): "Mega Gyarados",
    (142, 1): "Mega Aerodactyl", (150, 1): "Mega Mewtwo X", (150, 2): "Mega Mewtwo Y",
}


def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", str(s or "").lower().replace("é", "e"))


def parse_ahtb(path: Path) -> tuple:
    b = path.read_bytes()
    assert b[:4] == b"AHTB"
    cnt = struct.unpack_from("<I", b, 4)[0]
    off = 8
    by_hash = {}
    ordered = []
    for i in range(cnt):
        h, slen = struct.unpack_from("<QH", b, off)
        s = b[off + 10 : off + 10 + slen - 1].decode("utf-8", "replace")
        off += 10 + slen
        by_hash[h] = (i, s)
        ordered.append((i, h, s))
    return by_hash, ordered


# Lightweight FlatBuffer helpers
def fb_u32(b, o): return struct.unpack_from("<I", b, o)[0]
def fb_i32(b, o): return struct.unpack_from("<i", b, o)[0]
def fb_u16(b, o): return struct.unpack_from("<H", b, o)[0]
def fb_u64(b, o): return struct.unpack_from("<Q", b, o)[0]
def fb_f32(b, o): return struct.unpack_from("<f", b, o)[0]
def fb_vtable(b, tbl):
    vt = tbl - fb_i32(b, tbl)
    return [fb_u16(b, vt + 4 + 2 * i) for i in range((fb_u16(b, vt) - 4) // 2)]
def fb_field(b, tbl, idx):
    offs = fb_vtable(b, tbl)
    return None if idx >= len(offs) or offs[idx] == 0 else tbl + offs[idx]
def fb_ref(b, pos): return pos + fb_u32(b, pos)
def fb_str(b, pos):
    s = fb_ref(b, pos)
    return b[s + 4 : s + 4 + fb_u32(b, s)].decode("utf-8", "replace")
def fb_vec(b, pos):
    v = fb_ref(b, pos)
    return fb_u32(b, v), v + 4
def fb_triple_xyz(b, tbl):
    vals = []
    for k in range(9):
        p = fb_field(b, tbl, k)
        vals.append(fb_f32(b, p) if p else (1.0 if k >= 6 else 0.0))
    return tuple(vals)


# LGPE Rare Spawns (hardcoded outside encount_data_*.bin; boosted by Lure & Catch Combo)
RARE_LAND_SPAWNS = {
    "forest001": ["Bulbasaur"],
    "road003": ["Charmander"],
    "road004_2": ["Charmander"],
    "r010d0101": ["Charmander"],
    "r010d0102": ["Charmander"],
    "road024": ["Squirtle"],
    "road025": ["Squirtle"],
    "r020d0101": ["Squirtle"],
    "r020d0102": ["Squirtle"],
    "r020d0103": ["Squirtle"],
    "r020d0104_1": ["Squirtle"],
    "r020d0104_2": ["Squirtle"],
    "r020d0105_1": ["Squirtle"],
    "r020d0105_2": ["Squirtle"],
    "road007": ["Porygon"],
    "r023d0102": ["Hitmonlee"],
    "r023d0103": ["Hitmonchan"],
    "t004d0101": ["Snorlax"],
    "t004d0102": ["Snorlax"],
    "t004d0103": ["Snorlax"],
    **{
        z: ["Chansey"]
        for z in (
            "road005", "road006", "road008", "road009", "road010_2",
            "road011_1", "road012", "road013", "road014", "road015_1",
            "road016_2", "road017", "road018_2", "road021", "road023",
            "r011d0101", "r004d0101", "r004d0102", "r004d0103",
            "t005r0303", "t005r0304", "t005r0305", "t005r0306",
            "r010r0101", "t009r0201", "t009r0202", "t009r0203", "t009r0204",
            "r023d0101",
        )
    },
}
RARE_WATER_SPAWNS = {
    "road019": ["Lapras"],
    "road020": ["Lapras"],
    "road020_2": ["Lapras"],
}
RARE_SKY_ROUTES = {
    "road001", "road002_1", "road002_2", "road003", "road004_1", "road004_2",
    "road006", "road007", "road008", "road009", "road010_1", "road010_2",
    "road011_1", "road011_2", "road012", "road013", "road014", "road015_1",
    "road015_2", "road016_1", "road016_2", "road017", "road018_1", "road018_2",
    "road019", "road020", "road020_2", "road021", "road022", "road023",
    "road024", "road025",
}


def parse_encounters(path: Path, zone_by_hash: dict, mon_names: list) -> dict:
    """Return zone_name -> {land, rare, water, rare_water, sky, rare_sky}."""
    b = path.read_bytes()
    root = fb_u32(b, 0)
    n, base = fb_vec(b, fb_field(b, root, 0))
    out = {}

    def read_table(et, f_allow, f_min, f_max, f_slots, mark_lure_1pct=False):
        p_allow = fb_field(b, et, f_allow)
        if p_allow is not None and b[p_allow] == 0:
            return []
        lv_min = fb_i32(b, fb_field(b, et, f_min)) if fb_field(b, et, f_min) else 1
        lv_max = fb_i32(b, fb_field(b, et, f_max)) if fb_field(b, et, f_max) else lv_min
        p_sl = fb_field(b, et, f_slots)
        if not p_sl:
            return []
        sn, sb = fb_vec(b, p_sl)
        merged = {}
        for si in range(sn):
            sl = fb_ref(b, sb + si * 4)
            prob = fb_i32(b, fb_field(b, sl, 0)) if fb_field(b, sl, 0) else 0
            sp = fb_i32(b, fb_field(b, sl, 1)) if fb_field(b, sl, 1) else 0
            form = struct.unpack_from("<h", b, fb_field(b, sl, 2))[0] if fb_field(b, sl, 2) else 0
            if prob <= 0 or sp <= 0 or sp >= len(mon_names):
                continue
            sname = ALOLAN_NAMES[sp] if (form == 1 and sp in ALOLAN_NAMES) else mon_names[sp]
            if sname in merged:
                merged[sname]["rate"] += prob
            else:
                merged[sname] = {"species": sname, "min": lv_min, "max": lv_max, "rate": prob}
        rows = sorted(merged.values(), key=lambda x: (-x["rate"], x["species"]))
        if mark_lure_1pct:
            for r in rows:
                if r["rate"] <= 1:
                    r["lure"] = True
        return rows

    for i in range(n):
        et = fb_ref(b, base + i * 4)
        zid = fb_u64(b, fb_field(b, et, 0))
        zinfo = zone_by_hash.get(zid)
        if not zinfo:
            continue
        zname = zinfo[1]
        tbl = {}
        land = read_table(et, 3, 7, 8, 10, mark_lure_1pct=True)
        water = read_table(et, 11, 15, 16, 18, mark_lure_1pct=True)
        sky = read_table(et, 34, 38, 39, 41, mark_lure_1pct=False)
        if land:
            tbl["land"] = land
        if zname in RARE_LAND_SPAWNS and land:
            mn, mx = land[0]["min"], land[0]["max"]
            tbl["rare"] = [
                {
                    "species": sp,
                    "min": mn,
                    "max": mx,
                    "rate": 0.5,
                    "rateLabel": "Rare",
                    "lure": True,
                    "note": "Rare Spawn (0.5% base): use a Lure and/or build a Catch Combo (11+ boosts chance to 50%).",
                }
                for sp in RARE_LAND_SPAWNS[zname]
            ]
        if water:
            tbl["water"] = water
        if zname in RARE_WATER_SPAWNS and water:
            mn, mx = water[0]["min"], water[0]["max"]
            tbl["rare_water"] = [
                {
                    "species": sp,
                    "min": mn,
                    "max": mx,
                    "rate": 0.5,
                    "rateLabel": "Rare",
                    "lure": True,
                    "note": "Rare Water Spawn (0.5% base): use a Lure and/or build a Catch Combo (11+ boosts chance to 50%).",
                }
                for sp in RARE_WATER_SPAWNS[zname]
            ]
        if sky:
            tbl["sky"] = sky
        if zname in RARE_SKY_ROUTES and sky:
            mn, mx = sky[0]["min"], sky[0]["max"]
            tbl["rare_sky"] = [
                {
                    "species": "Charizard",
                    "min": mn,
                    "max": mx,
                    "rate": 0.5,
                    "rateLabel": "Rare",
                    "lure": True,
                    "note": "Post-game Sky Rare Spawns (after becoming Champion, fly high on Charizard/Dragonite/Aerodactyl). Lure + Catch Combo (11+) boosts Charizard & Dragonite; Articuno/Zapdos/Moltres are 1/2,000 after catching them statically (Lures give 2 rolls).",
                },
                {"species": "Dragonite", "min": mn, "max": mx, "rate": 0.5, "rateLabel": "Rare", "lure": True},
                {"species": "Articuno", "min": mn, "max": mx, "rate": 0.05, "rateLabel": "1/2000", "lure": True},
                {"species": "Zapdos", "min": mn, "max": mx, "rate": 0.05, "rateLabel": "1/2000", "lure": True},
                {"species": "Moltres", "min": mn, "max": mx, "rate": 0.05, "rateLabel": "1/2000", "lure": True},
            ]
        if tbl:
            out[zname] = tbl
    return out


def load_trainers(mon_names, move_names, item_names, tr_names, tr_types, tr_ordered):
    """Load all 602 LGPE trainers."""
    trainers = {}
    for tid, _, tr_const in tr_ordered:
        td_p = ROMFS / "trainer" / "trainer_data" / f"trainer_data_{tid:03d}.bin"
        tp_p = ROMFS / "trainer" / "trainer_poke" / f"trainer_poke_{tid:03d}.bin"
        if not td_p.exists() or not tp_p.exists():
            continue
        td = td_p.read_bytes()
        tp = tp_p.read_bytes()
        if len(td) < 0x17:
            continue
        tcls = struct.unpack_from("<H", td, 0)[0]
        mode, npoke = td[2], td[3]
        gift_id, gift_qty = struct.unpack_from("<HB", td, 0x14)
        cls_name = tr_types[tcls] if tcls < len(tr_types) else "Trainer"
        tname = tr_names[tid] if tid < len(tr_names) else f"Trainer {tid}"
        party = []
        for k in range(npoke):
            off = k * 0x28
            if off + 0x28 > len(tp):
                break
            iv32 = struct.unpack_from("<I", tp, off + 0x10)[0]
            can_mega = bool((iv32 >> 31) & 1)
            mega_form = struct.unpack_from("<H", tp, off + 0x14)[0]
            lv, sp, form = struct.unpack_from("<HHH", tp, off + 0x16)
            mvs = struct.unpack_from("<4H", tp, off + 0x20)
            if sp == 0 or sp >= len(mon_names):
                continue
            if form == 1 and sp in ALOLAN_NAMES:
                sname = ALOLAN_NAMES[sp]
            elif can_mega and (sp, mega_form or 1) in MEGA_NAMES:
                sname = MEGA_NAMES[(sp, mega_form or 1)]
            else:
                sname = mon_names[sp]
            m_list = [move_names[m] for m in mvs if 0 < m < len(move_names) and move_names[m]]
            p_entry = {"species": sname, "level": lv}
            if m_list:
                p_entry["moves"] = m_list
            party.append(p_entry)
        is_master = "MASTER" in tr_const
        is_coach = "COACH" in tr_const or cls_name == "Coach Trainer"
        is_boss = (
            cls_name in ("Gym Leader", "Elite Four", "Champion", "Team Rocket Boss", "Team Rocket Admin", "Pokémon Trainer")
            and tname in ("Brock", "Misty", "Lt. Surge", "Erika", "Koga", "Sabrina", "Blaine", "Giovanni",
                          "Lorelei", "Bruno", "Agatha", "Lance", "Rival", "Archer", "Jessie", "James",
                          "Red", "Blue", "Green", "Mina")
        ) or ("LEADER" in tr_const or "SHITEN" in tr_const or "CHAMP" in tr_const or "SAKAKI" in tr_const
              or "RIVAL" in tr_const or "MUSASHI" in tr_const or "APOLLO" in tr_const
              or "RED" in tr_const or "GREEN" in tr_const or "BLUE" in tr_const)
        title = f"{cls_name} {tname}".strip()
        if is_master and party:
            title = f"{party[0]['species']} Master {tname}"
        elif cls_name == "Gym Leader":
            title = f"Gym Leader {tname}"
        elif cls_name == "Elite Four":
            title = f"Elite Four {tname}"
        elif tname == "Rival":
            title = "Rival Trace"
        gift_str = None
        if gift_id and gift_id < len(item_names) and item_names[gift_id]:
            gift_str = f"{item_names[gift_id]} ×{gift_qty}" if gift_qty > 1 else item_names[gift_id]
        trainers[tid] = {
            "tid": tid,
            "const": tr_const,
            "class": cls_name,
            "name": tname,
            "title": title,
            "double": mode == 1,
            "party": party,
            "is_boss": is_boss,
            "is_master": is_master,
            "is_coach": is_coach,
            "gift": gift_str,
        }
    return trainers


def load_placements(area_by_hash, zone_by_hash, item_hmap, reaction_items, tr_by_hash):
    """Parse all 148 areas inside placement.gfpak."""
    files = read_gfpak(ROMFS / "archive" / "field" / "placement.gfpak")
    areas_out = {}
    for dec in files:
        if len(dec) < 32:
            continue
        try:
            root = fb_u32(dec, 0)
            p_ah = fb_field(dec, root, 1)
            if p_ah is None:
                continue
            ah = fb_u64(dec, p_ah)
            ainfo = area_by_hash.get(ah)
            if not ainfo:
                continue
            aname = ainfo[1]
            p_zvec = fb_field(dec, root, 0)
            if p_zvec is None:
                continue
            nz, zb = fb_vec(dec, p_zvec)
        except Exception:
            continue

        z_list = []
        for zi in range(nz):
            ztbl = fb_ref(dec, zb + zi * 4)
            meta = fb_ref(dec, fb_field(dec, ztbl, 0))
            zid = fb_u64(dec, fb_field(dec, meta, 1)) if fb_field(dec, meta, 1) else 0
            zname = zone_by_hash[zid][1] if zid in zone_by_hash else f"{aname}_{zi}"

            warps, items, hidden, trainers, props = [], [], [], [], []

            # field[2]: gimmicks (Cut trees, boulders)
            fp = fb_field(dec, ztbl, 2)
            if fp:
                cnt, base = fb_vec(dec, fp)
                for k in range(cnt):
                    sub = fb_ref(dec, fb_field(dec, fb_ref(dec, base + k * 4), 0))
                    p_xyz = fb_field(dec, sub, 0)
                    p_mdl = fb_field(dec, sub, 1)
                    if p_xyz and p_mdl:
                        mdl = fb_str(dec, p_mdl)
                        if any(tag in mdl for tag in ("iaigiri_tree", "rock", "boulder")):
                            props.append((mdl, "", fb_triple_xyz(dec, fb_ref(dec, p_xyz))))

            # field[4]: warps
            fp = fb_field(dec, ztbl, 4)
            if fp:
                cnt, base = fb_vec(dec, fp)
                for k in range(cnt):
                    sub = fb_ref(dec, fb_field(dec, fb_ref(dec, base + k * 4), 0))
                    p_xyz = fb_field(dec, sub, 0)
                    p_dst = fb_field(dec, sub, 9)
                    if p_xyz and p_dst:
                        xyz = fb_triple_xyz(dec, fb_ref(dec, p_xyz))[:3]
                        dst = fb_str(dec, p_dst)
                        if dst:
                            p_dz = fb_field(dec, sub, 1)
                            p_dx = fb_field(dec, sub, 2)
                            p_dy = fb_field(dec, sub, 3)
                            p_dzp = fb_field(dec, sub, 4)
                            p_wt = fb_field(dec, sub, 12)
                            dz_h = fb_u64(dec, p_dz) if p_dz else 0
                            dst_z = zone_by_hash[dz_h][1] if dz_h in zone_by_hash else ""
                            dxyz = (
                                fb_f32(dec, p_dx) if p_dx else 0.0,
                                fb_f32(dec, p_dy) if p_dy else 0.0,
                                fb_f32(dec, p_dzp) if p_dzp else 0.0,
                            )
                            wt = fb_u32(dec, p_wt) if p_wt else 0
                            warps.append({"dst": dst, "xyz": xyz, "dst_z": dst_z, "dxyz": dxyz, "wt": wt})

            # field[5]: tall grass & flowers
            fp = fb_field(dec, ztbl, 5)
            if fp:
                cnt, base = fb_vec(dec, fp)
                for k in range(cnt):
                    sub = fb_ref(dec, fb_field(dec, fb_ref(dec, base + k * 4), 0))
                    p_xyz = fb_field(dec, sub, 0)
                    p_col = fb_field(dec, sub, 1)
                    p_mdl = fb_field(dec, sub, 2)
                    if p_xyz and p_mdl:
                        mdl = fb_str(dec, p_mdl)
                        col = fb_str(dec, p_col) if p_col else ""
                        if any(tag in mdl for tag in ("enc_grass", "flowers")):
                            props.append((mdl, col, fb_triple_xyz(dec, fb_ref(dec, p_xyz))))

            # field[11]: hidden items (partner tail spots / bushes / Cerulean Cave spots)
            fp = fb_field(dec, ztbl, 11)
            if fp:
                cnt, base = fb_vec(dec, fp)
                for k in range(cnt):
                    sub = fb_ref(dec, fb_field(dec, fb_ref(dec, base + k * 4), 0))
                    p_xyz = fb_field(dec, sub, 0)
                    if not p_xyz:
                        continue
                    xyz = fb_triple_xyz(dec, fb_ref(dec, p_xyz))[:3]
                    drops = []
                    for slot_i in range(4):
                        ph = fb_field(dec, sub, 6 + slot_i)
                        pp = fb_field(dec, sub, 10 + slot_i)
                        if ph:
                            rh = fb_u64(dec, ph)
                            prob = fb_u32(dec, pp) if pp else 0
                            iid = reaction_items.get(rh)
                            if iid:
                                drops.append((iid, prob))
                    if drops:
                        hidden.append({"xyz": xyz, "drops": drops})

            # field[13]: visible field items (Poké Balls)
            fp = fb_field(dec, ztbl, 13)
            if fp:
                cnt, base = fb_vec(dec, fp)
                for k in range(cnt):
                    sub = fb_ref(dec, fb_field(dec, fb_ref(dec, base + k * 4), 0))
                    p_xyz = fb_field(dec, sub, 0)
                    p_ih = fb_field(dec, sub, 6)
                    p_qt = fb_field(dec, sub, 7)
                    if not (p_xyz and p_ih):
                        continue
                    xyz = fb_triple_xyz(dec, fb_ref(dec, p_xyz))[:3]
                    nh, bh = fb_vec(dec, p_ih)
                    nq, bq = fb_vec(dec, p_qt) if p_qt else (0, 0)
                    found = []
                    for ii in range(nh):
                        h = fb_u64(dec, bh + ii * 8)
                        iid = item_hmap.get(h)
                        if iid:
                            q = fb_u32(dec, bq + ii * 4) if ii < nq else 1
                            found.append((iid, max(1, q)))
                    if found:
                        items.append({"xyz": xyz, "items": found})

            # field[15]: trainers
            fp = fb_field(dec, ztbl, 15)
            if fp:
                cnt, base = fb_vec(dec, fp)
                for k in range(cnt):
                    th = fb_ref(dec, base + k * 4)
                    p_trh = fb_field(dec, th, 2)
                    p_f0 = fb_field(dec, th, 0)
                    if not (p_trh and p_f0):
                        continue
                    tr_hash = fb_u64(dec, p_trh)
                    tr_info = tr_by_hash.get(tr_hash)
                    if not tr_info:
                        continue
                    # TrainerHolder.f0.f0.f0 -> TripleXYZ
                    sub1 = fb_ref(dec, p_f0)
                    p_s1 = fb_field(dec, sub1, 0)
                    if not p_s1:
                        continue
                    sub2 = fb_ref(dec, p_s1)
                    p_s2 = fb_field(dec, sub2, 0)
                    if not p_s2:
                        continue
                    xyz = fb_triple_xyz(dec, fb_ref(dec, p_s2))[:3]
                    trainers.append({"tid": tr_info[0], "const": tr_info[1], "xyz": xyz})

            z_list.append({
                "zone": zname,
                "warps": warps,
                "items": items,
                "hidden": hidden,
                "trainers": trainers,
                "props": props,
            })
        areas_out[aname] = z_list
    return areas_out


def load_shops(item_names):
    """Parse shop_data.bin into standard Poké Mart + Celadon Dept Store inventories."""
    sb = (ROMFS / "app" / "shop" / "shop_data.bin").read_bytes()
    sroot = fb_u32(sb, 0)
    n1, b1 = fb_vec(sb, fb_field(sb, sroot, 0))
    n2, b2 = fb_vec(sb, fb_field(sb, sroot, 1))
    singles = []
    for i in range(n1):
        sh = fb_ref(sb, b1 + i * 4)
        inv = fb_ref(sb, fb_field(sb, sh, 1))
        ic, ib = fb_vec(sb, fb_field(sb, inv, 0))
        singles.append([fb_i32(sb, ib + k * 4) for k in range(ic)])
    multis = []
    for i in range(n2):
        sh = fb_ref(sb, b2 + i * 4)
        mc, mb = fb_vec(sb, fb_field(sb, sh, 1))
        tiers = []
        for t in range(mc):
            inv = fb_ref(sb, mb + t * 4)
            ic, ib = fb_vec(sb, fb_field(sb, inv, 0))
            tiers.append([fb_i32(sb, ib + k * 4) for k in range(ic)])
        multis.append(tiers)

    # Item prices from itemNNN.dat (first u16 * 10 in LGPE)
    def item_price(iid):
        p = ROMFS / "pokelib" / "item" / f"item{iid:03d}.dat"
        if p.exists():
            d = p.read_bytes()
            if len(d) >= 2:
                return struct.unpack_from("<H", d, 0)[0] * 10
        return 0

    def to_shop_list(id_list, badge_tag=None):
        out = []
        for iid in id_list:
            if 0 < iid < len(item_names) and item_names[iid]:
                nm = item_names[iid]
                if badge_tag:
                    nm = f"{nm} · {badge_tag}"
                out.append({
                    "name": nm,
                    "price": item_price(iid),
                    "icon": f"assets/sprites/items/{slug(item_names[iid])}.png",
                })
        return out

    # Standard badge-progressive Poké Mart
    mart_items = []
    if multis:
        seen = set()
        tier_labels = ["Start", "1 Badge", "2 Badges", "3 Badges", "4 Badges", "5 Badges", "6 Badges", "7 Badges", "8 Badges"]
        for ti, tier in enumerate(multis[0]):
            lbl = tier_labels[ti] if ti < len(tier_labels) else f"{ti} Badges"
            for iid in tier:
                if iid not in seen:
                    seen.add(iid)
                    mart_items.extend(to_shop_list([iid], None if ti == 0 else lbl))

    tm_shop = to_shop_list(singles[0]) if len(singles) > 0 else []
    stone_shop = to_shop_list(singles[1]) if len(singles) > 1 else []
    return mart_items, tm_shop, stone_shop


def load_font(size):
    for fp in [
        "/System/Library/Fonts/HelveticaNeue.ttc",
        "/System/Library/Fonts/SFNS.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]:
        if os.path.exists(fp):
            try:
                return ImageFont.truetype(fp, size)
            except Exception:
                pass
    return ImageFont.load_default()


def main():
    t0 = time.time()
    OUT_DATA.mkdir(parents=True, exist_ok=True)
    OUT_MAPS.mkdir(parents=True, exist_ok=True)

    # Load dex.js to get exact TM move names and species types
    dex_txt = (OUT_DATA / "dex.js").read_text(encoding="utf-8")
    dex = json.loads(dex_txt[dex_txt.find(".dex = ") + 7 :].strip().rstrip(";"))
    tm_moves = dex["tms"]
    species_types = {s["name"]: s["types"] for s in dex["species"]}

    msg = ROMFS / "message" / "English" / "common"
    mon_names = read_text_file(msg / "monsname.dat")
    move_names = read_text_file(msg / "wazaname.dat")
    item_names = read_text_file(msg / "itemname.dat")
    item_descs = read_text_file(msg / "iteminfo.dat")
    tr_names = read_text_file(msg / "trname.dat")
    tr_types = read_text_file(msg / "trtype.dat")

    area_by_hash, _ = parse_ahtb(ROMFS / "field/param/placement/table/AreaNameHashTable.tbl")
    zone_by_hash, _ = parse_ahtb(ROMFS / "field/param/placement/table/ZoneNameHashTable.tbl")
    tr_by_hash, tr_ordered = parse_ahtb(ROMFS / "trainer/trainer_id_hash_table.tbl")

    # Item hash -> item ID
    ih_raw = (ROMFS / "pokelib/item/item_hash_to_index.dat").read_bytes()
    ih_cnt = struct.unpack_from("<I", ih_raw, 0)[0]
    item_hmap = {
        struct.unpack_from("<QI", ih_raw, 4 + i * 16)[0]: struct.unpack_from("<QI", ih_raw, 4 + i * 16)[1]
        for i in range(ih_cnt)
    }

    # Reaction hash -> hidden item ID
    rb = (ROMFS / "script_event_data/reaction_data.bin").read_bytes()
    reaction_items = {}
    for i in range(len(rb) // 56):
        off = i * 56
        rh = struct.unpack_from("<Q", rb, off)[0]
        gives_item = struct.unpack_from("<H", rb, off + 0x30)[0]
        iid = struct.unpack_from("<H", rb, off + 0x36)[0]
        if gives_item and 0 < iid < len(item_names):
            reaction_items[rh] = iid

    enc_p = parse_encounters(ROMFS / "field/param/encount/encount_data_p.bin", zone_by_hash, mon_names)
    enc_e = parse_encounters(ROMFS / "field/param/encount/encount_data_e.bin", zone_by_hash, mon_names)
    trainers = load_trainers(mon_names, move_names, item_names, tr_names, tr_types, tr_ordered)
    placements = load_placements(area_by_hash, zone_by_hash, item_hmap, reaction_items, tr_by_hash)
    mart_shop, tm_shop, stone_shop = load_shops(item_names)

    print(f"[{time.time()-t0:.1f}s] Loaded {len(enc_p)} LGP / {len(enc_e)} LGE encounter tables, {len(trainers)} trainers, {len(placements)} placement areas.")

    renderer = LgpeRenderer()

    # =========================================================================
    # 1. RENDER LAYER 1: KANTO OVERWORLD (area01..area09 stitched seamlessly)
    # =========================================================================
    ow_minx, ow_maxx = -11200.0, 39800.0
    ow_minz, ow_maxz = -29800.0, 16200.0
    ow_w = int(math.ceil((ow_maxx - ow_minx) * SCALE_OW))
    ow_h = int(math.ceil((ow_maxz - ow_minz) * SCALE_OW))
    ow_ox = -ow_minx * SCALE_OW
    ow_oy = -ow_minz * SCALE_OW

    def world_to_ow(area, x, y, z):
        dx, dz = AREA_OFFSETS[area]
        px = (x + dx) * SCALE_OW + ow_ox
        py = (z + dz - TILT * y) * SCALE_OW + ow_oy
        return round(px), round(py)

    ow_zones = []
    ow_zone_bounds = {}  # zname -> (x0, y0, x1, y1, area)
    ow_path = OUT_MAPS / "kanto.png"
    reuse_ow = ("--reuse-kanto" in sys.argv) and ow_path.exists()

    if reuse_ow:
        print(f"[{time.time()-t0:.1f}s] Reusing existing {ow_path} ({ow_w}x{ow_h}), computing zone bounds...")
        for area in AREA_OFFSETS:
            for mname, buf in renderer.load_area_models(area):
                zkey = mname[:-3] if mname.endswith("_00") else mname
                if zkey in ZONE_NAMES:
                    mnx, mny, mnz, mxx, mxy, mxz = renderer.get_model_bounds(buf)
                    bx0, by0 = world_to_ow(area, mnx, 0, mnz)
                    bx1, by1 = world_to_ow(area, mxx, 0, mxz)
                    ow_zone_bounds[zkey] = (max(0, bx0), max(0, by0), min(ow_w, bx1), min(ow_h, by1), area)
    else:
        print(f"[{time.time()-t0:.1f}s] Rendering Kanto overworld ({ow_w}x{ow_h})...")
        ow_canvas = np.zeros((ow_h, ow_w, 4), dtype=np.uint8)
        ow_zbuf = np.full((ow_h, ow_w), -1e9, dtype=np.float32)

        for area, (dx, dz) in AREA_OFFSETS.items():
            at = renderer.load_tex_pak(area)
            models = renderer.load_area_models(area)
            for mname, buf in models:
                skip_bones = OVERWORLD_SKIP_BONES.get(mname)
                bone_clips = OVERWORLD_BONE_CLIPS.get(mname)
                renderer.render_gfbmdl(
                    buf, at, ow_canvas, ow_zbuf, ow_ox, ow_oy, SCALE_OW,
                    world_dx=dx, world_dz=dz, max_y_clip=2200.0,
                    skip_bones=skip_bones,
                    bone_clips=bone_clips,
                )
                zkey = mname[:-3] if mname.endswith("_00") else mname
                if zkey in ZONE_NAMES:
                    mnx, mny, mnz, mxx, mxy, mxz = renderer.get_model_bounds(buf)
                    bx0, by0 = world_to_ow(area, mnx, 0, mnz)
                    bx1, by1 = world_to_ow(area, mxx, 0, mxz)
                    ow_zone_bounds[zkey] = (max(0, bx0), max(0, by0), min(ow_w, bx1), min(ow_h, by1), area)
            for zobj in placements.get(area, []):
                for mdl, col, tf9 in zobj["props"]:
                    renderer.render_buildmodel_prop(mdl, at, ow_canvas, ow_zbuf, ow_ox, ow_oy, SCALE_OW, dx, 0.0, dz, tf9, col_path=col)
            print(f"  [{time.time()-t0:.1f}s] Rendered {area} ({len(models)} terrain models)")

        bg_ow = np.full((ow_h, ow_w, 4), [15, 23, 42, 255], dtype=np.uint8)
        sea_x0, sea_y0 = world_to_ow("area02", -2200, 0, 1500)
        sea_x1, sea_y1 = world_to_ow("area08", 12500, 0, 20000)
        sea_top_y = world_to_ow("area05", 0, 0, 2000)[1]
        bg_ow[max(0, sea_top_y):min(ow_h, sea_y1), max(0, sea_x0):min(ow_w, sea_x1)] = [20, 108, 224, 255]
        mask_alpha = ow_canvas[:, :, 3:4].astype(np.float32) / 255.0
        final_ow = (ow_canvas[:, :, :3] * mask_alpha + bg_ow[:, :, :3] * (1.0 - mask_alpha)).astype(np.uint8)
        Image.fromarray(final_ow).save(ow_path, optimize=True)
        print(f"[{time.time()-t0:.1f}s] Saved {ow_path} ({ow_w}x{ow_h})")

    # =========================================================================
    # 2. RENDER LAYER 2: DUNGEONS, CAVES & GYMS (dungeons.png)
    # =========================================================================
    print(f"[{time.time()-t0:.1f}s] Rendering dungeons, caves & gyms...")
    rendered_sections = []  # (title, [(area, zkey, label, img, ox, oy, scale), ...])
    dungeon_transform = {}  # zkey -> (ox_final, oy_final, scale, area, bx, by, bw, bh)
    area_first_zone = {}    # area -> first zkey on dungeons layer

    for sec_title, items in DUNGEON_SECTIONS:
        cards = []
        for area, filt, sc in items:
            models = renderer.load_area_models(area)
            if not models:
                continue
            is_int = area not in ("forest", "gogo_park")
            for mname, buf in models:
                zkey = mname[:-3] if mname.endswith("_00") else mname
                if filt and filt not in zkey:
                    continue
                zone_props = None
                if area == "forest":
                    zone_props = [p for zobj in placements.get("forest", []) for p in zobj["props"]]
                else:
                    matched = [p for zobj in placements.get(area, []) if zobj["zone"] == zkey for p in zobj["props"]]
                    if matched:
                        zone_props = matched
                img, ox, oy, used_sc = renderer.render_single_model_image(
                    area, buf, scale=sc, pad=20, is_interior=is_int,
                    props=zone_props, world_bounds=DUNGEON_WORLD_BOUNDS.get(zkey),
                )
                lbl = ZONE_NAMES.get(zkey) or AREA_DISPLAY_NAMES.get(area, zkey)
                cards.append((area, zkey, lbl, img, ox, oy, used_sc))
                area_first_zone.setdefault(area, zkey)
        if cards:
            rendered_sections.append((sec_title, cards))

    # Layout dungeon sections cleanly, packing narrow sections side-by-side on the same shelf!
    CANVAS_W = 8400
    SEC_PAD = 32
    CARD_PAD = 24
    HEADER_H = 54
    FLOOR_H = 30

    # S.S. Anne floorplan groups: (corridor_zkey, [cabin_zkeys left-to-right], gap_after_idx_or_None)
    SS_ANNE_FLOORS = [
        ("t006r0302", ["t006r0309", "t006r0311", "t006r0312", "t006r0313", "t006r0314", "t006r0315", "t006r0310"], 3),
        ("t006r0303", ["t006r0316", "t006r0317", "t006r0318", "t006r0319", "t006r0320", "t006r0321"], None),
        ("t006r0305", ["t006r0322", "t006r0323", "t006r0324", "t006r0325", "t006r0326"], None),
    ]
    SS_ANNE_OTHER = ["t006r0304", "t006r0306", "t006r0307", "t006r0308"]

    # Measure each section's compact natural box (width, height, internal card offsets)
    sec_boxes = []
    for sec_title, cards in rendered_sections:
        if sec_title == "S.S. Anne":
            by_z = {c[1]: c for c in cards}
            rel_cards = []
            ry = HEADER_H + 14
            CAB_GAP = 14
            COL_GAP = 48
            CONN_H = 68
            # Row 1: 1F, 2F, B1F stacked floorplans side-by-side (each floor's cabins docked above its corridor)
            col_x = SEC_PAD
            row1_bottom = ry
            for corr_z, cab_zs, split_after in SS_ANNE_FLOORS:
                corr_c = by_z[corr_z]
                cab_cs = [by_z[z] for z in cab_zs if z in by_z]
                cab_row_w = sum(c[3].width for c in cab_cs) + CAB_GAP * max(0, len(cab_cs) - 1) + (44 if split_after is not None else 0)
                col_w = max(cab_row_w, corr_c[3].width)
                cx = col_x + (col_w - cab_row_w) // 2
                cab_h_max = max(c[3].height for c in cab_cs)
                for ci, c in enumerate(cab_cs):
                    rel_cards.append((c, cx, ry))
                    cx += c[3].width + CAB_GAP + (44 if split_after is not None and ci == split_after else 0)
                corr_y = ry + FLOOR_H + cab_h_max + CONN_H
                corr_x = col_x + (col_w - corr_c[3].width) // 2
                rel_cards.append((corr_c, corr_x, corr_y))
                row1_bottom = max(row1_bottom, corr_y + FLOOR_H + corr_c[3].height + CARD_PAD)
                col_x += col_w + COL_GAP
            row1_w = col_x - COL_GAP - SEC_PAD
            # Row 2: 3F Corridor, Deck, Kitchen, Captain's Office
            ry2 = row1_bottom + 12
            rx2 = SEC_PAD
            other_cs = [by_z[z] for z in SS_ANNE_OTHER if z in by_z]
            for c in other_cs:
                rel_cards.append((c, rx2, ry2))
                rx2 += c[3].width + CARD_PAD
            row2_w = rx2 - CARD_PAD - SEC_PAD
            row2_h = max(c[3].height for c in other_cs) + FLOOR_H + CARD_PAD
            nat_w = max(row1_w, row2_w) + SEC_PAD * 2
            nat_h = ry2 + row2_h + SEC_PAD // 2
            sec_boxes.append((sec_title, nat_w, nat_h, rel_cards))
            continue

        max_row_w = CANVAS_W - 4 * SEC_PAD
        rows, cur_row, cur_rw = [], [], 0
        for c in cards:
            cw_c = c[3].width + CARD_PAD
            if cur_row and cur_rw + cw_c > max_row_w:
                rows.append(cur_row)
                cur_row, cur_rw = [c], cw_c
            else:
                cur_row.append(c)
                cur_rw += cw_c
        if cur_row:
            rows.append(cur_row)
        nat_w = max(sum(c[3].width + CARD_PAD for c in row) for row in rows) + SEC_PAD * 2 - CARD_PAD
        nat_w = max(nat_w, 420)
        rel_cards = []
        ry = HEADER_H + 14
        for row in rows:
            rh = max(c[3].height for c in row) + FLOOR_H + CARD_PAD
            rx = SEC_PAD
            for c in row:
                rel_cards.append((c, rx, ry))
                rx += c[3].width + CARD_PAD
            ry += rh
        nat_h = ry + SEC_PAD // 2
        sec_boxes.append((sec_title, nat_w, nat_h, rel_cards))

    # Shelf-pack sections left-to-right across CANVAS_W
    shelves = []
    cur_shelf, cur_sw = [], 0
    for box in sec_boxes:
        bw_s = box[1] + SEC_PAD
        if cur_shelf and cur_sw + bw_s > CANVAS_W - SEC_PAD:
            shelves.append(cur_shelf)
            cur_shelf, cur_sw = [box], bw_s
        else:
            cur_shelf.append(box)
            cur_sw += bw_s
    if cur_shelf:
        shelves.append(cur_shelf)

    cur_y = 40
    sec_layouts = []
    for shelf in shelves:
        sh_max = max(b[2] for b in shelf)
        sx = SEC_PAD
        for sec_title, nat_w, nat_h, rel_cards in shelf:
            sec_layouts.append((sec_title, sx, cur_y, nat_w, nat_h, [(c, sx + rx, cur_y + ry) for c, rx, ry in rel_cards]))
            sx += nat_w + SEC_PAD
        cur_y += sh_max + 36

    dung_h = cur_y + 40
    dung_img = Image.new("RGB", (CANVAS_W, dung_h), (15, 23, 42))
    draw = ImageDraw.Draw(dung_img)
    font_sec = load_font(30)
    font_flr = load_font(18)

    dung_zones = []
    for sec_title, sx, sy, sw, sh, row_positions in sec_layouts:
        draw.rounded_rectangle(
            [sx, sy, sx + sw, sy + sh],
            radius=18, fill=(22, 33, 56), outline=(51, 65, 85), width=2,
        )
        draw.text((sx + 22, sy + 14), sec_title, fill=(241, 245, 249), font=font_sec)
        for (area, zkey, lbl, img, ox, oy, sc), rx, ry in row_positions:
            draw.rounded_rectangle(
                [rx - 8, ry - 4, rx + img.width + 8, ry + FLOOR_H + img.height + 8],
                radius=10, fill=(15, 23, 42), outline=(45, 62, 86), width=1,
            )
            card_lbl = lbl.replace("S.S. Anne ", "") if (sec_title == "S.S. Anne" and "Cabin" in lbl) else lbl
            draw.text((rx + 4, ry + 4), card_lbl, fill=(148, 163, 184), font=font_flr)
            iy = ry + FLOOR_H
            dung_img.paste(img, (rx, iy), img)
            dungeon_transform[zkey] = (rx + ox, iy + oy, sc, area, rx, iy, img.width, img.height)
            enc_l = {}
            if zkey in enc_p:
                enc_l["LGP"] = enc_p[zkey]
            if zkey in enc_e:
                enc_l["LGE"] = enc_e[zkey]
            z_entry = {
                "id": zkey,
                "name": lbl,
                "x": rx, "y": iy, "w": img.width, "h": img.height,
                "hasEncounters": bool(enc_l),
            }
            if enc_l:
                z_entry["encounters"] = enc_l
            dung_zones.append(z_entry)

    # Draw crisp door-to-cabin connector lines & numbered badges for S.S. Anne 1F / 2F / B1F
    font_badge = load_font(13)
    for corr_z, cab_zs, _ in SS_ANNE_FLOORS:
        if corr_z not in dungeon_transform:
            continue
        cox, coy, csc, _, cbx, cby, cbw, cbh = dungeon_transform[corr_z]
        warp_by_dst = {}
        for zobj in placements.get(corr_z, []):
            for w in zobj["warps"]:
                warp_by_dst[w["dst"]] = w["xyz"]
        for num, cab_z in enumerate(cab_zs, 1):
            if cab_z not in dungeon_transform or cab_z not in warp_by_dst:
                continue
            _, _, _, _, kbx, kby, kbw, kbh = dungeon_transform[cab_z]
            wx, wy, wz = warp_by_dst[cab_z]
            # Cabin bottom door center -> Corridor exact warp door position
            x1 = kbx + kbw // 2
            y1 = kby + kbh + 4
            x2 = int(round(cox + wx * csc))
            y2 = int(round(coy + (wz - TILT * wy) * csc))
            # Clean non-crossing elbow: drop slightly from cabin, angle to just above corridor door, drop into door
            mid_y1 = y1 + 16
            mid_y2 = max(mid_y1 + 8, cby - 14)
            draw.line([(x1, y1), (x1, mid_y1), (x2, mid_y2), (x2, y2)], fill=(56, 189, 248), width=2)
            # Numbered door badges on both cabin door and corridor door
            label_s = str(num)
            for bx_p, by_p in ((x1, y1 - 2), (x2, y2 - 12)):
                r_b = 10
                draw.ellipse([bx_p - r_b, by_p - r_b, bx_p + r_b, by_p + r_b], fill=(14, 116, 144), outline=(125, 211, 252), width=2)
                draw.text((bx_p - (4 if num < 10 else 7), by_p - 8), label_s, fill=(255, 255, 255), font=font_badge)

    # Draw color-coded matching ladder/stair badges (A, B, C, ...) for branching multi-floor dungeons
    LADDER_PALETTE = [
        ((14, 116, 144), (125, 211, 252)),   # cyan
        ((180, 83, 9),   (252, 211, 77)),    # amber
        ((4, 120, 87),   (110, 231, 183)),   # emerald
        ((190, 18, 60),  (253, 164, 175)),   # rose
        ((109, 40, 217), (196, 181, 253)),   # violet
        ((29, 78, 216),  (147, 197, 253)),   # blue
        ((194, 65, 12),  (253, 186, 116)),   # orange
        ((77, 124, 15),  (190, 242, 100)),   # lime
        ((162, 28, 175), (240, 171, 252)),   # fuchsia
        ((15, 118, 110), (94, 234, 212)),    # teal
        ((161, 98, 7),   (253, 224, 71)),    # yellow
        ((67, 56, 202),  (165, 180, 252)),   # indigo
    ]
    LADDER_AREAS = ("r004d01", "r010d01", "r020d01", "r023d01", "t004d01", "t007r08", "t009r02")
    for l_area in LADDER_AREAS:
        int_warps = []
        for zobj in placements.get(l_area, []):
            sz = zobj["zone"]
            if sz not in dungeon_transform:
                continue
            for w in zobj["warps"]:
                if w["dst"] == l_area and w.get("wt") in (3, 4, 5) and w.get("dst_z") in dungeon_transform:
                    int_warps.append({"src_z": sz, "xyz": w["xyz"], "dst_z": w["dst_z"], "dxyz": w["dxyz"]})
        if not int_warps:
            continue
        # Group physical ladder endpoints (same src_z + xyz) & link reciprocal warp pairs via Union-Find
        # so multi-state rooms like Seafoam B3F/B4F share one clean letter per physical ladder!
        phys_keys = []
        phys_idx = {}
        for w in int_warps:
            pk = (w["src_z"], round(w["xyz"][0] / 20.0), round(w["xyz"][2] / 20.0))
            if pk not in phys_idx:
                phys_idx[pk] = len(phys_keys)
                phys_keys.append((w["src_z"], w["xyz"]))
        uf = list(range(len(phys_keys)))
        def uf_find(x):
            while uf[x] != x:
                uf[x] = uf[uf[x]]
                x = uf[x]
            return x
        def uf_union(a, b):
            ra, rb = uf_find(a), uf_find(b)
            if ra != rb:
                uf[rb] = ra
        used_w = set()
        for i, w in enumerate(int_warps):
            if i in used_w:
                continue
            best_j, best_d = None, 1e9
            for j, w2 in enumerate(int_warps):
                if j == i or j in used_w:
                    continue
                if w2["src_z"] == w["dst_z"] and w2["dst_z"] == w["src_z"]:
                    d = (
                        math.hypot(w["dxyz"][0] - w2["xyz"][0], w["dxyz"][2] - w2["xyz"][2])
                        + math.hypot(w2["dxyz"][0] - w["xyz"][0], w2["dxyz"][2] - w["xyz"][2])
                    )
                    if d < best_d:
                        best_d, best_j = d, j
            if best_j is not None and best_d < 800:
                used_w.add(i); used_w.add(best_j)
                p1 = phys_idx[(w["src_z"], round(w["xyz"][0] / 20.0), round(w["xyz"][2] / 20.0))]
                w2 = int_warps[best_j]
                p2 = phys_idx[(w2["src_z"], round(w2["xyz"][0] / 20.0), round(w2["xyz"][2] / 20.0))]
                uf_union(p1, p2)
        # Collect connected components with >= 2 endpoints and sort deterministically
        comps = defaultdict(list)
        for pi, (sz, xyz) in enumerate(phys_keys):
            comps[uf_find(pi)].append((sz, xyz))
        ordered_comps = sorted(
            [pts for pts in comps.values() if len(pts) >= 2],
            key=lambda pts: min((sz, round(xyz[2]), round(xyz[0])) for sz, xyz in pts),
        )
        for cidx, pts in enumerate(ordered_comps):
            lbl_ch = chr(65 + cidx) if cidx < 26 else str(cidx + 1)
            fill_c, out_c = LADDER_PALETTE[cidx % len(LADDER_PALETTE)]
            for sz, (wx, wy, wz) in pts:
                dox, doy, dsc, _, bx, by, bw, bh = dungeon_transform[sz]
                px = max(bx + 14, min(bx + bw - 14, int(round(wx * dsc + dox))))
                py = max(by + 14, min(by + bh - 14, int(round((wz - TILT * wy) * dsc + doy))))
                r_b = 11
                draw.ellipse([px - r_b, py - r_b, px + r_b, py + r_b], fill=fill_c, outline=out_c, width=2)
                draw.text((px - 4, py - 8), lbl_ch, fill=(255, 255, 255), font=font_badge)

    dung_path = OUT_MAPS / "dungeons.png"
    dung_img.save(dung_path, optimize=True)
    print(f"[{time.time()-t0:.1f}s] Saved {dung_path} ({CANVAS_W}x{dung_h}, {len(dung_zones)} dungeon/gym rooms)")

    # =========================================================================
    # 3. BUILD ZONES & MARKERS FOR BOTH LAYERS
    # =========================================================================
    # Overworld zones
    for zkey, (bx0, by0, bx1, by1, area) in sorted(ow_zone_bounds.items()):
        # Use compact label/box center
        enc_l = {}
        if zkey in enc_p:
            enc_l["LGP"] = enc_p[zkey]
        if zkey in enc_e:
            enc_l["LGE"] = enc_e[zkey]
        z_entry = {
            "id": zkey,
            "name": ZONE_NAMES[zkey],
            "x": bx0, "y": by0, "w": max(64, bx1 - bx0), "h": max(64, by1 - by0),
            "hasEncounters": bool(enc_l),
        }
        if enc_l:
            z_entry["encounters"] = enc_l
        ow_zones.append(z_entry)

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

    def make_item_marker(mid_prefix, layer, zname, px, py, iid, qty, prefix=""):
        iname = item_names[iid] if iid < len(item_names) else f"Item #{iid}"
        if not iname or iname.startswith("?"):
            return None
        is_tm = bool(re.match(r"^TM\d\d$", iname))
        cat = "tm" if is_tm else "item"
        mv_name = tm_moves.get(iname) if is_tm else None
        title = f"{iname} {mv_name}" if mv_name else (f"{iname} ×{qty}" if qty > 1 else iname)
        if prefix:
            title = f"{prefix}{title}"
        desc = item_descs[iid] if iid < len(item_descs) else ""
        return {
            "id": mid_prefix,
            "layer": layer,
            "category": cat,
            "title": title,
            "map": zname,
            "x": px, "y": py,
            "icon": f"assets/sprites/items/{slug(iname)}.png",
            "itemId": iid,
            "details": desc,
        }

    def make_trainer_marker(mid, layer, zname, px, py, tr, prefix=""):
        if not tr or not tr["party"]:
            return None
        cat = "gym" if tr["is_boss"] else ("master" if tr["is_master"] else "trainer")
        title = f"{prefix}{tr['title']}"
        det_parts = []
        if tr["is_master"]:
            det_parts.append("Post-game Master Trainer (1-on-1 mirror match, no items).")
        elif tr["is_coach"]:
            det_parts.append("Coach Trainer — tougher optional battle with a reward.")
        if tr["gift"]:
            det_parts.append(f"Reward: {tr['gift']}.")
        m = {
            "id": mid,
            "layer": layer,
            "category": cat,
            "title": title,
            "map": zname,
            "x": px, "y": py,
            "double": tr["double"],
            "party": tr["party"],
        }
        if det_parts:
            m["details"] = " ".join(det_parts)
        return m

    # Map overworld door locations for every target area (e.g., t003gym -> (x, y) on kanto)
    ow_door_for_area = {}  # target_area -> (px, py, src_zname)

    # Process overworld areas
    for area in AREA_OFFSETS:
        for zobj in placements.get(area, []):
            zkey = zobj["zone"]
            zname = ZONE_NAMES.get(zkey, zkey)
            # Items
            for idx, it in enumerate(zobj["items"]):
                px, py = world_to_ow(area, *it["xyz"])
                for sub_i, (iid, qty) in enumerate(it["items"]):
                    m = make_item_marker(f"{zkey}:item:{idx}:{sub_i}", "kanto", zname, px, py, iid, qty)
                    if m:
                        add_marker(m)
            # Hidden items
            for idx, hi in enumerate(zobj["hidden"]):
                px, py = world_to_ow(area, *hi["xyz"])
                best_iid = max(hi["drops"], key=lambda d: d[1])[0]
                best_name = item_names[best_iid]
                drop_desc = ", ".join(
                    f"{item_names[iid]} ({p}%)" if p else item_names[iid]
                    for iid, p in hi["drops"] if iid < len(item_names)
                )
                add_marker({
                    "id": f"{zkey}:hidden:{idx}",
                    "layer": "kanto",
                    "category": "hidden_item",
                    "title": f"Hidden: {best_name}",
                    "map": zname,
                    "x": px, "y": py,
                    "icon": f"assets/sprites/items/{slug(best_name)}.png",
                    "itemId": best_iid,
                    "details": f"Hidden respawning item (partner's tail wags nearby): {drop_desc}.",
                })
            # Trainers
            for idx, tr_p in enumerate(zobj["trainers"]):
                px, py = world_to_ow(area, *tr_p["xyz"])
                tr = trainers.get(tr_p["tid"])
                m = make_trainer_marker(f"{zkey}:tr:{tr_p['tid']}:{idx}", "kanto", zname, px, py, tr)
                if m:
                    add_marker(m)
            # Warps (record door positions & add Entrance markers to dungeons/gyms + Mart shops)
            seen_dst = set()
            for wi, w in enumerate(zobj["warps"]):
                dst = w["dst"]
                px, py = world_to_ow(area, *w["xyz"])
                if dst not in ow_door_for_area:
                    ow_door_for_area[dst] = (px, py, zname)
                if dst in seen_dst:
                    continue
                seen_dst.add(dst)
                # Dungeon / Gym entrance marker jumping to Layer 2
                if dst in area_first_zone:
                    dz = area_first_zone[dst]
                    _, _, _, _, bx, by, bw, bh = dungeon_transform[dz]
                    d_lbl = AREA_DISPLAY_NAMES.get(dst, ZONE_NAMES.get(dz, dst))
                    add_marker({
                        "id": f"{zkey}:warp:{dst}",
                        "layer": "kanto",
                        "category": "location",
                        "sub": "Entrance",
                        "title": f"Entrance: {d_lbl}",
                        "map": zname,
                        "x": px, "y": py,
                        "targetPoint": {"layer": "dungeons", "x": bx + bw // 2, "y": by + bh // 2, "name": d_lbl},
                        "details": f"Click to jump straight to {d_lbl} on the Dungeons & Gyms map.",
                    })
                # Poké Mart shop attached right on its overworld door
                elif dst.endswith("fs01") and mart_shop:
                    add_marker({
                        "id": f"{zkey}:shop:{dst}",
                        "layer": "kanto",
                        "category": "npc",
                        "sub": "Poké Mart",
                        "title": f"{zname} Poké Mart",
                        "map": zname,
                        "x": px, "y": py,
                        "shop": mart_shop,
                        "details": f"Standard Poké Mart ({len(mart_shop)} items unlocked by Badges).",
                    })

    # Special overworld door for S.S. Anne (from Vermilion Harbor t006r0301 -> t006r0302)
    if "t006r0301" in ow_zone_bounds and "t006r0302" in dungeon_transform:
        bx0, by0, bx1, by1, _ = ow_zone_bounds["t006r0301"]
        _, _, _, _, dbx, dby, dbw, dbh = dungeon_transform["t006r0302"]
        add_marker({
            "id": "t006r0301:warp:ssanne",
            "layer": "kanto",
            "category": "location",
            "sub": "Entrance",
            "title": "Entrance: S.S. Anne",
            "map": "Vermilion Harbor (S.S. Anne Pier)",
            "x": (bx0 + bx1) // 2, "y": by0 + (by1 - by0) // 2,
            "targetPoint": {"layer": "dungeons", "x": dbx + dbw // 2, "y": dby + dbh // 2, "name": "S.S. Anne"},
            "details": "Board the S.S. Anne (requires S.S. Ticket from Bill). Click to jump to the S.S. Anne decks.",
        })

    # Two-way Underground Path portals (overworld gatehouses r005u01..r008u01 wrap com_chika)
    chika_warps = {}
    for zobj in placements.get("com_chika", []):
        for w in zobj["warps"]:
            chika_warps[w["dst"]] = (zobj["zone"], w["xyz"])
    for u_area, u_label in (
        ("r005u01", "Underground Path (Routes 5–6)"),
        ("r006u01", "Underground Path (Routes 5–6)"),
        ("r007u01", "Underground Path (Routes 7–8)"),
        ("r008u01", "Underground Path (Routes 7–8)"),
    ):
        if u_area not in ow_door_for_area or u_area not in chika_warps:
            continue
        dz, (wx, wy, wz) = chika_warps[u_area]
        if dz not in dungeon_transform:
            continue
        dox, doy, dsc, _, _, _, _, _ = dungeon_transform[dz]
        dx_d = round(wx * dsc + dox)
        dy_d = round((wz - TILT * wy) * dsc + doy)
        kx, ky, kz = ow_door_for_area[u_area]
        add_marker({
            "id": f"{u_area}:warp:{dz}",
            "layer": "kanto",
            "category": "location",
            "sub": "Entrance",
            "title": f"Entrance: {u_label}",
            "map": kz,
            "x": kx, "y": ky,
            "targetPoint": {"layer": "dungeons", "x": dx_d, "y": dy_d, "name": u_label},
            "details": f"Click to jump straight to {u_label} on the Dungeons & Gyms map.",
        })
        add_marker({
            "id": f"{dz}:exit:{u_area}",
            "layer": "dungeons",
            "category": "location",
            "sub": "Exit",
            "title": f"Exit to {kz}",
            "map": ZONE_NAMES.get(dz, u_label),
            "x": dx_d, "y": dy_d,
            "targetPoint": {"layer": "kanto", "x": kx, "y": ky, "name": kz},
            "details": f"Return to {kz} on the Kanto Overworld map.",
        })

    # Process dungeon & gym layer markers
    for area in DUNGEON_AREA_SET:
        for zobj in placements.get(area, []):
            zkey = zobj["zone"]
            if zkey not in dungeon_transform:
                continue
            dox, doy, dsc, _, bx, by, bw, bh = dungeon_transform[zkey]
            zname = ZONE_NAMES.get(zkey, zkey)

            def to_dung(x, y, z):
                px = round(x * dsc + dox)
                py = round((z - TILT * y) * dsc + doy)
                return max(bx + 8, min(bx + bw - 8, px)), max(by + 8, min(by + bh - 8, py))

            for idx, it in enumerate(zobj["items"]):
                px, py = to_dung(*it["xyz"])
                if len(it["items"]) > 1:
                    best_iid = it["items"][0][0]
                    best_name = item_names[best_iid]
                    drop_desc = ", ".join(item_names[iid] for iid, _ in it["items"] if iid < len(item_names))
                    add_marker({
                        "id": f"{zkey}:item:{idx}:daily",
                        "layer": "dungeons",
                        "category": "hidden_item",
                        "title": f"Daily Drop: {best_name} (etc.)",
                        "map": zname,
                        "x": px, "y": py,
                        "icon": f"assets/sprites/items/{slug(best_name)}.png",
                        "itemId": best_iid,
                        "details": f"Daily respawning floor spot: {drop_desc}.",
                    })
                else:
                    for sub_i, (iid, qty) in enumerate(it["items"]):
                        m = make_item_marker(f"{zkey}:item:{idx}:{sub_i}", "dungeons", zname, px, py, iid, qty)
                        if m:
                            add_marker(m)

            for idx, hi in enumerate(zobj["hidden"]):
                px, py = to_dung(*hi["xyz"])
                best_iid = max(hi["drops"], key=lambda d: d[1])[0]
                best_name = item_names[best_iid]
                drop_desc = ", ".join(
                    f"{item_names[iid]} ({p}%)" if p else item_names[iid]
                    for iid, p in hi["drops"] if iid < len(item_names)
                )
                add_marker({
                    "id": f"{zkey}:hidden:{idx}",
                    "layer": "dungeons",
                    "category": "hidden_item",
                    "title": f"Hidden: {best_name}",
                    "map": zname,
                    "x": px, "y": py,
                    "icon": f"assets/sprites/items/{slug(best_name)}.png",
                    "itemId": best_iid,
                    "details": f"Hidden respawning item: {drop_desc}.",
                })

            for idx, tr_p in enumerate(zobj["trainers"]):
                px, py = to_dung(*tr_p["xyz"])
                tr = trainers.get(tr_p["tid"])
                m = make_trainer_marker(f"{zkey}:tr:{tr_p['tid']}:{idx}", "dungeons", zname, px, py, tr)
                if m:
                    add_marker(m)

            # Exit back to Kanto overworld if this room warps to an overworld area
            if area in ow_door_for_area and zkey == area_first_zone.get(area):
                kx, ky, kz = ow_door_for_area[area]
                add_marker({
                    "id": f"{zkey}:exit:kanto",
                    "layer": "dungeons",
                    "category": "location",
                    "sub": "Exit",
                    "title": f"Exit to {kz}",
                    "map": zname,
                    "x": bx + bw // 2, "y": by + bh - 24,
                    "targetPoint": {"layer": "kanto", "x": kx, "y": ky, "name": kz},
                    "details": f"Return to {kz} on the Kanto Overworld map.",
                })

    # Attach indoor items & trainers from small non-dungeon buildings right onto their overworld door!
    for area, zlist in placements.items():
        if area in AREA_OFFSETS or area in DUNGEON_AREA_SET or area.startswith(("test", "area_test", "gogo_play")):
            continue
        if area not in ow_door_for_area:
            continue
        dx_door, dy_door, src_zname = ow_door_for_area[area]
        bldg = AREA_DISPLAY_NAMES.get(area, area)
        prefix = f"Inside {bldg}: "
        j_off = 0
        for zobj in zlist:
            for idx, it in enumerate(zobj["items"]):
                for sub_i, (iid, qty) in enumerate(it["items"]):
                    m = make_item_marker(
                        f"{area}:in_item:{zobj['zone']}:{idx}:{sub_i}",
                        "kanto", src_zname, dx_door + (j_off % 3) * 14 - 14, dy_door + (j_off // 3) * 14,
                        iid, qty, prefix=prefix,
                    )
                    if m:
                        add_marker(m)
                        j_off += 1
            for idx, tr_p in enumerate(zobj["trainers"]):
                tr = trainers.get(tr_p["tid"])
                m = make_trainer_marker(
                    f"{area}:in_tr:{tr_p['tid']}:{idx}",
                    "kanto", src_zname, dx_door + (j_off % 3) * 14 - 14, dy_door + (j_off // 3) * 14,
                    tr, prefix=prefix,
                )
                if m:
                    add_marker(m)
                    j_off += 1

    # =========================================================================
    # 4. CURATED KEY LGPE MARKERS: GIFTS, STATICS, ALOLAN TRADES, SHOPS, TUTORS
    # =========================================================================
    def zone_center(layer, zkey):
        if layer == "kanto" and zkey in ow_zone_bounds:
            x0, y0, x1, y1, _ = ow_zone_bounds[zkey]
            return (x0 + x1) // 2, (y0 + y1) // 2
        if layer == "dungeons" and zkey in dungeon_transform:
            _, _, _, _, bx, by, bw, bh = dungeon_transform[zkey]
            return bx + bw // 2, by + bh // 2
        return None

    def door_or_center(area_key, fallback_zone, layer="kanto"):
        if area_key in ow_door_for_area:
            x, y, z = ow_door_for_area[area_key]
            return x, y, z
        c = zone_center(layer, fallback_zone)
        return (c[0], c[1], ZONE_NAMES.get(fallback_zone, fallback_zone)) if c else (0, 0, fallback_zone)

    # Celadon Dept. Store special shops (Evolution Stones with Ice Stone + TM Shop!)
    cx, cy, cz = door_or_center("t007r05", "town007")
    if stone_shop:
        add_marker({
            "id": "celadon:shop:stones",
            "layer": "kanto", "category": "npc", "sub": "Evolution Stones",
            "title": "Celadon Dept. Store 4F (Evolution Stones)",
            "map": cz, "x": cx - 18, "y": cy,
            "shop": stone_shop,
            "details": "Sells Fire, Water, Thunder, Leaf, and Ice Stones (Ice Stone also evolves Pikachu/Exeggcute/Cubone into Alolan forms with the Modified Evolutions mod!).",
        })
    if tm_shop:
        add_marker({
            "id": "celadon:shop:tms",
            "layer": "kanto", "category": "npc", "sub": "TM Shop",
            "title": "Celadon Dept. Store 2F (TM Counter)",
            "map": cz, "x": cx + 18, "y": cy,
            "shop": [{**it, "name": f"{it['name']} {tm_moves.get(it['name'], '')}".strip()} for it in tm_shop],
            "details": "Sells 8 TMs including Taunt, U-turn, Iron Tail, Waterfall, Shadow Ball, and Rock Slide.",
        })

    # Partner Move Tutors (Cerulean, Celadon, Fuchsia PokéCenters)
    tutors = [
        ("t004pc01", "town004", "Cerulean PokéCenter", "Teaches Partner Pikachu Zippy Zap / Partner Eevee Bouncy Bubble, Buzzy Buzz, Sizzly Slide."),
        ("t007pc01", "town007", "Celadon PokéCenter", "Teaches Partner Pikachu Splishy Splash / Partner Eevee Glitzy Glow, Baddy Bad."),
        ("t008pc01", "town008", "Fuchsia PokéCenter", "Teaches Partner Pikachu Floaty Fall / Partner Eevee Sappy Seed, Freezy Frost, Sparkly Swirl."),
    ]
    for pc, zf, label, det in tutors:
        tx, ty, tz = door_or_center(pc, zf)
        add_marker({
            "id": f"tutor:{pc}", "layer": "kanto", "category": "npc", "sub": "Move Tutor",
            "title": f"Partner Move Tutor ({label})", "map": tz, "x": tx - 20, "y": ty + 14,
            "details": det,
        })

    # S.S. Anne Captain (Chop Down) & 1F Cabin 5 Healer
    if "t006r0308" in dungeon_transform:
        _, _, _, _, bx, by, bw, bh = dungeon_transform["t006r0308"]
        add_marker({
            "id": "npc:t006r0308:captain", "layer": "dungeons", "category": "npc", "sub": "Secret Technique",
            "title": "S.S. Anne Captain (Chop Down)", "map": "S.S. Anne Captain's Office",
            "x": bx + bw // 2, "y": by + int(bh * 0.45),
            "details": "Rub the seasick Captain's back to teach your Partner Pokémon the Secret Technique Chop Down (required to enter Vermilion City Gym).",
        })
    if "t006r0314" in dungeon_transform:
        _, _, _, _, bx, by, bw, bh = dungeon_transform["t006r0314"]
        add_marker({
            "id": "npc:t006r0314:healer", "layer": "dungeons", "category": "npc", "sub": "Healer",
            "title": "S.S. Anne Rest Cabin (Heal)", "map": "S.S. Anne 1F Cabin 5",
            "x": bx + bw // 2, "y": by + int(bh * 0.45),
            "details": "Rest here to fully restore your party's HP and PP while aboard the S.S. Anne.",
        })

    # Alolan Form In-Game Trades in PokéCenters!
    alolan_trades = [
        ("t004pc01", "town004", "Rattata", "Alolan Rattata", None),
        ("t007pc01", "town007", "Sandshrew", "Alolan Sandshrew", "LGP"),
        ("t007pc01", "town007", "Vulpix", "Alolan Vulpix", "LGE"),
        ("t011pc01", "town011", "Raichu", "Alolan Raichu", None),
        ("t005pc01", "town005", "Diglett", "Alolan Diglett", None),
        ("t009pc01", "town009", "Meowth", "Alolan Meowth", "LGE"),
        ("t009pc01", "town009", "Grimer", "Alolan Grimer", "LGP"),
        ("t006pc01", "town006", "Geodude", "Alolan Geodude", None),
        ("t008pc01", "town008", "Marowak", "Alolan Marowak", None),
        ("t010champ01", "t010champ01", "Exeggutor", "Alolan Exeggutor", None),
    ]
    for idx, (pc, zf, give, recv, ver) in enumerate(alolan_trades):
        if pc == "t010champ01" and "t010champ01" in dungeon_transform:
            _, _, _, _, bx, by, bw, bh = dungeon_transform["t010champ01"]
            m = {
                "id": f"trade:alolan:{idx}", "layer": "dungeons", "category": "npc", "sub": "Alolan Trade",
                "title": f"Alolan Trade: {give} → {recv}", "map": "Indigo Plateau Lobby",
                "x": bx + bw // 2 + 40, "y": by + bh // 2,
                "trade": {"give": give, "receive": recv},
                "details": f"Repeatable NPC trade inside Indigo Plateau Lobby: trade Kanto {give} for {recv}.",
            }
        else:
            tx, ty, tz = door_or_center(pc, zf)
            m = {
                "id": f"trade:alolan:{idx}", "layer": "kanto", "category": "npc", "sub": "Alolan Trade",
                "title": f"Inside PokéCenter: Trade {give} → {recv}", "map": tz,
                "x": tx + 20, "y": ty + 14,
                "trade": {"give": give, "receive": recv},
                "details": f"Repeatable Alolan trade inside {tz} Pokémon Center: trade Kanto {give} for {recv}.",
            }
        if ver:
            m["ver"] = ver
        add_marker(m)

    # Gift & Static Pokémon
    gifts_statics = [
        ("kanto", "t001r03", "town001", "Partner Pikachu", "Gift: Partner Pikachu (Lv. 5)", "LGP", "Starter received from Professor Oak in Pallet Town. Boosted 430 BST & exclusive tutor moves."),
        ("kanto", "t001r03", "town001", "Partner Eevee", "Gift: Partner Eevee (Lv. 5)", "LGE", "Starter received from Professor Oak in Pallet Town. Boosted 435 BST & 9 exclusive tutor moves."),
        ("kanto", "r003pc01", "road004_1", "Magikarp", "Gift: Magikarp Salesman (Lv. 5)", None, "Sold for ₽500 inside the Route 4 Pokémon Center before Mt. Moon."),
        ("kanto", "t004r03", "town004", "Bulbasaur", "Gift: Bulbasaur (Lv. 12)", None, "Given by a girl in the house west of Cerulean Pokémon Center once you've caught 30+ Pokémon."),
        ("kanto", ("area04", 9900.0, 50.0, -4575.0), "road024", "Charmander", "Gift: Charmander (Lv. 14)", None, "Given by a Trainer on the northwest plateau of Route 24 once you've caught 50+ Pokémon."),
        ("kanto", None, "town006", "Squirtle", "Gift: Squirtle (Lv. 16)", None, "Given by Officer Jenny in Vermilion City once you've caught 60+ Pokémon."),
        ("kanto", None, "town006", "Arcanine", "Gift: Rideable Arcanine (Lv. 16)", "LGP", "Given by the Fan Club Chairman in Vermilion City after catching 5 Growlithe."),
        ("kanto", None, "town006", "Persian", "Gift: Rideable Persian (Lv. 16)", "LGE", "Given by the Fan Club Chairman in Vermilion City after catching 5 Meowth."),
        ("kanto", None, "town011", "Porygon", "Gift: Porygon (Lv. 34)", None, "Given by a Silph employee standing outside Saffron Pokémon Center after liberating Silph Co."),
        ("kanto", None, "road012_2", "Snorlax", "Static: Snorlax (Lv. 34)", None, "Sleeping on Route 12 — wake with the Poké Flute after rescuing Mr. Fuji."),
        ("kanto", None, "road016_2", "Snorlax", "Static: Snorlax (Lv. 34)", None, "Sleeping on Route 16 — wake with the Poké Flute to unlock Pokémon Road."),
        ("dungeons", None, "r004d0103", "Omanyte", "Static Fossil: Helix Fossil (Omanyte) / Dome Fossil (Kabuto)", None, "Choose Helix Fossil (Omanyte) or Dome Fossil (Kabuto) after defeating Super Nerd Miguel in Mt. Moon B2F. Revive at Cinnabar Lab."),
        ("dungeons", None, "t003r0101", "Aerodactyl", "Gift Fossil: Old Amber (Aerodactyl)", None, "Enter Pewter Museum's side entrance using Chop Down to receive Old Amber. Revive at Cinnabar Lab."),
        ("dungeons", None, "t011r0501", "Hitmonlee", "Gift: Hitmonlee or Hitmonchan (Lv. 30)", None, "Defeat Karate Master Koichi in the Saffron Fighting Dojo to choose Hitmonlee or Hitmonchan."),
        ("dungeons", None, "t011r0407", "Lapras", "Gift: Lapras (Lv. 34)", None, "Given by a Silph Co. employee in the northwest room of Silph Co. 7F."),
        ("dungeons", None, "r010r0101", "Zapdos", "Static Legendary: Zapdos (Lv. 50)", None, "At the end of the Power Plant (requires Sea Skim on Route 10). Defeat within 5 minutes to catch!"),
        ("dungeons", None, "r020d0105_1", "Articuno", "Static Legendary: Articuno (Lv. 50)", None, "Push boulders to slow the current in Seafoam Islands B4F. Defeat within 5 minutes to catch!"),
        ("dungeons", None, "r023d0102", "Moltres", "Static Legendary: Moltres (Lv. 50)", None, "Found on a central ledge in Victory Road 2F. Defeat within 5 minutes to catch!"),
        ("dungeons", None, "t004d0103", "Mewtwo", "Static Legendary: Mewtwo (Lv. 70)", None, "Post-Champion encounter in Cerulean Cave B1F. Defeat within 5 minutes to catch (also grants Mewtwonite X & Y after defeating Green)!"),
    ]
    for idx, (layer, area_k, zkey, sp, title, ver, det) in enumerate(gifts_statics):
        if layer == "kanto":
            if isinstance(area_k, tuple):
                px, py = world_to_ow(*area_k)
                zm = ZONE_NAMES.get(zkey, zkey)
            elif area_k:
                px, py, zm = door_or_center(area_k, zkey, "kanto")
            else:
                px, py = zone_center("kanto", zkey)
                zm = ZONE_NAMES.get(zkey, zkey)
        else:
            c = zone_center("dungeons", zkey)
            if not c:
                continue
            px, py = c
            zm = ZONE_NAMES.get(zkey, zkey)
        m = {
            "id": f"lgpe:poke:{idx}", "layer": layer, "category": "pokemon",
            "species": sp, "title": title, "map": zm,
            "x": px, "y": py, "details": det,
        }
        if ver:
            m["ver"] = ver
        add_marker(m)

    # =========================================================================
    # 5. STORY BOSSES, GYM LEADERS, ELITE FOUR, CHAMPION & SUPERBOSSES FROM ROM
    # (Event-triggered bosses are NPCs in placement.gfpak rather than field[15])
    # =========================================================================
    # (tid, layer, zkey, title_override, ver_or_None, dy_frac, dx_off, details)
    story_bosses = [
        # Gym Leaders + Post-Game Rematches
        (5,   "dungeons", "t003gym01", "Gym Leader Brock", None, 0.25, 0, "Boulder Badge · Rewards TM01 Headbutt. Entry req: show a Grass or Water Pokémon."),
        (420, "dungeons", "t003gym01", "Gym Leader Brock (Rematch)", None, 0.25, 42, "Post-Champion daily rematch."),
        (9,   "dungeons", "t004gym01", "Gym Leader Misty", None, 0.22, 0, "Cascade Badge · Rewards TM29 Scald. Entry req: Pokémon Lv. 15+."),
        (421, "dungeons", "t004gym01", "Gym Leader Misty (Rematch)", None, 0.22, 42, "Post-Champion daily rematch."),
        (15,  "dungeons", "t006gym01", "Gym Leader Lt. Surge", None, 0.22, 0, "Thunder Badge · Rewards TM36 Thunderbolt. Entry req: Chop Down tree outside."),
        (423, "dungeons", "t006gym01", "Gym Leader Lt. Surge (Rematch)", None, 0.22, 42, "Post-Champion daily rematch."),
        (18,  "dungeons", "t007gym01", "Gym Leader Erika", None, 0.28, 0, "Rainbow Badge · Rewards TM53 Mega Drain. Entry req: show a cute Pokémon."),
        (422, "dungeons", "t007gym01", "Gym Leader Erika (Rematch)", None, 0.28, 42, "Post-Champion daily rematch."),
        (36,  "dungeons", "t008gym01", "Gym Leader Koga", None, 0.35, 0, "Soul Badge · Rewards TM27 Toxic. Entry req: 50+ species registered in Pokédex."),
        (425, "dungeons", "t008gym01", "Gym Leader Koga (Rematch)", None, 0.35, 42, "Post-Champion daily rematch."),
        (35,  "dungeons", "t011gym01", "Gym Leader Sabrina", None, 0.18, 0, "Marsh Badge · Rewards TM33 Calm Mind. Entry req: Pokémon Lv. 45+."),
        (424, "dungeons", "t011gym01", "Gym Leader Sabrina (Rematch)", None, 0.18, 42, "Post-Champion daily rematch."),
        (37,  "dungeons", "t009gym01", "Gym Leader Blaine", None, 0.25, 0, "Volcano Badge · Rewards TM46 Fire Blast. Quiz Gym!"),
        (426, "dungeons", "t009gym01", "Gym Leader Blaine (Rematch)", None, 0.25, 42, "Post-Champion daily rematch."),
        (38,  "dungeons", "t002gym01", "Gym Leader Giovanni", None, 0.16, 0, "Earth Badge · Rewards TM41 Earthquake. Unlocks Indigo Plateau."),
        (427, "dungeons", "t002gym01", "Gym Leader Blue (Rematch)", None, 0.16, 46, "Post-Champion daily rematch (Blue takes over Viridian Gym)."),
        # Elite Four & Champion Trace (+ Rematches)
        (41,  "dungeons", "t010champ02", "Elite Four Lorelei", None, 0.35, 0, "Ice-type specialist — Elite Four #1."),
        (414, "dungeons", "t010champ02", "Elite Four Lorelei (Rematch)", None, 0.35, 40, "Post-Champion rematch (adds Alolan Sandslash)."),
        (42,  "dungeons", "t010champ03", "Elite Four Bruno", None, 0.35, 0, "Fighting-type specialist — Elite Four #2."),
        (415, "dungeons", "t010champ03", "Elite Four Bruno (Rematch)", None, 0.35, 40, "Post-Champion rematch (adds Alolan Golem)."),
        (43,  "dungeons", "t010champ04", "Elite Four Agatha", None, 0.35, 0, "Ghost/Poison specialist — Elite Four #3."),
        (416, "dungeons", "t010champ04", "Elite Four Agatha (Rematch)", None, 0.35, 40, "Post-Champion rematch (adds Alolan Marowak)."),
        (44,  "dungeons", "t010champ05", "Elite Four Lance", None, 0.35, 0, "Dragon-type specialist — Elite Four #4."),
        (417, "dungeons", "t010champ05", "Elite Four Lance (Rematch)", None, 0.35, 40, "Post-Champion rematch (Mega Charizard X + Alolan Exeggutor)."),
        (45,  "dungeons", "t010champ06", "Champion Trace", "LGP", 0.35, -18, "Pokémon League Champion (Let's Go, Pikachu! team with Jolteon)."),
        (46,  "dungeons", "t010champ06", "Champion Trace", "LGE", 0.35, 18, "Pokémon League Champion (Let's Go, Eevee! team with Raichu)."),
        (418, "dungeons", "t010champ06", "Champion Trace (Rematch)", "LGP", 0.45, -18, "Post-Champion rematch (Let's Go, Pikachu!)."),
        (419, "dungeons", "t010champ06", "Champion Trace (Rematch)", "LGE", 0.45, 18, "Post-Champion rematch (Let's Go, Eevee!)."),
        # Rival Trace story encounters
        (1,   "kanto",    "town001",   "Rival Trace (Pallet Town)", "LGP", 0.55, -24, "First battle in Pallet Town after getting your partner."),
        (2,   "kanto",    "town001",   "Rival Trace (Pallet Town)", "LGE", 0.55, 24, "First battle in Pallet Town after getting your partner."),
        (3,   "kanto",    "road022",   "Rival Trace (Route 22 Early)", "LGP", 0.5, -20, "Optional early battle west of Viridian City."),
        (4,   "kanto",    "road022",   "Rival Trace (Route 22 Early)", "LGE", 0.5, 20, "Optional early battle west of Viridian City."),
        (10,  "kanto",    "road024",   "Rival Trace (Nugget Bridge)", "LGP", 0.72, -20, "Battle entering Route 24 north of Cerulean City."),
        (11,  "kanto",    "road024",   "Rival Trace (Nugget Bridge)", "LGE", 0.72, 20, "Battle entering Route 24 north of Cerulean City."),
        (13,  "dungeons", "t006r0303", "Rival Trace (S.S. Anne)", "LGP", 0.5, -20, "Battle on S.S. Anne 2F before the Captain's Office."),
        (14,  "dungeons", "t006r0303", "Rival Trace (S.S. Anne)", "LGE", 0.5, 20, "Battle on S.S. Anne 2F before the Captain's Office."),
        (16,  "dungeons", "t005r0302", "Rival Trace (Pokémon Tower)", "LGP", 0.5, -20, "Battle on Pokémon Tower 2F."),
        (17,  "dungeons", "t005r0302", "Rival Trace (Pokémon Tower)", "LGE", 0.5, 20, "Battle on Pokémon Tower 2F."),
        (30,  "dungeons", "t011r0407", "Rival Trace (Silph Co.)", "LGP", 0.5, -20, "Battle on Silph Co. 7F."),
        (31,  "dungeons", "t011r0407", "Rival Trace (Silph Co.)", "LGE", 0.5, 20, "Battle on Silph Co. 7F."),
        (39,  "kanto",    "road022",   "Rival Trace (Route 22 Late)", "LGP", 0.42, -20, "Battle on Route 22 heading toward Indigo Plateau."),
        (40,  "kanto",    "road022",   "Rival Trace (Route 22 Late)", "LGE", 0.42, 20, "Battle on Route 22 heading toward Indigo Plateau."),
        # Team Rocket bosses, Blue, Koichi, Mina, Green, Red
        (22,  "dungeons", "t007r0804", "Team Rocket Admin Archer (Hideout)", None, 0.55, -24, "Guards Giovanni in Rocket Hideout B4F."),
        (23,  "dungeons", "t007r0804", "Team Rocket Boss Giovanni (Hideout)", None, 0.35, 0, "Defeat to earn the Silph Scope for Pokémon Tower!"),
        (27,  "dungeons", "t011r0401", "Pokémon Trainer Blue (Silph Co.)", None, 0.5, 0, "Battle Blue at Silph Co. before raiding the upper floors."),
        (28,  "dungeons", "t011r0411", "Team Rocket Admin Archer (Silph Co.)", None, 0.55, -24, "Guards the President's Office on Silph Co. 11F."),
        (34,  "dungeons", "t011r0411", "Team Rocket Boss Giovanni (Silph Co.)", None, 0.32, 0, "Defeat to liberate Silph Co. and receive the Master Ball!"),
        (47,  "dungeons", "t011r0501", "Karate Master Koichi", None, 0.28, 0, "Defeat to choose Hitmonlee or Hitmonchan (Lv. 30)."),
        (601, "kanto",    "t006r0301", "Pokémon Trainer Mina", None, 0.5, -24, "Battle Mina at Vermilion Harbor before S.S. Anne departs."),
        (52,  "kanto",    "t006r0301", "Pokémon Trainer Mina (Rematch)", None, 0.5, 24, "Post-Champion daily rematch at Vermilion Harbor (rewards Bottle Cap!)."),
        (49,  "dungeons", "t004d0103", "Pokémon Trainer Green", None, 0.45, 36, "Appears in Cerulean Cave B1F after catching Mewtwo. Defeat to receive Mewtwonite X & Y!"),
        (597, "kanto",    "town010",   "Pokémon Trainer Red", None, 0.45, 0, "Ultimate post-game superboss outside Indigo Plateau (unlocks after defeating 6 Master Trainers)."),
    ]
    for tid, layer, zkey, title_ov, ver, dy_f, dx_off, det in story_bosses:
        tr = trainers.get(tid)
        if not tr or not tr["party"]:
            continue
        if layer == "kanto" and zkey in ow_zone_bounds:
            x0, y0, x1, y1, _ = ow_zone_bounds[zkey]
            px = (x0 + x1) // 2 + dx_off
            py = int(y0 + (y1 - y0) * dy_f)
            zm = ZONE_NAMES.get(zkey, zkey)
        elif layer == "dungeons" and zkey in dungeon_transform:
            _, _, _, _, bx, by, bw, bh = dungeon_transform[zkey]
            px = bx + bw // 2 + dx_off
            py = int(by + bh * dy_f)
            zm = ZONE_NAMES.get(zkey, zkey)
        else:
            continue
        m = {
            "id": f"{zkey}:boss:{tid}",
            "layer": layer,
            "category": "gym",
            "title": title_ov,
            "map": zm,
            "x": px, "y": py,
            "double": tr["double"],
            "party": tr["party"],
            "details": det,
        }
        if ver:
            m["ver"] = ver
        add_marker(m)

    # Scripted Gym & Dungeon Trainers (triggered by scripts/events instead of placement field[15])
    scripted_trainers = [
        # Cerulean City Gym — the 3 Sensational Sisters on the pool walkway
        (408, "dungeons", "t004gym01", None, 0.72, 0, "Cerulean Gym Trainer #1 (Sensational Sister)."),
        (409, "dungeons", "t004gym01", None, 0.56, 36, "Cerulean Gym Trainer #2 (Sensational Sister)."),
        (410, "dungeons", "t004gym01", None, 0.39, -36, "Cerulean Gym Trainer #3 (Sensational Sister)."),
        # Cinnabar Island Gym — Quiz Show Trainers
        (333, "dungeons", "t009gym01", None, 0.72, -52, "Cinnabar Gym Quiz Trainer (battles if you answer incorrectly)."),
        (334, "dungeons", "t009gym01", None, 0.72, 52, "Cinnabar Gym Quiz Trainer (battles if you answer incorrectly)."),
        (337, "dungeons", "t009gym01", None, 0.54, -52, "Cinnabar Gym Quiz Trainer (battles if you answer incorrectly)."),
        (338, "dungeons", "t009gym01", None, 0.54, 52, "Cinnabar Gym Quiz Trainer (battles if you answer incorrectly)."),
        # Mt. Moon B2F — Fossil Guardian
        (6,   "dungeons", "r004d0103", None, 0.45, -48, "Guards the Helix Fossil and Dome Fossil in Mt. Moon B2F."),
    ]
    for tid, layer, zkey, ver, dy_f, dx_off, det in scripted_trainers:
        tr = trainers.get(tid)
        if not tr or not tr["party"] or zkey not in dungeon_transform:
            continue
        _, _, _, _, bx, by, bw, bh = dungeon_transform[zkey]
        m = {
            "id": f"{zkey}:tr:script:{tid}",
            "layer": layer,
            "category": "trainer",
            "title": tr["title"],
            "map": ZONE_NAMES.get(zkey, zkey),
            "x": bx + bw // 2 + dx_off,
            "y": int(by + bh * dy_f),
            "double": tr["double"],
            "party": tr["party"],
            "details": det,
        }
        if ver:
            m["ver"] = ver
        add_marker(m)

    # Combine Jessie & James double battles
    jj_battles = [
        (7, 8,   "dungeons", "r004d0103", "Team Rocket Jessie & James (Mt. Moon)", "Double battle in Mt. Moon B2F right before choosing your Fossil."),
        (20, 21, "dungeons", "t007r0804", "Team Rocket Jessie & James (Hideout)", "Double battle in Rocket Hideout B4F."),
        (24, 25, "dungeons", "t005r0306", "Team Rocket Jessie & James (Pokémon Tower)", "Double battle on Pokémon Tower 6F before rescuing Mr. Fuji."),
        (32, 33, "dungeons", "t011r0411", "Team Rocket Jessie & James (Silph Co.)", "Double battle on Silph Co. 11F before Archer and Giovanni."),
    ]
    for t1, t2, layer, zkey, title, det in jj_battles:
        tr1, tr2 = trainers.get(t1), trainers.get(t2)
        c = zone_center(layer, zkey)
        if not (tr1 and tr2 and c):
            continue
        add_marker({
            "id": f"{zkey}:boss:jj:{t1}",
            "layer": layer, "category": "gym", "title": title,
            "map": ZONE_NAMES.get(zkey, zkey),
            "x": c[0] - 28, "y": c[1],
            "double": True,
            "party": tr1["party"] + tr2["party"],
            "details": det,
        })

    # Quick jumps for Kanto towns & key dungeons
    quick_jumps = []
    for zkey, label in [
        ("town001", "Pallet"), ("town002", "Viridian"), ("town003", "Pewter"),
        ("town004", "Cerulean"), ("town006", "Vermilion"), ("town005", "Lavender"),
        ("town007", "Celadon"), ("town011", "Saffron"), ("town008", "Fuchsia"),
        ("town009", "Cinnabar"), ("town010", "Indigo Plateau"),
    ]:
        c = zone_center("kanto", zkey)
        if c:
            quick_jumps.append({"name": label, "layer": "kanto", "x": c[0], "y": c[1]})
    for zkey, label in [
        ("forest001", "Viridian Forest"), ("r004d0101", "Mt. Moon"), ("t007r0801", "Rocket Hideout"),
        ("t005r0301", "Pokémon Tower"), ("t011r0401", "Silph Co."), ("r010r0101", "Power Plant"),
        ("r020d0101", "Seafoam Islands"), ("r023d0101", "Victory Road"), ("t004d0101", "Cerulean Cave"),
        ("t010champ01", "Pokémon League"),
    ]:
        c = zone_center("dungeons", zkey)
        if c:
            quick_jumps.append({"name": label, "layer": "dungeons", "x": c[0], "y": c[1]})

    map_obj = {
        "meta": {
            "id": GAME_ID,
            "game": "Pokémon: Let's Go, Pikachu! & Eevee!",
            "short": "LGPE",
            "region": "Kanto",
            "source": "Pokémon: Let's Go, Pikachu! Switch RomFS + Modified Evolutions mod (#529538)",
            "generatedAt": time.strftime("%Y-%m-%d %H:%M:%S"),
            "versions": ["LGP", "LGE"],
            "totalLayers": 2,
            "totalMarkers": len(markers),
            "spriteBase": "assets/sprites/lgpe/",
        },
        "speciesTypes": species_types,
        "layers": [
            {
                "id": "kanto",
                "name": "Kanto Overworld",
                "image": "assets/maps/lgpe/kanto.png",
                "width": ow_w,
                "height": ow_h,
                "zones": ow_zones,
            },
            {
                "id": "dungeons",
                "name": "Dungeons, Caves & Gyms",
                "image": "assets/maps/lgpe/dungeons.png",
                "width": CANVAS_W,
                "height": dung_h,
                "zones": dung_zones,
            },
        ],
        "quickJumps": quick_jumps,
        "markers": markers,
    }

    out_js = OUT_DATA / "map.js"
    js = (
        'window.GAME_DATA = window.GAME_DATA || {}; '
        'window.GAME_DATA["lgpe"] = window.GAME_DATA["lgpe"] || {};\n'
        'window.GAME_DATA["lgpe"].map = ' + json.dumps(map_obj, ensure_ascii=False, separators=(",", ":")) + ";\n"
    )
    out_js.write_text(js, encoding="utf-8")

    from collections import Counter
    cats = Counter(m["category"] for m in markers)
    print(f"[{time.time()-t0:.1f}s] Wrote {out_js}: {len(markers)} markers {dict(cats)}, {len(ow_zones)} OW zones, {len(dung_zones)} dungeon/gym rooms.")


if __name__ == "__main__":
    main()
