window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["hgss"] = window.GAME_DATA["hgss"] || {};
window.GAME_DATA["hgss"].guide = {
  "title": "Pokémon HeartGold & SoulSilver Walkthrough",
  "intro": "An in-depth, chapter-by-chapter walkthrough for **Pokémon HeartGold & SoulSilver**, covering all 28 Johto chapters from New Bark Town to Champion Lance and all 18 Kanto & post-game chapters through the 16th Badge, Mt. Silver, **Pokémon Trainer Red**, Legendary hunts, and Gym/League rematches. Every Gym puzzle, cave route, and boss team includes step-by-step navigation and per-Pokémon battle tactics verified against the ROM. Use the **HeartGold / SoulSilver** version toggle on the Map for version-exclusive encounters, and tap any area chip to jump straight to it on the map.",
  "chapters": [
    {
      "id": "h01",
      "title": "New Bark Town & Starting Out",
      "summary": "Start in New Bark Town, choose your first Pokémon in Professor Elm's lab and get the Pokégear.",
      "areas": [
        "MAP_NEW_BARK",
        "MAP_NEW_BARK_ELMS_LAB_1F"
      ],
      "levelCap": 5,
      "sections": [
        {
          "title": "At home",
          "zone": "MAP_NEW_BARK",
          "steps": [
            "Your room is upstairs. Go down and talk to **Mom**. She gives you the bag, the Trainer Card, the options and the **Pokégear**, which already has a clock and a phone.",
            "Set the clock of your DS correctly. Many Pokémon and people appear only at a certain time or on a certain day of the week.",
            "Outside, your friend runs past with a Marill: **Lyra** if you play as Ethan, **Ethan** if you play as Lyra."
          ]
        },
        {
          "title": "Professor Elm's lab",
          "zone": "MAP_NEW_BARK_ELMS_LAB_1F",
          "steps": [
            "The lab is the large building in the west, next to your house. Professor Elm needs help with an errand to **Mr. Pokémon**.",
            "Choose your partner from the machine: [[Chikorita, Cyndaquil or Totodile|marker:MAP_NEW_BARK_ELMS_LAB_1F:curated:0]], each at **Lv. 5**.",
            "When you leave, the aide gives you **five Potions**, and Elm registers his phone number."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Which starter?",
              "text": "**Totodile** is strong for the whole game and learns Bite, Ice Fang and the Water moves you need for traveling. **Cyndaquil** has an easy start and beats the Gyms of Azalea Town, Olivine City and Mahogany Town. **Chikorita** is the hard choice: the first two Gyms are strong against Grass, so catch a Geodude or a Mareep early.",
              "after": 2
            },
            {
              "kind": "warn",
              "label": "The starter is final",
              "text": "You cannot get the other two later in this game without a trade. Save before you choose if you care about the nature.",
              "after": 2
            }
          ]
        },
        {
          "title": "Before the journey",
          "zone": "MAP_NEW_BARK",
          "steps": [
            "Your first Pokémon walks behind you. Talk to it from time to time: it likes that, and sometimes it finds something for you.",
            "Visit your mom again. If you let her save money, she keeps **a quarter of your prizes** and buys useful items for you now and then. You can change this by phone.",
            "A hidden [[Potion|marker:MAP_NEW_BARK:hidden:4]] lies in the northwest of the town.",
            "The machine in Elm's lab heals your team for free.",
            "Go west to **Route 29**."
          ]
        }
      ],
      "tips": [
        "In this game, each move is physical or special on its own, no matter which type it has. Bite is physical, for example, and Water Gun is special. Look at the symbol in the move list."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Totodile",
          "why": "Feraligatr hits hard with physical moves and learns Surf and Waterfall."
        },
        {
          "species": "Cyndaquil",
          "why": "Fast Fire type. Other Fire types are rare in the first half."
        },
        {
          "species": "Chikorita",
          "why": "Sturdy Grass type. Needs partners against Falkner and Bugsy."
        }
      ],
      "unlocks": [
        "Starter Pokémon",
        "Pokégear"
      ]
    },
    {
      "id": "h02",
      "title": "Route 29, Cherrygrove City & Mr. Pokémon",
      "summary": "Walk to Cherrygrove City, bring the Mystery Egg from Mr. Pokémon to Professor Elm and meet your rival.",
      "areas": [
        "MAP_ROUTE_29",
        "MAP_CHERRYGROVE",
        "MAP_ROUTE_30",
        "MAP_ROUTE_30_MR_POKEMON_HOUSE",
        "MAP_NEW_BARK_ELMS_LAB_1F",
        "MAP_ROUTE_30_APRICORN_HOUSE"
      ],
      "levelCap": 6,
      "sections": [
        {
          "title": "Route 29",
          "zone": "MAP_ROUTE_29",
          "steps": [
            "You have no Poké Balls yet. Use the first battles for one or two levels: **Pidgey** and **Sentret** by day, **Hoothoot** (85%) at night.",
            "Take the [[Potion|marker:MAP_ROUTE_29:item:8]] in the northeast.",
            "The gate in the north leads to **Route 46**. Remember it for later."
          ]
        },
        {
          "title": "Cherrygrove City",
          "zone": "MAP_CHERRYGROVE",
          "steps": [
            "An old man shows you the town and gives you the **Running Shoes** at the end. Tap the shoe on the touch screen to run all the time.",
            "When you go north, he comes back and adds the **Map Card** to your Pokégear.",
            "Two [[Nuggets|marker:MAP_CHERRYGROVE:hidden:2]] are hidden in the north, in the [[northwest|marker:MAP_CHERRYGROVE:hidden:3]] and the northeast. Sell them if you need money.",
            "The [[Mart|marker:MAP_CHERRYGROVE:mart:MAP_CHERRYGROVE_POKEMART]] sells Potions and Antidotes. Poké Balls are for sale after you have your Pokédex."
          ]
        },
        {
          "title": "Route 30",
          "zone": "MAP_ROUTE_30",
          "steps": [
            "In the first house, a man gives you the [[Apricorn Box|marker:MAP_ROUTE_30_APRICORN_HOUSE:curated:40]]. Now you can pick **Apricorns** from the trees every day. Someone makes special Poké Balls out of them later.",
            "Two boys fight on the western path and block it. Take the **eastern** path to the house in the north.",
            "Collect the [[Potion|marker:MAP_ROUTE_30:item:10]] in the south, the [[Antidote|marker:MAP_ROUTE_30:item:9]] in the west and a hidden [[Potion|marker:MAP_ROUTE_30:hidden:4]] in the north."
          ]
        },
        {
          "title": "Mr. Pokémon",
          "zone": "MAP_ROUTE_30_MR_POKEMON_HOUSE",
          "steps": [
            "Mr. Pokémon gives you the **Mystery Egg** for Professor Elm and heals your team.",
            "**Professor Oak** is here too. He gives you the **Pokédex**.",
            "Outside, Elm calls: someone has stolen a Pokémon from his lab. Hurry back."
          ]
        },
        {
          "title": "Your rival",
          "zone": "MAP_CHERRYGROVE",
          "steps": [
            "**Silver** stands at the eastern end of Cherrygrove City."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival Silver",
              "text": "He has the starter that is strong against yours, at **Lv. 5**: Totodile against Cyndaquil, Cyndaquil against Chikorita, Chikorita against Totodile. All of them know only simple moves at this level, so the type does not matter yet. Attack every turn and use a Potion below 8 HP. If you lose, the story continues."
            }
          ]
        },
        {
          "title": "Back in New Bark Town",
          "zone": "MAP_NEW_BARK_ELMS_LAB_1F",
          "steps": [
            "A police officer asks for the name of the thief. Tell him what you know, and give Elm the egg.",
            "Elm sends you on a journey to the eight Gyms of Johto. The first one is in **Violet City**.",
            "On Route 29, your friend shows you how to catch Pokémon and gives you **five Poké Balls**.",
            "Every Tuesday after your first Badge, [[Tuscany|marker:MAP_ROUTE_29:curated:75]] stands on Route 29 and gives you a **TwistedSpoon**. She has six brothers and sisters, one for each day of the week."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "An early Geodude",
              "text": "Go through the gate in the north of Route 29 to the lower end of **Route 46**. **Geodude** at Lv. 2 and 3 is strong against the first three Gyms.",
              "after": 3
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_CHERRYGROVE",
          "name": "Rival Silver"
        }
      ],
      "recommended": [
        {
          "species": "Geodude",
          "why": "South end of Route 46. Resists Normal and Flying moves."
        },
        {
          "species": "Pidgey",
          "why": "Route 29 by day. Learns Fly later."
        },
        {
          "species": "Hoothoot",
          "why": "Route 29 at night. Noctowl is immune to Ghost moves."
        }
      ],
      "unlocks": [
        "Running Shoes",
        "Map Card",
        "Apricorn Box",
        "Pokédex",
        "Poké Balls"
      ]
    },
    {
      "id": "h03",
      "title": "Routes 30–31, Dark Cave & Violet City",
      "summary": "Fight the first trainers on Routes 30 and 31, look into Dark Cave and explore Violet City.",
      "areas": [
        "MAP_ROUTE_30",
        "MAP_ROUTE_31",
        "MAP_DARK_CAVE_ROUTE_31_SIDE",
        "MAP_VIOLET",
        "MAP_ROUTE_31_VIOLET_GATEHOUSE",
        "MAP_VIOLET_BELLSPROUT_ONYX_TRADE_HOUSE"
      ],
      "levelCap": 10,
      "sections": [
        {
          "title": "Routes 30 and 31",
          "zone": "MAP_ROUTE_30",
          "steps": [
            "The western path of Route 30 is open now. The trainers: Youngster Joey (Rattata Lv. 4), Youngster Mikey (Pidgey Lv. 2, Rattata Lv. 4) and Bug Catcher Don (two Caterpie Lv. 3).",
            "Trainers like Joey give you their **phone number**. They call for rematches later.",
            "On Route 31, take the [[Poké Ball|marker:MAP_ROUTE_31:item:7]] in the south and the [[Potion|marker:MAP_ROUTE_31:item:6]] in the east. Bug Catcher Wade has four bugs at Lv. 2 and 3.",
            "**Caterpie** (HeartGold) and **Weedle** (SoulSilver) are common. **Bellsprout** (20%) is useful for a trade in the city.",
            "The sleepy man on this route waits for a letter. He becomes important [[later|marker:MAP_ROUTE_31:curated:41]]."
          ]
        },
        {
          "title": "Dark Cave",
          "zone": "MAP_DARK_CAVE_ROUTE_31_SIDE",
          "steps": [
            "The cave is on the north side of Route 31. You see only a small circle around you, but the entrance is safe.",
            "Take the [[Potion|marker:MAP_DARK_CAVE_ROUTE_31_SIDE:item:4]] and the hidden [[Poké Ball|marker:MAP_DARK_CAVE_ROUTE_31_SIDE:hidden:0]] near the entrance and catch a **Geodude** (60%) or **Zubat** (39%). **Dunsparce** (1%) is very rare.",
            "The rest of the cave needs other moves. The [[Hyper Potion|marker:MAP_DARK_CAVE_ROUTE_31_SIDE:item:5]], the [[Full Heal|marker:MAP_DARK_CAVE_ROUTE_31_SIDE:item:6]], the [[Dire Hit|marker:MAP_DARK_CAVE_ROUTE_31_SIDE:item:7]] and the [[Black Flute|marker:MAP_DARK_CAVE_ROUTE_31_SIDE:item:8]] stay for a later visit. Go back outside."
          ]
        },
        {
          "title": "Violet City",
          "zone": "MAP_VIOLET",
          "steps": [
            "Your friend waits in the gate and gives you the [[Vs. Recorder|marker:MAP_ROUTE_31_VIOLET_GATEHOUSE:curated:42]].",
            "Heal, then visit **Earl's Pokémon Academy** behind the Pokémon Center if you want to learn about status problems.",
            "In the house in the southwest, Rudy trades his [[Onix \"Rocky\"|marker:MAP_VIOLET_BELLSPROUT_ONYX_TRADE_HOUSE:npc_imp:0]] for a **Bellsprout**. Traded Pokémon get more experience, and Onix is a wall against the first two Gyms.",
            "The Juggler in front of the Pokémon Center trades [[shards|marker:MAP_VIOLET:npc_imp:39]] for berries.",
            "In the Pokémon Center, [[Primo|marker:MAP_VIOLET:npc_imp:41]] gives you eggs of **Mareep**, **Wooper** and **Slugma** if you tell him the right secret words. The words depend on your Trainer ID.",
            "Hidden: a [[Poké Ball|marker:MAP_VIOLET:hidden:5]] in the north and a [[Hyper Potion|marker:MAP_VIOLET:hidden:4]] in the east. The [[Rare Candy|marker:MAP_VIOLET:item:5]] and the [[PP Up|marker:MAP_VIOLET:item:6]] lie behind water, so come back with Surf."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "The Gym is closed at first",
              "text": "Falkner does not accept you before you have been at the top of **Sprout Tower** in the north. Go there next."
            },
            {
              "kind": "tip",
              "label": "Mareep before the Gym",
              "text": "You can already walk to the northern grass of **Route 32**, south of the city. **Mareep** (20% by day) learns ThunderShock at Lv. 10 and beats Falkner."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Mareep",
          "why": "Route 32, just south of the city. Ampharos at Lv. 30."
        },
        {
          "species": "Bellsprout",
          "why": "Route 31, 20%. Trade it for Onix."
        },
        {
          "species": "Zubat",
          "why": "Dark Cave. Crobat later, if it likes you."
        }
      ],
      "unlocks": [
        "Vs. Recorder"
      ]
    },
    {
      "id": "h04",
      "title": "Sprout Tower",
      "summary": "Climb the swaying Sprout Tower, beat the Sages and earn TM70 Flash from Elder Li.",
      "areas": [
        "MAP_SPROUT_TOWER_1F",
        "MAP_SPROUT_TOWER_2F",
        "MAP_SPROUT_TOWER_3F"
      ],
      "levelCap": 11,
      "sections": [
        {
          "title": "The way up",
          "zone": "MAP_SPROUT_TOWER_1F",
          "intro": "The tower stands in the north of Violet City. The Sages use Bellsprout, so Fire, Flying, Bug and Poison moves are perfect here.",
          "steps": [
            "**1F:** walk past the moving pillar and take the stairs in the north to 2F.",
            "**2F, east:** beat Sage Nico (three Bellsprout Lv. 3) and take the next stairs **down** again.",
            "**1F, back part:** take the [[Parlyz Heal|marker:MAP_SPROUT_TOWER_1F:item:5]]. Sage Chow (three Bellsprout Lv. 3) stands in front of the stairs in the west.",
            "**2F, west:** take the [[X Accuracy|marker:MAP_SPROUT_TOWER_2F:item:2]] in the north. Sage Edmond (three Bellsprout Lv. 3) waits in the southwest corner next to the stairs to 3F."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Gastly at night",
              "text": "Between 8 in the evening and 4 in the morning, **Gastly** (85%, Lv. 3 to 6) lives on 2F and 3F. By day you meet only Rattata. Gastly is immune to Normal, Fighting and Ground moves and helps you against the third Gym."
            }
          ]
        },
        {
          "title": "3F and Elder Li",
          "zone": "MAP_SPROUT_TOWER_3F",
          "steps": [
            "Take the [[Potion|marker:MAP_SPROUT_TOWER_3F:item:4]] in the southwest. The three Sages on the way are Jin (Bellsprout Lv. 6), Neal (Bellsprout Lv. 6) and Troy (Bellsprout and Hoothoot Lv. 7).",
            "Behind the pillar, your rival **Silver** has just beaten the Elder. He leaves with an Escape Rope.",
            "Take the [[Escape Rope|marker:MAP_SPROUT_TOWER_3F:item:5]] in the northeast and heal your team.",
            "You receive **TM70 Flash**. It is no HM in this game, so you may forget it again. Outside battle, it works after your first Badge.",
            "Use the Escape Rope, heal and go to the **Gym**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elder Li",
              "text": "Two **Bellsprout Lv. 7** and a **Hoothoot Lv. 10**. Fire, Flying and Bug moves beat Bellsprout, which attacks with Vine Whip. Hoothoot uses **Hypnosis**: keep an Awakening ready and hit it with Rock or Electric moves. Water types should stay in the back against the Bellsprout.",
              "after": 3
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Gastly",
          "why": "At night, 85%. Fast, with strong special attacks."
        },
        {
          "species": "Pidgey",
          "why": "Gust beats every Bellsprout in the tower."
        }
      ],
      "unlocks": [
        "TM70 Flash"
      ]
    },
    {
      "id": "h05",
      "title": "Violet Gym: Falkner",
      "summary": "Ride up to the roof of the Violet Gym, beat Falkner and receive the Mystery Egg back.",
      "areas": [
        "MAP_VIOLET_GYM",
        "MAP_VIOLET"
      ],
      "levelCap": 13,
      "sections": [
        {
          "title": "Violet Gym",
          "zone": "MAP_VIOLET_GYM",
          "steps": [
            "Step on the platform in the entrance hall. It lifts you to a narrow path high above the ground. If you step off, you land safely at the bottom.",
            "Two Bird Keepers stand on the way: **Abe** (Spearow Lv. 9) and **Rod** (two Pidgey Lv. 7). They are good training, and you can go down and heal between them.",
            "You receive the **Zephyr Badge** and **TM51 Roost**. Pokémon up to Lv. 20 obey you, and you can use **Rock Smash** outside battle once you have it."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Falkner",
              "text": "**Pidgey Lv. 9** and **Pidgeotto Lv. 13**. **Rock**, **Electric** and Ice moves are super effective. Beat Pidgey fast, before **Sand-Attack** makes you miss. If your accuracy is already low, switch your Pokémon. Pidgeotto heals half of its HP with **Roost**, so you need strong hits in a row: Geodude or Onix with Rock Throw, or Mareep with ThunderShock. Keep Grass and Bug types away from Gust.",
              "after": 2
            },
            {
              "kind": "tip",
              "label": "Roost and Flying types",
              "text": "In the turn in which a Flying type uses Roost, it loses its Flying type. Ground moves can hit it then, and Rock or Electric moves are no longer super effective."
            }
          ]
        },
        {
          "title": "The Mystery Egg",
          "zone": "MAP_VIOLET",
          "steps": [
            "Outside, Professor Elm calls. His aide waits in the [[Poké Mart|marker:MAP_VIOLET:mart:MAP_VIOLET_POKEMART]].",
            "Leave a **free place in your team**. The aide gives you the [[Mystery Egg|marker:MAP_VIOLET:curated:3]]. **Togepi** hatches after a walk of some kilometers.",
            "In front of the Mart, a **Kimono Girl** asks you to look after the egg. You will meet her and her four sisters again.",
            "The Marts now also sell Super Potions, Repels and Escape Ropes."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Show Togepi to Elm",
              "text": "When the egg has hatched, bring Togepi to Professor Elm. He gives you an **Everstone**. A Togetic works as well. If you evolve or trade Togepi away before, you have to breed another one.",
              "after": 3
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_VIOLET_GYM",
          "name": "Leader Falkner"
        }
      ],
      "recommended": [
        {
          "species": "Geodude",
          "why": "Rock Throw at Lv. 11, resists Normal and Flying."
        },
        {
          "species": "Mareep",
          "why": "ThunderShock at Lv. 10."
        },
        {
          "species": "Togepi",
          "why": "From the egg. Togekiss is one of the best Pokémon in the end."
        }
      ],
      "unlocks": [
        "Zephyr Badge",
        "TM51 Roost",
        "Rock Smash outside battle",
        "Togepi Egg"
      ]
    },
    {
      "id": "h06",
      "title": "Ruins of Alph (First Chamber)",
      "summary": "Visit the Ruins of Alph, solve the first sliding puzzle and catch your first Unown.",
      "areas": [
        "MAP_RUINS_OF_ALPH",
        "MAP_RUINS_OF_ALPH_UNDERGROUND_HALL",
        "MAP_RUINS_OF_ALPH_NORTHEAST_ENTRANCE_SECOND_ROOM"
      ],
      "levelCap": 13,
      "sections": [
        {
          "title": "The ruins",
          "zone": "MAP_RUINS_OF_ALPH",
          "intro": "The ruins lie west of Route 32. You can also reach them from Route 36 in the north. This chapter is optional.",
          "steps": [
            "Take the path in the north of **Route 32** to the west.",
            "There are four chambers. Only the one in the **northeast** can be entered now. The others need Surf or a second way through Union Cave.",
            "Take the [[Potion|marker:MAP_RUINS_OF_ALPH:item:1]] in the north. A [[Great Ball|marker:MAP_RUINS_OF_ALPH:hidden:4]] is hidden in the east. The [[Hyper Potion|marker:MAP_RUINS_OF_ALPH:item:7]] in the northwest and the hidden items there have to wait."
          ]
        },
        {
          "title": "The Kabuto puzzle",
          "zone": "MAP_RUINS_OF_ALPH_NORTHEAST_ENTRANCE_SECOND_ROOM",
          "steps": [
            "Look at the stone table. Move the 16 tiles to complete the picture of **Kabuto**.",
            "The floor opens, and you fall into the [[Underground Hall|zone:MAP_RUINS_OF_ALPH_UNDERGROUND_HALL]]. A scientist gives you the **Unown Report**.",
            "**Unown** (Lv. 5) appears here in different shapes. The first puzzle unlocks the letters **A to J**. Each chamber adds more.",
            "The other three chambers have such a room, too. Read the walls when you come back."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "How to solve it",
              "text": "Start with the four **corners**, which have a round frame. Then put the pieces with a straight edge between them. The four pieces of the middle come last. You can turn a tile by tapping it.",
              "after": 1
            },
            {
              "kind": "puzzle",
              "label": "The secret room",
              "text": "The writing on the back wall of the chamber says **ESCAPE**. Use an **Escape Rope** in front of it. Behind the wall lie a [[Heal Powder|marker:MAP_RUINS_OF_ALPH_NORTHEAST_ENTRANCE_SECOND_ROOM:item:0]], an [[EnergyPowder|marker:MAP_RUINS_OF_ALPH_NORTHEAST_ENTRANCE_SECOND_ROOM:item:1]], an [[Oran Berry|marker:MAP_RUINS_OF_ALPH_NORTHEAST_ENTRANCE_SECOND_ROOM:item:2]] and a [[Pecha Berry|marker:MAP_RUINS_OF_ALPH_NORTHEAST_ENTRANCE_SECOND_ROOM:item:3]].",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "Remember for later",
              "text": "**Natu** (90%) and **Smeargle** (10%) live in the grass in the southwest. You reach it with Surf through Union Cave."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Unown",
          "why": "Underground Hall, Lv. 5. Knows only Hidden Power."
        }
      ],
      "unlocks": [
        "Unown Report"
      ]
    },
    {
      "id": "h07",
      "title": "Route 32 & Union Cave",
      "summary": "Walk down the long Route 32, get the Old Rod and cross Union Cave.",
      "areas": [
        "MAP_ROUTE_32",
        "MAP_UNION_CAVE_1F",
        "MAP_UNION_CAVE_B1F"
      ],
      "levelCap": 15,
      "sections": [
        {
          "title": "Route 32",
          "zone": "MAP_ROUTE_32",
          "steps": [
            "A man at the northern end stops you until you have the first Badge. He gives you a [[Miracle Seed|marker:MAP_ROUTE_32:curated:43]], which makes Grass moves stronger.",
            "In the grass: **Mareep** (20% by day, 10% at night), **Bellsprout** (30%), **Hoppip** and Rattata. At night, **Wooper** (35%). In SoulSilver also **Ekans** (30%).",
            "Take the [[Repel|marker:MAP_ROUTE_32:item:12]] in the northwest and the [[Great Ball|marker:MAP_ROUTE_32:item:13]] in the middle. A [[Super Potion|marker:MAP_ROUTE_32:hidden:5]] is hidden in the north, another [[Great Ball|marker:MAP_ROUTE_32:hidden:4]] in the south.",
            "The trainers have Pokémon from Lv. 5 to 15: Youngsters Albert (Rattata, Zubat) and Gordon (Wooper), Camper Roland (Nidoran♂), Picnicker Liz (Nidoran♀), Bird Keeper Peter (two Pidgey, Spearow) and three Fishermen with Poliwag, Magikarp and Goldeen.",
            "The path in the west behind the trees leads to [[TM09 Bullet Seed|marker:MAP_ROUTE_32:item:16]]. You need Cut for it. A [[Shell Bell|marker:MAP_ROUTE_32:item:17]] in the southeast can only be reached with Surf.",
            "Cut also opens the way to a man in the northeast, who gives you [[TM05 Roar|marker:MAP_ROUTE_32:curated:44]].",
            "A man in the south offers you a **SlowpokeTail** for one million. Say no.",
            "Next to the cave is a [[Pokémon Center|marker:MAP_ROUTE_32:curated:27]]. The Fisherman inside gives you the **Old Rod**.",
            "On Fridays, [[Frieda|marker:MAP_ROUTE_32:curated:78]] stands behind the Pokémon Center and gives you a **Poison Barb**."
          ]
        },
        {
          "title": "Union Cave 1F",
          "zone": "MAP_UNION_CAVE_1F",
          "steps": [
            "**Geodude** (30%), **Zubat** (25%), **Onix** (5%) and in HeartGold **Sandshrew** (30%) live here.",
            "Go west to the [[X Attack|marker:MAP_UNION_CAVE_1F:item:5]] and north to Firebreather Ray (Vulpix Lv. 9). The stairs next to him lead down to B1F.",
            "Back on 1F, go south to Hiker Daniel (Onix Lv. 11), then southeast to Hiker Russel (three Geodude up to Lv. 8) and Firebreather Bill (two Koffing Lv. 6).",
            "Take the [[Great Ball|marker:MAP_UNION_CAVE_1F:item:6]] in the corner south of Bill and the [[Potion|marker:MAP_UNION_CAVE_1F:item:7]] in the west.",
            "Poké Maniac Larry (Slowpoke Lv. 11) is the last trainer. The [[Awakening|marker:MAP_UNION_CAVE_1F:item:8]] lies near the exit in the southeast.",
            "Hidden: a [[Big Pearl|marker:MAP_UNION_CAVE_1F:hidden:0]] in the southwest, a [[Great Ball|marker:MAP_UNION_CAVE_1F:hidden:1]] in the east and a [[Parlyz Heal|marker:MAP_UNION_CAVE_1F:hidden:2]] in the south."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM39 Rock Tomb",
              "text": "The short trip to **B1F** is worth it. Walk north to the [[X Defend|marker:MAP_UNION_CAVE_B1F:item:6]], then to the southwest corner with [[TM39 Rock Tomb|marker:MAP_UNION_CAVE_B1F:item:5]]. The rest of B1F needs Surf.",
              "after": 2
            },
            {
              "kind": "tip",
              "label": "Lapras on Fridays",
              "text": "When you have Surf, return to the lowest floor on a **Friday**. A **Lapras (Lv. 20)** waits in the water, and it comes back every week."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Wooper",
          "why": "Route 32 at night, 35%. Quagsire is weak only to Grass."
        },
        {
          "species": "Mareep",
          "why": "Route 32. Flaaffy at Lv. 15, Ampharos at Lv. 30."
        },
        {
          "species": "Onix",
          "why": "Union Cave, 5%, or by trade in Violet City."
        }
      ],
      "unlocks": [
        "Miracle Seed",
        "Old Rod"
      ]
    },
    {
      "id": "h08",
      "title": "Route 33, Azalea Town & Slowpoke Well",
      "summary": "Arrive in Azalea Town, help Kurt and throw Team Rocket out of the Slowpoke Well.",
      "areas": [
        "MAP_ROUTE_33",
        "MAP_AZALEA",
        "MAP_SLOWPOKE_WELL_B1F",
        "MAP_SLOWPOKE_WELL_ENTRANCE",
        "MAP_AZALEA_KURT_HOUSE"
      ],
      "levelCap": 15,
      "sections": [
        {
          "title": "Route 33",
          "zone": "MAP_ROUTE_33",
          "steps": [
            "It always rains here. Hiker Anthony has a Geodude and a Machop at Lv. 11.",
            "**Hoppip** (35% by day), Spearow and in SoulSilver Ekans live in the grass. Two Apricorn trees grow in the southeast."
          ]
        },
        {
          "title": "Azalea Town",
          "zone": "MAP_AZALEA",
          "steps": [
            "A man in black pushes a villager away from the **Slowpoke Well**. Another Rocket Grunt blocks the Gym, so you have to solve this first.",
            "Heal, buy some Potions in the [[Mart|marker:MAP_AZALEA:mart:MAP_AZALEA_POKEMART]] and look for a hidden [[Full Heal|marker:MAP_AZALEA:hidden:6]] in the south.",
            "Go to [[Kurt's house|marker:MAP_AZALEA_KURT_HOUSE:npc_imp:17]] in the northwest. When he hears what is happening, he runs to the well."
          ]
        },
        {
          "title": "The Slowpoke Well",
          "zone": "MAP_SLOWPOKE_WELL_ENTRANCE",
          "steps": [
            "Climb down the ladder. Kurt has fallen and hurt his back. You go on alone. A [[Great Ball|marker:MAP_SLOWPOKE_WELL_ENTRANCE:hidden:0]] is hidden near the entrance.",
            "Beat the first Grunt in the north (two Rattata Lv. 9).",
            "Climb the ridge in the northeast to the [[Super Potion|marker:MAP_SLOWPOKE_WELL_B1F:item:8]] and the second Grunt (Zubat Lv. 9, Ekans Lv. 11).",
            "Go down the stairs to the west to the third Grunt (Rattata Lv. 7, two Zubat Lv. 9). Hidden on the way: a [[Super Potion|marker:MAP_SLOWPOKE_WELL_B1F:hidden:0]] in the east and a [[Full Heal|marker:MAP_SLOWPOKE_WELL_B1F:hidden:1]] in the middle.",
            "Team Rocket leaves. **Slowpoke** (15% on land, 100% in the water) is a good Water/Psychic type."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Executive Proton",
              "text": "**Zubat Lv. 8** and **Koffing Lv. 12**. Rock, Electric, Ice and Psychic moves beat Zubat. Koffing has a high Defense, so use special moves such as Water Gun, Ember or ThunderShock. **Smog** and Poison Gas poison you, and SmokeScreen lowers your accuracy. Bring two Antidotes and use Geodude, which resists Poison.",
              "after": 4
            }
          ]
        },
        {
          "title": "Kurt's Poké Balls",
          "zone": "MAP_AZALEA_KURT_HOUSE",
          "steps": [
            "Kurt thanks you with a **Fast Ball**. From now on, he makes one kind of ball per day out of your Apricorns.",
            "**Red:** Level Ball, for Pokémon weaker than yours. **Blue:** Lure Ball, for fishing. **Green:** Friend Ball, the Pokémon likes you at once. **Yellow:** Moon Ball, for Pokémon that evolve with a Moon Stone. **Pink:** Love Ball, for the other gender. **White:** Fast Ball, for fast Pokémon. **Black:** Heavy Ball, for heavy Pokémon."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Every day",
              "text": "Leave Apricorns with Kurt each time you pass. The balls are ready the next day."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_SLOWPOKE_WELL_B1F",
          "name": "Executive Proton"
        }
      ],
      "recommended": [
        {
          "species": "Slowpoke",
          "why": "Slowpoke Well. Slow and sturdy, Confusion at Lv. 15."
        },
        {
          "species": "Geodude",
          "why": "Resists Poison and beats Zubat."
        }
      ],
      "unlocks": [
        "Kurt's Apricorn Poké Balls",
        "Fast Ball"
      ]
    },
    {
      "id": "h09",
      "title": "Azalea Gym: Bugsy & Rival Silver",
      "summary": "Cross the Spinarak rails of the Azalea Gym, beat Bugsy and fight your rival at the forest gate.",
      "areas": [
        "MAP_AZALEA_GYM",
        "MAP_AZALEA"
      ],
      "levelCap": 18,
      "sections": [
        {
          "title": "Azalea Gym",
          "zone": "MAP_AZALEA_GYM",
          "intro": "Carts in the shape of Spinarak run on rails over the gaps. A cart always takes the first turn it can. Switches fold parts of the rail away.",
          "steps": [
            "The trainers: Al (Caterpie, Weedle Lv. 12), Benny (Weedle, Kakuna, Beedrill up to Lv. 12), Josh (Paras Lv. 13) and the twins with **Spinarak** and **Ledyba** Lv. 10 in a double battle.",
            "You receive the **Hive Badge** and **TM89 U-turn**. Pokémon up to Lv. 30 obey you, and you can use **Cut** outside battle."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The way to Bugsy",
              "text": "Take the **left** cart to the middle platform (Bug Catcher Benny). The next cart brings you to the **northwest** (Twins Amy and Mimi). Press the **blue switch** there, and the cart now goes to the platform in the **west**. Press the **red switch** and ride one last time, straight to Bugsy.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Leader Bugsy",
              "text": "**Scyther Lv. 17**, **Kakuna Lv. 15** and **Metapod Lv. 15**. Scyther comes first and is dangerous: its Ability Technician makes **Quick Attack** stronger, and **U-turn** hits hard while it switches out. **Rock** moves do four times the damage to Scyther. **Geodude** or **Onix** win this alone. Fire and Flying also work on all three. Leave Grass and Psychic types out. Use the turns against Kakuna and Metapod to heal.",
              "after": 1
            }
          ]
        },
        {
          "title": "Your rival",
          "zone": "MAP_AZALEA",
          "steps": [
            "Heal **before** you walk to the western exit. [[Silver|marker:MAP_AZALEA:rival:0]] stops you at the gate.",
            "The gate behind him leads to **Ilex Forest**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival Silver",
              "text": "**Gastly Lv. 14**, **Zubat Lv. 16** and his starter at **Lv. 18** (Bayleef, Quilava or Croconaw). Gastly is immune to Normal and Fighting moves: use Bite, Pursuit or your own Fire and Water moves. Rock and Electric beat Zubat, which likes to confuse you. Save your best Pokémon for the starter. Flaaffy beats Croconaw, Geodude beats Quilava, and Pidgeotto or Quilava beats Bayleef.",
              "after": 1
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_AZALEA_GYM",
          "name": "Leader Bugsy"
        },
        {
          "map": "MAP_AZALEA",
          "name": "Rival Silver"
        }
      ],
      "recommended": [
        {
          "species": "Geodude",
          "why": "Rock Throw does four times the damage to Scyther."
        },
        {
          "species": "Mareep",
          "why": "Flaaffy at Lv. 15 beats Zubat and Croconaw."
        },
        {
          "species": "Pidgey",
          "why": "Pidgeotto at Lv. 18, Gust beats the whole Gym."
        }
      ],
      "unlocks": [
        "Hive Badge",
        "TM89 U-turn",
        "Cut outside battle"
      ]
    },
    {
      "id": "h10",
      "title": "Ilex Forest",
      "summary": "Bring two runaway Farfetch'd back in Ilex Forest, get HM01 Cut and learn Headbutt.",
      "areas": [
        "MAP_ILEX_FOREST",
        "MAP_ROUTE_34_ILEX_FOREST_GATEHOUSE",
        "MAP_AZALEA_CHARCOAL_KILN"
      ],
      "levelCap": 17,
      "sections": [
        {
          "title": "The lost Farfetch'd",
          "zone": "MAP_ILEX_FOREST",
          "steps": [
            "Take the [[Revive|marker:MAP_ILEX_FOREST:item:6]] in the south. The apprentice of the charcoal maker is afraid of the dark forest. His two **Farfetch'd** have run away.",
            "Farfetch'd turn toward the sound when you step on **dry branches**. If one sees you coming, it runs deeper into the forest. If you come from **behind**, it runs back to the boy.",
            "The charcoal maker thanks you with [[HM01 Cut|marker:MAP_ILEX_FOREST:curated:19]]. Visit the [[kiln|marker:MAP_AZALEA_CHARCOAL_KILN:curated:35]] in the southeast of Azalea Town: the apprentice gives you **Charcoal**, which makes Fire moves stronger."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "First Farfetch'd",
              "text": "It stands a little to the east, at the corner of a group of trees. Step on the branches **south** of it, then walk around the trees and touch it from behind.",
              "after": 2
            },
            {
              "kind": "puzzle",
              "label": "Second Farfetch'd",
              "text": "It stands in the southeast. Take the path at the eastern edge and step on a branch pile **east** of it. Walk around and touch it from the **south**. It runs to a group of three trees. Go back, step on the branches in the far **east**, walk around the three trees and touch it from behind.",
              "after": 2
            }
          ]
        },
        {
          "title": "The forest",
          "zone": "MAP_ILEX_FOREST",
          "steps": [
            "Cut the small tree and go on. In HeartGold you find **Caterpie** and **Metapod**, in SoulSilver **Weedle** and **Kakuna**. **Paras** (15%) appears in the morning and at night, **Oddish** (60%) only at night.",
            "Behind the shrine, a man hits a tree. He is the [[Headbutt tutor|marker:MAP_ILEX_FOREST:curated:33]] and teaches the move for free, as often as you want.",
            "Take the [[X Attack|marker:MAP_ILEX_FOREST:item:7]] in the middle, the [[Antidote|marker:MAP_ILEX_FOREST:item:8]] in the northwest and the [[Ether|marker:MAP_ILEX_FOREST:item:9]] in the northeast.",
            "Hidden items: an [[Ether|marker:MAP_ILEX_FOREST:hidden:5]], a [[Super Potion|marker:MAP_ILEX_FOREST:hidden:3]], a [[Full Heal|marker:MAP_ILEX_FOREST:hidden:4]], a [[Repel|marker:MAP_ILEX_FOREST:hidden:7]] and a [[TinyMushroom|marker:MAP_ILEX_FOREST:hidden:10]] in the north, an [[Antidote|marker:MAP_ILEX_FOREST:hidden:2]] and a [[Big Mushroom|marker:MAP_ILEX_FOREST:hidden:8]] in the west, two [[Tiny|marker:MAP_ILEX_FOREST:hidden:6]][[Mushrooms|marker:MAP_ILEX_FOREST:hidden:9]] in the east.",
            "A **Kimono Girl** has lost her way. The Pokémon behind you shows her the exit.",
            "A woman in the [[northern gate|marker:MAP_ROUTE_34_ILEX_FOREST_GATEHOUSE:curated:46]] gives you **TM12 Taunt**. **Route 34** begins behind it."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Trees full of Pokémon",
              "text": "Use **Headbutt** in front of trees. In Azalea Town and on Route 33 you find **Heracross** (30%) and **Aipom**, here **Pineco**. Not every tree has a Pokémon. Heracross is one of the best catches of the whole game and beats the next Gym.",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Heracross",
          "why": "Headbutt trees in Azalea Town and on Route 33, 30%."
        },
        {
          "species": "Paras",
          "why": "Can learn False Swipe later and Spore for catching."
        },
        {
          "species": "Oddish",
          "why": "At night, 60%. Vileplume or Bellossom."
        }
      ],
      "unlocks": [
        "HM01 Cut",
        "Headbutt Tutor"
      ]
    },
    {
      "id": "h11",
      "title": "Route 34 & Goldenrod City",
      "summary": "Meet the Day Care couple and explore Goldenrod City: a free Bicycle, the Radio Card, the Coin Case and a Machop for the Gym.",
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
      "sections": [
        {
          "title": "Route 34",
          "zone": "MAP_ROUTE_34",
          "steps": [
            "The grass holds **Drowzee** (50%), **Abra** (10%) and **Ditto** (5%). Catch a **Drowzee**: you can trade it in the city for the best Pokémon against the next Gym.",
            "At the [[Day Care|marker:MAP_ROUTE_34:npc_imp:19]], your friend introduces you to the old couple. They raise up to two Pokémon and call you if they find an **Egg**.",
            "The trainers have Pokémon from Lv. 7 to 17: Youngsters Samuel and Ian, Picnicker Gina (with a Bulbasaur Lv. 12), Camper Todd (Psyduck Lv. 14) and Pokéfan Brandon (Snubbull, Mareep Lv. 13). At night, **Officer Keith** (Growlithe Lv. 17) is on patrol.",
            "Take the [[Nugget|marker:MAP_ROUTE_34:item:8]] in the middle. A [[Rare Candy|marker:MAP_ROUTE_34:hidden:3]] and a [[Super Potion|marker:MAP_ROUTE_34:hidden:4]] are hidden here. [[TM63 Embargo|marker:MAP_ROUTE_34:item:14]] lies in the north.",
            "With Surf, you can later reach three sisters on the beach in the south. Beat all three for a [[Power Herb|marker:MAP_ROUTE_34:curated:45]]."
          ]
        },
        {
          "title": "Goldenrod City",
          "zone": "MAP_GOLDENROD",
          "intro": "The largest city of Johto. Take your time, because much of it is free.",
          "steps": [
            "The [[Bike Shop|marker:MAP_GOLDENROD_BIKE_SHOP:curated:26]] in the southeast lends you a **Bicycle**. After a while, the owner calls and lets you keep it.",
            "In the **Radio Tower** in the northwest, the woman at the end of the counter asks five questions. Answer **Yes, Yes, No, Yes, No** and you win the [[Radio Card|marker:MAP_GOLDENROD_RADIO_TOWER_1F:npc_imp:31]].",
            "Behind the counter you can also compare the [[lottery number|marker:MAP_GOLDENROD_RADIO_TOWER_1F:npc_imp:32]] of the day with the ID numbers of your Pokémon. The first prize is a **Master Ball**.",
            "On 2F, **Buena** gives you a Blue Card. Listen to her radio show in the evening and tell her the password for points and prizes.",
            "In the southwest, visit Mr. Game in the [[Game Corner|marker:MAP_GOLDENROD_GAME_CORNER:npc_imp:50]]. He gives you a **Coin Case** and explains **Voltorb Flip**.",
            "The [[Name Rater|marker:MAP_GOLDENROD_NAME_RATER_HOUSE:npc_imp:20]] lives near the northern exit. The [[woman|marker:MAP_GOLDENROD_FRIENDSHIP_CHECKER_HOUSE:npc_imp:22]] northeast of the Department Store tells you how much your Pokémon likes you.",
            "**Bill's** family lives southwest of the Game Corner. He is not at home yet."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "The Gym is empty at first",
              "text": "The girl with the pink hair next to you in the Radio Tower is **Whitney**, the Gym Leader. She goes back to the Gym only after your quiz.",
              "after": 2
            }
          ]
        },
        {
          "title": "Department Store",
          "zone": "MAP_GOLDENROD_DEPARTMENT_STORE_5F",
          "steps": [
            "2F: [[Potions, balls and Repels|marker:MAP_GOLDENROD_DEPARTMENT_STORE_2F:shop]]. 3F: [[battle items|marker:MAP_GOLDENROD_DEPARTMENT_STORE_3F:shop]]. 4F: [[vitamins|marker:MAP_GOLDENROD_DEPARTMENT_STORE_4F:shop]].",
            "5F: [[TMs|marker:MAP_GOLDENROD_DEPARTMENT_STORE_5F:shop]] such as TM17 Protect, TM16 Light Screen, TM33 Reflect (₽2000 each) and TM54 False Swipe, which is great for catching.",
            "On Sundays, a woman on 5F gives you [[TM27 Return or TM21 Frustration|marker:MAP_GOLDENROD_DEPARTMENT_STORE_5F:curated:34]].",
            "6F: a [[lottery|marker:MAP_GOLDENROD_DEPARTMENT_STORE_6F:npc_imp:34]] for ₽300 and cheap drinks from the [[machines|marker:MAP_GOLDENROD_DEPARTMENT_STORE_6F:npc_imp:35]]. **Lemonade** heals 80 HP.",
            "The elevator goes to the basement. Talk to the workers so that their Machoke move the boxes: you find an Ultra Ball, a Burn Heal and an Ether."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Machop for Drowzee",
              "text": "On 5F, Jose trades his female [[Machop \"Muscle\"|marker:MAP_GOLDENROD_DEPARTMENT_STORE_5F:npc_imp:1]] for your **Drowzee**. It gets more experience, is immune to Attract and beats almost everything in the next Gym.",
              "after": 2
            }
          ]
        },
        {
          "title": "The tunnel",
          "zone": "MAP_GOLDENROD_TUNNEL_B1F",
          "steps": [
            "Your friend gives you a Fashion Case at the entrance. There are photo booths, some trainers (up to Lv. 12) and three shops, which are open on different days.",
            "[[Herb shop|marker:MAP_GOLDENROD_TUNNEL_B1F:shop]]: Saturday and Sunday. The medicine is cheap, but Pokémon hate the taste.",
            "Hair salon: the [[older brother|marker:MAP_GOLDENROD_TUNNEL_B1F:npc_imp:29]] (Tuesday, Thursday, Saturday) and the [[younger one|marker:MAP_GOLDENROD_TUNNEL_B1F:npc_imp:30]] (Sunday, Wednesday, Friday) make your Pokémon like you more.",
            "[[Bargain shop|marker:MAP_GOLDENROD_TUNNEL_B1F:npc_imp:28]]: only on Monday between 4 and 9 in the morning. You can sell its goods for more elsewhere."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Voltorb Flip",
              "text": "Each row and column shows the sum of its numbers and how many Voltorb it has. Open rows **without Voltorb** first, and leave a level when only 1s are left. The best prizes are **Dratini** (2,100 Coins) and TM13 Ice Beam, TM24 Thunderbolt or TM35 Flamethrower (10,000 Coins each)."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Machop",
          "why": "By trade for a Drowzee. Female, so Attract does not work."
        },
        {
          "species": "Abra",
          "why": "Route 34, 10%, or 200 Coins. Alakazam only by trade."
        },
        {
          "species": "Drowzee",
          "why": "Needed for the trade, Route 34, 50%."
        }
      ],
      "unlocks": [
        "Bicycle",
        "Radio Card",
        "Coin Case"
      ]
    },
    {
      "id": "h12",
      "title": "Goldenrod Gym: Whitney",
      "summary": "Beat Whitney and her Miltank, calm her down for the Badge and fetch the SquirtBottle.",
      "areas": [
        "MAP_GOLDENROD_GYM",
        "MAP_GOLDENROD_FLOWER_SHOP"
      ],
      "levelCap": 19,
      "sections": [
        {
          "title": "Goldenrod Gym",
          "zone": "MAP_GOLDENROD_GYM",
          "intro": "The Gym has the shape of a giant Clefairy. Everything here is a Normal type.",
          "steps": [
            "Go north, up the first stairs, to Beauty Victoria (three Sentret up to Lv. 16). Then take the stairs in the northeast into the middle room.",
            "Lass Carrie (Snubbull Lv. 17) stands in the southwest, Lass Cathy (three Jigglypuff Lv. 15) in the north. Walk around Cathy to reach Whitney.",
            "Beauty Samantha (two Meowth Lv. 16) can be avoided, but the experience helps."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Whitney",
              "text": "**Clefairy Lv. 17** and **Miltank Lv. 19**. Clefairy uses Metronome, so anything can happen: beat it quickly. **Miltank** is the problem. **Rollout** gets twice as strong each turn, **Attract** stops male Pokémon half of the time, **Milk Drink** heals it, and its **Lum Berry** removes the first status problem. Because of its Ability Scrappy, Stomp hits Ghost types. The female **Machop** from the Department Store resists Rollout and wins with Karate Chop or Low Kick. **Geodude** and **Onix** resist both Stomp and Rollout, and **Heracross** learns Brick Break at Lv. 19."
            },
            {
              "kind": "tip",
              "label": "Stop Rollout",
              "text": "Rollout starts again from the beginning if it misses. Use **Protect** (TM17), Sand-Attack, Mud-Slap or a second paralysis after the Lum Berry is gone. Reflect cuts the damage in half."
            }
          ]
        },
        {
          "title": "The Badge",
          "zone": "MAP_GOLDENROD_GYM",
          "steps": [
            "Whitney cries. Walk toward the exit, talk to the girl who stops you, and go back to Whitney.",
            "Now you receive the **Plain Badge** and **TM45 Attract**. You can use **Strength** outside battle once you have it.",
            "With three Badges, the Marts sell **Great Balls**, **Revives** and **Super Repels**."
          ]
        },
        {
          "title": "The SquirtBottle",
          "zone": "MAP_GOLDENROD_FLOWER_SHOP",
          "steps": [
            "Visit the flower shop to the northeast of the Gym. A strange tree on Route 36 is afraid of water. The woman gives you the [[SquirtBottle|marker:MAP_GOLDENROD_FLOWER_SHOP:curated:32]].",
            "Go north to **Route 35**. The **Pokéathlon Dome** is on the way."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_GOLDENROD_GYM",
          "name": "Leader Whitney"
        }
      ],
      "recommended": [
        {
          "species": "Machop",
          "why": "\"Muscle\" from the Department Store wins this Gym almost alone."
        },
        {
          "species": "Heracross",
          "why": "Brick Break at Lv. 19."
        },
        {
          "species": "Geodude",
          "why": "Resists Stomp and Rollout."
        }
      ],
      "unlocks": [
        "Plain Badge",
        "TM45 Attract",
        "Strength outside battle",
        "SquirtBottle"
      ]
    },
    {
      "id": "h13",
      "title": "Route 35, National Park & Pokéathlon Dome",
      "summary": "Walk over Route 35, visit the Pokéathlon Dome and collect useful items in the National Park.",
      "areas": [
        "MAP_ROUTE_35",
        "MAP_ROUTE_35_GOLDENROD_GATEHOUSE",
        "MAP_ROUTE_35_NATIONAL_PARK_POKEATHALON_GATEHOUSE",
        "MAP_NATIONAL_PARK",
        "MAP_POKEATHLON_DOME",
        "MAP_POKEATHLON_DOME_INTERIOR_1F"
      ],
      "levelCap": 20,
      "sections": [
        {
          "title": "Kenya's trip",
          "zone": "MAP_ROUTE_35_GOLDENROD_GATEHOUSE",
          "steps": [
            "In the gate north of the city, a guard asks for help. Take his [[Spearow \"Kenya\"|marker:MAP_ROUTE_35_GOLDENROD_GATEHOUSE:curated:4]] (Lv. 20). It carries a letter for his sleeping friend on **Route 31**.",
            "Bring it there when you pass by. The friend gives you [[TM44 Rest|marker:MAP_ROUTE_31:curated:41]]. Do not take the letter away, and leave a free place in your team."
          ]
        },
        {
          "title": "Route 35",
          "zone": "MAP_ROUTE_35",
          "steps": [
            "**Nidoran♀** and **Nidoran♂** (30% each), **Drowzee** (20%), **Abra** (10%), **Ditto** (4%) and the rare **Yanma** (1%) live in the grass.",
            "Take the [[Parlyz Heal|marker:MAP_ROUTE_35:item:14]] in the east. [[TM66 Payback|marker:MAP_ROUTE_35:item:9]] lies behind water in the southeast, and a [[Nugget|marker:MAP_ROUTE_35:hidden:2]] is hidden in the west.",
            "The trainers have Pokémon up to Lv. 16: Picnickers Kim (Vulpix) and Brooke (Pikachu), Campers Ivan and Elliot, Bird Keeper Bryan (Pidgeotto Lv. 14), Juggler Irwin (four Voltorb), Firebreather Walt (two Magmar) and Bug Catcher Arnie (Venonat). At night, Officer Dirk has two Growlithe Lv. 14."
          ]
        },
        {
          "title": "Pokéathlon Dome",
          "zone": "MAP_POKEATHLON_DOME_INTERIOR_1F",
          "steps": [
            "In the northern gate, turn west. An old man named Magnus invites you, and at the desk **Whitney** gives you a jersey.",
            "At the juice stand you get an **Apriblender**. It makes juice out of Apricorns, which raises the sports values of a Pokémon.",
            "Each course has three small games with the touch screen. You win points for the [[Athlete Shop|marker:MAP_POKEATHLON_DOME_INTERIOR_1F:npc_imp:48]].",
            "Hidden outside: a [[PP Up|marker:MAP_POKEATHLON_DOME:hidden:0]] in the northeast and a [[Protein|marker:MAP_POKEATHLON_DOME:hidden:1]] in the west."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "The easiest evolution stones",
              "text": "The shop sells **Fire, Water, Thunder and Leaf Stones**, Moon Stones and others for points. The offer changes every day. In most other places, you find these stones only once or not at all.",
              "after": 3
            }
          ]
        },
        {
          "title": "National Park",
          "zone": "MAP_NATIONAL_PARK",
          "steps": [
            "The woman on the bench in the south gives you a [[Quick Claw|marker:MAP_NATIONAL_PARK:curated:36]].",
            "Take [[TM28 Dig|marker:MAP_NATIONAL_PARK:item:0]] in the west and the [[Soothe Bell|marker:MAP_NATIONAL_PARK:item:1]] in the east. The [[Shiny Stone|marker:MAP_NATIONAL_PARK:item:25]] lies in the northeast.",
            "Two Full Heals are hidden, one in the [[middle|marker:MAP_NATIONAL_PARK:hidden:3]] and one in the [[south|marker:MAP_NATIONAL_PARK:hidden:4]].",
            "By day, **Sunkern** (25%) appears, at night only **Hoothoot**. Pokéfan William has a **Raichu Lv. 16**.",
            "On **Tuesday, Thursday and Saturday**, you can join the [[Bug-Catching Contest|marker:MAP_ROUTE_35_NATIONAL_PARK_POKEATHALON_GATEHOUSE:npc_imp:46]] once a day. You get 20 Sport Balls and 20 minutes, and you keep the best Pokémon. **Scyther** and **Pinsir** are the best ones. The first prize is a **Sun Stone**.",
            "Leave through the gate in the **east** to Route 36."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM28 Dig",
              "text": "Dig is a strong Ground move with 80 power and helps against your rival's Magnemite and the Steel Gym. This is the only one lying around.",
              "after": 4
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Nidoran♂",
          "why": "Route 35, 30%. Nidoking with a Moon Stone."
        },
        {
          "species": "Scyther",
          "why": "Bug-Catching Contest. Fast and strong."
        },
        {
          "species": "Abra",
          "why": "Route 35, 10%. Kadabra at Lv. 16."
        }
      ],
      "unlocks": [
        "Quick Claw",
        "Soothe Bell",
        "TM28 Dig",
        "Pokéathlon Dome"
      ]
    },
    {
      "id": "h14",
      "title": "Routes 36–37 & Sudowoodo",
      "summary": "Wake the strange tree on Route 36, get Rock Smash and walk north to Ecruteak City.",
      "areas": [
        "MAP_ROUTE_36",
        "MAP_ROUTE_37"
      ],
      "levelCap": 21,
      "sections": [
        {
          "title": "Sudowoodo",
          "zone": "MAP_ROUTE_36",
          "steps": [
            "Psychic Mark (two Abra Lv. 14, Kadabra Lv. 16) and School Kid Alan (Tangela Lv. 17) stand on the way. Alan sometimes calls to give you a **Fire Stone**.",
            "Take the [[Hyper Potion|marker:MAP_ROUTE_36:item:8]]. An [[Awakening|marker:MAP_ROUTE_36:hidden:4]] is hidden in the middle.",
            "The tree stands at the crossroads. Save and use the **SquirtBottle**: [[Sudowoodo (Lv. 20)|marker:MAP_ROUTE_36:curated:11]] attacks.",
            "Floria, the sister of the flower girl, gives you the [[Berry Pots|marker:MAP_ROUTE_36:curated:47]] with three Oran and three Pecha Berries. You can grow berries while you walk.",
            "The man east of the crossroads gives you [[HM06 Rock Smash|marker:MAP_ROUTE_36:curated:24]]. The east leads back to Violet City.",
            "On Thursdays, [[Arthur|marker:MAP_ROUTE_36:curated:77]] gives you a **Hard Stone**."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Only one Sudowoodo",
              "text": "It is a **Rock** type, so Water and Grass moves defeat it fast. Weaken it with Normal or Flying moves and throw Great Balls. You do not meet another one in this game.",
              "after": 3
            }
          ]
        },
        {
          "title": "Fire types",
          "zone": "MAP_ROUTE_36",
          "steps": [
            "**Growlithe** (HeartGold) and **Vulpix** (SoulSilver) live on Routes 36 and 37 (10 to 15%). They are the best Fire types for a team without Cyndaquil. **Stantler** is common on Route 37 (30%)."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "When to use the Fire Stone",
              "text": "Evolved Pokémon hardly learn new moves. Keep **Vulpix** until it learns Flamethrower at Lv. 24, and **Growlithe** until Flamethrower at Lv. 34."
            }
          ]
        },
        {
          "title": "Route 37",
          "zone": "MAP_ROUTE_37",
          "steps": [
            "The twins Tori and Til (Marill, Mareep Lv. 16) fight as a pair. Psychic Greg has a Drowzee Lv. 17, the Beauties have Clefable and Wigglytuff Lv. 16.",
            "Red, blue and black Apricorns grow on the hill in the east.",
            "On Sundays, [[Sunny|marker:MAP_ROUTE_37:curated:80]] gives you a **Magnet**.",
            "**Ecruteak City** is in the north."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Growlithe",
          "why": "HeartGold only, Routes 36 and 37."
        },
        {
          "species": "Vulpix",
          "why": "SoulSilver only, Routes 36 and 37."
        },
        {
          "species": "Sudowoodo",
          "why": "Only one, Lv. 20."
        },
        {
          "species": "Stantler",
          "why": "Route 37, 30%. Immune to Ghost moves, useful for the next Gym."
        }
      ],
      "unlocks": [
        "HM06 Rock Smash",
        "Berry Pots"
      ]
    },
    {
      "id": "h15",
      "title": "Ecruteak City, Dance Theater & Burned Tower",
      "summary": "Meet Bill, earn HM03 Surf on the dance stage and wake the three beasts in the Burned Tower.",
      "areas": [
        "MAP_ECRUTEAK",
        "MAP_ECRUTEAK_DOWSING_MACHINE_HOUSE",
        "MAP_ECRUTEAK_DANCE_THEATER",
        "MAP_BURNED_TOWER_1F",
        "MAP_BURNED_TOWER_B1F",
        "MAP_GOLDENROD_BILLS_HOUSE"
      ],
      "levelCap": 23,
      "sections": [
        {
          "title": "Ecruteak City",
          "zone": "MAP_ECRUTEAK",
          "steps": [
            "In the Pokémon Center you meet **Bill**. He goes home to Goldenrod City afterwards.",
            "In the house next to the Pokémon Center, a man gives you the [[Dowsing MCHN|marker:MAP_ECRUTEAK_DOWSING_MACHINE_HOUSE:curated:30]]. It shows hidden items on the touch screen.",
            "Try it right here: a [[Hyper Potion|marker:MAP_ECRUTEAK:hidden:4]] in the middle, an [[Ether|marker:MAP_ECRUTEAK:hidden:5]] in the north, a [[Rare Candy|marker:MAP_ECRUTEAK:hidden:6]] in the east and an [[Ultra Ball|marker:MAP_ECRUTEAK:hidden:7]] in the west.",
            "The [[Mart|marker:MAP_ECRUTEAK:mart:MAP_ECRUTEAK_POKEMART]] stands in the southeast."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "A free Eevee",
              "text": "Visit [[Bill's house|marker:MAP_GOLDENROD_BILLS_HOUSE:curated:5]] in the southwest of Goldenrod City with a free place in your team. He gives you **Eevee (Lv. 5)**.",
              "after": 1
            }
          ]
        },
        {
          "title": "The Dance Theater",
          "zone": "MAP_ECRUTEAK_DANCE_THEATER",
          "steps": [
            "A Rocket Grunt disturbs one of the **Kimono Girls** on the stage. Talk to him and beat his Koffing Lv. 12.",
            "The gentleman in the audience gives you [[HM03 Surf|marker:MAP_ECRUTEAK_DANCE_THEATER:curated:21]]. You can use it outside battle after the next Badge."
          ]
        },
        {
          "title": "The Burned Tower",
          "zone": "MAP_BURNED_TOWER_1F",
          "steps": [
            "Two men stand at the hole in the floor: **Eusine**, who has been searching for Suicune for ten years, and **Morty**, the Gym Leader.",
            "When you walk to the ladder, **Silver** stops you.",
            "North of the ladder is Firebreather Ned (two Koffing Lv. 16, Growlithe Lv. 17). Further west you find the [[Antidote|marker:MAP_BURNED_TOWER_1F:item:12]] and Firebreather Richard (Charmeleon Lv. 18).",
            "Break the rock in the southwest for the [[HP Up|marker:MAP_BURNED_TOWER_1F:item:11]]. An [[Ultra Ball|marker:MAP_BURNED_TOWER_1F:hidden:0]] and an [[Ether|marker:MAP_BURNED_TOWER_1F:hidden:1]] are hidden in the west.",
            "**Koffing** (35 to 50%) lives in the tower, on B1F also **Magmar** (5 to 10%)."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival Silver",
              "text": "**Gastly Lv. 20**, **Magnemite Lv. 18**, **Zubat Lv. 20** and his starter at **Lv. 22**. Gastly uses Curse and Confuse Ray, so beat it with Dark or Psychic moves. **Dig** does four times the damage to Magnemite, Fire and Fighting work too. Rock and Electric beat Zubat.",
              "after": 2
            }
          ]
        },
        {
          "title": "The three beasts",
          "zone": "MAP_BURNED_TOWER_B1F",
          "steps": [
            "Climb down the ladder and walk to the middle. **Raikou** and **Entei** run away. **Suicune** looks at you for a moment and follows them.",
            "[[Raikou|marker:MAP_BURNED_TOWER_B1F:curated:81]] and [[Entei|marker:MAP_BURNED_TOWER_B1F:curated:82]] (Lv. 40) now move over the routes of Johto. When you have met one, the Pokédex shows where it is.",
            "Hidden: a [[Revive|marker:MAP_BURNED_TOWER_B1F:hidden:0]] in the south and an [[Antidote|marker:MAP_BURNED_TOWER_B1F:hidden:1]] in the northwest. [[TM12 Taunt|marker:MAP_BURNED_TOWER_B1F:item:11]] lies behind a boulder in the northwest and needs Strength.",
            "The **Bell Tower** in the east is closed until you have the Badge of this city. Heal and go to the Gym."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Catch a roaming beast",
              "text": "It runs away in the first turn. Paralysis and lost HP stay until the next meeting. **Mean Look** stops it, and **Fast Balls** from white Apricorns work very well.",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_BURNED_TOWER_1F",
          "name": "Rival Silver"
        }
      ],
      "recommended": [
        {
          "species": "Eevee",
          "why": "From Bill. Espeon by day or Umbreon at night, if it likes you."
        },
        {
          "species": "Magmar",
          "why": "Burned Tower B1F, up to 10%."
        },
        {
          "species": "Koffing",
          "why": "Burned Tower. Weezing at Lv. 35."
        }
      ],
      "unlocks": [
        "Dowsing MCHN",
        "HM03 Surf",
        "Bill's Eevee",
        "Roaming Raikou & Entei"
      ]
    },
    {
      "id": "h16",
      "title": "Ecruteak Gym: Morty",
      "summary": "Find the path over the dark pit in the Ecruteak Gym and beat Morty's Ghost types.",
      "areas": [
        "MAP_ECRUTEAK_GYM",
        "MAP_UNION_CAVE_B2F",
        "MAP_RUINS_OF_ALPH_NORTHWEST_ENTRANCE_SECOND_ROOM",
        "MAP_RUINS_OF_ALPH_SOUTHEAST_ENTRANCE_SECOND_ROOM",
        "MAP_RUINS_OF_ALPH_SOUTHWEST_ENTRANCE_SECOND_ROOM"
      ],
      "levelCap": 25,
      "sections": [
        {
          "title": "Ecruteak Gym",
          "zone": "MAP_ECRUTEAK_GYM",
          "intro": "The floor is an abyss with an invisible bridge. If you step beside it, you are back at the entrance.",
          "steps": [
            "The bridge follows the **eyes of the trainers**: walk to the first Medium in a straight line, then into the direction from which the next one looks at you. Each one you beat puts out a candle.",
            "Georgina has five Gastly Lv. 16, Grace two Haunter Lv. 20, Edith one Haunter Lv. 22 and Martha two Gastly and a Haunter around Lv. 20.",
            "You receive the **Fog Badge** and **TM30 Shadow Ball**. Pokémon up to Lv. 50 obey you, and you can use **Surf** now."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Morty",
              "text": "**Gastly Lv. 21**, **Haunter Lv. 21**, **Gengar Lv. 25** and **Haunter Lv. 23**. Normal and Fighting moves have no effect, and Ground moves miss because of Levitate. **Dark** moves beat all four, Psychic and Ghost moves as well. Take a **Normal type** that knows such a move: Noctowl, Stantler, Raticate with Crunch or Togetic with Extrasensory are immune to **Shadow Ball**. **Hypnosis** is the greatest danger, because Dream Eater and Nightmare follow. Bring Awakenings. **Sucker Punch** fails when you do not attack.",
              "after": 2
            },
            {
              "kind": "tip",
              "label": "Curse and Mean Look",
              "text": "Ghosts give up half of their own HP for **Curse**, which costs you a quarter each turn. Switch to get rid of it, but Mean Look can stop you. Attack Gastly in the first turn so it never gets this far.",
              "after": 2
            }
          ]
        },
        {
          "title": "New places with Surf",
          "zone": "MAP_UNION_CAVE_B2F",
          "intro": "You can skip this and go west. But some rewards are very good.",
          "steps": [
            "**Union Cave:** surf on B1F to the lowest floor. On **Fridays**, a [[Lapras (Lv. 20)|marker:MAP_UNION_CAVE_B2F:wild:131:0]] waits in the water.",
            "Take the [[Elixir|marker:MAP_UNION_CAVE_B2F:item:4]] in the east and the [[Hyper Potion|marker:MAP_UNION_CAVE_B2F:item:5]] in the south there. An [[Ultra Ball|marker:MAP_UNION_CAVE_B2F:hidden:0]] and a [[Calcium|marker:MAP_UNION_CAVE_B2F:hidden:1]] are hidden in the west. The three Ace Trainers have Pokémon up to Lv. 28.",
            "**Ruins of Alph:** surf across the pond in the south to the **Aerodactyl** chamber in the southeast. Union Cave leads to the **Ho-Oh** chamber in the northwest, and with Strength also to the **Omanyte** chamber in the southwest.",
            "**Cherrygrove City:** the man on the island in the west gives you [[Mystic Water|marker:MAP_CHERRYGROVE:curated:39]].",
            "**Route 32:** the [[Shell Bell|marker:MAP_ROUTE_32:item:17]] lies across the water in the southeast."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The secret rooms",
              "text": "The writing on each wall is a hint. **LIGHT** (Aerodactyl): use **Flash** ([[Heal Powder|marker:MAP_RUINS_OF_ALPH_SOUTHEAST_ENTRANCE_SECOND_ROOM:item:0]], [[Energy Root|marker:MAP_RUINS_OF_ALPH_SOUTHEAST_ENTRANCE_SECOND_ROOM:item:1]], [[Sitrus Berry|marker:MAP_RUINS_OF_ALPH_SOUTHEAST_ENTRANCE_SECOND_ROOM:item:2]], [[Moon Stone|marker:MAP_RUINS_OF_ALPH_SOUTHEAST_ENTRANCE_SECOND_ROOM:item:3]]). **WATER** (Omanyte): use a **Water Stone** from your Bag in front of the wall, you keep it ([[Stardust|marker:MAP_RUINS_OF_ALPH_SOUTHWEST_ENTRANCE_SECOND_ROOM:item:0]], [[Star Piece|marker:MAP_RUINS_OF_ALPH_SOUTHWEST_ENTRANCE_SECOND_ROOM:item:1]], [[Leppa Berry|marker:MAP_RUINS_OF_ALPH_SOUTHWEST_ENTRANCE_SECOND_ROOM:item:2]], [[Mystic Water|marker:MAP_RUINS_OF_ALPH_SOUTHWEST_ENTRANCE_SECOND_ROOM:item:3]]). **HO OH**: you need **Ho-Oh** in your team ([[Revival Herb|marker:MAP_RUINS_OF_ALPH_NORTHWEST_ENTRANCE_SECOND_ROOM:item:0]], [[Charcoal|marker:MAP_RUINS_OF_ALPH_NORTHWEST_ENTRANCE_SECOND_ROOM:item:1]], [[Life Orb|marker:MAP_RUINS_OF_ALPH_NORTHWEST_ENTRANCE_SECOND_ROOM:item:2]], [[Leppa Berry|marker:MAP_RUINS_OF_ALPH_NORTHWEST_ENTRANCE_SECOND_ROOM:item:3]]), so in SoulSilver this takes much longer.",
              "after": 3
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ECRUTEAK_GYM",
          "name": "Leader Morty"
        }
      ],
      "recommended": [
        {
          "species": "Noctowl",
          "why": "Immune to Shadow Ball, strong with Confusion."
        },
        {
          "species": "Raticate",
          "why": "Immune to Shadow Ball, Crunch beats Ghosts."
        },
        {
          "species": "Lapras",
          "why": "Union Cave on Fridays. Water/Ice for the rest of the game."
        }
      ],
      "unlocks": [
        "Fog Badge",
        "TM30 Shadow Ball",
        "Surf outside battle"
      ]
    },
    {
      "id": "h17",
      "title": "Routes 38–39, Olivine City & Glitter Lighthouse",
      "summary": "Walk past the Moomoo Farm to Olivine City and climb the lighthouse to Jasmine and her sick Ampharos.",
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
      "sections": [
        {
          "title": "Route 38",
          "zone": "MAP_ROUTE_38",
          "steps": [
            "**Magnemite** (20%), **Farfetch'd** (10% by day), **Miltank** (5%), **Tauros** (4%) and in SoulSilver **Meowth** (30 to 40%) live here. Magnemite is a strong partner for a long time.",
            "The trainers have Pokémon from Lv. 16 to 20: School Kid Chad (Mr. Mime), Bird Keeper Toby (three Doduo), Lass Dana (Flaaffy, Psyduck), Beauty Valerie (Hoppip, Skiploom) and Sailor Harry (Wooper).",
            "Take the [[Max Potion|marker:MAP_ROUTE_38:item:6]] in the middle and the [[Lax Incense|marker:MAP_ROUTE_38:item:7]] in the southwest. An [[HP Up|marker:MAP_ROUTE_38:hidden:2]] is hidden in the west. Some of them need Cut."
          ]
        },
        {
          "title": "Route 39 and the farm",
          "zone": "MAP_ROUTE_39",
          "steps": [
            "Mr. Baoba stops you. He plans a new **Safari Zone** near Cianwood City and wants your phone number.",
            "A [[Miltank|marker:MAP_ROUTE_39_MOOMOO_FARM_STABLE:npc_imp:37]] on the Moomoo Farm is sick. Feed it **seven Oran Berries**. The girls give you a **Seal Case**, and the farmer's wife **TM83 Natural Gift**.",
            "Now you can buy [[Moomoo Milk|marker:MAP_ROUTE_39_MOOMOO_FARM_HOUSE:npc_imp:38]] for ₽500. It heals 100 HP and is cheaper than a Hyper Potion.",
            "Hidden: a [[PP Up|marker:MAP_ROUTE_39:hidden:4]] in the northwest, an [[X Attack|marker:MAP_ROUTE_39:hidden:5]] in the north and a [[Nugget|marker:MAP_ROUTE_39:hidden:3]] in the west. [[TM60 Drain Punch|marker:MAP_ROUTE_39:item:10]] lies in the west behind trees."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Oran Berries",
              "text": "Plant the three berries from Floria in your Berry Pots, or trade blue shards to the Juggler in Violet City.",
              "after": 3
            }
          ]
        },
        {
          "title": "Olivine City",
          "zone": "MAP_OLIVINE",
          "steps": [
            "Your rival comes out of the Gym. The Leader is not there: **Jasmine** is in the lighthouse.",
            "In the [[house next to the Pokémon Center|marker:MAP_OLIVINE_NORTHWEST_HOUSE:curated:28]], a man gives you the **Good Rod**. It catches **Krabby**, and at night **Staryu** and **Chinchou**.",
            "In the northeast, Richard trades his [[Voltorb \"Billy\"|marker:MAP_OLIVINE_NORTH_HOUSE:npc_imp:2]] for a **Krabby**.",
            "Hidden: a [[Rare Candy|marker:MAP_OLIVINE:hidden:4]] in the east and a [[Full Heal|marker:MAP_OLIVINE:hidden:5]] in the north. [[TM57 Charge Beam|marker:MAP_OLIVINE:item:4]] lies in the east."
          ]
        },
        {
          "title": "The lighthouse",
          "zone": "MAP_OLIVINE_LIGHTHOUSE_2F",
          "steps": [
            "The elevator is locked from below. Climb the stairs to 2F: Gentleman Alfred (Noctowl Lv. 22) and Sailor Huey (Poliwag, Poliwhirl) want to fight.",
            "3F: Bird Keeper Theo (five Pidgey up to Lv. 19). Go on to 4F: Gentleman Preston (two Growlithe Lv. 18) and Lass Connie (Marill Lv. 21). [[TM87 Swagger|marker:MAP_OLIVINE_LIGHTHOUSE_4F:item:2]] lies in the west.",
            "3F, east side: Sailor Kent (two Krabby) guards the [[Ether|marker:MAP_OLIVINE_LIGHTHOUSE_3F:item:3]]. Bird Keeper Denis (Fearow Lv. 20) stands in front of the ladder. A [[Hyper Potion|marker:MAP_OLIVINE_LIGHTHOUSE_3F:hidden:0]] is hidden in the southwest.",
            "5F: Sailors Terrell and Roberto (Poliwhirl, Machop). Take the [[Super Repel|marker:MAP_OLIVINE_LIGHTHOUSE_5F:item:2]] in the northeast.",
            "On the top floor, **Jasmine** cares for her sick Ampharos **Amphy**. She asks you to bring medicine from **Cianwood City**, across the sea.",
            "She opens the outer room. Take the [[Super Potion|marker:MAP_OLIVINE_LIGHTHOUSE_LIGHT_ROOM:item:3]] in the east and ride the elevator down."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The dead end on 4F",
              "text": "There is no way up. Walk through the **opening in the east wall**. You fall onto the balcony of 3F, on the other side of the building. Look for the [[Rare Candy|marker:MAP_OLIVINE_LIGHTHOUSE_EXTERIOR:item:0]] outside.",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Magnemite",
          "why": "Routes 38 and 39, 20%. Resists almost everything."
        },
        {
          "species": "Miltank",
          "why": "Routes 38 and 39, 5%. Sturdy, with Milk Drink."
        },
        {
          "species": "Staryu",
          "why": "Good Rod in Olivine City at night. Starmie with a Water Stone."
        }
      ],
      "unlocks": [
        "Good Rod",
        "Moomoo Milk"
      ]
    },
    {
      "id": "h18",
      "title": "Routes 40–41 & Cianwood City",
      "summary": "Surf over Routes 40 and 41 to Cianwood City, get the medicine for Amphy and fight Eusine at the northern beach.",
      "areas": [
        "MAP_ROUTE_40",
        "MAP_ROUTE_41",
        "MAP_CIANWOOD",
        "MAP_CIANWOOD_PHARMACY",
        "MAP_CIANWOOD_KIRKS_HOUSE"
      ],
      "levelCap": 30,
      "sections": [
        {
          "title": "Route 40",
          "zone": "MAP_ROUTE_40",
          "steps": [
            "Surf from the beach west of Olivine City to the south. On Mondays, [[Monica|marker:MAP_ROUTE_40:curated:74]] on the beach gives you a **Sharp Beak**.",
            "The gate north of the beach leads to the area of the **Battle Frontier**, which is still closed.",
            "Swimmers Simon (two Tentacool Lv. 20), Elaine (Staryu Lv. 21), Randall (Wartortle Lv. 20) and Paula (Staryu, Shellder) are on the way.",
            "Take [[TM88 Pluck|marker:MAP_ROUTE_40:item:6]] in the southeast. A [[Hyper Potion|marker:MAP_ROUTE_40:hidden:1]] is hidden there, too."
          ]
        },
        {
          "title": "Route 41",
          "zone": "MAP_ROUTE_41",
          "steps": [
            "Swim south and then west. Ten Swimmers have Pokémon from Lv. 16 to 23. Ronald has two **Gyarados Lv. 20**, Berke a **Qwilfish Lv. 23**, Kara a **Starmie Lv. 20**. Grass and Electric moves beat most of them.",
            "**Tentacool** is everywhere, and in HeartGold you can meet **Mantine** (10%).",
            "A [[Max Ether|marker:MAP_ROUTE_41:hidden:0]] is hidden on a rock in the southeast. Four more rocks hide Stardust: [[northwest|marker:MAP_ROUTE_41:hidden:1]], [[southwest|marker:MAP_ROUTE_41:hidden:2]], [[northeast|marker:MAP_ROUTE_41:hidden:3]] and [[east|marker:MAP_ROUTE_41:hidden:4]]."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "The Whirl Islands",
              "text": "The four islands in the middle are surrounded by whirlpools. You need HM05 Whirlpool and cannot enter them yet."
            }
          ]
        },
        {
          "title": "Cianwood City",
          "zone": "MAP_CIANWOOD",
          "steps": [
            "The [[pharmacy|marker:MAP_CIANWOOD_PHARMACY:shop]] is in the south. Tell the man about Amphy and he gives you the **SecretPotion**. Afterwards he sells medicine.",
            "Break rocks on the beach with **Rock Smash**: **Krabby** (90%) and **Shuckle** (10%) hide under them.",
            "A [[Revive|marker:MAP_CIANWOOD:hidden:5]] is hidden in the northwest and a [[Stardust|marker:MAP_CIANWOOD:hidden:6]] in the east.",
            "The cave in the west, **Cliff Edge Gate**, is closed. It opens when Amphy is healthy again."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Shuckle",
              "text": "[[Kirk|marker:MAP_CIANWOOD_KIRKS_HOUSE:curated:6]] lives in the house south of the Gym. Somebody with red hair took one of his Pokémon, so he gives you his **Shuckle (Lv. 20)** to look after. You need a free place in your team. If it likes you very much, you may keep it.",
              "after": 1
            }
          ]
        },
        {
          "title": "Suicune and Eusine",
          "zone": "MAP_CIANWOOD",
          "steps": [
            "Walk along the beach to the far north. **Suicune** stands on a small hill and runs away over the water.",
            "Do not go back to Olivine City yet. The Gym of this city is next."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Eusine",
              "text": "**Drowzee Lv. 25**, **Haunter Lv. 25** and **Electrode Lv. 27**. Dark moves beat the first two. Drowzee puts you to sleep and then uses Dream Eater, Haunter uses Mean Look with Curse. Electrode is very fast and knows Thunder and Screech. **Ground** moves such as Dig are safe against it.",
              "after": 1
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_CIANWOOD",
          "name": "Mystery Man Eusine"
        }
      ],
      "recommended": [
        {
          "species": "Shuckle",
          "why": "A gift. It hardly takes damage, but it does not hit hard."
        },
        {
          "species": "Tentacruel",
          "why": "From the sea, Lv. 15 to 29. Fast, with a high Sp. Def."
        },
        {
          "species": "Staryu",
          "why": "Good Rod at night. Starmie is one of the best Water types."
        }
      ],
      "unlocks": [
        "SecretPotion",
        "Gift Shuckle"
      ]
    },
    {
      "id": "h19",
      "title": "Cianwood Gym (Chuck) & Olivine Gym (Jasmine)",
      "summary": "Stop the waterfall for Chuck, get HM02 Fly, heal Amphy and beat Jasmine's Steel types.",
      "areas": [
        "MAP_CIANWOOD_GYM",
        "MAP_CIANWOOD",
        "MAP_OLIVINE_LIGHTHOUSE_LIGHT_ROOM",
        "MAP_OLIVINE_GYM"
      ],
      "levelCap": 35,
      "sections": [
        {
          "title": "Cianwood Gym",
          "zone": "MAP_CIANWOOD_GYM",
          "intro": "Fighting types. The Leader sits under a waterfall and does not hear you.",
          "steps": [
            "Go up on the **west side**: Black Belts Yoshi (Hitmonlee Lv. 27) and Nob (Machop, Machoke Lv. 25). Nob blocks the stairs to the top on this side.",
            "Go up on the **east side**: Black Belt Lao (Hitmonchan Lv. 27). Cross the bridge to the highest level in the west.",
            "You receive the **Storm Badge** and **TM01 Focus Punch**. Pokémon up to Lv. 70 obey you."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The red button",
              "text": "Press the **red button** at the top. The winch lifts the pipe and the water stops. Now you can walk down to Chuck.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Leader Chuck",
              "text": "**Primeape Lv. 29** and **Poliwrath Lv. 31**. Both use **Focus Punch**, the strongest Fighting move. It fails if you hit them first in that turn, so always attack. Primeape has Rock Slide against Flying types, and Double Team makes it hard to hit. Poliwrath uses **Hypnosis** (bring Awakenings) and Surf. **Psychic** and **Flying** moves are strong against both, and Grass and Electric moves against Poliwrath.",
              "after": 2
            },
            {
              "kind": "missable",
              "label": "HM02 Fly",
              "text": "Talk to [[Chuck's wife|marker:MAP_CIANWOOD:curated:20]] in front of the Gym. She gives you **HM02 Fly**. Now you can travel to every city you have visited."
            }
          ]
        },
        {
          "title": "Back to Jasmine",
          "zone": "MAP_OLIVINE_LIGHTHOUSE_LIGHT_ROOM",
          "steps": [
            "Fly to **Olivine City**, take the elevator in the lighthouse and give Jasmine the **SecretPotion**. Amphy shines again, and Jasmine goes back to her Gym.",
            "Mr. Baoba calls: the **Safari Zone** is open now. You reach it through Cliff Edge Gate in the west of Cianwood City. This trip is optional."
          ]
        },
        {
          "title": "Olivine Gym",
          "zone": "MAP_OLIVINE_GYM",
          "steps": [
            "There are no trainers and no puzzles. Walk straight to Jasmine.",
            "You receive the **Mineral Badge** and **TM23 Iron Tail**.",
            "With five Badges, the Marts sell **Ultra Balls**, **Hyper Potions**, **Full Heals** and **Max Repels**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Jasmine",
              "text": "Two **Magnemite Lv. 30** and **Steelix Lv. 35**. The Magnemite use Thunder Wave, Supersonic and Thunderbolt. **Ground** moves do four times the damage and Ground types are immune to their Electric moves. **Steelix** has a very high Defense but a low Sp. Def. **Surf** or a strong Fire move beats it in one or two turns. Watch out for Rock Throw if you use a Fire type, and for Iron Tail after Screech.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "After the League",
              "text": "Later in the game, Jasmine trades you her [[Steelix \"Rusty\"|marker:MAP_OLIVINE_GYM:npc_imp:4]] for any Pokémon. First you need her phone number and a rematch in the Fighting Dojo in Saffron City."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_CIANWOOD_GYM",
          "name": "Leader Chuck"
        },
        {
          "map": "MAP_OLIVINE_GYM",
          "name": "Leader Jasmine"
        }
      ],
      "recommended": [
        {
          "species": "Quagsire",
          "why": "Immune to Electric moves, beats Jasmine alone."
        },
        {
          "species": "Kadabra",
          "why": "Psychic moves beat both of Chuck's Pokémon."
        },
        {
          "species": "Noctowl",
          "why": "Flying and Psychic moves for Chuck."
        }
      ],
      "unlocks": [
        "Storm Badge",
        "HM02 Fly",
        "Fly outside battle",
        "Mineral Badge",
        "TM01 Focus Punch",
        "TM23 Iron Tail"
      ]
    },
    {
      "id": "h20",
      "title": "Route 42, Mt. Mortar & Lake of Rage",
      "summary": "Get HM04 Strength, explore Mt. Mortar if you like, and meet the red Gyarados and Lance at the Lake of Rage.",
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
      "sections": [
        {
          "title": "Route 42",
          "zone": "MAP_ROUTE_42",
          "steps": [
            "Fly to **Ecruteak City** and go east. In front of the cave, a Hiker runs into you and gives you [[HM04 Strength|marker:MAP_ROUTE_42:curated:22]]. You can use it at once.",
            "Surf over the first lake. Cut the tree in the middle: three Apricorn trees grow there, and **Suicune** stands between them. It runs away again, and Eusine follows it.",
            "Take the [[Super Potion|marker:MAP_ROUTE_42:item:6]] in the middle and [[TM65 Shadow Claw|marker:MAP_ROUTE_42:item:8]] in the northwest. The [[Dubious Disc|marker:MAP_ROUTE_42:item:7]] in the north lies on the mountain and needs a later move. A [[Max Potion|marker:MAP_ROUTE_42:hidden:4]] is hidden in the southeast.",
            "**Mareep** and **Flaaffy** live here, in HeartGold also **Mankey** (30%). The trainers have Pokémon up to Lv. 19."
          ]
        },
        {
          "title": "Mt. Mortar",
          "zone": "MAP_MOUNT_MORTAR_1F_BACK",
          "intro": "Optional. The west side is already worth a visit with Surf and Strength.",
          "steps": [
            "From the western entrance, go north into the big cave. The ladder in the northwest leads to a ledge with an [[Ether|marker:MAP_MOUNT_MORTAR_1F_ENTRANCE:item:0]].",
            "Push the boulder in the east and go north: [[Ultra Ball|marker:MAP_MOUNT_MORTAR_1F_BACK:item:7]], [[Max Potion|marker:MAP_MOUNT_MORTAR_1F_BACK:item:4]] and [[Escape Rope|marker:MAP_MOUNT_MORTAR_1F_BACK:item:1]]. A large staircase leads to the [[Nugget|marker:MAP_MOUNT_MORTAR_1F_BACK:item:2]].",
            "Super Nerd Markus (Slowpoke Lv. 19) stands at the shortcut to the entrance. East of the boulder, the second ladder leads to a [[Revive|marker:MAP_MOUNT_MORTAR_1F_ENTRANCE:item:1]].",
            "The rest needs **Waterfall**: [[Iron|marker:MAP_MOUNT_MORTAR_1F_BACK:item:5]], [[Max Revive|marker:MAP_MOUNT_MORTAR_1F_BACK:item:6]], [[Iron Ball|marker:MAP_MOUNT_MORTAR_1F_BACK:item:3]], [[Full Incense|marker:MAP_MOUNT_MORTAR_1F_BACK:item:10]] and [[Protector|marker:MAP_MOUNT_MORTAR_1F_BACK:item:11]]."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Tyrogue (later)",
              "text": "Deep below, on B1F, trains the **Karate King Kiyo** (Hitmonlee and Hitmonchan Lv. 34). When you beat him, he gives you a [[Tyrogue (Lv. 10)|marker:MAP_MOUNT_MORTAR_B1F:curated:8]]. You need Surf, Waterfall and a free place in the team."
            }
          ]
        },
        {
          "title": "Mahogany Town and Route 43",
          "zone": "MAP_ROUTE_43",
          "steps": [
            "The Gym and the way east are blocked. A salesman offers [[RageCandyBars|marker:MAP_MAHOGANY:curated:73]], and the souvenir shop looks suspicious.",
            "**Girafarig** (30%), **Flaaffy**, **Mareep** and at night **Noctowl** and **Venonat** live in the grass. The trainers have Pokémon from Lv. 10 to 24, such as Tiffany's Clefairy and Ron's Nidoking Lv. 20.",
            "Take the [[Max Ether|marker:MAP_ROUTE_43:item:7]]."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "The gate costs ₽1,000",
              "text": "Two men in black stand in the gate on Route 43 and take **₽1,000** each time you go through. Take the path through the tall grass in the **west** instead.",
              "after": 1
            }
          ]
        },
        {
          "title": "Lake of Rage",
          "zone": "MAP_LAKE_OF_RAGE",
          "steps": [
            "Heavy rain has flooded the western forest. Surf to the middle of the lake and save.",
            "You receive a **Red Scale** in any case. On the shore, talk to **Lance**. He asks you for help in Mahogany Town.",
            "Surf to the [[Red Flute|marker:MAP_LAKE_OF_RAGE:item:15]] in the west and the [[Choice Specs|marker:MAP_LAKE_OF_RAGE:item:19]] in the north. They can only be reached while the lake is full.",
            "From the west side of Route 43, a path with small trees leads to the [[Hidden Power house|marker:MAP_LAKE_OF_RAGE_HIDDEN_POWER_HOUSE:curated:49]] (**TM10 Hidden Power**) and to [[TM43 Secret Power|marker:MAP_LAKE_OF_RAGE:item:14]].",
            "Hidden: a [[Full Restore|marker:MAP_LAKE_OF_RAGE:hidden:2]] in the southwest, a [[Rare Candy|marker:MAP_LAKE_OF_RAGE:hidden:3]] in the southeast and a [[Max Potion|marker:MAP_LAKE_OF_RAGE:hidden:4]] in the north."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "The red Gyarados",
              "text": "[[Gyarados (Lv. 30)|marker:MAP_LAKE_OF_RAGE:wild:130:0]] is always **shiny**. Electric moves do four times the damage and can defeat it at once, so use weaker attacks. It learns no healing move, so take your time with Ultra Balls. You can get it only here.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "Wednesdays",
              "text": "After you have stopped the radio signal, the rain ends every **Wednesday** and the water falls. Then [[Wesley|marker:MAP_LAKE_OF_RAGE:curated:76]] stands in the northwest with a **Black Belt**, and other trainers appear."
            }
          ]
        },
        {
          "title": "Two trips worth it",
          "zone": "MAP_ROUTE_30_MR_POKEMON_HOUSE",
          "steps": [
            "Fly to Cherrygrove City and visit **Mr. Pokémon** on Route 30. He trades the Red Scale for the **Exp. Share**.",
            "**Slowpoke Well**, second floor: with Surf and Strength you reach a man who gives you a [[King's Rock|marker:MAP_SLOWPOKE_WELL_B2F:curated:37]]. [[TM18 Rain Dance|marker:MAP_SLOWPOKE_WELL_B2F:item:1]] lies in the northeast."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Gyarados",
          "why": "Shiny, Lv. 30. Strong in every fight from now on."
        },
        {
          "species": "Girafarig",
          "why": "Route 43, 30%. Normal and Psychic type."
        },
        {
          "species": "Mareep",
          "why": "Ampharos at Lv. 30."
        }
      ],
      "unlocks": [
        "HM04 Strength",
        "Shiny Red Gyarados",
        "Exp. Share",
        "TM10 Hidden Power"
      ]
    },
    {
      "id": "h21",
      "title": "Team Rocket HQ (Mahogany Town)",
      "summary": "Search the hidden base under the souvenir shop with Lance, find the passwords and switch off the radio signal.",
      "areas": [
        "MAP_MAHOGANY_SOUVENIR_SHOP",
        "MAP_TEAM_ROCKET_HEADQUARTERS_B1F",
        "MAP_TEAM_ROCKET_HEADQUARTERS_B2F",
        "MAP_TEAM_ROCKET_HEADQUARTERS_B3F"
      ],
      "levelCap": 32,
      "sections": [
        {
          "title": "The entrance",
          "zone": "MAP_MAHOGANY_SOUVENIR_SHOP",
          "steps": [
            "Heal in **Mahogany Town** and enter the souvenir shop in the north. Lance has already found the hidden stairs."
          ]
        },
        {
          "title": "B1F: The cameras",
          "zone": "MAP_TEAM_ROCKET_HEADQUARTERS_B1F",
          "steps": [
            "Go west and through the first door to the south. Beat **Scientist Gregg** (three Magnemite Lv. 20), take the [[Guard Spec.|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B1F:item:9]] and use the **computer**. The cameras are off.",
            "In the east lies a [[Hyper Potion|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B1F:item:8]]. In the south, a corridor leads west to a [[Nugget|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B1F:item:10]]. A [[Revive|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B1F:hidden:1]] is hidden in the east.",
            "Take the stairs in the southwest."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Persian statues",
              "text": "There is a camera in every **Persian statue**. When you walk past one, two Grunts attack (Rattata, Drowzee, Zubat and Grimer from Lv. 16 to 19). This happens at each statue until you switch the system off.",
              "after": 0
            }
          ]
        },
        {
          "title": "B2F: Lance",
          "zone": "MAP_TEAM_ROCKET_HEADQUARTERS_B2F",
          "steps": [
            "**Lance** heals your team. The door to the radio machine opens only for the right **voice**.",
            "Go east, beat two Grunts (Venonat, Golbat Lv. 18) and take the stairs down."
          ]
        },
        {
          "title": "B3F: Two passwords",
          "zone": "MAP_TEAM_ROCKET_HEADQUARTERS_B3F",
          "steps": [
            "Take the [[Full Heal|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B3F:item:15]] in the east. In the eastern room, beat Scientist Ross (two Koffing Lv. 22) and the female Grunt (Ekans, Gloom Lv. 18). First password: **SlowpokeTail**.",
            "In the southwest room, beat Scientist Mitch (Ditto Lv. 24) and the Grunt (Raticate Lv. 19). Second password: **RaticateTail**.",
            "Collect the [[X Special|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B3F:item:13]], the [[Protein|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B3F:item:12]] and [[TM49 Snatch|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B3F:item:14]] in the north. Then climb the stairs in the northeast.",
            "Upstairs, go west past the next Grunt and down again. Silver runs past you.",
            "Before the door, take the stairs in the south to the [[Ultra Ball|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B3F:item:17]].",
            "His **Murkrow** repeats the last password, *Hail Giovanni*. Follow it back to B2F."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Executive Petrel",
              "text": "**Zubat Lv. 22**, **Koffing Lv. 22** and **Raticate Lv. 24**. He pretends to be Giovanni. Psychic moves beat the first two, Fighting moves beat Raticate.",
              "after": 5
            }
          ]
        },
        {
          "title": "The radio machine",
          "zone": "MAP_TEAM_ROCKET_HEADQUARTERS_B2F",
          "steps": [
            "Murkrow opens the door with Petrel's voice. Collect [[TM46 Thief|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B2F:item:15]] in the west. A [[Full Heal|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B2F:hidden:6]] and an [[X Sp. Def|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B2F:hidden:7]] are hidden on this floor.",
            "The machine runs on six **Electrode (Lv. 23)**. Lance takes three, you take the other three: [[first|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B2F:wild:101:0]], [[second|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B2F:wild:101:1]], [[third|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B2F:wild:101:2]].",
            "The signal stops, and Lance gives you [[HM05 Whirlpool|marker:MAP_TEAM_ROCKET_HEADQUARTERS_B2F:curated:23]]. The warp plate upstairs is a shortcut to the exit.",
            "In the gate on Route 43, the guard now gives you [[TM36 Sludge Bomb|marker:MAP_ROUTE_43_GATEHOUSE:curated:48]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Executive Ariana (Double Battle)",
              "text": "Lance and his **Dragonite Lv. 40** help you. Ariana has **Arbok Lv. 25**, **Gloom Lv. 25** and **Murkrow Lv. 27**, the Grunt **Drowzee** and **Grimer**. Psychic moves are good against Arbok, Gloom and Grimer. Gloom uses Sleep Powder.",
              "after": 1
            },
            {
              "kind": "warn",
              "label": "Electrode explode",
              "text": "They may use **Selfdestruct**. Use a Rock, Steel or Ghost type, or throw a ball at once if you want one.",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_TEAM_ROCKET_HEADQUARTERS_B3F",
          "name": "Executive Petrel"
        }
      ],
      "recommended": [
        {
          "species": "Electrode",
          "why": "Lv. 23, very fast."
        },
        {
          "species": "Kadabra",
          "why": "Psychic moves work against almost every Pokémon here."
        }
      ],
      "unlocks": [
        "HM05 Whirlpool",
        "TM46 Thief",
        "TM49 Snatch"
      ]
    },
    {
      "id": "h22",
      "title": "Mahogany Gym: Pryce",
      "summary": "Slide over the ice of the Mahogany Gym and beat Pryce.",
      "areas": [
        "MAP_MAHOGANY_GYM_ROOM_2",
        "MAP_MAHOGANY_GYM_LEADER_ROOM"
      ],
      "levelCap": 34,
      "sections": [
        {
          "title": "Room 1",
          "zone": "MAP_MAHOGANY_GYM_ROOM_2",
          "intro": "Every ice tile makes you slide until you hit a block, a wall or solid ground.",
          "steps": [
            "Slide **north** to the ice block, then **west, north, east, north**."
          ]
        },
        {
          "title": "Room 2",
          "zone": "MAP_MAHOGANY_GYM_ROOM_2",
          "steps": [
            "Stand near Skier Diana (Jynx Lv. 29) and slide **east** to the ice block. Walk around and come back from the same side to slide on to the **north**.",
            "Boarder Patton has two Swinub Lv. 27."
          ]
        },
        {
          "title": "Room 3",
          "zone": "MAP_MAHOGANY_GYM_LEADER_ROOM",
          "steps": [
            "Beat Boarder Deandre (Seel, Dewgong Lv. 26). Slide **east** to the next block, then **north** to Skier Jill (Dewgong Lv. 29).",
            "Slide **east, south, west** to the large ice rock in the southwest corner.",
            "Slide **north, east, north, east, north** to Boarder Gerardo (Shellder, Cloyster Lv. 26, Seel).",
            "Slide **west** and **north**. You stand in front of Pryce.",
            "You receive the **Glacier Badge** and **TM07 Hail**. Now you can use **Whirlpool** outside battle.",
            "In front of the Gym, Professor Elm calls. There are strange programs on the radio: **Team Rocket** is in the Radio Tower of **Goldenrod City**. Fly there.",
            "With seven Badges, the Marts also sell **Max Potions**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Pryce",
              "text": "**Seel Lv. 30**, **Dewgong Lv. 32** and **Piloswine Lv. 34**. Electric and Grass moves beat the first two, Fighting and Rock moves Dewgong. Both use **Rest** to heal, and they attack in their sleep with Snore or Sleep Talk. **Piloswine** is a Ground type, so Electric moves do nothing. Use Fire, Water, Fighting, Steel or Grass moves. In **Hail**, its **Blizzard** never misses: beat it fast.",
              "after": 4
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_MAHOGANY_GYM_LEADER_ROOM",
          "name": "Leader Pryce"
        }
      ],
      "recommended": [
        {
          "species": "Ampharos",
          "why": "Electric moves for Seel and Dewgong."
        },
        {
          "species": "Heracross",
          "why": "Brick Break hits Dewgong and Piloswine hard."
        },
        {
          "species": "Growlithe",
          "why": "Fire moves for Piloswine, resists Ice."
        }
      ],
      "unlocks": [
        "Glacier Badge",
        "TM07 Hail",
        "Whirlpool outside battle"
      ]
    },
    {
      "id": "h23",
      "title": "Goldenrod Radio Tower Takeover",
      "summary": "Free the Radio Tower in Goldenrod City: a disguise, the real Director and four Rocket Executives.",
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
      "sections": [
        {
          "title": "The disguise",
          "zone": "MAP_GOLDENROD_TUNNEL_B1F",
          "steps": [
            "Grunts stand all over the city, and the tower is guarded. Heal and buy medicine for poison.",
            "Go into the **Goldenrod Tunnel**, to the photo studio at the northern end. The man there dresses you up in a **Rocket uniform**.",
            "In the tower, the guard lets you pass. Then **Silver** comes in and tells everybody who you are. The Grunt attacks (two Raticate Lv. 24)."
          ]
        },
        {
          "title": "The west side of the tower",
          "zone": "MAP_GOLDENROD_RADIO_TOWER_2F",
          "steps": [
            "2F: four Grunts (Rattata, Arbok, Zubat, Muk from Lv. 21 to 26). Take the stairs in the west.",
            "3F: two Grunts and Scientist Garett (three Magnemite Lv. 27). The shutter in the east needs a **Card Key**, so go up in the west.",
            "4F: a Grunt (Zubat, Golbat, Grimer) and Scientist Trenton (Porygon Lv. 30).",
            "He gives you the **Basement Key**. The real Director is locked up below the city."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Executive Petrel",
              "text": "He is disguised as the Director. **Five Koffing Lv. 30** and a **Weezing Lv. 32**. Most of them know **Selfdestruct** or Explosion. **Psychic** moves beat them before that. Ghost types take no damage from the explosion, Rock and Steel types only half.",
              "after": 3
            }
          ]
        },
        {
          "title": "The tunnel",
          "zone": "MAP_GOLDENROD_TUNNEL_B2F",
          "steps": [
            "Heal. In the side corridor of the tunnel you meet another **Kimono Girl**. Open the locked door and go down.",
            "Two Grunts follow (Muk, Koffing). Take the [[Full Heal|marker:MAP_GOLDENROD_TUNNEL_B2F:item:35]] in the west and the [[Smoke Ball|marker:MAP_GOLDENROD_TUNNEL_B2F:item:36]] in the southwest corner.",
            "Beat the Burglars Orson and Duncan if you like, and the female Grunt (two Gloom Lv. 25) in front of the double door."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival Silver",
              "text": "**Golbat Lv. 32**, **Haunter Lv. 32**, **Magnemite Lv. 30**, **Sneasel Lv. 34** and his starter at **Lv. 34**. If you chose Cyndaquil, his team is two levels lower, but **Feraligatr** is already fully evolved. Fighting moves do four times the damage to Sneasel, Ground moves to Magnemite.",
              "after": 1
            },
            {
              "kind": "puzzle",
              "label": "The shutters",
              "text": "Three switches on the wall open and close the shutters in the south. Press **blue** (left), then **green** (middle), then **red** (right). If you made a mistake, leave the room and come back: everything is reset.",
              "after": 2
            }
          ]
        },
        {
          "title": "The warehouse",
          "zone": "MAP_GOLDENROD_TUNNEL_WAREHOUSE",
          "steps": [
            "Take the [[Ultra Ball|marker:MAP_GOLDENROD_TUNNEL_WAREHOUSE:item:6]] in the north and the [[Max Ether|marker:MAP_GOLDENROD_TUNNEL_WAREHOUSE:item:5]] in the southeast.",
            "Beat the third Grunt, take [[TM82 Sleep Talk|marker:MAP_GOLDENROD_TUNNEL_WAREHOUSE:item:4]] and talk to the **Director**. He gives you the **Card Key**.",
            "A [[Max Potion|marker:MAP_GOLDENROD_TUNNEL_WAREHOUSE:hidden:0]] and a [[Revive|marker:MAP_GOLDENROD_TUNNEL_WAREHOUSE:hidden:1]] are hidden here. The elevator of the Department Store is the fastest way out."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Amulet Coin",
              "text": "After the second Grunt in the northeast, take the stairs up. They lead to a closed part of the Department Store basement with the [[Amulet Coin|marker:MAP_GOLDENROD_DEPARTMENT_STORE_BASEMENT:item:18]]. The Pokémon that holds it doubles your prize money.",
              "after": 1
            }
          ]
        },
        {
          "title": "The east side of the tower",
          "zone": "MAP_GOLDENROD_RADIO_TOWER_4F",
          "steps": [
            "Heal. Use the Card Key on 3F, beat the Grunt (Raticate, Koffing) and go up.",
            "Take the [[Ultra Ball|marker:MAP_GOLDENROD_RADIO_TOWER_4F:item:8]] in the corner. On 5F, Ariana is waiting.",
            "The elevator brings you to the Observation Deck."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Executive Proton",
              "text": "**Golbat Lv. 28** and **Weezing Lv. 33**. Psychic moves beat both.",
              "after": 1
            },
            {
              "kind": "boss",
              "label": "Executive Ariana",
              "text": "**Arbok**, **Vileplume** and **Murkrow**, all **Lv. 32**. Psychic for Arbok and Vileplume, Electric, Ice or Rock for Murkrow. Vileplume uses Sleep Powder.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Executive Archer",
              "text": "**Houndour Lv. 35**, **Koffing Lv. 35** and **Houndoom Lv. 38**. **Water**, **Ground** and **Rock** moves beat the dogs. Do not use Psychic types against them: Dark types are immune to Psychic, and Bite and Faint Attack hurt."
            }
          ]
        },
        {
          "title": "The reward",
          "zone": "MAP_GOLDENROD_RADIO_TOWER_OBSERVATION_DECK",
          "steps": [
            "Team Rocket gives up. The Director gives you the **Rainbow Wing** in HeartGold or the **Silver Wing** in SoulSilver. You will need it for a Legendary Pokémon.",
            "On 2F, [[Buena|marker:MAP_GOLDENROD_RADIO_TOWER_2F:npc_imp:33]] is back with her radio game.",
            "Fly to **Mahogany Town**. The way to the east is open."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Two more gifts",
              "text": "On 4F, DJ Mary gives you [[BrightPowder|marker:MAP_GOLDENROD_RADIO_TOWER_4F:curated:51]]. The girl on 3F gives you [[TM11 Sunny Day|marker:MAP_GOLDENROD_RADIO_TOWER_3F:curated:50]].",
              "after": 1
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_GOLDENROD_RADIO_TOWER_5F",
          "name": "Executive Petrel"
        },
        {
          "map": "MAP_GOLDENROD_TUNNEL_B2F",
          "name": "Rival Silver"
        },
        {
          "map": "MAP_GOLDENROD_RADIO_TOWER_4F",
          "name": "Executive Proton"
        },
        {
          "map": "MAP_GOLDENROD_RADIO_TOWER_5F",
          "name": "Executive Ariana"
        },
        {
          "map": "MAP_GOLDENROD_RADIO_TOWER_OBSERVATION_DECK",
          "name": "Executive Archer"
        }
      ],
      "recommended": [
        {
          "species": "Kadabra",
          "why": "Psychic moves for the Koffing, Arbok and Golbat."
        },
        {
          "species": "Gyarados",
          "why": "Water moves for Archer's dogs, resists most attacks."
        },
        {
          "species": "Quagsire",
          "why": "Water and Ground moves against Magnemite and Houndoom."
        }
      ],
      "unlocks": [
        "Amulet Coin",
        "Rainbow Wing (HG) / Silver Wing (SS)",
        "TM11 Sunny Day"
      ]
    },
    {
      "id": "h24",
      "title": "Route 44 & Ice Path",
      "summary": "Walk along the ponds of Route 44 and cross the Ice Path, with its sliding floors and four boulders, to Blackthorn City.",
      "areas": [
        "MAP_ROUTE_44",
        "MAP_ICE_PATH_1F",
        "MAP_ICE_PATH_B1F",
        "MAP_ICE_PATH_B2F",
        "MAP_ICE_PATH_B3F"
      ],
      "levelCap": 36,
      "sections": [
        {
          "title": "Route 44",
          "zone": "MAP_ROUTE_44",
          "steps": [
            "The way east of **Mahogany Town** is free. **Tangela** (30%), **Weepinbell**, **Bellsprout** and **Lickitung** (15%) live in the grass.",
            "Seven trainers have Pokémon from Lv. 26 to 30. The strongest are Psychic Phil (Kadabra Lv. 29), Ace Trainers Allen (Charmeleon, Magnemite) and Cybil (Mareep, Bellossom) and Poké Maniac Zach (Rhyhorn Lv. 30).",
            "Take the [[Max Repel|marker:MAP_ROUTE_44:item:8]] in the west, the [[Max Revive|marker:MAP_ROUTE_44:item:9]] in the middle and the [[Ultra Ball|marker:MAP_ROUTE_44:item:10]] in the north. An [[Elixir|marker:MAP_ROUTE_44:hidden:2]] is hidden in the northeast.",
            "Fishing with the Good Rod brings **Remoraid**."
          ]
        },
        {
          "title": "Ice Path 1F",
          "zone": "MAP_ICE_PATH_1F",
          "intro": "You need Strength. Zubat and Golbat are everywhere, so a few Repels help. SoulSilver players also meet Delibird.",
          "steps": [
            "Slide over the first ice in the northeast. Go on to the second in the northwest. Use the rocks to stop or change direction.",
            "Walk back over the ridge. A man tells you that he lost the HM, but you may keep it. Take the ladder in the northeast.",
            "Hidden on this floor: a [[Max Potion|marker:MAP_ICE_PATH_1F:hidden:0]] in the northwest and an [[Ice Heal|marker:MAP_ICE_PATH_1F:hidden:1]] in the northeast."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "HM07 Waterfall",
              "text": "Behind the stairs is a third ice field. Enter it at the **northern** of the two places on the west side: this way is shorter. [[HM07 Waterfall|marker:MAP_ICE_PATH_1F:item:0]] lies at the eastern edge. You need it to reach the League.",
              "after": 1
            }
          ]
        },
        {
          "title": "B1F: Four boulders",
          "zone": "MAP_ICE_PATH_B1F",
          "steps": [
            "Climb down the ladder in the northeast. A [[Revive|marker:MAP_ICE_PATH_B1F:hidden:0]] is hidden in the south."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Every boulder in its own hole",
              "text": "**1.** In the southwest are two boulders. Push the southern one into the **southwest** hole. **2.** Push the other one north, next to the single stone pillar, and leave it there. **3.** Push the boulder in the southeast into the **southeast** hole. **4.** Push the northern boulder into the hole in the **north**. **5.** Go back west and push the second one into the **northwest** hole. If a boulder is stuck, leave the floor and come back.",
              "after": 0
            }
          ]
        },
        {
          "title": "B2F and B3F",
          "zone": "MAP_ICE_PATH_B2F",
          "steps": [
            "The boulders now lie on the ice and stop you. Start in the northeast corner, slide **west** to the first boulder and go on **clockwise** until you stand in the middle.",
            "Take the [[Full Heal|marker:MAP_ICE_PATH_B2F:item:5]] there and the [[Max Potion|marker:MAP_ICE_PATH_B2F:item:6]] nearby. [[Carbos|marker:MAP_ICE_PATH_B2F:hidden:0]] are hidden in the south. Climb down.",
            "On B3F, break the rock or walk around from the east to get the [[NeverMeltIce|marker:MAP_ICE_PATH_B3F:item:1]]. Take the ladder in the east.",
            "On the eastern part of B2F, [[TM72 Avalanche|marker:MAP_ICE_PATH_B2F:item:4]] lies in the southeast. Stand at the edge of the ice, five steps from the east wall, and slide **south**, then **east**."
          ]
        },
        {
          "title": "The last part",
          "zone": "MAP_ICE_PATH_1F",
          "steps": [
            "Back on B1F, push the boulder one step **south**. It stops you next to the [[Iron|marker:MAP_ICE_PATH_B1F:item:5]]. Take the ladder in the west.",
            "Take the [[Protein|marker:MAP_ICE_PATH_1F:item:3]] in the north. A **Kimono Girl** is stuck on the ice.",
            "Slide south from where she stood to reach the exit to **Blackthorn City**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Reach the Kimono Girl",
              "text": "In the north is a gap two steps wide. Start on its **east** side and slide **south, west, south, east**. Give her a push. From her place, slide **west, north, east, south, east, south** to the [[PP Up|marker:MAP_ICE_PATH_1F:item:4]].",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Swinub",
          "why": "Ice Path, 40%. As Mamoswine a great help against Dragons: use the Move Relearner in the next city for AncientPower."
        },
        {
          "species": "Jynx",
          "why": "Ice Path, 5 to 10%. Ice and Psychic moves."
        },
        {
          "species": "Tangela",
          "why": "Route 44, 30%."
        }
      ],
      "unlocks": [
        "HM07 Waterfall",
        "TM72 Avalanche",
        "NeverMeltIce"
      ]
    },
    {
      "id": "h25",
      "title": "Blackthorn City, Clair & Dragon's Den",
      "summary": "Cross the lava of the Blackthorn Gym, beat Clair and prove yourself in the Dragon's Den.",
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
      "sections": [
        {
          "title": "Blackthorn City",
          "zone": "MAP_BLACKTHORN",
          "steps": [
            "In the [[southern house|marker:MAP_BLACKTHORN_MOVE_TUTOR_HOUSE:npc_imp:10]], the **Move Deleter** removes any move, even an HM.",
            "In the same house, a man teaches your Pokémon [[forgotten moves|marker:MAP_BLACKTHORN_MOVE_TUTOR_HOUSE:npc_imp:11]] for a **Heart Scale**. An old woman teaches [[Draco Meteor|marker:MAP_BLACKTHORN_MOVE_TUTOR_HOUSE:npc_imp:12]] to a Dragon type that loves you, and an old man teaches the [[strongest move|marker:MAP_BLACKTHORN_MOVE_TUTOR_HOUSE:npc_imp:13]] of its type to a starter in its last form.",
            "In the east, Ayana trades a [[Dodrio \"Doris\"|marker:MAP_BLACKTHORN_EAST_HOUSE:npc_imp:3]] for a female **Dragonair**. A [[woman|marker:MAP_BLACKTHORN_EAST_HOUSE:npc_imp:23]] next to her checks the training of your Pokémon.",
            "On Saturdays, [[Santos|marker:MAP_BLACKTHORN:curated:79]] gives you **Soft Sand**."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Mamoswine",
              "text": "Let the man teach **AncientPower** to a Piloswine (from Swinub at Lv. 33). It evolves at the next level."
            }
          ]
        },
        {
          "title": "Blackthorn Gym",
          "zone": "MAP_BLACKTHORN_GYM",
          "intro": "The floor is unstable, so your partner Pokémon has to go back into its ball.",
          "steps": [
            "The trainers have Pokémon from Lv. 35 to 38: Paulo (Dratini, Seadra), Lola (Dratini, Dragonair), Cody (Horsea, Seadra), Fran (Seadra) and Mike (Dragonair).",
            "Clair does not give you the Badge. First you have to pass a test in the **Dragon's Den**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The stone platforms",
              "text": "There are three moving platforms on the lava. The **arrow buttons** move a platform forward and back, the **blue button** turns it. The platforms have the form of a bridge: turn them until both ends touch solid ground. A turn is not possible when something is in the way, so move first.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Leader Clair",
              "text": "**Gyarados Lv. 38**, two **Dragonair Lv. 38** and **Kingdra Lv. 41**. Electric moves do four times the damage to Gyarados. **Ice** moves beat the Dragonair, which know Thunder Wave and Fire Blast or Aqua Tail. **Kingdra** is Water/Dragon, so only **Dragon** moves are strong against it. SmokeScreen makes you miss, Hydro Pump and **Hyper Beam** hit hard. After Hyper Beam it must rest for a turn: heal or attack then. Bring Parlyz Heals.",
              "after": 1
            }
          ]
        },
        {
          "title": "Dragon's Den",
          "zone": "MAP_DRAGONS_DEN",
          "steps": [
            "Surf over the lake behind the Gym. You need **Whirlpool**.",
            "Beat Ace Trainer Kobe (Dragonair Lv. 37) and take the [[Calcium|marker:MAP_DRAGONS_DEN:item:7]]. Surf to the southwest for the [[Max Elixir|marker:MAP_DRAGONS_DEN:item:8]], then clear the whirlpool.",
            "The stairs in the east lead to the [[Dragon Fang|marker:MAP_DRAGONS_DEN:item:5]]. Ace Trainer Piper and the twins Clea and Gil have Dragon types up to Lv. 35.",
            "Hidden: a [[Revive|marker:MAP_DRAGONS_DEN:hidden:0]] in the northwest, a [[Max Elixir|marker:MAP_DRAGONS_DEN:hidden:1]] in the south and a [[Max Potion|marker:MAP_DRAGONS_DEN:hidden:2]] in the west.",
            "Clair gives you the **Rising Badge**. All Pokémon obey you now, and you can use **Waterfall**. Outside the shrine, she adds **TM59 Dragon Pulse**.",
            "Professor Elm calls. He has something for you."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The Elder's questions",
              "text": "**1.** What are Pokémon to you? *Ally* or *Friend*. **2.** What helps you to win? *Strategy* or *Training*. **3.** Whom do you want to battle? *Strong* or *Anyone*. **4.** What is most important for raising Pokémon? *Love* or *Knowledge*. **5.** Strong or weak Pokémon? *Both*. The wrong answers are Junior, Cheating, Weak, Violence and Strength.",
              "after": 4
            },
            {
              "kind": "missable",
              "label": "Dratini with ExtremeSpeed",
              "text": "Go back into the shrine with a free place in your team. The Elder gives you a [[Dratini (Lv. 15)|marker:MAP_DRAGONS_DEN_SHRINE:curated:7]]. If you gave every right answer at the first try, it knows **ExtremeSpeed**. No other Dratini learns this move.",
              "after": 5
            }
          ]
        },
        {
          "title": "Route 45",
          "zone": "MAP_ROUTE_45",
          "intro": "A side trip to the south. Because of the ledges you cannot walk back up.",
          "steps": [
            "**Gligar** and **Phanpy** (HeartGold), **Teddiursa** and **Skarmory** (SoulSilver) live here next to Geodude and Graveler. The trainers have Pokémon up to Lv. 30.",
            "On the way down you can take only some of the items: [[Elixir|marker:MAP_ROUTE_45:item:8]], [[Max Potion|marker:MAP_ROUTE_45:item:9]], [[Full Heal|marker:MAP_ROUTE_45:item:10]], [[Nugget|marker:MAP_ROUTE_45:item:11]] and [[Revive|marker:MAP_ROUTE_45:item:12]]. Hidden are a [[PP Up|marker:MAP_ROUTE_45:hidden:1]] in the west and a [[PP Max|marker:MAP_ROUTE_45:hidden:3]] in the southwest.",
            "[[TM54 False Swipe|marker:MAP_DARK_CAVE_ROUTE_45_SIDE:item:1]] and a [[Revive|marker:MAP_DARK_CAVE_ROUTE_45_SIDE:item:2]] lie in the eastern **Dark Cave**, whose entrance is at the northern end. **Wobbuffet** (15%) lives there.",
            "A man in the northwest of the cave gives you [[BlackGlasses|marker:MAP_DARK_CAVE_ROUTE_45_SIDE:curated:38]] for keeping quiet. Hidden are a [[Max Revive|marker:MAP_DARK_CAVE_ROUTE_45_SIDE:hidden:0]], a [[Hyper Potion|marker:MAP_DARK_CAVE_ROUTE_45_SIDE:hidden:1]] and an [[Elixir|marker:MAP_DARK_CAVE_ROUTE_45_SIDE:hidden:2]].",
            "Route 46 with an [[X Speed|marker:MAP_ROUTE_46:item:5]] leads back to Route 29."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_BLACKTHORN_GYM",
          "name": "Leader Clair"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Ice moves for the Dragonair, resists Kingdra's Water moves."
        },
        {
          "species": "Ampharos",
          "why": "Electric moves for Gyarados."
        },
        {
          "species": "Dratini",
          "why": "A gift with ExtremeSpeed."
        }
      ],
      "unlocks": [
        "Rising Badge",
        "TM59 Dragon Pulse",
        "Waterfall outside battle",
        "ExtremeSpeed Dratini"
      ]
    },
    {
      "id": "h26",
      "title": "Kimono Girls & Ho-Oh / Lugia",
      "summary": "Get the Master Ball, win against five Kimono Girls in a row and catch Ho-Oh (HeartGold) or Lugia (SoulSilver).",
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
      "sections": [
        {
          "title": "The Master Ball",
          "zone": "MAP_NEW_BARK_ELMS_LAB_1F",
          "steps": [
            "Visit **Professor Elm** in New Bark Town. For your eight Badges he gives you a **Master Ball**. He also says that the Kimono Girls are looking for you."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Where to use it",
              "text": "There is only one Master Ball in the story. **Raikou** and **Entei**, which always run away, are a good choice. Ho-Oh and Lugia stay in the battle, and you can save in front of them."
            }
          ]
        },
        {
          "title": "The Kimono Girls",
          "zone": "MAP_ECRUTEAK_DANCE_THEATER",
          "steps": [
            "Heal and save in **Ecruteak City**. Silver has just lost here.",
            "You receive the **Clear Bell** in HeartGold or the **Tidal Bell** in SoulSilver."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Five battles without a break",
              "text": "[[Zuki|marker:MAP_ECRUTEAK_DANCE_THEATER:boss:162]]: **Umbreon** (Fighting, Bug). [[Naoko|marker:MAP_ECRUTEAK_DANCE_THEATER:boss:160]]: **Espeon** (Dark, Ghost, Bug). [[Miki|marker:MAP_ECRUTEAK_DANCE_THEATER:boss:164]]: **Flareon** (Water, Ground, Rock). [[Sayo|marker:MAP_ECRUTEAK_DANCE_THEATER:boss:161]]: **Jolteon** (Ground). [[Kuni|marker:MAP_ECRUTEAK_DANCE_THEATER:boss:163]]: **Vaporeon** (Electric, Grass). All are **Lv. 38**. Your team is not healed between the battles, so use items in the last turns of a battle you are winning. A Ground type and a Water type do most of the work.",
              "after": 1
            }
          ]
        },
        {
          "title": "HeartGold: The Bell Tower",
          "zone": "MAP_BELLCHIME_TOWER",
          "intro": "SoulSilver players go to the Whirl Islands first. They can climb this tower after the League.",
          "steps": [
            "Walk over the Bellchime Trail. Mushrooms are hidden under the leaves: a Big Mushroom in the [[south|marker:MAP_BELLCHIME_TOWER:hidden:1]] and in the [[middle|marker:MAP_BELLCHIME_TOWER:hidden:3]], and TinyMushrooms [[here|marker:MAP_BELLCHIME_TOWER:hidden:0]], [[here|marker:MAP_BELLCHIME_TOWER:hidden:2]] and [[here|marker:MAP_BELLCHIME_TOWER:hidden:4]].",
            "On 1F, the Rainbow Wing begins to float, and the monk lets you go up.",
            "Items on the way: [[Full Heal|marker:MAP_BELL_TOWER_3F:item:0]] (3F), [[Ultra Ball|marker:MAP_BELL_TOWER_4F:item:1]], [[PP Up|marker:MAP_BELL_TOWER_4F:item:2]] and [[Escape Rope|marker:MAP_BELL_TOWER_4F:item:0]] (4F), [[Rare Candy|marker:MAP_BELL_TOWER_5F:item:0]] (5F), [[Max Potion|marker:MAP_BELL_TOWER_6F:item:0]] and [[Full Heal|marker:MAP_BELL_TOWER_6F:item:1]] (6F). Hidden are a [[Max Potion|marker:MAP_BELL_TOWER_3F:hidden:0]] on 3F and a [[Full Restore|marker:MAP_BELL_TOWER_5F:hidden:0]] on 5F."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The ramps from 3F to 6F",
              "text": "You can jump over a ramp only in one direction. **3F:** walk in a large S to the stairs in the northeast. **4F:** go south over the first ramp, collect the items and take the stairs in the northwest. **5F:** jump the two ramps in the north, then go south past the middle pillar to the stairs in the southeast. **4F:** walk to the southwest, pass the pillar again and climb the ladder in the northwest. **5F:** jump east over two ramps, south over one and west over the next. Then go south and take the eastern path to the ladder in the south. **6F:** go counterclockwise to the northwest corner and south over two ramps to the stairs in the west.",
              "after": 2
            },
            {
              "kind": "puzzle",
              "label": "The warp panels from 7F to 9F",
              "text": "For the items: take the **northern** panel on 7F and the next one to the east side of 9F. There, the right panel leads to a [[Max Elixir|marker:MAP_BELL_TOWER_8F:item:1]], the left one to a [[Nugget|marker:MAP_BELL_TOWER_8F:item:2]]. The way to the top: on 7F, go to the northeast corner ([[Max Revive|marker:MAP_BELL_TOWER_7F:item:0]]) and take the **southern** panel. On 8F, take the **southern** panel. On 9F, take the [[HP Up|marker:MAP_BELL_TOWER_9F:item:0]] and the **western** panel. On 8F, take the [[Full Restore|marker:MAP_BELL_TOWER_8F:item:0]] and the panel in the **north**. You are in the middle of 9F, at the ladder. [[Carbos|marker:MAP_BELL_TOWER_8F:hidden:0]] are hidden on 8F."
            },
            {
              "kind": "boss",
              "label": "Ho-Oh Lv. 45",
              "text": "[[Ho-Oh|marker:MAP_BELL_TOWER_ROOF:curated:9]] waits on the roof. It is Fire/Flying, so Electric and Water moves do a lot of damage, and Rock moves even four times. Use weak attacks, then sleep or paralysis. It knows Sacred Fire, Fire Blast and Extrasensory. Use Ultra Balls, and **Dusk Balls** at night."
            }
          ]
        },
        {
          "title": "SoulSilver: The Whirl Islands",
          "zone": "MAP_WHIRL_ISLANDS_1F",
          "intro": "HeartGold players climb the Bell Tower first. They can come here after the League.",
          "steps": [
            "Surf over Route 41 to the island in the **northeast** and clear the whirlpool. **Flash** helps in the dark.",
            "The short way: on 1F, jump the first ledge, go on east and jump the **northern** one of the next two. The ladder in the northeast corner leads down to the guard on B2F.",
            "The items lie in other parts. From the **northwest** island: [[Carbos|marker:MAP_WHIRL_ISLANDS_B1F:item:2]] and [[Full Restore|marker:MAP_WHIRL_ISLANDS_B1F:item:3]] in the west of B1F, a [[Max Elixir|marker:MAP_WHIRL_ISLANDS_B2F:item:3]] and a [[Full Restore|marker:MAP_WHIRL_ISLANDS_B2F:item:2]] below the southeastern ladder, a [[Nugget|marker:MAP_WHIRL_ISLANDS_B1F:item:4]], an [[Ultra Ball|marker:MAP_WHIRL_ISLANDS_1F:item:1]] and an [[Escape Rope|marker:MAP_WHIRL_ISLANDS_B1F:item:1]].",
            "From the **southwest** island, surf east to an [[Ultra Ball|marker:MAP_WHIRL_ISLANDS_1F:item:0]]. The ladder there leads to the [[Calcium|marker:MAP_WHIRL_ISLANDS_B1F:item:5]].",
            "Hidden: a [[Rare Candy|marker:MAP_WHIRL_ISLANDS_1F:hidden:0]] on 1F, an [[Ultra Ball|marker:MAP_WHIRL_ISLANDS_B1F:hidden:0]], a [[Super Repel|marker:MAP_WHIRL_ISLANDS_B1F:hidden:1]], a [[Pearl|marker:MAP_WHIRL_ISLANDS_B1F:hidden:2]] and a [[Revive|marker:MAP_WHIRL_ISLANDS_B1F:hidden:3]] on B1F, a [[Full Restore|marker:MAP_WHIRL_ISLANDS_B2F:hidden:0]] on B2F.",
            "On B2F, take the [[Max Revive|marker:MAP_WHIRL_ISLANDS_B2F:item:1]] in the west and talk to the man at the cliff. The Silver Wing begins to float, and he lets you pass.",
            "The first opening leads to a [[Rare Candy|marker:MAP_WHIRL_ISLANDS_B3F:item:0]], the lower one to the waterfall. Surf to the Pokémon."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Lugia Lv. 45",
              "text": "[[Lugia|marker:MAP_WHIRL_ISLANDS_B3F_LUGIA_CAVE:curated:10]] is Psychic/Flying. Electric, Ice, Rock, Ghost and Dark moves are strong. It knows Aeroblast, Hydro Pump and Extrasensory. In the dark cave, **Dusk Balls** are the best choice at any time of the day."
            },
            {
              "kind": "tip",
              "label": "If you defeat it",
              "text": "Save first. If you beat it by accident and go on, it comes back after you have won against the Pokémon League."
            }
          ]
        },
        {
          "title": "Mt. Mortar with Waterfall",
          "zone": "MAP_MOUNT_MORTAR_2F",
          "steps": [
            "You can reach every part of the cave now. On 2F lie a [[Rare Candy|marker:MAP_MOUNT_MORTAR_2F:item:0]], a [[Max Potion|marker:MAP_MOUNT_MORTAR_2F:item:1]], [[TM40 Aerial Ace|marker:MAP_MOUNT_MORTAR_2F:item:2]], an [[Elixir|marker:MAP_MOUNT_MORTAR_2F:item:3]], a [[Dragon Scale|marker:MAP_MOUNT_MORTAR_2F:item:4]] and an [[Escape Rope|marker:MAP_MOUNT_MORTAR_2F:item:5]]. Super Nerd Hugh has a Seadra Lv. 39.",
            "Hidden on 2F: a [[Full Restore|marker:MAP_MOUNT_MORTAR_2F:hidden:0]], an [[HP Up|marker:MAP_MOUNT_MORTAR_2F:hidden:1]], a [[Hyper Potion|marker:MAP_MOUNT_MORTAR_2F:hidden:2]] and a [[Full Heal|marker:MAP_MOUNT_MORTAR_2F:hidden:3]].",
            "Go down to **Kiyo** on B1F for the [[Tyrogue|marker:MAP_MOUNT_MORTAR_B1F:curated:8]]."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ECRUTEAK_DANCE_THEATER",
          "name": "Kimono Girl Zuki"
        },
        {
          "map": "MAP_ECRUTEAK_DANCE_THEATER",
          "name": "Kimono Girl Naoko"
        },
        {
          "map": "MAP_ECRUTEAK_DANCE_THEATER",
          "name": "Kimono Girl Miki"
        },
        {
          "map": "MAP_ECRUTEAK_DANCE_THEATER",
          "name": "Kimono Girl Sayo"
        },
        {
          "map": "MAP_ECRUTEAK_DANCE_THEATER",
          "name": "Kimono Girl Kuni"
        }
      ],
      "recommended": [
        {
          "species": "Ho-Oh",
          "why": "HeartGold, Lv. 45."
        },
        {
          "species": "Lugia",
          "why": "SoulSilver, Lv. 45."
        },
        {
          "species": "Quagsire",
          "why": "Beats Flareon and Jolteon, immune to Electric moves."
        }
      ],
      "unlocks": [
        "Master Ball",
        "Clear Bell / Tidal Bell",
        "Ho-Oh (HG) / Lugia (SS)"
      ]
    },
    {
      "id": "h27",
      "title": "Routes 27–26, Tohjo Falls & Victory Road",
      "summary": "Surf from New Bark Town into Kanto, climb the Tohjo Falls and cross Victory Road to the Pokémon League.",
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
      "sections": [
        {
          "title": "Route 27",
          "zone": "MAP_ROUTE_27",
          "steps": [
            "You need **Surf, Waterfall, Whirlpool and Strength**. Surf east from **New Bark Town**.",
            "Ace Trainers Megan (Venusaur Lv. 32), Blake and Reena, Psychic Eli and Bird Keeper Jose (Farfetch'd Lv. 40) stand on the way.",
            "Doduo and Raticate are common, at night **Quagsire**. HeartGold has **Sandslash**, SoulSilver **Arbok**.",
            "In the house in front of the falls, an old woman gives you [[TM37 Sandstorm|marker:MAP_ROUTE_27_HOUSE:curated:67]] if your first Pokémon likes you.",
            "Behind the whirlpool in the south lie [[TM02 Dragon Claw|marker:MAP_ROUTE_27:item:8]] and a [[Rare Candy|marker:MAP_ROUTE_27:item:7]]. The [[Destiny Knot|marker:MAP_ROUTE_27:item:9]] lies in the northeast. A [[Revive|marker:MAP_ROUTE_27:hidden:1]], a [[Big Mushroom|marker:MAP_ROUTE_27:hidden:2]] and a [[Nugget|marker:MAP_ROUTE_27:hidden:3]] are hidden in the east."
          ]
        },
        {
          "title": "Tohjo Falls",
          "zone": "MAP_TOHJO_FALLS",
          "steps": [
            "Climb the first waterfall, take the [[Moon Stone|marker:MAP_TOHJO_FALLS:item:1]] in the middle and swim down the second one."
          ]
        },
        {
          "title": "Route 26",
          "zone": "MAP_ROUTE_26",
          "steps": [
            "**Ponyta** (20%) lives in the grass. The trainers have Pokémon from Lv. 30 to 36, among them Joyce (Pikachu, Blastoise Lv. 36), Vernon (Espeon Lv. 36) and Jamie (Rapidash Lv. 36).",
            "In the [[house on the eastern road|marker:MAP_ROUTE_26_NORTH_HOUSE:npc_imp:42]], a woman heals your team for free. You can come back as often as you like.",
            "The house in the southwest belongs to the seven siblings of the week. A note tells you where each of them stands.",
            "Take the [[Max Elixir|marker:MAP_ROUTE_26:item:6]] in the north. A [[TinyMushroom|marker:MAP_ROUTE_26:hidden:2]] is hidden in the northeast.",
            "In the gate, a guard checks your eight Badges. Go through the northern door."
          ]
        },
        {
          "title": "Victory Road",
          "zone": "MAP_VICTORY_ROAD_1F",
          "intro": "Only one trainer waits here, but he is strong. Golbat, Graveler, Onix and Rhyhorn live in the cave, in HeartGold also Donphan, in SoulSilver Ursaring.",
          "steps": [
            "**1F:** Push the boulder one step north. Go down in the southwest and east to the [[Potion|marker:MAP_VICTORY_ROAD_1F:item:2]]. Climb the next stairs, cross the bridge, go down in the west and under the bridge to the [[Full Heal|marker:MAP_VICTORY_ROAD_1F:item:1]]. Behind the narrow path with boulders, push the southern one for the [[Max Revive|marker:MAP_VICTORY_ROAD_1F:item:0]]. The ladder is in the northwest. A [[Full Heal|marker:MAP_VICTORY_ROAD_1F:hidden:0]] and a [[Max Potion|marker:MAP_VICTORY_ROAD_1F:hidden:1]] are hidden.",
            "**2F:** Push the boulder at the stairs one step **west** for the [[Full Restore|marker:MAP_VICTORY_ROAD_2F:item:2]]. Push it back **east** to go on. Take the ladder in the northeast.",
            "**3F:** Go south past the first hole. Climb the ridge in the west for the [[Ultra Ball|marker:MAP_VICTORY_ROAD_3F:item:1]].",
            "Hidden on 2F: a [[Max Revive|marker:MAP_VICTORY_ROAD_2F:hidden:0]], a [[PP Up|marker:MAP_VICTORY_ROAD_2F:hidden:1]] and an [[Ultra Ball|marker:MAP_VICTORY_ROAD_2F:hidden:2]].",
            "Jump the ledge in the east of 3F and go north past the hole to the [[Rare Candy|marker:MAP_VICTORY_ROAD_3F:item:3]]. Go south over the second ledge and break the rock for [[TM79 Dark Pulse|marker:MAP_VICTORY_ROAD_3F:item:2]]. A [[Hyper Potion|marker:MAP_VICTORY_ROAD_3F:hidden:0]] and a [[Zinc|marker:MAP_VICTORY_ROAD_3F:hidden:1]] are hidden.",
            "Heal your team. The exit is in the north.",
            "Go out to the **Indigo Plateau**. You can fly here from now on."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM26 Earthquake",
              "text": "In the southwest of 3F are two holes. Jump down the **northern** one. Follow the tunnel north and jump down the next hole. West of the stairs lies [[TM26 Earthquake|marker:MAP_VICTORY_ROAD_2F:item:0]]. The ladder brings you back to 3F. The [[HP Up|marker:MAP_VICTORY_ROAD_2F:item:1]] also lies on 2F.",
              "after": 3
            },
            {
              "kind": "boss",
              "label": "Rival Silver",
              "text": "**Sneasel Lv. 36**, **Golbat Lv. 38**, **Magneton**, **Haunter** and **Kadabra Lv. 37** and his starter at **Lv. 40**. **Fighting** for Sneasel, **Ground** for Magneton, **Dark** or Ghost for Haunter and Kadabra, **Electric** or Rock for Golbat. Haunter has Curse and Mean Look, so beat it quickly.",
              "after": 6
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_VICTORY_ROAD_3F",
          "name": "Rival Silver"
        }
      ],
      "recommended": [
        {
          "species": "Ponyta",
          "why": "Route 26, 20%. Rapidash at Lv. 40."
        },
        {
          "species": "Quagsire",
          "why": "Routes 26 and 27 at night. Learns Earthquake."
        }
      ],
      "unlocks": [
        "TM26 Earthquake",
        "TM79 Dark Pulse",
        "TM02 Dragon Claw",
        "Indigo Plateau Fly point"
      ]
    },
    {
      "id": "h28",
      "title": "Indigo Plateau: Elite Four & Champion Lance",
      "summary": "Win five battles in a row against the Elite Four and Champion Lance.",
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
      "sections": [
        {
          "title": "Before you start",
          "zone": "MAP_POKEMON_LEAGUE_ENTRANCE",
          "steps": [
            "In the [[shop|marker:MAP_POKEMON_LEAGUE_ENTRANCE:shop]], buy 10 or more **Full Restores**, about 10 **Revives** and some Full Heals. A [[Rare Candy|marker:MAP_INDIGO_PLATEAU:hidden:1]] is hidden outside in the north.",
            "A team between **Lv. 42 and 48** is good. Pack an **Ice**, an **Electric**, a **Fire** and a **Psychic** or Dark move."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "No way back",
              "text": "Once you go in, you cannot leave until you win or lose. You can use items and save between the battles."
            }
          ]
        },
        {
          "title": "Will: Psychic",
          "zone": "MAP_POKEMON_LEAGUE_WILL_ROOM",
          "steps": [
            "Heal your team after every battle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Will",
              "text": "**Xatu Lv. 40**, **Jynx Lv. 41**, **Exeggutor Lv. 41**, **Slowbro Lv. 41** and **Xatu Lv. 42**. **Dark** and Ghost moves work against all of them. Electric beats Xatu and Slowbro, Fire beats Jynx and Exeggutor. A **Bug** move does four times the damage to Exeggutor. Slowbro raises its Sp. Def with Amnesia: use physical attacks. Watch out for Lovely Kiss and Hypnosis.",
              "after": 0
            }
          ]
        },
        {
          "title": "Koga: Poison",
          "zone": "MAP_POKEMON_LEAGUE_KOGA_ROOM",
          "steps": [
            "Give your team Full Heals before you go on. Poison costs HP in every turn."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Koga",
              "text": "**Ariados Lv. 40**, **Venomoth Lv. 41**, **Forretress Lv. 43**, **Muk Lv. 42** and **Crobat Lv. 44**. **Fire** beats the first three and does four times the damage to **Forretress**, which otherwise explodes. **Psychic** moves beat Ariados, Venomoth, Muk and Crobat. Muk uses Minimize: attack at once. Toxic and Toxic Spikes poison you, so bring Antidotes or a Steel type.",
              "after": 0
            }
          ]
        },
        {
          "title": "Bruno: Fighting",
          "zone": "MAP_POKEMON_LEAGUE_BRUNO_ROOM",
          "steps": [
            "Heal your team and wake or cure everyone with Full Heals before you open the next door."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Bruno",
              "text": "**Hitmontop**, **Hitmonlee** and **Hitmonchan Lv. 42**, **Onix Lv. 43** and **Machamp Lv. 46**. **Psychic** and **Flying** moves beat all but Onix, which takes four times the damage from **Water** and **Grass**. Hitmontop's Counter returns physical moves, so use special ones. Machamp's attacks almost never miss, and Rock Slide hits Flying types.",
              "after": 0
            }
          ]
        },
        {
          "title": "Karen: Dark",
          "zone": "MAP_POKEMON_LEAGUE_KAREN_ROOM",
          "steps": [
            "Give your team a full heal, and put your Electric Pokémon first."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Karen",
              "text": "**Umbreon Lv. 42**, **Vileplume Lv. 42**, **Gengar Lv. 45**, **Murkrow Lv. 44** and **Houndoom Lv. 47**. **Fighting** and **Bug** for Umbreon, **Fire** or Ice for Vileplume, Ghost for Gengar, **Electric**, Ice or Rock for Murkrow, **Water** or Ground for Houndoom. Gengar's **Destiny Bond** takes you down with it, and Houndoom gets very strong with **Nasty Plot**. Psychic types do badly here.",
              "after": 0
            }
          ]
        },
        {
          "title": "Champion Lance",
          "zone": "MAP_POKEMON_LEAGUE_LANCE_ROOM",
          "steps": [
            "DJ Mary and Professor Oak arrive, and Lance leads you to the **Hall of Fame**. The game is saved and the credits roll.",
            "After that, you wake up in New Bark Town, and the way to **Kanto** opens."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Champion Lance",
              "text": "**Gyarados Lv. 46**, two **Dragonite Lv. 49**, **Aerodactyl Lv. 48**, **Charizard Lv. 48** and **Dragonite Lv. 50**. **Ice** does four times the damage to every Dragonite, **Electric** to Gyarados and **Rock** to Charizard. Water and Electric beat Aerodactyl. The Dragonite have Thunder, Blizzard or Fire Blast to surprise you, and all of them use **Hyper Beam**. After it, they rest for one turn.",
              "after": 0
            },
            {
              "kind": "tip",
              "label": "Safe turns",
              "text": "A **Steel** or Rock type resists Hyper Beam. Heal or revive while a Dragonite is resting.",
              "after": 0
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_WILL_ROOM",
          "name": "Elite Four Will"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_KOGA_ROOM",
          "name": "Elite Four Koga"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_BRUNO_ROOM",
          "name": "Elite Four Bruno"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_KAREN_ROOM",
          "name": "Elite Four Karen"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_LANCE_ROOM",
          "name": "Champion Lance"
        }
      ],
      "recommended": [
        {
          "species": "Mamoswine",
          "why": "Ice moves for Lance, Ground moves for Koga's Muk."
        },
        {
          "species": "Ampharos",
          "why": "Electric moves for Gyarados, Crobat, Xatu and Murkrow."
        },
        {
          "species": "Lapras",
          "why": "Ice and Water moves for Lance, Onix and Houndoom."
        }
      ],
      "unlocks": [
        "Hall of Fame",
        "S.S. Ticket Quest"
      ]
    }
  ],
  "postgame": [
    {
      "id": "hp01",
      "title": "S.S. Aqua Voyage",
      "summary": "Collect the S.S. Ticket from Professor Elm, board the ship in Olivine City and find a missing girl on the way to Kanto.",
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
      "sections": [
        {
          "title": "The S.S. Ticket",
          "zone": "MAP_NEW_BARK_ELMS_LAB_1F",
          "steps": [
            "After the Hall of Fame you wake up at home in New Bark Town. Go next door to [[Elm's lab|zone:MAP_NEW_BARK_ELMS_LAB_1F]]. The professor gives you the **S.S. Ticket** for the ship to Kanto.",
            "Fly to **Olivine City** and walk to the harbor in the south. Professor Oak waits there and upgrades your Pokédex to the **National Pokédex**.",
            "Two items are hidden outside on the pier: [[Protein|marker:MAP_SS_AQUA_OLIVINE_PORT_EXTERIOR:hidden:0]] in the south and a [[Pearl|marker:MAP_SS_AQUA_OLIVINE_PORT_EXTERIOR:hidden:1]] in the west.",
            "Show the ticket to the Sailor and speak to the second one inside the harbor to board the **S.S. Aqua**."
          ]
        },
        {
          "title": "The missing girl",
          "zone": "MAP_SS_AQUA_1F_NORTHWEST_ROOMS",
          "intro": "A Gentleman runs into you right after you come aboard. His granddaughter has disappeared. The ship does not arrive before you find her.",
          "steps": [
            "Your own cabin is in the **right** hallway, where a Sailor stands outside. The [[bed|marker:MAP_SS_AQUA_1F_SOUTHEAST_ROOMS:npc_imp:43]] heals your team for free as often as you like.",
            "The cabins of the first floor are full of trainers with Pokémon from Lv. 31 to 43. All of them are optional, but they are good training for Kanto.",
            "The strongest upstairs are Ace Trainers Shaye (Jolteon, Tangela, Tauros, all Lv. 43) and Carol (Electrode, Starmie, Ninetales, all Lv. 43) in the [[southwest cabins|zone:MAP_SS_AQUA_1F_SOUTHWEST_ROOMS]].",
            "The girl is in none of these cabins. Take the stairs down."
          ]
        },
        {
          "title": "Lower deck",
          "zone": "MAP_SS_AQUA_B1F",
          "steps": [
            "Juggler Fritz (Mr. Mime, Magmar and Machoke Lv. 37) is in the room on the left. Sailor Jeff (Makuhita and Raticate Lv. 40) sits in the dining room on the right.",
            "A Sailor blocks the way to the engine room. He asks you to find his partner.",
            "Walk through the engine room, past Picnicker Debra (Seaking Lv. 41), and climb the ladder at the end to the [[Captain's cabin|zone:MAP_SS_AQUA_CAPTAIN_ROOM]].",
            "The girl is there and wants to play hide-and-seek. She runs away. Go back down to the engine room and look in the **dead end at the far side** of the lower deck.",
            "The ship now arrives in **Vermilion City**. Look for hidden [[Iron|marker:MAP_SS_AQUA_VERMILION_PORT_EXTERIOR:hidden:0]] on the pier before you go into the city."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The sleeping Sailor",
              "text": "Go back up and enter the cabin **next to yours**. [[Sailor Stanly|zone:MAP_SS_AQUA_1F_SOUTHEAST_ROOMS]] sleeps there. Speak to him and win the battle (Machop Lv. 39, Machoke Lv. 41, Psyduck Lv. 34). He returns to his post and the engine room is open.",
              "after": 2
            },
            {
              "kind": "missable",
              "label": "Metal Coat",
              "text": "When you bring the girl back, her grandfather gives you a [[Metal Coat|marker:MAP_SS_AQUA_1F_NORTHWEST_ROOMS:curated:52]]. An Onix or a Scyther that holds it evolves when it is traded.",
              "after": 4
            }
          ]
        },
        {
          "title": "Later voyages",
          "zone": "MAP_SS_AQUA_CAPTAIN_ROOM",
          "steps": [
            "From now on the ship follows a timetable. It sails from Olivine to Vermilion on **Monday and Friday**, and from Vermilion to Olivine on **Wednesday and Sunday**."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Arceus plates",
              "text": "Speak to the [[Captain|marker:MAP_SS_AQUA_CAPTAIN_ROOM:curated:53]] on every later voyage. He gives you one of the 16 type plates each time. When you have all of them, he gives you a Nugget."
            }
          ]
        }
      ],
      "tips": [
        "Until the Magnet Train runs, the ship is the normal way between Olivine City and Vermilion City. Note its days before you plan a trip.",
        "Kanto's wild Pokémon are weak, but its trainers and Gym Leaders have Pokémon from Lv. 40 to 60."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": [
        "S.S. Ticket",
        "National Pokédex",
        "Metal Coat",
        "Kanto Region"
      ]
    },
    {
      "id": "hp02",
      "title": "Vermilion City & Lt. Surge",
      "summary": "Arrive in Kanto, look around Vermilion City and open the electric fences of Lt. Surge's Gym.",
      "areas": [
        "MAP_VERMILION",
        "MAP_VERMILION_GYM",
        "MAP_VERMILION_POKEMON_FAN_CLUB"
      ],
      "levelCap": 53,
      "sections": [
        {
          "title": "Vermilion City",
          "zone": "MAP_VERMILION",
          "steps": [
            "On the path from the harbor, **Suicune** stands on the water at the second turn. It runs away when you see it, and Eusine arrives a moment later. This sighting is needed if you want to catch Suicune later.",
            "Heal at the Pokémon Center and speak to the man near the east side of the city. He gives you a [[PP Max|marker:MAP_VERMILION:curated:55]].",
            "Pick up the [[Luck Incense|marker:MAP_VERMILION:item:12]] in the middle of the city and the [[Sticky Barb|marker:MAP_VERMILION:item:13]] in the east.",
            "Hidden items: a [[Full Heal|marker:MAP_VERMILION:hidden:4]] in the northeast, a [[Heart Scale|marker:MAP_VERMILION:hidden:5]] in the middle, two Pearls ([[first|marker:MAP_VERMILION:hidden:6]], [[second|marker:MAP_VERMILION:hidden:7]]) and a [[Big Pearl|marker:MAP_VERMILION:hidden:8]] by the water in the south.",
            "Rock Smash on the rocks in the city finds **Diglett** (90%) and **Shuckle** (10%).",
            "A huge **Snorlax** sleeps on the road in the east and closes the way to Route 11 and Diglett's Cave. You cannot wake it yet, so leave it for now."
          ]
        },
        {
          "title": "Pokémon Fan Club",
          "zone": "MAP_VERMILION_POKEMON_FAN_CLUB",
          "steps": [
            "The club house is in the west of the city. Speak to everybody: you come back here later for the Copycat's doll."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Rare Candy",
              "text": "Listen to the whole story of the [[Chairman|marker:MAP_VERMILION_POKEMON_FAN_CLUB:curated:56]] about his Rapidash. He gives you a Rare Candy for your patience."
            }
          ]
        },
        {
          "title": "Vermilion Gym",
          "zone": "MAP_VERMILION_GYM",
          "intro": "The Gym is in the southwest. A tree in front of it must be cut down.",
          "steps": [
            "Three trainers stand between the cans: Guitarist Vincent (Jolteon Lv. 45), Juggler Horton (three Electrode Lv. 43) and Gentleman Gregory (Pikachu Lv. 46, Flaaffy, Electrike).",
            "You receive the **Thunder Badge** and **TM34 Shock Wave**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Two switches in the trash cans",
              "text": "Two electric fences protect the Leader. The first switch is at the bottom of one of the 15 trash cans. The second is always in a can **directly next to** the first one. If you guess wrong, the first fence closes and both switches move. Save before the second guess if you want to avoid the search.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Lt. Surge",
              "text": "**Raichu Lv. 51**, two **Electrode Lv. 47**, **Magneton Lv. 47** and **Electabuzz Lv. 53**. A Ground type is immune to nearly everything here. Shock Wave never misses. Nearly all of them use Double Team, so win quickly or bring a move that cannot miss. Magneton answers Rock types with Mirror Shot, and Electabuzz has Low Kick against heavy Pokémon. One Electrode explodes with Selfdestruct: hit it hard and fast.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "The order of Kanto's Gyms is free for the most part. This guide goes to Saffron City next, because the power problem of the region starts there.",
        "Earthquake from the Victory Road TM is the best move for this Gym."
      ],
      "bosses": [
        {
          "map": "MAP_VERMILION_GYM",
          "name": "Leader Lt. Surge"
        }
      ],
      "recommended": [
        {
          "species": "Quagsire",
          "why": "Water and Ground, immune to Electric moves and easy to catch in Johto."
        },
        {
          "species": "Donphan",
          "why": "A strong Ground type with Earthquake and high Defense. HeartGold players catch it wild."
        }
      ],
      "unlocks": [
        "Thunder Badge",
        "TM34 Shock Wave"
      ]
    },
    {
      "id": "hp03",
      "title": "Saffron City & Sabrina",
      "summary": "Walk along Route 6 to Saffron City, visit Silph Co. and the Fighting Dojo and find your way through Sabrina's warp tiles.",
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
      "sections": [
        {
          "title": "Route 6",
          "zone": "MAP_ROUTE_6",
          "steps": [
            "Walk north from Vermilion City. **Abra** (10%), **Magnemite** (10%), Bellsprout and, in SoulSilver, **Meowth** live in the grass.",
            "Take [[TM62 Silver Wind|marker:MAP_ROUTE_6:item:5]] in the south of the route.",
            "Four trainers wait here. Twins Day & Dani (Plusle and Minun Lv. 41) fight as a pair. Camper Virgil has a Slakoth Lv. 43 and Picnicker Selina a Cherubi Lv. 42."
          ]
        },
        {
          "title": "Saffron City",
          "zone": "MAP_SAFFRON",
          "steps": [
            "The [[Magnet Train|zone:MAP_SAFFRON_MAGNET_TRAIN_STATION_1F]] in the west does not run. Kanto has a power failure, and the same is true for the elevator of Silph Co.",
            "Go to the upper floor of the [[Copycat's house|zone:MAP_SAFFRON_COPYCAT_HOUSE_2F]]. She has lost her Poké Doll. Remember it: nobody can help her before the electricity is back."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Up-Grade",
              "text": "Speak to the guard on the left side of the [[Silph Co. lobby|zone:MAP_SAFFRON_SILPH_CO_HQ]]. He gives you an [[Up-Grade|marker:MAP_SAFFRON_SILPH_CO_HQ:curated:60]], which evolves Porygon by trade.",
              "after": 1
            },
            {
              "kind": "missable",
              "label": "TM29 Psychic",
              "text": "Visit [[Mr. Psychic's house|zone:MAP_SAFFRON_MR_PSYCHIC_HOUSE]] in the southeast of the city. He knows what you want and gives you [[TM29 Psychic|marker:MAP_SAFFRON_MR_PSYCHIC_HOUSE:curated:59]].",
              "after": 1
            }
          ]
        },
        {
          "title": "Fighting Dojo",
          "zone": "MAP_SAFFRON_FIGHTING_DOJO",
          "steps": [
            "The building next to the Gym is empty most of the time. Gym Leaders come here for a rematch with six stronger Pokémon when you call them. For that you need their phone numbers."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Phone numbers you can get now",
              "text": "**Whitney** is on the roof of the Goldenrod Department Store between 12:00 and 4:00 PM. **Jasmine** eats in the Olivine Café between 1:00 and 2:00 PM. **Pryce** stands at the Lake of Rage between 6:00 and 10:00 AM. The full list is in the chapter about rematches."
            }
          ]
        },
        {
          "title": "Saffron Gym",
          "zone": "MAP_SAFFRON_GYM",
          "steps": [
            "The trainers are optional: Medium Darcy (Slowpoke, Slowbro Lv. 46), Psychic Jared (Mr. Mime, two Exeggcute), Medium Rebecca (Bronzor, Hypno Lv. 45) and Psychic Franklin (Kadabra, Girafarig Lv. 47).",
            "You receive the **Marsh Badge** and **TM48 Skill Swap**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Four warps to Sabrina",
              "text": "Step on the tile by the entrance: it takes you to the southeast room. From there use the **northwest** tile, then the **southwest** tile, and the **southwest** tile again. You arrive in the middle room with the Leader. Any other tile leads to one of the trainers or back.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Sabrina",
              "text": "**Espeon Lv. 53**, **Mr. Mime Lv. 53** and **Alakazam Lv. 55**. All three are fast and hit hard, but their Defense is low. Physical Dark and Bug moves are best. Beat Espeon before Calm Mind makes it dangerous; its Shadow Ball hits Ghost types very hard. Mr. Mime's Filter weakens super effective hits until it swaps the Ability away with Skill Swap. Alakazam puts up Reflect against physical attacks and carries Energy Ball.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Sabrina's phone number is available on Fridays at Olivine Harbor after you have her Badge.",
        "Houndoom, Umbreon and Tyranitar take no damage from Psychic moves."
      ],
      "bosses": [
        {
          "map": "MAP_SAFFRON_GYM",
          "name": "Leader Sabrina"
        }
      ],
      "recommended": [],
      "unlocks": [
        "Marsh Badge",
        "TM48 Skill Swap",
        "TM29 Psychic",
        "Up-Grade"
      ]
    },
    {
      "id": "hp04",
      "title": "Cerulean City, Power Plant, Suicune & Misty",
      "summary": "Follow the trail of the stolen Machine Part from the Power Plant to Cerulean City, bring back the electricity, meet Suicune and beat Misty.",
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
      "sections": [
        {
          "title": "Routes 5 and 9 to Cerulean City",
          "zone": "MAP_CERULEAN",
          "steps": [
            "Walk north from Saffron City over [[Route 5|zone:MAP_ROUTE_5]]. The old woman in the [[house there|zone:MAP_ROUTE_5_HOUSE]] gives you a [[Cleanse Tag|marker:MAP_ROUTE_5_HOUSE:curated:61]]. The entrance to the Underground Path stays closed while the power is out.",
            "In **Cerulean City**, heal and look for the hidden [[Nugget|marker:MAP_CERULEAN:hidden:5]] in the northwest, near the cave.",
            "The Gym is open but empty, and Misty is not there. Go east to [[Route 9|zone:MAP_ROUTE_9]], where six trainers wait. The strongest Pokémon are Raichu (Picnicker Edna) and Dugtrio (Hiker Clarke), both Lv. 45."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM91 Flash Cannon",
              "text": "[[TM91|marker:MAP_ROUTE_9:item:13]] lies in the northeast of Route 9. Also take the [[Full Restore|marker:MAP_ROUTE_9:item:14]] in the southeast, the [[Light Clay|marker:MAP_ROUTE_9:item:15]] in the middle, the [[Max Potion|marker:MAP_ROUTE_9:item:16]] in the southwest and the hidden [[Ether|marker:MAP_ROUTE_9:hidden:1]] in the east."
            }
          ]
        },
        {
          "title": "Kanto Power Plant",
          "zone": "MAP_ROUTE_10",
          "steps": [
            "Route 9 leads to the north of [[Route 10|zone:MAP_ROUTE_10]] and its Pokémon Center. Surf from there and follow the river **south** to the Power Plant. **Electabuzz** and **Voltorb** live in the grass around it.",
            "Speak to the **Manager** in the [[Power Plant|zone:MAP_ROUTE_10_POWER_PLANT_REPAIRED]]. Somebody has stolen the **Machine Part** of his generator. After that a guard gets a call about a suspicious man in Cerulean City.",
            "An engineer in the plant trades his **Magneton** with a Metal Coat for your [[Dugtrio|marker:MAP_ROUTE_10_POWER_PLANT_REPAIRED:npc_imp:5]]."
          ]
        },
        {
          "title": "The thief",
          "zone": "MAP_CERULEAN_GYM",
          "steps": [
            "Go back to the **Cerulean Gym**. A Team Rocket Grunt runs into you at the door and flees north.",
            "Follow him over Nugget Bridge to [[Route 24|zone:MAP_ROUTE_24]] and beat him. He has only one **Golbat Lv. 39**. He admits that the part is hidden in the Gym."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Where the Machine Part is",
              "text": "Go back into the Gym and search by the **inflatable tubes at the back** of the pool. The hidden black object is the Machine Part."
            },
            {
              "kind": "missable",
              "label": "TM57 Charge Beam",
              "text": "Return the part to the Manager at the Power Plant. He gives you [[TM57 Charge Beam|marker:MAP_ROUTE_10_POWER_PLANT_REPAIRED:curated:63]], and the whole region has electricity again."
            }
          ]
        },
        {
          "title": "The Lost Item and the Magnet Pass",
          "zone": "MAP_CERULEAN",
          "steps": [
            "With the power back, the trains can run. Fly to Saffron City and speak to the Copycat, then go to the [[Fan Club in Vermilion City|marker:MAP_VERMILION_POKEMON_FAN_CLUB:curated:57]]. The man at the table gives you the **Lost Item**.",
            "When you leave the club, **Steven** stands outside. He tells you about a rare Pokémon: **Latias** ([[HeartGold|marker:MAP_VERMILION:curated:83]]) or **Latios** ([[SoulSilver|marker:MAP_VERMILION:curated:84]]) at Lv. 35 now roams Kanto.",
            "Bring the doll back to the Copycat. She gives you the [[Pass|marker:MAP_SAFFRON_COPYCAT_HOUSE_2F:curated:58]] for the Magnet Train between Saffron City and Goldenrod City.",
            "The [[Underground Path|zone:MAP_ROUTE_5_UNDERGROUND_PATH]] under Route 5 is open again. A man there trades [[TM64 Explosion|marker:MAP_ROUTE_5_UNDERGROUND_PATH:curated:62]] for a RageCandyBar. A [[Full Restore|marker:MAP_ROUTE_5_UNDERGROUND_PATH:hidden:0]] and an [[X Special|marker:MAP_ROUTE_5_UNDERGROUND_PATH:hidden:1]] are hidden in the tunnel."
          ]
        },
        {
          "title": "Route 25 and Suicune",
          "zone": "MAP_ROUTE_25",
          "steps": [
            "North of Cerulean City, Route 24 leads to Route 25. Six trainers wait in a row, from School Kid Dudley to Lass Shannon.",
            "Beat them, then speak to Ace Trainer Kevin. He gives you a **Nugget** and battles you with Rhyhorn Lv. 48, Charmeleon and Wartortle.",
            "Take the [[Protein|marker:MAP_ROUTE_25:item:11]] in the north and the hidden [[Revive|marker:MAP_ROUTE_25:hidden:1]] in the northwest.",
            "Misty is on a date at the cape in the northeast. When you come close, she returns to her Gym.",
            "Bill's grandfather in the [[Sea Cottage|zone:MAP_ROUTE_25_SEA_COTTAGE]] asks you to show him certain Pokémon. He pays with [[evolution stones|marker:MAP_ROUTE_25_SEA_COTTAGE:npc_imp:45]] and an Everstone."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Suicune, Lv. 40",
              "text": "[[Suicune|marker:MAP_ROUTE_25:wild:245:0]] waits at the cape once you have seen it at **Cianwood City, Route 42, Vermilion City and Route 14**. If it is not there yet, come back after Route 14. It stays in place and does not roam. Save first and bring Ultra Balls, Dusk Balls for the night and a Pokémon with a sleep move.",
              "after": 4
            }
          ]
        },
        {
          "title": "Cerulean Gym",
          "zone": "MAP_CERULEAN_GYM",
          "steps": [
            "The Gym is a swimming pool. Walk on the platforms along the sides. If Sailor Eddie (Azumarill Lv. 48) blocks the way at the back, you can Surf through the water.",
            "The other trainers are Swimmers Diana (Golduck Lv. 48), Joy (Cloyster Lv. 48) and Briana (two Seaking Lv. 46) and Sailor Parker (Horsea and Seadra Lv. 43).",
            "You receive the **Cascade Badge** and **TM03 Water Pulse**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Misty",
              "text": "**Golduck Lv. 49**, **Quagsire Lv. 49**, **Lapras Lv. 52** and **Starmie Lv. 54**. Electric moves hit three of them, but Quagsire is immune and answers with Earthquake. A Grass type is the safer choice: Quagsire takes four times the damage. Watch for Ice Beam from Lapras and Starmie. Starmie heals with Recover, so you need one strong hit.",
              "after": 2
            }
          ]
        }
      ],
      "tips": [
        "The Magnet Train makes the ship unnecessary and saves you a lot of time between the regions.",
        "Latias and Latios flee in the first turn. Lead with a fast Pokémon that knows Mean Look, or throw a Quick Ball."
      ],
      "bosses": [
        {
          "map": "MAP_CERULEAN_GYM",
          "name": "Leader Misty"
        }
      ],
      "recommended": [],
      "unlocks": [
        "TM57 Charge Beam",
        "Magnet Pass",
        "Roaming Latias/Latios",
        "Suicune",
        "Cascade Badge"
      ]
    },
    {
      "id": "hp05",
      "title": "Rock Tunnel, Lavender Town & Route 12",
      "summary": "Cross Rock Tunnel to Lavender Town, get the EXPN Card for your radio and explore the long coast routes in the east.",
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
      "sections": [
        {
          "title": "Rock Tunnel",
          "zone": "MAP_ROCK_TUNNEL_1F",
          "intro": "The entrance is next to the Pokémon Center on Route 10. The tunnel is dark, so bring Flash. **Cubone** is common here, and Kangaskhan and Marowak are 5% each on the lower floor.",
          "steps": [
            "**First floor:** climb the first ridge in the east and go north to [[TM56 Fling|marker:MAP_ROCK_TUNNEL_1F:item:1]]. Go back west and follow the narrow path in the north to an [[Elixir|marker:MAP_ROCK_TUNNEL_1F:item:0]]. The ladder is in the southwest.",
            "**Lower floor:** walk east along the cliff and then north to the ladder in the west of the middle.",
            "**First floor again:** go east, walk around the northern ridge and take the ladder in the northwest.",
            "**Lower floor, east part:** the first pair of stairs leads to a [[Revive|marker:MAP_ROCK_TUNNEL_B1F:item:2]], the second pair to a [[PP Up|marker:MAP_ROCK_TUNNEL_B1F:item:1]] in the middle. Go on east to the last ladder, which leads to the exit.",
            "Hidden on the way: [[X Accuracy|marker:MAP_ROCK_TUNNEL_1F:hidden:1]] in the northwest and [[X Defend|marker:MAP_ROCK_TUNNEL_1F:hidden:0]] in the southeast of the first floor.",
            "Outside, on the [[south of Route 10|zone:MAP_ROUTE_10_SOUTH]], take [[TM69 Rock Polish|marker:MAP_ROUTE_10_SOUTH:item:3]] in the west. Hiker Jim (Machamp Lv. 45) and Pokéfan Robert (Quagsire Lv. 43) are waiting there."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Items for later",
              "text": "The south of the lower floor holds [[Iron|marker:MAP_ROCK_TUNNEL_B1F:item:0]], an [[Oval Stone|marker:MAP_ROCK_TUNNEL_B1F:item:18]] and a hidden [[Max Potion|marker:MAP_ROCK_TUNNEL_B1F:hidden:0]] and [[HP Up|marker:MAP_ROCK_TUNNEL_B1F:hidden:1]]. The side chambers there are closed by rock walls that you cannot climb yet. Come back when you have the last field move.",
              "after": 5
            }
          ]
        },
        {
          "title": "Lavender Town",
          "zone": "MAP_LAVENDER",
          "steps": [
            "The old Pokémon Tower is now a radio station. Next to it stands the **House of Memories** for Pokémon that have died. Mr. Fuji still takes care of lost Pokémon in his house.",
            "The [[Name Rater|marker:MAP_LAVENDER_NAME_RATER:npc_imp:21]] can change the nicknames of Pokémon that you caught yourself."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "EXPN Card",
              "text": "Speak to the [[Manager of the radio station|marker:MAP_LAVENDER_RADIO_STATION:npc_imp:44]] after the Power Plant works again. He gives you the **EXPN Card**, and your radio now plays Kanto's stations. The **Poké Flute** channel is at the top of the dial. You need it to wake up the Snorlax near Vermilion City."
            }
          ]
        },
        {
          "title": "Route 12",
          "zone": "MAP_ROUTE_12",
          "steps": [
            "Go south over the long bridge, the Silence Bridge. Most of the trainers here are Fishermen. Watch for Fisherman Barney with three Gyarados (Lv. 37 to 40).",
            "Take [[Calcium|marker:MAP_ROUTE_12:item:9]] and the [[Yellow Flute|marker:MAP_ROUTE_12:item:10]] in the southwest. A hidden [[Elixir|marker:MAP_ROUTE_12:hidden:2]] is in the west."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Super Rod",
              "text": "The Fishing Guru's younger brother lives in the [[house on Route 12|zone:MAP_ROUTE_12_FISHING_BROTHER_HOUSE]], south of the turn to Route 11. Say that you like fishing and he gives you the [[Super Rod|marker:MAP_ROUTE_12_FISHING_BROTHER_HOUSE:curated:29]]."
            }
          ]
        },
        {
          "title": "Routes 13 to 15",
          "zone": "MAP_ROUTE_13",
          "steps": [
            "[[Route 13|zone:MAP_ROUTE_13]] is a maze of fences with eleven trainers. Pokéfan Alex surprises you with a **Magikarp Lv. 65**. Pokéfan Joshua sends out six Pikachu.",
            "**Chansey** appears on Routes 13, 14 and 15 with 1%. **Nidorina** and **Nidorino** are 30% each.",
            "Suicune shows itself on [[Route 14|zone:MAP_ROUTE_14]]. Eusine tells you what he thinks: it likes a hilly place near the water, somewhere in the north. That is the cape on Route 25.",
            "[[Route 15|zone:MAP_ROUTE_15]] has a [[PP Up|marker:MAP_ROUTE_15:item:11]] in the northwest and a [[Rose Incense|marker:MAP_ROUTE_15:item:12]] in the middle. Ten trainers wait here. The way continues west to Fuchsia City."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Lucky Punch",
              "text": "Show a Chansey to the woman in the northwest of Route 14. She gives you a [[Lucky Punch|marker:MAP_ROUTE_14:curated:64]].",
              "after": 3
            }
          ]
        }
      ],
      "tips": [
        "The road from Lavender Town to Fuchsia City has more than 30 trainers and no Pokémon Center. Bring healing items, or turn back to Lavender Town and visit Celadon City first.",
        "The next chapter goes west from Lavender Town. You can come back to this coast at any time."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": [
        "EXPN Card",
        "Super Rod",
        "TM56 Fling"
      ]
    },
    {
      "id": "hp06",
      "title": "Celadon City & Erika",
      "summary": "Travel west over Routes 8 and 7 to Celadon City with its department store, and cut a way through Erika's garden.",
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
      "sections": [
        {
          "title": "Route 8",
          "zone": "MAP_ROUTE_8",
          "steps": [
            "Route 8 connects Lavender Town with Saffron City. Three Bikers, two Super Nerds, a Gentleman and the pair Moe & Lulu (Lotad and Seedot Lv. 43) fight here.",
            "Get [[TM41 Torment|marker:MAP_ROUTE_8:item:11]] in the southwest. **Growlithe** (HeartGold), **Vulpix** (SoulSilver) and **Kadabra** (5%) live in the grass. **Haunter** (30%) comes out at night."
          ]
        },
        {
          "title": "Route 7",
          "zone": "MAP_ROUTE_7",
          "steps": [
            "On the other side of Saffron City, take the [[Mental Herb|marker:MAP_ROUTE_7:item:0]] in the north of Route 7. **Houndour** and **Murkrow** appear here at night."
          ]
        },
        {
          "title": "Celadon City",
          "zone": "MAP_CELADON",
          "steps": [
            "Pick up [[TM67 Recycle|marker:MAP_CELADON:item:12]] in the northwest. A [[PP Up|marker:MAP_CELADON:hidden:6]] is hidden in the southeast.",
            "The Department Store has everything for the last Gyms: [[medicine and Poké Balls|marker:MAP_CELADON_DEPARTMENT_STORE_2F:shop]] on 2F, [[TMs|marker:MAP_CELADON_DEPARTMENT_STORE_3F:shop]] such as Dig, Brine, Avalanche and Dark Pulse on 3F, and [[vitamins and battle items|marker:MAP_CELADON_DEPARTMENT_STORE_5F:shop]] on 5F. There are [[vending machines|marker:MAP_CELADON_DEPARTMENT_STORE_ROOF:npc_imp:36]] on the roof.",
            "In the [[Prize Corner|zone:MAP_CELADON_PRIZE_CORNER]] of the Game Corner, a man tells you the [[type of Hidden Power|marker:MAP_CELADON_PRIZE_CORNER:npc_imp:26]] of each Pokémon. You can exchange Voltorb Flip coins for a [[Porygon, Eevee or TMs|marker:MAP_CELADON_PRIZE_CORNER:npc_imp:51]]."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Spell Tag",
              "text": "Come to the Celadon Condominiums **at night**. Take the back way up to the [[room on the roof|zone:MAP_CELADON_CONDOMINIUMS_ROOF_ROOM]] and listen to the ghost story. The man gives you a [[Spell Tag|marker:MAP_CELADON_CONDOMINIUMS_ROOF_ROOM:curated:71]]."
            },
            {
              "kind": "tip",
              "label": "GB Sounds",
              "text": "The Sound Designer on [[3F of the Condominiums|zone:MAP_CELADON_CONDOMINIUMS_3F]] gives you the [[GB Sounds|marker:MAP_CELADON_CONDOMINIUMS_3F:curated:70]] when you have all 16 Badges. They change the music to the version from the Game Boy."
            }
          ]
        },
        {
          "title": "Celadon Gym",
          "zone": "MAP_CELADON_GYM",
          "steps": [
            "The trainers have Pokémon from Lv. 44 to 49. The strongest is Picnicker Tanya's Exeggutor Lv. 49.",
            "You receive the **Rainbow Badge** and **TM19 Giga Drain**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Through the garden",
              "text": "Cut down the first tree and go under the first archway. Pass **left** of the Twins Jo & Zoe and walk **clockwise** around the flower bed in the middle. Leave through the archway in the southeast, go north past Picnicker Tanya and west past Beauty Julia. Go through the middle and western archways, then cut down the last two trees in front of Erika.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Erika",
              "text": "**Jumpluff Lv. 51**, **Tangela Lv. 52**, **Victreebel Lv. 56** and **Bellossom Lv. 56**. Fire and Flying types win easily. Sunny Day is her plan: it makes your Fire moves stronger too, but Bellossom can use SolarBeam without waiting and Synthesis heals more. Beat Tangela quickly, because it has Sleep Powder and AncientPower against Fire and Flying types.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Fill up on Max Potions and Full Heals here. The Department Store has the best selection in Kanto."
      ],
      "bosses": [
        {
          "map": "MAP_CELADON_GYM",
          "name": "Leader Erika"
        }
      ],
      "recommended": [
        {
          "species": "Charizard",
          "why": "Resists Grass moves four times. Watch only for AncientPower."
        },
        {
          "species": "Crobat",
          "why": "Resists Grass and is faster than the whole team."
        }
      ],
      "unlocks": [
        "Rainbow Badge",
        "TM19 Giga Drain"
      ]
    },
    {
      "id": "hp07",
      "title": "Cycling Road, Fuchsia City & Janine",
      "summary": "Race down the Cycling Road, find the real Janine in the Fuchsia Gym and look at the closed beach in the south.",
      "areas": [
        "MAP_ROUTE_16",
        "MAP_ROUTE_17",
        "MAP_ROUTE_18",
        "MAP_FUCHSIA",
        "MAP_FUCHSIA_GYM",
        "MAP_ROUTE_16_EAST",
        "MAP_ROUTE_19"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "Cycling Road",
          "zone": "MAP_ROUTE_17",
          "steps": [
            "Walk west from Celadon City to [[Route 16|zone:MAP_ROUTE_16]]. You must ride the **Bicycle** to pass the gate.",
            "Route 17 goes downhill, so your Bicycle rolls south by itself. Eleven Bikers wait on the road with Pokémon from Lv. 37 to 47. Their eyes follow you, but you can ride around most of them.",
            "Look for a hidden [[Max Ether|marker:MAP_ROUTE_17:hidden:0]] in the middle and a hidden [[Max Elixir|marker:MAP_ROUTE_17:hidden:1]] in the southwest.",
            "**Slugma**, **Grimer** and **Muk** live in the grass by the road. Slugma is much more common during the day (35%).",
            "[[Route 18|zone:MAP_ROUTE_18]] leads east. Bird Keepers Bob (Noctowl Lv. 48) and Boris (two Doduo, Dodrio Lv. 41) and Biker Charles are on it."
          ]
        },
        {
          "title": "Fuchsia City",
          "zone": "MAP_FUCHSIA",
          "steps": [
            "The Safari Zone has moved to Johto. **Pal Park** stands in its place. You can bring Pokémon there from the Game Boy Advance games, but they cannot go back.",
            "The house of the Safari Zone Warden **Baoba** is in the southeast.",
            "The Juggler on the path to Pal Park trades [[three Berries for a Shard|marker:MAP_FUCHSIA:npc_imp:40]]. The kind of Berry depends on the color of the Shard.",
            "A [[Nugget|marker:MAP_FUCHSIA:hidden:4]] is hidden in the east of the city."
          ]
        },
        {
          "title": "Fuchsia Gym",
          "zone": "MAP_FUCHSIA_GYM",
          "steps": [
            "The disguised trainers are Lass Linda (Venusaur Lv. 45), Camper Barry (Nidoking Lv. 48), Lass Alice (Arbok Lv. 45) and Picnicker Cindy (Nidoqueen Lv. 48).",
            "You receive the **Soul Badge** and **TM84 Poison Jab**. Janine now stands at the Pokémon League Reception Gate from 4:00 to 6:00 PM, where you can get her phone number."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Invisible walls and false Leaders",
              "text": "Glass walls fill the room, and four trainers are disguised as Janine. Follow the **east wall** to the back and then turn around toward the front. The real Janine stands near the **middle**. Everyone else who looks like her is a normal trainer.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Janine",
              "text": "**Crobat Lv. 47**, **Weezing Lv. 44**, two **Ariados Lv. 47** and **Venomoth Lv. 50**. Psychic moves hit all five very hard. Fire, Flying and Rock also work against Ariados and Venomoth. Expect confusion and bad poison from every side. Steel types cannot be poisoned. Weezing knows Toxic and Explosion, so attack its weaker Special Defense and do not leave your best Pokémon in with low HP.",
              "after": 1
            },
            {
              "kind": "warn",
              "label": "The beach is closed",
              "text": "Rocks from the eruption on Cinnabar Island block [[Route 19|zone:MAP_ROUTE_19]] in the south. You cannot Surf to the islands from here yet. Leave the city east to Route 15, or fly. The beach is free again later, with [[TM55 Brine|marker:MAP_ROUTE_19:item:17]] and several hidden items."
            }
          ]
        }
      ],
      "tips": [
        "With the Soul Badge you can meet Falkner on Mondays on 4F of the Celadon Department Store. He gives you his phone number there.",
        "The route from here to Lavender Town (Routes 15 to 12) is in the chapter about Lavender Town."
      ],
      "bosses": [
        {
          "map": "MAP_FUCHSIA_GYM",
          "name": "Leader Janine"
        }
      ],
      "recommended": [
        {
          "species": "Alakazam",
          "why": "Fast Psychic moves beat Crobat, Weezing and Venomoth before they act."
        },
        {
          "species": "Magnezone",
          "why": "Steel types cannot be poisoned and resist Bug and Flying."
        }
      ],
      "unlocks": [
        "Soul Badge",
        "TM84 Poison Jab"
      ]
    },
    {
      "id": "hp08",
      "title": "Snorlax, Diglett's Cave & Viridian Forest",
      "summary": "Wake the Snorlax with the radio, cross Diglett's Cave and walk through Viridian Forest to Pewter City.",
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
      "sections": [
        {
          "title": "The sleeping Snorlax",
          "zone": "MAP_ROUTE_11",
          "steps": [
            "Heal in Vermilion City, stand in front of the Snorlax on the east side and save the game.",
            "If you defeat it by accident, win at the Pokémon League again. It then sleeps on Route 12.",
            "Go on to Route 11 and take [[TM86 Grass Knot|marker:MAP_ROUTE_11:item:6]] in the northeast. A [[Revive|marker:MAP_ROUTE_11:hidden:1]] is hidden in the north. Four trainers wait here. The strongest are Youngster Owen (Growlithe Lv. 44) and Psychic Fidel (Xatu Lv. 43)."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "How to wake it",
              "text": "Open the **Radio** in the Pokégear and move the dial to the **very top**, where you hear the **Poké Flute**. Close the Pokégear while the music plays and speak to Snorlax. You need the EXPN Card from Lavender Town for this channel.",
              "after": 1
            },
            {
              "kind": "warn",
              "label": "Snorlax, Lv. 50",
              "text": "[[Snorlax|marker:MAP_ROUTE_11:wild:143:0]] knows Block, Rollout, Crunch and Giga Impact. Its HP and Special Defense are high, so use physical moves. A Fighting type resists Rollout and Crunch. Kurt's **Heavy Ball** is excellent here, because Snorlax weighs 460 kg. It also **holds Leftovers**, so do not knock it out.",
              "after": 1
            }
          ]
        },
        {
          "title": "Diglett's Cave",
          "zone": "MAP_DIGLETT_CAVE",
          "steps": [
            "The cave is one long tunnel to the northwest. Only **Diglett** (90%) and **Dugtrio** (10%, up to Lv. 29) live here. Dugtrio is what the engineer in the Power Plant wants for his Magneton.",
            "Look for hidden [[Max Revive|marker:MAP_DIGLETT_CAVE:hidden:0]] in the south and [[Calcium|marker:MAP_DIGLETT_CAVE:hidden:1]] in the west."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Items on the rock ledges",
              "text": "The [[PP Max|marker:MAP_DIGLETT_CAVE:item:2]] in the west and the [[Rock Incense|marker:MAP_DIGLETT_CAVE:item:3]] in the south are up on ledges. You need the last field move, so come back later."
            }
          ]
        },
        {
          "title": "Route 2",
          "zone": "MAP_ROUTE_2",
          "steps": [
            "The exit is on the east side of Route 2. The man in the lonely [[house|zone:MAP_ROUTE_2_HOUSE]] has not had a visitor for a long time and gives you a [[Nugget|marker:MAP_ROUTE_2_HOUSE:curated:65]].",
            "Go south through the eastern half of the route. Take the [[Elixir|marker:MAP_ROUTE_2:item:5]] and the [[Carbos|marker:MAP_ROUTE_2_EAST:item:2]] in the northeast. Cut opens the short ways.",
            "In the [[gatehouse|zone:MAP_ROUTE_2_SOUTHEAST_GATEHOUSE]] in the southeast, Professor Oak's Aide gives you a [[Sacred Ash|marker:MAP_ROUTE_2_SOUTHEAST_GATEHOUSE:curated:66]]. It revives your whole team once.",
            "Bug Catchers Rob, Doug and Ed have Pokémon from Lv. 37 to 43."
          ]
        },
        {
          "title": "Viridian Forest",
          "zone": "MAP_VIRIDIAN_FOREST",
          "intro": "Enter from the south to see everything in one walk. HeartGold has mostly Caterpie and Metapod, SoulSilver has Weedle and Kakuna. **Pikachu** appears with 5 or 6%.",
          "steps": [
            "From the southern entrance, follow the path northwest to the [[Leaf Stone|marker:MAP_VIRIDIAN_FOREST:item:3]] by a single tree. Jump over the ledge and go back to the start.",
            "Go north on the east side past Dion (Ariados Lv. 50) and Stacey (three Metapod, up to Lv. 60). The [[Blue Flute|marker:MAP_VIRIDIAN_FOREST:item:2]] is on a large clearing in the northwest.",
            "At the fork, take the eastern stairs to Ellis, then go west between the trees to the [[Dire Hit|marker:MAP_VIRIDIAN_FOREST:item:1]].",
            "Hidden in the forest: a [[Full Restore|marker:MAP_VIRIDIAN_FOREST:hidden:1]] in the middle, a [[Max Ether|marker:MAP_VIRIDIAN_FOREST:hidden:0]] in the southwest and five mushrooms, two of them [[Big|marker:MAP_VIRIDIAN_FOREST:hidden:2]] [[Mushrooms|marker:MAP_VIRIDIAN_FOREST:hidden:3]].",
            "Pass Abner (Butterfree, Beedrill, Pikachu, all Lv. 44) and leave in the north for Pewter City."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM77 Psych Up",
              "text": "Now go **east**, past Bug Catcher Dane. [[TM77|marker:MAP_VIRIDIAN_FOREST:item:4]] lies on bare ground close to him.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Bugsy visits Viridian Forest on Thursdays. Speak to him there to get his phone number.",
        "Black Apricorns become Heavy Balls. Give them to Kurt in Azalea Town a day before you come here."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Heracross",
          "why": "Fighting moves hit Snorlax hard, and it resists Crunch."
        },
        {
          "species": "Gengar",
          "why": "Immune to Giga Impact, but weak to Crunch: good for status moves only."
        }
      ],
      "unlocks": [
        "Static Snorlax (Lv. 50)",
        "Leaf Stone",
        "TM77 Psych Up",
        "Leftovers"
      ]
    },
    {
      "id": "hp09",
      "title": "Pewter City, Brock & Mt. Moon",
      "summary": "Get the second wing in Pewter City, beat Brock and meet Silver again in Mt. Moon.",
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
      "sections": [
        {
          "title": "Pewter City",
          "zone": "MAP_PEWTER",
          "steps": [
            "Take the [[Wise Glasses|marker:MAP_PEWTER:item:6]] in the west. Hidden items: [[PP Up|marker:MAP_PEWTER:hidden:4]] in the west, [[Guard Spec.|marker:MAP_PEWTER:hidden:5]] in the east and a [[Max Revive|marker:MAP_PEWTER:hidden:6]] in the southwest.",
            "A man in the Pokémon Center trades his **Xatu** for a [[Haunter|marker:MAP_PEWTER:npc_imp:6]]. Haunter lives on Route 8 at night.",
            "In the small room of the [[Museum|zone:MAP_PEWTER_MUSEUM_OF_SCIENCE]], a scientist revives [[fossils|marker:MAP_PEWTER_MUSEUM_OF_SCIENCE:npc_imp:24]]. Give him one, leave the building and come back. The Pokémon is Lv. 20. You find fossils with Rock Smash in the Ruins of Alph and in Cliff Cave.",
            "With the Enigma Stone from a **Nintendo event**, Steven appears in the museum and you can meet [[Latias or Latios at Lv. 40|marker:MAP_PEWTER:curated:18]]. The event is over and there is no other way to get the stone."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "The other wing",
              "text": "An old man stands on the hill in the **east** of the city. He gives you the [[Silver Wing in HeartGold or the Rainbow Wing in SoulSilver|marker:MAP_PEWTER:curated:54]]. With it, the second of Johto's great birds appears at Lv. 70.",
              "after": 0
            }
          ]
        },
        {
          "title": "Pewter Gym",
          "zone": "MAP_PEWTER_GYM",
          "steps": [
            "Two trainers wait before Brock: Camper Jerry (Rhydon Lv. 50) and Hiker Edwin (Golem Lv. 50).",
            "You receive the **Boulder Badge** and **TM80 Rock Slide**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Brock",
              "text": "**Graveler Lv. 51**, **Rhyhorn Lv. 51**, **Omastar Lv. 53**, **Onix Lv. 54** and **Kabutops Lv. 52**. Every one of them takes **four times** the damage from Grass moves. Water hits Graveler, Rhyhorn and Onix just as hard, but only normally Omastar and Kabutops. Rhyhorn can knock you out in one hit with Horn Drill, so beat it in the first turn. Kabutops has Giga Drain against Water types.",
              "after": 1
            }
          ]
        },
        {
          "title": "Route 3",
          "zone": "MAP_ROUTE_3",
          "steps": [
            "Eleven trainers wait on the way to Mt. Moon. The pair Zac & Jen (Electabuzz and Dugtrio Lv. 47), Firebreather Otis (Camerupt Lv. 47) and Black Belt Manford (Poliwrath Lv. 47) are the strongest.",
            "Get the [[Big Root|marker:MAP_ROUTE_3:item:11]] in the south. Two Star Pieces ([[southwest|marker:MAP_ROUTE_3:hidden:1]], [[west|marker:MAP_ROUTE_3:hidden:2]]) and a [[Hyper Potion|marker:MAP_ROUTE_3:hidden:3]] in the northeast are hidden.",
            "The meteorites on this route change the form of Deoxys."
          ]
        },
        {
          "title": "Mt. Moon",
          "zone": "MAP_MOUNT_MOON",
          "steps": [
            "Only one large cave is left of the old tunnels. **Sandshrew** (HeartGold), **Paras** and **Clefairy** (5%) live in it.",
            "After the battle he leaves to train in the **Dragon's Den**. Follow him there when you have time: he waits for you with a surprise.",
            "A [[Revive|marker:MAP_MOUNT_MOON:hidden:0]] is hidden in the east."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival Silver",
              "text": "He attacks as soon as you come in. **Sneasel Lv. 46**, **Golbat Lv. 47**, **Magneton Lv. 46**, **Gengar Lv. 48**, **Alakazam Lv. 48** and his **starter Lv. 50** (the one that is strong against yours). Fighting beats Sneasel, Ground beats Magneton. Gengar and Alakazam have low Defense, so hit them with Dark or Ghost moves before they can use Confuse Ray and Reflect.",
              "after": 1
            }
          ]
        },
        {
          "title": "Mt. Moon Square",
          "zone": "MAP_MOUNT_MOON_SQUARE",
          "steps": [
            "Go up to the clearing. The small [[shop|zone:MAP_MOUNT_MOON_SQUARE_SHOP]] is open from 10:00 AM to 6:00 PM. It sells Poké Dolls and drinks. A [[Max Revive|marker:MAP_MOUNT_MOON_SQUARE:hidden:0]] is hidden in the north."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Moon Stone every week",
              "text": "Come on **Monday night between 8:00 PM and 4:00 AM**. Six Clefairy dance by the pond. Walk up to them, they run away, and you find a [[Moon Stone|marker:MAP_MOUNT_MOON_SQUARE:curated:72]] at the place where they danced. Break the rock there if it is in the way."
            }
          ]
        },
        {
          "title": "Route 4",
          "zone": "MAP_ROUTE_4",
          "steps": [
            "The road down to Cerulean City only goes one way. Take the [[HP Up|marker:MAP_ROUTE_4:item:3]] in the northeast. An [[Ultra Ball|marker:MAP_ROUTE_4:hidden:1]] is hidden in the middle and a [[Big Mushroom|marker:MAP_ROUTE_4:hidden:2]] in the southeast.",
            "Bird Keeper Hank (Pidgeot Lv. 44) and two Picnickers are on the route."
          ]
        }
      ],
      "tips": [
        "One Grass type such as Meganium or Victreebel with Giga Drain is enough for the whole Pewter Gym."
      ],
      "bosses": [
        {
          "map": "MAP_PEWTER_GYM",
          "name": "Leader Brock"
        },
        {
          "map": "MAP_MOUNT_MOON",
          "name": "Rival Silver"
        }
      ],
      "recommended": [],
      "unlocks": [
        "Boulder Badge",
        "TM80 Rock Slide",
        "Silver Wing (HG) / Rainbow Wing (SS)"
      ]
    },
    {
      "id": "hp10",
      "title": "Pallet Town, Cinnabar Island & Blaine",
      "summary": "Visit Pallet Town, cross the sea to the ruined Cinnabar Island and challenge Blaine in the caves of the Seafoam Islands.",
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
      "sections": [
        {
          "title": "Viridian City and Route 1",
          "zone": "MAP_ROUTE_1",
          "steps": [
            "The Viridian Gym is open but empty. The old man in front of it says that the Leader is often away.",
            "In the **Trainer House**, you can battle once a day against Cal or against trainers that you met with the Pokéwalker. All Pokémon are set to Lv. 50, and a win gives you 1 BP.",
            "Route 1 has four strong trainers. Ace Trainers Quinn (Ivysaur, Starmie) and French (Absol, Alakazam) have Pokémon at Lv. 47."
          ]
        },
        {
          "title": "Pallet Town",
          "zone": "MAP_PALLET",
          "steps": [
            "The [[laboratory|zone:MAP_PALLET_TOWN_OAKS_LAB]] is in the south. Professor Oak rates your Pokédex and asks you to come back with all eight Badges of Kanto."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Daisy's tea time",
              "text": "Visit [[Blue's house|zone:MAP_PALLET_TOWN_BLUES_HOUSE_1F]] between **3:00 and 4:00 PM**. His sister [[Daisy|marker:MAP_PALLET_TOWN_BLUES_HOUSE_1F:npc_imp:27]] grooms one Pokémon a day, which raises its friendship. After the **seventh** time she offers you Blue's phone number."
            }
          ]
        },
        {
          "title": "Route 21 to Cinnabar Island",
          "zone": "MAP_ROUTE_21",
          "steps": [
            "Surf south from Pallet Town. **Tangela** (90% and more) and **Mr. Mime** live on the small islands. Twelve trainers wait in the water and on land, most of them around Lv. 40.",
            "Three pieces of Stardust are hidden here ([[north|marker:MAP_ROUTE_21:hidden:0]], [[middle|marker:MAP_ROUTE_21:hidden:1]], [[middle|marker:MAP_ROUTE_21:hidden:2]]).",
            "A volcano has destroyed [[Cinnabar Island|zone:MAP_CINNABAR_ISLAND]]. Only the Pokémon Center is left. Take the [[Magmarizer|marker:MAP_CINNABAR_ISLAND:item:2]] in the east. A [[Rare Candy|marker:MAP_CINNABAR_ISLAND:hidden:2]] in the northwest, [[Iron|marker:MAP_CINNABAR_ISLAND:hidden:3]] in the south and a [[Star Piece|marker:MAP_CINNABAR_ISLAND:hidden:4]] in the middle are hidden.",
            "**Blue** stands behind the Pokémon Center. He does not want to battle you before you have the other **seven** Badges of Kanto. Remember him.",
            "A sign tells you that the Gym has moved to the Seafoam Islands."
          ]
        },
        {
          "title": "Route 20",
          "zone": "MAP_ROUTE_20",
          "steps": [
            "Surf east. The strongest of the twelve trainers are Bird Keeper Ernie (Starly Lv. 48) and Swimmer Elmo (Poliwhirl Lv. 46).",
            "The [[DeepSeaScale|marker:MAP_ROUTE_20:hidden:3]] in the north and the [[DeepSeaTooth|marker:MAP_ROUTE_20:hidden:4]] in the south are hidden. A Clamperl that holds one of them evolves by trade. [[Stardust|marker:MAP_ROUTE_20:hidden:2]] is hidden in the west."
          ]
        },
        {
          "title": "Cinnabar Gym",
          "zone": "MAP_SEAFOAM_ISLANDS_CINNABAR_GYM",
          "steps": [
            "Go into the **eastern** island and up the ladder. The Gym is in the cave above.",
            "You receive the **Volcano Badge** and **TM50 Overheat**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Trainers as doors",
              "text": "Rocks leave only narrow passages, and a trainer stands in each. When you beat him, he steps aside. You cannot avoid all of them. The six have one Fire type each, from Lv. 50 to 53, for example Arcanine (Lowell), Ninetales (Daniel) and Torkoal (Cary).",
              "after": 1
            },
            {
              "kind": "boss",
              "label": "Blaine",
              "text": "**Magcargo Lv. 54**, **Magmar Lv. 54** and **Rapidash Lv. 59**. All three use **Overheat** and hold a **White Herb**, so the first Overheat does not lower their Special Attack. Water and Ground moves are best, and Magcargo takes four times the damage from both. Magmar has ThunderPunch against Water types. Rapidash is very fast and avoids Ground moves with Bounce for one turn. Bring Burn Heals.",
              "after": 1
            }
          ]
        },
        {
          "title": "Back to land over Route 19",
          "zone": "MAP_ROUTE_20",
          "steps": [
            "The workers have now cleared the beach of Fuchsia City. Surf north over [[Route 19|zone:MAP_ROUTE_19]] and take [[TM55 Brine|marker:MAP_ROUTE_19:item:17]] and the hidden [[Big Pearl|marker:MAP_ROUTE_19:hidden:0]] in the southeast.",
            "The hidden [[Max Elixir|marker:MAP_ROUTE_19:hidden:4]] and [[Revive|marker:MAP_ROUTE_19:hidden:3]] are in the northeast of that route."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Speak to Blue",
              "text": "With seven Badges, return to **Cinnabar Island** and speak to Blue again. Only then does he go back to Viridian City and open his Gym."
            }
          ]
        }
      ],
      "tips": [
        "The icy stairs next to the ladder lead down into the Seafoam Islands. They are described in the chapter about the legendary birds."
      ],
      "bosses": [
        {
          "map": "MAP_SEAFOAM_ISLANDS_CINNABAR_GYM",
          "name": "Leader Blaine"
        }
      ],
      "recommended": [
        {
          "species": "Swampert",
          "why": "If you traded one over: Water and Ground, resists Fire. Quagsire does the same job."
        }
      ],
      "unlocks": [
        "Volcano Badge",
        "TM50 Overheat",
        "Viridian Gym Unlocked"
      ]
    },
    {
      "id": "hp11",
      "title": "Viridian Gym: Blue (16th Badge)",
      "summary": "Cross the spinning floor of the Viridian Gym, beat Blue for the sixteenth Badge and get HM08 from Professor Oak.",
      "areas": [
        "MAP_VIRIDIAN",
        "MAP_VIRIDIAN_GYM",
        "MAP_PALLET_TOWN_OAKS_LAB"
      ],
      "levelCap": 60,
      "sections": [
        {
          "title": "Viridian City",
          "zone": "MAP_VIRIDIAN",
          "steps": [
            "Blue is back in his Gym. Heal and buy Full Restores and Revives first.",
            "A [[Nugget|marker:MAP_VIRIDIAN:hidden:5]] is hidden in the east."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM85 Dream Eater",
              "text": "A sleepy man in the west of the city talks about a strange dream. He gives you [[TM85|marker:MAP_VIRIDIAN:curated:69]].",
              "after": 1
            }
          ]
        },
        {
          "title": "Viridian Gym",
          "zone": "MAP_VIRIDIAN_GYM",
          "steps": [
            "Your Pokémon goes back into its Poké Ball in this Gym, because the floor turns.",
            "The trainers have Pokémon from Lv. 50 to 53: Arabella (Stantler, Tauros), Bonita (Spinda, Sudowoodo), Salma (Slowking, Lickilicky) and the pair Elan & Ida (Porygon2, Azumarill).",
            "You receive the **Earth Badge**, your sixteenth and last, and **TM92 Trick Room**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The spinning tiles",
              "text": "**1.** Step on the **southernmost red tile along the east wall**. You stop northwest of it. **2.** Walk two steps west to the next red tile. You stop at the second stopping tile. **3.** Walk two steps north to the next red tile, then step on the red tile to the northeast. **4.** Two steps east bring you to the stopping tile in the far northeast, and two more steps east to Blue.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Blue",
              "text": "**Exeggutor Lv. 55**, **Arcanine Lv. 58**, **Rhydon Lv. 58**, **Gyarados Lv. 52**, **Machamp Lv. 56** and **Pidgeot Lv. 60**. He has no single type, so bring a mixed team. **Bug** moves hit Exeggutor four times as hard; Trick Room lets slow Pokémon move first for five turns. **Water** beats Arcanine and Rhydon. **Electric** beats Gyarados and Pidgeot. **Psychic** or Flying beats Machamp, whose DynamicPunch always hits and confuses. ExtremeSpeed from Arcanine finishes weak Pokémon first.",
              "after": 2
            }
          ]
        },
        {
          "title": "HM08 from Professor Oak",
          "zone": "MAP_PALLET_TOWN_OAKS_LAB",
          "steps": [
            "Professor Oak calls you when you leave the Gym. Fly to **Pallet Town** and visit his laboratory."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "HM08 Rock Climb",
              "text": "He gives you [[HM08 Rock Climb|marker:MAP_PALLET_TOWN_OAKS_LAB:curated:25]] and asks the guards to let you go to **Mt. Silver**, west of the Pokémon League Reception Gate."
            },
            {
              "kind": "tip",
              "label": "What is open now",
              "text": "Sixteen Badges also open **Cerulean Cave**. **Zapdos** waits outside the Power Plant, and the Elite Four and Lance have stronger teams. The Sound Designer in Celadon City gives you the GB Sounds. Most Kanto Leaders now give you their phone numbers."
            }
          ]
        }
      ],
      "tips": [
        "Use Rock Climb to collect what you left behind: the ledges in Diglett's Cave, Rock Tunnel and several places in Johto."
      ],
      "bosses": [
        {
          "map": "MAP_VIRIDIAN_GYM",
          "name": "Leader Blue"
        }
      ],
      "recommended": [],
      "unlocks": [
        "Earth Badge",
        "TM92 Trick Room",
        "HM08 Rock Climb",
        "Mt. Silver Access",
        "Cerulean Cave Access",
        "GB Sounds"
      ]
    },
    {
      "id": "hp12",
      "title": "Route 28 & Mt. Silver Cave",
      "summary": "Walk past the League gate to Route 28, prepare at the last Pokémon Center and climb Mt. Silver.",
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
      "sections": [
        {
          "title": "Routes 22 and 28",
          "zone": "MAP_ROUTE_28",
          "steps": [
            "Walk west from Viridian City over [[Route 22|zone:MAP_ROUTE_22]] to the Pokémon League Reception Gate. The guard on the **west** side now lets you pass.",
            "The wild Pokémon of Route 28 are Lv. 39 to 43: Tangela, Ponyta, Rapidash, Donphan (HeartGold), Ursaring (SoulSilver) and Sneasel at night.",
            "Take [[TM35 Flamethrower|marker:MAP_ROUTE_28:item:0]] in the north. A [[Rare Candy|marker:MAP_ROUTE_28:hidden:0]] is hidden there too.",
            "Heal at the Pokémon Center at the foot of the mountain. From now on you can fly there. Bring **Surf, Rock Smash, Waterfall and Rock Climb**, some Max Repels and Full Restores.",
            "Outside the cave, take the [[Reaper Cloth|marker:MAP_MOUNT_SILVER:item:0]] in the west. A [[Full Restore|marker:MAP_MOUNT_SILVER:hidden:0]] is hidden in the northeast."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM47 Steel Wing",
              "text": "Go past the entrance of Mt. Silver and reach the north of the route. Cut the tree and visit the [[house on the hill|zone:MAP_ROUTE_28_HOUSE]]. A famous woman hides there and gives you [[TM47|marker:MAP_ROUTE_28_HOUSE:curated:68]] if you keep her secret.",
              "after": 2
            }
          ]
        },
        {
          "title": "Mt. Silver Cave 1F",
          "zone": "MAP_MOUNT_SILVER_CAVE_1F",
          "intro": "**Larvitar** appears everywhere in the cave with 5%, and with 10% on the upper mountainside. The other Pokémon are Lv. 41 to 51.",
          "steps": [
            "Go back to the entrance. Heal outside if you need to, then use Rock Climb on the wall close by and go out onto the mountainside.",
            "Hidden on the first floor: [[Ultra Ball|marker:MAP_MOUNT_SILVER_CAVE_1F:hidden:1]] (west), [[Dire Hit|marker:MAP_MOUNT_SILVER_CAVE_1F:hidden:0]] (east) and [[Revive|marker:MAP_MOUNT_SILVER_CAVE_1F:hidden:2]] (northeast)."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Expert Belt",
              "text": "Surf **west** from the entrance and climb the first waterfall. The small [[cave behind it|zone:MAP_MOUNT_SILVER_CAVE_EXPERT_BELT_CHAMBER]] holds the [[Expert Belt|marker:MAP_MOUNT_SILVER_CAVE_EXPERT_BELT_CHAMBER:item:0]]. This is also the only place with wild **Pupitar** (5%).",
              "after": 0
            },
            {
              "kind": "warn",
              "label": "Moltres, Lv. 50",
              "text": "Surf northwest to the shore. Climb up the wall, go north, climb down on the other side and go up the second waterfall. [[Moltres|marker:MAP_MOUNT_SILVER_CAVE_MOLTRES_CHAMBER:wild:146:0]] sits at the bottom of a deep pit. Save, then climb down. It knows AncientPower, Flamethrower, Safeguard and Air Slash. Dusk Balls work very well in caves.",
              "after": 0
            }
          ]
        },
        {
          "title": "Lower mountainside",
          "zone": "MAP_MOUNT_SILVER_CAVE_LOWER_MOUNTAINSIDE",
          "steps": [
            "Go south to the [[Escape Rope|marker:MAP_MOUNT_SILVER_CAVE_LOWER_MOUNTAINSIDE:item:0]] and follow the path up. [[TM76 Stealth Rock|marker:MAP_MOUNT_SILVER_CAVE_LOWER_MOUNTAINSIDE:item:1]] is at the south end of the highest level.",
            "Go north, down the first stairs and into the nearest cave opening. A [[Full Restore|marker:MAP_MOUNT_SILVER_CAVE_1F:item:0]] is inside.",
            "Go back out, down the slope and south. Enter the opening on the **middle** level."
          ]
        },
        {
          "title": "Second floor",
          "zone": "MAP_MOUNT_SILVER_CAVE_2F",
          "steps": [
            "Inside, follow the upper path west, then north. The large stairs lead to an opening in the north wall.",
            "You are now at a deep crater. Climb two stairs to the middle level and walk **counterclockwise** to the [[Max Elixir|marker:MAP_MOUNT_SILVER_CAVE_2F:item:0]].",
            "Go up to the next level and walk **clockwise** to the [[Max Revive|marker:MAP_MOUNT_SILVER_CAVE_2F:item:3]].",
            "Take the stairs in the northwest to the top level. Break the rock in the south for the [[Calcium|marker:MAP_MOUNT_SILVER_CAVE_2F:item:1]], then leave through the opening in the north.",
            "Another opening on the mountainside leads to the [[Protein|marker:MAP_MOUNT_SILVER_CAVE_2F:item:2]] in the east of this floor. A [[Max Potion|marker:MAP_MOUNT_SILVER_CAVE_2F:hidden:0]] in the west and [[Iron|marker:MAP_MOUNT_SILVER_CAVE_2F:hidden:1]] in the northeast are hidden."
          ]
        },
        {
          "title": "Upper mountainside",
          "zone": "MAP_MOUNT_SILVER_CAVE_UPPER_MOUNTAINSIDE",
          "steps": [
            "Go south around the corner and use Rock Climb to reach the [[Pure Incense|marker:MAP_MOUNT_SILVER_CAVE_UPPER_MOUNTAINSIDE:item:0]].",
            "Return to the cave opening in the southeast. Behind it you can climb a wall to a place with three more climbing points.",
            "Hidden here: a [[Rare Candy|marker:MAP_MOUNT_SILVER_CAVE_UPPER_MOUNTAINSIDE:hidden:0]], a [[Max Ether|marker:MAP_MOUNT_SILVER_CAVE_UPPER_MOUNTAINSIDE:hidden:1]] in the north and a [[Hyper Potion|marker:MAP_MOUNT_SILVER_CAVE_UPPER_MOUNTAINSIDE:hidden:2]]."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Dawn Stone",
              "text": "The **western** climb leads to the [[Dawn Stone|marker:MAP_MOUNT_SILVER_CAVE_UPPER_MOUNTAINSIDE:item:1]]. Go back down and take the **middle** climb to the highest opening.",
              "after": 2
            }
          ]
        },
        {
          "title": "Third floor",
          "zone": "MAP_MOUNT_SILVER_CAVE_3F",
          "steps": [
            "Follow the tunnel west and climb the high wall. A [[Max Revive|marker:MAP_MOUNT_SILVER_CAVE_3F:hidden:0]] is hidden in the north. The exit leads to the summit."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Save here",
              "text": "Someone waits on the summit. Heal every Pokémon, check your held items and save before you go out."
            }
          ]
        }
      ],
      "tips": [
        "Larvitar evolves into Pupitar at Lv. 30 and into Tyranitar at Lv. 55."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Surf, and it takes no damage from hail."
        },
        {
          "species": "Machamp",
          "why": "Rock Climb and Rock Smash on one strong Pokémon."
        }
      ],
      "unlocks": [
        "TM47 Steel Wing",
        "TM76 Stealth Rock",
        "Expert Belt",
        "Dawn Stone",
        "Mt. Silver Fly point"
      ]
    },
    {
      "id": "hp13",
      "title": "Mt. Silver Summit: Pokémon Trainer Red",
      "summary": "Cross the snowy ridge at the top of Mt. Silver and battle Red, the strongest trainer in the game.",
      "areas": [
        "MAP_MOUNT_SILVER_CAVE_SUMMIT"
      ],
      "levelCap": 88,
      "sections": [
        {
          "title": "The summit",
          "zone": "MAP_MOUNT_SILVER_CAVE_SUMMIT",
          "steps": [
            "Walk over the narrow ridge. **Red** stands at its end and says nothing. Speak to him to start.",
            "**Hail** falls during the whole battle. It hurts every Pokémon that is not an Ice type and makes Blizzard hit every time. Three of his Pokémon know Blizzard. Your own Rain Dance or Sunny Day stops the hail for a few turns.",
            "When you win, Red disappears without a word and the credits roll again."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Red, Pokémon 1 to 3",
              "text": "**Pikachu Lv. 88** holds a Light Ball, which doubles its power. It has very low Defense: a Ground type takes nothing from Volt Tackle and Thunderbolt and beats it with one Earthquake, but watch for Iron Tail. **Lapras Lv. 80** has a lot of HP and uses Blizzard, Brine, Psychic and Body Slam. Fighting and Electric moves are best. **Snorlax Lv. 82** knows Shadow Ball, Crunch, Blizzard and Giga Impact. Use physical Fighting moves.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Red, Pokémon 4 to 6",
              "text": "**Venusaur Lv. 84** puts you to sleep and heals with Giga Drain. Fire, Ice, Flying and Psychic beat it. **Charizard Lv. 84** takes four times the damage from Rock moves. **Blastoise Lv. 84** has Blizzard against Grass types, so use Electric moves. All three know a very strong move (Frenzy Plant, Blast Burn, Hydro Cannon). After it they must rest for one turn: this is your moment to heal or attack.",
              "after": 2
            }
          ]
        },
        {
          "title": "What you can do now",
          "zone": "MAP_MOUNT_SILVER_CAVE_SUMMIT",
          "steps": [
            "Professor Oak has a **Kanto starter** for you, and Steven has a **Hoenn starter** in the Silph Co. building.",
            "After you have taken Oak's Pokémon, **Mr. Pokémon** on Route 30 gives you an Orb for the Embedded Tower.",
            "Red comes back to the summit each time you win at the Pokémon League."
          ]
        }
      ],
      "tips": [
        "You do not need Lv. 88. A team around Lv. 70 with a Ground, a Fighting, an Electric and a Rock attacker can win with Full Restores and Revives.",
        "The Gym Leaders in the Fighting Dojo and the stronger Elite Four are the best training before this battle."
      ],
      "bosses": [
        {
          "map": "MAP_MOUNT_SILVER_CAVE_SUMMIT",
          "name": "Pokémon Trainer Red"
        }
      ],
      "recommended": [
        {
          "species": "Tyranitar",
          "why": "Its Sand Stream replaces the hail, and Rock moves beat Charizard."
        },
        {
          "species": "Machamp",
          "why": "Close-range Fighting moves for Lapras and Snorlax."
        },
        {
          "species": "Donphan",
          "why": "Immune to Pikachu's Electric moves and strong with Earthquake. Beware of Blizzard."
        }
      ],
      "unlocks": [
        "Kanto Starters",
        "Hoenn Starters",
        "Embedded Tower Quest"
      ]
    },
    {
      "id": "hp14",
      "title": "Kanto & Hoenn Starters and Cerulean Cave (Mewtwo)",
      "summary": "Choose a Kanto and a Hoenn starter, then find the way through Cerulean Cave to Mewtwo.",
      "areas": [
        "MAP_PALLET_TOWN_OAKS_LAB",
        "MAP_SAFFRON_SILPH_CO_HQ",
        "MAP_CERULEAN_CAVE_1F",
        "MAP_CERULEAN_CAVE_2F",
        "MAP_CERULEAN_CAVE_B1F"
      ],
      "levelCap": 70,
      "sections": [
        {
          "title": "Starter from Professor Oak",
          "zone": "MAP_PALLET_TOWN_OAKS_LAB",
          "steps": [
            "After the victory over Red, go to [[Oak's laboratory|zone:MAP_PALLET_TOWN_OAKS_LAB]] in Pallet Town with a free place in your team. Choose [[Bulbasaur, Charmander or Squirtle|marker:MAP_PALLET_TOWN_OAKS_LAB:curated:12]] at Lv. 5."
          ]
        },
        {
          "title": "Starter from Steven",
          "zone": "MAP_SAFFRON_SILPH_CO_HQ",
          "steps": [
            "**Steven** is on the east side of the lobby of [[Silph Co.|zone:MAP_SAFFRON_SILPH_CO_HQ]] in Saffron City. He asks which stone you like: **green** is Treecko, **red** is Torchic and **blue** is Mudkip. You receive the [[Pokémon|marker:MAP_SAFFRON_SILPH_CO_HQ:curated:15]] at Lv. 5."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Beldum",
              "text": "Now visit Steven in the **Pewter Museum**, where he looks at an exhibit. After that he is in the Silph Co. lobby again and trades his [[Beldum with a Dawn Stone|marker:MAP_SAFFRON_SILPH_CO_HQ:npc_imp:9]] for a **Forretress**. Get a Pineco with Headbutt and evolve it at Lv. 31."
            }
          ]
        },
        {
          "title": "Cerulean Cave, first floor",
          "zone": "MAP_CERULEAN_CAVE_1F",
          "intro": "You need all 16 Badges, **Surf, Rock Smash and Rock Climb**. Flash helps, because the cave is dark. Surf south from Route 24 to the entrance northwest of Cerulean City.",
          "steps": [
            "Go north and Surf to the **northeast** corner. Climb the ladder for a detour.",
            "Surf **west** and get out of the water for the [[Nugget|marker:MAP_CERULEAN_CAVE_1F:item:1]]. The ladder in the southwest leads to the [[PP Up|marker:MAP_CERULEAN_CAVE_2F:item:0]] behind another rock.",
            "Back on the first floor, go south and then east to the [[Full Restore|marker:MAP_CERULEAN_CAVE_1F:item:2]] by two crystals. Take the nearest ladder to the north.",
            "Go under the bridge, around it and up the stairs. On the bridge, the way right leads to the [[Max Elixir|marker:MAP_CERULEAN_CAVE_1F:item:0]] and the way left to the [[Sea Incense|marker:MAP_CERULEAN_CAVE_1F:item:3]]. The north end of the bridge is a shortcut to the exit.",
            "Go back to the south end of the bridge and climb the ladder there."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM24 Thunderbolt",
              "text": "On the second floor, break two rocks and take [[TM24|marker:MAP_CERULEAN_CAVE_2F:item:1]]. Return to the first floor by the same ladder.",
              "after": 1
            }
          ]
        },
        {
          "title": "Second floor",
          "zone": "MAP_CERULEAN_CAVE_2F",
          "steps": [
            "Go west to the fork, then south and east. Break two rocks for the [[Odd Incense|marker:MAP_CERULEAN_CAVE_2F:item:3]].",
            "Go along the southwest tunnel to the west wall and north to the [[Ultra Ball|marker:MAP_CERULEAN_CAVE_2F:item:2]].",
            "Return to the fork, go north and then east. The winding tunnel ends in the northwest corner at the ladder down to the lowest floor.",
            "Hidden here: [[Ultra Ball|marker:MAP_CERULEAN_CAVE_2F:hidden:0]], [[PP Up|marker:MAP_CERULEAN_CAVE_2F:hidden:1]], [[Big Pearl|marker:MAP_CERULEAN_CAVE_2F:hidden:2]] and [[Zinc|marker:MAP_CERULEAN_CAVE_2F:hidden:3]] in the east, [[Protein|marker:MAP_CERULEAN_CAVE_2F:hidden:5]] in the northwest."
          ]
        },
        {
          "title": "Lowest floor and Mewtwo",
          "zone": "MAP_CERULEAN_CAVE_B1F",
          "steps": [
            "Climb down in the south for an [[Ultra Ball|marker:MAP_CERULEAN_CAVE_B1F:item:1]], then go east for the [[Dusk Stone|marker:MAP_CERULEAN_CAVE_B1F:item:2]].",
            "Climb on to the north, past the rocks, then east and south. The first way to the east has the [[Max Revive|marker:MAP_CERULEAN_CAVE_B1F:item:0]].",
            "Surf northeast and cross the ridge with two crystals. Climb up to the [[Electirizer|marker:MAP_CERULEAN_CAVE_B1F:item:3]] in the northeast corner. The [[Black Sludge|marker:MAP_CERULEAN_CAVE_B1F:item:4]] in the southeast is also across the water."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Mewtwo, Lv. 70",
              "text": "[[Mewtwo|marker:MAP_CERULEAN_CAVE_B1F:wild:150:0]] waits on the hill in the east. It knows Psycho Cut, Amnesia, Power Swap and Guard Swap. Psycho Cut is its **only attack**, so a **Dark type** takes no damage at all. Save first, lower its HP slowly, put it to sleep and use **Dusk Balls**."
            }
          ]
        }
      ],
      "tips": [
        "Do not use a Dark move that is too strong: Mewtwo's catch rate is very low, and you need it alive.",
        "Mewtwo comes back after another victory at the Pokémon League if you defeated it."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Umbreon",
          "why": "Immune to Psychic moves and hard to beat."
        },
        {
          "species": "Honchkrow",
          "why": "Immune as well, and it can lower Mewtwo's HP with weak moves."
        }
      ],
      "unlocks": [
        "Kanto Starter",
        "Hoenn Starter",
        "Mewtwo (Lv. 70)",
        "TM24 Thunderbolt"
      ]
    },
    {
      "id": "hp15",
      "title": "Legendary Birds & Opposite Tower Legend",
      "summary": "Solve the ice puzzles of the Seafoam Islands for Articuno, then find Zapdos, Moltres and the second great bird of Johto.",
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
      "sections": [
        {
          "title": "Seafoam Islands, first basement",
          "zone": "MAP_SEAFOAM_ISLANDS_B1F",
          "intro": "Go in on the **eastern** island and take the icy stairs down. You need Surf and Strength. An [[Escape Rope|marker:MAP_SEAFOAM_ISLANDS_1F:hidden:0]] is hidden on the top floor.",
          "steps": [
            "Go back to the boulders, turn west and take the **westernmost** ladder. On the next floor, pick up the [[Water Stone|marker:MAP_SEAFOAM_ISLANDS_B2F:item:3]], jump over the ledge and take the ladder in the east.",
            "You are back on the first basement. Climb the rocky ridge to the [[Ice Heal|marker:MAP_SEAFOAM_ISLANDS_B1F:item:7]] and take the ladder in the west."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Three boulders",
              "text": "Push the **right** boulder west, then the **left** boulder north, then the **middle** boulder east. The way to the [[Grip Claw|marker:MAP_SEAFOAM_ISLANDS_B1F:item:6]] in the north is free.",
              "after": 0
            }
          ]
        },
        {
          "title": "Second basement",
          "zone": "MAP_SEAFOAM_ISLANDS_B2F",
          "steps": [
            "Slide **north** over the first ice field and turn east. Skier Cady (Delibird Lv. 53) and Boarder Shaun (Cloyster Lv. 55) stand on the second field.",
            "On the third field, slide **south** to Boarder Bryce (Dewgong Lv. 55, Lapras). Then slide **east** and take the ladder in the northeast."
          ]
        },
        {
          "title": "Third basement",
          "zone": "MAP_SEAFOAM_ISLANDS_B3F",
          "steps": [
            "Go around the first ice field to the southwest and push the boulder **two steps north**. Return to the ladder, slide **west** against the boulder, then **north** to a ladder. Below it is an [[Ultra Ball|marker:MAP_SEAFOAM_ISLANDS_B4F:item:0]].",
            "Climb down the ladder in the southwest."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM13 Ice Beam",
              "text": "Back up, slide **south** and take the ladder in the **southeast**. Go north on the lowest floor for [[TM13|marker:MAP_SEAFOAM_ISLANDS_B4F:item:1]].",
              "after": 1
            },
            {
              "kind": "puzzle",
              "label": "Ice blocks",
              "text": "In the west are three blocks on the ice. Slide into two of them from the north or the south to push them away. Hit the last one from the **east**: it goes into a small alcove. Slide west and go through the narrow passage. On the next field, push the **northeast** block from the south and the **northwest** block from the west. Come from the south, slide to the northern block and move clockwise to the [[Big Pearl|marker:MAP_SEAFOAM_ISLANDS_B3F:item:8]].",
              "after": 1
            }
          ]
        },
        {
          "title": "Articuno",
          "zone": "MAP_SEAFOAM_ISLANDS_B4F",
          "steps": [
            "On the lowest floor, Surf north to the next ridge, go east and climb the ladder on the middle ridge. Go up once more, cross the bridge to the southeast and take two ladders down.",
            "To leave, Surf to the ridge in the northwest and climb up. On the way is a [[Revive|marker:MAP_SEAFOAM_ISLANDS_B3F:item:7]]. Push the last boulder aside with Strength and take the icy stairs in the northwest. The western exit is in the south."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Articuno, Lv. 50",
              "text": "Surf west to the ridge in the south. [[Articuno|marker:MAP_SEAFOAM_ISLANDS_B4F:wild:144:0]] knows AncientPower, Agility, Ice Beam and Reflect. Fire, Electric and Steel moves work well at the start, Rock is too strong (four times). Save first and use Dusk Balls.",
              "after": 1
            }
          ]
        },
        {
          "title": "Zapdos",
          "zone": "MAP_ROUTE_10",
          "steps": [
            "As long as Zapdos is there, Lt. Surge does not appear at this place."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Zapdos, Lv. 50",
              "text": "With 16 Badges, [[Zapdos|marker:MAP_ROUTE_10:wild:145:0]] stands outside the **Power Plant** on Route 10. It knows AncientPower, Charge, Agility and Discharge. Bring a Ground type: it is immune to Discharge and resists AncientPower. Zapdos is outside, so Dusk Balls only work well at night.",
              "after": 0
            }
          ]
        },
        {
          "title": "Moltres",
          "zone": "MAP_MOUNT_SILVER_CAVE_MOLTRES_CHAMBER",
          "steps": [
            "[[Moltres|marker:MAP_MOUNT_SILVER_CAVE_MOLTRES_CHAMBER:wild:146:0]] is in the northwest chamber of Mt. Silver Cave. The way is in the chapter about Mt. Silver."
          ]
        },
        {
          "title": "The second bird of Johto",
          "zone": "MAP_WHIRL_ISLANDS_B3F_LUGIA_CAVE",
          "steps": [
            "**HeartGold:** with the Silver Wing from Pewter City, go to the [[Whirl Islands|zone:MAP_WHIRL_ISLANDS_B3F_LUGIA_CAVE]]. You need Surf, Whirlpool and Flash. **Lugia Lv. 70** knows Aeroblast, Punishment, AncientPower and Safeguard.",
            "**SoulSilver:** with the Rainbow Wing, climb the **Bell Tower** in Ecruteak City to the [[roof|zone:MAP_BELL_TOWER_ROOF]]. **Ho-Oh Lv. 70** knows Sacred Fire, Punishment, AncientPower and Safeguard."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Punishment",
              "text": "Punishment gets stronger with every stat boost on your side. Do not use moves like Calm Mind or Swords Dance against these two."
            }
          ]
        }
      ],
      "tips": [
        "Every one of these Pokémon returns after the next victory at the Pokémon League if you defeated it or ran out of balls."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": [
        "Articuno",
        "Zapdos",
        "Moltres",
        "TM13 Ice Beam",
        "Opposite Tower Legend (Lv. 70)"
      ]
    },
    {
      "id": "hp16",
      "title": "Embedded Tower (Kyogre, Groudon & Rayquaza) & Roamers",
      "summary": "Take the Orb from Mr. Pokémon, find the Embedded Tower below Route 47 and hunt the Pokémon that roam the regions.",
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
      "sections": [
        {
          "title": "The Orb",
          "zone": "MAP_ROUTE_30_MR_POKEMON_HOUSE",
          "steps": [
            "You need the Kanto starter from Professor Oak. Then visit [[Mr. Pokémon's house|zone:MAP_ROUTE_30_MR_POKEMON_HOUSE]] on Route 30. A friend from Hoenn has sent him a gem: the **Blue Orb** in HeartGold or the **Red Orb** in SoulSilver."
          ]
        },
        {
          "title": "Cliff Edge Gate and Route 47",
          "zone": "MAP_ROUTE_47",
          "steps": [
            "Fly to Cianwood City and go through the [[Cliff Edge Gate|zone:MAP_CLIFF_EDGE_GATE]] in the northwest. Chuck meets you at the entrance and wishes you luck. A [[Big Pearl|marker:MAP_CLIFF_EDGE_GATE:hidden:3]] is hidden in the east of the gate.",
            "On the cliff, beat Hiker Devin (three Dunsparce). The [[Revive|marker:MAP_ROUTE_47:item:0]] is by Camper Grant, over the short bridge.",
            "Go through [[Cliff Cave|zone:MAP_CLIFF_CAVE]] down to the beach. Rock Smash in the cave finds Krabby and Kingler, and sometimes a fossil.",
            "From the beach, Surf to the western waterfall. Behind it is the [[White Flute|marker:MAP_ROUTE_47:item:3]]. The [[Wave Incense|marker:MAP_ROUTE_47:item:2]] is in the southwest.",
            "Climb the cliff in the southwest with **Rock Climb**. A Hiker stands at the entrance of the Embedded Tower."
          ]
        },
        {
          "title": "Embedded Tower",
          "zone": "MAP_EMBEDDED_TOWER_KYOGRE_ROOM",
          "steps": [
            "**Heavy Balls** are great for both. Groudon weighs 950 kg and Kyogre 352 kg. Dusk Balls also work, because you are underground."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "HeartGold: Kyogre, Lv. 50",
              "text": "With the Blue Orb, [[Kyogre|marker:MAP_EMBEDDED_TOWER_KYOGRE_ROOM:wild:382:0]] is inside. It brings rain, which makes its **Water Spout** very strong while it has full HP. Lower its HP quickly with Grass or Electric moves. It also knows Aqua Ring, Ice Beam and AncientPower.",
              "after": 0
            },
            {
              "kind": "warn",
              "label": "SoulSilver: Groudon, Lv. 50",
              "text": "With the Red Orb, [[Groudon|marker:MAP_EMBEDDED_TOWER_GROUDON_ROOM:wild:383:0]] is inside. It brings strong sunlight, which makes **Eruption** stronger and your Water moves weaker. It heals with Rest and also knows Earthquake and AncientPower.",
              "after": 0
            },
            {
              "kind": "missable",
              "label": "Rayquaza",
              "text": "Catch the Pokémon of your version and trade for the other one: both must come from the **Embedded Tower**. Show Kyogre and Groudon to Professor Oak together. He gives you the **Jade Orb**, and [[Rayquaza Lv. 50|marker:MAP_EMBEDDED_TOWER_RAYQUAZA_ROOM:wild:384:0]] appears in the tower with Rest, Air Slash, AncientPower and Outrage."
            }
          ]
        },
        {
          "title": "Upper path to the Safari Zone",
          "zone": "MAP_ROUTE_48",
          "steps": [
            "The upper path of Route 47 leads over the bridges past Thom & Kae (Electabuzz, Magmar) to the [[Lagging Tail|marker:MAP_ROUTE_47:item:1]]. Go north to Route 48 and pick up the [[Nugget|marker:MAP_ROUTE_48:item:0]] in the northwest.",
            "The stalls at the [[Safari Zone Gate|marker:MAP_SAFARI_ZONE_GATE:shop]] sell Dusk Balls, Quick Balls and vitamins. Three TinyMushrooms are hidden by the path."
          ]
        },
        {
          "title": "Roaming Pokémon",
          "zone": "MAP_ROUTE_47",
          "steps": [
            "**Raikou** and **Entei** (Lv. 40) roam Johto since you met them in the Burned Tower. **Latias** (HeartGold) or **Latios** (SoulSilver, Lv. 35) roams Kanto since your talk with Steven in Vermilion City.",
            "Open the map in your Pokégear. When you have met one once, you see where it is. It moves when you change the area."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "How to meet them",
              "text": "Walk back and forth between two neighboring routes, for example **Routes 36 and 37**, until the icon is on your route. Put a Pokémon at the front whose level is just below theirs, use a Repel and walk through the grass. Repel keeps the weaker Pokémon away."
            },
            {
              "kind": "tip",
              "label": "They keep the damage",
              "text": "They flee in the first turn, but their HP and status stay as they were. A Quick Ball in the first turn is always worth a try. Mean Look holds Latias and Latios. Raikou and Entei know **Roar** and can end the battle in spite of it, so put them to sleep first."
            }
          ]
        }
      ],
      "tips": [
        "If you defeat Raikou or Entei, they return to the Burned Tower after your next victory at the League. Speak to them there and they roam again.",
        "If you defeat Kyogre, Groudon or Rayquaza, they also return after the next League victory."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": [
        "Kyogre (HG) / Groudon (SS)",
        "Rayquaza (Jade Orb)"
      ]
    },
    {
      "id": "hp17",
      "title": "Gym Leader Rematches (Fighting Dojo)",
      "summary": "Collect the phone numbers of all 16 Gym Leaders and battle their full teams in the Fighting Dojo.",
      "areas": [
        "MAP_SAFFRON_FIGHTING_DOJO"
      ],
      "levelCap": 72,
      "sections": [
        {
          "title": "How it works",
          "zone": "MAP_SAFFRON_FIGHTING_DOJO",
          "steps": [
            "Speak to a Leader at the right place and time and take the phone number. Then **call** on the day that the Leader likes. The Leader comes to the [[Fighting Dojo|zone:MAP_SAFFRON_FIGHTING_DOJO]] in Saffron City and stays there until you win.",
            "Every Leader has six Pokémon. The levels go from 48 to 62, and Blue's from 67 to 72. You can call again and again.",
            "Click a Leader on the map and choose **Rematch** to see the whole team with moves and items."
          ]
        },
        {
          "title": "Johto: where to get the numbers",
          "zone": "MAP_SAFFRON_FIGHTING_DOJO",
          "steps": [
            "**Falkner:** Mondays, Celadon Department Store 4F, after you have the Soul Badge. **Bugsy:** Thursdays, Viridian Forest.",
            "**Whitney:** every day from 12:00 to 4:00 PM, on the left side of the top floor of the Goldenrod Department Store. **Morty:** Mondays and Tuesdays, Bellchime Trail.",
            "**Chuck:** any time, from his wife in Cianwood City. **Jasmine:** every day from 1:00 to 2:00 PM, Olivine Café.",
            "**Pryce:** every day from 6:00 to 10:00 AM, Lake of Rage."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Clair and the double battle",
              "text": "After the battle in Mt. Moon, go to the **Dragon's Den**. Silver is there with Lance and Clair. You and Silver battle the two together. After that you find Clair in the den from 6:00 to 10:00 AM and can ask for her number."
            }
          ]
        },
        {
          "title": "Kanto: where to get the numbers",
          "zone": "MAP_SAFFRON_FIGHTING_DOJO",
          "steps": [
            "For all of them except Sabrina and Janine you need **16 Badges**.",
            "**Sabrina:** Fridays, Olivine Harbor. **Janine:** every day from 4:00 to 6:00 PM, Pokémon League Reception Gate.",
            "**Brock:** every day from 12:00 to 3:00 PM, Diglett's Cave at Route 2. **Misty:** every day from 4:00 to 6:00 PM at the cape on Route 25, but not while Suicune is there.",
            "**Lt. Surge:** every day from 9:00 to 11:00 AM in front of the Power Plant, but not while Zapdos is there. Speak to him with a **Pikachu** as your first Pokémon.",
            "**Erika:** Saturdays and Sundays from 3:00 to 5:00 PM, by the fountain in Celadon City. **Blaine:** Tuesdays, Cinnabar Island.",
            "**Blue:** let Daisy in Pallet Town groom a Pokémon that likes you very much **seven times** (3:00 to 4:00 PM, once a day). She gives you his number."
          ]
        },
        {
          "title": "When to call",
          "zone": "MAP_SAFFRON_FIGHTING_DOJO",
          "steps": [
            "**Morning (4:00 to 10:00 AM):** Pryce on Monday, Misty on Wednesday, Lt. Surge on Friday, Falkner on Saturday, Erika on Sunday.",
            "**Day (10:00 AM to 8:00 PM):** Janine on Monday, Blaine on Tuesday, Jasmine on Wednesday, Bugsy on Thursday, Whitney on Saturday, Sabrina on Sunday.",
            "**Night (8:00 PM to 4:00 AM):** Morty on Tuesday, Chuck on Wednesday, Clair on Friday, Brock on Saturday, Blue on Sunday."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "The hardest teams",
              "text": "[[Blue|marker:MAP_SAFFRON_FIGHTING_DOJO:boss:727]] has Rhyperior and Tyranitar at Lv. 70 and Pidgeot at Lv. 72. [[Jasmine|marker:MAP_SAFFRON_FIGHTING_DOJO:boss:717]] leads up to a Steelix Lv. 62, and [[Blaine|marker:MAP_SAFFRON_FIGHTING_DOJO:boss:726]] has a Magmortar Lv. 62. [[Clair|marker:MAP_SAFFRON_FIGHTING_DOJO:boss:719]] and [[Misty|marker:MAP_SAFFRON_FIGHTING_DOJO:boss:721]] reach Lv. 60. Start with [[Falkner|marker:MAP_SAFFRON_FIGHTING_DOJO:boss:712]] and [[Bugsy|marker:MAP_SAFFRON_FIGHTING_DOJO:boss:713]], whose teams are the weakest."
            },
            {
              "kind": "tip",
              "label": "Two trades",
              "text": "Some Leaders offer a trade after a rematch: **Brock** wants a Bonsly for his [[Rhyhorn|marker:MAP_DIGLETT_CAVE:npc_imp:8]] in Diglett's Cave, and **Lt. Surge** a Pikachu for his [[French Pikachu|marker:MAP_SAFFRON_MAGNET_TRAIN_STATION_1F:npc_imp:7]] at the station in Saffron City."
            }
          ]
        }
      ],
      "tips": [
        "Several Leaders can wait in the Dojo at the same time. Call them on different days and battle them one after the other.",
        "The Dojo is the best place to train for Red and the stronger Elite Four."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": [
        "All 16 Gym Leader Rematches"
      ]
    },
    {
      "id": "hp18",
      "title": "Pokémon League Rematch & Rival Final Battle",
      "summary": "Win the last battle against Silver at the Indigo Plateau and beat the Elite Four and Lance with their strongest teams.",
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
      "sections": [
        {
          "title": "Rival Silver",
          "zone": "MAP_INDIGO_PLATEAU",
          "steps": [
            "First win the battle in Mt. Moon and the double battle with Silver in the **Dragon's Den**. After that he comes to the [[Indigo Plateau|zone:MAP_INDIGO_PLATEAU]] on **Mondays and Wednesdays**.",
            "He stops you on the way to the Elite Four. You can battle him every week."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival Silver",
              "text": "**Sneasel Lv. 55**, **Crobat Lv. 58**, **Magneton Lv. 55**, **Gengar Lv. 56**, **Alakazam Lv. 56** and his **starter Lv. 60**. Crobat badly poisons you with Toxic. Alakazam has Focus Blast against Dark types, and Gengar has Dark Pulse. Strike first with fast Pokémon."
            }
          ]
        },
        {
          "title": "The stronger League",
          "zone": "MAP_POKEMON_LEAGUE_ENTRANCE",
          "steps": [
            "The new teams appear as soon as you have **all eight Kanto Badges**. Everyone has six Pokémon.",
            "As before, you cannot leave between the battles. Buy Full Restores, Revives and Full Heals.",
            "Click a member of the League on the map and choose **Rematch** for the exact moves and items."
          ]
        },
        {
          "title": "Will and Koga",
          "zone": "MAP_POKEMON_LEAGUE_WILL_ROOM",
          "steps": [
            "Heal, then go on to [[Koga|zone:MAP_POKEMON_LEAGUE_KOGA_ROOM]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Will, Lv. 58 to 62",
              "text": "Bronzong, Jynx, Grumpig, Slowbro, Gardevoir and Xatu. **Dark** moves hit nearly all of them. Use Fire against Bronzong and Jynx.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Koga, Lv. 60 to 64",
              "text": "Skuntank, Toxicroak, Swalot, Venomoth, Muk and Crobat. Psychic and Ground moves are best, but **Skuntank** is a Dark type and immune to Psychic. Swalot and Muk carry items that heal them."
            }
          ]
        },
        {
          "title": "Bruno and Karen",
          "zone": "MAP_POKEMON_LEAGUE_BRUNO_ROOM",
          "steps": [
            "Put a Flying or Psychic type at the front for Bruno and a Fighting type for [[Karen|zone:MAP_POKEMON_LEAGUE_KAREN_ROOM]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Bruno, Lv. 61 to 64",
              "text": "Hitmontop, Hitmonlee, Hariyama, Machamp, Lucario and Hitmonchan. Psychic and Flying moves beat them. **Lucario** is a Steel type and takes normal damage from Psychic: use Fire or Ground."
            },
            {
              "kind": "boss",
              "label": "Karen, Lv. 62 to 64",
              "text": "Weavile, Spiritomb, Honchkrow, Umbreon, Absol and Houndoom. Fighting moves beat four of them. **Spiritomb** is Ghost and Dark and has no weakness, so use your strongest neutral attack. Honchkrow is weak to Electric, Ice and Rock."
            }
          ]
        },
        {
          "title": "Champion Lance",
          "zone": "MAP_POKEMON_LEAGUE_LANCE_ROOM",
          "steps": [
            "Heal everything before you enter the last room and save.",
            "Every victory brings back Red and all legendary Pokémon that you defeated by accident."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Lance, Lv. 68 to 75",
              "text": "**Salamence Lv. 72**, **Gyarados Lv. 68**, **Garchomp Lv. 72**, **Altaria Lv. 73**, **Charizard Lv. 68** and **Dragonite Lv. 75**. A fast **Ice** attacker hits four of them four times as hard: Salamence, Garchomp, Altaria and Dragonite. Electric does the same to Gyarados and Rock to Charizard.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "An Amulet Coin doubles the prize money of the whole League.",
        "After Red, the League and the Dojo, the Battle Frontier near Olivine City is the last big challenge."
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_ENTRANCE",
          "name": "Rival Silver"
        }
      ],
      "recommended": [
        {
          "species": "Weavile",
          "why": "Fast Ice moves against Lance's dragons."
        },
        {
          "species": "Magnezone",
          "why": "Beats Gyarados and resists many attacks of the League."
        }
      ],
      "unlocks": []
    }
  ]
};
