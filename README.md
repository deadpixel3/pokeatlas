# PokéAtlas: FireRed, LeafGreen, Emerald, HeartGold/SoulSilver, Let's Go Pikachu/Eevee, Sword & Scarlet

One site for playing Pokémon Kanto, Johto, Hoenn, Galar & Paldea games: an interactive map, a walkthrough, a Pokédex, a team builder and a type chart, with a switch between **Pokémon FireRed & LeafGreen** (Kanto + Sevii Islands), **Pokémon Emerald** (Hoenn), **Pokémon HeartGold & SoulSilver** (Johto + Kanto), **Pokémon: Let's Go, Pikachu! & Eevee!** (3D-rendered Switch Kanto + Dungeons & Gyms), **Pokémon Sword** (Galar, the Isle of Armor and the Crown Tundra), and **Pokémon Scarlet** (Paldea, Kitakami and Blueberry Academy).

Live: https://deadpixel3.github.io/pokeatlas/

## Features

**Map**
- Pixel-accurate maps rendered from the games' own tilesets, with every overworld NPC, trainer and item sprite drawn in.
- Kanto, Sevii and all FireRed/LeafGreen dungeons. All of Hoenn with every building, cave and island, plus an underwater layer.
- All of Galar rendered from Sword's own 3D fields: towns and routes, the Wild Area, both Expansion Pass areas, caves and Gyms. Every Max Raid den lists its raids, and wild encounters show the weather they need.
- Every interior and dungeon sits right next to the door you enter it from, with a dashed connector line back to the entrance (`scripts/layout_insets.py` for FRLG, the placement step in `build_emerald_data.py` for Emerald).
- Large maps are served as WebP tile pyramids, so they stay fast on phones and iPads. Pinch-zoom and touch work, and you can long-press a marker to mark it found.
- Markers cover items, TMs/HMs, hidden items, trainers, Gym Leaders and bosses, gift and static Pokémon, shops (with full inventories), tutors and entrances.
- Clicking an entrance takes you to the floor or interior behind it.
- Trainer cards show the full team (levels, moves, held items), starter-dependent rival teams and rematches.
- Every Pokémon shows **what it is weak to**: wild encounters, trainer teams, gifts and statics.
- Wild encounter tables per area, with the FR/LG version toggle.
- Progress checklist saved in your browser, with export, import and reset.
- Scarlet uses the game's own map images, with area outlines, Tera Types, Titans, Team Star bases, ominous stakes and Legendary spots. Its encounter rates are estimates, worked out from the game's spawn weights.

**Walkthrough**
- Chapter by chapter through the main story and the postgame.
- Each chapter has a suggested level, its boss teams, counters you can actually catch by that point, new wild Pokémon, items, gifts, shops and trainers.
- Areas link straight to the map.

**Pokédex**
- Stats, abilities, type defenses, where to find each Pokémon in this game, evolution chain, and level-up, TM/HM, tutor and egg moves.

**Team builder**
- Six slots per game, with defensive and offensive coverage.
- Teammate suggestions limited to what is available by a given chapter.
- Boss matchups with counters.

**Type chart**
- Chart for each game's generation, plus a dual-type calculator.

Everything is static and works offline. Open `index.html` directly, or serve the folder.

## Running locally
```bash
python3 -m http.server 8080
```
Then open http://localhost:8080.

## Regenerating data

Setup (one time):
```bash
python3 -m venv .venv && .venv/bin/pip install numpy pillow
```

FireRed & LeafGreen comes from the [pret/pokefirered](https://github.com/pret/pokefirered) decomp, cloned into `.repo/pokefirered`:
```bash
python3 scripts/build_map_data.py      # maps, markers, encounters -> assets/data/map_data.json
python3 -I scripts/build_frlg_dex.py   # Pokédex -> assets/data/frlg/dex.js
```

Emerald is read from a clean Pokémon Emerald (USA) ROM, using the [pret/pokeemerald](https://github.com/pret/pokeemerald) decomp in `.repo/pokeemerald` for constant and map names:
```bash
.venv/bin/python scripts/emerald/build_emerald_data.py "/path/to/Pokemon - Emerald Version (USA).gba"
```

HeartGold & SoulSilver is rendered directly from the 3D map models and textures in a Pokémon HeartGold (USA) NDS ROM, using [pret/pokeheartgold](https://github.com/pret/pokeheartgold) in `.repo/pokeheartgold` for metadata and SoulSilver encounter differences:
```bash
.venv/bin/python scripts/hgss/extract_sprites.py "Pokemon - HeartGold Version (USA).nds"
.venv/bin/python scripts/hgss/build_hgss_dex.py "Pokemon - HeartGold Version (USA).nds"
.venv/bin/python scripts/hgss/build_hgss_data.py "Pokemon - HeartGold Version (USA).nds"
```

Let's Go, Pikachu! & Eevee! is rendered directly from the Switch `.gfbmdl` 3D models, `.bntx` textures, and FlatBuffer placement/encounter tables unpacked into `.repo/lgpe/romfs` (and includes Modified Evolutions mod #529538 pathways):
```bash
.venv/bin/python scripts/lgpe/extract_sprites.py
.venv/bin/python scripts/lgpe/build_lgpe_dex.py
.venv/bin/python scripts/lgpe/build_lgpe_data.py
```

Pokémon Scarlet is built from decoded game tables, icons and the three map images in `.repo/scarlet` (not in git, see the top of the script for the file list). It covers Scarlet only, not Violet exclusives:
```bash
.venv/bin/python scripts/sv/build_sv.py
```

Sword is rendered from the Switch 3D field models and read from the game's own data tables (base game, update and Expansion Pass), unpacked into `.repo/sword/romfs`, with GameBanana mod `#51340` (*Pokemon SwSh 1.3.2 Exclusives and Evolutions*: All Exclusives Added, Evolve without Trading + Alternatives, Added Held Items) applied on top. Run these in order:
```bash
.venv/bin/python scripts/sword/render_maps.py       # each field, drawn from above
.venv/bin/python scripts/sword/compose.py           # the five map pictures
.venv/bin/python scripts/sword/build_dex.py         # Pokédex, icons
.venv/bin/python scripts/sword/build_sword_data.py  # markers, encounters, dens
python3 scripts/sword/apply_mod_51340.py "/path/to/Pokemon Sword 1.3.2 Mods"
.venv/bin/python scripts/finalize_data.py sword     # map tiles, always after build_sword_data.py
```

Then wrap the data and cut the map tiles (add a game name, such as `sv`, to do just that one):
```bash
.venv/bin/python scripts/finalize_data.py
```

The walkthroughs are hand-written in `assets/data/<game>/guide.js`. After editing one, check its links, areas and Pokémon against the map and the Pokédex (add a game name to check just that one):
```bash
python3 scripts/check_guides.py
```

After changing JS or CSS, bump the `?v=` number in `index.html` so browsers fetch the new files.

## Layout
```
index.html, styles.css, js/        site (Leaflet map, views, routing)
assets/data/<game>/{map,dex,guide}.js
assets/tiles/<game>/<layer>/<z>/   map tile pyramids
assets/maps/                       full map images (small layers and fallback)
assets/sprites/                    Pokémon, item, trainer and overworld sprites
scripts/                           data builders
```
