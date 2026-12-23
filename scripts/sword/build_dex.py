#!/usr/bin/env python3
"""Build assets/data/sword/dex.js from Sword's own personal, learnset, evolution, egg move and move tables."""

import json
import struct
import sys

from gfdata import BIN, u, val
from icons import PERSONAL, REC, ROOT
from mons import (ABILITIES, ARMOR_TUTORS, FORMS, ITEMS, MACHINE, MOVES, SPECIES, TR_MOVES, TM_MOVES,
                  TYPE_TUTORS, TYPES, labels, mon)

sys.path.insert(0, str(ROOT / "scripts" / "lgpe"))
from build_lgpe_dex import EGG_GROUPS, GEN7_TYPE_CHART, GROWTH_NAMES, gender_str  # noqa: E402

OUT = ROOT / "assets" / "data" / "sword" / "dex.js"
CATS = ["Status", "Physical", "Special"]
DEXES = [("Galar", 0x5C), ("Isle of Armor", 0xAC), ("Crown Tundra", 0xAE)]
CLOSE = "Level up with high friendship"
LEARN = (BIN / "pml" / "waza_oboe" / "wazaoboe_total.bin").read_bytes()


def evo_text(kind, arg, lv, form):
    at = f"Level {lv}" if lv else "Level up"
    return {
        1: CLOSE, 2: f"{CLOSE} (day)", 3: f"{CLOSE} (night)", 4: at, 5: "Trade",
        6: f"Trade holding {ITEMS[arg]}", 7: "Trade Karrablast for Shelmet", 8: ITEMS[arg] if kind == 8 else "",
        9: f"{at} (Attack higher than Defense)", 10: f"{at} (Attack equal to Defense)",
        11: f"{at} (Defense higher than Attack)", 14: at, 16: "Level up with high beauty (not possible in Sword)",
        17: f"{ITEMS[arg]} (male)" if kind == 17 else "", 18: f"{ITEMS[arg]} (female)" if kind == 18 else "",
        19: f"Level up holding {ITEMS[arg]} (day)" if kind == 19 else "",
        20: f"Level up holding {ITEMS[arg]} (night)" if kind == 20 else "",
        21: f"Level up knowing {MOVES[arg]}" if kind == 21 else "",
        22: f"Level up with {SPECIES[arg]} in the party" if kind == 22 else "",
        23: f"{at} (male)", 24: f"{at} (female)", 28: f"{at} holding the console upside down",
        29: "Level up with high friendship and a Fairy-type move", 30: f"{at} with a Dark-type Pokémon in the party",
        31: f"{at} while it is raining", 32: f"{at} (day)", 33: f"{at} (night)", 34: f"{at} (female)",
        36: at, 40: f"{at} (dusk, 7:00-7:59 p.m., Own Tempo Rockruff)",
        43: "Land 3 critical hits in one battle", 44: "Lose at least 49 HP, then walk under the arch in Dusty Bowl",
        45: "Give it a Sweet, then spin", 46: f"{at} (by nature)", 47: f"{at} (by nature)",
        48: "Scroll of Darkness (Tower of Darkness)", 49: "Scroll of Waters (Tower of Waters)",
    }[kind]


def evolutions(idx):
    b = (BIN / "pml" / "evolution" / f"evo_{idx:03d}.bin").read_bytes()
    out = []
    for o in range(0, len(b) - 7, 8):
        kind, arg, sp, form, lv = struct.unpack_from("<HHHBB", b, o)
        if not kind or kind == 16 or (kind == 36 and arg != 44):  # 44 is Sword
            continue
        if not PERSONAL[sp * REC + 0x21] & 0x40:
            continue
        e = {"into": mon(sp, form), "text": evo_text(kind, arg, lv, form)}
        if e not in out:
            out.append(e)
    # Several ways to reach the same Pokémon read best as one line.
    merged = {}
    for e in out:
        merged.setdefault(e["into"], []).append(e["text"])
    return [{"into": k, "text": " or ".join(v)} for k, v in merged.items()]


def learnset(idx):
    out = []
    for o in range(idx * 0x104, idx * 0x104 + 0x104, 4):
        mv, lv = struct.unpack_from("<HH", LEARN, o)
        if mv == 0xFFFF:
            break
        out.append([lv, MOVES[mv]])
    return out


def egg_moves(nat, form):
    d = BIN / "pml" / "tamagowaza"
    b = (d / f"tamagowaza_{nat:04d}.bin").read_bytes()
    if len(b) < 4:
        return []
    first = u(b, "H", 0)
    if form and first > nat:
        b = (d / f"tamagowaza_{first + form - 1:04d}.bin").read_bytes()
    n = u(b, "H", 2)
    return [MOVES[u(b, "H", 4 + 2 * i)] for i in range(n)]


def bits(p, off, moves):
    v = int.from_bytes(p[off : off + 16], "little")
    return [i for i in range(len(moves)) if v >> i & 1]


def main():
    flavor, kinds = labels("zukan_comment_A"), labels("zkn_type")
    tag = {f"TM{i:02d}": MOVES[m] for i, m in enumerate(TM_MOVES)}
    tag.update({f"TR{i:02d}": MOVES[m] for i, m in enumerate(TR_MOVES)})
    assert all(tag[c] == m for c, m in MACHINE.values())
    species, used = [], set(tag.values())
    for nat in range(1, len(SPECIES)):
        base = PERSONAL[nat * REC : (nat + 1) * REC]
        if not base[0x21] & 0x40:
            continue
        for form in [0] + sorted(f for n, f in FORMS if n == nat):
            idx = nat if not form else u(base, "H", 0x1E) + form - 1
            p = PERSONAL[idx * REC : (idx + 1) * REC]
            t = list(dict.fromkeys(TYPES[x] for x in p[6:8]))
            ab = [ABILITIES[u(p, "H", o)] for o in (0x18, 0x1A, 0x1C)]
            held = {}
            for o, c in ((0x0C, 50), (0x0E, 5), (0x10, 1)):
                it = u(p, "H", o)
                if it:
                    held[ITEMS[it]] = held.get(ITEMS[it], 0) + c
            if len(held) == 1 and sum(held.values()) == 56:
                held = {k: 100 for k in held}
            name, ls = mon(nat, form), learnset(idx)
            tutor = [MOVES[TYPE_TUTORS[i]] for i in bits(p[0x38:0x3C], 0, TYPE_TUTORS)]
            tutor += [MOVES[ARMOR_TUTORS[i]] for i in bits(p[0xA8:0xAC], 0, ARMOR_TUTORS)]
            eggs = egg_moves(nat, form)
            used.update([m for _, m in ls] + tutor + eggs)
            nums = {n: u(p, "H", o) for n, o in DEXES}
            f3 = f"{nat:03d}_{form:03d}"
            species.append({
                "id": nat, "nat": nat, "name": name, "types": t,
                "stats": [p[0], p[1], p[2], p[4], p[5], p[3]],
                "abilities": list(dict.fromkeys(ab)), "hiddenAbility": ab[2] if ab[2] not in ab[:2] else None,
                "catchRate": p[8], "exp": u(p, "H", 0x22), "growth": GROWTH_NAMES[p[0x15]],
                "eggGroups": list(dict.fromkeys(EGG_GROUPS[g] for g in p[0x16:0x18] if g in EGG_GROUPS)),
                "gender": gender_str(p[0x12]),
                "heldItems": [f"{k} ({v}%)" for k, v in held.items()],
                "evolutions": evolutions(idx), "learnset": ls,
                "tmhm": [f"TM{i:02d}" for i in bits(p, 0x28, TM_MOVES)] + [f"TR{i:02d}" for i in bits(p, 0x3C, TR_MOVES)],
                "tutor": tutor, "eggMoves": eggs,
                "category": (kinds.get(f"ZKN_TYPE_{f3}") or kinds[f"ZKN_TYPE_{nat:03d}"]).replace(" Pokémon", ""),
                "height": round(u(p, "H", 0x24) / 10),  # stored in cm
                "weight": u(p, "H", 0x26),
                "flavor": (flavor.get(f"ZKN_COMMENT_A_{f3}") or flavor.get(f"ZKN_COMMENT_A_{nat:03d}_000") or "").replace("\n", " ").replace("’", "'"),
                "spriteKey": f"{nat}_{form}", "dexNo": {k: v for k, v in nums.items() if v}, "prevo": None,
            })
    by = {s["name"]: s for s in species}
    for s in species:
        for e in s["evolutions"]:
            if e["into"] in by and not by[e["into"]]["prevo"]:
                by[e["into"]]["prevo"] = s["name"]
    # Moves only trainers use (Zacian's Behemoth Bash) are in no learnset.
    text = (OUT.parent / "map.js").read_text(encoding="utf-8")
    for m in json.loads(text[text.index(".map = ") + 7:].rstrip().rstrip(";"))["markers"]:
        used.update(mv for mon in m.get("party") or [] for mv in mon.get("moves") or [])
    moves = {}
    for i in range(1, len(MOVES)):
        f = BIN / "pml" / "waza" / f"waza{i:04d}.wazabin"
        if MOVES[i] in used and f.exists():
            d = f.read_bytes()
            t = u(d, "I", 0)
            g = lambda k: val(d, t, k, "B")  # noqa: E731
            acc = g(7)
            moves[MOVES[i]] = {"type": TYPES[g(3)], "cat": CATS[g(5)], "power": g(6), "acc": 0 if acc > 100 else acc, "pp": g(8)}
    missing = used - set(moves)
    assert not missing, missing
    dex = {"gen": 8, "types": TYPES, "species": species, "moves": moves, "tms": tag, "typeChart": GEN7_TYPE_CHART}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write('window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["sword"] = window.GAME_DATA["sword"] || {};\n')
        fh.write('window.GAME_DATA["sword"].dex = ')
        json.dump(dex, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\n")
    print(len(species), "entries,", len(moves), "moves,", OUT.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
