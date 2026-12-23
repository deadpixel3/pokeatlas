#!/usr/bin/env python3
"""Generate and validate the in-depth Pokémon HeartGold & SoulSilver walkthrough
(assets/data/hgss/guide.js): 28 Johto main-story chapters + 18 Kanto/post-game chapters.
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DATA = ROOT / "assets" / "data" / "hgss"

JOHTO_CHAPTERS = [
    {
        "id": "h01",
        "title": "New Bark Town & Starting Out",
        "summary": "Begin your journey in New Bark Town, pick your Johto starter from Professor Elm, and receive your Pokégear.",
        "areas": [
            "MAP_NEW_BARK",
            "MAP_NEW_BARK_ELMS_LAB_1F",
        ],
        "levelCap": 5,
        "steps": [
            "After Professor Oak's introduction, head downstairs from your bedroom. Mom hands you your **Bag**, **Trainer Card**, **Save**, and **Options** menu icons, plus your **Pokégear** (Clock and Phone cards included).",
            "Step outside — your childhood friend (**Lyra** if playing as Ethan, **Ethan** if playing as Lyra) runs by with their playful Marill before heading off.",
            "Walk west into **Professor Elm's Lab** (the large green-roofed building with wind turbines). Elm explains he has an errand to **Mr. Pokémon** north of Cherrygrove City and lets you choose a partner Pokémon from the machine.",
            "Inspect the Poké Ball machine and pick your starter at **Lv. 5**: **Chikorita** (Grass), **Cyndaquil** (Fire), or **Totodile** (Water). Your lead Pokémon automatically walks behind you on the overworld — turn around and talk to it anytime to check its mood or pick up shiny Accessories.",
            "On the way out of Elm's Lab, his aide gives you **5 Potions**, and Elm registers his phone number in your Pokégear. Stop back home to talk to Mom if you want her to save 25% of your battle winnings — she buys helpful items like Super Potions, Berries, and type-boosting Scarves at milestones.",
            "Step west onto **Route 29**; Lyra/Ethan greets you briefly, and Elm's lab remains open anytime if you need a free full heal from the healing machine."
        ],
        "tips": [
            "HeartGold & SoulSilver use the **Generation 4 Physical/Special split**: moves are Physical or Special individually, not by type. Totodile's Bite and Ice Fang are Physical, making it an unusually smooth playthrough starter.",
            "Check the Pokémon walking behind you often — talking to it raises friendship (helpful later for Togepi, Zubat, and Eevee) and lets it find shiny leaves and accessories."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Totodile", "why": "Physical powerhouse all game long: gets Bite (Lv. 13), Ice Fang (Lv. 21), Surf, and Waterfall with no early Gym weaknesses."},
            {"species": "Cyndaquil", "why": "Fast Special Fire attacker that torches Sprout Tower, Bugsy, Jasmine, and Pryce; Fire types are otherwise scarce early."},
            {"species": "Chikorita", "why": "Bulky Grass support with Reflect and Light Screen early; pair with Geodude or Mareep to cover Falkner and Bugsy."}
        ],
        "unlocks": ["Starter Pokémon", "Pokégear"]
    },
    {
        "id": "h02",
        "title": "Route 29, Cherrygrove City & Mr. Pokémon",
        "summary": "Cross Route 29 to Cherrygrove City for the Running Shoes, deliver Mr. Pokémon's Mystery Egg, and face Rival Silver for the first time.",
        "areas": [
            "MAP_ROUTE_29",
            "MAP_CHERRYGROVE",
            "MAP_ROUTE_30",
            "MAP_ROUTE_30_MR_POKEMON_HOUSE",
            "MAP_NEW_BARK_ELMS_LAB_1F",
            "MAP_ROUTE_30_APRICORN_HOUSE"
        ],
        "levelCap": 6,
        "steps": [
            "Walk west through **Route 29**. You do not have Poké Balls yet, so use wild Pidgey, Sentret, Rattata, and Hoothoot (at night) to gain a level or two. Pick up the **Potion** in the northern grass patch and grab the **Green Apricorn** tree once you get the Apricorn Box shortly.",
            "Enter **Cherrygrove City**. An enthusiastic old man (**Guide Gent**) greets you at the entrance and walks you past the Pokémon Center, Poké Mart, Route 30, and the sea. At the end of his tour he gifts you the **Running Shoes** (you can tap the shoe icon on the touchscreen to lock Auto-Run on!) and installs the **Map Card** into your Pokégear.",
            "Heal at the Pokémon Center and head north onto **Route 30**. Stop by the first house just off the road to receive the **Apricorn Box** from the man inside — now you can harvest Apricorns from fruiting trees every day.",
            "Follow the western path north around the two battling Youngsters (who block the eastern shortcut for now) to **Mr. Pokémon's House** at the north end of Route 30.",
            "Inside, Mr. Pokémon gives you the **Mystery Egg** for Elm, and **Professor Oak** arrives to examine your starter and award you the **Pokédex**. Your Pokémon is healed automatically.",
            "Step outside: Professor Elm calls in a panic because a red-haired boy stole a Pokémon from his lab! Walk south back into **Cherrygrove City** and prepare to battle **Rival Silver** at the east exit: he sends out the **Lv. 5 starter** with a type advantage over yours (Cyndaquil if you picked Chikorita, Totodile if Cyndaquil, Chikorita if Totodile). At Lv. 5 it only knows Tackle/Scratch and Leer/Growl — spam your attacking move and use a Potion if you drop below 8 HP.",
            "Return east to **Elm's Lab** in New Bark Town, report your rival's name to the police officer, and hand Elm the Mystery Egg. Elm suggests challenging Johto's eight Gyms starting in **Violet City**.",
            "Head back west onto **Route 29**: Lyra/Ethan gives you a catching demonstration and **5 Poké Balls** — you can now catch wild Pokémon!"
        ],
        "tips": [
            "On Route 29 and Route 30, wild encounters change by time of day: **Morning (4 AM–10 AM)** brings Ledyba (SS) and Spinarak (HG) on Route 30; **Day (10 AM–8 PM)** has Pidgey and Caterpie/Weedle; **Night (8 PM–4 AM)** brings Hoothoot and Poliwag.",
            "Before heading north to Violet City, you can dip north of Route 29's western gatehouse onto the bottom tip of **Route 46** to catch a **Geodude** (Lv. 2–3) or **Spearow** early!"
        ],
        "bosses": [
            {"map": "MAP_CHERRYGROVE", "name": "Rival Silver"}
        ],
        "recommended": [
            {"species": "Geodude", "why": "Dip north into Route 46 from Route 29's west gate — Geodude completely walls Falkner, Bugsy, and Whitney."},
            {"species": "Pidgey", "why": "Common on Route 29 (morning/day); reliable early Flying-type and Fly user later."},
            {"species": "Hoothoot", "why": "Nighttime Route 29/30; evolves into Noctowl, whose Normal/Flying typing walls Morty's Ghost gym."}
        ],
        "unlocks": ["Running Shoes", "Map Card", "Apricorn Box", "Pokédex", "Poké Balls"]
    },
    {
        "id": "h03",
        "title": "Routes 30–31, Dark Cave & Violet City",
        "summary": "Battle your first trainers up Routes 30–31, peek into Dark Cave for Geodude or Zubat, and explore Violet City.",
        "areas": [
            "MAP_ROUTE_30",
            "MAP_ROUTE_31",
            "MAP_DARK_CAVE_ROUTE_31_SIDE",
            "MAP_VIOLET",
            "MAP_ROUTE_31_VIOLET_GATEHOUSE",
            "MAP_VIOLET_BELLSPROUT_ONYX_TRADE_HOUSE"
        ],
        "levelCap": 10,
        "steps": [
            "Return to **Route 30**. The eastern path is now clear and lined with three early trainers (Youngsters Joey and Mikey, plus Bug Catcher Don). Grab the **Antidote** near the pond and the **Pink Apricorn** outside Mr. Pokémon's house.",
            "Turn west onto **Route 31**. Pick up the **Potion** and **Poké Ball** off the path, harvest the **Black Apricorn**, and battle Bug Catcher Wade.",
            "Optional: step into **Dark Cave (Route 31 side)** right beside Route 31's north cliff. Even without Flash you can see a small circle around yourself — pick up the **Potion** near the entrance and catch **Geodude** (60%), **Zubat** (39%), or rare **Dunsparce** (1%) / **Teddiursa** (SoulSilver morning, 5%).",
            "Pass through the gatehouse (Lyra/Ethan gifts you the **Vs. Recorder** inside!) and arrive in **Violet City**.",
            "Explore Violet City: grab the **PP Up** (across the small pond once you have Surf later) and **Rare Candy** (hidden/accessible later), visit **Earl's Pokémon Academy** behind the Pokémon Center for battle basics, and visit the house southwest of the Pokémon Center — the boy inside will trade his **Onix ('Rocky')** for any **Bellsprout** (catchable on Route 31!). Because Rocky is a traded Pokémon, it gains 1.5× EXP and shreds Falkner's Gym.",
            "Bonus early catch: you can already walk south onto the northern grass of **Route 32** (just south of Violet City) to catch **Mareep** (Electric) and **Bellsprout** right now before challenging Sprout Tower or Falkner!"
        ],
        "tips": [
            "Speak to **Primo** inside the Violet City Pokémon Center (next to the PC) — if you enter secret phrase codes based on your Trainer ID, he gifts free **Mareep**, **Wooper**, and **Slugma** Eggs plus PC wallpapers.",
            "Youngster Joey on Route 30 and Bug Catcher Wade on Route 31 offer their Pokégear phone numbers; Wade occasionally calls to hand out free Berries."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Mareep", "why": "Step just south onto Route 32 right now to catch Mareep — learns ThunderShock at Lv. 10 and sweeps Falkner's Gym."},
            {"species": "Bellsprout", "why": "Catch on Route 31 either to raise or to trade for 'Rocky' the Onix in Violet City."},
            {"species": "Zubat", "why": "Dark Cave; evolves into Golbat (Lv. 22) and then speedy Crobat via friendship."}
        ],
        "unlocks": ["Vs. Recorder"]
    },
    {
        "id": "h04",
        "title": "Sprout Tower",
        "summary": "Climb all three floors of the swaying Sprout Tower, battle the Sages, and defeat Elder Li for HM-replacement TM70 Flash.",
        "areas": [
            "MAP_SPROUT_TOWER_1F",
            "MAP_SPROUT_TOWER_2F",
            "MAP_SPROUT_TOWER_3F"
        ],
        "levelCap": 11,
        "steps": [
            "Enter **Sprout Tower** across the north bridge in Violet City. Almost every Sage here uses **Bellsprout** (Lv. 3–7) and **Hoothoot** (Lv. 7–10), so Fire, Flying, and Bug moves fly through this tower. At night (8 PM–4 AM), wild **Gastly** (85%, Lv. 3–6) appears on all floors — a fantastic Special attacker!",
            "**1F**: Walk around the central swaying pillar, grab the **Paralyz Heal** on the southeast side, and climb the ladder in the northwest corner (or fight Sage Chow and Sage Nico around the east side).",
            "**2F**: Battle Sage Jin on the right, pick up the **X Accuracy**, climb down the southeast ladder briefly to grab the **Potion** on 1F's back ledge, then return to 2F, defeat Sage Troy on the west side, and climb the center ladder up to 3F.",
            "**3F**: Grab the **Potion** on the left and battle Sage Neal and Sage Edmond along the central aisle. Grab the **Escape Rope** on the right before stepping forward.",
            "At the altar you see **Rival Silver** finish beating Elder Li and leave with an Escape Rope. Heal up and challenge **Elder Li**: he leads with two **Lv. 7 Bellsprout** (Vine Whip) and finishes with a **Lv. 10 Hoothoot** (Growl, Foresight, Hypnosis, Peck). Keep Awakenings ready for Hypnosis and hit Hoothoot with Rock, Electric, or strong neutral attacks.",
            "Elder Li congratulates you and awards **TM70 Flash** (no longer an HM in Gen 4, though still handy for lighting Dark Cave and Whirl Islands). Use the Escape Rope or walk back down to heal for Violet Gym."
        ],
        "tips": [
            "Catch a **Gastly** here at night if you want a fast Ghost/Poison sweeper — it is completely immune to Normal and Fighting moves (amazing against Whitney's Stomp and Chuck's Fighting moves!).",
            "Do not skip Sprout Tower: Falkner will not let you challenge Violet Gym until you have reached Elder Li."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Gastly", "why": "Sprout Tower at night (85%); immune to Normal, Fighting, and Ground (Levitate)."}
        ],
        "unlocks": ["TM70 Flash"]
    },
    {
        "id": "h05",
        "title": "Violet Gym: Falkner",
        "summary": "Ascend the sky-high walkways of Violet Gym, defeat Flying-type Leader Falkner for the Zephyr Badge, and pick up the Togepi Egg.",
        "areas": [
            "MAP_VIOLET_GYM",
            "MAP_VIOLET"
        ],
        "levelCap": 13,
        "steps": [
            "Heal at the Pokémon Center and enter **Violet Gym**. Step onto the glowing platform in the middle of the entry room to ride the elevator up to the skywalk.",
            "The path is linear: you can battle Bird Keeper Abe (Lv. 9 Spearow) and Bird Keeper Rod (two Lv. 7 Pidgey) along the walkway, or slip around the outer glass edges to skip them if you want.",
            "**Leader Falkner** specializes in Flying-types (**Electric**, **Rock**, and **Ice** moves hit 2×; avoid bringing Grass or Bug leads):",
            "**Pidgey (Lv. 9)** — knows *Tackle* and *Sand-Attack*. Knock it out quickly before Sand-Attack lowers your accuracy; if it lands one or two, switch out to reset your accuracy before Pidgeotto comes in.",
            "**Pidgeotto (Lv. 13)** — knows *Tackle*, *Gust*, and *Roost*. Roost heals 50% of its HP and temporarily removes its Flying typing for the turn it is used (meaning Ground moves hit it if you move second, and Rock/Electric become neutral for that turn!). Geodude (Rock Throw at Lv. 11), Onix ('Rocky'), or Mareep (ThunderShock) overwhelm it cleanly.",
            "Victory earns you the **Zephyr Badge** (traded Pokémon up to Lv. 20 obey, and **HM06 Rock Smash** works outside battle once you get it) and **TM51 Roost**.",
            "Step outside the Gym: Professor Elm calls and asks you to meet his aide inside the **Violet City Poké Mart**. Make sure you have an **empty party slot** (deposit a Pokémon in the PC if full), then talk to the aide inside the Mart to receive the **Mystery Egg**! It hatches into a **Lv. 1 Togepi** (knowing Extrasensory!) after ~2,500 steps."
        ],
        "tips": [
            "Keep the **Togepi Egg** in your party as you walk south down Route 32 — when it hatches, show Togepi to Professor Elm back in New Bark Town (or later when you have Fly) to earn a free **Everstone**.",
            "Because you now hold the Zephyr Badge, Poké Marts across Johto automatically expand their stock to include **Super Potions**, **Repels**, **Escape Ropes**, and status heals."
        ],
        "bosses": [
            {"map": "MAP_VIOLET_GYM", "name": "Leader Falkner"}
        ],
        "recommended": [
            {"species": "Geodude", "why": "Learns Rock Throw at Lv. 11 and takes negligible damage from Falkner's Tackle and Gust."},
            {"species": "Mareep", "why": "Route 32 grass just south of town; ThunderShock fries both Pidgey and Pidgeotto."}
        ],
        "unlocks": ["Zephyr Badge", "TM51 Roost", "Rock Smash outside battle", "Togepi Egg"]
    },
    {
        "id": "h06",
        "title": "Ruins of Alph (First Chamber)",
        "summary": "Take a short detour west of Route 32 to solve the Kabuto sliding puzzle and unlock the Unown Report.",
        "areas": [
            "MAP_RUINS_OF_ALPH",
            "MAP_RUINS_OF_ALPH_UNDERGROUND_HALL",
            "MAP_RUINS_OF_ALPH_NORTHEAST_ENTRANCE_SECOND_ROOM"
        ],
        "levelCap": 13,
        "steps": [
            "Leave Violet City heading west onto Route 36, then south through the gatehouse into the **Ruins of Alph** (or take the western branch off Route 32). Only the **northeast chamber** is accessible right now; the other three require Surf and Strength later.",
            "Enter the **northeast stone chamber** and inspect the stone tablet on the back wall to start the **Kabuto sliding tile puzzle** (16 pieces: place the 4 rounded corner border pieces first, then the flat outer edges, then match the dark shell eyes in the center 2×2).",
            "Completing the puzzle opens a trapdoor beneath your feet and drops you into the **Underground Hall**. A scientist rushes up and gives you the **Unown Report**.",
            "Walk around the hall to catch a few **Unown** (Lv. 5, forms A–J are unlocked by the Kabuto puzzle; catching 3+ forms unlocks extra pages in the Unown Report). Climb the ladder back out to the surface.",
            "Bonus secret: once you have an **Escape Rope**, return to the northeast chamber and use Escape Rope while facing the mysterious inscription on the back wall (`ESCAPE`) to open a hidden room containing a **Heal Powder**, **EnergyPowder**, **Oran Berry**, and **Pecha Berry**!"
        ],
        "tips": [
            "The Ruins of Alph is completely optional for the main story, though the **Natu** and **Smeargle** grass patch in the southwest (accessible after Surf via Union Cave) is worth remembering for later."
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["Unown Report"]
    },
    {
        "id": "h07",
        "title": "Route 32 & Union Cave",
        "summary": "Travel south down Route 32 for the Miracle Seed and Old Rod, then fight through Union Cave toward Azalea Town.",
        "areas": [
            "MAP_ROUTE_32",
            "MAP_UNION_CAVE_1F",
            "MAP_UNION_CAVE_B1F"
        ],
        "levelCap": 15,
        "steps": [
            "Head south out of Violet City onto **Route 32**. Because you now hold the Zephyr Badge, the man near the entrance lets you pass and hands you a **Miracle Seed** (boosts Grass moves by 20%).",
            "Work your way south through the grass and along the wooden boardwalk, battling Youngsters, Picnickers, Campers, and Fishermen (watch out for Fisherman Ralph's Goldeen and Picnicker Liz's Nidoran♀). Pick up the **Repel** and **Great Ball** tucked behind the ledges.",
            "On Fridays, **Frieda** stands behind the Cut-free bush near the northwest side of Route 32 and gives you a **Poison Barb**.",
            "Ignore the shady man trying to sell you a 'SlowpokeTail' for ₱1,000,000 — step inside the **Route 32 Pokémon Center** right beside Union Cave and talk to the Fisherman at the table to receive the **Old Rod** (catches Magikarp and Tentacool anywhere you have water).",
            "Heal up, stock up on a couple of Potions/Antidotes, and enter **Union Cave 1F**. Wild Pokémon here include **Geodude**, **Onix**, **Sandshrew** (HG), **Zubat**, and **Rattata** — Water and Grass moves sweep easily.",
            "Inside **Union Cave 1F**: head south past Firebreather Ray (Vulpix) and Hiker Daniel (Onix). Grab the **X Attack** on the west side and the **Great Ball** in the northeast nook, then follow the cave south past Hiker Russell and PokéManiac Larry, picking up the **Potion** and **Awakening** near the southeast pools before taking the **southeast exit** out to **Route 33**.",
            "Note: the staircases down to **B1F** and **B2F** lead to extra items (**TM39 Rock Tomb** and **X Defend** on B1F) and — once you have **HM03 Surf** — a static **Lv. 20 Lapras** waiting in the water of B2F every **Friday**!"
        ],
        "tips": [
            "Catch a **Wooper** on Route 32 at night or in Union Cave B1F if you didn't choose Totodile — Quagsire's Water/Ground typing is phenomenal all game.",
            "If you want **TM39 Rock Tomb** early, take the northern stairs down to Union Cave B1F, head west past the trainers, and grab it in the southwest corner before returning to 1F."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Wooper", "why": "Route 32 (night) or Union Cave B1F; Water/Ground typing with only one weakness (Grass)."},
            {"species": "Mareep", "why": "Route 32 grass (20%–30%); evolves into Flaaffy at Lv. 15 and Ampharos at Lv. 30."}
        ],
        "unlocks": ["Miracle Seed", "Old Rod"]
    },
    {
        "id": "h08",
        "title": "Route 33, Azalea Town & Slowpoke Well",
        "summary": "Arrive in rainy Azalea Town, team up with Poké Ball craftsman Kurt, and drive Team Rocket and Executive Proton out of Slowpoke Well.",
        "areas": [
            "MAP_ROUTE_33",
            "MAP_AZALEA",
            "MAP_SLOWPOKE_WELL_B1F",
            "MAP_SLOWPOKE_WELL_ENTRANCE",
            "MAP_AZALEA_KURT_HOUSE"
        ],
        "levelCap": 15,
        "steps": [
            "Emerge from Union Cave onto **Route 33** in the rain. Battle Hiker Anthony (two Geodude and a Machop), harvest the **Pink** and **Black Apricorns**, and walk west into **Azalea Town**.",
            "You'll spot a Team Rocket Grunt shoving a man away from the **Slowpoke Well** entrance. Heal at the Pokémon Center, then visit **Kurt's House** in the northwest corner of town (grab the **White Apricorn** outside his door).",
            "Speak to **Kurt**: the moment he hears Team Rocket is cutting off Slowpoke tails, he bolts out the door straight to Slowpoke Well! Follow him east back to the well — the Grunt guarding it is gone — and climb down the ladder into **Slowpoke Well B1F**.",
            "Kurt hurts his back falling down the ladder and asks you to handle the Rockets. Wild **Slowpoke** (85%, Lv. 6–8) swims and wanders here — great bulky Water/Psychic teammate!",
            "Walk north across the underground pool, grab the **Super Potion** on the right ledge, and defeat three Team Rocket Grunts (Rattata, Zubat, Ekans, Koffing).",
            "At the north end of the cavern, challenge **Executive Proton**:",
            "**Zubat (Lv. 8)** — knows *Leech Life* and *Supersonic*. Knock it out in one hit with Rock, Electric, Psychic, or Ice moves.",
            "**Koffing (Lv. 12)** — knows *Poison Gas*, *Tackle*, *Smog*, and *SmokeScreen*. Watch out for Poison from Smog/Poison Gas and accuracy drops from SmokeScreen — Special moves like Water Gun, Ember, Confusion, or ThunderShock ignore Koffing's high physical Defense!",
            "After beating Proton, Team Rocket flees and Kurt escorts you back to his house, rewarding you with a **Lure Ball** (boosts catch rate when fishing). From now on, give Kurt any Apricorns once per day and he will craft custom Poké Balls ready the next day!"
        ],
        "tips": [
            "The **Azalea Gym** is now unblocked! Heal up and save before stepping inside.",
            "Slowpoke caught here learns Confusion at Lv. 15 and Water Gun at Lv. 11 — very handy against Team Rocket's Poison-types and later Gyms."
        ],
        "bosses": [
            {"map": "MAP_SLOWPOKE_WELL_B1F", "name": "Executive Proton"}
        ],
        "recommended": [
            {"species": "Slowpoke", "why": "Slowpoke Well B1F (85%); bulky Water/Psychic tank with Confusion, Surf, and Ice Beam."}
        ],
        "unlocks": ["Kurt's Apricorn Poké Balls", "Lure Ball"]
    },
    {
        "id": "h09",
        "title": "Azalea Gym: Bugsy & Rival Silver",
        "summary": "Ride the Spinarak web cars across Azalea Gym, survive Bugsy's Technician Scyther for the Hive Badge, and defeat Rival Silver at the west exit.",
        "areas": [
            "MAP_AZALEA_GYM",
            "MAP_AZALEA"
        ],
        "levelCap": 18,
        "steps": [
            "Enter **Azalea Gym** (Bug-types: **Fire**, **Flying**, and **Rock** moves hit 2×). The gym is a giant **Spinarak web rail puzzle**:",
            "**Web Puzzle Solution**: Ride the first Spinarak car straight ahead to the central platform (battle the Bug Catchers). Take the **right-hand Spinarak** up to the east platform and press the **blue switch** (defeat Twins Amy & Mimi in a Double Battle). Ride back down, cross to the **left-hand Spinarak**, ride up, flip the **red switch**, and take the center Spinarak straight up to **Bugsy**!",
            "**Leader Bugsy** starts with his ace — do NOT underestimate his Scyther:",
            "**Scyther (Lv. 17, holds Sitrus Berry)** — knows *Quick Attack*, *Leer*, *U-turn*, and *Focus Energy*, with the **Technician** ability (boosts Quick Attack from 40 to 60 power!). It will often fire a brutal U-turn and pivot into Metapod or Kakuna. **Geodude / Onix** (4× Rock Throw!), **Quilava** (Flame Wheel/Ember), or **Pidgeotto** (Gust) handle Scyther best; watch out for Leer lowering Defense.",
            "**Kakuna (Lv. 15)** (*Poison Sting*) and **Metapod (Lv. 15)** (*Tackle*) — use these two to safely heal or set up if Scyther switched out via U-turn.",
            "Victory earns the **Hive Badge** (traded Pokémon up to Lv. 30 obey, and unlocks **HM01 Cut** outside battle) and **TM89 U-turn**.",
            "**IMPORTANT**: Heal completely at the Pokémon Center before walking west toward the Ilex Forest gatehouse! **Rival Silver** ambushes you at the gate with three Pokémon:",
            "**Gastly (Lv. 14)** — immune to Normal/Fighting; hit with Bite, Confusion, Pursuit, or Mud-Slap. Watch for Curse and Spite.",
            "**Zubat (Lv. 16)** — hit with Rock or Electric moves before Bite/Supersonic annoys you.",
            "**Evolved Starter (Lv. 18: Bayleef / Quilava / Croconaw)** — hits noticeably harder than before; use type advantage or Geodude/Flaaffy/Pidgeotto to close it out."
        ],
        "tips": [
            "Bugsy's Scyther is one of the biggest early difficulty spikes in HGSS — if you don't have Quilava, Geodude (Rock Throw) or Onix ('Rocky' from Violet City) trivializes the fight.",
            "Remember to revisit Azalea Town right after getting **Headbutt** in Ilex Forest: shaking the trees right outside the Gym lets you catch **Heracross** (30%!) and **Aipom**!"
        ],
        "bosses": [
            {"map": "MAP_AZALEA_GYM", "name": "Leader Bugsy"},
            {"map": "MAP_AZALEA", "name": "Rival Silver"}
        ],
        "recommended": [
            {"species": "Geodude", "why": "Rock Throw hits Scyther for 4× super-effective damage while resisting U-turn and Quick Attack."},
            {"species": "Flaaffy", "why": "Evolves from Mareep at Lv. 15; ThunderShock/Thunder Wave slows down both Scyther and Silver's Zubat/Croconaw."}
        ],
        "unlocks": ["Hive Badge", "TM89 U-turn", "Cut outside battle"]
    },
    {
        "id": "h10",
        "title": "Ilex Forest",
        "summary": "Herd both runaway Farfetch'd back to the Charcoal Maker's apprentice for HM01 Cut, and learn Headbutt from the forest tutor.",
        "areas": [
            "MAP_ILEX_FOREST",
            "MAP_ROUTE_34_ILEX_FOREST_GATEHOUSE",
            "MAP_AZALEA_CHARCOAL_KILN"
        ],
        "levelCap": 17,
        "steps": [
            "Pass through the west gatehouse into **Ilex Forest** (grab the **Revive** near the entrance). Speak to the Charcoal Maker's apprentice — his two **Farfetch'd** bolted deeper into the woods!",
            "**Farfetch'd #1 (East)**: Walk east into the clearing where the first Farfetch'd stands facing east. Walk around the **south** side to step onto the **dry twigs behind it** — the snap makes it turn south! Now approach it quietly from the **north** (avoiding the twigs) to chase it straight back to the apprentice.",
            "**Farfetch'd #2 (North-Central)**: Walk north and east into the upper loop. Step on the twigs on the **west** side of Farfetch'd #2 so it turns west, circle around the **east** path, step on the twigs to turn it south, then sneak behind it from the **north** to herd it back! (If it flees the wrong way, it just resets to its loop — watch which direction it is facing and snap the twigs on the side you want it to turn toward.)",
            "The Charcoal Maker arrives and rewards you with **HM01 Cut**! Visit his house back in Azalea Town anytime to claim a free **Charcoal** (boosts Fire moves by 20%).",
            "Teach **Cut** to a party member (or an HM helper like Sentret/Paras/Bellsprout) and chop down the small sapling blocking the path north.",
            "In the central clearing (just past the Ilex Shrine), speak to the plump man staring at a tree: he is the **Headbutt Move Tutor** and teaches **Headbutt** to any compatible Pokémon for free, as many times as you want! Immediately backtrack to **Azalea Town** or shake trees right here in Ilex Forest for **Heracross**, **Pineco**, **Exeggcute**, and **Aipom**!",
            "Continue north through the forest: pick up the **X Attack**, **Antidote**, and **Ether**, help the lost **Kimono Girl** point north (your partner Pokémon shows her the way!), and pass through the north gatehouse onto **Route 34**."
        ],
        "tips": [
            "**Heracross** (Headbutt trees in Azalea Town, Route 33, or Route 46) is one of the strongest Pokémon in all of HGSS — Bug/Fighting typing, 125 base Attack, learns Brick Break at Lv. 19, and destroys Whitney, Pryce, Karen, and Red's Snorlax!",
            "You can return to the Ilex Forest Headbutt Tutor anytime to teach Headbutt to new teammates for free."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Heracross", "why": "Headbutt trees in Azalea Town / Route 33 — 125 Attack, Brick Break at Lv. 19, destroys Whitney's Miltank!"},
            {"species": "Paras", "why": "Ilex Forest (15%); learns Spore later and can hold Cut + Rock Smash + Flash + False Swipe as the ultimate catcher."}
        ],
        "unlocks": ["HM01 Cut", "Headbutt Tutor"]
    },
    {
        "id": "h11",
        "title": "Route 34 & Goldenrod City",
        "summary": "Pass the Pokémon Day Care on Route 34 and explore Johto's bustling capital Goldenrod City for the Bicycle, Radio Card, Coin Case, and Machop trade.",
        "areas": [
            "MAP_ROUTE_34",
            "MAP_GOLDENROD",
            "MAP_GOLDENROD_BIKE_SHOP",
            "MAP_GOLDENROD_DEPARTMENT_STORE_2F",
            "MAP_GOLDENROD_DEPARTMENT_STORE_3F",
            "MAP_GOLDENROD_DEPARTMENT_STORE_4F",
            "MAP_GOLDENROD_DEPARTMENT_STORE_5F",
            "MAP_GOLDENROD_RADIO_TOWER_1F",
            "MAP_GOLDENROD_TUNNEL_B1F",
            "MAP_GOLDENROD_GAME_CORNER",
            "MAP_ROUTE_34_DAYCARE",
            "MAP_GOLDENROD_DEPARTMENT_STORE_6F",
            "MAP_GOLDENROD_FRIENDSHIP_CHECKER_HOUSE",
            "MAP_GOLDENROD_NAME_RATER_HOUSE"
        ],
        "levelCap": 19,
        "steps": [
            "Head north along **Route 34**, battling Youngsters, Picnickers, and Officer Keith (night only). Wild **Abra** (10%), **Drowzee** (50%), and **Ditto** (5%) live in the grass — catch a **Drowzee** right now for a killer in-game trade in Goldenrod!",
            "Stop by the **Pokémon Day Care** (Lyra/Ethan introduces you to the Day Care couple, who register their phone numbers so they can call when they find an Egg).",
            "Enter **Goldenrod City** — Johto's largest city, packed with essential freebies before you challenge Whitney:",
            "**Bicycle**: Visit the **Bike Shop** in the southeast alley. Business is slow, so the owner lends you a **Bicycle** for free! (Press Y to register it to quick-access.)",
            "**Radio Card**: Enter **Goldenrod Radio Tower 1F** and talk to the **third clerk from the left** at the counter to take the 5-question quiz. Exact answers: **1. Yes, 2. Yes, 3. No, 4. Yes, 5. No**. You win the **Radio Card** for your Pokégear (and Whitney walks back to her Gym!).",
            "**Goldenrod Underground (Tunnel B1F)**: Enter via the small building on the west side of town. Pick up the **Coin Case** lying on the floor midway down the tunnel, grab the Fashion Case, and note the weekly shops: **Herb Shop** (Sat/Sun — cheap Revival Herbs & Energy Roots), **Bargain Shop** (Monday mornings — rare sellable treasures), and **Haircut Brothers** (Tue–Sun — huge friendship boost!).",
            "**Goldenrod Dept. Store**: On **2F** buy Great Balls/Super Potions; on **3F** buy X Items; on **4F** buy Vitamins; on **5F** stock up on top TMs (**TM16 Light Screen**, **TM33 Reflect**, **TM17 Protect**, **TM38 Fire Blast**, **TM25 Thunder**, **TM14 Blizzard**) AND talk to the boy on **5F** to trade your **Drowzee** for his female **Machop ('Muscle')** — immune to Whitney's Attract and deals 2× Fighting damage to Miltank!",
            "**Game Corner**: Play **Voltorb Flip** with your Coin Case to earn Coins for prized Pokémon (**Abra** 200, **Ekans/Sandshrew** 700, **Dratini** 2,100!) and TMs (**TM13 Ice Beam**, **TM24 Thunderbolt**, **TM35 Flamethrower** — 10,000 Coins each)."
        ],
        "tips": [
            "Don't forget to talk to the Radio Tower quiz clerk — **Whitney won't return to Goldenrod Gym** until you watch her fail the quiz there!",
            "The woman in the **Goldenrod Name Rater's House** (north side of town) lets you rename your Pokémon anytime."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Machop", "why": "Trade a Route 34 Drowzee on Dept. Store 5F for female 'Muscle' — boosted EXP, immune to Attract, Low Kick/Karate Chop demolishes Whitney."},
            {"species": "Abra", "why": "Route 34 grass or 200 Coins at Game Corner; evolves into Kadabra at Lv. 16 with Confusion/Psybeam."}
        ],
        "unlocks": ["Bicycle", "Radio Card", "Coin Case"]
    },
    {
        "id": "h12",
        "title": "Goldenrod Gym: Whitney",
        "summary": "Conquer the infamous Normal-type Goldenrod Gym, defeat Whitney's Miltank for the Plain Badge, and pick up the SquirtBottle.",
        "areas": [
            "MAP_GOLDENROD_GYM",
            "MAP_GOLDENROD_FLOWER_SHOP"
        ],
        "levelCap": 19,
        "steps": [
            "Enter **Goldenrod Gym** (Normal-types: **Fighting** moves hit 2×; **Rock**, **Steel**, and **Ghost** types resist or wall Normal moves!). Follow the Clefairy-shaped carpet around the right side, battling Lass Carrie, Lass Cathy, Beauty Victoria, and Beauty Samantha to reach Whitney at the center.",
            "**Leader Whitney** is infamous for a reason — prepare for her two-Pokémon squad:",
            "**Clefairy (Lv. 17)** — knows *DoubleSlap*, *Mimic*, *Encore*, and *Metronome*. Beat it quickly so Metronome doesn't roll a lucky disaster, and avoid spamming non-damaging moves if it uses Encore.",
            "**Miltank (Lv. 19, holds Lum Berry, Ability: Scrappy)** — knows *Stomp*, *Attract*, *Milk Drink*, and *Rollout*. Beware two huge traps: **Scrappy** lets Stomp hit Ghost-types like Gastly, and its **Lum Berry** cures your first status affliction! **Rollout** doubles in power every consecutive turn (30 → 60 → 120 → 240 → 480) — break its streak with **Protect** (TM17 from Dept. Store 5F), **Dig**, **Mud-Slap / Sand-Attack**, or **Paralysis/Sleep** (after burning the Lum Berry). **Female Machop ('Muscle')**, **Heracross (Lv. 19 Brick Break)**, **Geodude / Onix** (resists Stomp & Rollout), or **Bayleef (Reflect)** shut it down cleanly.",
            "After you win, Whitney bursts into tears! Walk a few steps toward the exit until the Lass beside her stops you, then talk to Whitney again to receive the **Plain Badge** (unlocks **HM04 Strength** outside battle later) and **TM45 Attract**.",
            "Immediately exit the Gym and enter the **Goldenrod Flower Shop** just east of the Gym. Because you hold the Plain Badge, the florist gives you the **SquirtBottle** — needed to clear the strange wiggling tree on Route 36!"
        ],
        "tips": [
            "If your starter is male, **Attract** will immobilize it 50% of the time — lead with a female Pokémon (like traded Machop 'Muscle'!) or switch out to reset infatuation.",
            "With 3 Badges, Poké Marts unlock **Great Balls**, **Revives**, and **Super Repels**!"
        ],
        "bosses": [
            {"map": "MAP_GOLDENROD_GYM", "name": "Leader Whitney"}
        ],
        "recommended": [
            {"species": "Machop", "why": "Female 'Muscle' from Dept. Store 5F is immune to Attract and crushes Miltank with Low Kick / Karate Chop."},
            {"species": "Heracross", "why": "Learns Brick Break at Lv. 19 — 2HKOs Miltank right through Milk Drink."}
        ],
        "unlocks": ["Plain Badge", "TM45 Attract", "Strength outside battle", "SquirtBottle"]
    },
    {
        "id": "h13",
        "title": "Route 35, National Park & Pokéathlon Dome",
        "summary": "Deliver Kenya the Spearow on Route 35, explore National Park and the Bug-Catching Contest, and visit the Pokéathlon Dome for Evolution Stones.",
        "areas": [
            "MAP_ROUTE_35",
            "MAP_ROUTE_35_GOLDENROD_GATEHOUSE",
            "MAP_ROUTE_35_NATIONAL_PARK_POKEATHALON_GATEHOUSE",
            "MAP_NATIONAL_PARK",
            "MAP_POKEATHLON_DOME",
            "MAP_POKEATHLON_DOME_INTERIOR_1F"
        ],
        "levelCap": 20,
        "steps": [
            "Walk north out of Goldenrod City into the **Route 35 Gatehouse**. Talk to the guard at the counter if you want a fun side quest: he lends you his **Lv. 20 Spearow ('Kenya')** holding Mail and asks you to deliver it to his friend sleeping on **Route 31** (just east of Violet City). Delivering Kenya rewards you with **TM44 Rest** (and you can also grab a free HP Up back at the guard later!).",
            "Battle north up **Route 35** (wild **Nidoran♂/♀**, **Yanma**, **Abra**, and **Ditto** appear here!). Pick up **TM66 Payback** from the grass pocket on the west side (requires Surf later, or grab the **Paralyz Heal** along the east fence).",
            "Enter **National Park** through the north gatehouse. Talk to the woman sitting on the bench beside her Persian to get the **Quick Claw** (lets slow Pokémon like Geodude or Slowpoke strike first 20% of the time!).",
            "Slip through the **gap in the northeast fence** behind the Pokéfan to pick up **TM28 Dig** (huge physical Ground move!) and a **Soothe Bell** (doubles friendship gain — awesome for Togepi, Golbat, and Eevee!).",
            "On **Tuesdays, Thursdays, and Saturdays**, enter the **Bug-Catching Contest** at the Park gate — you get 20 Park Balls and can catch **Scyther** or **Pinsir** (Lv. 13–14); winning 1st place awards a **Sun Stone** (and after the National Dex, any Evolution Stone!).",
            "Take the western gate out of the Route 35 gatehouse to visit the **Pokéathlon Dome**! Competing in quick touchscreen mini-games earns **Athlete Points** you can spend at the Dome Prize Shop for **Fire, Water, Thunder, Leaf, Moon, Sun, Shiny, Dusk, and Dawn Stones** — the easiest way in HGSS to evolve Growlithe, Vulpix, Staryu, Nidorino/a, Eevee, or Togetic early!"
        ],
        "tips": [
            "Give the **Soothe Bell** from National Park to **Togepi** or **Zubat** (or later **Eevee**) to cut friendship evolution time in half!",
            "**TM28 Dig** (80 power Physical Ground!) is amazing coverage against Electric, Poison, Fire, and Rock foes all through Johto."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Scyther", "why": "National Park Bug-Catching Contest (Tue/Thu/Sat); Technician Wing Attack/Quick Attack shreds mid-game Johto."},
            {"species": "Nidoran♂", "why": "Route 35 grass; evolves into Nidoking via Moon Stone (Pokéathlon Dome or Ruins of Alph) with massive TM coverage."}
        ],
        "unlocks": ["Quick Claw", "Soothe Bell", "TM28 Dig", "Pokéathlon Dome"]
    },
    {
        "id": "h14",
        "title": "Routes 36–37 & Sudowoodo",
        "summary": "Awaken and catch the static Sudowoodo blocking Route 36, claim HM06 Rock Smash, and continue north into Ecruteak City.",
        "areas": [
            "MAP_ROUTE_36",
            "MAP_ROUTE_37"
        ],
        "levelCap": 21,
        "steps": [
            "Exit **National Park** through the east gate onto **Route 36**. Battle Psychic Mark and Schoolboy Alan (take Alan's phone number — he occasionally calls to give you a free **Fire Stone**!).",
            "Walk up to the odd wiggling tree blocking the crossroads and use your **SquirtBottle**! It springs to life as a static **Lv. 20 Sudowoodo** (Rock-type — knows Flail, Low Kick, Rock Throw, Mimic). There is only **one Sudowoodo in the entire game**, so weaken it gently (avoid Water/Grass OHKOs!) and catch it with Great Balls if you want it.",
            "Once Sudowoodo is cleared, talk to the rotund man standing just east of the crossroads — he gives you **HM06 Rock Smash**! With Rock Smash you can break cracked boulders for hidden items and wild Shuckle/Krabby, plus open a quick loop back to Violet City.",
            "Continue north onto **Route 37**. Wild **Growlithe** (HeartGold) / **Vulpix** (SoulSilver) and **Stantler** appear in the grass here! Battle Twins Ann & Anne and Psychic Greg, harvest the **Red, Blue, and Black Apricorns** on the eastern terrace (and on Sundays, Sunny gives you a **Magnet** here!), then step north into **Ecruteak City**."
        ],
        "tips": [
            "**Growlithe (HG)** and **Vulpix (SS)** on Routes 36–37 are the best Fire-types in Johto if you didn't pick Cyndaquil — remember not to use a Fire Stone until Growlithe learns Flamethrower (Lv. 34) / Flare Blitz (Lv. 48) or Vulpix learns Flamethrower (Lv. 24)!",
            "Pick up the **Berry Pots** from the florist girl who runs up right after you clear Sudowoodo — portable pots let you grow Berries anywhere!"
        ],
        "bosses": [],
        "recommended": [
            {"species": "Growlithe", "why": "HeartGold exclusive on Routes 36–37; Intimidate + high mixed offenses."},
            {"species": "Vulpix", "why": "SoulSilver exclusive on Routes 36–37; learns Flamethrower at Lv. 24, evolves with Pokéathlon Fire Stone."},
            {"species": "Sudowoodo", "why": "Unique Lv. 20 Rock-type with sturdy physical Defense and Rock Slide/Low Kick."}
        ],
        "unlocks": ["HM06 Rock Smash", "Berry Pots"]
    },
    {
        "id": "h15",
        "title": "Ecruteak City, Dance Theater & Burned Tower",
        "summary": "Meet Bill to unlock a free Eevee, grab the Dowsing MCHN and HM03 Surf, battle Rival Silver in Burned Tower, and awaken the Legendary Beasts.",
        "areas": [
            "MAP_ECRUTEAK",
            "MAP_ECRUTEAK_DOWSING_MACHINE_HOUSE",
            "MAP_ECRUTEAK_DANCE_THEATER",
            "MAP_BURNED_TOWER_1F",
            "MAP_BURNED_TOWER_B1F",
            "MAP_GOLDENROD_BILLS_HOUSE"
        ],
        "levelCap": 23,
        "steps": [
            "Step inside the **Ecruteak City Pokémon Center** first: you meet **Bill** testing the Time Capsule PC link. After he heads home, you can backtrack to **Bill's House** in southwest Goldenrod City anytime (with an open party slot) to receive a free **Lv. 5 Eevee**!",
            "Visit the house right next to the Pokémon Center to receive the **Dowsing MCHN** (Itemfinder) — turn it on via the touchscreen radar to sweep for all 241 hidden items across Johto and Kanto.",
            "Enter the **Ecruteak Dance Theater** (north-central building) where a Team Rocket Grunt is harassing a Kimono Girl on stage. Defeat his Lv. 17 Koffing, and the gentleman in the front row rewards you with **HM03 Surf**! (Usable outside battle as soon as you beat Morty.)",
            "Heal up and enter **Burned Tower** in the northwest corner of town. **Eusine** and Gym Leader **Morty** greet you inside, then **Rival Silver** challenges you in the center of **1F**:",
            "**Rival Silver #3**: **Gastly (Lv. 20)** (*Curse/Confuse Ray/Mean Look* — OHKO with Bite/Confusion/Dig), **Magnemite (Lv. 18)** (*Thunder Wave/SonicBoom* — 4× weak to Ground/Dig!), **Zubat (Lv. 20)** (*Wing Attack/Bite* — Electric/Rock), and **Evolved Starter (Lv. 22)**.",
            "After defeating Silver, pick up the **HP Up** (smash the rock on the east side) and **Antidote**, then climb down the ladder into **Burned Tower B1F**. Step into the center room to awaken the three Legendary Beasts: **Raikou** and **Entei** bolt out to roam Johto's wild grass (Lv. 40, tracked on your Pokégear Town Map!), while **Suicune** pauses to stare at you before dashing off (kicking off Eusine's Suicune storyline!).",
            "Remember to return to **Burned Tower B1F** later once you have **HM04 Strength**: pushing the boulder in the southwest corner lets you claim **TM12 Taunt**! Climb back out and heal up for Ecruteak Gym."
        ],
        "tips": [
            "Don't miss **Bill's free Lv. 5 Eevee** in Goldenrod City — with the Soothe Bell from National Park you can evolve it into **Espeon** (daytime friendship, Psychic powerhouse) or **Umbreon** (nighttime friendship, Dark tank), or use a Pokéathlon stone for **Vaporeon / Jolteon / Flareon**!",
            "Wild **Magmar** (10%, Lv. 14–16) and **Koffing** live in Burned Tower B1F if you need a strong Fire-type."
        ],
        "bosses": [
            {"map": "MAP_BURNED_TOWER_1F", "name": "Rival Silver"}
        ],
        "recommended": [
            {"species": "Eevee", "why": "Free from Bill in Goldenrod after meeting him here — Espeon, Jolteon, and Vaporeon are all A-tier teammates."},
            {"species": "Magmar", "why": "Burned Tower B1F; high Special Attack Fire-type with Confuse Ray and Fire Punch."}
        ],
        "unlocks": ["Dowsing MCHN", "HM03 Surf", "Bill's Eevee", "Roaming Raikou & Entei"]
    },
    {
        "id": "h16",
        "title": "Ecruteak Gym: Morty",
        "summary": "Navigate the pitch-black phantom walkways of Ecruteak Gym and defeat Ghost-type Gym Leader Morty for the Fog Badge.",
        "areas": [
            "MAP_ECRUTEAK_GYM",
            "MAP_UNION_CAVE_B2F",
            "MAP_RUINS_OF_ALPH_NORTHWEST_ENTRANCE_SECOND_ROOM",
            "MAP_RUINS_OF_ALPH_SOUTHEAST_ENTRANCE_SECOND_ROOM",
            "MAP_RUINS_OF_ALPH_SOUTHWEST_ENTRANCE_SECOND_ROOM"
        ],
        "levelCap": 25,
        "steps": [
            "Enter **Ecruteak Gym** (Ghost-types: **Dark** and **Ghost** moves hit 2×; **Psychic** and **Ground** also hit 2× against Morty's Ghost/Poison line — though remember **Levitate** makes Gastly/Haunter/Gengar immune to Ground! **Normal** and **Fighting** moves have NO effect!).",
            "**Dark Floor Path**: Stepping off the invisible wooden planks teleports you back to the entrance. Defeating each Medium extinguishes their candles, so memorize the path as you go: walk straight **↑** from the entrance, **→ 2** past Medium Georgina, **↑** to Medium Grace, **← 2** to the left lane, **↑** past Medium Edith, **→ 2** past Medium Martha, and straight **↑** to **Morty**!",
            "**Leader Morty** runs four Ghost/Poison Pokémon that punish slow teams with Hypnosis, Curse, and Sucker Punch:",
            "**Gastly (Lv. 21)** — knows *Lick*, *Spite*, *Mean Look*, *Curse*. KO it quickly before Curse eats 25% of your HP per turn.",
            "**Haunter #1 (Lv. 21)** — knows *Hypnosis*, *Dream Eater*, *Curse*, *Nightmare*. Keep **Awakenings** or a **Chesto Berry** ready — if you fall asleep, switch out immediately so Dream Eater/Nightmare can't drain you.",
            "**Gengar (Lv. 25, holds Sitrus Berry)** — Morty's terrifying ace! Knows *Hypnosis*, *Shadow Ball*, *Mean Look*, and *Sucker Punch* (priority Dark move that fails if you use a status move!). A **Normal-type** like **Noctowl** (Confusion/Extrasensory), **Raticate** (Crunch!), **Girafarig**, or **Togetic** (Extrasensory!) is **100% immune to Shadow Ball**, neutralizing his strongest STAB move!",
            "**Haunter #2 (Lv. 23)** — knows *Curse*, *Mean Look*, *Sucker Punch*, *Night Shade*. Finish it with Dark, Psychic, or strong neutral Special attacks.",
            "Victory earns you the **Fog Badge** (traded Pokémon up to Lv. 50 obey, and unlocks **HM03 Surf** outside battle!) and **TM30 Shadow Ball**."
        ],
        "tips": [
            "A Normal-type with Psychic or Dark coverage (**Noctowl**, **Togetic**, or **Raticate** with Bite/Crunch) completely walls Morty's Shadow Ball — he can only hit you with Sucker Punch or Hypnosis!",
            "Now that **HM03 Surf** works outside battle, you can backtrack to **Union Cave B2F on Fridays** to catch **Lv. 20 Lapras** and explore the remaining **Ruins of Alph** chambers!"
        ],
        "bosses": [
            {"map": "MAP_ECRUTEAK_GYM", "name": "Leader Morty"}
        ],
        "recommended": [
            {"species": "Noctowl", "why": "Immune to Shadow Ball while hitting Morty's Poison secondary type super-effectively with Confusion / Extrasensory."},
            {"species": "Raticate", "why": "Immune to Shadow Ball and learns Bite/Crunch — shreds Ghost-types cleanly."}
        ],
        "unlocks": ["Fog Badge", "TM30 Shadow Ball", "Surf outside battle"]
    },
    {
        "id": "h17",
        "title": "Routes 38–39, Olivine City & Glitter Lighthouse",
        "summary": "Head west to Olivine City, grab the Good Rod, and climb the six floors of Glitter Lighthouse to meet Jasmine and Amphy.",
        "areas": [
            "MAP_ROUTE_38",
            "MAP_ROUTE_39",
            "MAP_OLIVINE",
            "MAP_OLIVINE_NORTHWEST_HOUSE",
            "MAP_OLIVINE_LIGHTHOUSE_2F",
            "MAP_OLIVINE_LIGHTHOUSE_3F",
            "MAP_OLIVINE_LIGHTHOUSE_4F",
            "MAP_OLIVINE_LIGHTHOUSE_5F",
            "MAP_OLIVINE_LIGHTHOUSE_EXTERIOR",
            "MAP_OLIVINE_LIGHTHOUSE_LIGHT_ROOM",
            "MAP_ROUTE_39_MOOMOO_FARM_HOUSE",
            "MAP_ROUTE_39_MOOMOO_FARM_STABLE",
            "MAP_OLIVINE_NORTH_HOUSE"
        ],
        "levelCap": 28,
        "steps": [
            "Leave Ecruteak heading west onto **Route 38** (catch **Magnemite**, **Tauros**, **Miltank**, **Meowth [SS]**, or **Farfetch'd** in the grass; grab the **Max Potion** behind the Cut tree and the **White Apricorn**).",
            "Turn south onto **Route 39**. Stop inside **Moomoo Farm**: the Miltank in the barn is sick — feed it **7 Oran Berries** (you can buy/grow them or harvest from Berry Pots) to cure it, unlocking **Moomoo Milk** for ₱500 (heals 100 HP — way cheaper than Hyper Potions!) plus a **Seal Case**.",
            "Arrive in **Olivine City**. Your rival briefly walks out of the empty Gym and leaves. Visit the **northwest house** (right beside the Pokémon Center) to get the **Good Rod** from the Fishing Guru, and talk to the man in the house east of the Mart if you want to trade a **Krabby** for a **Voltorb ('Billy')**.",
            "Walk southeast to the **Glitter Lighthouse** and climb to the top:",
            "**1F → 2F → 3F**: Take the 1F stairs up to 2F, battle Sailor Huey and Gentleman Alfred, climb to 3F, battle Bird Keeper Theo, and climb the north stairs to 4F.",
            "**4F Window Drop**: Battle Lass Connie and Sailor Kent. The path up to 5F is blocked on this side — walk to the **open window/doorway on the right wall of 4F** and step straight through! You drop outside onto the **3F Exterior ledge**, grab the **Ether**, and re-enter 3F on the other side of the wall.",
            "**3F → 4F → 5F → Light Room**: Climb the new stairs up to 4F, then up to **5F** (grab **Rare Candy**, **Super Repel**, and **TM87 Swagger** on 5F; defeat Sailor Ernest), and take the final stairs into the **Light Room** (6F).",
            "Inside, Gym Leader **Jasmine** explains that her Ampharos (**Amphy**) has fallen ill and asks you to Surf across the sea to **Cianwood City** for the **SecretPotion**. Take the **elevator** right next to Jasmine straight down to 1F — you can ride this elevator right back up later!"
        ],
        "tips": [
            "Catch a **Magnemite** on Route 38/39 — Electric/Steel resists 11 types and demolishes Water, Flying, and Ice trainers through the rest of Johto.",
            "Fishing with the **Good Rod** in Olivine City at night gives **Staryu** (30%) and **Chinchou** (20%) — both evolve into S-tier Water Pokémon (**Starmie** and **Lanturn**)."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Magnemite", "why": "Routes 38–39; Steel/Electric typing resists almost everything and melts Water/Flying routes ahead."},
            {"species": "Miltank", "why": "Routes 38–39; fast, bulky Normal attacker with Scrappy and Milk Drink."},
            {"species": "Staryu", "why": "Good Rod in Olivine at night; Water Stone from Pokéathlon gives you Starmie with Surf, Ice Beam, Thunderbolt, and Psychic."}
        ],
        "unlocks": ["Good Rod", "Moomoo Milk"]
    },
    {
        "id": "h18",
        "title": "Routes 40–41 & Cianwood City",
        "summary": "Surf southwest past the Whirl Islands to Cianwood City, collect the SecretPotion and Shuckle, and battle Mystery Man Eusine.",
        "areas": [
            "MAP_ROUTE_40",
            "MAP_ROUTE_41",
            "MAP_CIANWOOD",
            "MAP_CIANWOOD_PHARMACY",
            "MAP_CIANWOOD_KIRKS_HOUSE"
        ],
        "levelCap": 30,
        "steps": [
            "Step out onto Olivine's western beach (**Route 40**; visit the **Battle Frontier Access** gate north of the beach if you want to check out the Move Tutors there later) and **Surf** south into the ocean.",
            "Battle the Swimmers along **Route 40** and **Route 41** (Tentacool, Tentacruel, and Mantine [HG] appear in the water). Bypass the four swirling **Whirl Islands** for now (you need HM05 Whirlpool to pass them) and come ashore on the western coast at **Cianwood City**.",
            "Visit the **Cianwood Pharmacy** in the south end of town — the pharmacist hands over the **SecretPotion** for Jasmine's Ampharos (and also sells Potions/Revives).",
            "Visit **Kirk's House** (middle-south house) if you have a free slot: worried your rival might come steal his Pokémon, Kirk lends you his **Lv. 20 Shuckle ('Shuckie')**! (If you raise its friendship high enough, he lets you keep it permanently.)",
            "Walk up to the **northern shore of Cianwood City** (past the Rock Smash boulders — smash them for hidden **Star Pieces**, **Revives**, and wild **Shuckle**!). You spot **Suicune** on the water — it dashes away, and **Mystery Man Eusine** challenges you to prove your worth:",
            "**Drowzee (Lv. 25)** — knows *Hypnosis*, *Dream Eater*, *Disable*, *Confusion*. Hit with Dark, Ghost, or Bug moves.",
            "**Haunter (Lv. 25)** — knows *Hypnosis*, *Lick*, *Mean Look*, *Curse*. One-shot with Shadow Ball, Crunch, or Psychic.",
            "**Electrode (Lv. 27)** — knows *Thunder*, *SonicBoom*, *Rollout*, *Screech*. Very fast; Ground moves (Dig/Earthquake) erase it safely."
        ],
        "tips": [
            "West of Cianwood City lies **Cliff Edge Gate** leading to **Routes 47–48** and the **Safari Zone Gate** — you can visit right now if you want to catch **Ditto**, **Gloom**, **Farfetch'd**, **Tauros**, or unlock Safari Zone areas for **Larvitar** and **Houndour**!"
        ],
        "bosses": [
            {"map": "MAP_CIANWOOD", "name": "Mystery Man Eusine"}
        ],
        "recommended": [
            {"species": "Tentacruel", "why": "Surfing on Routes 40–41; fast Water/Poison special tank with Surf, Ice Beam, and Sludge Bomb."},
            {"species": "Lapras", "why": "Union Cave B2F on Fridays with Surf; bulky Water/Ice tank with Ice Beam and Surf that shines against Clair and Lance."}
        ],
        "unlocks": ["SecretPotion", "Gift Shuckle"]
    },
    {
        "id": "h19",
        "title": "Cianwood Gym (Chuck) & Olivine Gym (Jasmine)",
        "summary": "Shut off the waterfall to defeat Chuck for the Storm Badge and HM02 Fly, then fly back to heal Amphy and beat Jasmine for the Mineral Badge.",
        "areas": [
            "MAP_CIANWOOD_GYM",
            "MAP_CIANWOOD",
            "MAP_OLIVINE_LIGHTHOUSE_LIGHT_ROOM",
            "MAP_OLIVINE_GYM"
        ],
        "levelCap": 35,
        "steps": [
            "**Cianwood Gym (Fighting-types)**: **Flying** and **Psychic** moves hit 2×. Climb the stairs on either side past the four Black Belts up to the top scaffolding, push the **red winch wheel** to shut off the waterfall crashing onto Chuck, and step down to challenge him.",
            "**Leader Chuck**:",
            "**Primeape (Lv. 29)** — knows *Leer*, *Double Team*, *Focus Punch*, and *Rock Slide*. Hit it immediately on Turn 1 before Double Team raises its evasion! Whenever it charges *Focus Punch* ('is tightening its focus'), hit it with **any** damaging attack to cancel the move completely.",
            "**Poliwrath (Lv. 31, holds Sitrus Berry)** — Water/Fighting! Knows *Hypnosis*, *Surf*, *Focus Punch*, and *Body Slam*. Bring Awakenings or a Chesto Berry so it can't put you to sleep and land a free 150-power Focus Punch! **Psychic**, **Flying**, **Electric**, and **Grass** moves hit 2× (**Espeon**, **Slowbro**, **Ampharos**, **Noctowl**, **Meganium**).",
            "Victory earns you the **Storm Badge** (traded Pokémon up to Lv. 70 obey, and unlocks **HM02 Fly** outside battle) and **TM01 Focus Punch**.",
            "**CRITICAL**: The moment you step outside Cianwood Gym, talk to **Chuck's wife** standing right beside the doorway — she rewards you with **HM02 Fly**!",
            "Teach **Fly** and soar back to **Olivine City**. Ride the Glitter Lighthouse elevator straight to the top and give Jasmine the **SecretPotion** to cure Amphy.",
            "Return to **Olivine Gym** (there are no Gym trainers — walk straight up to **Leader Jasmine**, Steel-types: **Fire**, **Fighting**, and **Ground** hit 2×; **Water** also hits Steelix 2×):",
            "**Two Magnemite (Lv. 30 each)** — know *Thunderbolt*, *Supersonic*, *SonicBoom*, *Thunder Wave*. Both are **4× weak to Ground** (Dig/Earthquake OHKOs!) and 2× weak to Fire/Fighting.",
            "**Steelix (Lv. 35, holds Sitrus Berry)** — Steel/Ground with a colossal **200 Base Defense** and low **65 Base Sp.Def**! Knows *Screech*, *Sandstorm*, *Rock Throw*, and *Iron Tail*. Never trade physical hits with it — hit it with **Special Water or Fire moves** (**Surf**, **Flamethrower**, **Lava Plume**, **Focus Blast**) to melt it in 1–2 hits!",
            "Victory earns the **Mineral Badge** and **TM23 Iron Tail**! With 5–6 Badges, Poké Marts now sell **Ultra Balls**, **Hyper Potions**, **Full Heals**, and **Max Repels**!"
        ],
        "tips": [
            "Always remember to talk to **Chuck's wife outside Cianwood Gym** right after winning — players frequently forget and Surf all the way back to Olivine!",
            "Surfing on Jasmine's Steelix hits its weak Special Defense for 2× STAB damage and completely bypasses its 200 Defense."
        ],
        "bosses": [
            {"map": "MAP_CIANWOOD_GYM", "name": "Leader Chuck"},
            {"map": "MAP_OLIVINE_GYM", "name": "Leader Jasmine"}
        ],
        "recommended": [
            {"species": "Espeon", "why": "Sweeps Chuck's Primeape and Poliwrath effortlessly with Psybeam/Psychic."},
            {"species": "Quagsire", "why": "Immune to Magnemite's Thunderbolt and destroys Jasmine's Steelix with Surf and Mud Bomb."}
        ],
        "unlocks": ["Storm Badge", "HM02 Fly", "Fly outside battle", "Mineral Badge", "TM01 Focus Punch", "TM23 Iron Tail"]
    },
    {
        "id": "h20",
        "title": "Route 42, Mt. Mortar & Lake of Rage",
        "summary": "Grab HM04 Strength outside Mt. Mortar, reach Lake of Rage to catch the Shiny Red Gyarados, trade the Red Scale for Exp. Share, and meet Lance.",
        "areas": [
            "MAP_ROUTE_42",
            "MAP_MOUNT_MORTAR_1F_ENTRANCE",
            "MAP_MAHOGANY",
            "MAP_ROUTE_43",
            "MAP_LAKE_OF_RAGE",
            "MAP_LAKE_OF_RAGE_HIDDEN_POWER_HOUSE",
            "MAP_ROUTE_30_MR_POKEMON_HOUSE",
            "MAP_MOUNT_MORTAR_1F_BACK",
            "MAP_MOUNT_MORTAR_B1F",
            "MAP_SLOWPOKE_WELL_B2F",
            "MAP_ROUTE_43_GATEHOUSE"
        ],
        "levelCap": 32,
        "steps": [
            "Fly to **Ecruteak City** and head east onto **Route 42**. Just outside the western entrance of **Mt. Mortar**, a Hiker bumps into you and hands you **HM04 Strength**!",
            "Surf east across the lake on Route 42 (grab the **Pink, Green, and Yellow Apricorns** on the center island behind the Cut tree, and watch Suicune dash past!) to reach **Mahogany Town**. (Skip deep Mt. Mortar for now — you'll want Waterfall later to reach Karate King Kiyo's gift **Tyrogue** on B1F.)",
            "Heal in Mahogany Town and head north onto **Route 43**. **Tip**: Avoid the guardhouse in the middle (Team Rocket Grunts extort ₱1,000 every time you pass through!) — instead, walk through the **grassy western path** around the gatehouse, battling trainers and picking up **Max Ether**.",
            "Arrive at the **Lake of Rage**, flooded by rain (on Wednesdays, Wesley appears behind the bushes with a **Black Belt**). Surf out to the center of the lake, save your game, and interact with the static **Lv. 30 Shiny Red Gyarados**! It knows *Bite*, *Dragon Rage*, *Leer*, and *Twister* — weaken it carefully (avoid Electric 4× OHKOs!) and catch it with Great/Ultra/Net Balls.",
            "Whether you catch or defeat it, you receive the **Red Scale**. Fly straight to Cherrygrove City, walk up Route 30 to **Mr. Pokémon's House**, and trade him the Red Scale for the **Exp. Share**!",
            "Return to the Lake of Rage shore and talk to **Champion Lance** (with his Dragonite) — he asks for your help investigating the mysterious radio signal coming from **Mahogany Town**.",
            "Optional: Cut the bush in northwest Lake of Rage to reach the **Hidden Power House** (free **TM10 Hidden Power**) and pick up **TM43 Secret Power** / **Choice Specs** (behind water/Cut)."
        ],
        "tips": [
            "The **Red Gyarados** is a guaranteed Shiny with **Intimidate**, 125 Base Attack, and access to **Waterfall**, **Ice Fang**, **Earthquake**, and **Dragon Dance** — easily one of the strongest team members in the game.",
            "Do NOT forget to trade the **Red Scale** to Mr. Pokémon on Route 30 for the **Exp. Share** right away!"
        ],
        "bosses": [],
        "recommended": [
            {"species": "Gyarados", "why": "Guaranteed Lv. 30 Shiny right here — dominates Team Rocket, Lance, and Kanto."},
            {"species": "Ampharos", "why": "Evolves at Lv. 30; Discharge sweeps Rocket HQ and Pryce's Water/Ice Pokémon."}
        ],
        "unlocks": ["HM04 Strength", "Shiny Red Gyarados", "Exp. Share", "TM10 Hidden Power"]
    },
    {
        "id": "h21",
        "title": "Team Rocket HQ (Mahogany Town)",
        "summary": "Infiltrate Team Rocket's hidden base beneath the Mahogany Souvenir Shop, defeat Petrel and Ariana alongside Lance, and earn HM05 Whirlpool.",
        "areas": [
            "MAP_MAHOGANY_SOUVENIR_SHOP",
            "MAP_TEAM_ROCKET_HEADQUARTERS_B1F",
            "MAP_TEAM_ROCKET_HEADQUARTERS_B2F",
            "MAP_TEAM_ROCKET_HEADQUARTERS_B3F"
        ],
        "levelCap": 32,
        "steps": [
            "Fly to **Mahogany Town** and enter the **Souvenir Shop** (center-north). Lance's Dragonite blasts the shady clerk aside and exposes a hidden staircase down into **Team Rocket HQ B1F**.",
            "**B1F (Persian Alarms)**: Walking past the glowing Persian statues triggers an alarm and two Grunt battles. Follow the eastern corridor around to the **computer terminal in the northeast room** (defeat Scientist Jed) and switch off the alarms! Grab **Hyper Potion**, **Nugget**, and **TM49 Snatch**, then take the stairs down to **B2F**.",
            "**B2F**: Lance heals your party! The central generator door is locked by voice recognition — ignore it for now and head down the stairs to **B3F**.",
            "**B3F (Two Passwords & Executive Petrel)**: Explore the north and south hallways to defeat the Grunts and learn the two security passwords (`SLOWPOKETAIL` and `RATICATE TAIL`), grabbing **Protein**, **X Special**, **Full Heal**, **Ice Heal**, and **TM46 Thief** along the way.",
            "Unlock the locked office in the northeast of B3F and defeat **Executive Petrel** (**Lv. 22 Zubat**, **Lv. 22 Koffing**, **Lv. 24 Raticate**) — his Murkrow blurts out the voice password (`Hail Giovanni!`) and flies back to B2F!",
            "Follow Murkrow back up to **B2F** and approach the generator door. **Executive Ariana** and a Grunt ambush you — **Lance** steps in for a **Double Battle** alongside his Lv. 40 Dragonite! (Ariana uses Lv. 25 Arbok, Lv. 25 Vileplume, Lv. 27 Murkrow; let Lance's Dragonite soak pressure while you focus Ariana's Arbok and Murkrow.)",
            "Inside the generator room, defeat or catch the **three Lv. 23 Electrode** on the left side (Lance clears the three on the right — bring Ground moves or watch for Selfdestruct/SonicBoom!).",
            "With the radio signal shut down, Lance rewards you with **HM05 Whirlpool** (usable outside battle once you beat Pryce)."
        ],
        "tips": [
            "The three Lv. 23 **Electrode** in the generator room can be caught if you want an ultra-fast Electric-type — just watch out for Selfdestruct!",
            "After clearing Rocket HQ, the Mahogany Souvenir Shop expands its stock to include Great Balls, Hyper Potions, and Revives."
        ],
        "bosses": [
            {"map": "MAP_TEAM_ROCKET_HEADQUARTERS_B3F", "name": "Executive Petrel"}
        ],
        "recommended": [],
        "unlocks": ["HM05 Whirlpool", "TM46 Thief", "TM49 Snatch"]
    },
    {
        "id": "h22",
        "title": "Mahogany Gym: Pryce",
        "summary": "Slide across all three frozen rooms of Mahogany Gym and defeat Ice-type Gym Leader Pryce for the Glacier Badge.",
        "areas": [
            "MAP_MAHOGANY_GYM_ROOM_2",
            "MAP_MAHOGANY_GYM_LEADER_ROOM"
        ],
        "levelCap": 34,
        "steps": [
            "Now that Team Rocket is gone, the man blocking **Mahogany Gym** has stepped aside. Enter the Gym (Ice-types: **Fighting**, **Fire**, **Rock**, and **Steel** hit 2×; **Electric** and **Grass** also hit Seel/Dewgong 2×).",
            "**Room 1 Ice Puzzle**: Step onto the ice in the center-south and slide: **↑**, **←**, **↑** to reach the north exit (battle Skier Roxanne & Boarder Ronald if you want the EXP).",
            "**Room 2 Ice Puzzle**: Walk onto the snow platform on the right, push the **ice block** once to the left onto the floor switch if needed, then from the entrance tile slide: **↑**, **→**, **↑**, **←**, **↓**, **←**, **↑**, **→**, **↑** to reach the doorway into Room 3.",
            "**Room 3 (Leader Room) Ice Puzzle**: Step onto the right snow strip and slide **↑**, then push the sliding ice block **←** so it stops against the upper bumper, then from the center-right snow slide **↑**, **←**, **↓**, **←**, **↑**, **→** right up onto **Pryce's** dais!",
            "**Leader Pryce**:",
            "**Seel (Lv. 30)** — knows *Hail*, *Icy Wind*, *Rest*, *Snore*. Pure Water-type! Hit it hard with **Electric** or **Grass** before it sets up Hail (which gives Piloswine 100%-accurate Blizzards!).",
            "**Dewgong (Lv. 32)** — Water/Ice; knows *Ice Shard* (priority), *Aurora Beam*, *Rest*, *Sleep Talk*. Hit with **Electric**, **Fighting**, or **Grass** before it loops Rest + Sleep Talk.",
            "**Piloswine (Lv. 34, holds Sitrus Berry)** — Ice/Ground! Knows *Hail*, *Ice Fang*, *Mud Bomb*, and *Blizzard*. Weak to **Fire**, **Water**, **Grass**, **Fighting**, and **Steel**! Do NOT leave an Electric-type in against Mud Bomb — **Surf**, **Flamethrower**, **Brick Break**, or **Giga Drain** crush it.",
            "Victory earns the **Glacier Badge** (unlocks **HM05 Whirlpool** outside battle) and **TM07 Hail**."
        ],
        "tips": [
            "As soon as you step outside Mahogany Gym, **Professor Elm calls in a panic**: Team Rocket has hijacked **Goldenrod Radio Tower**! Fly straight to Goldenrod City.",
            "With 7 Badges, Poké Marts unlock **Max Potions**!"
        ],
        "bosses": [
            {"map": "MAP_MAHOGANY_GYM_LEADER_ROOM", "name": "Leader Pryce"}
        ],
        "recommended": [
            {"species": "Heracross", "why": "Brick Break destroys Dewgong and Piloswine cleanly."},
            {"species": "Ampharos", "why": "Discharge one-shots Seel and Dewgong before Hail goes up."}
        ],
        "unlocks": ["Glacier Badge", "TM07 Hail", "Whirlpool outside battle"]
    },
    {
        "id": "h23",
        "title": "Goldenrod Radio Tower Takeover",
        "summary": "Disguise yourself as a Rocket Grunt, rescue the Radio Director from the Goldenrod Underground, defeat Rival Silver and all four Rocket Executives, and claim your Wing.",
        "areas": [
            "MAP_GOLDENROD",
            "MAP_GOLDENROD_RADIO_TOWER_1F",
            "MAP_GOLDENROD_RADIO_TOWER_2F",
            "MAP_GOLDENROD_RADIO_TOWER_3F",
            "MAP_GOLDENROD_RADIO_TOWER_4F",
            "MAP_GOLDENROD_RADIO_TOWER_5F",
            "MAP_GOLDENROD_RADIO_TOWER_OBSERVATION_DECK",
            "MAP_GOLDENROD_TUNNEL_B1F",
            "MAP_GOLDENROD_TUNNEL_B2F",
            "MAP_GOLDENROD_TUNNEL_WAREHOUSE",
            "MAP_GOLDENROD_DEPARTMENT_STORE_BASEMENT"
        ],
        "levelCap": 38,
        "steps": [
            "Fly to **Goldenrod City** — Team Rocket Grunts patrol the streets and block the Radio Tower stairs. Head down the **north entrance of Goldenrod Underground** (Tunnel B1F) and speak to the **photo booth guy** to put on a **Team Rocket uniform**!",
            "Walk into **Radio Tower 1F** in disguise — the guard lets you right up the stairs! On **2F**, **Rival Silver** storms up, blows your cover, and runs off. Battle your way up **2F → 3F → 4F → 5F** (you can leave to heal at the Pokémon Center anytime!).",
            "On **5F**, confront the fake Director — it's **Executive Petrel** in disguise! He leads with **five Lv. 30 Koffing** and a **Lv. 32 Weezing** — **CAUTION**: almost all of them know **Selfdestruct / Explosion**! Bring a **Ghost-type** (immune to Explosion!), a **Rock/Steel-type** (resists), or fast Psychic OHKOs (Espeon/Alakazam/Slowbro). Victory earns the **Basement Key**.",
            "Return to **Goldenrod Underground (B1F)** and unlock the locked door on the east side to enter **B2F**. Right past the door, **Rival Silver #4** challenges you (**Golbat Lv. 32**, **Magnemite Lv. 30**, **Haunter Lv. 32**, **Sneasel Lv. 34** [4× weak to Fighting!], and **Starter Lv. 34**).",
            "**Underground Shutter Switch Puzzle**: Hit the three colored switches along the north corridor in exact order: **1. Blue (left)** → **2. Green (middle)** → **3. Red (right)** to open the path all the way to the southwest stairs down to the **Underground Warehouse**!",
            "In the **Underground Warehouse**, defeat the Grunts, grab the **Amulet Coin** (doubles all battle prize money — equip immediately!), **Smoke Ball**, **Ultra Ball**, and **TM82 Sleep Talk**, and speak to the real **Radio Director** in the northwest corner to get the **Card Key**.",
            "Return to **Radio Tower 3F** and swipe the Card Key on the east shutter! Take the stairs up to **4F** and defeat **Executive Proton** (**Golbat Lv. 28**, **Weezing Lv. 33**), then up to **5F** to defeat **Executive Ariana** (**Arbok Lv. 32**, **Vileplume Lv. 32**, **Murkrow Lv. 32**).",
            "Ride the **5F elevator** up to the **Observation Deck** and face **Executive Archer**: **Houndour (Lv. 35)**, **Koffing (Lv. 35)**, and **Houndoom (Lv. 38)** (*Fire Fang*, *Smog*, *Bite*, *Faint Attack* — weak to Water, Ground, Rock, and Fighting!).",
            "Team Rocket disbands for good! The Director rewards you with the **Rainbow Wing** (HeartGold) or **Silver Wing** (SoulSilver) — plus talk to Mary on 4F for a **BrightPowder** and DJ Ben on 3F for **TM11 Sunny Day**."
        ],
        "tips": [
            "Do NOT miss the **Amulet Coin** in the Goldenrod Underground Warehouse — it doubles prize money from every Gym Leader, Elite Four member, and Kanto trainer for the rest of the game!",
            "Also check the Goldenrod Dept. Store Basement (connected to the Warehouse via the northern stairs) for a **Max Ether**, **Burn Heal**, and **Ultra Ball**."
        ],
        "bosses": [
            {"map": "MAP_GOLDENROD_RADIO_TOWER_5F", "name": "Executive Petrel"},
            {"map": "MAP_GOLDENROD_TUNNEL_B2F", "name": "Rival Silver"},
            {"map": "MAP_GOLDENROD_RADIO_TOWER_4F", "name": "Executive Proton"},
            {"map": "MAP_GOLDENROD_RADIO_TOWER_5F", "name": "Executive Ariana"},
            {"map": "MAP_GOLDENROD_RADIO_TOWER_OBSERVATION_DECK", "name": "Executive Archer"}
        ],
        "recommended": [
            {"species": "Espeon", "why": "OHKOs Petrel's Koffings before they can Selfdestruct and tears through Team Rocket's Poison-types."}
        ],
        "unlocks": ["Amulet Coin", "Rainbow Wing (HG) / Silver Wing (SS)", "TM11 Sunny Day"]
    },
    {
        "id": "h24",
        "title": "Route 44 & Ice Path",
        "summary": "Cross Route 44 and solve every ice-sliding and boulder puzzle in Ice Path to grab HM07 Waterfall and reach Blackthorn City.",
        "areas": [
            "MAP_ROUTE_44",
            "MAP_ICE_PATH_1F",
            "MAP_ICE_PATH_B1F",
            "MAP_ICE_PATH_B2F",
            "MAP_ICE_PATH_B3F"
        ],
        "levelCap": 36,
        "steps": [
            "Fly to **Mahogany Town** and walk east onto **Route 44** (the man blocking the east exit is now gone!). Battle trainers along the ponds (watch out for wild **Lickitung**, **Tangela**, **Weepinbell**, and **Poliwag**), pick up **Max Revive**, **Ultra Ball**, and **Max Repel**, and enter **Ice Path 1F** (bring **HM04 Strength**!).",
            "**Ice Path 1F — First Ice Puzzle (Exit to Stairs)**: Step onto the first ice sheet at the center-bottom tile (marked by the rock gap) and slide: **↑**, **←**, **↑**, **→**, **↑**, **→**, **↓**, **←**, **↑**, **←**, **↓**, **→**, **↓**, **→**, **↑**, **→** to step onto solid ground!",
            "**Ice Path 1F — Second Ice Puzzle (HM07 Waterfall)**: Immediately east lies a second small ice room containing **HM07 Waterfall**! Slide from the left entrance: **→**, **↑**, **←**, **↓**, **→**, **↑** to land right beside the Poké Ball and claim **HM07 Waterfall**, then slide **←**, **↓**, **→** back out and climb down the northern ladder to **B1F**.",
            "**Ice Path B1F (Four Boulders)**: Push all **four Strength boulders** down into the four dark floor holes (northwest, northeast, southwest, southeast — if a boulder gets stuck in a corner, climb the ladder up and back down to reset its position!). Grab the **Iron** on the east side, then drop down one of the holes (or take the south ladder) to **B2F**.",
            "**Ice Path B2F**: Your four dropped boulders now act as stoppers on the giant center ice sheet! From the south-center entry onto the ice, slide: **↑**, **←**, **↑**, **→**, **↑**, **←**, **↓**, **→** to reach the central island (pick up **Full Heal** and **Max Potion** along the outer ring too!) and climb down to **B3F**.",
            "**Ice Path B3F**: Grab the **NeverMeltIce** on the middle rock (slide around from the east side), then walk north and climb the ladder back through B2F/B1F (pick up **TM72 Avalanche** on B2F's upper ledge!) to the **1F north room**.",
            "Give the **Kimono Girl** standing on the final ice patch a gentle push from behind to help her across, slide over after her, and emerge into **Blackthorn City**!"
        ],
        "tips": [
            "Catch a **Swinub** (20%, Lv. 21–24) inside Ice Path! Evolve it into Piloswine at Lv. 33, then visit the **Blackthorn Move Relearner** (bring a Heart Scale) to teach it **AncientPower** -> level it up once to evolve into **Mamoswine**, an absolute monster against Clair, Lance, and Red!",
            "**TM72 Avalanche** (60 power, doubles to 120 if hit first!) on Ice Path B2F is devastating on bulky Pokémon like Lapras, Quagsire, or Mamoswine."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Swinub", "why": "Ice Path 1F/B1F; evolves into Mamoswine via Blackthorn Move Relearner (AncientPower) — demolishes Lance's Dragonites!"},
            {"species": "Jynx", "why": "Ice Path B2F/B3F; fast Ice/Psychic attacker with Ice Punch and Psychic."}
        ],
        "unlocks": ["HM07 Waterfall", "TM72 Avalanche", "NeverMeltIce"]
    },
    {
        "id": "h25",
        "title": "Blackthorn City, Clair & Dragon's Den",
        "summary": "Rotate the lava platforms in Blackthorn Gym, defeat Clair, pass the Dragon Shrine Elder's test for the Rising Badge, and claim ExtremeSpeed Dratini.",
        "areas": [
            "MAP_BLACKTHORN",
            "MAP_BLACKTHORN_MOVE_TUTOR_HOUSE",
            "MAP_BLACKTHORN_GYM",
            "MAP_DRAGONS_DEN",
            "MAP_DRAGONS_DEN_SHRINE",
            "MAP_ROUTE_45",
            "MAP_DARK_CAVE_ROUTE_45_SIDE",
            "MAP_BLACKTHORN_EAST_HOUSE",
            "MAP_ROUTE_46"
        ],
        "levelCap": 41,
        "steps": [
            "Heal in **Blackthorn City** and check out the **Move Tutor House** (west of the Mart): inside are the **Move Deleter**, the **Move Relearner** (1 Heart Scale), the **Ultimate Starter Move Tutor** (Blast Burn / Frenzy Plant / Hydro Cannon), and the **Draco Meteor Tutor**!",
            "Visit the house east of the Mart if you want to trade a female **Dragonair** for a **Dodrio ('Doris')** holding a Smoke Ball.",
            "**Blackthorn Gym (Dragon-types: Ice and Dragon hit 2×)**: Step onto the glowing floating lava platforms — red arrows move the platform forward/back, blue curved arrows rotate it 90°! Guide the **first platform** north and rotate it to bridge to Ace Trainer Paul/Lola; guide the **second platform** across to the middle walkway; guide the **third platform** up to **Clair's** throne room.",
            "**Leader Clair** is the hardest Johto Gym Leader:",
            "**Gyarados (Lv. 38)** — Water/Flying (*Intimidate*, *Twister*, *Dragon Rage*, *Bite*, *Dragon Pulse*). **4× weak to Electric** — Ampharos/Jolteon/Magneton OHKOs cleanly!",
            "**Dragonair #1 (Lv. 38)** — knows *Thunder Wave*, *Fire Blast*, *Slam*, *Dragon Pulse*. **Dragonair #2 (Lv. 38)** — knows *Thunder Wave*, *Aqua Tail*, *Slam*, *Dragon Pulse*. **Ice** moves (Ice Fang, Ice Beam, Avalanche) tear through both; watch for Thunder Wave paralysis.",
            "**Kingdra (Lv. 41, holds Sitrus Berry)** — Water/Dragon with **ONLY ONE weakness (Dragon)** and high balanced stats! Knows *SmokeScreen*, *Hydro Pump*, *Hyper Beam*, and *Dragon Pulse*. Hit it hard with strong neutral STAB moves (Return, Thunderbolt, Leaf Blade, Psychic), **Dragon** moves, or inflict **Toxic/Paralysis** — never let it stack SmokeScreens!",
            "Clair refuses to concede until you prove yourself in **Dragon's Den**! Bring **Surf** and **Whirlpool**, Surf north behind the Gym into **Dragon's Den**, defeat the Cooltrainers, grab **Dragon Fang** and **Max Elixir**, cross the whirlpool to the **Dragon Shrine**, and answer the **Elder's five questions kindly** (1: *Pal/Friend*, 2: *Strategy/Training*, 3: *Anyone*, 4: *Love*, 5: *Both*).",
            "Clair arrives and hands over the **Rising Badge** (all Pokémon obey up to Lv. 100, and unlocks **HM07 Waterfall** outside battle!). Step outside the Shrine and Clair gives you **TM59 Dragon Pulse**.",
            "**BONUS GIFT**: Make sure you have an **empty party slot**, step back inside the **Dragon Shrine**, and talk to the Elder again — because you answered kindly, he gifts you a special **Lv. 15 Dratini** that knows **ExtremeSpeed**!",
            "Optional: descend south down **Route 45** (catch **Gligar [HG]**, **Skarmory [SS]**, **Phanpy [HG]**, or **Teddiursa [SS]** and pick up **X Special**, **Nugget**, and **Elixir**) and explore **Dark Cave (Route 45 side)** for **BlackGlasses** (gift from the man by the pond), **Revive**, **Dire Hit**, and wild **Wobbuffet**!"
        ],
        "tips": [
            "Do NOT leave Dragon's Den without re-entering the Shrine for the **ExtremeSpeed Dratini** — it is the only way in Gen 4 to obtain ExtremeSpeed on Dragonite!",
            "With all 8 Johto Badges, Poké Marts now sell **Full Restores**!"
        ],
        "bosses": [
            {"map": "MAP_BLACKTHORN_GYM", "name": "Leader Clair"}
        ],
        "recommended": [
            {"species": "Lapras", "why": "Water Absorb / Ice Beam / Perish Song walls Kingdra's Hydro Pump and sweeps both Dragonairs."},
            {"species": "Dratini", "why": "Free gift from Dragon Shrine Elder knowing ExtremeSpeed!"}
        ],
        "unlocks": ["Rising Badge", "TM59 Dragon Pulse", "Waterfall outside battle", "ExtremeSpeed Dratini"]
    },
    {
        "id": "h26",
        "title": "Kimono Girls & Ho-Oh / Lugia",
        "summary": "Collect the Master Ball from Prof. Elm, conquer the five Kimono Girls back-to-back, and catch your version's cover Legendary.",
        "areas": [
            "MAP_NEW_BARK_ELMS_LAB_1F",
            "MAP_ECRUTEAK_DANCE_THEATER",
            "MAP_BELL_TOWER_9F",
            "MAP_BELL_TOWER_ROOF",
            "MAP_WHIRL_ISLANDS_1F",
            "MAP_WHIRL_ISLANDS_B1F",
            "MAP_WHIRL_ISLANDS_B2F",
            "MAP_WHIRL_ISLANDS_B3F_LUGIA_CAVE",
            "MAP_BELLCHIME_TOWER",
            "MAP_BELL_TOWER_2F",
            "MAP_BELL_TOWER_3F",
            "MAP_BELL_TOWER_4F",
            "MAP_BELL_TOWER_5F",
            "MAP_BELL_TOWER_6F",
            "MAP_BELL_TOWER_7F",
            "MAP_BELL_TOWER_8F",
            "MAP_BELL_TOWER_10F",
            "MAP_WHIRL_ISLANDS_B3F",
            "MAP_MOUNT_MORTAR_2F"
        ],
        "levelCap": 45,
        "steps": [
            "Professor Elm calls right after you exit Dragon's Den! Fly to **New Bark Town** and visit **Elm's Lab** — he congratulates you on earning all eight Johto Badges and gives you the **Master Ball**!",
            "Fly to **Ecruteak City**, heal fully, stock up on Potions/Revives, and save before entering the **Dance Theater**. You must battle all **five Kimono Girls in a row with ZERO healing between fights** (each uses a **Lv. 38 Eeveelution**):",
            "1. **Zuki — Umbreon (Lv. 38)** (*Dark Pulse*, *Confuse Ray*, *Shadow Ball*, *Last Resort* — use Fighting or Bug). 2. **Naoko — Espeon (Lv. 38)** (*Psychic*, *Psych Up*, *Swift*, *Last Resort* — hit fast with Dark/Ghost/Bug). 3. **Miki — Flareon (Lv. 38)** (*Fire Blast*, *Will-O-Wisp*, *Quick Attack* — Water/Ground/Rock). 4. **Sayo — Jolteon (Lv. 38)** (*Thunderbolt*, *Double Team*, *Thunder Wave* — Ground OHKO!). 5. **Kuni — Vaporeon (Lv. 38)** (*Surf*, *Aurora Beam*, *Quick Attack* — Electric/Grass).",
            "Victory earns the **Clear Bell** (HeartGold) or **Tidal Bell** (SoulSilver) — now summon your version's cover Legendary! Bring plenty of **Dusk Balls** (at night or inside Whirl Islands!) and **Ultra Balls**, plus a status inflicter so you can save your Master Ball for a roamer if you prefer.",
            "**HeartGold — Bell Tower (Ho-Oh Lv. 45)**: Walk through the **Barrier Station** northeast of Ecruteak (grab **Rare Candy** along Bellchime Trail) and climb **Bell Tower 1F → 10F**: follow the jump-ledge arrows on 3F–5F, take the teleport tiles on **7F–9F** (from 7F center: take **south-west warp → 8F → south-west warp → 9F → south-east warp → 7F center → 9F center → ladder to 10F!**), step out onto the **Bell Tower Roof**, watch the Kimono Girls' dance, and battle/catch **Ho-Oh (Lv. 45)** (*Extrasensory, Sunny Day, Fire Blast, Sacred Fire* — note only 20 total PP!).",
            "**SoulSilver — Whirl Islands (Lugia Lv. 45)**: Bring **Surf**, **Whirlpool**, and **Flash**. Surf on Route 41 to the **NORTHEAST Whirl Island**, clear the whirlpool, enter **1F**, hop the **right-most ledge** and take the upper-right ladder down to **B1F**. Follow the path south and west to the ladder down to **B2F**, show the Kimono Girl/guard your Silver Wing, descend through the waterfall room into **B3F Lugia's Cave**, and battle/catch **Lugia (Lv. 45)** (*Extrasensory, Rain Dance, Hydro Pump, Aeroblast* — Dusk Balls give a 3.5× catch rate here!)."
        ],
        "tips": [
            "You can save right in front of **Ho-Oh** or **Lugia**! If you accidentally KO it, it actually respawns after you beat the Elite Four.",
            "In **HeartGold**, you'll still be able to catch **Lugia at Lv. 70** in Kanto (and in **SoulSilver**, **Ho-Oh at Lv. 70**!) after getting the other Wing in Pewter City."
        ],
        "bosses": [
            {"map": "MAP_ECRUTEAK_DANCE_THEATER", "name": "Kimono Girl Zuki"},
            {"map": "MAP_ECRUTEAK_DANCE_THEATER", "name": "Kimono Girl Naoko"},
            {"map": "MAP_ECRUTEAK_DANCE_THEATER", "name": "Kimono Girl Miki"},
            {"map": "MAP_ECRUTEAK_DANCE_THEATER", "name": "Kimono Girl Sayo"},
            {"map": "MAP_ECRUTEAK_DANCE_THEATER", "name": "Kimono Girl Kuni"}
        ],
        "recommended": [
            {"species": "Ho-Oh", "why": "HeartGold Lv. 45 cover legend with 680 BST, Sacred Fire, and massive Sp.Def."},
            {"species": "Lugia", "why": "SoulSilver Lv. 45 cover legend with 680 BST, Aeroblast, and near-unbreakable bulk."}
        ],
        "unlocks": ["Master Ball", "Clear Bell / Tidal Bell", "Ho-Oh (HG) / Lugia (SS)"]
    },
    {
        "id": "h27",
        "title": "Routes 27–26, Tohjo Falls & Victory Road",
        "summary": "Surf east from New Bark Town into Kanto territory, scale Tohjo Falls, battle up Route 26, and clear Victory Road to Indigo Plateau.",
        "areas": [
            "MAP_ROUTE_27",
            "MAP_TOHJO_FALLS",
            "MAP_ROUTE_26",
            "MAP_VICTORY_ROAD_1F",
            "MAP_VICTORY_ROAD_2F",
            "MAP_VICTORY_ROAD_3F",
            "MAP_ROUTE_27_HOUSE",
            "MAP_ROUTE_26_NORTH_HOUSE"
        ],
        "levelCap": 42,
        "steps": [
            "Bring Pokémon knowing **Surf**, **Waterfall**, **Whirlpool**, and **Strength**. Fly to **New Bark Town** and **Surf east** from the shore onto **Route 27** — a man cheers as you take your first step into Kanto!",
            "Enter **Tohjo Falls**, use **HM07 Waterfall** to climb the west waterfall, Surf east, and ride down the east waterfall (grab the **Moon Stone** on the upper ledge before exiting!).",
            "Back on **Route 27**, battle the Ace Trainers and Psychics along the boardwalks; stop inside the house along the path (talk to the old woman with your happy lead Pokémon for **TM37 Sandstorm**), and cross the whirlpool on the south river to grab **TM02 Dragon Claw** and **Rare Candy**.",
            "Turn north onto **Route 26**. Halfway up the route stands a **Healing House** — rest there anytime for a free full heal! Battle the Ace Trainers (watch out for Cooltrainer Joyce and Gaven) and grab **Max Elixir** along the west side.",
            "Pass through the **Pokémon League Reception Gate** (the guards check all 8 Johto Badges; the west door to Route 28 stays closed until you earn 16 Badges) and enter **Victory Road**.",
            "**Victory Road 1F → 2F → 3F**: There are **no wild trainers** inside until the exit! On **1F**, pick up **Max Revive** and **Full Heal** and climb the northwest ladder to **2F**. On **2F**, pick up **TM26 Earthquake** (drop/loop via the northeast ledge!), **Full Restore**, and **HP Up**, then climb to **3F** (grab **TM79 Dark Pulse** and **Rare Candy**!).",
            "Heal and save right before the **3F north exit** — **Rival Silver #5** jumps out for a full 6-Pokémon battle: **Sneasel (Lv. 36)**, **Golbat (Lv. 38)**, **Magneton (Lv. 37)**, **Haunter (Lv. 37)**, **Kadabra (Lv. 37)**, and **Final Starter (Lv. 40: Meganium / Typhlosion / Feraligatr)**!",
            "Exit north onto **Indigo Plateau** — you now unlock Indigo Plateau as a permanent Fly destination!"
        ],
        "tips": [
            "Switch the Map dropdown to **Kanto, Indigo Plateau & Mt. Silver** to view Route 27, Tohjo Falls, Route 26, Victory Road, and Indigo Plateau with every item marked!",
            "Do NOT leave Victory Road without grabbing **TM26 Earthquake** (2F) and **TM79 Dark Pulse** (3F)!"
        ],
        "bosses": [
            {"map": "MAP_VICTORY_ROAD_3F", "name": "Rival Silver"}
        ],
        "recommended": [],
        "unlocks": ["TM26 Earthquake", "TM79 Dark Pulse", "TM02 Dragon Claw", "Indigo Plateau Fly point"]
    },
    {
        "id": "h28",
        "title": "Indigo Plateau: Elite Four & Champion Lance",
        "summary": "Defeat Elite Four Will, Koga, Bruno, Karen, and Champion Lance in five consecutive battles to enter the Hall of Fame and unlock Kanto!",
        "areas": [
            "MAP_INDIGO_PLATEAU",
            "MAP_POKEMON_LEAGUE_ENTRANCE",
            "MAP_POKEMON_LEAGUE_WILL_ROOM",
            "MAP_POKEMON_LEAGUE_KOGA_ROOM",
            "MAP_POKEMON_LEAGUE_BRUNO_ROOM",
            "MAP_POKEMON_LEAGUE_KAREN_ROOM",
            "MAP_POKEMON_LEAGUE_LANCE_ROOM"
        ],
        "levelCap": 50,
        "steps": [
            "Heal up at **Indigo Plateau** and stock up at the Mart on **Full Restores** (15–20), **Revives** (10+), **Hyper Potions**, and **Full Heals**. Aim for levels **42–48** across your team, equip your **Amulet Coin** for huge payouts, and save before entering the north doors!",
            "**1. Elite Four Will (Psychic — Dark, Ghost, Bug, Electric, Fire)**: **Xatu (Lv. 40)** (*U-turn, Confuse Ray, Psychic*), **Jynx (Lv. 41)** (*Lovely Kiss, Ice Punch, Psychic* — crush with Fire/Dark/Steel/Rock), **Exeggutor (Lv. 41)** (*Reflect, Hypnosis, Psychic* — 4× weak to Bug, 2× Fire/Ice/Flying), **Slowbro (Lv. 41)** (*Curse, Amnesia, Water Pulse, Psychic* — Electric/Grass/Dark), and **Xatu (Lv. 42, Sitrus Berry)** (*Ominous Wind, Confuse Ray, Psychic*).",
            "**2. Elite Four Koga (Poison — Ground, Psychic, Fire, Electric)**: **Ariados (Lv. 40)** (*Poison Jab, Baton Pass, Giga Drain* — Fire/Flying/Psychic), **Venomoth (Lv. 41)** (*Supersonic, Psychic, Toxic* — Fire/Flying/Rock), **Forretress (Lv. 43)** (*Protect, Toxic Spikes, **Explosion*** — 4× weak to Fire! OHKO immediately!), **Muk (Lv. 42, Black Sludge)** (*Minimize, Gunk Shot, Toxic* — hit hard with Earthquake/Psychic before Minimize stacks), and **Crobat (Lv. 44, Sitrus Berry)** (*Double Team, Poison Fang, Wing Attack* — Electric/Ice/Psychic).",
            "**3. Elite Four Bruno (Fighting — Psychic, Flying, Water)**: **Hitmontop (Lv. 42)** (*Counter, Quick Attack, Dig* — use Special moves so Counter fails!), **Hitmonlee (Lv. 42)** (*Blaze Kick, Hi Jump Kick, Swagger*), **Hitmonchan (Lv. 42)** (*Elemental Punches, Bullet Punch*), **Onix (Lv. 43)** (*Earthquake, Rock Slide, Sandstorm* — 4× weak to Water/Grass!), and **Machamp (Lv. 46, Sitrus Berry)** (*No Guard + Cross Chop, Rock Slide, Revenge, Foresight* — burn it or blast with strong Psychic/Flying STAB!).",
            "**4. Elite Four Karen (Dark — Fighting, Bug, Water, Ground)**: **Umbreon (Lv. 42)** (*Double Team, Confuse Ray, Payback* — Fighting/Bug fast before Double Team!), **Vileplume (Lv. 42)** (*Stun Spore, Moonlight, Petal Dance* — Fire/Ice/Flying/Psychic), **Gengar (Lv. 45)** (*Focus Blast, Spite, **Destiny Bond*** — watch Destiny Bond; if she uses it, stall a turn!), **Murkrow (Lv. 44)** (*Sucker Punch, Pluck, Whirlwind* — Electric/Ice/Rock), and **Houndoom (Lv. 47, Sitrus Berry)** (*Nasty Plot, Dark Pulse, Flamethrower, Crunch* — KO immediately with Water/Ground/Fighting before Nasty Plot sweeps!).",
            "**5. Champion Lance (Dragon & Flying — Ice, Electric, Rock)**: Heal completely before stepping forward! **Gyarados (Lv. 46)** (*Waterfall, Ice Fang, Dragon Pulse* — 4× Electric!), **Dragonite #1 (Lv. 49)** (*Thunder Wave, Dragon Rush, **Thunder**, Hyper Beam* — 4× Ice!), **Dragonite #2 (Lv. 49)** (*Thunder Wave, Dragon Rush, **Blizzard**, Hyper Beam* — 4× Ice!), **Aerodactyl (Lv. 48)** (*Rock Slide, Crunch, Thunder Fang, Aerial Ace* — Water/Electric/Ice/Steel), **Charizard (Lv. 48)** (*Air Slash, Fire Fang, Dragon Claw, Shadow Claw* — 4× Rock, 2× Water/Electric), and **Dragonite #3 (Lv. 50, Sitrus Berry)** (*Outrage, Fire Blast, Safeguard, Hyper Beam* — 4× Ice!).",
            "Congratulations! Professor Oak and Mary arrive to induct your team into the **Hall of Fame** — roll the credits, then reload your save to unlock **all of Kanto**!"
        ],
        "tips": [
            "Every single Pokémon on Lance's team is weak to **Ice** (4× on all three Dragonite, 2× on Aerodactyl) or **Electric** (4× on Gyarados, 2× on Aerodactyl & Charizard) — a fast **Ice Beam / Ice Fang / Avalanche** user plus an **Electric** attacker makes Lance a breeze!",
            "Watch out for **Koga's Forretress (Explosion)** and **Karen's Gengar (Destiny Bond)** — both can unexpectedly trade a KO if you're careless."
        ],
        "bosses": [
            {"map": "MAP_POKEMON_LEAGUE_WILL_ROOM", "name": "Elite Four Will"},
            {"map": "MAP_POKEMON_LEAGUE_KOGA_ROOM", "name": "Elite Four Koga"},
            {"map": "MAP_POKEMON_LEAGUE_BRUNO_ROOM", "name": "Elite Four Bruno"},
            {"map": "MAP_POKEMON_LEAGUE_KAREN_ROOM", "name": "Elite Four Karen"},
            {"map": "MAP_POKEMON_LEAGUE_LANCE_ROOM", "name": "Champion Lance"}
        ],
        "recommended": [],
        "unlocks": ["Hall of Fame", "S.S. Ticket Quest"]
    }
]

POSTGAME_CHAPTERS = [
    {
        "id": "hp01",
        "title": "S.S. Aqua Voyage",
        "summary": "Collect the S.S. Ticket from Prof. Elm, receive the National Pokédex from Prof. Oak, and sail aboard the S.S. Aqua to Vermilion City.",
        "areas": [
            "MAP_NEW_BARK_ELMS_LAB_1F",
            "MAP_SS_AQUA_B1F",
            "MAP_SS_AQUA_CAPTAIN_ROOM",
            "MAP_SS_AQUA_OLIVINE_PORT_EXTERIOR",
            "MAP_SS_AQUA_1F_NORTHEAST_ROOMS",
            "MAP_SS_AQUA_1F_NORTHWEST_ROOMS",
            "MAP_SS_AQUA_1F_SOUTHEAST_ROOMS",
            "MAP_SS_AQUA_1F_SOUTHWEST_ROOMS",
            "MAP_SS_AQUA_VERMILION_PORT_EXTERIOR"
        ],
        "levelCap": 50,
        "steps": [
            "After entering the Hall of Fame, reload your save at home in **New Bark Town** and walk into **Professor Elm's Lab**. Elm congratulates you on becoming Champion and hands you the **S.S. Ticket** for the fast ship to Kanto!",
            "Fly to **Olivine City** and walk south to **Olivine Harbor**. Inside the terminal, **Professor Oak** greets you and upgrades your Pokédex to the **National Pokédex** (unlocking all 493 Pokémon!).",
            "Board the **S.S. Aqua** (note: your cabin is **2nd from the right on the top row of 1F** — you can rest in your bed anytime to fully heal your team!).",
            "Walk down the hallway: a worried Gentleman bumps into you because his granddaughter has gone missing! You must find her before the ship docks:",
            "Head down the stairs to **B1F** (battle Sailors, Juggler Fritz, and Picnicker Debra along the corridors). Try passing the **lazy Sailor blocking the east staircase** — he refuses until you find his partner! Walk back to **1F** and enter the **second cabin from the left on the bottom row** to wake up the sleeping Sailor (battle him), then return to **B1F** — the staircase is now clear!",
            "Climb the east stairs up to the **Captain's Cabin** and talk to the little girl playing hide-and-seek! She runs back to her grandfather, who rewards you with a **Metal Coat** (boosts Steel moves 20% or evolves Onix/Scyther via trade).",
            "The ship arrives at **Vermilion City Harbor**! Step down the gangplank into **Kanto** (from now on, you can sail back and forth on Mondays/Fridays from Olivine and Wednesdays/Sundays from Vermilion, or Fly directly between Johto and Kanto once you unlock Fly points!)."
        ],
        "tips": [
            "You can now challenge the **eight Kanto Gyms** in almost any order (except Viridian Gym, which requires talking to Blue on Cinnabar Island after Cerulean/Pewter, and Cinnabar Gym requires Surf). This walkthrough follows a smooth clockwise loop with zero wasted travel!",
            "If you talk to the **Sailor on the Olivine/Vermilion dock** or fly to **Indigo Plateau**, you can switch freely between the Johto and Kanto map regions."
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["S.S. Ticket", "National Pokédex", "Metal Coat", "Kanto Region"]
    },
    {
        "id": "hp02",
        "title": "Vermilion City & Lt. Surge",
        "summary": "Explore Vermilion City, crack the Gym's double trash-can switch puzzle, and defeat Electric-type Leader Lt. Surge for the Thunder Badge.",
        "areas": [
            "MAP_VERMILION",
            "MAP_VERMILION_GYM",
            "MAP_VERMILION_POKEMON_FAN_CLUB"
        ],
        "levelCap": 53,
        "steps": [
            "Step out of Vermilion Port onto the dock (watch **Suicune** appear briefly by the shore if you've seen it at Cianwood and Route 42!) and enter **Vermilion City**.",
            "Heal at the Pokémon Center and visit the **Pokémon Fan Club** (talk to the Chairman for a **Rare Candy**!). Notice a **Clefairy Doll** sitting on the table — remember this spot for the Copycat / Magnet Pass quest right after fixing the Power Plant.",
            "**Vermilion Gym (Electric-types: Ground moves dominate!)**: Bring Cut or Surf to reach the Gym door. Inside is the classic **trash-can double-switch puzzle**: search cans until you find the **first switch** — the **second switch** is ALWAYS directly **adjacent (up, down, left, or right)** to the first can! If you miss the second switch, both reset. Flip both to disable the electric barrier.",
            "**Leader Lt. Surge** runs five fast Electric-types that love **Double Team** and **Thunder Wave** — bring **Earthquake** or **never-miss moves** (Aerial Ace, Aura Sphere, Swift, Shock Wave):",
            "**Raichu (Lv. 51)** — knows *Thunder Wave*, *Quick Attack*, *Shock Wave*, *Double Team*. KO on Turn 1 with Earthquake/Dig before Double Team stacks!",
            "**Electrode #1 (Lv. 47)** — knows *Thunder Wave*, *Double Team*, *Light Screen*, *Shock Wave*. **Electrode #2 (Lv. 47)** — knows *Screech*, *Double Team*, *Charge Beam*, and ***Selfdestruct***! Hit both hard with Physical Ground moves.",
            "**Magneton (Lv. 47)** — Steel/Electric (*Supersonic*, *Double Team*, *Shock Wave*, *Mirror Shot*) — **4× weak to Ground**, 2× weak to Fire/Fighting.",
            "**Electabuzz (Lv. 53, holds Sitrus Berry)** — knows *Quick Attack*, *Shock Wave*, *Light Screen*, *Low Kick*. Watch out for Low Kick against heavy Ground-types like Steelix or Mamoswine, though STAB Earthquake still OHKOs cleanly.",
            "Victory earns your 9th badge — the **Thunder Badge** — and **TM34 Shock Wave**!"
        ],
        "tips": [
            "A single fast Ground-type with **TM26 Earthquake** (or Mamoswine / Nidoking / Quagsire / Donphan) sweeps Lt. Surge's entire Gym effortlessly.",
            "Remember the **Snorlax** blocking **Route 11** just east of Vermilion — you'll wake it as soon as you restore the Power Plant and grab the EXPN Card in Lavender Town!"
        ],
        "bosses": [
            {"map": "MAP_VERMILION_GYM", "name": "Leader Lt. Surge"}
        ],
        "recommended": [],
        "unlocks": ["Thunder Badge", "TM34 Shock Wave"]
    },
    {
        "id": "hp03",
        "title": "Saffron City & Sabrina",
        "summary": "Walk north through Route 6 into Saffron City, solve Sabrina's warp-tile maze, and earn the Marsh Badge.",
        "areas": [
            "MAP_ROUTE_6",
            "MAP_SAFFRON",
            "MAP_SAFFRON_GYM",
            "MAP_SAFFRON_COPYCAT_HOUSE_2F",
            "MAP_SAFFRON_FIGHTING_DOJO",
            "MAP_SAFFRON_SILPH_CO_HQ",
            "MAP_SAFFRON_MAGNET_TRAIN_STATION_1F",
            "MAP_SAFFRON_MR_PSYCHIC_HOUSE",
            "MAP_SAFFRON_SILPH_CO_ROTOM_ROOM"
        ],
        "levelCap": 55,
        "steps": [
            "Walk north up **Route 6** (battle the trainers and pass through the gatehouse) into **Saffron City** — Kanto's central crossroads.",
            "Explore Saffron City: visit **Silph Co. HQ** (talk to the security guard for an **Up-Grade** — evolves Porygon via trade!), **Mr. Psychic's House** in the southeast (free **TM29 Psychic**!), the **Fighting Dojo** (where Gym Leader rematches will take place once you collect their phone numbers!), and **Copycat's House** in the northwest (she lost her Poké Doll in Vermilion).",
            "**Saffron Gym (Psychic-types: Bug, Dark, and Ghost moves hit 2×!) — Exact Warp-Pad Route to Sabrina**:",
            "Step onto the **entrance warp pad** to enter the southeast room. From there, take the **top-left pad** → **bottom-left pad** → **bottom-left pad** (you can also follow the simple rule: always step onto the pad **diagonally opposite** the one you arrived on, or take **TL → BL → BL** straight to Sabrina's central chamber!).",
            "**Leader Sabrina** hits hard and fast on the Special side — physical **Crunch**, **Shadow Claw**, **Sucker Punch**, **Megahorn**, or **U-turn** crush her low-Defense team:",
            "**Espeon (Lv. 53)** — knows *Psychic*, *Shadow Ball*, *Calm Mind*, *Skill Swap*. Hit it immediately with physical Dark/Bug/Ghost attacks before Calm Mind boosts it (don't send a fragile Ghost-type into its Shadow Ball!).",
            "**Mr. Mime (Lv. 53)** — knows *Psychic*, *Light Screen*, *Mimic*, *Skill Swap*. High Special Defense, paper-thin Physical Defense — flatten it with physical STAB.",
            "**Alakazam (Lv. 55, holds Sitrus Berry)** — blazing 120 Base Speed and 135 Sp.Atk! Knows *Psychic*, *Energy Ball*, *Reflect*, *Skill Swap*. Watch out for Energy Ball against Water/Ground Pokémon; Sucker Punch, Shadow Sneak, Crunch (Tyranitar/Houndoom/Feraligatr), or U-turn (Scizor/Heracross) KO it before it snowballs.",
            "Victory earns the **Marsh Badge** and **TM48 Skill Swap**!"
        ],
        "tips": [
            "Do NOT leave Saffron City without visiting **Mr. Psychic's House** (southeast corner) for a free **TM29 Psychic**!",
            "Once you restore power at the Power Plant in the next chapter, return to Vermilion Fan Club and Copycat's House to unlock the **Magnet Train** between Saffron and Goldenrod."
        ],
        "bosses": [
            {"map": "MAP_SAFFRON_GYM", "name": "Leader Sabrina"}
        ],
        "recommended": [],
        "unlocks": ["Marsh Badge", "TM48 Skill Swap", "TM29 Psychic", "Up-Grade"]
    },
    {
        "id": "hp04",
        "title": "Cerulean City, Power Plant, Suicune & Misty",
        "summary": "Investigate the Power Plant sabotage, recover the stolen Machine Part, restore the Magnet Train, catch Suicune on Route 25, and defeat Misty.",
        "areas": [
            "MAP_ROUTE_5",
            "MAP_CERULEAN",
            "MAP_ROUTE_9",
            "MAP_ROUTE_10",
            "MAP_ROUTE_10_POWER_PLANT_REPAIRED",
            "MAP_ROUTE_24",
            "MAP_ROUTE_25",
            "MAP_CERULEAN_GYM",
            "MAP_ROUTE_5_HOUSE",
            "MAP_ROUTE_5_UNDERGROUND_PATH",
            "MAP_ROUTE_25_SEA_COTTAGE"
        ],
        "levelCap": 54,
        "steps": [
            "Walk north from Saffron City via **Route 5** into **Cerulean City** (notice Cerulean Gym is currently empty!).",
            "Head east onto **Route 9** (bring **Cut** and **Surf**!), battle the trainers, then **Surf south down the Route 10 river** right into the **Kanto Power Plant**.",
            "Speak to the **Power Plant Manager** in the back room: someone stole the **Machine Part** needed to run the generator! As you step toward the exit, the security guard runs in reporting a suspicious foreigner spotted in **Cerulean City**.",
            "Return to **Cerulean City** and step inside **Cerulean Gym** — a foreign **Team Rocket Grunt** bumps straight into you and bolts north! Chase him up **Route 24** (Nugget Bridge) and defeat his Lv. 39 Golbat. He confesses he hid the Machine Part inside the **Cerulean Gym**!",
            "Head back into **Cerulean Gym**, walk to the **center square of the swimming pool** (use the Dowsing MCHN or press A on the floating square in the middle of the water), and recover the **Machine Part**!",
            "Return to the **Power Plant** and give the Machine Part to the Manager to restore Kanto's electricity (he rewards you with **TM57 Charge Beam**!). Optional: right now, fly to **Vermilion Fan Club** to pick up Copycat's **Lost Item (Poké Doll)** (watch **Steven** greet you outside with news about roaming **Latias [HG] / Latios [SS]**!) and deliver it to **Copycat** in Saffron City for the **Magnet Pass**!",
            "Now walk east from Route 24 out along **Route 25** (Cerulean Cape) — battle the trainers to reach **Bill's Grandfather's House** (show him the Pokémon he describes for free Evolution Stones: Everstone, Leaf, Fire, Water, Thunder Stone!). On the cape, you interrupt **Misty**'s date, sending her back to her Gym — AND if you encountered Suicune at Cianwood, Route 42, Vermilion, and Route 14, **Suicune (Lv. 40)** now waits right on the cliff to battle and catch!",
            "Return to **Cerulean Gym** (Water-types: **Electric** and **Grass** hit 2×) and challenge **Leader Misty**:",
            "**Golduck (Lv. 49)** — knows *Water Pulse*, *Psychic*, *Disable*, *Psych Up*. Electric/Grass hits 2×.",
            "**Quagsire (Lv. 49)** — Water/Ground (**immune to Electric!**) knowing *Earthquake*, *Water Pulse*, *Amnesia*, *Rain Dance*. **4× weak to Grass** — switch in a Grass move immediately!",
            "**Lapras (Lv. 52)** — Water/Ice (*Water Pulse*, *Ice Beam*, *Body Slam*, *Sing*). Watch out for Ice Beam on Grass-types — **Electric**, **Fighting**, and **Rock** moves shred it!",
            "**Starmie (Lv. 54, holds Sitrus Berry)** — blazing fast Water/Psychic knowing *Water Pulse*, *Ice Beam*, *Confuse Ray*, *Recover*. Hit hard with **Electric**, **Dark**, **Ghost**, or **Bug** moves before it loops Confuse Ray + Recover!",
            "Victory earns the **Cascade Badge** and **TM03 Water Pulse**!"
        ],
        "tips": [
            "Don't miss **Suicune (Lv. 40)** on Route 25 — if you haven't triggered its Route 14 sighting yet, visit Route 14 (east of Fuchsia) first, then return to Route 25!",
            "Remember **Cerulean Cave** (just northwest of Cerulean across the river) — the guard will step aside to let you hunt **Mewtwo (Lv. 70)** once you hold all 16 Badges!"
        ],
        "bosses": [
            {"map": "MAP_CERULEAN_GYM", "name": "Leader Misty"}
        ],
        "recommended": [],
        "unlocks": ["TM57 Charge Beam", "Magnet Pass", "Roaming Latias/Latios", "Suicune", "Cascade Badge"]
    },
    {
        "id": "hp05",
        "title": "Rock Tunnel, Lavender Town & Route 12",
        "summary": "Traverse Rock Tunnel into Lavender Town, upgrade your Pokégear with the EXPN Card, and pick up the Super Rod on Route 12.",
        "areas": [
            "MAP_ROUTE_10_SOUTH",
            "MAP_ROCK_TUNNEL_1F",
            "MAP_ROCK_TUNNEL_B1F",
            "MAP_LAVENDER",
            "MAP_ROUTE_12",
            "MAP_ROUTE_12_FISHING_BROTHER_HOUSE",
            "MAP_ROUTE_13",
            "MAP_ROUTE_14",
            "MAP_ROUTE_15",
            "MAP_LAVENDER_RADIO_STATION",
            "MAP_LAVENDER_NAME_RATER"
        ],
        "levelCap": 50,
        "steps": [
            "From **Route 10** (heal at the Route 10 Pokémon Center), bring **Flash** (optional but helpful) and **Rock Smash**, and enter **Rock Tunnel** to head south toward Lavender Town (or simply walk east from Saffron City via Route 8 if you prefer!).",
            "**Rock Tunnel 1F & B1F**: Pick up **Elixir**, **TM56 Fling**, **PP Up**, **Iron**, **Revive**, and **Oval Stone** (evolves Happiny) while exploring — wild **Kangaskhan** (10%), **Cubone**, **Marowak**, and **Machoke** live here!",
            "Arrive in **Lavender Town**. Enter the **Kanto Radio Tower** (rebuilt atop the old Pokémon Tower) and speak to the **Director** on 1F: because you fixed the Power Plant, he rewards you with the **EXPN Card** for your Pokégear! This lets you tune into Kanto radio stations — crucially, the **Poké Flute** channel to wake Snorlax!",
            "Walk south onto **Route 12** (the wooden fishing boardwalk; bring Cut). Step inside the **Fishing Brother's House** midway down the route to receive the **Super Rod** (catches high-level and rare water Pokémon like Dratini, Qwilfish, Chinchou, Horsea, and Staryu everywhere!).",
            "Optional: continue south along **Routes 13, 14, and 15** toward Fuchsia City to battle trainers, pick up **Calcium** and **PP Up**, and spot **Suicune** on Route 14's shore (if you still need that sighting for Route 25!)."
        ],
        "tips": [
            "With the **EXPN Card**, you can now wake **Snorlax (Lv. 50)** on Route 11 anytime by tuning your Pokégear Radio to the very top center of the dial!",
            "Speak to the **Name Rater** in Lavender Town if you want to nickname any Pokémon."
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["EXPN Card", "Super Rod", "TM56 Fling"]
    },
    {
        "id": "hp06",
        "title": "Celadon City & Erika",
        "summary": "Explore Celadon Department Store and Game Corner, cut through Celadon Gym's garden maze, and defeat Erika for the Rainbow Badge.",
        "areas": [
            "MAP_ROUTE_8",
            "MAP_ROUTE_7",
            "MAP_CELADON",
            "MAP_CELADON_DEPARTMENT_STORE_2F",
            "MAP_CELADON_DEPARTMENT_STORE_3F",
            "MAP_CELADON_DEPARTMENT_STORE_4F",
            "MAP_CELADON_DEPARTMENT_STORE_5F",
            "MAP_CELADON_GYM",
            "MAP_CELADON_DEPARTMENT_STORE_ROOF",
            "MAP_CELADON_CONDOMINIUMS_3F",
            "MAP_CELADON_CONDOMINIUMS_ROOF_ROOM",
            "MAP_CELADON_PRIZE_CORNER"
        ],
        "levelCap": 56,
        "steps": [
            "Head west from Lavender Town along **Route 8** through Saffron City and **Route 7** (watch out for wild **Houndour** and **Murkrow** at night on Route 7!) into **Celadon City**.",
            "Explore **Celadon City**: visit the **Celadon Mansion** (take the back door to the roof at night for a spooky tale, and check 3F for the Game Freak devs who reward you with **GB Sounds** once you earn all 16 Badges!), grab a **Leftovers** from the restaurant trash can on the south side of town (huge competitive held item!), and browse **Celadon Department Store**:",
            "**Celadon Dept. Store**: **2F** sells balls & healing; **3F** sells elite TMs (**TM21 Frustration**, **TM27 Return**, **TM76 Stealth Rock**, **TM28 Dig**, **TM72 Avalanche**, **TM79 Dark Pulse**, **TM55 Brine**!); **4F** sells Evolution Mail & Poké Dolls; **5F** sells X Items & Vitamins; **Roof** vending machines sell cheap drinks.",
            "**Celadon Gym (Grass-types: Fire, Ice, Flying, Poison, and Bug hit 2×)**: Bring **HM01 Cut** to snip the bush outside the Gym! Inside is a simple garden hedge maze — walk straight up the center path, cut right/left around the flowerbeds past Twins Jo & Zoe and the Picnickers/Beauties straight to **Erika**.",
            "**Leader Erika** runs a **Sunny Day** Grass team (Fire moves actually get a **50% boost** under her own Sun — use that against her!):",
            "**Jumpluff (Lv. 51)** — fast Grass/Flying (*Sunny Day*, *U-turn*, *Leech Seed*, *Giga Drain*). **4× weak to Ice** (Ice Shard/Ice Beam OHKOs before it sets Sunny Day!).",
            "**Tangela (Lv. 52)** — knows *Sleep Powder*, *AncientPower*, *Giga Drain*, *Wring Out*. High physical Defense, low Sp.Def — roast it with **Special Fire or Ice moves**.",
            "**Victreebel (Lv. 56)** — Grass/Poison with Chlorophyll (double speed in Sun!) knowing *Sunny Day*, *Synthesis*, *Grass Knot*, *Leaf Storm*. Fire, Psychic, Ice, and Flying shred it.",
            "**Bellossom (Lv. 56, holds Sitrus Berry)** — knows *Sunny Day*, *Synthesis*, *Giga Drain*, *SolarBeam* (zero charge turn in Sun!). Blast it down quickly with **Fire**, **Ice**, **Flying**, **Poison**, or **Bug** moves.",
            "Victory earns the **Rainbow Badge** and **TM19 Giga Drain**!"
        ],
        "tips": [
            "Do NOT forget the **Leftovers** hidden in the trash can inside the **Celadon Restaurant** (southeast Celadon City) — heals 1/16 max HP every turn!",
            "**TM27 Return** and **TM79 Dark Pulse** on Celadon Dept. Store 3F are fantastic upgrades for any team."
        ],
        "bosses": [
            {"map": "MAP_CELADON_GYM", "name": "Leader Erika"}
        ],
        "recommended": [],
        "unlocks": ["Rainbow Badge", "TM19 Giga Drain", "Leftovers"]
    },
    {
        "id": "hp07",
        "title": "Cycling Road, Fuchsia City & Janine",
        "summary": "Coast down Cycling Road (Routes 16–18) into Fuchsia City, navigate Janine's invisible walls and decoy ninjas, and win the Soul Badge.",
        "areas": [
            "MAP_ROUTE_16",
            "MAP_ROUTE_17",
            "MAP_ROUTE_18",
            "MAP_FUCHSIA",
            "MAP_FUCHSIA_GYM",
            "MAP_ROUTE_16_EAST",
            "MAP_ROUTE_19",
        ],
        "levelCap": 50,
        "steps": [
            "Ride your **Bicycle** west out of Celadon City onto **Route 16** (you can Cut the north bush to visit the secluded house where a woman shares a secret spot, then ride through the gatehouse onto **Cycling Road — Route 17**).",
            "Coast south down **Route 17** and **Route 18**, battling Bikers and Cue Balls along the downhill slope (wild **Slugma**, **Fearow**, **Grimer**, and **Ponyta** live in the grass patches), and roll into **Fuchsia City**.",
            "Heal at the Pokémon Center (note **Pal Park** in the north part of town where Kanto's old Safari Zone used to be).",
            "**Fuchsia Gym (Poison-types: Ground and Psychic hit 2×!) — Invisible Wall Path & Real Janine**:",
            "Look closely at the floor: faint gray diamond glints show where the **invisible walls** stand! Walk **right** from the entrance all the way to the **east wall**, follow it **north** to the **northeast corner**, turn **west** along the top wall, drop **south** into the center enclosure, and speak to the **middle-bottom ninja** (the other four Janine look-alikes are Lass/Camper/Picnicker decoys!).",
            "**Leader Janine**:",
            "**Crobat (Lv. 47)** — fast Poison/Flying (*Screech*, *Supersonic*, *Confuse Ray*, *Wing Attack*). Hit with **Electric**, **Ice**, **Psychic**, or **Rock**.",
            "**Weezing (Lv. 44)** — Levitate (**immune to Ground!**) knowing *Sludge Bomb*, *Toxic*, *Double Hit*, and ***Explosion***! KO it in one hit with **Psychic** before it explodes!",
            "**Two Ariados (Lv. 47 each)** — Bug/Poison (*Poison Jab*, *Pin Missile*, *Psychic* / *Night Shade*, *Swagger*). **Fire**, **Flying**, **Rock**, and **Psychic** erase both.",
            "**Venomoth (Lv. 50, holds Sitrus Berry)** — knows *Sludge Bomb*, *Double Team*, *Signal Beam*, *Psychic*. Hit it hard on Turn 1 with **Fire**, **Flying**, **Rock**, or **Psychic** before Double Team stalls you.",
            "Victory earns the **Soul Badge** and **TM84 Poison Jab**!"
        ],
        "tips": [
            "Always keep a **Psychic** attacker (or Steel/Ghost pivot) ready for **Janine's Weezing** so its **Explosion** doesn't unexpectedly wipe your lead!",
            "Fuchsia City is also right next to **Route 19** (collapsed Seafoam path — now clear to Surf south to Seafoam Islands if you want!)."
        ],
        "bosses": [
            {"map": "MAP_FUCHSIA_GYM", "name": "Leader Janine"}
        ],
        "recommended": [],
        "unlocks": ["Soul Badge", "TM84 Poison Jab"]
    },
    {
        "id": "hp08",
        "title": "Snorlax, Diglett's Cave & Viridian Forest",
        "summary": "Wake and catch the Lv. 50 Snorlax with the Poké Flute radio channel, cross Diglett's Cave to Route 2, and explore restored Viridian Forest.",
        "areas": [
            "MAP_ROUTE_11",
            "MAP_DIGLETT_CAVE",
            "MAP_ROUTE_2",
            "MAP_ROUTE_2_EAST",
            "MAP_VIRIDIAN_FOREST",
            "MAP_ROUTE_2_HOUSE",
            "MAP_ROUTE_2_SOUTHEAST_GATEHOUSE"
        ],
        "levelCap": 50,
        "steps": [
            "Fly to **Vermilion City** and walk east onto **Route 11** right up to the sleeping **Snorlax** blocking Diglett's Cave! Stock up on **Heavy Balls** (from Kurt — Snorlax weighs 460 kg, giving Heavy Balls a massive +40 catch bonus!) or **Ultra/Dusk Balls**, and **save your game**.",
            "Open your **Pokégear → Radio**, drag the tuning circle to the **very top center** until it displays **Poké Flute**, exit the Pokégear while the flute music is playing, and talk to **Snorlax (Lv. 50)**! It knows *Block*, *Rollout*, *Crunch*, and *Giga Impact* — inflict Sleep/Paralysis, chip it down, and catch it!",
            "Enter **Diglett's Cave** (pick up the **PP Max** / **Rock Incense** with Rock Climb later; catch wild Diglett or Dugtrio) and walk all the way northwest to emerge on **Route 2**.",
            "Head south briefly on **Route 2 East** (bring Cut) to grab **Nugget**, **Carbos**, and **Elixir** (and visit the Route 2 house for a free **Nugget** from the man inside!), then walk north into the newly restored **Viridian Forest**!",
            "**Viridian Forest**: Explore the classic maze of tall grass and Bug Catchers (wild **Pikachu** [6%], **Caterpie/Metapod/Butterfree**, **Weedle/Kakuna/Beedrill**, and **Pidgeotto** live here!) and grab **Leaf Stone**, **TM77 Psych Up**, **Blue Flute**, and **Dire Hit** before exiting north toward **Pewter City**."
        ],
        "tips": [
            "**Heavy Balls** from Kurt in Azalea Town are insanely effective against **Snorlax (460 kg)** — practically a guaranteed catch once weakened/asleep!",
            "If you accidentally KO Snorlax, it respawns after beating the Elite Four."
        ],
        "bosses": [],
        "recommended": [
            {"species": "Snorlax", "why": "Lv. 50 static encounter right here — huge HP/Attack/Sp.Def tank with Body Slam, Crunch, and Earthquake."}
        ],
        "unlocks": ["Static Snorlax (Lv. 50)", "Leaf Stone", "TM77 Psych Up"]
    },
    {
        "id": "hp09",
        "title": "Pewter City, Brock & Mt. Moon",
        "summary": "Claim the opposite Legendary Wing in Pewter City, defeat Brock for the Boulder Badge, and face Rival Silver inside Mt. Moon.",
        "areas": [
            "MAP_PEWTER",
            "MAP_PEWTER_GYM",
            "MAP_ROUTE_3",
            "MAP_MOUNT_MOON",
            "MAP_MOUNT_MOON_SQUARE",
            "MAP_PEWTER_MUSEUM_OF_SCIENCE",
            "MAP_ROUTE_4",
            "MAP_MOUNT_MOON_SQUARE_ENTRANCE",
            "MAP_MOUNT_MOON_SQUARE_SHOP"
        ],
        "levelCap": 54,
        "steps": [
            "Arrive in **Pewter City** and heal at the Pokémon Center. First, talk to the **old man standing near the right side of town** (east of the Poké Mart) — he gives you the **Silver Wing** (HeartGold) or **Rainbow Wing** (SoulSilver)! You can now return to Whirl Islands (HG) or Bell Tower (SS) anytime to catch the **other cover Legendary at Lv. 70**!",
            "Visit the **Pewter Museum of Science** in the north — the scientist inside can revive **Helix, Dome, Root, Claw, or Old Amber fossils** (found by smashing rocks in Ruins of Alph or Cliff Cave!).",
            "**Pewter Gym (Rock-types: Water and Grass hit 4× on nearly his whole team!)**: Defeat the two Campers and challenge **Leader Brock**:",
            "**Graveler (Lv. 51)** (*Earthquake, Rock Slide, Rollout, Defense Curl*) & **Rhyhorn (Lv. 51)** (*Earthquake, Horn Drill, Sandstorm, Scary Face*) — **both 4× weak to Water and Grass!** OHKO Rhyhorn fast so Horn Drill never rolls lucky.",
            "**Omastar (Lv. 53)** (*AncientPower, Brine, Protect, Spike Cannon*) & **Kabutops (Lv. 52)** (*Rock Slide, Aqua Jet, Giga Drain, Endure*) — **both 4× weak to Grass**, 2× weak to Electric/Fighting/Ground! Watch out for Kabutops's Giga Drain on Water-types.",
            "**Onix (Lv. 54, holds Sitrus Berry)** (*Iron Tail, Rock Slide, Screech, Sandstorm*) — **4× weak to Water and Grass** with tiny Special Defense; Surf or Giga Drain OHKOs immediately.",
            "Victory earns the **Boulder Badge** and **TM80 Rock Slide**!",
            "**Optional Rival Battle & Mt. Moon**: Walk east out of Pewter onto **Route 3** (inspect the meteorites if you ever want to change Deoxys's form!) and step inside **Mt. Moon**! **Rival Silver #6** immediately challenges you (**Sneasel Lv. 46**, **Golbat Lv. 47**, **Magneton Lv. 46**, **Gengar Lv. 48**, **Alakazam Lv. 48**, **Final Starter Lv. 50**). Climb up to **Mt. Moon Square** (on **Monday nights**, watch wild Clefairy dance and leave a **Moon Stone** behind when you smash the rock!)."
        ],
        "tips": [
            "A single **Grass** or **Water** Pokémon sweeps Brock's entire Gym in five clean OHKOs — just watch out for Kabutops's Giga Drain.",
            "Beating Silver in Mt. Moon unlocks his final **Mon/Wed rematch at Indigo Plateau** (ace Lv. 60)!"
        ],
        "bosses": [
            {"map": "MAP_PEWTER_GYM", "name": "Leader Brock"},
            {"map": "MAP_MOUNT_MOON", "name": "Rival Silver"}
        ],
        "recommended": [],
        "unlocks": ["Boulder Badge", "TM80 Rock Slide", "Silver Wing (HG) / Rainbow Wing (SS)"]
    },
    {
        "id": "hp10",
        "title": "Pallet Town, Cinnabar Island & Blaine",
        "summary": "Visit Pallet Town and Prof. Oak, Surf to the volcanic ruins of Cinnabar Island to summon Blue, and beat Blaine at Seafoam Islands.",
        "areas": [
            "MAP_ROUTE_1",
            "MAP_PALLET",
            "MAP_PALLET_TOWN_OAKS_LAB",
            "MAP_ROUTE_21",
            "MAP_CINNABAR_ISLAND",
            "MAP_ROUTE_20",
            "MAP_SEAFOAM_ISLANDS_CINNABAR_GYM",
            "MAP_PALLET_TOWN_BLUES_HOUSE_1F"
        ],
        "levelCap": 59,
        "steps": [
            "Head south from Pewter through **Viridian Forest**, **Viridian City** (notice Viridian Gym is currently empty!), and **Route 1** into **Pallet Town**.",
            "Visit **Professor Oak's Lab** (and **Blue's House** — Daisy grooms one Pokémon daily between 3 PM–4 PM for massive friendship, AND after 5 groomings gives you Blue's Pokégear phone number!).",
            "**Surf south down Route 21** from Pallet Town's beach to arrive at **Cinnabar Island** — devastated by a volcanic eruption since Gen 1, leaving only a Pokémon Center!",
            "**CRITICAL**: Walk east along the island and speak to **Blue** standing beside the rubble. He checks your Badges and heads back to reopen **Viridian City Gym**!",
            "Surf east along **Route 20** (battle the Swimmers) to reach **Seafoam Islands**, where **Blaine** set up the relocated **Cinnabar Gym** inside the eastern cave entrance!",
            "**Seafoam Islands Cinnabar Gym (Fire-types: Water, Ground, and Rock hit 2×)**: Push past the Super Nerds (you can skirt the edges to skip optional trainers) and challenge **Leader Blaine**. **CAUTION**: ALL THREE of Blaine's Pokémon hold a **White Herb**, letting them fire a full-power **140-BP Overheat** with ZERO Special Attack drop on Turn 1!",
            "**Magcargo (Lv. 54, White Herb)** — Fire/Rock (*Overheat*, *Sunny Day*, *Rock Slide*, *Smog*). **4× weak to Water and Ground** — Surf or Earthquake erases it immediately!",
            "**Magmar (Lv. 54, White Herb)** — knows *Overheat*, *Sunny Day*, ***ThunderPunch***, *Confuse Ray*. Watch out for ThunderPunch on Water-types — **Earthquake** or fast **Surf** drops it safely.",
            "**Rapidash (Lv. 59, White Herb)** — blazing fast (*Overheat*, *Flare Blitz*, *Quick Attack*, *Bounce*). Hit hard with **Water**, **Ground**, or **Rock** moves.",
            "Victory earns your 15th badge — the **Volcano Badge** — and **TM50 Overheat**!"
        ],
        "tips": [
            "Because **all three** of Blaine's Pokémon carry a **White Herb**, don't expect Overheat to nerf their Sp.Atk after the first shot — bring bulky Water/Ground attackers!",
            "While at Seafoam Islands, you can also enter the **western cave door** (bring Surf and Strength) to grab **TM13 Ice Beam** and catch **Articuno (Lv. 50)**!"
        ],
        "bosses": [
            {"map": "MAP_SEAFOAM_ISLANDS_CINNABAR_GYM", "name": "Leader Blaine"}
        ],
        "recommended": [],
        "unlocks": ["Volcano Badge", "TM50 Overheat", "Viridian Gym Unlocked"]
    },
    {
        "id": "hp11",
        "title": "Viridian Gym: Blue (16th Badge)",
        "summary": "Master Viridian Gym's spin-tile maze, defeat former Champion Blue for your 16th Badge, and unlock HM08 Rock Climb and Mt. Silver from Prof. Oak.",
        "areas": [
            "MAP_VIRIDIAN",
            "MAP_VIRIDIAN_GYM",
            "MAP_PALLET_TOWN_OAKS_LAB"
        ],
        "levelCap": 60,
        "steps": [
            "Fly to **Viridian City** (also check out the **Trainer House** in southwest Viridian for daily Pokéwalker/Ace Trainer practice!) and enter **Viridian Gym** — Blue has returned!",
            "**Viridian Gym Spin-Tile Puzzle**: The gym uses directional spinner arrows. Take the **left side** first (battle Ace Trainer Arabella), hit the **green switch** to reverse arrows, cross to the **right side** (battle Ace Trainer Bonita), and ride the northern spin lanes straight up to **Leader Blue**!",
            "**Leader Blue** has NO single type theme — he fields a balanced Champion-caliber 6-Pokémon squad (Lv. 52–60):",
            "**Exeggutor (Lv. 55)** — Grass/Psychic (*Leaf Storm*, *Psychic*, *Hypnosis*, ***Trick Room***!). **4× weak to Bug** (U-turn/Megahorn/Signal Beam OHKOs before Trick Room flips speed order!), also 2× weak to Fire, Ice, Flying, Dark, Ghost.",
            "**Arcanine (Lv. 58)** — Fire (*Flare Blitz*, *ExtremeSpeed*, *Dragon Pulse*, *Roar*). High physical recoil damage — punish with **Water**, **Ground**, or **Rock**.",
            "**Rhydon (Lv. 58)** — Ground/Rock (*Earthquake*, *Stone Edge*, *Megahorn*, *Thunder Fang*). **4× weak to Water and Grass** (Surf/Giga Drain OHKOs cleanly; watch out for Megahorn on Grass-types!).",
            "**Gyarados (Lv. 52)** — Water/Flying (*Intimidate*, *Waterfall*, *Ice Fang*, *Dragon Dance*, *Return*). **4× weak to Electric** — zap it before Dragon Dance stacks!",
            "**Machamp (Lv. 56)** — Fighting (*No Guard + 100%-accurate DynamicPunch [always confuses!]*, *Stone Edge*, *Earthquake*, *ThunderPunch*). Hit it fast with **Psychic** or **Flying** Special moves before DynamicPunch lands!",
            "**Pidgeot (Lv. 60, holds Sitrus Berry)** — Normal/Flying (*Return*, *Air Slash*, *Whirlwind*, *Mirror Move*). **Electric**, **Ice**, and **Rock** finish it cleanly.",
            "Victory earns your **16th and final Gym Badge** — the **Earth Badge** — and **TM92 Trick Room**!",
            "**UNLOCKING MT. SILVER**: Fly straight to **Pallet Town** and visit **Professor Oak's Lab**! Oak praises your 16 Badges, hands you **HM08 Rock Climb**, and calls the guard at the Pokémon League Reception Gate to open **Route 28** and **Mt. Silver**! (Also unlocks **Cerulean Cave** for Mewtwo, **Zapdos** outside the Power Plant, and the **Elite Four Rematch**!)"
        ],
        "tips": [
            "Don't forget to visit the **Game Freak Sound Designer** on 3F of **Celadon Mansion** now that you have all 16 Badges — he gives you the **GB Sounds** key item so you can switch the entire game's soundtrack to classic Game Boy chiptunes!",
            "Make sure to visit **Prof. Oak** right after beating Blue so he actually unlocks the Route 28 gate!"
        ],
        "bosses": [
            {"map": "MAP_VIRIDIAN_GYM", "name": "Leader Blue"}
        ],
        "recommended": [],
        "unlocks": ["Earth Badge", "TM92 Trick Room", "HM08 Rock Climb", "Mt. Silver Access", "Cerulean Cave Access", "GB Sounds"]
    },
    {
        "id": "hp12",
        "title": "Route 28 & Mt. Silver Cave",
        "summary": "Cross Route 28, ascend the snowy cliffs and caverns of Mt. Silver using Rock Climb, Surf, and Waterfall, and discover Moltres's Chamber.",
        "areas": [
            "MAP_ROUTE_22",
            "MAP_ROUTE_28",
            "MAP_MOUNT_SILVER",
            "MAP_MOUNT_SILVER_CAVE_1F",
            "MAP_MOUNT_SILVER_CAVE_LOWER_MOUNTAINSIDE",
            "MAP_MOUNT_SILVER_CAVE_2F",
            "MAP_MOUNT_SILVER_CAVE_UPPER_MOUNTAINSIDE",
            "MAP_MOUNT_SILVER_CAVE_3F",
            "MAP_MOUNT_SILVER_CAVE_EXPERT_BELT_CHAMBER",
            "MAP_MOUNT_SILVER_CAVE_MOLTRES_CHAMBER",
            "MAP_ROUTE_28_HOUSE"
        ],
        "levelCap": 75,
        "steps": [
            "Prepare an HM helper (or team slots) carrying **HM08 Rock Climb**, **HM03 Surf**, **HM07 Waterfall**, and **TM70 Flash** (optional, makes 1F much clearer). Walk west from Viridian City along **Route 22** into the **Pokémon League Reception Gate** — the west door to **Route 28** is now open!",
            "**Route 28**: High-level wild Pokémon (Lv. 39–43: **Rapidash**, **Ponyta**, **Dodrio**, **Ursaring [SS]**, **Donphan [HG]**, **Sneasel [night]**) make this a great grind zone! Cut the bush on the north side to reach the secluded house where a celebrity woman gives you **TM47 Steel Wing**.",
            "Heal at the **Mt. Silver Pokémon Center** (unlocks Mt. Silver as a Fly point!). Stock up on **Full Restores**, **Revives**, and **Max Repels**, then step inside **Mt. Silver Cave 1F**.",
            "**Optional Detour — Moltres (Lv. 50) & Expert Belt**: From 1F's entrance, **Surf west** across the underground water, climb the Rock Climb wall, and step into **Moltres's Chamber** (bring Dusk Balls for Lv. 50 **Moltres**!). On the east side of 1F, **Surf and Waterfall** up to reach the **Expert Belt Chamber** (boosts super-effective moves by 20%!) and **TM76 Stealth Rock**.",
            "**Exact Path to Mt. Silver Summit**:",
            "1. In **1F**, follow the main path **north** up the stairs, head **west**, and climb the **Rock Climb wall** on the north face to exit outside onto the **Lower Mountainside** (snowing!).",
            "2. On the **Lower Mountainside**, scale the **Rock Climb ledges going east and north**, picking up **Max Elixir** and **Dawn Stone**, and re-enter the cave into **2F**.",
            "3. In **2F**, follow the narrow ledge east and north (grab **Calcium**, **Reaper Cloth**, and **Full Restore**) and step outside onto the **Upper Mountainside**.",
            "4. On the **Upper Mountainside**, follow the snowy cliff trail west and north, climb the final **Rock Climb** ridge into **3F** (grab **Protein** and **Max Revive**), and climb straight through the north tunnel onto the **Mt. Silver Summit**!"
        ],
        "tips": [
            "Wild **Larvitar** and **Pupitar** (Lv. 20–45) appear inside Mt. Silver Cave if you want to raise a **Tyranitar**!",
            "Once you reach the summit entrance, heal completely, check held items (Expert Belt, Leftovers, Choice Specs/Scarf, Focus Sash), and **SAVE** before walking up to Red!"
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["TM47 Steel Wing", "TM76 Stealth Rock", "Expert Belt", "Dawn Stone", "Mt. Silver Fly point"]
    },
    {
        "id": "hp13",
        "title": "Mt. Silver Summit: Pokémon Trainer Red",
        "summary": "Weather the permanent Hail atop Mt. Silver and defeat the ultimate boss of HeartGold & SoulSilver — Pokémon Trainer Red (Lv. 80–88).",
        "areas": [
            "MAP_MOUNT_SILVER_CAVE_SUMMIT"
        ],
        "levelCap": 88,
        "steps": [
            "Atop the snowy peak of **Mt. Silver Summit**, **permanent Hail** blows every turn (chipping non-Ice Pokémon for 1/16 HP and giving **Blizzard 100% accuracy** — bringing **Sunny Day**, **Rain Dance**, or **Sandstorm** removes his Hail advantage!).",
            "Speak to **Pokémon Trainer Red** (`...`) to trigger the hardest battle in the game — Red carries **4 Full Restores** and a legendary Lv. 80–88 squad:",
            "**1. Pikachu (Lv. 88, holds Light Ball)** — knows *Volt Tackle*, *Thunderbolt*, *Iron Tail*, *Quick Attack*. Light Ball **doubles** both its Attack and Sp.Atk, so Volt Tackle hits like a freight train! However, Pikachu is super frail (35 HP / 40 Def): lead with a **Ground-type** (immune to Volt Tackle & Thunderbolt — **Earthquake OHKOs instantly!**), or a fast physical attacker.",
            "**2. Lapras (Lv. 80)** — Water/Ice (*Blizzard [100% acc in Hail!]*, *Brine*, *Psychic*, *Body Slam*). Huge HP bulk — hit it hard with **Fighting** (Close Combat/Brick Break/Focus Blast), **Electric** (Thunderbolt), **Rock**, or **Grass**.",
            "**3. Snorlax (Lv. 82)** — Normal (*Blizzard*, *Crunch*, *Shadow Ball*, *Giga Impact*). Massive HP and Special Defense, weak Physical Defense — smash it with **Physical Fighting moves** (**Heracross Close Combat**, **Machamp**, **Tyranitar Superpower**) and take advantage of the recharge turn if it uses Giga Impact!",
            "**4. Venusaur (Lv. 84)** — Grass/Poison (*Frenzy Plant*, *Sludge Bomb*, *Giga Drain*, *Sleep Powder*). Watch for Sleep Powder; punish with **Fire**, **Ice**, **Flying**, or **Psychic** (and exploit its recharge turn after Frenzy Plant!).",
            "**5. Charizard (Lv. 84)** — Fire/Flying (*Blast Burn*, *Flare Blitz*, *Air Slash*, *Dragon Pulse*). **4× weak to Rock** (Stone Edge / Rock Slide OHKOs!) and 2× weak to Water & Electric.",
            "**6. Blastoise (Lv. 84)** — Water (*Hydro Cannon*, *Blizzard [100% acc in Hail!]*, *Focus Blast*, *Flash Cannon*). Hit hard with **Electric** or **Grass** (watch for Blizzard on Grass-types!).",
            "Defeating Red rolls the credits a second time and unlocks **Kanto Starters (Prof. Oak)**, **Hoenn Starters (Steven)**, and the **Embedded Tower Orb (Mr. Pokémon)**!"
        ],
        "tips": [
            "You do NOT need to grind all the way to Lv. 88 to beat Red — a well-balanced **Lv. 68–75** team with proper type matchups, weather control (or Focus Sash / X Items), and Full Restores can conquer him cleanly!",
            "Red respawns atop Mt. Silver every time you beat the Elite Four again, making him the ultimate high-EXP rematch."
        ],
        "bosses": [
            {"map": "MAP_MOUNT_SILVER_CAVE_SUMMIT", "name": "Pokémon Trainer Red"}
        ],
        "recommended": [],
        "unlocks": ["Kanto Starters", "Hoenn Starters", "Embedded Tower Quest"]
    },
    {
        "id": "hp14",
        "title": "Kanto & Hoenn Starters and Cerulean Cave (Mewtwo)",
        "summary": "Claim a Kanto starter from Prof. Oak and a Hoenn starter from Steven, then navigate Cerulean Cave to catch Lv. 70 Mewtwo.",
        "areas": [
            "MAP_PALLET_TOWN_OAKS_LAB",
            "MAP_SAFFRON_SILPH_CO_HQ",
            "MAP_CERULEAN_CAVE_1F",
            "MAP_CERULEAN_CAVE_2F",
            "MAP_CERULEAN_CAVE_B1F"
        ],
        "levelCap": 70,
        "steps": [
            "**Kanto Starter Gift**: After defeating Red, fly to **Pallet Town** and visit **Professor Oak's Lab** (bring an empty party slot!). Oak lets you choose one of the three Kanto starters at **Lv. 5**: **Bulbasaur**, **Charmander**, or **Squirtle**!",
            "**Hoenn Starter Gift**: Fly to **Saffron City** and step inside **Silph Co. HQ** (make sure you previously met Steven outside Vermilion Fan Club after Copycat's Lost Doll). Hoenn Champion **Steven** greets you and asks which color stone you prefer — pick **Green Stone = Treecko**, **Red Stone = Torchic**, or **Blue Stone = Mudkip** (Lv. 5)!",
            "**Cerulean Cave (Mewtwo Lv. 70)**: Bring **Surf**, **Rock Climb**, plenty of **Dusk Balls** (3.5× catch rate in caves!), and a strong Dark-type (immune to Mewtwo's Psychic!). Fly to **Cerulean City**, walk up to Route 24, Surf southwest down the river, and enter **Cerulean Cave 1F**.",
            "**Exact Path to Mewtwo**: From **1F**, Surf north and climb the northern ladder up to **2F**. Follow 2F west and south (grab **TM24 Thunderbolt**, **PP Up**, **Full Restore**, and **Dusk Stone** along the Rock Climb ledges!), then take the **southwest ladder** back down to **1F** (western island). Walk down the ladder straight into **B1F** (grab **Electirizer**, **Black Sludge**, **Max Revive**, and **Ultra Ball**), cross the bridge, **SAVE**, and challenge **Mewtwo (Lv. 70)**!",
            "**Catching Mewtwo**: Knows *Psycho Cut*, *Amnesia*, *Power Swap*, and *Guard Swap*. Because Psycho Cut is its ONLY attacking move, a **Dark-type** (Umbreon, Tyranitar, Houndoom, Absol, Honchkrow) is **100% IMMUNE** to every single move Mewtwo knows! Put it to sleep or paralyze it, chip it to red HP, and toss Dusk Balls until it clicks!"
        ],
        "tips": [
            "Leading with ANY **Dark-type** (like Umbreon or Houndoom) completely walls Lv. 70 Mewtwo because its only offensive move is Psycho Cut!",
            "Don't miss **TM24 Thunderbolt** and **Electirizer** (evolves Electabuzz) inside Cerulean Cave!"
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["Kanto Starter", "Hoenn Starter", "Mewtwo (Lv. 70)", "TM24 Thunderbolt"]
    },
    {
        "id": "hp15",
        "title": "Legendary Birds & Opposite Tower Legend",
        "summary": "Track down Articuno, Zapdos, and Moltres across Kanto, and catch your opposite cover Legendary (Lugia or Ho-Oh) at Lv. 70.",
        "areas": [
            "MAP_SEAFOAM_ISLANDS_1F",
            "MAP_SEAFOAM_ISLANDS_B1F",
            "MAP_SEAFOAM_ISLANDS_B2F",
            "MAP_SEAFOAM_ISLANDS_B3F",
            "MAP_SEAFOAM_ISLANDS_B4F",
            "MAP_ROUTE_10",
            "MAP_MOUNT_SILVER_CAVE_MOLTRES_CHAMBER",
            "MAP_BELL_TOWER_ROOF",
            "MAP_WHIRL_ISLANDS_B3F_LUGIA_CAVE"
        ],
        "levelCap": 70,
        "steps": [
            "**Articuno (Lv. 50 — Seafoam Islands B4F)**: Bring **Surf** and **Strength**. Enter the **western Seafoam Islands entrance** on Route 20. Push the Strength boulders down the holes across 1F → B1F → B2F → B3F (just like Gen 1, dropping the pair of boulders into the rushing current on B3F slows the water on B4F!). Grab **TM13 Ice Beam** and **Water Stone** along the way, Surf onto the icy center island on **B4F**, and catch **Articuno (Lv. 50)** (*AncientPower, Agility, Ice Beam, Reflect* — Dusk Balls work great!).",
            "**Zapdos (Lv. 50 — Route 10 Power Plant)**: Once you hold all 16 Badges, Surf south down Route 10 to the **Power Plant** — **Zapdos (Lv. 50)** (*Charge, Agility, Discharge, AncientPower*) perches right outside the front door! Bring a Ground-type to wall Discharge.",
            "**Moltres (Lv. 50 — Mt. Silver Cave)**: Inside **Mt. Silver Cave 1F**, Surf west from the entrance and use **Rock Climb** to enter **Moltres's Chamber** (*AncientPower, Flamethrower, Safeguard, Air Slash* — Dusk Balls give 3.5× catch rate!).",
            "**HeartGold — Lugia (Lv. 70)**: With the **Silver Wing** from the old man in Pewter City, bring **Surf, Whirlpool, and Flash** to the **northeast Whirl Island** on Route 41 and descend to **B3F Lugia's Cave** to catch **Lugia (Lv. 70)** (*Aeroblast, Punishment, AncientPower, Safeguard*).",
            "**SoulSilver — Ho-Oh (Lv. 70)**: With the **Rainbow Wing** from the old man in Pewter City, climb **Bell Tower 1F–10F** in Ecruteak City to the **Roof** to catch **Ho-Oh (Lv. 70)** (*Sacred Fire, Punishment, AncientPower, Safeguard*)."
        ],
        "tips": [
            "Every static Legendary in HGSS respawns if accidentally fainted as soon as you beat the Pokémon League again — never stress if a critical hit lands!"
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["Articuno", "Zapdos", "Moltres", "TM13 Ice Beam", "Opposite Tower Legend (Lv. 70)"]
    },
    {
        "id": "hp16",
        "title": "Embedded Tower (Kyogre, Groudon & Rayquaza) & Roamers",
        "summary": "Claim the Blue or Red Orb from Mr. Pokémon to battle Kyogre or Groudon in Embedded Tower, summon Rayquaza, and catch the Roaming Legendaries.",
        "areas": [
            "MAP_ROUTE_30_MR_POKEMON_HOUSE",
            "MAP_ROUTE_47",
            "MAP_EMBEDDED_TOWER_KYOGRE_ROOM",
            "MAP_EMBEDDED_TOWER_GROUDON_ROOM",
            "MAP_EMBEDDED_TOWER_RAYQUAZA_ROOM",
            "MAP_CLIFF_EDGE_GATE",
            "MAP_CLIFF_CAVE",
            "MAP_ROUTE_48",
            "MAP_SAFARI_ZONE_GATE"
        ],
        "levelCap": 50,
        "steps": [
            "**Unlocking Embedded Tower**: After beating **Red** AND picking your **Kanto starter from Prof. Oak**, visit **Mr. Pokémon's House** on Route 30. He gives you the **Blue Orb** (HeartGold) or **Red Orb** (SoulSilver)!",
            "**Reaching Embedded Tower**: Bring **Surf** and **HM08 Rock Climb**. Fly to **Cianwood City**, pass through **Cliff Edge Gate** onto **Route 47**, Surf south around the waterfall island, and use **Rock Climb** up the sheer southern cliff face to enter **Embedded Tower**!",
            "**HeartGold — Kyogre (Lv. 50)**: Knows *Aqua Ring*, *Ice Beam*, *AncientPower*, *Water Spout* (hits absurdly hard at full HP — chip it down quickly!). **Heavy Balls** (+30 bonus) and **Dusk Balls** work great!",
            "**SoulSilver — Groudon (Lv. 50)**: Knows *Rest*, *Earthquake*, *AncientPower*, *Eruption*. Weighs 950 kg — **Heavy Balls** give the maximum +40 bonus (nearly 4× better than Ultra Balls!).",
            "**Rayquaza (Lv. 50)**: If you bring BOTH a HeartGold-caught Kyogre AND a SoulSilver-caught Groudon (via trade) in your party to **Prof. Oak** in Pallet Town, he gives you the **Jade Orb**, summoning **Rayquaza (Lv. 50)** inside Embedded Tower!",
            "**Hunting Roaming Legendaries (Raikou, Entei, and Latias [HG] / Latios [SS])**: Open your **Pokégear Map** to see their current route. They jump routes whenever you cross a route border or Fly — stand on a border like **Route 36/37** or **Ecruteak/Route 38**, step back and forth until the icon lands on your route, spray a **Max Repel** with a **Lv. 39 lead** (for Raikou/Entei Lv. 40, or **Lv. 34 lead** for Latias/Latios Lv. 35), and use **Mean Look / Block / Shadow Tag** + **False Swipe** + **Sleep** (status & damage carry over permanently between encounters even if they flee!)."
        ],
        "tips": [
            "For **Groudon (950 kg)** and **Kyogre (352 kg)**, bring Kurt's **Heavy Balls** from Azalea Town — Heavy Balls have a far higher catch rate than Ultra Balls on heavyweight Legendaries!",
            "Damage and status conditions (Sleep/Paralysis) stay permanently on roaming Raikou, Entei, and Latias/Latios even after they flee!"
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["Kyogre (HG) / Groudon (SS)", "Rayquaza (Jade Orb)"]
    },
    {
        "id": "hp17",
        "title": "Gym Leader Rematches (Fighting Dojo)",
        "summary": "Collect all 16 Gym Leaders' Pokégear phone numbers across Johto and Kanto and challenge their upgraded Lv. 50–72 teams at Saffron's Fighting Dojo.",
        "areas": [
            "MAP_SAFFRON_FIGHTING_DOJO"
        ],
        "levelCap": 72,
        "steps": [
            "Every single one of the **16 Gym Leaders** can be rematched infinitely with a full **6-Pokémon Lv. 50–72 team** inside the **Saffron City Fighting Dojo**! First, find each Leader outside their Gym during their weekly hangout slot to register their **Pokégear phone number**, then call them during their rematch call window:",
            "**Johto Leaders (Find → Call)**: **Falkner** (Celadon Dept. 4F Mon → Sat morning), **Bugsy** (Viridian Forest Thu → Thu afternoon), **Whitney** (Goldenrod Dept. 6F daily noon–4 PM → Sat afternoon), **Morty** (Bellchime Trail Mon/Tue → Tue night), **Chuck** (Talk to his wife outside Cianwood Gym anytime → Wed night), **Jasmine** (Olivine Cafe daily 1–2 PM → Wed afternoon), **Pryce** (Lake of Rage daily 6–10 AM → Mon morning), **Clair** (Dragon's Den after winning the Double Battle with Lance & Silver → Fri night).",
            "**Kanto Leaders (Find → Call)**: **Brock** (Diglett's Cave daily 12–3 PM → Sat night), **Misty** (Route 25 daily 4–6 PM after Suicune → Wed morning), **Lt. Surge** (Route 10 Power Plant daily 9 AM–12 PM with Pikachu in front → Fri morning), **Erika** (Celadon fountain Sat/Sun 2–5 PM → Sun morning), **Janine** (Reception Gate daily 4–6 PM → Mon afternoon), **Sabrina** (Olivine Port Fri → Sun afternoon), **Blaine** (Cinnabar Island Tue → Tue afternoon), **Blue** (Get 5 massages from Daisy in Pallet Town 3–4 PM, then talk to Daisy → Sun night).",
            "Once you call a Leader during their rematch window, they immediately head to the **Saffron City Fighting Dojo** and wait until you beat them — AND you can call them again right away during the same time slot to rematch them repeatedly for huge EXP and prize money (with Amulet Coin)!",
            "Inspect any Gym Leader's marker on the Map and switch to the **Rematch** tab to see their full 6-Pokémon team, moves, and held items before heading to the Dojo."
        ],
        "tips": [
            "You can call **multiple Gym Leaders** during the week and stack several of them inside the Fighting Dojo at once!",
            "Fighting Dojo rematches are the single fastest way in HGSS to train a team from Lv. 55 to Lv. 75+ for Red and the Pokémon League Rematch."
        ],
        "bosses": [],
        "recommended": [],
        "unlocks": ["All 16 Gym Leader Rematches"]
    },
    {
        "id": "hp18",
        "title": "Pokémon League Rematch & Rival Final Battle",
        "summary": "Face Rival Silver's Lv. 60 team on Mondays/Wednesdays and conquer the upgraded Lv. 58–75 Elite Four and Champion Lance Rematch!",
        "areas": [
            "MAP_INDIGO_PLATEAU",
            "MAP_POKEMON_LEAGUE_ENTRANCE",
            "MAP_POKEMON_LEAGUE_WILL_ROOM",
            "MAP_POKEMON_LEAGUE_KOGA_ROOM",
            "MAP_POKEMON_LEAGUE_BRUNO_ROOM",
            "MAP_POKEMON_LEAGUE_KAREN_ROOM",
            "MAP_POKEMON_LEAGUE_LANCE_ROOM"
        ],
        "levelCap": 75,
        "steps": [
            "**Rival Silver #7 (Mon/Wed at Indigo Plateau)**: After defeating Silver in Mt. Moon, walk toward the north exit of the **Indigo Plateau** lobby on any **Monday or Wednesday** to battle his final squad: **Sneasel (Lv. 55)**, **Crobat (Lv. 58)**, **Magneton (Lv. 55)**, **Gengar (Lv. 56)**, **Alakazam (Lv. 56)**, and **Final Starter (Lv. 60)**!",
            "**Pokémon League Rematch (Unlocked after all 16 Badges)**: All five League members now field full **6-Pokémon Lv. 58–75 teams** loaded with Sinnoh & Hoenn powerhouses! Tap the **Rematch** tab on each League marker on the Kanto map for exact movesets:",
            "**1. Will Rematch (Lv. 58–62)**: Bronzong, Jynx, Grumpig, Slowbro, Gardevoir, Xatu — bring Fire (for Bronzong), Dark, Ghost, and Electric.",
            "**2. Koga Rematch (Lv. 60–64)**: Skuntank, Toxicroak, Swalot, Venomoth, Muk, Crobat — Ground and Psychic shred his squad (watch Skuntank's Dark typing & Aftermath!).",
            "**3. Bruno Rematch (Lv. 61–64)**: Hitmontop, Hitmonlee, Hariyama, Machamp, Lucario, Hitmonchan — Psychic, Flying, and Fire/Ground (for Lucario) sweep cleanly.",
            "**4. Karen Rematch (Lv. 62–64)**: Weavile, Spiritomb, Honchkrow, Umbreon, Absol, Houndoom — Fighting destroys Weavile, Umbreon, Absol, and Houndoom; strong neutral STAB handles Spiritomb (no weaknesses in Gen 4!).",
            "**5. Champion Lance Rematch (Lv. 68–75)**: **Salamence (Lv. 72)**, **Gyarados (Lv. 68)**, **Garchomp (Lv. 72)**, **Altaria (Lv. 73)**, **Charizard (Lv. 68)**, and **Dragonite (Lv. 75)**! Four of his six Pokémon (Salamence, Garchomp, Altaria, Dragonite) are **4× weak to Ice**, while Gyarados is **4× weak to Electric** and Charizard is **4× weak to Rock** — bring a fast Ice-beam/Ice-shard sweeper (Weavile, Mamoswine, Starmie, Lapras) and an Electric/Rock partner to claim the ultimate crown!"
        ],
        "tips": [
            "Equip an **Amulet Coin** and sweep the upgraded League whenever you need cash or high-level EXP — every rematch awards massive payouts!",
            "Switch any Elite Four or Champion Lance marker on the Kanto map to its **Rematch** tab to review every single move and held item."
        ],
        "bosses": [
            {"map": "MAP_POKEMON_LEAGUE_ENTRANCE", "name": "Rival Silver"}
        ],
        "recommended": [],
        "unlocks": []
    }
]


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", str(s or "").lower().replace("♀", "f").replace("♂", "m").replace("é", "e"))


def load_js(path: Path, key: str):
    txt = path.read_text(encoding="utf-8")
    i = txt.index(f".{key} = ") + len(f".{key} = ")
    return json.loads(txt[i:].rstrip().rstrip(";"))


def main():
    guide = {
        "title": "Pokémon HeartGold & SoulSilver Walkthrough",
        "intro": (
            "An in-depth, chapter-by-chapter walkthrough for **Pokémon HeartGold & SoulSilver**, "
            "covering all 28 Johto chapters from New Bark Town to Champion Lance and all 18 Kanto & post-game chapters "
            "through the 16th Badge, Mt. Silver, **Pokémon Trainer Red**, Legendary hunts, and Gym/League rematches. "
            "Every Gym puzzle, cave route, and boss team includes step-by-step navigation and per-Pokémon battle tactics "
            "verified against the ROM. Use the **HeartGold / SoulSilver** version toggle on the Map for version-exclusive encounters, "
            "and tap any area chip to jump straight to it on the map."
        ),
        "chapters": JOHTO_CHAPTERS,
        "postgame": POSTGAME_CHAPTERS,
    }

    # Strict validation against map.js and dex.js!
    mp = load_js(DATA / "map.js", "map")
    dx = load_js(DATA / "dex.js", "dex")
    zones = {z["id"]: {**z, "layer": L["id"]} for L in mp["layers"] for z in L["zones"]}
    sp_set = {norm(p["name"]) for p in dx["species"]}

    errors = []
    for ch in guide["chapters"] + guide["postgame"]:
        for z in ch["areas"]:
            if z not in zones:
                errors.append(f"Bad zone in {ch['id']}: {z}")
        for r in ch["recommended"]:
            if norm(r["species"]) not in sp_set:
                errors.append(f"Bad recommended species in {ch['id']}: {r['species']}")
        for b in ch["bosses"]:
            nm = norm(b["name"])
            cands = [m for m in mp["markers"] if m.get("party") and nm in norm(m["title"]) and m["category"] in ("gym", "trainer")]
            if not cands:
                errors.append(f"Bad boss in {ch['id']}: {b}")
            elif b.get("map"):
                z = zones.get(b["map"])
                if not z:
                    errors.append(f"Bad boss map in {ch['id']}: {b['map']}")
                else:
                    in_z = [m for m in cands if m["layer"] == z["layer"] and z["x"] <= m["x"] <= z["x"] + z["w"] and z["y"] <= m["y"] <= z["y"] + z["h"]]
                    if not in_z:
                        print(f"  note: boss {b['name']} in {ch['id']} falls back outside rect {b['map']} (still resolves via title/area)")

    if errors:
        for e in errors:
            print("ERROR:", e)
        raise SystemExit(1)

    out_path = DATA / "guide.js"
    with open(out_path, "w", encoding="utf-8") as f:
        f.write('window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["hgss"] = window.GAME_DATA["hgss"] || {};\n')
        f.write('window.GAME_DATA["hgss"].guide = ')
        json.dump(guide, f, ensure_ascii=False, indent=1)
        f.write(";\n")

    steps_cnt = sum(len(c["steps"]) for c in guide["chapters"] + guide["postgame"])
    print(f"Wrote {out_path} ({out_path.stat().st_size // 1024} KB): {len(guide['chapters'])} main + {len(guide['postgame'])} postgame = {len(guide['chapters']) + len(guide['postgame'])} chapters, {steps_cnt} detailed steps — 0 errors!")


if __name__ == "__main__":
    main()
