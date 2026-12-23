"""Names shared by the Sword builders: species, forms, items, moves and the machine lists."""

import re
import sys
from pathlib import Path

from gfdata import BIN, ahtb, u

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "lgpe"))
from extract_sprites import read_text_file as text  # noqa: E402

TEXT = BIN / "message" / "English" / "common"
SPECIES = text(TEXT / "monsname.dat")
ITEMS = text(TEXT / "itemname.dat")
MOVES = text(TEXT / "wazaname.dat")
ABILITIES = text(TEXT / "tokusei.dat")
NATURES = text(TEXT / "seikaku.dat")

SPECIES = [s.replace("’", "'") for s in SPECIES]
ITEMS = [re.sub(r"\s+", " ", s.replace("’", "'")).strip() for s in ITEMS]
MOVES = [s.replace("’", "'") for s in MOVES]
ABILITIES = [s.replace("’", "'") for s in ABILITIES]

TYPES = ["Normal", "Fighting", "Flying", "Poison", "Ground", "Rock", "Bug", "Ghost", "Steel",
         "Fire", "Water", "Grass", "Electric", "Psychic", "Ice", "Dragon", "Dark", "Fairy"]

_ALOLA = [26, 27, 28, 37, 38, 50, 51, 53, 103, 105]
_GALAR = [77, 78, 79, 83, 110, 122, 144, 145, 146, 199, 222, 263, 264, 554, 562, 618]

# (national number, form) -> name. Only forms with their own typing, stats, abilities or moves.
# Forms that exist only in the middle of a battle are left out.
FORMS = {(n, 1): f"Alolan {SPECIES[n]}" for n in _ALOLA}
FORMS.update({(n, 1): f"Galarian {SPECIES[n]}" for n in _GALAR})
FORMS.update({
    (52, 1): "Alolan Meowth", (52, 2): "Galarian Meowth", (80, 2): "Galarian Slowbro",
    (555, 2): "Galarian Darmanitan",
    (479, 1): "Heat Rotom", (479, 2): "Wash Rotom", (479, 3): "Frost Rotom", (479, 4): "Fan Rotom", (479, 5): "Mow Rotom",
    (487, 1): "Giratina (Origin)", (550, 1): "Basculin (Blue-Striped)",
    (641, 1): "Tornadus (Therian)", (642, 1): "Thundurus (Therian)", (645, 1): "Landorus (Therian)",
    (646, 1): "White Kyurem", (646, 2): "Black Kyurem",
    (678, 1): "Meowstic (Female)",
    (710, 1): "Pumpkaboo (Small)", (710, 2): "Pumpkaboo (Large)", (710, 3): "Pumpkaboo (Super)",
    (711, 1): "Gourgeist (Small)", (711, 2): "Gourgeist (Large)", (711, 3): "Gourgeist (Super)",
    (718, 1): "Zygarde (10%)",
    (745, 1): "Lycanroc (Midnight)", (745, 2): "Lycanroc (Dusk)",
    (800, 1): "Dusk Mane Necrozma", (800, 2): "Dawn Wings Necrozma",
    (849, 1): "Toxtricity (Low Key)", (876, 1): "Indeedee (Female)",
    (888, 1): "Zacian (Crowned)", (889, 1): "Zamazenta (Crowned)",
    (892, 1): "Urshifu (Rapid Strike)", (898, 1): "Calyrex (Ice Rider)", (898, 2): "Calyrex (Shadow Rider)",
})


def mon(species, form=0):
    return FORMS.get((species, form), SPECIES[species])


TM_ITEMS = [1230] + list(range(328, 420)) + [618, 619, 620] + [690, 691, 692, 693]
TR_ITEMS = list(range(1130, 1230))
# Checked against the item descriptions: every machine's text is its move's text.
TM_MOVES = [
    5, 25, 6, 7, 8, 9, 19, 42, 63, 416, 345, 76, 669, 83, 86, 91, 103, 113, 115, 219,
    120, 156, 157, 168, 173, 182, 184, 196, 202, 204, 211, 213, 201, 240, 241, 258, 250, 251, 261, 263,
    129, 270, 279, 280, 286, 291, 311, 313, 317, 328, 331, 333, 340, 341, 350, 362, 369, 371, 372, 374,
    384, 385, 683, 409, 419, 421, 422, 423, 424, 427, 433, 472, 478, 440, 474, 490, 496, 506, 512, 514,
    521, 523, 527, 534, 541, 555, 566, 577, 580, 581, 604, 678, 595, 598, 206, 403, 684, 693, 707, 784]
TR_MOVES = [
    14, 34, 53, 56, 57, 58, 59, 67, 85, 87, 89, 94, 97, 116, 118, 126, 127, 133, 141, 161,
    164, 179, 188, 191, 200, 473, 203, 214, 224, 226, 227, 231, 242, 247, 248, 253, 257, 269, 271, 276,
    285, 299, 304, 315, 322, 330, 334, 337, 339, 347, 348, 349, 360, 370, 390, 394, 396, 398, 399, 402,
    404, 405, 406, 408, 411, 412, 413, 414, 417, 428, 430, 437, 438, 441, 442, 444, 446, 447, 482, 484,
    486, 492, 500, 502, 503, 526, 528, 529, 535, 542, 583, 599, 605, 663, 667, 675, 676, 706, 710, 776]
TYPE_TUTORS = [520, 519, 518, 338, 307, 308, 434, 796]
ARMOR_TUTORS = [805, 807, 812, 804, 803, 813, 811, 810, 815, 814, 797, 806, 800, 809, 799, 808, 798, 802]

MACHINE = {}
for _i, (_it, _mv) in enumerate(zip(TM_ITEMS, TM_MOVES)):
    MACHINE[_it] = (f"TM{_i:02d}", MOVES[_mv])
for _i, (_it, _mv) in enumerate(zip(TR_ITEMS, TR_MOVES)):
    MACHINE[_it] = (f"TR{_i:02d}", MOVES[_mv])


def item(i):
    """Item name as shown on the site; machines carry their move."""
    return "{} {}".format(*MACHINE[i]) if i in MACHINE else ITEMS[i]


_h = (BIN / "pml" / "item" / "item_hash_to_index.dat").read_bytes()
ITEM_HASH = {u(_h, "Q", 4 + 16 * i): u(_h, "I", 12 + 16 * i) for i in range(u(_h, "I", 0))}

_d = (BIN / "pml" / "item" / "item.dat").read_bytes()


def labels(name, folder=TEXT):
    """label -> text for one message file."""
    t = text(folder / f"{name}.dat")
    return {k: t[i] for i, k in enumerate(ahtb((folder / f"{name}.tbl").read_bytes()).values()) if i < len(t)}
