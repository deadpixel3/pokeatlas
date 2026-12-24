window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["emerald"] = window.GAME_DATA["emerald"] || {};
window.GAME_DATA["emerald"].guide = {
  "title": "Pokémon Emerald Walkthrough",
  "intro": "A chapter-by-chapter guide to official **Pokémon Emerald**, from your arrival in Littleroot Town through the eight Hoenn Gyms, Team Aqua and Team Magma, the Pokémon League, and the post-game Battle Frontier. Each chapter lists the areas you visit, a suggested level target around the main boss's ace, notable catches, and key items. Because Emerald is a standalone version without a paired release, a few Ruby/Sapphire species (such as Surskit, Meditite, Roselia, Zangoose, and Lunatone) do not appear in the wild. Tap any area chip to jump straight to it on the map.",
  "chapters": [
    {
      "id": "e01",
      "title": "Littleroot Town & Route 101",
      "summary": "Move to Littleroot Town, rescue Professor Birch from a wild Pokémon and choose your first partner.",
      "areas": [
        "MAP_LITTLEROOT_TOWN",
        "MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_1F",
        "MAP_LITTLEROOT_TOWN_MAYS_HOUSE_1F",
        "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB",
        "MAP_ROUTE101"
      ],
      "levelCap": 5,
      "sections": [
        {
          "title": "Your new home",
          "zone": "MAP_LITTLEROOT_TOWN",
          "intro": "The game starts in the back of a moving truck. As a boy you move into the left house, as a girl into the right one.",
          "steps": [
            "Follow Mom inside, go up to your room and **set the clock** on the wall. The game uses it for berries, tides and daily events.",
            "Open the PC in your room and take the **Potion** out of item storage.",
            "Go down. Your father Norman is on TV, and Mom asks you to greet the neighbors.",
            "Visit the [[other house|marker:MAP_LITTLEROOT_TOWN:warp:1]], talk to the mother, then go upstairs and look at the **Poké Ball** on the floor. Your rival comes in. It is **May** if you play as a boy and **Brendan** if you play as a girl."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Free healing",
              "text": "Mom heals your whole party whenever you talk to her at home."
            }
          ]
        },
        {
          "title": "Route 101: choose a starter",
          "zone": "MAP_ROUTE101",
          "steps": [
            "Walk north. A **Zigzagoon Lv. 2** is chasing **Professor Birch** around the grass.",
            "Open his bag and take one of three Pokémon at Lv. 5: [[Treecko|marker:MAP_ROUTE101:starter:treecko]], [[Torchic|marker:MAP_ROUTE101:starter:torchic]] or [[Mudkip|marker:MAP_ROUTE101:starter:mudkip]].",
            "Beat Zigzagoon with your normal attack.",
            "Birch takes you to his [[lab|marker:MAP_LITTLEROOT_TOWN:warp:3]] and lets you keep your partner. He asks you to look for his child on **Route 103**.",
            "The grass holds **Wurmple** and **Poochyena** (45% each) and **Zigzagoon** (10%), all at Lv. 2 and 3. Zigzagoon is useful for a long time: its Ability **Pickup** finds items while it walks with you.",
            "One battle against each is enough for the first level. If your starter is below half of its HP, go back to your bed."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Which starter is easiest?",
              "text": "**Mudkip** has an advantage in three of the first four Gyms and only one weakness once it evolves (Grass). **Torchic** starts slowly against Rock types, but Combusken learns Double Kick at Lv. 16. **Treecko** wins the first Gym easily and has a harder time in the next ones.",
              "after": 4
            },
            {
              "kind": "tip",
              "label": "Which starter?",
              "text": "**Mudkip** is the easiest choice: it is strong against the first Gym and as **Swampert** it has only one weakness, Grass. **Torchic** becomes Fire/Fighting and hits almost everything hard. **Treecko** is fast and beats the first and the last Gym, but suffers in the middle of the game."
            }
          ]
        },
        {
          "title": "Before you leave",
          "zone": "MAP_ROUTE101",
          "steps": [
            "You have no Poké Balls yet, so use the grass only for experience. **Wurmple** and **Poochyena** make up 90% of the wild Pokémon here.",
            "Go up one or two levels, let Mom heal you and head north to **Oldale Town**."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Mudkip",
          "why": "The easiest start. Evolves into Marshtomp (Water/Ground) at Lv. 16."
        },
        {
          "species": "Treecko",
          "why": "Fast. Learns Absorb at Lv. 6 and evolves into Grovyle at Lv. 16."
        },
        {
          "species": "Torchic",
          "why": "Evolves into Combusken (Fire/Fighting) at Lv. 16. Bring a Grass or Water partner early."
        }
      ],
      "unlocks": [
        "Starter Pokémon"
      ]
    },
    {
      "id": "e02",
      "title": "Oldale Town & Route 103",
      "summary": "Beat your rival on Route 103, then return to the lab for the Pokédex and your first Poké Balls.",
      "areas": [
        "MAP_OLDALE_TOWN",
        "MAP_OLDALE_TOWN_POKEMON_CENTER_1F",
        "MAP_OLDALE_TOWN_MART",
        "MAP_ROUTE103",
        "MAP_ROUTE101",
        "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB"
      ],
      "levelCap": 5,
      "sections": [
        {
          "title": "Oldale Town",
          "zone": "MAP_OLDALE_TOWN",
          "steps": [
            "Talk to the Poké Mart employee outside. She shows you the town and gives you a [[Potion|marker:MAP_OLDALE_TOWN:gift:1]].",
            "Heal at the [[Pokémon Center|marker:MAP_OLDALE_TOWN:warp:1]]. The [[Mart|marker:MAP_OLDALE_TOWN:warp:2]] does not sell Poké Balls yet.",
            "A man in the west studies footprints and blocks the way to Route 102. Go **north** instead.",
            "The boy in front of the western exit studies footprints and lets nobody pass. He moves away when you have the Pokédex."
          ]
        },
        {
          "title": "Route 103: first rival battle",
          "zone": "MAP_ROUTE103",
          "steps": [
            "Walk through the grass to the ledge in the north, where your [[rival|marker:MAP_ROUTE103:trainer:1]] is studying Pokémon.",
            "The rest of the route lies behind water. You come back later for the [[Guard Spec.|marker:MAP_ROUTE103:item:1]], the [[PP Up|marker:MAP_ROUTE103:item:2]] and eight trainers on the other side.",
            "**Wingull** (20%) appears here. It becomes Pelipper at Lv. 25 and can learn both Surf and Fly.",
            "The rest of the route lies behind trees and water. You come back much later: eight trainers with Pokémon up to Lv. 15 wait in the east."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival Brendan or May",
              "text": "One **starter at Lv. 5**, always the one that is strong against yours. Neither side has moves with a type advantage yet, so it comes down to Pound, Scratch or Tackle. Being at Lv. 6 or 7 makes the win safe. Use your Potions when your HP is below half.",
              "after": 2
            }
          ]
        },
        {
          "title": "Pokédex, Poké Balls and Running Shoes",
          "zone": "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB",
          "steps": [
            "Go back to **Professor Birch's Lab** in Littleroot Town. You get the **Pokédex**, and your rival gives you **5 Poké Balls**.",
            "When you leave town in the north, Mom hands you the **Running Shoes**. Hold **B** to run.",
            "The Oldale [[Mart|marker:MAP_OLDALE_TOWN_MART:mart:2]] now sells Poké Balls for ₽200, and the road to Route 102 is free."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "First catches",
              "text": "**Zigzagoon** has Pickup and finds items after battles. Keep one or two in your party from now on. **Wingull** (20% on Route 103) knows Water Gun from the start."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ROUTE103",
          "name": "Brendan"
        }
      ],
      "recommended": [
        {
          "species": "Wingull",
          "why": "Route 103, 20%. Water Gun from Lv. 1. Useful in the first Gym."
        },
        {
          "species": "Zigzagoon",
          "why": "Routes 101 to 103. Pickup saves you a lot of money."
        },
        {
          "species": "Poochyena",
          "why": "Routes 101 to 103. Learns Bite at Lv. 13, evolves at Lv. 18."
        }
      ],
      "unlocks": [
        "Pokédex",
        "Running Shoes"
      ]
    },
    {
      "id": "e03",
      "title": "Route 102 & Petalburg City",
      "summary": "Cross Route 102 to Petalburg City, meet your father at his Gym and help Wally catch his first Pokémon.",
      "areas": [
        "MAP_ROUTE102",
        "MAP_PETALBURG_CITY",
        "MAP_PETALBURG_CITY_GYM",
        "MAP_PETALBURG_CITY_POKEMON_CENTER_1F",
        "MAP_PETALBURG_CITY_MART"
      ],
      "levelCap": 9,
      "sections": [
        {
          "title": "Route 102",
          "zone": "MAP_ROUTE102",
          "intro": "The first route with trainers. They fight you when you cross their line of sight.",
          "steps": [
            "Beat the four trainers. Their Pokémon are between Lv. 3 and 5.",
            "Take the [[Potion|marker:MAP_ROUTE102:item:1]] in the southwest and pick the **Oran** and **Pecha Berries** from the soft soil. Plant one of each again.",
            "Look for two rare Pokémon: **Ralts** (4%) and **Seedot** (1%). **Lotad** is much easier to find (20%).",
            "This is a good place for the first catches: **Lotad** (20%) becomes Ludicolo, **Ralts** (4%) becomes Gardevoir, and **Seedot** (1%) becomes Shiftry. Ralts takes patience, but it is one of the best Psychic types of the game.",
            "The first trainers: Youngster Calvin (Poochyena Lv. 5), Bug Catcher Rick (two Wurmple Lv. 4), Lass Tiana (Zigzagoon and Shroomish Lv. 4) and Youngster Allen (Zigzagoon Lv. 4 and Taillow Lv. 3)."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Ralts is worth the time",
              "text": "It knows Growl at first and learns **Confusion** at Lv. 6. It becomes [[Gardevoir|dex:Gardevoir]] at Lv. 30, one of the best special attackers in the game.",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "Run from the grass",
              "text": "Trainers look only in one direction. Walk behind them if your team is weak, and return after a visit to the Pokémon Center."
            }
          ]
        },
        {
          "title": "Petalburg City",
          "zone": "MAP_PETALBURG_CITY",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_PETALBURG_CITY:warp:2]] and visit the [[Mart|marker:MAP_PETALBURG_CITY:warp:3]]. It sells Poké Balls, Repels and Escape Ropes.",
            "The [[Max Revive|marker:MAP_PETALBURG_CITY:item:1]] in the north, the [[Ether|marker:MAP_PETALBURG_CITY:item:2]] in the southwest and a hidden [[Rare Candy|marker:MAP_PETALBURG_CITY:hidden:1]] in the south lie behind the ponds. You need Surf for all three.",
            "Enter the [[Gym|marker:MAP_PETALBURG_CITY:warp:1]]. The Leader is your father, **Norman**."
          ]
        },
        {
          "title": "Helping Wally",
          "zone": "MAP_ROUTE102",
          "steps": [
            "A shy boy named **Wally** comes in. Norman lends him a Zigzagoon and asks you to go along.",
            "On Route 102, Wally catches a **Ralts**. You only watch, and then you both return to the Gym.",
            "Norman does not fight you yet. Collect **four Badges** first. He sends you to **Rustboro City**, where Roxanne leads the Gym."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "The Gym comes later",
              "text": "Norman's team is around Lv. 27 to 31. You return here for your fifth Badge."
            }
          ]
        },
        {
          "title": "West to Route 104",
          "zone": "MAP_PETALBURG_CITY",
          "steps": [
            "At the western exit, a man with sunglasses looks at you and leaves. You will meet him again. Follow the road to the coast."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Ralts",
          "why": "Route 102, 4%. Learns Confusion at Lv. 6. Evolves at Lv. 20 and 30."
        },
        {
          "species": "Lotad",
          "why": "Route 102, 20%. Water/Grass, good for the first Gym. Evolves at Lv. 14."
        },
        {
          "species": "Seedot",
          "why": "Route 102, 1%. You can also trade a Ralts for one in Rustboro City."
        }
      ]
    },
    {
      "id": "e04",
      "title": "Route 104 & Petalburg Woods",
      "summary": "Follow the coast into Petalburg Woods, protect a Devon researcher and reach Rustboro City.",
      "areas": [
        "MAP_ROUTE104",
        "MAP_PETALBURG_WOODS",
        "MAP_ROUTE104_PRETTY_PETAL_FLOWER_SHOP"
      ],
      "levelCap": 9,
      "sections": [
        {
          "title": "Route 104, south",
          "zone": "MAP_ROUTE104",
          "steps": [
            "Go down to the beach. The cottage belongs to the old sailor **Mr. Briney**, who is not at home yet.",
            "**Marill** (20%) lives in the grass here. A [[Heart Scale|marker:MAP_ROUTE104:hidden:5]], a [[Potion|marker:MAP_ROUTE104:hidden:3]] and an [[Antidote|marker:MAP_ROUTE104:hidden:4]] are hidden in the sand.",
            "Beat **Youngster Billy** and **Fisherman Darian**, then go north into the [[woods|marker:MAP_ROUTE104:warp:4]]."
          ]
        },
        {
          "title": "Petalburg Woods",
          "zone": "MAP_PETALBURG_WOODS",
          "steps": [
            "Take the [[Parlyz Heal|marker:MAP_PETALBURG_WOODS:item:4]] in the west. A [[Poké Ball|marker:MAP_PETALBURG_WOODS:hidden:4]] is hidden in the west and a [[Potion|marker:MAP_PETALBURG_WOODS:hidden:1]] in the southeast.",
            "Catch a **Shroomish** (15%). **Slakoth** (5%) is slow because of Truant, but its last evolution is very strong.",
            "In the middle, a **Devon researcher** is looking for Shroomish. A Team Aqua Grunt attacks him, and you step in.",
            "The researcher thanks you with a **Great Ball** and hurries to Rustboro City.",
            "Take the [[Ether|marker:MAP_PETALBURG_WOODS:item:3]] in the northwest. The eastern part with the [[X Attack|marker:MAP_PETALBURG_WOODS:item:2]], the [[Great Ball|marker:MAP_PETALBURG_WOODS:item:1]] and the [[Miracle Seed|marker:MAP_PETALBURG_WOODS:gift:1]] girl is behind trees that need Cut. Two [[TinyMushrooms|marker:MAP_PETALBURG_WOODS:hidden:2]] are hidden there too.",
            "Pokémon of the forest: **Shroomish** (15%) becomes Breloom at Lv. 23 and is excellent in many Gyms. **Slakoth** (5%) becomes Vigoroth at Lv. 18 and later Slaking. **Silcoon** and **Cascoon** (10% each) come from Wurmple.",
            "Bug Catcher Lyle has four Wurmple Lv. 3, James two Nincada Lv. 6."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Aqua Grunt",
              "text": "Only one **Poochyena Lv. 9**. Your starter wins without trouble, and there is no time limit to heal first.",
              "after": 5
            }
          ]
        },
        {
          "title": "Route 104, north",
          "zone": "MAP_ROUTE104",
          "steps": [
            "Visit the [[Pretty Petal Flower Shop|marker:MAP_ROUTE104:warp:1]]. The owner's sister gives you the [[Wailmer Pail|marker:MAP_ROUTE104_PRETTY_PETAL_FLOWER_SHOP:gift:1]] for watering berries. Another sister gives you a berry every day.",
            "The boy next to the shop gives you [[TM09 Bullet Seed|marker:MAP_ROUTE104:gift:3]].",
            "Pick the berries in the soft soil, and take the [[Potion|marker:MAP_ROUTE104:item:4]] in the northwest. A [[Super Potion|marker:MAP_ROUTE104:hidden:1]] and a [[Poké Ball|marker:MAP_ROUTE104:hidden:2]] are hidden nearby.",
            "An old woman in the northeast gives you a [[Chesto Berry|marker:MAP_ROUTE104:gift:1]].",
            "On the bridge, the twins **Gina and Mia** want a double battle (Seedot and Lotad Lv. 6). You need two Pokémon.",
            "The [[PP Up|marker:MAP_ROUTE104:item:1]] and the [[X Accuracy|marker:MAP_ROUTE104:item:3]] in the east need Surf. The [[Poké Ball|marker:MAP_ROUTE104:item:2]] lies behind the eastern exit of the woods, which you reach with Cut.",
            "**Marill** (20%) and **Taillow** (10%) live in the grass. Taillow is the fastest early Flying type, and Marill helps in the Gym of Rustboro City.",
            "The twins Gina and Mia fight as a pair with Seedot and Lotad Lv. 6. You can wait until you have two strong Pokémon."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Berries",
              "text": "Water a planted berry at each stage of growth, and you harvest more. Oran and Pecha Berries are useful now, and rarer ones follow later.",
              "after": 6
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Shroomish",
          "why": "Petalburg Woods, 15%. Absorb, Stun Spore (Lv. 7) and Leech Seed (Lv. 10). Evolves into Breloom at Lv. 23."
        },
        {
          "species": "Marill",
          "why": "Route 104, 20%. With Huge Power it hits twice as hard."
        },
        {
          "species": "Taillow",
          "why": "Route 104 (10%) and Petalburg Woods (5%). Learns Wing Attack at Lv. 13."
        }
      ],
      "unlocks": [
        "Wailmer Pail"
      ]
    },
    {
      "id": "e05",
      "title": "Rustboro City & Roxanne",
      "summary": "Get HM01 Cut, look around Rustboro City and win the Stone Badge from Roxanne.",
      "areas": [
        "MAP_RUSTBORO_CITY",
        "MAP_RUSTBORO_CITY_GYM",
        "MAP_RUSTBORO_CITY_POKEMON_SCHOOL",
        "MAP_RUSTBORO_CITY_CUTTERS_HOUSE",
        "MAP_RUSTBORO_CITY_POKEMON_CENTER_1F",
        "MAP_RUSTBORO_CITY_MART",
        "MAP_RUSTBORO_CITY_FLAT2_2F",
        "MAP_RUSTBORO_CITY_HOUSE1"
      ],
      "levelCap": 15,
      "sections": [
        {
          "title": "Rustboro City",
          "zone": "MAP_RUSTBORO_CITY",
          "intro": "Hoenn's city of stone, with the Devon Corporation in the northwest and the Gym in the northeast.",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_RUSTBORO_CITY:warp:3]]. In the house next to it, the **Cutter** gives you [[HM01 Cut|marker:MAP_RUSTBORO_CITY_CUTTERS_HOUSE:gift:1]].",
            "In the [[Trainers' School|marker:MAP_RUSTBORO_CITY:warp:4]] you get a [[Quick Claw|marker:MAP_RUSTBORO_CITY_POKEMON_SCHOOL:gift:1]] from the teacher. The man with the sunglasses is here too. His name is **Scott**, and he looks for strong trainers.",
            "On 2F of the apartment house in the southwest, a boy gives you a [[Premier Ball|marker:MAP_RUSTBORO_CITY_FLAT2_2F:gift:1]].",
            "In the house in the northeast, a boy trades his **Seedot** for a [[Ralts|marker:MAP_RUSTBORO_CITY_HOUSE1:imp_npc:0]]. Keep your Ralts unless you have two.",
            "An [[X Defend|marker:MAP_RUSTBORO_CITY:item:1]] lies in the southeast. The [[Mart|marker:MAP_RUSTBORO_CITY:warp:2]] has **Super Potions** for ₽700.",
            "In the house next to the Gym, Kobe trades his [[Seedot|marker:MAP_RUSTBORO_CITY_HOUSE1:imp_npc:0]] for your **Ralts**. Seedot is rare on Route 102, but Ralts is the better Pokémon in the long run."
          ]
        },
        {
          "title": "Rustboro Gym",
          "zone": "MAP_RUSTBORO_CITY_GYM",
          "steps": [
            "Three trainers use only Geodude from Lv. 8 to 10. You can walk around them, but the experience is easy with a Water, Grass or Fighting type.",
            "Challenge [[Leader Roxanne|marker:MAP_RUSTBORO_CITY_GYM:trainer:1]] in the north.",
            "You receive the **Stone Badge** and **TM39 Rock Tomb**. The Badge raises Attack a little and allows **Cut** outside battle.",
            "The trainers: Youngster Josh (Geodude Lv. 10), Youngster Tommy (two Geodude Lv. 8) and Hiker Marc (two Geodude Lv. 8). All of them fall to one Water or Grass move. Tommy and Marc give your team the last level before Roxanne."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Roxanne",
              "text": "Two **Geodude Lv. 12** and **Nosepass Lv. 15**. **Water and Grass** do four times the damage to Geodude and double to Nosepass. Rock Tomb is her only strong move: it hits Torchic, Taillow and Wingull hard and lowers Speed. With Torchic, wait until **Combusken** has Double Kick at Lv. 16, or catch a Shroomish, Lotad or Marill. Sturdy only protects against one-hit KO moves in this game, so a strong hit can win at once.",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "With Torchic",
              "text": "Catch **Marill** or **Lotad** and train it to Lv. 12, or bring **Shroomish** with Absorb. Combusken learns Double Kick at Lv. 16, which works too."
            }
          ]
        },
        {
          "title": "Trouble at Devon",
          "zone": "MAP_RUSTBORO_CITY",
          "steps": [
            "Outside, a **Team Aqua Grunt** runs past with stolen goods, and the researcher from the woods runs after him.",
            "Follow them **east** to Route 116."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_RUSTBORO_CITY_GYM",
          "name": "Roxanne"
        }
      ],
      "recommended": [
        {
          "species": "Shroomish",
          "why": "Petalburg Woods. Absorb and Leech Seed beat the whole Gym."
        },
        {
          "species": "Lotad",
          "why": "Route 102. Absorb at Lv. 7."
        },
        {
          "species": "Marill",
          "why": "Route 104. Water Gun at Lv. 10."
        },
        {
          "species": "Wingull",
          "why": "Routes 103 and 104. Water Gun from the start, but weak to Rock moves."
        }
      ],
      "unlocks": [
        "Stone Badge",
        "TM39 Rock Tomb",
        "HM01 Cut"
      ]
    },
    {
      "id": "e06",
      "title": "Route 116, Rusturf Tunnel & the Devon Goods",
      "summary": "Chase the thief into Rusturf Tunnel, bring the goods back to Devon and receive the PokéNav.",
      "areas": [
        "MAP_ROUTE116",
        "MAP_RUSTURF_TUNNEL",
        "MAP_RUSTBORO_CITY",
        "MAP_RUSTBORO_CITY_DEVON_CORP_2F",
        "MAP_RUSTBORO_CITY_DEVON_CORP_3F"
      ],
      "levelCap": 15,
      "sections": [
        {
          "title": "Route 116",
          "zone": "MAP_ROUTE116",
          "steps": [
            "The trainers on this side of the route have Pokémon at Lv. 8 and 9. The meadow is good for training.",
            "**Abra** (10%) teleports away at once, so put it to sleep or throw a ball immediately. **Nincada** (20%) and **Skitty** (2%) live here too.",
            "Take the [[Repel|marker:MAP_ROUTE116:item:2]] in the southwest and the [[X Special|marker:MAP_ROUTE116:item:4]] in the middle. With Cut you also get the [[Ether|marker:MAP_ROUTE116:item:1]], the [[Potion|marker:MAP_ROUTE116:item:5]] and a hidden [[Super Potion|marker:MAP_ROUTE116:hidden:1]].",
            "The [[HP Up|marker:MAP_ROUTE116:item:3]] in the east lies in a closed area. You reach it later through the tunnel.",
            "At the [[tunnel|marker:MAP_ROUTE116:warp:1]], **Mr. Briney** is upset: the Grunt also took his Wingull **Peeko**.",
            "**Whismur** (20%), **Nincada** (20%), **Taillow** (20%) and **Abra** (10%) live here. Abra teleports away, so throw a ball at once. Nincada becomes Ninjask at Lv. 20, and if you have a free place in the team and a spare ball, you get **Shedinja** as well.",
            "**Skitty** (2%) is the rarest one."
          ]
        },
        {
          "title": "Rusturf Tunnel",
          "zone": "MAP_RUSTURF_TUNNEL",
          "steps": [
            "Only **Whismur** lives here, and you can take the [[Poké Ball|marker:MAP_RUSTURF_TUNNEL:item:1]].",
            "Corner the Grunt at the end and beat him. He drops the **Devon Goods** and flees, and Mr. Briney gets Peeko back.",
            "The tunnel ends at a rock. You can break it later with Rock Smash, and the [[Max Ether|marker:MAP_RUSTURF_TUNNEL:item:2]] lies on the other side."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Aqua Grunt",
              "text": "One **Poochyena Lv. 11**. A Fighting move ends the battle at once."
            }
          ]
        },
        {
          "title": "Devon Corporation",
          "zone": "MAP_RUSTBORO_CITY_DEVON_CORP_3F",
          "steps": [
            "In Rustboro City, the researcher gives you a [[Great Ball|marker:MAP_RUSTBORO_CITY:gift:1]] and takes you to the third floor.",
            "**President Stone** gives you the **PokéNav** and two jobs: bring a **Letter** to **Steven** in Dewford Town, and the **Devon Goods** to **Captain Stern** in Slateport City.",
            "Outside, a scientist adds **Match Call** to your PokéNav. Trainers can now call you for a rematch."
          ]
        },
        {
          "title": "Optional: your rival",
          "zone": "MAP_RUSTBORO_CITY",
          "steps": [
            "Your [[rival|marker:MAP_RUSTBORO_CITY:trainer:1]] waits in the south of the city and asks for a battle. It is good experience, and you may decline."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival in Rustboro City",
              "text": "A partner at **Lv. 13** (Wingull, Lotad, Slugma or Torkoal, depending on your choices) and the **starter at Lv. 15**. The starter is strong against yours, so fight it with a second Pokémon: Taillow against Treecko, Shroomish or Lotad against Mudkip, Marill against Torchic."
            }
          ]
        },
        {
          "title": "Back to the coast",
          "zone": "MAP_ROUTE116",
          "steps": [
            "Walk south through Petalburg Woods. With **Cut**, open the eastern side for the [[Miracle Seed|marker:MAP_PETALBURG_WOODS:gift:1]] from a girl, the [[X Attack|marker:MAP_PETALBURG_WOODS:item:2]] and the [[Great Ball|marker:MAP_PETALBURG_WOODS:item:1]].",
            "Visit **Mr. Briney** in his cottage on Route 104. He now takes you across the sea."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Nincada",
              "text": "When it evolves at Lv. 20 and you have a free party slot, a **Shedinja** appears as a second Pokémon."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_RUSTBORO_CITY",
          "name": "Brendan"
        }
      ],
      "recommended": [
        {
          "species": "Taillow",
          "why": "Routes 104 and 116, 20% here. Wing Attack at Lv. 13 is perfect for the next Gym."
        },
        {
          "species": "Abra",
          "why": "Route 116, 10%. Evolves into Kadabra at Lv. 16."
        },
        {
          "species": "Whismur",
          "why": "Rusturf Tunnel. A sturdy Normal type, evolves at Lv. 20."
        }
      ],
      "unlocks": [
        "PokéNav"
      ]
    },
    {
      "id": "e07",
      "title": "Dewford Town & Brawly",
      "summary": "Sail to Dewford Town, get the Old Rod and beat Brawly in his dark Gym.",
      "areas": [
        "MAP_ROUTE105",
        "MAP_ROUTE106",
        "MAP_DEWFORD_TOWN",
        "MAP_DEWFORD_TOWN_POKEMON_CENTER_1F",
        "MAP_DEWFORD_TOWN_HOUSE2",
        "MAP_DEWFORD_TOWN_GYM"
      ],
      "levelCap": 19,
      "sections": [
        {
          "title": "The boat trip",
          "zone": "MAP_ROUTE105",
          "steps": [
            "Mr. Briney sails you south over Routes 105 and 106. On the way, your father calls on the PokéNav.",
            "The trainers, the [[Iron|marker:MAP_ROUTE105:item:1]] and the hidden [[Big Pearl|marker:MAP_ROUTE105:hidden:2]] on Route 105 are for later, when you can Surf.",
            "The swimmers on Routes 105 to 107 can only be reached with Surf. Do not worry about them now."
          ]
        },
        {
          "title": "Dewford Town",
          "zone": "MAP_DEWFORD_TOWN",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_DEWFORD_TOWN:warp:2]]. There is no Poké Mart on the island.",
            "The fisherman next to the Gym gives you the [[Old Rod|marker:MAP_DEWFORD_TOWN:gift:1]] if you say yes.",
            "In the [[house|marker:MAP_DEWFORD_TOWN:warp:4]] in the middle of town, a man gives you a [[Silk Scarf|marker:MAP_DEWFORD_TOWN_HOUSE2:gift:1]], which makes Normal moves stronger.",
            "You can fight **Brawly** now or visit Granite Cave first. The cave is a good place to train if your team is below Lv. 16."
          ]
        },
        {
          "title": "Dewford Gym",
          "zone": "MAP_DEWFORD_TOWN_GYM",
          "intro": "The Gym is dark. It gets a little brighter with every trainer you beat.",
          "steps": [
            "Six trainers have one Pokémon each at Lv. 13: Machop, Meditite or Makuhita. Beat all of them for light and experience.",
            "Challenge [[Leader Brawly|marker:MAP_DEWFORD_TOWN_GYM:trainer:1]] in the northwest.",
            "You receive the **Knuckle Badge** and **TM08 Bulk Up**. Traded Pokémon up to Lv. 30 obey you now, and you can use **Flash** outside battle.",
            "Six trainers stand in the dark, each with one Pokémon at Lv. 13: Machop, Meditite or Makuhita. Every victory makes the room a little brighter. Beat all of them, so you can see Brawly and earn experience."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Brawly",
              "text": "**Machop Lv. 16**, **Meditite Lv. 16** and **Makuhita Lv. 19**. **Flying** moves beat all three: Taillow or Wingull with Wing Attack is ideal. Psychic moves beat Machop and Makuhita, but not Meditite. All of them use **Bulk Up**, so do not let the battle drag on. Meditite's Focus Punch fails if you hit it first. Do not poison or paralyze Machop and Makuhita: Guts makes them stronger. A **Sableye** from Granite Cave is immune to all Fighting moves.",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "Too hard?",
              "text": "Brawly is optional for now. You can deliver the letter and the Devon Goods first and return with stronger Pokémon.",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "Good Pokémon for this Gym",
              "text": "**Wingull** from Route 103 or 104 resists Fighting moves and learns Wing Attack at Lv. 13. **Taillow** with Wing Attack (Lv. 13) and **Abra** or **Ralts** with Psychic moves also work. **Sableye** from Granite Cave is immune to Fighting moves."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_DEWFORD_TOWN_GYM",
          "name": "Brawly"
        }
      ],
      "recommended": [
        {
          "species": "Taillow",
          "why": "Routes 104 and 116. Wing Attack at Lv. 13 beats the whole Gym."
        },
        {
          "species": "Wingull",
          "why": "Route 103 and the sea. Also learns Wing Attack at Lv. 13."
        },
        {
          "species": "Sableye",
          "why": "Granite Cave B1F and B2F. Immune to Normal and Fighting moves."
        },
        {
          "species": "Ralts",
          "why": "Route 102. Resists Fighting. Confusion beats Machop and Makuhita."
        }
      ],
      "unlocks": [
        "Old Rod",
        "Knuckle Badge",
        "TM08 Bulk Up",
        "Flash outside battle"
      ]
    },
    {
      "id": "e08",
      "title": "Route 106 & Granite Cave",
      "summary": "Light up Granite Cave, find Steven and hand him the letter, then sail on to Slateport City.",
      "areas": [
        "MAP_ROUTE106",
        "MAP_GRANITE_CAVE_1F",
        "MAP_GRANITE_CAVE_B1F",
        "MAP_GRANITE_CAVE_B2F",
        "MAP_GRANITE_CAVE_STEVENS_ROOM",
        "MAP_RUSTBORO_CITY_DEVON_CORP_3F"
      ],
      "levelCap": 19,
      "sections": [
        {
          "title": "Route 106",
          "zone": "MAP_ROUTE106",
          "steps": [
            "Go northwest from Dewford Town along the beach. **Fisherman Ned** and **Fisherman Elliot** stand on the shore.",
            "A [[Poké Ball|marker:MAP_ROUTE106:hidden:1]], some [[Stardust|marker:MAP_ROUTE106:hidden:2]] and a [[Heart Scale|marker:MAP_ROUTE106:hidden:3]] are hidden in the sand. The [[Protein|marker:MAP_ROUTE106:item:1]] needs Surf."
          ]
        },
        {
          "title": "Granite Cave",
          "zone": "MAP_GRANITE_CAVE_1F",
          "intro": "Steven is in a room at the back. The way there goes through two dark floors.",
          "steps": [
            "The hiker at the entrance gives you [[HM05 Flash|marker:MAP_GRANITE_CAVE_1F:gift:1]]. Teach it to a Pokémon if you have the Knuckle Badge. Without it, you only see a small circle around you.",
            "Take the [[Escape Rope|marker:MAP_GRANITE_CAVE_1F:item:1]] on 1F and go down the ladder.",
            "On **B1F**, the [[Poké Ball|marker:MAP_GRANITE_CAVE_B1F:item:1]] lies in the south. Go on to **B2F**.",
            "On **B2F**, walk through the big southern hall. An [[Everstone|marker:MAP_GRANITE_CAVE_B2F:hidden:2]] is hidden in a small rock in the middle.",
            "Climb the other ladders back up through B1F to the northern part of 1F, and follow it to **Steven's room**.",
            "1F: **Makuhita** (50%), Zubat, **Abra** (10%) and Geodude. B1F and B2F: **Aron** (40%), Zubat, Makuhita and **Sableye** (10 to 20%).",
            "Aron becomes Lairon at Lv. 32 and Aggron at Lv. 42. Makuhita becomes Hariyama at Lv. 24 and is helpful in the Gyms of Petalburg City and against Team Aqua.",
            "There are no trainers in the cave. Use a Repel if you only want to deliver the letter."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "What to catch",
              "text": "**Aron** (40%) and **Sableye** (10 to 20%) live on the lower floors, **Makuhita** (50%) and **Abra** (10%) on 1F. Aron becomes [[Aggron|dex:Aggron]], one of the toughest Pokémon in Hoenn.",
              "after": 5
            },
            {
              "kind": "warn",
              "label": "Come back with the Mach Bike",
              "text": "B1F has a muddy slope and cracked floor. Behind them, ladders lead to the [[Repel|marker:MAP_GRANITE_CAVE_B2F:item:1]] in the northwest of B2F and to the [[Rare Candy|marker:MAP_GRANITE_CAVE_B2F:item:2]] with another hidden [[Everstone|marker:MAP_GRANITE_CAVE_B2F:hidden:1]] in the northeast.",
              "after": 5
            }
          ]
        },
        {
          "title": "Steven",
          "zone": "MAP_GRANITE_CAVE_STEVENS_ROOM",
          "steps": [
            "Give **Steven** the letter. He thanks you with [[TM47 Steel Wing|marker:MAP_GRANITE_CAVE_STEVENS_ROOM:gift:1]] and registers himself in your PokéNav.",
            "The ladder in his room leads quickly back to the entrance."
          ]
        },
        {
          "title": "Exp. Share and Slateport City",
          "zone": "MAP_RUSTBORO_CITY_DEVON_CORP_3F",
          "steps": [
            "Optional: sail back to Route 104 and visit President Stone in Rustboro City. For delivering the letter you get the [[Exp. Share|marker:MAP_RUSTBORO_CITY_DEVON_CORP_3F:gift:1]]. It is much easier to raise weak Pokémon with it, so the trip is worth it.",
            "Talk to Mr. Briney at the pier and sail to **Slateport City**. You land on the beach of Route 109."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Aron",
          "why": "Granite Cave B1F and B2F, 40%. Evolves at Lv. 32 and 42. Very high Defense."
        },
        {
          "species": "Sableye",
          "why": "Granite Cave B1F and B2F. Dark/Ghost with no weakness in this game."
        },
        {
          "species": "Makuhita",
          "why": "Granite Cave 1F, 50%. Evolves into Hariyama at Lv. 24."
        },
        {
          "species": "Abra",
          "why": "Granite Cave, 10%. Another chance if it got away on Route 116."
        }
      ],
      "unlocks": [
        "HM05 Flash",
        "TM47 Steel Wing"
      ]
    },
    {
      "id": "e09",
      "title": "Route 109, Slateport City & the Oceanic Museum",
      "summary": "Land on Slateport's beach, face Team Aqua in the Oceanic Museum and hand over the Devon Goods.",
      "areas": [
        "MAP_ROUTE109",
        "MAP_ROUTE109_SEASHORE_HOUSE",
        "MAP_SLATEPORT_CITY",
        "MAP_SLATEPORT_CITY_OCEANIC_MUSEUM_1F",
        "MAP_SLATEPORT_CITY_OCEANIC_MUSEUM_2F",
        "MAP_SLATEPORT_CITY_POKEMON_FAN_CLUB",
        "MAP_SLATEPORT_CITY_POKEMON_CENTER_1F",
        "MAP_SLATEPORT_CITY_MART",
        "MAP_SLATEPORT_CITY_HARBOR",
        "MAP_SLATEPORT_CITY_NAME_RATERS_HOUSE",
        "MAP_SLATEPORT_CITY_BATTLE_TENT_LOBBY"
      ],
      "levelCap": 20,
      "sections": [
        {
          "title": "Route 109 beach",
          "zone": "MAP_ROUTE109",
          "steps": [
            "The sunbathers and Tubers around Mr. Briney's boat are easy experience. Take the [[Potion|marker:MAP_ROUTE109:item:2]] in the north.",
            "Hidden in the sand: a [[Revive|marker:MAP_ROUTE109:hidden:1]] in the middle, a [[Great Ball|marker:MAP_ROUTE109:hidden:3]] in the northwest, an [[Ether|marker:MAP_ROUTE109:hidden:4]] and [[Heart Scales|marker:MAP_ROUTE109:hidden:2]] in the northeast. Heart Scales pay for a move teacher later, so collect them.",
            "The little girl near the sand castle gives you [[Soft Sand|marker:MAP_ROUTE109:gift:1]], which makes Ground moves stronger.",
            "In the [[Seashore House|marker:MAP_ROUTE109:warp:1]], beat all three trainers (Lv. 11 to 13). The owner gives you [[6 Soda Pops|marker:MAP_ROUTE109_SEASHORE_HOUSE:gift:1]], and each one restores 60 HP.",
            "The southern trainers and the [[PP Up|marker:MAP_ROUTE109:item:1]] lie in the water, so they need Surf."
          ]
        },
        {
          "title": "Slateport City",
          "zone": "MAP_SLATEPORT_CITY",
          "intro": "A large harbor town. A crowd of Team Aqua Grunts stands in front of the museum.",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_SLATEPORT_CITY:warp:1]] and stock up at the [[Mart|marker:MAP_SLATEPORT_CITY:warp:2]], which sells Great Balls here.",
            "In the **Pokémon Fan Club**, talk to the woman in the north for a [[Soothe Bell|marker:MAP_SLATEPORT_CITY_POKEMON_FAN_CLUB:gift:1]]. Your first Pokémon must like you.",
            "At the market in the southwest, you get a [[Powder Jar|marker:MAP_SLATEPORT_CITY:gift:1]]. The stands sell [[TM10 Hidden Power and TM43 Secret Power|marker:MAP_SLATEPORT_CITY:mart:1]] and [[vitamins|marker:MAP_SLATEPORT_CITY:mart:2]].",
            "In the lobby of the [[Battle Tent|marker:MAP_SLATEPORT_CITY:warp:3]], a sailor gives you [[TM41 Torment|marker:MAP_SLATEPORT_CITY_BATTLE_TENT_LOBBY:gift:1]].",
            "The [[Name Rater|marker:MAP_SLATEPORT_CITY_NAME_RATERS_HOUSE:imp_npc:18]] in the northwest changes the nickname of Pokémon that you caught yourself.",
            "Buy a **Harbor Mail** (₽50) in the Mart. You can swap it in the next city."
          ]
        },
        {
          "title": "Stern's Shipyard",
          "zone": "MAP_SLATEPORT_CITY",
          "steps": [
            "Go to the shipyard in the east and talk to **Dock**. He sends you to **Captain Stern**, who is in the museum."
          ]
        },
        {
          "title": "Oceanic Museum",
          "zone": "MAP_SLATEPORT_CITY_OCEANIC_MUSEUM_1F",
          "steps": [
            "Pay ₽50 at the door. On 1F, a Team Aqua Grunt recognizes you from Rusturf Tunnel and gives you [[TM46 Thief|marker:MAP_SLATEPORT_CITY_OCEANIC_MUSEUM_1F:gift:1]] so that you leave him alone.",
            "Go upstairs and talk to **Captain Stern**. Two Grunts want the Devon Goods, and you fight them one after the other.",
            "**Archie**, the leader of Team Aqua, appears, warns you and leaves. Stern takes the goods.",
            "**Scott** meets you outside and registers himself in your PokéNav."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Two Team Aqua Grunts",
              "text": "First **Carvanha Lv. 15**, then **Zubat Lv. 14** and **Carvanha Lv. 14**. You cannot heal at a Center in between, so go in with full HP. Fighting, Grass, Electric and Bug moves beat Carvanha. Its **Rough Skin** hurts you with every contact move, so use Absorb or Thunder Shock if you can."
            },
            {
              "kind": "tip",
              "label": "A free ball later",
              "text": "A grateful Devon worker now waits on Route 116. You get to him in a few chapters."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Marill",
          "why": "Route 104. Evolves at Lv. 18 and resists everything the Grunts have."
        },
        {
          "species": "Makuhita",
          "why": "Granite Cave 1F. Fighting moves beat Carvanha."
        },
        {
          "species": "Shroomish",
          "why": "Petalburg Woods. Mega Drain at Lv. 16 hits Carvanha without contact."
        }
      ]
    },
    {
      "id": "e10",
      "title": "Route 110 & Mauville City",
      "summary": "Walk under Cycling Road, beat your rival, and get a bike and Rock Smash in Mauville City.",
      "areas": [
        "MAP_ROUTE110",
        "MAP_MAUVILLE_CITY",
        "MAP_MAUVILLE_CITY_BIKE_SHOP",
        "MAP_MAUVILLE_CITY_HOUSE1",
        "MAP_MAUVILLE_CITY_HOUSE2",
        "MAP_MAUVILLE_CITY_GAME_CORNER",
        "MAP_MAUVILLE_CITY_POKEMON_CENTER_1F",
        "MAP_MAUVILLE_CITY_MART",
        "MAP_ROUTE110_TRICK_HOUSE_PUZZLE1",
        "MAP_ROUTE110_TRICK_HOUSE_END"
      ],
      "levelCap": 20,
      "sections": [
        {
          "title": "Route 110",
          "zone": "MAP_ROUTE110",
          "intro": "The bike road runs high above the route. Without a bike, you walk below it.",
          "steps": [
            "A few Team Aqua Grunts stand in the south, but they do not fight. Professor Birch gives you his number if you do not have it.",
            "The grass has the first Electric types: **Electrike** (30%), **Minun** (15%) and **Plusle** (2%). **Gulpin** and **Oddish** are here too.",
            "Take the [[Dire Hit|marker:MAP_ROUTE110:item:1]] in the southeast and the [[Elixir|marker:MAP_ROUTE110:item:3]] in the west. A [[Full Heal|marker:MAP_ROUTE110:hidden:4]], a [[Great Ball|marker:MAP_ROUTE110:hidden:2]] and a [[Revive|marker:MAP_ROUTE110:hidden:1]] are hidden along the eastern side, a [[Poké Ball|marker:MAP_ROUTE110:hidden:3]] in the west.",
            "The [[Rare Candy|marker:MAP_ROUTE110:item:2]] in the middle and [[New Mauville|marker:MAP_ROUTE110:warp:1]] in the northeast need Surf."
          ]
        },
        {
          "title": "Optional: Trick House",
          "zone": "MAP_ROUTE110_TRICK_HOUSE_PUZZLE1",
          "steps": [
            "Enter the [[Trick House|marker:MAP_ROUTE110:warp:2]] in the west and look for the glittering spot. The Trick Master hides under the **desk** the first time.",
            "In the first maze, cut the small trees and find the scroll with the secret code. Then use the code on the locked door.",
            "You get a [[Rare Candy|marker:MAP_ROUTE110_TRICK_HOUSE_END:gift:1]]. Look for the hidden [[Nugget|marker:MAP_ROUTE110_TRICK_HOUSE_END:hidden:1]] in the last room and the [[Orange Mail|marker:MAP_ROUTE110_TRICK_HOUSE_PUZZLE1:item:1]] in the maze."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Seven more puzzles",
              "text": "Each new puzzle opens with a Badge: the second with the Dynamo Badge, and so on. The last one opens when you are the Champion. The prizes include TM12 Taunt, a Magnet and a PP Max."
            }
          ]
        },
        {
          "title": "Your rival",
          "zone": "MAP_ROUTE110",
          "steps": [
            "North of the Trick House, your [[rival|marker:MAP_ROUTE110:trainer:15]] is waiting. Heal first if needed.",
            "After the battle you get the **Itemfinder**, which shows hidden items nearby."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival on Route 110",
              "text": "Three Pokémon: two at **Lv. 18** and the evolved starter at **Lv. 20**. The two partners depend on your choices: **Wingull**, **Lombre** or **Slugma**. An Electric type beats Wingull, a Flying type beats Lombre and Grovyle, and a Water type beats Slugma and Combusken. Marshtomp has only one weakness, Grass."
            }
          ]
        },
        {
          "title": "Mauville City",
          "zone": "MAP_MAUVILLE_CITY",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_MAUVILLE_CITY:warp:2]]. An [[X Speed|marker:MAP_MAUVILLE_CITY:item:1]] lies in the southeast.",
            "At **Rydel's Cycles** in the northeast you get a [[bike|marker:MAP_MAUVILLE_CITY_BIKE_SHOP:gift:1]] for free. The **Mach Bike** is very fast and gets up muddy slopes. The **Acro Bike** jumps and rides over narrow rails.",
            "In the house in the southeast, a man gives you [[HM06 Rock Smash|marker:MAP_MAUVILLE_CITY_HOUSE1:gift:1]].",
            "In the house in the south, a woman trades a [[Coin Case|marker:MAP_MAUVILLE_CITY_HOUSE2:gift:1]] for your **Harbor Mail**.",
            "The [[Game Corner|marker:MAP_MAUVILLE_CITY:warp:6]] sells strong TMs for coins, such as [[TM13 Ice Beam, TM24 Thunderbolt, TM29 Psychic and TM35 Flamethrower|marker:MAP_MAUVILLE_CITY_GAME_CORNER:gift:1]]. TM32 Double Team is cheap, but you find it for free on Route 113."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Which bike?",
              "text": "You can swap for free at any time. Start with the Mach Bike: a tower in the desert and the slopes in Granite Cave need it."
            }
          ]
        },
        {
          "title": "Wally",
          "zone": "MAP_MAUVILLE_CITY",
          "steps": [
            "In front of the Gym, **Wally** wants to prove to his uncle that he is strong enough. Accept the battle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Wally",
              "text": "Only **Ralts Lv. 16** with Confusion and Double Team. Poochyena and Sableye are immune to Confusion, and any strong attack wins."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ROUTE110",
          "name": "Brendan"
        },
        {
          "map": "MAP_MAUVILLE_CITY",
          "name": "Wally"
        }
      ],
      "recommended": [
        {
          "species": "Electrike",
          "why": "Route 110, 30%. Learns Spark at Lv. 20 and evolves at Lv. 26."
        },
        {
          "species": "Poochyena",
          "why": "Route 110. Immune to Psychic moves, evolves at Lv. 18."
        },
        {
          "species": "Sableye",
          "why": "Granite Cave. Immune to Confusion."
        }
      ],
      "unlocks": [
        "Itemfinder",
        "Mach Bike or Acro Bike",
        "HM06 Rock Smash"
      ]
    },
    {
      "id": "e11",
      "title": "Mauville Gym: Wattson",
      "summary": "Switch off the electric barriers in Mauville Gym and beat Wattson for the Dynamo Badge.",
      "areas": [
        "MAP_MAUVILLE_CITY",
        "MAP_MAUVILLE_CITY_GYM",
        "MAP_ROUTE111",
        "MAP_ROUTE112"
      ],
      "levelCap": 24,
      "sections": [
        {
          "title": "Mauville Gym",
          "zone": "MAP_MAUVILLE_CITY_GYM",
          "intro": "Beams of electricity block the way to the Leader. Floor switches turn some beams on and others off.",
          "steps": [
            "Five trainers have Pokémon at Lv. 17: Voltorb, Magnemite, Electrike and a few others.",
            "Stand on the **switch in the lower left corner**. This one press is enough.",
            "Walk north along the **left side**, then to the opening in the middle, and you reach the [[Leader|marker:MAP_MAUVILLE_CITY_GYM:trainer:1]].",
            "The five trainers have Pokémon at Lv. 17: Guitarist Shawn (Voltorb, Magnemite), Battle Girl Vivian (two Meditite), Youngster Ben (Zigzagoon, Gulpin), Guitarist Kirk (Electrike, Voltorb) and Bug Maniac Angelo (Illumise, Volbeat).",
            "**Magnemite** and **Voltorb** can use SonicBoom, which always takes 20 HP. Heal between the battles."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Do not touch the other switches",
              "text": "Each switch that you step on turns all beams around. If you stepped on another one, use the switch in the lower left corner until the northern opening is free.",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "Ground types nearby",
              "text": "**Geodude** and later **Sandshrew** or **Trapinch** are immune to Electric moves. In Granite Cave, Geodude appears on 1F (10%). **Marshtomp** wins this Gym almost alone."
            }
          ]
        },
        {
          "title": "Leader Wattson",
          "zone": "MAP_MAUVILLE_CITY_GYM",
          "steps": [
            "Heal before you talk to him. There are no items in the room.",
            "You receive the **Dynamo Badge** and **TM34 Shock Wave**. The Badge raises Speed a little and allows **Rock Smash** outside battle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Wattson",
              "text": "**Voltorb Lv. 20**, **Electrike Lv. 20**, **Magneton Lv. 22** and **Manectric Lv. 24**. A **Ground** type is immune to all of his Electric moves: Marshtomp, Geodude or Sandshrew. Magneton is Electric/Steel, so Ground does four times the damage. Fire and Fighting also work against it. Shock Wave never misses, and Voltorb may use **Selfdestruct**, so do not leave a weak Pokémon in. Water and Flying types should stay on the bench."
            },
            {
              "kind": "tip",
              "label": "No Ground type?",
              "text": "**Geodude** lives in Granite Cave 1F (10%). **Trapinch** and **Sandshrew** live in the desert, but you cannot get there yet. Grass types such as Oddish resist Electric moves."
            }
          ]
        },
        {
          "title": "After the Badge",
          "zone": "MAP_MAUVILLE_CITY",
          "steps": [
            "**Rock Smash** opens the way north to Route 111 and the tunnel west of Verdanturf Town.",
            "With the bike, you can ride over **Seaside Cycling Road**. Several trainers up there have Magnemite, Voltorb or Plusle and Minun.",
            "Next to the [[flower shop on Route 104|marker:MAP_ROUTE104:warp:1]], a florist now gives you a [[White Herb|marker:MAP_ROUTE104:gift:2]].",
            "The second puzzle in the [[Trick House|marker:MAP_ROUTE110:warp:2]] is open."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_MAUVILLE_CITY_GYM",
          "name": "Wattson"
        }
      ],
      "recommended": [
        {
          "species": "Geodude",
          "why": "Granite Cave 1F. Immune to Electric moves and resists Selfdestruct. Learns Magnitude at Lv. 16."
        },
        {
          "species": "Mudkip",
          "why": "As Marshtomp, it beats the Gym almost alone."
        },
        {
          "species": "Makuhita",
          "why": "Granite Cave 1F. Fighting moves are strong against Magneton."
        },
        {
          "species": "Oddish",
          "why": "Route 110. Resists Electric moves."
        }
      ],
      "unlocks": [
        "Dynamo Badge",
        "TM34 Shock Wave",
        "Rock Smash outside battle"
      ]
    },
    {
      "id": "e12",
      "title": "Route 117, Verdanturf Town & Rusturf Tunnel",
      "summary": "Take a trip west: Day Care, Verdanturf Town and Rusturf Tunnel, where you earn HM04 Strength.",
      "areas": [
        "MAP_ROUTE117",
        "MAP_ROUTE117_POKEMON_DAY_CARE",
        "MAP_VERDANTURF_TOWN",
        "MAP_VERDANTURF_TOWN_POKEMON_CENTER_1F",
        "MAP_VERDANTURF_TOWN_MART",
        "MAP_VERDANTURF_TOWN_FRIENDSHIP_RATERS_HOUSE",
        "MAP_VERDANTURF_TOWN_BATTLE_TENT_LOBBY",
        "MAP_RUSTURF_TUNNEL",
        "MAP_ROUTE116"
      ],
      "levelCap": 24,
      "sections": [
        {
          "title": "Route 117",
          "zone": "MAP_ROUTE117",
          "steps": [
            "Go west from Mauville City. **Oddish** (40%) and **Illumise** (18%) are common here, **Volbeat** and **Seedot** (1% each) very rare.",
            "Pick the berries in the soft soil and take the [[Great Ball|marker:MAP_ROUTE117:item:1]] in the southwest. The [[Revive|marker:MAP_ROUTE117:item:2]] in the northwest is behind a small tree (Cut). A [[Repel|marker:MAP_ROUTE117:hidden:1]] is hidden in the southwest.",
            "The two **Pokémon Breeders** have six Pokémon at Lv. 11 each, which is a lot of easy experience.",
            "In the grass: **Oddish** (40%), **Illumise** (18%), Marill (10%) and the rare **Volbeat** and Seedot (1% each).",
            "Two Pokémon Breeders have six Pokémon at Lv. 11 each, which is quick experience for your weaker Pokémon. The three Triathletes run around with a Doduo Lv. 17 and see you quickly."
          ]
        },
        {
          "title": "Pokémon Day Care",
          "zone": "MAP_ROUTE117_POKEMON_DAY_CARE",
          "steps": [
            "Leave up to two Pokémon with the [[old lady|marker:MAP_ROUTE117_POKEMON_DAY_CARE:imp_npc:21]]. They gain 1 experience point per step, and you pay ₽100 plus ₽100 per level.",
            "If two Pokémon like each other, the [[old man|marker:MAP_ROUTE117:imp_npc:22]] outside has an **Egg** for you."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Moves in the Day Care",
              "text": "A Pokémon learns new moves by itself there and may forget old ones. Do not leave Pokémon with important TM moves."
            }
          ]
        },
        {
          "title": "Verdanturf Town",
          "zone": "MAP_VERDANTURF_TOWN",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_VERDANTURF_TOWN:warp:3]]. A man inside teaches [[Fury Cutter|marker:MAP_VERDANTURF_TOWN_POKEMON_CENTER_1F:imp_npc:4]] once.",
            "In the lobby of the [[Battle Tent|marker:MAP_VERDANTURF_TOWN:warp:1]], you get [[TM45 Attract|marker:MAP_VERDANTURF_TOWN_BATTLE_TENT_LOBBY:gift:1]]. **Scott** is here too.",
            "The woman in the house in the southwest tells you how much a [[Pokémon likes you|marker:MAP_VERDANTURF_TOWN_FRIENDSHIP_RATERS_HOUSE:imp_npc:19]].",
            "The [[Mart|marker:MAP_VERDANTURF_TOWN:warp:2]] sells **Nest Balls**, which are good for low-level Pokémon.",
            "Wally lives with his uncle here. **Wanda**, his cousin, waits in the tunnel for her boyfriend."
          ]
        },
        {
          "title": "Rusturf Tunnel",
          "zone": "MAP_RUSTURF_TUNNEL",
          "steps": [
            "Enter the [[tunnel|marker:MAP_VERDANTURF_TOWN:warp:4]] in the north and use **Rock Smash** on the rocks between Wanda and her boyfriend.",
            "He gives you **HM04 Strength** as thanks. You need the fourth Badge to use it outside battle.",
            "Take the [[Max Ether|marker:MAP_RUSTURF_TUNNEL:item:2]] in the northeast. **Hiker Mike** has Geodude and Machop at Lv. 16."
          ]
        },
        {
          "title": "The upper part of Route 116",
          "zone": "MAP_ROUTE116",
          "steps": [
            "Leave the tunnel by the middle exit. In this closed area you find the [[HP Up|marker:MAP_ROUTE116:item:3]] and hidden [[BlackGlasses|marker:MAP_ROUTE116:hidden:2]].",
            "The Devon worker gives you a [[Repeat Ball|marker:MAP_ROUTE116:gift:1]]. The Rustboro Mart sells **Repeat Balls** and **Timer Balls** from now on.",
            "You can now walk between Rustboro City and Mauville City without a boat. Return to Mauville City and go **north**."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Oddish",
          "why": "Route 117, 40%. Learns Sleep Powder at Lv. 18, evolves at Lv. 21."
        },
        {
          "species": "Illumise",
          "why": "Route 117, 18%."
        },
        {
          "species": "Marill",
          "why": "Route 117, 10%. Evolves into Azumarill at Lv. 18."
        }
      ],
      "unlocks": [
        "HM04 Strength"
      ]
    },
    {
      "id": "e13",
      "title": "Routes 111 & 112 and Fiery Path",
      "summary": "Fight the Winstrate family, avoid the sandstorm and walk through Fiery Path to the north.",
      "areas": [
        "MAP_ROUTE111",
        "MAP_ROUTE111_WINSTRATE_FAMILYS_HOUSE",
        "MAP_ROUTE111_OLD_LADYS_REST_STOP",
        "MAP_ROUTE112",
        "MAP_FIERY_PATH"
      ],
      "levelCap": 25,
      "sections": [
        {
          "title": "Route 111, south",
          "zone": "MAP_ROUTE111",
          "steps": [
            "Break the rocks north of Mauville City.",
            "**Optional:** fight the [[Winstrate family|marker:MAP_ROUTE111:warp:1]], four trainers in a row. Afterwards, go inside and talk to **Victoria** for a [[Macho Brace|marker:MAP_ROUTE111_WINSTRATE_FAMILYS_HOUSE:gift:1]].",
            "The reporters **Gabby and Ty** stop you for a double battle (Magnemite and Whismur). You meet them again on other routes.",
            "Take the [[Elixir|marker:MAP_ROUTE111:item:4]] in the south. The [[HP Up|marker:MAP_ROUTE111:item:3]] behind the pond needs Surf.",
            "A sandstorm blocks the desert in the north. You cannot cross it without special goggles."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Winstrate family",
              "text": "No healing between the four battles. **Victor**: Taillow and Zigzagoon Lv. 16. **Victoria**: Roselia Lv. 17. **Vivi**: Marill, Shroomish and Numel Lv. 15. **Vicky**: Meditite Lv. 18, the strongest one. A Flying type helps against all except Zigzagoon, Marill and Numel."
            }
          ]
        },
        {
          "title": "Route 112",
          "zone": "MAP_ROUTE112",
          "steps": [
            "Go west. **Numel** (75%) lives in the grass and becomes [[Camerupt|dex:Camerupt]] at Lv. 33.",
            "Team Magma guards the **Cable Car**, so you cannot go up the mountain yet.",
            "The [[Nugget|marker:MAP_ROUTE112:item:1]] in the south lies on a ledge. You can only jump down to it from Jagged Pass.",
            "Enter [[Fiery Path|marker:MAP_ROUTE112:warp:2]] in the west.",
            "**Numel** (75%) becomes Camerupt at Lv. 33. The trainers have Pokémon from Lv. 16 to 18: Hiker Brice (Numel, Machop), Hiker Trent (three Geodude), Kindler Bryant (Numel, Slugma), Camper Larry (Nuzleaf), Picnicker Carol (Taillow, Lombre) and Aroma Lady Shayla (Shroomish, Roselia)."
          ]
        },
        {
          "title": "Fiery Path",
          "zone": "MAP_FIERY_PATH",
          "steps": [
            "Walk north through the cave. You need no HM for the way itself.",
            "**Torkoal** (18%), **Machop** (15%), **Koffing** (25%), **Slugma** (10%) and **Grimer** (2%) live here. This is the best place for a Fire type.",
            "**Torkoal** (18%), **Koffing** (25%), **Machop** (15%), **Slugma** (10%) and the rare **Grimer** (2%) live here. Machop is a good choice for the next battles, Torkoal is a very solid Fire type."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Come back with Strength",
              "text": "Boulders block the way to [[TM06 Toxic|marker:MAP_FIERY_PATH:item:1]] in the northwest and the [[Fire Stone|marker:MAP_FIERY_PATH:item:2]] in the southwest. You can move them after the fourth Badge.",
              "after": 2
            }
          ]
        },
        {
          "title": "Route 111, north",
          "zone": "MAP_ROUTE111",
          "steps": [
            "You come out behind the desert. The [[old lady|marker:MAP_ROUTE111_OLD_LADYS_REST_STOP:imp_npc:25]] in the small house lets you rest and heals your party for free, as often as you want.",
            "The boy next to the tree gives you [[TM43 Secret Power|marker:MAP_ROUTE111:gift:2]]. With it you open a **Secret Base** in trees, bushes and caves.",
            "A girl gives you a [[Razz Berry|marker:MAP_ROUTE111:gift:1]].",
            "Go northwest to Route 113. The first ash is already falling."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Machop",
          "why": "Fiery Path, 15%. Useful in the next Gym only against Normal types, but strong later. Evolves at Lv. 28."
        },
        {
          "species": "Torkoal",
          "why": "Fiery Path, 18%. Very high Defense."
        },
        {
          "species": "Numel",
          "why": "Route 112, 75%. Fire/Ground, immune to Electric moves. Evolves at Lv. 33."
        }
      ]
    },
    {
      "id": "e14",
      "title": "Route 113, Fallarbor Town, Route 114 & Meteor Falls",
      "summary": "Walk through the volcanic ash to Fallarbor Town and see what Team Magma wants in Meteor Falls.",
      "areas": [
        "MAP_ROUTE113",
        "MAP_ROUTE113_GLASS_WORKSHOP",
        "MAP_FALLARBOR_TOWN",
        "MAP_FALLARBOR_TOWN_POKEMON_CENTER_1F",
        "MAP_FALLARBOR_TOWN_MART",
        "MAP_FALLARBOR_TOWN_COZMOS_HOUSE",
        "MAP_FALLARBOR_TOWN_MOVE_RELEARNERS_HOUSE",
        "MAP_ROUTE114",
        "MAP_ROUTE114_FOSSIL_MANIACS_HOUSE",
        "MAP_ROUTE114_FOSSIL_MANIACS_TUNNEL",
        "MAP_METEOR_FALLS_1F_1R"
      ],
      "levelCap": 25,
      "sections": [
        {
          "title": "Route 113",
          "zone": "MAP_ROUTE113",
          "steps": [
            "**Spinda** (70%) lives in the ash. Look for **Skarmory** (5%, Lv. 16): Steel/Flying with nine resistances and an excellent Defense.",
            "In the [[Glass Workshop|marker:MAP_ROUTE113:warp:1]], the glassblower gives you a [[Soot Sack|marker:MAP_ROUTE113_GLASS_WORKSHOP:gift:1]]. Every step in ash-covered grass now fills it.",
            "Take the [[Max Ether|marker:MAP_ROUTE113:item:1]] in the middle and the [[Hyper Potion|marker:MAP_ROUTE113:item:3]] in the southwest. The [[Super Repel|marker:MAP_ROUTE113:item:2]] is in the northeast.",
            "Use the Itemfinder: [[TM32 Double Team|marker:MAP_ROUTE113:hidden:2]] is hidden in the northwest, a [[Nugget|marker:MAP_ROUTE113:hidden:3]] in the northeast and an [[Ether|marker:MAP_ROUTE113:hidden:1]] in the north."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Glass flutes",
              "text": "Bring your ash to the [[glassblower|marker:MAP_ROUTE113_GLASS_WORKSHOP:imp_npc:26]]. The **Blue Flute** (250 steps) wakes up sleeping Pokémon as often as you like. The **White Flute** (1,000 steps) attracts wild Pokémon, and the **Black Flute** (1,000 steps) keeps them away."
            }
          ]
        },
        {
          "title": "Fallarbor Town",
          "zone": "MAP_FALLARBOR_TOWN",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_FALLARBOR_TOWN:warp:2]]. **Lanette**, who runs the PC storage system, is here and invites you to her house.",
            "The [[Move Maniac|marker:MAP_FALLARBOR_TOWN_MOVE_RELEARNERS_HOUSE:imp_npc:16]] in the northwest teaches a forgotten move for one **Heart Scale**.",
            "In the [[Mart|marker:MAP_FALLARBOR_TOWN:warp:1]], a tutor teaches [[Metronome|marker:MAP_FALLARBOR_TOWN_MART:imp_npc:8]] once. The Mart also sells **Super Repels**.",
            "Scott is in the Battle Tent. A [[Nugget|marker:MAP_FALLARBOR_TOWN:hidden:1]] is hidden in the southwest, next to Professor Cozmo's house.",
            "**Professor Cozmo** is not at home. He has gone to Meteor Falls with some men."
          ]
        },
        {
          "title": "Route 114",
          "zone": "MAP_ROUTE114",
          "steps": [
            "Leave the town in the west. **Swablu** (40%), **Lotad**, **Lombre** and **Seviper** (9%) live here.",
            "The man with the Poochyena gives you [[TM05 Roar|marker:MAP_ROUTE114:gift:1]].",
            "In the [[Fossil Maniac's house|marker:MAP_ROUTE114:warp:2]], his younger brother gives you [[TM28 Dig|marker:MAP_ROUTE114_FOSSIL_MANIACS_HOUSE:gift:1]]. Dig is a strong Ground move and takes you out of caves.",
            "Take the [[EnergyPowder|marker:MAP_ROUTE114:item:3]] in the northeast. The [[Protein|marker:MAP_ROUTE114:item:2]] in the west is behind a rock (Rock Smash). A [[Carbos|marker:MAP_ROUTE114:hidden:1]] is hidden in the south, a [[Revive|marker:MAP_ROUTE114:hidden:2]] in the west.",
            "The [[Rare Candy|marker:MAP_ROUTE114:item:1]] in the northwest lies above a waterfall, so leave it for later.",
            "Visit **Lanette's house** in the east. She gives you a doll for your Secret Base."
          ]
        },
        {
          "title": "Meteor Falls",
          "zone": "MAP_METEOR_FALLS_1F_1R",
          "steps": [
            "Enter the cave. **Team Magma** has stolen a **Meteorite** from Professor Cozmo. Archie arrives, and both teams hurry to **Mt. Chimney**.",
            "Take the [[Moon Stone|marker:MAP_METEOR_FALLS_1F_1R:item:2]] in the west and the [[Full Heal|marker:MAP_METEOR_FALLS_1F_1R:item:3]] in the northeast.",
            "**Solrock** (20%) is Rock/Psychic with Levitate and very good against the next Gym's Fire types.",
            "[[TM23 Iron Tail|marker:MAP_METEOR_FALLS_1F_1R:item:1]] and the [[PP Up|marker:MAP_METEOR_FALLS_1F_1R:item:4]] are in other parts of the cave that need Surf and Waterfall."
          ]
        },
        {
          "title": "Back to Mt. Chimney",
          "zone": "MAP_ROUTE114",
          "steps": [
            "Walk back through Fallarbor Town and Fiery Path to Route 112, or leave through the other exit to **Route 115** and take the way through Rustboro City and Rusturf Tunnel. The Cable Car is free now."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Route 115",
              "text": "Outside the southern exit, you find a Great Ball, a PP Up and a hidden Heart Scale. Rustboro City is just to the south."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Solrock",
          "why": "Meteor Falls, 20%. Rock moves beat Fire types."
        },
        {
          "species": "Skarmory",
          "why": "Route 113, 5%. A very strong wall."
        },
        {
          "species": "Swablu",
          "why": "Route 114, 40%. Evolves into Altaria (Dragon/Flying) at Lv. 35."
        }
      ]
    },
    {
      "id": "e15",
      "title": "Mt. Chimney & Jagged Pass",
      "summary": "Take the Cable Car up Mt. Chimney, stop Team Magma at the crater and walk down Jagged Pass.",
      "areas": [
        "MAP_MT_CHIMNEY",
        "MAP_JAGGED_PASS"
      ],
      "levelCap": 25,
      "sections": [
        {
          "title": "Mt. Chimney",
          "zone": "MAP_MT_CHIMNEY",
          "intro": "Two teams fight on top of the volcano. Team Magma wants to use the Meteorite in a machine at the crater.",
          "steps": [
            "Heal first, then take the **Cable Car** on Route 112. The Grunts in front of it are gone.",
            "**Archie** and his Grunts are busy. Go around the fight and walk **northwest**.",
            "Two Magma Grunts stand on the path. One of them has a Numel Lv. 20.",
            "Beat Admin [[Tabitha|marker:MAP_MT_CHIMNEY:trainer:2]], then talk to [[Maxie|marker:MAP_MT_CHIMNEY:trainer:1]] in the north.",
            "The tourists on the mountain want to fight as well: Expert Shelby (Meditite, Makuhita Lv. 21), Beauty Melissa (Marill), Beauty Sheila (Shroomish), Beauty Shirley (Numel) and Hiker Sawyer (Geodude), all at Lv. 21."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Magma Admin Tabitha",
              "text": "**Numel Lv. 18**, **Poochyena Lv. 20**, **Numel Lv. 22** and **Zubat Lv. 22**. Water moves do four times the damage to Numel. Fighting beats Poochyena, and Electric or Rock beats Zubat.",
              "after": 4
            },
            {
              "kind": "boss",
              "label": "Magma Leader Maxie",
              "text": "**Mightyena Lv. 24**, **Zubat Lv. 24** and **Camerupt Lv. 25**. Camerupt is Fire/Ground: one Water move is often enough, and Electric moves do nothing. Its Magnitude is dangerous for Fire, Electric, Rock and Steel types. A Fighting type beats Mightyena.",
              "after": 4
            }
          ]
        },
        {
          "title": "The Meteorite",
          "zone": "MAP_MT_CHIMNEY",
          "steps": [
            "Team Magma leaves, and Archie thanks you. Take the **Meteorite** out of the machine.",
            "The old woman in the south now sells [[Lava Cookies|marker:MAP_MT_CHIMNEY:gift:1]] for ₽200. They heal every status problem.",
            "New trainers appear on the summit, such as **Expert Shelby** with Meditite and Makuhita Lv. 21."
          ]
        },
        {
          "title": "Jagged Pass",
          "zone": "MAP_JAGGED_PASS",
          "steps": [
            "Leave the summit in the south. You jump down ledges all the way, so explore each level before you go on.",
            "Take the [[Burn Heal|marker:MAP_JAGGED_PASS:item:1]] in the east. A [[Full Heal|marker:MAP_JAGGED_PASS:hidden:1]] and a [[Great Ball|marker:MAP_JAGGED_PASS:hidden:2]] are hidden on the western side.",
            "**Spoink** (20%) and **Machop** (25%) live in the grass.",
            "The rails and bumpy slopes need the **Acro Bike** if you want to climb back up.",
            "At the bottom, go west to **Lavaridge Town**. The ledge to the southeast leads to the [[Nugget|marker:MAP_ROUTE112:item:1]] on Route 112.",
            "**Spoink** (20%) lives only here. It becomes Grumpig at Lv. 32 and resists the Psychic moves of a later Gym. **Machop** (25%) and Numel (55%) are common.",
            "Trainers: Hiker Eric (Geodude, Baltoy Lv. 20), Camper Ethan (Zigzagoon, Taillow Lv. 20), Picnicker Diana (Shroomish, Oddish, Swablu Lv. 19), Picnicker Autumn (Shroomish Lv. 21) and Triathlete Julio (Magnemite Lv. 21)."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Return the Meteorite",
              "text": "Bring it to Professor Cozmo in Fallarbor Town. He gives you [[TM27 Return|marker:MAP_FALLARBOR_TOWN_COZMOS_HOUSE:gift:1]], which gets very strong when a Pokémon likes you.",
              "after": 5
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_MT_CHIMNEY",
          "name": "Tabitha"
        },
        {
          "map": "MAP_MT_CHIMNEY",
          "name": "Maxie"
        }
      ],
      "recommended": [
        {
          "species": "Marill",
          "why": "As Azumarill, its Water moves do four times the damage to Numel and Camerupt."
        },
        {
          "species": "Lotad",
          "why": "Lombre takes normal damage from Fire and also has Water moves."
        },
        {
          "species": "Spoink",
          "why": "Jagged Pass, 20%. Psychic type, evolves at Lv. 32."
        }
      ]
    },
    {
      "id": "e16",
      "title": "Lavaridge Town & Flannery",
      "summary": "Relax at the hot springs, get a Wynaut Egg and beat Flannery in the Lavaridge Gym.",
      "areas": [
        "MAP_LAVARIDGE_TOWN",
        "MAP_LAVARIDGE_TOWN_GYM_1F",
        "MAP_LAVARIDGE_TOWN_GYM_B1F",
        "MAP_LAVARIDGE_TOWN_POKEMON_CENTER_1F",
        "MAP_LAVARIDGE_TOWN_HERB_SHOP",
        "MAP_LAVARIDGE_TOWN_MART",
        "MAP_LAVARIDGE_TOWN_HOUSE"
      ],
      "levelCap": 29,
      "sections": [
        {
          "title": "Lavaridge Town",
          "zone": "MAP_LAVARIDGE_TOWN",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_LAVARIDGE_TOWN:warp:4]]. Its back door leads to the hot springs. An [[Ice Heal|marker:MAP_LAVARIDGE_TOWN:hidden:1]] is hidden there.",
            "The old woman next to the sand bath gives you an [[Egg|marker:MAP_LAVARIDGE_TOWN:egg:1]] if you have room in your party. It hatches into **Wynaut**.",
            "In the [[Herb Shop|marker:MAP_LAVARIDGE_TOWN:warp:1]], an old man gives you [[Charcoal|marker:MAP_LAVARIDGE_TOWN_HERB_SHOP:gift:1]]. The herbs are cheap and strong, but Pokémon do not like the bitter taste.",
            "In the house in the southeast, a tutor teaches [[Mimic|marker:MAP_LAVARIDGE_TOWN_HOUSE:imp_npc:7]] once.",
            "The [[Mart|marker:MAP_LAVARIDGE_TOWN:warp:3]] sells **Revives** and **Super Repels**."
          ]
        },
        {
          "title": "Lavaridge Gym",
          "zone": "MAP_LAVARIDGE_TOWN_GYM_1F",
          "intro": "The Gym has two floors. Holes in the sand drop you to the lower floor, and hot steam lifts you back up.",
          "steps": [
            "From the entrance, go up to the hole in the **middle** of the room and fall down.",
            "Below, walk **north** to the next steam vent and ride up.",
            "Up here, take the hole in the **north**, then walk **east** through the lower floor to the next vent.",
            "Use the hole in the northeast, jump down the ledge below, and the last vent takes you to [[Flannery|marker:MAP_LAVARIDGE_TOWN_GYM_1F:trainer:1]]."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Trainers in the sand",
              "text": "Some trainers hide in the sand baths and attack when you walk past. They have Slugma, Numel, Kecleon or Meditite at Lv. 22 and 23. The western half of the Gym only has trainers, so go there if you want experience."
            }
          ]
        },
        {
          "title": "Leader Flannery",
          "zone": "MAP_LAVARIDGE_TOWN_GYM_1F",
          "steps": [
            "You receive the **Heat Badge** and **TM50 Overheat**. Traded Pokémon up to Lv. 50 obey, and **Strength** works outside battle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Flannery",
              "text": "**Numel Lv. 24**, **Slugma Lv. 24**, **Camerupt Lv. 26** and **Torkoal Lv. 29**. All of them know **Overheat**, a very strong attack that weakens their own Special Attack each time. Survive the first hit, and the next ones are much weaker. **Water** is best, but **Sunny Day** halves its damage for five turns. **Ground** moves beat all four Pokémon and do not care about the sun. Torkoal has a very high Defense and White Herb, so use special moves against it. Attract makes Pokémon of the other gender lose turns."
            }
          ]
        },
        {
          "title": "Your rival",
          "zone": "MAP_LAVARIDGE_TOWN",
          "steps": [
            "Outside, your rival gives you the **Go-Goggles**. Now you can walk through the sandstorm on Route 111.",
            "You have **four Badges**, so your father accepts your challenge. The next chapter shows a detour through the desert on the way to him."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_LAVARIDGE_TOWN_GYM_1F",
          "name": "Flannery"
        }
      ],
      "recommended": [
        {
          "species": "Marill",
          "why": "Azumarill resists Fire and is strong against the whole Gym."
        },
        {
          "species": "Geodude",
          "why": "Graveler resists Fire and has Ground and Rock moves."
        },
        {
          "species": "Mudkip",
          "why": "Marshtomp: Water and Ground moves in one Pokémon."
        },
        {
          "species": "Lotad",
          "why": "Lombre does not fear Fire and beats Camerupt with one Water move."
        }
      ],
      "unlocks": [
        "Heat Badge",
        "TM50 Overheat",
        "Go-Goggles",
        "Strength outside battle"
      ]
    },
    {
      "id": "e18",
      "title": "Route 111 Desert & Mirage Tower",
      "summary": "Use the Go-Goggles in the desert, choose a fossil in Mirage Tower and revive it in Rustboro City.",
      "areas": [
        "MAP_FIERY_PATH",
        "MAP_ROUTE111",
        "MAP_MIRAGE_TOWER_1F",
        "MAP_MIRAGE_TOWER_2F",
        "MAP_MIRAGE_TOWER_3F",
        "MAP_MIRAGE_TOWER_4F",
        "MAP_RUSTBORO_CITY_DEVON_CORP_2F"
      ],
      "levelCap": 29,
      "sections": [
        {
          "title": "Fiery Path with Strength",
          "zone": "MAP_FIERY_PATH",
          "steps": [
            "Push the boulders in the west of [[Fiery Path|marker:MAP_ROUTE112:warp:2]] to get [[TM06 Toxic|marker:MAP_FIERY_PATH:item:1]] and the [[Fire Stone|marker:MAP_FIERY_PATH:item:2]]."
          ]
        },
        {
          "title": "The desert",
          "zone": "MAP_ROUTE111",
          "intro": "The desert lies in the middle of Route 111. The storm hurts all Pokémon except Rock, Ground and Steel types in every battle.",
          "steps": [
            "Enter from the north or the south. The Go-Goggles protect you.",
            "Take [[TM37 Sandstorm|marker:MAP_ROUTE111:item:1]] in the southeast and the [[Stardust|marker:MAP_ROUTE111:item:2]] in the west.",
            "Hidden items: a [[Rare Candy|marker:MAP_ROUTE111:hidden:3]] in the east, a [[Protein|marker:MAP_ROUTE111:hidden:2]] and [[Stardust|marker:MAP_ROUTE111:hidden:1]] in the middle.",
            "Catch a **Trapinch** (35%). It is slow at first, but becomes [[Flygon|dex:Flygon]] at Lv. 45, a fast Ground/Dragon type. **Cacnea** (6%) and **Baltoy** (24%) live only here.",
            "Remember the closed [[Desert Ruins|marker:MAP_ROUTE111:warp:2]] in the southeast.",
            "**Trapinch** (35%) becomes Vibrava at Lv. 35 and **Flygon** at Lv. 45. **Baltoy** (24%) becomes Claydol at Lv. 36. **Cacnea** (6%) and **Sandshrew** (35%) complete the list.",
            "The sandstorm hurts every Pokémon that is not a Rock, Ground or Steel type a little after each turn. That is another reason to use a Ground type here."
          ]
        },
        {
          "title": "Mirage Tower",
          "zone": "MAP_MIRAGE_TOWER_1F",
          "intro": "The tower appears only sometimes. If you do not see it in the northwestern part of the desert, leave the route and come back.",
          "steps": [
            "Bring the **Mach Bike** and a Pokémon with **Rock Smash**.",
            "On **2F**, ride over the cracked floor at full speed. If you stop, you fall down.",
            "On **3F**, avoid the few cracks and break the rocks in the west to reach the stairs.",
            "On **4F**, break the rock and choose one fossil: the [[Root Fossil|marker:MAP_MIRAGE_TOWER_4F:gift:1]] or the [[Claw Fossil|marker:MAP_MIRAGE_TOWER_4F:gift:2]].",
            "Only **Sandshrew** and **Trapinch** (50% each, Lv. 20 to 24) live in the tower. There are no trainers."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "One fossil now, one much later",
              "text": "The tower sinks into the sand after your choice. The other fossil is waiting in a place that opens **after the Hall of Fame**.",
              "after": 4
            },
            {
              "kind": "tip",
              "label": "Which fossil?",
              "text": "**Root Fossil: Lileep**, Rock/Grass with good defenses. **Claw Fossil: Anorith**, Rock/Bug with high Attack.",
              "after": 4
            }
          ]
        },
        {
          "title": "Revive the fossil",
          "zone": "MAP_RUSTBORO_CITY_DEVON_CORP_2F",
          "steps": [
            "Go through Verdanturf Town and Rusturf Tunnel to Rustboro City.",
            "Give the fossil to the scientist on the second floor of [[Devon Corp.|marker:MAP_RUSTBORO_CITY_DEVON_CORP_2F:imp_npc:23]] Leave the floor and come back, and your Pokémon is ready at **Lv. 20**.",
            "Walk south through Petalburg Woods to **Petalburg City**."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Trapinch",
          "why": "Desert (35%) and Mirage Tower (50%). Evolves at Lv. 35 and 45."
        },
        {
          "species": "Anorith",
          "why": "Claw Fossil. Evolves into Armaldo at Lv. 40."
        },
        {
          "species": "Lileep",
          "why": "Root Fossil. Evolves into Cradily at Lv. 40."
        },
        {
          "species": "Cacnea",
          "why": "Desert, 6%. Evolves into Cacturne (Grass/Dark) at Lv. 32."
        }
      ],
      "unlocks": [
        "Root Fossil or Claw Fossil"
      ]
    },
    {
      "id": "e17",
      "title": "Petalburg Gym: Norman",
      "summary": "Battle through your father's Gym, win the Balance Badge and receive HM03 Surf.",
      "areas": [
        "MAP_PETALBURG_CITY",
        "MAP_PETALBURG_CITY_GYM",
        "MAP_LITTLEROOT_TOWN",
        "MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_1F",
        "MAP_LITTLEROOT_TOWN_MAYS_HOUSE_1F"
      ],
      "levelCap": 31,
      "sections": [
        {
          "title": "Petalburg Gym",
          "zone": "MAP_PETALBURG_CITY_GYM",
          "intro": "The Gym has seven rooms. A sign on each door tells you what the trainer inside is good at. After a win, the next two doors open.",
          "steps": [
            "You need to win in **three rooms** to reach Norman.",
            "An easy way: right door (**Accuracy**, Delcatty Lv. 26), right door (**Recovery**, Slakoth Lv. 26), then **One-Hit KO** (Vigoroth Lv. 26).",
            "The other rooms have Swellow (Speed), Spinda (Confusion), Wigglytuff (Defense) and Zangoose (Strength). Each trainer has one Pokémon, so you can beat all seven for experience.",
            "Go out and heal before you talk to [[Norman|marker:MAP_PETALBURG_CITY_GYM:trainer:1]].",
            "Each room has one Cooltrainer with one Pokémon at **Lv. 26**: Mary (Delcatty), Randall (Swellow), Parker (Spinda), Alexia (Wigglytuff), George (Slakoth), Jody (Zangoose) and Berke (Vigoroth).",
            "You can leave at any time and heal in the Pokémon Center. The doors you opened stay open."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Norman",
              "text": "**Spinda Lv. 27**, **Vigoroth Lv. 27**, **Linoone Lv. 29** and **Slaking Lv. 31**. All are Normal types, so **Fighting** moves are the answer: Hariyama, Machoke, Combusken or Breloom. **Slaking** has 150 base HP and 160 base Attack, but Truant lets it move only **every second turn**. Use Protect or Dig when it attacks, and hit it when it rests. **Counter** sends physical damage back twice as strong, so finish it with one hit or use special moves. Stop Linoone before it uses **Belly Drum**. Sableye is immune to Facade, Slash and Headbutt.",
              "after": 4
            }
          ]
        },
        {
          "title": "HM03 Surf",
          "zone": "MAP_PETALBURG_CITY",
          "steps": [
            "You receive the **Balance Badge** and **TM42 Facade**. The Badge raises Defense a little and allows **Surf** outside battle.",
            "Wally's father comes in and takes you to his house next door. There he gives you **HM03 Surf**.",
            "In Petalburg City, you can now get the [[Max Revive|marker:MAP_PETALBURG_CITY:item:1]], the [[Ether|marker:MAP_PETALBURG_CITY:item:2]] and the hidden [[Rare Candy|marker:MAP_PETALBURG_CITY:hidden:1]] behind the ponds."
          ]
        },
        {
          "title": "A visit home",
          "zone": "MAP_LITTLEROOT_TOWN",
          "steps": [
            "Go to Mom in Littleroot Town. She gives you the **Amulet Coin** ([[Brendan's house|marker:MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_1F:gift:1]] or [[May's house|marker:MAP_LITTLEROOT_TOWN_MAYS_HOUSE_1F:gift:1]]). It doubles your prize money when the holder takes part in the battle.",
            "Trainers in your PokéNav now offer rematches with stronger teams."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_PETALBURG_CITY_GYM",
          "name": "Norman"
        }
      ],
      "recommended": [
        {
          "species": "Makuhita",
          "why": "Hariyama (Lv. 24) has a lot of HP and strong Fighting moves."
        },
        {
          "species": "Shroomish",
          "why": "Breloom (Lv. 23) learns Mach Punch when it evolves."
        },
        {
          "species": "Machop",
          "why": "Fiery Path. Machoke from Lv. 28."
        },
        {
          "species": "Sableye",
          "why": "Immune to Normal moves."
        }
      ],
      "unlocks": [
        "Balance Badge",
        "TM42 Facade",
        "HM03 Surf"
      ]
    },
    {
      "id": "e17b",
      "title": "Surf Detours: Routes 105–108, Abandoned Ship & New Mauville",
      "summary": "Optional: use Surf to collect items, visit the Abandoned Ship and switch off New Mauville.",
      "areas": [
        "MAP_ROUTE104",
        "MAP_ROUTE115",
        "MAP_ROUTE105",
        "MAP_ROUTE106",
        "MAP_DEWFORD_TOWN_HALL",
        "MAP_ROUTE107",
        "MAP_ROUTE108",
        "MAP_ABANDONED_SHIP_CORRIDORS_1F",
        "MAP_ABANDONED_SHIP_ROOMS_1F",
        "MAP_ABANDONED_SHIP_ROOMS2_1F",
        "MAP_ABANDONED_SHIP_CORRIDORS_B1F",
        "MAP_ABANDONED_SHIP_ROOMS_B1F",
        "MAP_ABANDONED_SHIP_ROOMS2_B1F",
        "MAP_ABANDONED_SHIP_ROOM_B1F",
        "MAP_ABANDONED_SHIP_CAPTAINS_OFFICE",
        "MAP_MAUVILLE_CITY",
        "MAP_ROUTE110",
        "MAP_NEW_MAUVILLE_ENTRANCE",
        "MAP_NEW_MAUVILLE_INSIDE",
        "MAP_ROUTE111"
      ],
      "levelCap": 31,
      "sections": [
        {
          "title": "Routes 104 and 115",
          "zone": "MAP_ROUTE115",
          "steps": [
            "On Route 104, surf to the [[PP Up|marker:MAP_ROUTE104:item:1]] and the [[X Accuracy|marker:MAP_ROUTE104:item:3]] in the northeast.",
            "North of Rustboro City, surf along **Route 115** to the northern beach. There you find [[TM01 Focus Punch|marker:MAP_ROUTE115:item:2]] and the [[Heal Powder|marker:MAP_ROUTE115:item:6]].",
            "The [[PP Up|marker:MAP_ROUTE115:item:5]] lies near the exit of Meteor Falls, and the [[Great Ball|marker:MAP_ROUTE115:item:4]] is behind a rock (Rock Smash). A [[Heart Scale|marker:MAP_ROUTE115:hidden:1]] is hidden on the western side.",
            "The [[Iron|marker:MAP_ROUTE115:item:3]] in the middle needs the **Mach Bike** for a muddy slope.",
            "**Jigglypuff** (10%), **Swellow** and **Swablu** live in the northern grass."
          ]
        },
        {
          "title": "Routes 105 to 107 and Dewford Hall",
          "zone": "MAP_DEWFORD_TOWN_HALL",
          "steps": [
            "Surf south from Route 104. Take the [[Iron|marker:MAP_ROUTE105:item:1]] and look for the hidden [[Big Pearl|marker:MAP_ROUTE105:hidden:2]] on Route 105, and the [[Protein|marker:MAP_ROUTE106:item:1]] on Route 106.",
            "In [[Dewford Hall|marker:MAP_DEWFORD_TOWN:warp:1]], a man gives you [[TM36 Sludge Bomb|marker:MAP_DEWFORD_TOWN_HALL:gift:1]]. He only comes after you have beaten Norman.",
            "Swimmers with Pokémon between Lv. 24 and 27 wait on the way east."
          ]
        },
        {
          "title": "Abandoned Ship",
          "zone": "MAP_ABANDONED_SHIP_CAPTAINS_OFFICE",
          "intro": "A wreck in the middle of Route 108. Many trainers explore it.",
          "steps": [
            "On Route 108, take the [[Star Piece|marker:MAP_ROUTE108:item:1]] and look for the hidden [[Rare Candy|marker:MAP_ROUTE108:hidden:1]].",
            "On 1F, take the [[Revive|marker:MAP_ABANDONED_SHIP_ROOMS2_1F:item:1]] and the [[Harbor Mail|marker:MAP_ABANDONED_SHIP_ROOMS_1F:item:1]].",
            "Go out on the deck and into the **Captain's Office** for the [[Storage Key|marker:MAP_ABANDONED_SHIP_CAPTAINS_OFFICE:item:1]].",
            "On B1F, use the key on the locked room and take [[TM13 Ice Beam|marker:MAP_ABANDONED_SHIP_ROOM_B1F:item:1]], one of the best TMs of the game. The other rooms have an [[Escape Rope|marker:MAP_ABANDONED_SHIP_ROOMS_B1F:item:1]] and a [[Dive Ball|marker:MAP_ABANDONED_SHIP_ROOMS2_B1F:item:1]].",
            "The flooded room hides more, but you need **Dive**. Come back after the seventh Badge."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Who should learn Ice Beam?",
              "text": "A Water type with good Special Attack, such as Tentacruel, Pelipper or Marshtomp. It decides many battles later, above all against Dragon and Flying types."
            }
          ]
        },
        {
          "title": "New Mauville",
          "zone": "MAP_NEW_MAUVILLE_INSIDE",
          "steps": [
            "In Mauville City, **Wattson** stands outside and gives you the [[Basement Key|marker:MAP_MAUVILLE_CITY:gift:1]].",
            "Surf east below Cycling Road on Route 110. Take the [[Rare Candy|marker:MAP_ROUTE110:item:2]] on the way and enter [[New Mauville|marker:MAP_ROUTE110:warp:1]].",
            "Floor buttons open blue and green gates. Step on **blue** near the entrance, **green** in the lower middle, **blue** where the [[Escape Rope|marker:MAP_NEW_MAUVILLE_INSIDE:item:2]] lies, then **green** where the [[Full Heal|marker:MAP_NEW_MAUVILLE_INSIDE:item:4]] lies.",
            "The way to the northeast is open. Take the [[Thunderstone|marker:MAP_NEW_MAUVILLE_INSIDE:item:3]] and step on the **red** button to stop the generator.",
            "On the way, you can also get the [[Ultra Ball|marker:MAP_NEW_MAUVILLE_INSIDE:item:1]] in the east and the [[Parlyz Heal|marker:MAP_NEW_MAUVILLE_INSIDE:item:5]] in the northwest.",
            "Return to Wattson for [[TM24 Thunderbolt|marker:MAP_MAUVILLE_CITY:gift:2]]."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "False item balls",
              "text": "Three item balls are really **Voltorb Lv. 25**: one in the [[middle|marker:MAP_NEW_MAUVILLE_INSIDE:static:1]] and two in the [[northwest|marker:MAP_NEW_MAUVILLE_INSIDE:static:2]]. They may use Selfdestruct or simply be caught."
            }
          ]
        },
        {
          "title": "Other Surf items",
          "zone": "MAP_ROUTE111",
          "steps": [
            "Route 111: the [[HP Up|marker:MAP_ROUTE111:item:3]] behind the pond near the Winstrate house.",
            "Route 109: the [[PP Up|marker:MAP_ROUTE109:item:1]] in the southeast and another hidden [[Heart Scale|marker:MAP_ROUTE109:hidden:6]].",
            "When you are ready, surf **east** from Mauville City to Route 118."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Magnemite",
          "why": "New Mauville, 49%. Electric/Steel, evolves at Lv. 30."
        },
        {
          "species": "Tentacool",
          "why": "All sea routes. Evolves into Tentacruel at Lv. 30 and learns Ice Beam by TM."
        },
        {
          "species": "Swablu",
          "why": "Route 115 north, 30%, Lv. 23 to 25."
        }
      ]
    },
    {
      "id": "e19",
      "title": "Routes 118 & 119 and the Weather Institute",
      "summary": "Go through the tall grass of Route 119, free the Weather Institute and receive HM02 Fly.",
      "areas": [
        "MAP_ROUTE118",
        "MAP_ROUTE119",
        "MAP_ROUTE119_WEATHER_INSTITUTE_1F",
        "MAP_ROUTE119_WEATHER_INSTITUTE_2F",
        "MAP_ROUTE123",
        "MAP_ROUTE123_BERRY_MASTERS_HOUSE"
      ],
      "levelCap": 31,
      "sections": [
        {
          "title": "Route 118",
          "zone": "MAP_ROUTE118",
          "steps": [
            "Surf over the river. The fisherman on the other side gives you the [[Good Rod|marker:MAP_ROUTE118:gift:1]].",
            "**Gabby and Ty** are here again with Magnemite and Loudred Lv. 27.",
            "Take the [[Hyper Potion|marker:MAP_ROUTE118:item:1]] in the east. An [[Iron|marker:MAP_ROUTE118:hidden:1]] is hidden in the middle and a [[Heart Scale|marker:MAP_ROUTE118:hidden:2]] on the western bank.",
            "**Steven** talks to you before you enter the next route.",
            "**Manectric** (10%) lives in the grass."
          ]
        },
        {
          "title": "Optional: Route 123, west side",
          "zone": "MAP_ROUTE123",
          "steps": [
            "Go east to the [[Berry Master's house|marker:MAP_ROUTE123:warp:1]]. He gives you [[two berries|marker:MAP_ROUTE123_BERRY_MASTERS_HOUSE:imp_npc:27]] every day, and his [[wife|marker:MAP_ROUTE123_BERRY_MASTERS_HOUSE:gift:1]] gives one more.",
            "An [[Ultra Ball|marker:MAP_ROUTE123:item:2]] lies in the southwest, and a [[Revive|marker:MAP_ROUTE123:hidden:2]] is hidden in the northwest."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "The rest comes later",
              "text": "Ledges block the way east. You reach the other items and the girl with TM19 Giga Drain from **Route 121**."
            }
          ]
        },
        {
          "title": "Route 119, south",
          "zone": "MAP_ROUTE119",
          "intro": "Rain, very tall grass and a wide river. The tall grass slows you down, and you cannot use a bike in it.",
          "steps": [
            "Take the [[Super Repel|marker:MAP_ROUTE119:item:1]] in the southwest and the [[Hyper Potion|marker:MAP_ROUTE119:item:6]] in the southeast. A [[Full Heal|marker:MAP_ROUTE119:hidden:3]] is hidden in the south.",
            "With Surf, you get the [[Zinc|marker:MAP_ROUTE119:item:2]] in the southwest, the [[Leaf Stone|marker:MAP_ROUTE119:item:4]] in the middle and a hidden [[Ultra Ball|marker:MAP_ROUTE119:hidden:2]] in the east. A [[Calcium|marker:MAP_ROUTE119:hidden:1]] is hidden near the middle.",
            "Take the [[Elixir|marker:MAP_ROUTE119:item:3]] in the east and the [[Hyper Potion|marker:MAP_ROUTE119:item:7]] in the west.",
            "**Tropius** (9%) and **Kecleon** (1%) live here."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Feebas",
              "text": "It lives in only **six water tiles** of this route, and any rod works. The tiles depend on the popular phrase in Dewford Town. It becomes [[Milotic|dex:Milotic]] when its Beauty is high enough."
            }
          ]
        },
        {
          "title": "Weather Institute",
          "zone": "MAP_ROUTE119_WEATHER_INSTITUTE_1F",
          "steps": [
            "Team Aqua has occupied the [[institute|marker:MAP_ROUTE119:warp:1]]. You can rest in the **bed** on 1F at any time.",
            "Beat the two Grunts on 1F and three on 2F. Their Pokémon are at Lv. 26 and 27.",
            "After you beat [[Shelly|marker:MAP_ROUTE119_WEATHER_INSTITUTE_2F:trainer:3]], a scientist gives you a [[Castform|marker:MAP_ROUTE119_WEATHER_INSTITUTE_2F:gift:1]] (Lv. 25) with **Mystic Water**. Keep a place free in your party."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Aqua Admin Shelly",
              "text": "**Carvanha Lv. 28** and **Mightyena Lv. 28**. Both are weak to Fighting. Electric and Grass beat Carvanha, but its Rough Skin hurts you on contact. Crunch is dangerous for Psychic and Ghost types."
            }
          ]
        },
        {
          "title": "Rival and HM02 Fly",
          "zone": "MAP_ROUTE119",
          "steps": [
            "Cross the long bridge. Two invisible [[Kecleon|marker:MAP_ROUTE119:static:1]] stand here, and you cannot do anything about them yet.",
            "Your [[rival|marker:MAP_ROUTE119:trainer:18]] stops you before the next town. After the battle, you get **HM02 Fly**. You need the next Badge to use it.",
            "Take the [[Elixir|marker:MAP_ROUTE119:item:9]] in the north. A [[Max Ether|marker:MAP_ROUTE119:hidden:4]] is hidden across the water.",
            "The [[Rare Candy|marker:MAP_ROUTE119:item:5]] and the [[Nugget|marker:MAP_ROUTE119:item:8]] in the far north need Waterfall and the Acro Bike."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival on Route 119",
              "text": "Two Pokémon at **Lv. 29** and the starter at **Lv. 31**. The partners are two of **Pelipper**, **Lombre** and **Slugma**. Electric beats Pelipper, Flying beats Lombre and Grovyle, Water beats Slugma and Combusken, and Grass beats Marshtomp. Grovyle's **Leaf Blade** is the strongest attack."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ROUTE119_WEATHER_INSTITUTE_2F",
          "name": "Shelly"
        },
        {
          "map": "MAP_ROUTE119",
          "name": "Brendan"
        }
      ],
      "recommended": [
        {
          "species": "Electrike",
          "why": "Routes 110 and 118. Manectric from Lv. 26 beats Carvanha and Pelipper."
        },
        {
          "species": "Shroomish",
          "why": "Breloom is strong against both Pokémon of Shelly."
        },
        {
          "species": "Tropius",
          "why": "Route 119, 9%. Grass/Flying, can learn Fly."
        }
      ],
      "unlocks": [
        "Good Rod",
        "HM02 Fly",
        "Castform"
      ]
    },
    {
      "id": "e20",
      "title": "Fortree City & Winona",
      "summary": "Get the Devon Scope from Steven, reach the Fortree Gym and beat Winona.",
      "areas": [
        "MAP_FORTREE_CITY",
        "MAP_FORTREE_CITY_GYM",
        "MAP_FORTREE_CITY_POKEMON_CENTER_1F",
        "MAP_FORTREE_CITY_MART",
        "MAP_FORTREE_CITY_HOUSE1",
        "MAP_FORTREE_CITY_HOUSE2",
        "MAP_FORTREE_CITY_HOUSE4",
        "MAP_ROUTE120"
      ],
      "levelCap": 33,
      "sections": [
        {
          "title": "Fortree City",
          "zone": "MAP_FORTREE_CITY",
          "intro": "The people here live in tree houses. Something invisible blocks the path to the Gym.",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_FORTREE_CITY:warp:1]] and buy **Ultra Balls** and **Hyper Potions** in the [[Mart|marker:MAP_FORTREE_CITY:warp:4]].",
            "In the second tree house, an old woman hides a coin in one hand. Guess right three times in a row, and you get [[TM10 Hidden Power|marker:MAP_FORTREE_CITY_HOUSE2:gift:1]]. A tutor in the same house teaches [[Sleep Talk|marker:MAP_FORTREE_CITY_HOUSE2:imp_npc:9]].",
            "In the first house, a man trades his **Plusle** for a [[Volbeat|marker:MAP_FORTREE_CITY_HOUSE1:imp_npc:1]].",
            "In the house in the northeast, talk to the boy. His **Wingull** flies away with a letter. When you have met it in Mossdeep City, come back for a [[Mental Herb|marker:MAP_FORTREE_CITY_HOUSE4:gift:1]]."
          ]
        },
        {
          "title": "Route 120: Steven",
          "zone": "MAP_ROUTE120",
          "steps": [
            "Go east to the bridge in the north. **Steven** shows you the **Devon Scope** and makes an invisible Pokémon visible.",
            "Beat or catch the [[Kecleon Lv. 30|marker:MAP_ROUTE120:static:1]]. Steven then gives you the [[Devon Scope|marker:MAP_ROUTE120:gift:1]].",
            "Take the [[Nest Ball|marker:MAP_ROUTE120:item:3]] near the bridge, but come back to the rest of the route later."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "More Kecleon",
              "text": "Use the Devon Scope on every invisible obstacle. Five more Kecleon stand on Route 120, two on Route 119. This is the best way to catch one."
            }
          ]
        },
        {
          "title": "Fortree Gym",
          "zone": "MAP_FORTREE_CITY_GYM",
          "steps": [
            "Use the Devon Scope on the Kecleon in front of the [[Gym|marker:MAP_FORTREE_CITY:warp:3]].",
            "Inside, **turnstiles** block the way. They turn when you push an arm, but only if nothing is behind it. Walk through each one and look which way it opens. If you get stuck, leave the room, and all of them return to their first position.",
            "Six trainers use Flying types from Lv. 27 to 30."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Winona",
              "text": "**Swablu Lv. 29**, **Tropius Lv. 29**, **Pelipper Lv. 30**, **Skarmory Lv. 31** and **Altaria Lv. 33**. **Electric** moves beat Swablu, Pelipper and Skarmory. **Ice Beam** does four times the damage to Tropius and Altaria. Altaria is the real danger: **Dragon Dance** raises its Attack and Speed, and **Earthquake** hits your Electric types very hard. Attack it at once with Ice, Rock or a strong neutral move. Skarmory is best beaten with Electric or Fire."
            }
          ]
        },
        {
          "title": "After the Badge",
          "zone": "MAP_FORTREE_CITY",
          "steps": [
            "You receive the **Feather Badge** and **TM40 Aerial Ace**. Traded Pokémon up to Lv. 70 obey, and **Fly** works outside battle, so all towns are one flight away.",
            "**Scott** calls you on the PokéNav."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_FORTREE_CITY_GYM",
          "name": "Winona"
        }
      ],
      "recommended": [
        {
          "species": "Magnemite",
          "why": "New Mauville. Magneton resists Flying, but not Earthquake."
        },
        {
          "species": "Electrike",
          "why": "Manectric with Thunderbolt beats three of her Pokémon."
        },
        {
          "species": "Solrock",
          "why": "Meteor Falls. Levitate avoids Earthquake, and Rock moves are super effective."
        },
        {
          "species": "Marill",
          "why": "Azumarill with TM13 Ice Beam beats Tropius and Altaria."
        }
      ],
      "unlocks": [
        "Feather Badge",
        "TM40 Aerial Ace",
        "Devon Scope",
        "Fly outside battle"
      ]
    },
    {
      "id": "e21",
      "title": "Routes 120 & 121",
      "summary": "Search rainy Route 120 with the Devon Scope and follow Team Aqua along Route 121.",
      "areas": [
        "MAP_ROUTE120",
        "MAP_SCORCHED_SLAB",
        "MAP_ROUTE121"
      ],
      "levelCap": 33,
      "sections": [
        {
          "title": "Route 120",
          "zone": "MAP_ROUTE120",
          "intro": "A long route with ponds, ledges and heavy rain in the southern half.",
          "steps": [
            "From the bridge, walk south. Take the [[Revive|marker:MAP_ROUTE120:item:5]] and the [[Nugget|marker:MAP_ROUTE120:item:1]] in the middle.",
            "Hidden items: a [[Revive|marker:MAP_ROUTE120:hidden:2]] in the northeast, a [[Zinc|marker:MAP_ROUTE120:hidden:4]] in the middle, and a [[Rare Candy|marker:MAP_ROUTE120:hidden:1]] in the northwest behind a tree (Cut).",
            "In the south you find a [[Hyper Potion|marker:MAP_ROUTE120:item:4]] and a [[Full Heal|marker:MAP_ROUTE120:item:2]]. A second [[Rare Candy|marker:MAP_ROUTE120:hidden:3]] is hidden in the far southwest.",
            "**Gabby and Ty** want another battle: Magneton and Loudred Lv. 30.",
            "The woman on the southern hill gives you a rare berry once a day.",
            "Search the grass for **Absol** (8%). It learns Swords Dance at Lv. 26."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Invisible obstacles",
              "text": "Use the **Devon Scope** when you cannot walk on although nothing is there. Every hit is a [[Kecleon Lv. 30|marker:MAP_ROUTE120:static:5]]. Save before the battle if you want to catch it."
            }
          ]
        },
        {
          "title": "Scorched Slab",
          "zone": "MAP_SCORCHED_SLAB",
          "steps": [
            "Surf over the northern pond to the [[Scorched Slab|marker:MAP_ROUTE120:warp:2]] and take [[TM11 Sunny Day|marker:MAP_SCORCHED_SLAB:item:1]].",
            "Remember the closed [[Ancient Tomb|marker:MAP_ROUTE120:warp:1]] in the west of Route 120. It opens much later."
          ]
        },
        {
          "title": "Route 121",
          "zone": "MAP_ROUTE121",
          "steps": [
            "A group of Team Aqua Grunts talks about **Mt. Pyre** and walks south to the pier. You follow them after a visit to the city.",
            "Take the [[Zinc|marker:MAP_ROUTE121:item:3]] in the south, the [[Carbos|marker:MAP_ROUTE121:item:1]] and the [[Revive|marker:MAP_ROUTE121:item:2]] in the east.",
            "Hidden items: an [[HP Up|marker:MAP_ROUTE121:hidden:1]] in the west, a [[Full Heal|marker:MAP_ROUTE121:hidden:3]] and a [[Max Revive|marker:MAP_ROUTE121:hidden:4]] in the east, and a [[Nugget|marker:MAP_ROUTE121:hidden:2]] behind a tree in the northeast (Cut).",
            "The trainers have Pokémon from Lv. 25 to 32. **Kate and Joy** have a **Slaking Lv. 32**.",
            "**Shuppet** (30%) is common in the grass. The **Safari Zone** is here as well, but the desk only lets you in with a special case.",
            "Go east to **Lilycove City**."
          ]
        },
        {
          "title": "Optional: Route 123",
          "zone": "MAP_ROUTE121",
          "intro": "The western end of Route 121 leads to Route 123. From this side, you reach everything that was blocked by ledges before.",
          "steps": [
            "Go south from the junction in the west of Route 121. A [[PP Up|marker:MAP_ROUTE123:hidden:4]] and a [[Rare Candy|marker:MAP_ROUTE123:hidden:5]] are hidden on the way.",
            "Cut the trees to reach the [[Calcium|marker:MAP_ROUTE123:item:1]], the [[Elixir|marker:MAP_ROUTE123:item:3]] and the [[PP Up|marker:MAP_ROUTE123:item:4]].",
            "A [[Revival Herb|marker:MAP_ROUTE123:item:5]] lies further in the west. It revives a Pokémon with full HP, but the Pokémon likes you less afterwards.",
            "The girl by the flowers gives you [[TM19 Giga Drain|marker:MAP_ROUTE123:gift:1]] if you have a **Grass type** in your team.",
            "The path goes down over ledges to the Berry Master near Route 118, so take everything before you jump."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Absol",
          "why": "Route 120, 8%. High Attack, immune to Psychic."
        },
        {
          "species": "Shuppet",
          "why": "Route 121, 30%. Ghost type, evolves at Lv. 37."
        }
      ]
    },
    {
      "id": "e22",
      "title": "Lilycove City & the Safari Zone",
      "summary": "Shop in the largest store of Hoenn, fight your rival and visit the Safari Zone.",
      "areas": [
        "MAP_LILYCOVE_CITY",
        "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_1F",
        "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_2F",
        "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_3F",
        "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_4F",
        "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_ROOFTOP",
        "MAP_LILYCOVE_CITY_CONTEST_LOBBY",
        "MAP_LILYCOVE_CITY_POKEMON_CENTER_1F",
        "MAP_LILYCOVE_CITY_MOVE_DELETERS_HOUSE",
        "MAP_LILYCOVE_CITY_HOUSE2",
        "MAP_SAFARI_ZONE_SOUTH",
        "MAP_SAFARI_ZONE_SOUTHWEST",
        "MAP_SAFARI_ZONE_NORTH",
        "MAP_SAFARI_ZONE_NORTHWEST"
      ],
      "levelCap": 34,
      "sections": [
        {
          "title": "Lilycove City",
          "zone": "MAP_LILYCOVE_CITY",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_LILYCOVE_CITY:warp:2]].",
            "In the [[Contest Hall|marker:MAP_LILYCOVE_CITY:warp:3]], the receptionist gives you the [[Pokéblock Case|marker:MAP_LILYCOVE_CITY_CONTEST_LOBBY:gift:1]]. You need it for the Safari Zone. A girl in the hall has a [[Pecha Berry|marker:MAP_LILYCOVE_CITY_CONTEST_LOBBY:gift:4]] for you.",
            "In the [[house in the east|marker:MAP_LILYCOVE_CITY:warp:6]], a man gives you [[TM44 Rest|marker:MAP_LILYCOVE_CITY_HOUSE2:gift:1]].",
            "The [[Move Deleter|marker:MAP_LILYCOVE_CITY_MOVE_DELETERS_HOUSE:imp_npc:17]] makes a Pokémon forget any move for free. That is the only way to remove an HM.",
            "**Scott** is upstairs in the Cove Lily Motel.",
            "Take the [[Max Repel|marker:MAP_LILYCOVE_CITY:item:1]] in the southeast. Hidden: a [[Heart Scale|marker:MAP_LILYCOVE_CITY:hidden:1]] in the south, a [[PP Up|marker:MAP_LILYCOVE_CITY:hidden:2]] in the northeast and a [[Poké Ball|marker:MAP_LILYCOVE_CITY:hidden:3]] in the southeast.",
            "The sea in the east is blocked by a Team Aqua Grunt with his Wailmer."
          ]
        },
        {
          "title": "Department Store",
          "zone": "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_1F",
          "steps": [
            "1F: the [[lottery|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_1F:imp_npc:28]] compares a number with your Pokémon every day. The top prize is a **Master Ball**.",
            "2F: [[Max Potions and Revives|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_2F:mart:1]], [[Ultra Balls and Full Heals|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_2F:mart:2]].",
            "3F: [[vitamins|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_3F:mart:1]] and [[battle items|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_3F:mart:2]].",
            "4F: [[TM38 Fire Blast, TM25 Thunder, TM14 Blizzard and TM15 Hyper Beam|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_4F:mart:1]], next to them [[TM17 Protect, TM20 Safeguard, TM33 Reflect and TM16 Light Screen|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_4F:mart:2]].",
            "Roof: [[vending machines|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_ROOFTOP:imp_npc:29]] with cheap Lemonade, and a tutor who teaches [[Substitute|marker:MAP_LILYCOVE_CITY_DEPARTMENT_STORE_ROOFTOP:imp_npc:10]] once."
          ]
        },
        {
          "title": "Your rival",
          "zone": "MAP_LILYCOVE_CITY",
          "steps": [
            "Your [[rival|marker:MAP_LILYCOVE_CITY:trainer:1]] stands in front of the store. Talk to them when your team is ready. The battle is optional and gives good experience."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival in Lilycove City",
              "text": "**Tropius Lv. 31**, two partners at **Lv. 32** (two of Pelipper, Ludicolo and Slugma) and the starter at **Lv. 34**. **Flying** beats Tropius, Ludicolo and Grovyle. **Electric** beats Pelipper and hits Ludicolo normally. **Ice** does four times the damage to Tropius."
            }
          ]
        },
        {
          "title": "Safari Zone",
          "zone": "MAP_SAFARI_ZONE_SOUTH",
          "steps": [
            "Go back to Route 121. For ₽500 you get **30 Safari Balls** and 500 steps. You cannot fight here. Throw a ball, go closer or use Pokéblocks.",
            "**South and southwest:** **Pikachu** (5%), **Girafarig** (20%), **Wobbuffet** (10%), **Natu** and **Doduo**. The [[Max Revive|marker:MAP_SAFARI_ZONE_SOUTHWEST:item:1]] in the southwest needs Surf.",
            "**North:** cross the rails with the **Acro Bike**. **Phanpy** (30%) and **Heracross** (5%) live here, and you find a [[Calcium|marker:MAP_SAFARI_ZONE_NORTH:item:1]].",
            "**Northwest:** climb the muddy slope with the **Mach Bike**. **Rhyhorn** (30%) and **Pinsir** (5%) live here. Surf to [[TM22 SolarBeam|marker:MAP_SAFARI_ZONE_NORTHWEST:item:1]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "One bike per visit",
              "text": "You can only carry one bike. Fly to Mauville City, change it for free, and come back for the other area."
            }
          ]
        },
        {
          "title": "South to Mt. Pyre",
          "zone": "MAP_LILYCOVE_CITY",
          "steps": [
            "When you are ready, surf south from the pier on Route 121. The next chapter begins on Route 122."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_LILYCOVE_CITY",
          "name": "Brendan"
        }
      ],
      "recommended": [
        {
          "species": "Heracross",
          "why": "Safari Zone North, 5%. Bug/Fighting with a very high Attack."
        },
        {
          "species": "Phanpy",
          "why": "Safari Zone North, 30%. Evolves into Donphan at Lv. 25."
        },
        {
          "species": "Electrike",
          "why": "Manectric is useful against Pelipper."
        },
        {
          "species": "Pikachu",
          "why": "Safari Zone South, 5%. Evolves with the Thunderstone from New Mauville."
        }
      ],
      "unlocks": [
        "Pokéblock Case"
      ]
    },
    {
      "id": "e23",
      "title": "Mt. Pyre",
      "summary": "Climb the burial mountain, drive Team Aqua from the summit and receive the Magma Emblem.",
      "areas": [
        "MAP_ROUTE122",
        "MAP_MT_PYRE_1F",
        "MAP_MT_PYRE_2F",
        "MAP_MT_PYRE_3F",
        "MAP_MT_PYRE_4F",
        "MAP_MT_PYRE_5F",
        "MAP_MT_PYRE_6F",
        "MAP_MT_PYRE_EXTERIOR",
        "MAP_MT_PYRE_SUMMIT"
      ],
      "levelCap": 32,
      "sections": [
        {
          "title": "Inside Mt. Pyre",
          "zone": "MAP_MT_PYRE_1F",
          "intro": "Trainers bury their Pokémon here. There are only Ghost types inside, so Normal and Fighting moves do nothing.",
          "steps": [
            "Surf to the entrance in the middle of [[Route 122|marker:MAP_ROUTE122:warp:1]].",
            "An old woman on 1F gives you a [[Cleanse Tag|marker:MAP_MT_PYRE_1F:gift:1]].",
            "**Optional:** climb to the top. Take the [[Ultra Ball|marker:MAP_MT_PYRE_2F:item:1]] on 2F, the [[Super Repel|marker:MAP_MT_PYRE_3F:item:1]] on 3F and [[TM30 Shadow Ball|marker:MAP_MT_PYRE_6F:item:1]] on **6F**. It is the best Ghost move of the game.",
            "Do not go back the same way: the **other stairs** on 6F lead to the [[Lax Incense|marker:MAP_MT_PYRE_5F:item:1]] on 5F and the [[Sea Incense|marker:MAP_MT_PYRE_4F:item:1]] on 4F.",
            "The trainers have Pokémon from Lv. 26 to 32.",
            "**Shuppet** is everywhere. **Duskull** (10%) lives on 4F to 6F.",
            "Some trainers on the way: Black Belts with **Hariyama** (Lv. 31 and 32), Pokémaniac Mark (Rhyhorn Lv. 31), Psychic Kayla (Wobbuffet, Natu, Kadabra Lv. 26) and Hex Maniac Valerie (**Sableye Lv. 32**). The young couple Dez and Luke fights as a pair with Delcatty and Manectric Lv. 31.",
            "Your own **Dark** or **Ghost** type wins against most of them. Psychic types have to watch out for Shuppet."
          ]
        },
        {
          "title": "The outer path",
          "zone": "MAP_MT_PYRE_EXTERIOR",
          "steps": [
            "Leave 1F through the exit in the west and walk up in the fog.",
            "Take [[TM48 Skill Swap|marker:MAP_MT_PYRE_EXTERIOR:item:2]] in the south and the [[Max Potion|marker:MAP_MT_PYRE_EXTERIOR:item:1]] in the northeast. A [[Max Ether|marker:MAP_MT_PYRE_EXTERIOR:hidden:2]] is hidden in the middle and an [[Ultra Ball|marker:MAP_MT_PYRE_EXTERIOR:hidden:1]] in the northwest.",
            "**Vulpix** (30%) lives here. It evolves with the Fire Stone from Fiery Path.",
            "In thick fog, moves miss more often. **Aerial Ace**, Shock Wave and other moves that never miss are reliable here."
          ]
        },
        {
          "title": "The summit",
          "zone": "MAP_MT_PYRE_SUMMIT",
          "steps": [
            "Four **Team Aqua Grunts** stand on the way. They have Zubat, Carvanha, Poochyena and Wailmer around Lv. 30 to 32.",
            "**Archie** takes the **Red Orb** and escapes. The old couple tells you that Team Magma has stolen the **Blue Orb** before.",
            "They give you the **Magma Emblem** that Team Magma left behind.",
            "Before you go, look for a hidden [[Rare Candy|marker:MAP_MT_PYRE_SUMMIT:hidden:2]] in the northeast and a [[Zinc|marker:MAP_MT_PYRE_SUMMIT:hidden:1]] in the southwest.",
            "**Chimecho** (2%) lives only in the grass on the summit."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Four Aqua Grunts",
              "text": "No single battle is hard, but there is no healing in between. **Electric** moves beat Zubat, Carvanha and Wailmer. Use a Fighting type against Poochyena."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Duskull",
          "why": "Mt. Pyre 4F to 6F, 10%. Evolves into Dusclops at Lv. 37."
        },
        {
          "species": "Shuppet",
          "why": "Everywhere in Mt. Pyre. Can learn Shadow Ball by TM."
        },
        {
          "species": "Vulpix",
          "why": "Outer path, 30%. Fire Stone."
        }
      ],
      "unlocks": [
        "Magma Emblem"
      ]
    },
    {
      "id": "e24",
      "title": "Magma Hideout",
      "summary": "Open the secret base in Jagged Pass and stop Maxie, who wants to wake Groudon.",
      "areas": [
        "MAP_JAGGED_PASS",
        "MAP_MAGMA_HIDEOUT_1F",
        "MAP_MAGMA_HIDEOUT_2F_1R",
        "MAP_MAGMA_HIDEOUT_2F_2R",
        "MAP_MAGMA_HIDEOUT_2F_3R",
        "MAP_MAGMA_HIDEOUT_3F_1R",
        "MAP_MAGMA_HIDEOUT_3F_2R",
        "MAP_MAGMA_HIDEOUT_3F_3R",
        "MAP_MAGMA_HIDEOUT_4F"
      ],
      "levelCap": 39,
      "sections": [
        {
          "title": "The hidden entrance",
          "zone": "MAP_JAGGED_PASS",
          "steps": [
            "Fly to Lavaridge Town. The easiest way is down: take the Cable Car up and walk south from Mt. Chimney. With the **Acro Bike** you can also climb Jagged Pass from below.",
            "About halfway, the **Magma Emblem** starts to shake, and a [[cave|marker:MAP_JAGGED_PASS:warp:4]] opens. Beat the guard (Poochyena and Numel Lv. 22).",
            "You need a Pokémon with **Strength**."
          ]
        },
        {
          "title": "Magma Hideout",
          "zone": "MAP_MAGMA_HIDEOUT_1F",
          "intro": "Hot tunnels with many Grunts. Their Pokémon are at Lv. 28 and 29: Zubat, Numel, Baltoy and Mightyena.",
          "steps": [
            "On **1F**, three boulders block the path in the west.",
            "Go around the large cave to the exit in the southeast and follow the tunnels down: 2F, 3F, 4F.",
            "On 3F, take the [[Nugget|marker:MAP_MAGMA_HIDEOUT_3F_1R:item:1]]. In the side room in the west lies a [[PP Max|marker:MAP_MAGMA_HIDEOUT_3F_2R:item:1]].",
            "On the way through 2F, a side exit leads to the second room with the [[Max Elixir|marker:MAP_MAGMA_HIDEOUT_2F_2R:item:1]] and the [[Full Restore|marker:MAP_MAGMA_HIDEOUT_2F_2R:item:2]]. Its other exit brings you to the [[Rare Candy|marker:MAP_MAGMA_HIDEOUT_1F:item:1]] on 1F.",
            "The [[Escape Rope|marker:MAP_MAGMA_HIDEOUT_3F_3R:item:1]] is on 3F in the southwest, on the way out behind Maxie."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The three boulders",
              "text": "Push the **lower** boulder one step to the **left**. Then stand on the free tile above it and push the **left** boulder one step to the **left** as well. The way north is open.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "Torkoal and Graveler",
              "text": "The wild Pokémon are Geodude, Graveler (15%) and Torkoal (30%). A Water type beats all of them and most of the Grunts."
            }
          ]
        },
        {
          "title": "Groudon wakes up",
          "zone": "MAP_MAGMA_HIDEOUT_4F",
          "steps": [
            "On **4F**, beat Admin [[Tabitha|marker:MAP_MAGMA_HIDEOUT_4F:trainer:4]]. The [[Max Revive|marker:MAP_MAGMA_HIDEOUT_4F:item:1]] lies in the northwest.",
            "Heal your team before you go on. **Maxie** uses the Blue Orb. **Groudon** opens its eyes and leaves, because the orb is the wrong one.",
            "[[Maxie|marker:MAP_MAGMA_HIDEOUT_4F:trainer:5]] blames you and attacks."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Magma Admin Tabitha",
              "text": "**Numel Lv. 26**, **Mightyena Lv. 28**, **Zubat Lv. 30** and **Camerupt Lv. 33**. One Water type beats Numel and Camerupt with a single move each."
            },
            {
              "kind": "boss",
              "label": "Magma Leader Maxie",
              "text": "**Mightyena Lv. 37**, **Crobat Lv. 38** and **Camerupt Lv. 39**. Crobat is very fast and uses **Confuse Ray** and Air Cutter: hit it with Electric, Ice, Rock or Psychic. Camerupt knows **Earthquake** and **Rock Slide**, so do not leave Electric or Fire types in. Surf does four times the damage. Mightyena's Swagger confuses you but also raises your Attack."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_MAGMA_HIDEOUT_4F",
          "name": "Tabitha"
        },
        {
          "map": "MAP_MAGMA_HIDEOUT_4F",
          "name": "Maxie"
        }
      ],
      "recommended": [
        {
          "species": "Barboach",
          "why": "Good Rod on Routes 111 and 114. Whiscash (Lv. 30) is Water/Ground."
        },
        {
          "species": "Marill",
          "why": "Azumarill with Surf beats Camerupt with one hit."
        },
        {
          "species": "Electrike",
          "why": "Manectric beats Crobat and Zubat."
        }
      ]
    },
    {
      "id": "e25",
      "title": "Team Aqua Hideout",
      "summary": "Watch Archie steal a submarine and search the Team Aqua Hideout for the Master Ball.",
      "areas": [
        "MAP_SLATEPORT_CITY",
        "MAP_SLATEPORT_CITY_HARBOR",
        "MAP_LILYCOVE_CITY",
        "MAP_AQUA_HIDEOUT_1F",
        "MAP_AQUA_HIDEOUT_B1F",
        "MAP_AQUA_HIDEOUT_B2F"
      ],
      "levelCap": 34,
      "sections": [
        {
          "title": "Slateport Harbor",
          "zone": "MAP_SLATEPORT_CITY_HARBOR",
          "steps": [
            "Fly to Slateport City and go to the crowd in front of the [[harbor|marker:MAP_SLATEPORT_CITY:warp:7]]. **Captain Stern** gives an interview.",
            "Go inside. **Archie** steals the submarine and says that you should come to his hideout in **Lilycove City**."
          ]
        },
        {
          "title": "Team Aqua Hideout",
          "zone": "MAP_AQUA_HIDEOUT_1F",
          "intro": "The base lies in the bay northeast of Lilycove City. Warp panels connect most of the rooms.",
          "steps": [
            "Fly to Lilycove City and surf to the [[cave|marker:MAP_LILYCOVE_CITY:warp:4]]. The two Grunts who blocked the way are gone.",
            "Go down to **B1F**. You arrive between two panels.",
            "The **right panel** leads to the [[Max Elixir|marker:MAP_AQUA_HIDEOUT_B1F:item:1]].",
            "Take the [[Master Ball|marker:MAP_AQUA_HIDEOUT_B1F:item:2]] in the upper left and the [[Nugget|marker:MAP_AQUA_HIDEOUT_B1F:item:3]] below it. The two balls on the **right** are **[[Electrode Lv. 30|marker:MAP_AQUA_HIDEOUT_B1F:static:1]]**, which may use Selfdestruct.",
            "The eight Grunts have one or two Pokémon at Lv. 31 and 32: Zubat, Carvanha and Poochyena. One strong Electric type is enough for the whole base.",
            "There are no wild Pokémon inside, so you do not need Repels."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The Master Ball",
              "text": "Take the **left panel**, then the panel in the **southwest** of the new room. You are in a small maze with three panels per room: take **left**, **middle**, **left**, **left**. You land next to the four item balls.",
              "after": 3
            },
            {
              "kind": "missable",
              "label": "The Master Ball",
              "text": "It catches every Pokémon without fail, and the story gives you only this one. Save it for a Pokémon that runs away or is hard to catch.",
              "after": 4
            }
          ]
        },
        {
          "title": "To the submarine",
          "zone": "MAP_AQUA_HIDEOUT_B2F",
          "steps": [
            "From the first room, take the **left panel** again, but now walk **east** to the panel at the far end. It takes you to the stairs down to **B2F**.",
            "Go to the panel in the **east**, then use the stairs in the west **up** and the next stairs **down** again. The last panel brings you to the dock.",
            "A side panel on B2F leads to the [[Nest Ball|marker:MAP_AQUA_HIDEOUT_B2F:item:1]] in the west.",
            "Beat [[Matt|marker:MAP_AQUA_HIDEOUT_B2F:trainer:1]]. The submarine with Archie leaves anyway.",
            "The Grunt with the Wailmer is gone. The sea east of Lilycove City is free."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Aqua Admin Matt",
              "text": "**Mightyena Lv. 34** and **Golbat Lv. 34**. Electric, Ice, Rock or Psychic beats Golbat, and Fighting beats Mightyena. Both can confuse you, so do not wait long.",
              "after": 4
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_AQUA_HIDEOUT_B2F",
          "name": "Matt"
        }
      ],
      "recommended": [
        {
          "species": "Electrike",
          "why": "Manectric beats Golbat, Zubat and Carvanha."
        },
        {
          "species": "Makuhita",
          "why": "Hariyama beats Mightyena and Poochyena."
        },
        {
          "species": "Solrock",
          "why": "Rock and Psychic moves beat Golbat."
        }
      ],
      "unlocks": [
        "Master Ball"
      ]
    },
    {
      "id": "e26",
      "title": "Mossdeep City & Tate and Liza",
      "summary": "Surf to Mossdeep City, get the Super Rod and beat Tate and Liza in a double battle.",
      "areas": [
        "MAP_ROUTE124",
        "MAP_MOSSDEEP_CITY",
        "MAP_MOSSDEEP_CITY_GYM",
        "MAP_MOSSDEEP_CITY_POKEMON_CENTER_1F",
        "MAP_MOSSDEEP_CITY_MART",
        "MAP_MOSSDEEP_CITY_HOUSE3",
        "MAP_MOSSDEEP_CITY_STEVENS_HOUSE"
      ],
      "levelCap": 42,
      "sections": [
        {
          "title": "Route 124",
          "zone": "MAP_ROUTE124",
          "steps": [
            "Surf east from Lilycove City. The swimmers have Pokémon at Lv. 33 and 34, among them a Gyarados.",
            "Three shards lie on small islands: [[red|marker:MAP_ROUTE124:item:1]], [[blue|marker:MAP_ROUTE124:item:2]] and [[yellow|marker:MAP_ROUTE124:item:3]]. The [[Treasure Hunter|marker:MAP_ROUTE124:warp:1]] in the east trades each of them for an evolution stone."
          ]
        },
        {
          "title": "Mossdeep City",
          "zone": "MAP_MOSSDEEP_CITY",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_MOSSDEEP_CITY:warp:2]]. The [[Mart|marker:MAP_MOSSDEEP_CITY:warp:3]] sells **Net Balls** and **Dive Balls**.",
            "The boy in the west gives you a [[King's Rock|marker:MAP_MOSSDEEP_CITY:gift:1]].",
            "In the [[house in the north|marker:MAP_MOSSDEEP_CITY:warp:4]], a fisherman gives you the [[Super Rod|marker:MAP_MOSSDEEP_CITY_HOUSE3:gift:1]].",
            "A [[Net Ball|marker:MAP_MOSSDEEP_CITY:item:1]] lies in the southeast. A tutor in the west teaches [[DynamicPunch|marker:MAP_MOSSDEEP_CITY:imp_npc:11]] once.",
            "In the [[Space Center|marker:MAP_MOSSDEEP_CITY:warp:6]], a sailor gives you a **Sun Stone**. **Steven** is here and reads a letter from Team Magma, which wants to steal rocket fuel.",
            "If the boy in Fortree City sent out his Wingull, you find it in a house in the southeast. Go back later for the [[Mental Herb|marker:MAP_FORTREE_CITY_HOUSE4:gift:1]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Super Rod",
              "text": "Use it on Route 124: **Sharpedo** (40%) is Water/Dark and immune to Psychic moves. That is the best answer to the Gym."
            }
          ]
        },
        {
          "title": "Mossdeep Gym",
          "zone": "MAP_MOSSDEEP_CITY_GYM",
          "intro": "Warp panels connect the rooms, and arrows on the floor carry statues and you in one direction.",
          "steps": [
            "Step on a **switch**, and everything that stands on the arrows of this color moves. Push the statues out of your way like this, then walk to the next panel.",
            "Up to twelve trainers have one Psychic type each at Lv. 36. A Dark type can beat all of them.",
            "You need at least **two Pokémon** for the battle with the twins."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leaders Tate and Liza (double battle)",
              "text": "**Claydol Lv. 41**, **Xatu Lv. 41**, **Lunatone Lv. 42** and **Solrock Lv. 42**. **Surf** hits both enemies at once and is super effective against Claydol, Lunatone and Solrock. **Dark** types are immune to Psychic: Sharpedo, Mightyena or Absol. **Ghost** and Dark moves beat Xatu, Lunatone and Solrock, and also Claydol. Ground moves hit none of them. Watch out for Claydol's **Earthquake**, for **Hypnosis**, and for Solrock: with **Sunny Day**, its SolarBeam needs no charging and your Water moves get weaker. Beat Solrock early."
            }
          ]
        },
        {
          "title": "After the Badge",
          "zone": "MAP_MOSSDEEP_CITY",
          "steps": [
            "You receive the **Mind Badge** and **TM04 Calm Mind**. The Badge raises your special stats and allows **Dive** outside battle.",
            "Do not leave the city yet. Team Magma arrives at the **Space Center**."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_MOSSDEEP_CITY_GYM",
          "name": "Tate & Liza"
        }
      ],
      "recommended": [
        {
          "species": "Sharpedo",
          "why": "Super Rod on Route 124, 40%. Surf and Crunch."
        },
        {
          "species": "Absol",
          "why": "Route 120. Immune to Psychic."
        },
        {
          "species": "Shuppet",
          "why": "Banette with Shadow Ball."
        },
        {
          "species": "Poochyena",
          "why": "Mightyena is immune to Psychic."
        }
      ],
      "unlocks": [
        "Mind Badge",
        "TM04 Calm Mind",
        "Super Rod"
      ]
    },
    {
      "id": "e27",
      "title": "Mossdeep Space Center & HM08 Dive",
      "summary": "Defend the Space Center together with Steven, receive HM08 Dive and explore the sea around Mossdeep City.",
      "areas": [
        "MAP_MOSSDEEP_CITY",
        "MAP_MOSSDEEP_CITY_SPACE_CENTER_1F",
        "MAP_MOSSDEEP_CITY_SPACE_CENTER_2F",
        "MAP_MOSSDEEP_CITY_STEVENS_HOUSE",
        "MAP_ROUTE124",
        "MAP_ROUTE124_DIVING_TREASURE_HUNTERS_HOUSE",
        "MAP_UNDERWATER_ROUTE124",
        "MAP_ROUTE125",
        "MAP_SHOAL_CAVE_LOW_TIDE_ENTRANCE_ROOM",
        "MAP_SHOAL_CAVE_LOW_TIDE_INNER_ROOM",
        "MAP_SHOAL_CAVE_LOW_TIDE_STAIRS_ROOM",
        "MAP_SHOAL_CAVE_LOW_TIDE_LOWER_ROOM",
        "MAP_SHOAL_CAVE_LOW_TIDE_ICE_ROOM",
        "MAP_ROUTE108",
        "MAP_ABANDONED_SHIP_ROOMS_B1F",
        "MAP_ABANDONED_SHIP_HIDDEN_FLOOR_CORRIDORS",
        "MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS",
        "MAP_SLATEPORT_CITY_HARBOR",
        "MAP_ROUTE127",
        "MAP_UNDERWATER_ROUTE125",
        "MAP_UNDERWATER_ROUTE127"
      ],
      "levelCap": 44,
      "sections": [
        {
          "title": "The Space Center",
          "zone": "MAP_MOSSDEEP_CITY_SPACE_CENTER_2F",
          "intro": "Team Magma wants the rocket fuel to blow up the inside of Mt. Chimney.",
          "steps": [
            "Leave the Gym. Team Magma occupies the [[Space Center|marker:MAP_MOSSDEEP_CITY:warp:6]]. Heal first, because the fights follow each other.",
            "On **1F**, one Grunt blocks the stairs (Numel Lv. 32).",
            "On **2F**, three Grunts attack one after another without a pause: Zubat, Baltoy and Mightyena around Lv. 31 and 32.",
            "Then **Steven** asks if you are ready. Say **no**, go back to the Pokémon Center and return with a full team.",
            "You choose **three** of your Pokémon. Steven brings three of his own."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Maxie and Tabitha (multi battle with Steven)",
              "text": "Maxie: **Mightyena Lv. 42**, **Crobat Lv. 43**, **Camerupt Lv. 44**. Tabitha: **Camerupt Lv. 36**, **Mightyena Lv. 38**, **Golbat Lv. 40**. Steven has Metang Lv. 42, Skarmory Lv. 43 and Aggron Lv. 44. **Surf** hits both opponents and does not hurt Steven's Pokémon. It beats each Camerupt with one hit. An **Electric** type handles Crobat and Golbat, a **Fighting** type both Mightyena. Do not use Earthquake or Magnitude, because they also hit your partner."
            }
          ]
        },
        {
          "title": "HM08 Dive",
          "zone": "MAP_MOSSDEEP_CITY_STEVENS_HOUSE",
          "steps": [
            "Go to [[Steven's house|marker:MAP_MOSSDEEP_CITY:warp:5]] in the northwest of the city. He gives you **HM08 Dive**.",
            "With the Mind Badge you can dive in the **dark patches** of the sea. Press B under water to come back up at a dark patch.",
            "The story continues on **Route 128**. If you want to hurry, surf south over **Route 127** now. Everything below is optional."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "A good Dive user",
              "text": "Dive is a Water move of power 60 that hits in the second turn. Teach it to the Pokémon that already knows Surf, or to a second Water type."
            }
          ]
        },
        {
          "title": "Under Route 124",
          "zone": "MAP_UNDERWATER_ROUTE124",
          "intro": "The grass on the sea floor is the home of rare Pokémon, and the shards lie here.",
          "steps": [
            "**Clamperl** (65%), **Chinchou** (30%) and the rare **Relicanth** (5%) live here. Catch a Relicanth: you need it much later.",
            "Hidden items: a [[Green Shard|marker:MAP_UNDERWATER_ROUTE124:hidden:2]] in the west, a [[Calcium|marker:MAP_UNDERWATER_ROUTE124:hidden:6]] in the north, a [[Carbos|marker:MAP_UNDERWATER_ROUTE124:hidden:1]] in the middle, a [[Pearl|marker:MAP_UNDERWATER_ROUTE124:hidden:3]] in the east, a [[Big Pearl|marker:MAP_UNDERWATER_ROUTE124:hidden:4]] in the southeast and two [[Heart|marker:MAP_UNDERWATER_ROUTE124:hidden:5]] [[Scales|marker:MAP_UNDERWATER_ROUTE124:hidden:7]].",
            "Bring all shards to the [[Treasure Hunter|marker:MAP_ROUTE124_DIVING_TREASURE_HUNTERS_HOUSE:imp_npc:24]]: red for a **Fire Stone**, blue for a **Water Stone**, yellow for a **Thunderstone**, green for a **Leaf Stone**."
          ]
        },
        {
          "title": "Route 125 and Shoal Cave",
          "zone": "MAP_ROUTE125",
          "intro": "The tide changes the cave every six hours. It is low from 3 to 9 o'clock and high from 9 to 3 o'clock, by day and by night.",
          "steps": [
            "Surf north from Mossdeep City. A [[Big Pearl|marker:MAP_ROUTE125:item:1]] lies on an island in the middle. The cave is in the [[west|marker:MAP_ROUTE125:warp:1]].",
            "At **low tide**, you can walk through the rooms. Take the [[Ice Heal|marker:MAP_SHOAL_CAVE_LOW_TIDE_STAIRS_ROOM:item:1]] and push the boulder in the lower room away with Strength.",
            "The Black Belt in the lower room gives you a [[Focus Band|marker:MAP_SHOAL_CAVE_LOW_TIDE_LOWER_ROOM:gift:1]].",
            "Behind him is the **Ice Room** with [[TM07 Hail|marker:MAP_SHOAL_CAVE_LOW_TIDE_ICE_ROOM:item:1]] and [[NeverMeltIce|marker:MAP_SHOAL_CAVE_LOW_TIDE_ICE_ROOM:item:2]]. **Snorunt** (10%) lives only there.",
            "At **high tide**, surf to the [[Big Pearl|marker:MAP_SHOAL_CAVE_LOW_TIDE_ENTRANCE_ROOM:item:1]] and the [[Rare Candy|marker:MAP_SHOAL_CAVE_LOW_TIDE_INNER_ROOM:item:1]].",
            "Collect **four Shoal Salt** at low tide and **four Shoal Shells** at high tide. The [[old man|marker:MAP_SHOAL_CAVE_LOW_TIDE_ENTRANCE_ROOM:gift:1]] at the entrance makes a **Shell Bell** out of them.",
            "**Spheal** (50%) is common. It evolves at Lv. 32 and Lv. 44 into **Walrein**, one of the best Ice types of the game."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Snorunt",
              "text": "Glalie (Lv. 42) learns Ice Beam and Crunch. Ice is the best answer to all the Dragon types that wait at the end of the game."
            }
          ]
        },
        {
          "title": "The lower deck of the Abandoned Ship",
          "zone": "MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS",
          "steps": [
            "Return to the [[Abandoned Ship|marker:MAP_ROUTE108:warp:1]] on Route 108 and dive in the flooded room on B1F. You come up in a hidden corridor with six cabins.",
            "[[TM18 Rain Dance|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:item:3]] and the [[Water Stone|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:item:4]] lie in open cabins.",
            "Some spots on the floor glitter for a moment. Search them for the keys to rooms [[1|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:hidden:1]], [[2|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:hidden:2]], [[4|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:hidden:3]] and [[6|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:hidden:4]].",
            "Behind the locked doors you find the [[Luxury Ball|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:item:1]] and the [[Scanner|marker:MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS:item:2]].",
            "Show the Scanner to **Captain Stern** in the [[harbor|marker:MAP_SLATEPORT_CITY:warp:7]] of Slateport City. You choose a **DeepSeaTooth** or a **DeepSeaScale**."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Tooth or Scale",
              "text": "You get only one of them. They evolve **Clamperl** when you trade it: the Tooth into Huntail, the Scale into Gorebyss."
            }
          ]
        },
        {
          "title": "Route 127",
          "zone": "MAP_ROUTE127",
          "steps": [
            "Surf south from Mossdeep City. Take the [[Zinc|marker:MAP_ROUTE127:item:1]] and the [[Rare Candy|marker:MAP_ROUTE127:item:3]] in the northwest and the [[Carbos|marker:MAP_ROUTE127:item:2]] in the east.",
            "Dive here for a [[Red Shard|marker:MAP_UNDERWATER_ROUTE127:hidden:4]] in the northeast, a [[Star Piece|marker:MAP_UNDERWATER_ROUTE127:hidden:1]] in the west, an [[HP Up|marker:MAP_UNDERWATER_ROUTE127:hidden:2]] in the middle and a [[Heart Scale|marker:MAP_UNDERWATER_ROUTE127:hidden:3]] in the south.",
            "The trainers have Pokémon up to Lv. 35, among them a Gyarados."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Spheal",
          "why": "Shoal Cave, 50%. Water/Ice with Thick Fat, later a strong Walrein."
        },
        {
          "species": "Snorunt",
          "why": "Ice Room at low tide, 10%. Evolves at Lv. 42."
        },
        {
          "species": "Barboach",
          "why": "Whiscash beats both Camerupt with Water and Ground moves."
        },
        {
          "species": "Electrike",
          "why": "Manectric beats Crobat and Golbat."
        }
      ],
      "unlocks": [
        "HM08 Dive"
      ]
    },
    {
      "id": "e28",
      "title": "Seafloor Cavern",
      "summary": "Dive to the trench on Route 128, cross Seafloor Cavern and see how Archie wakes Kyogre.",
      "areas": [
        "MAP_ROUTE128",
        "MAP_UNDERWATER_ROUTE128",
        "MAP_UNDERWATER_SEAFLOOR_CAVERN",
        "MAP_SEAFLOOR_CAVERN_ENTRANCE",
        "MAP_SEAFLOOR_CAVERN_ROOM1",
        "MAP_SEAFLOOR_CAVERN_ROOM2",
        "MAP_SEAFLOOR_CAVERN_ROOM3",
        "MAP_SEAFLOOR_CAVERN_ROOM4",
        "MAP_SEAFLOOR_CAVERN_ROOM5",
        "MAP_SEAFLOOR_CAVERN_ROOM6",
        "MAP_SEAFLOOR_CAVERN_ROOM7",
        "MAP_SEAFLOOR_CAVERN_ROOM8",
        "MAP_SEAFLOOR_CAVERN_ROOM9"
      ],
      "levelCap": 43,
      "sections": [
        {
          "title": "Route 128",
          "zone": "MAP_ROUTE128",
          "steps": [
            "Surf south from Route 127. Heal in Mossdeep City before you leave, and bring **Strength**, **Rock Smash**, **Surf** and **Dive**.",
            "Fish for **Corsola** (15%) and **Luvdisc** (40%) with the Super Rod. Luvdisc often holds a Heart Scale.",
            "Heart Scales are hidden on the sandbanks in the [[north|marker:MAP_ROUTE128:hidden:1]], the [[middle|marker:MAP_ROUTE128:hidden:2]] and the [[southwest|marker:MAP_ROUTE128:hidden:3]].",
            "The trainers have Pokémon between Lv. 31 and 36."
          ]
        },
        {
          "title": "The trench",
          "zone": "MAP_UNDERWATER_ROUTE128",
          "steps": [
            "Look for the dark water in the west of the route and dive. A [[Protein|marker:MAP_UNDERWATER_ROUTE128:hidden:1]] lies north of the cave entrance and a [[Pearl|marker:MAP_UNDERWATER_ROUTE128:hidden:2]] in the middle.",
            "Swim south into the underwater cave. The stolen submarine is parked at the end. Press B to come up."
          ]
        },
        {
          "title": "Seafloor Cavern",
          "zone": "MAP_SEAFLOOR_CAVERN_ENTRANCE",
          "intro": "Nine rooms with boulders and strong currents. Zubat and Golbat live everywhere, so bring Repels.",
          "steps": [
            "**Room 1:** beat the Grunt (Poochyena Lv. 36) and push the boulder on the way aside. The exit in the north leads on.",
            "**Room 2:** the exit in the **northeast** needs only Strength. For the one in the **northwest** you also need Rock Smash. Both lead to the same place.",
            "**The water rooms:** the current carries you. Look where the arrows go and enter the water from the side that brings you north. If you land in the entrance again, start over.",
            "**Room 3:** beat the Grunt (Mightyena and Golbat Lv. 35) and Admin [[Shelly|marker:MAP_SEAFLOOR_CAVERN_ROOM3:trainer:1]]. The boulders around her are only decoration.",
            "The rooms in the southeast hold two more Grunts and no items. You can leave them out."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Aqua Admin Shelly",
              "text": "**Sharpedo Lv. 37** (Crunch, Slash) and **Mightyena Lv. 37** (Swagger, Take Down). One Fighting type beats both. Sharpedo has **Rough Skin**: every contact move hurts the attacker, so use Thunderbolt, Giga Drain or another special move."
            },
            {
              "kind": "puzzle",
              "label": "The last boulder room",
              "text": "Twelve boulders stand in three rows. In the **front row**, push the left and the right boulder **up** and the middle one to the **right**. Walk through the gap and push the next middle boulder **up**, the one left of it to the **left** and the one behind it **up**. Then push the right boulder of the second row to the **right**, the one behind it **up**, and the last one in the middle to the **right**. If you get stuck, leave the room and come back."
            }
          ]
        },
        {
          "title": "Kyogre awakens",
          "zone": "MAP_SEAFLOOR_CAVERN_ROOM9",
          "steps": [
            "In the last room, take [[TM26 Earthquake|marker:MAP_SEAFLOOR_CAVERN_ROOM9:item:1]] in the north first. It is the strongest Ground move, and you find only one.",
            "Heal and save. When you go to **Kyogre**, [[Archie|marker:MAP_SEAFLOOR_CAVERN_ROOM9:trainer:1]] stops you.",
            "Archie uses the **Red Orb**. Kyogre wakes up and disappears, and it starts to rain in the whole region. **Maxie** arrives and understands that they were both wrong.",
            "You are back on the surface. **Steven** tells you to come to **Sootopolis City**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Aqua Leader Archie",
              "text": "**Mightyena Lv. 41**, **Crobat Lv. 41** and **Sharpedo Lv. 43**. A Fighting type beats Mightyena. Use Electric, Ice, Rock or Psychic against Crobat, whose **Confuse Ray** can cost you several turns. **Electric** moves beat Sharpedo without contact. Taunt stops your status moves, so attack directly.",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_SEAFLOOR_CAVERN_ROOM3",
          "name": "Shelly"
        },
        {
          "map": "MAP_SEAFLOOR_CAVERN_ROOM9",
          "name": "Archie"
        }
      ],
      "recommended": [
        {
          "species": "Electrike",
          "why": "Manectric beats Sharpedo and Crobat without contact."
        },
        {
          "species": "Magnemite",
          "why": "Magneton resists almost everything that Archie uses."
        },
        {
          "species": "Shroomish",
          "why": "Breloom beats Sharpedo and Mightyena."
        },
        {
          "species": "Makuhita",
          "why": "Hariyama beats both Mightyena."
        }
      ]
    },
    {
      "id": "e29",
      "title": "Sootopolis City & Sky Pillar",
      "summary": "Dive into Sootopolis City, find Wallace, wake Rayquaza on Sky Pillar and end the storm.",
      "areas": [
        "MAP_ROUTE126",
        "MAP_UNDERWATER_ROUTE126",
        "MAP_UNDERWATER_SOOTOPOLIS_CITY",
        "MAP_SOOTOPOLIS_CITY",
        "MAP_CAVE_OF_ORIGIN_ENTRANCE",
        "MAP_CAVE_OF_ORIGIN_1F",
        "MAP_ROUTE129",
        "MAP_ROUTE130",
        "MAP_ROUTE131",
        "MAP_PACIFIDLOG_TOWN",
        "MAP_PACIFIDLOG_TOWN_HOUSE2",
        "MAP_SKY_PILLAR_OUTSIDE",
        "MAP_SKY_PILLAR_1F",
        "MAP_SKY_PILLAR_3F",
        "MAP_SKY_PILLAR_5F",
        "MAP_SKY_PILLAR_TOP",
        "MAP_PACIFIDLOG_TOWN_HOUSE3",
        "MAP_PACIFIDLOG_TOWN_POKEMON_CENTER_1F",
        "MAP_SOOTOPOLIS_CITY_LOTAD_AND_SEEDOT_HOUSE"
      ],
      "levelCap": 45,
      "sections": [
        {
          "title": "Route 126",
          "zone": "MAP_ROUTE126",
          "intro": "The weather changes between burning sun and heavy rain, and that also counts in battle. The high white rock in the middle is a crater, and the city lies inside.",
          "steps": [
            "Surf west from Route 127. A [[Green Shard|marker:MAP_ROUTE126:item:1]] lies on the island in the northwest.",
            "Dive. Hidden on the sea floor: an [[Ultra Ball|marker:MAP_UNDERWATER_ROUTE126:hidden:2]] and a [[Heart Scale|marker:MAP_UNDERWATER_ROUTE126:hidden:1]] in the north, a [[Stardust|marker:MAP_UNDERWATER_ROUTE126:hidden:3]] in the northeast, a [[Pearl|marker:MAP_UNDERWATER_ROUTE126:hidden:4]], an [[Iron|marker:MAP_UNDERWATER_ROUTE126:hidden:5]] and a [[Yellow Shard|marker:MAP_UNDERWATER_ROUTE126:hidden:6]] in the west, a [[Blue Shard|marker:MAP_UNDERWATER_ROUTE126:hidden:8]] in the southwest and a [[Big Pearl|marker:MAP_UNDERWATER_ROUTE126:hidden:7]] in the southeast.",
            "The entrance is in the **south** of the crater, a little east of the middle. Swim into the tunnel and press B to come up."
          ]
        },
        {
          "title": "Sootopolis City",
          "zone": "MAP_SOOTOPOLIS_CITY",
          "intro": "Groudon and Kyogre are fighting in the lake.",
          "steps": [
            "Heal at the [[Pokémon Center|marker:MAP_SOOTOPOLIS_CITY:warp:1]] in the east.",
            "In the [[Lotad and Seedot House|marker:MAP_SOOTOPOLIS_CITY:warp:6]], two brothers look for the largest Pokémon of their kind. If you beat their record, each gives you an [[Elixir|marker:MAP_SOOTOPOLIS_CITY_LOTAD_AND_SEEDOT_HOUSE:gift:1]].",
            "Surf to the west side and talk to **Steven**. He brings you to the [[Cave of Origin|marker:MAP_SOOTOPOLIS_CITY:warp:4]].",
            "Walk to the bottom. **Sableye** (30%) lives here. **Wallace** waits at the end and asks where Rayquaza could be. Answer **Sky Pillar**."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "The right answer",
              "text": "If you choose Mt. Pyre or do not remember, Wallace simply asks again."
            }
          ]
        },
        {
          "title": "The way to Sky Pillar",
          "zone": "MAP_ROUTE129",
          "steps": [
            "Fly to Mossdeep City or surf from Route 128 to the southwest over **Routes 129, 130 and 131**. On Route 129, **Wailord** (1%) swims in the open sea.",
            "The trainers have Pokémon from Lv. 26 to 35. Electric and Grass moves are enough for almost all of them.",
            "**Optional:** go on west to [[Pacifidlog Town|marker:MAP_PACIFIDLOG_TOWN:warp:1]], a village on floating logs. You can fly here afterwards.",
            "In [[house 2|marker:MAP_PACIFIDLOG_TOWN:warp:2]], a man gives you [[TM27 Return or TM21 Frustration|marker:MAP_PACIFIDLOG_TOWN_HOUSE2:gift:1]]: Return if your first Pokémon likes you a lot, Frustration if it does not. You can come back every week.",
            "In [[house 3|marker:MAP_PACIFIDLOG_TOWN:warp:3]], a man trades a [[Horsea|marker:MAP_PACIFIDLOG_TOWN_HOUSE3:imp_npc:2]] for a **Bagon**. A tutor in the Pokémon Center teaches [[Explosion|marker:MAP_PACIFIDLOG_TOWN_POKEMON_CENTER_1F:imp_npc:13]] once.",
            "Sky Pillar stands on the rocks in the north of Route 131. Go through the short cave."
          ]
        },
        {
          "title": "Sky Pillar",
          "zone": "MAP_SKY_PILLAR_1F",
          "steps": [
            "**Wallace** is at the entrance. The door is open, and he goes back to the city.",
            "Climb up. The floors are still whole, so you do **not** need a bike this time.",
            "**Sableye**, **Golbat**, **Claydol**, **Banette** and on 5F **Altaria** (6%) live here at Lv. 33 to 39. Claydol and Altaria are worth a ball.",
            "On the roof, walk to **Rayquaza**. It wakes up and flies away. You do not have to fight."
          ]
        },
        {
          "title": "The end of the storm",
          "zone": "MAP_SOOTOPOLIS_CITY",
          "steps": [
            "Fly to Sootopolis City. **Rayquaza** comes down and stops the two giants. The weather is normal again.",
            "Talk to **Archie** and **Maxie** in front of the Gym. They leave the city.",
            "Talk to [[Wallace|marker:MAP_SOOTOPOLIS_CITY:gift:3]] at the Cave of Origin. He gives you **HM07 Waterfall**. The Gym is open now.",
            "From now on, **Rayquaza (Lv. 70)** waits on Sky Pillar. To reach it, you need the Mach Bike."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Swablu",
          "why": "Altaria (Lv. 35) is a Dragon type for the end of the game. Wild on 5F, 6%."
        },
        {
          "species": "Wailmer",
          "why": "Evolves into Wailord at Lv. 40. You need a Wailord much later."
        },
        {
          "species": "Spheal",
          "why": "Sealeo at Lv. 32, Walrein at Lv. 44."
        }
      ],
      "unlocks": [
        "HM07 Waterfall"
      ]
    },
    {
      "id": "e30",
      "title": "Sootopolis Gym: Juan",
      "summary": "Cross the thin ice of the last Gym and beat Juan, a master of Water types.",
      "areas": [
        "MAP_SOOTOPOLIS_CITY",
        "MAP_SOOTOPOLIS_CITY_GYM_1F",
        "MAP_SOOTOPOLIS_CITY_GYM_B1F",
        "MAP_SOOTOPOLIS_CITY_HOUSE1",
        "MAP_SOOTOPOLIS_CITY_POKEMON_CENTER_1F",
        "MAP_SOOTOPOLIS_CITY_MART"
      ],
      "levelCap": 46,
      "sections": [
        {
          "title": "The city after the storm",
          "zone": "MAP_SOOTOPOLIS_CITY",
          "steps": [
            "The people are outside again. Pick up everything that was closed before.",
            "In the [[house in the northwest|marker:MAP_SOOTOPOLIS_CITY:warp:5]], a Black Belt gives you [[TM31 Brick Break|marker:MAP_SOOTOPOLIS_CITY_HOUSE1:gift:1]]. It is a reliable Fighting move and breaks Reflect and Light Screen.",
            "In the Pokémon Center, a girl teaches [[Double-Edge|marker:MAP_SOOTOPOLIS_CITY_POKEMON_CENTER_1F:imp_npc:12]] once.",
            "The boy in the southwest gives you a [[Figy or Iapapa Berry|marker:MAP_SOOTOPOLIS_CITY:gift:1]] every day.",
            "The [[Mart|marker:MAP_SOOTOPOLIS_CITY_MART:mart:1]] in the west sells Max Potions, Full Heals and Revives."
          ]
        },
        {
          "title": "The ice puzzle",
          "zone": "MAP_SOOTOPOLIS_CITY_GYM_1F",
          "intro": "Three fields of thin ice lie between you and the Leader. The stairs behind a field only appear when you have stepped on **every** tile.",
          "steps": [
            "A tile cracks on the first step and breaks on the second. If you fall, you land on B1F among the trainers and walk back up."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "First field (7 tiles)",
              "text": "From the first tile: 1 left, 1 up, 2 right, 1 up, 1 left. Then go up the stairs."
            },
            {
              "kind": "puzzle",
              "label": "Second field (19 tiles)",
              "text": "From the first tile: 3 right, 2 up, 2 left, 1 down, 2 left, 1 down, 2 left, 2 up, 3 right. The stairs are above you."
            },
            {
              "kind": "puzzle",
              "label": "Third field (38 tiles)",
              "text": "From the first tile: 2 left, 1 up, 1 left, 1 down, 2 left, 3 up, 1 right, 1 down, 2 right, 1 up, 1 right, 1 down, 1 right, 1 down, 1 right, 1 down, 1 right, 1 up, 2 right, 1 down, 1 right, 3 up, 2 left, 1 down, 1 left, 1 up, 2 left."
            }
          ]
        },
        {
          "title": "The trainers on B1F",
          "zone": "MAP_SOOTOPOLIS_CITY_GYM_B1F",
          "steps": [
            "Ten trainers wait downstairs, with Water types from Lv. 35 to 40. You meet them only if you fall on purpose. They give good experience for an Electric or Grass type."
          ]
        },
        {
          "title": "Leader Juan",
          "zone": "MAP_SOOTOPOLIS_CITY_GYM_1F",
          "steps": [
            "You receive the **Rain Badge** and **TM03 Water Pulse**. All Pokémon obey you now, and you can use **Waterfall** outside battle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Juan",
              "text": "**Luvdisc Lv. 41**, **Whiscash Lv. 41**, **Sealeo Lv. 43**, **Crawdaunt Lv. 43** and **Kingdra Lv. 46**. **Electric** beats Luvdisc, Sealeo and Crawdaunt. **Whiscash** is Water/Ground: Electric does nothing, but **Grass** does four times the damage. Crawdaunt is also weak to Fighting, Sealeo to Fighting and Rock. **Kingdra** is weak only to Dragon. It uses **Double Team** and **Rest**, so the battle gets long if you wait. Use your strongest neutral attack at once, or moves that never miss: Aerial Ace, Shock Wave, Magical Leaf.",
              "after": 0
            },
            {
              "kind": "tip",
              "label": "Attract",
              "text": "Luvdisc's Attract only works on Pokémon of the other gender. Start with a Pokémon without a gender such as Magneton, and it does nothing.",
              "after": 0
            }
          ]
        },
        {
          "title": "With Waterfall",
          "zone": "MAP_SOOTOPOLIS_CITY",
          "steps": [
            "[[Meteor Falls|zone:MAP_METEOR_FALLS_1F_1R]]: climb the waterfall. In the depths you find [[TM02 Dragon Claw|marker:MAP_METEOR_FALLS_B1F_2R:item:1]] and wild **Bagon** (25%), which becomes Salamence at Lv. 50.",
            "[[Route 119|zone:MAP_ROUTE118]]: a [[Rare Candy|marker:MAP_ROUTE119:item:5]] and a [[Nugget|marker:MAP_ROUTE119:item:8]] lie above the waterfall. For the last step you also need the Acro Bike.",
            "When you are ready, the Pokémon League calls: go on to **Ever Grande City**."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_SOOTOPOLIS_CITY_GYM_1F",
          "name": "Juan"
        }
      ],
      "recommended": [
        {
          "species": "Electrike",
          "why": "Manectric beats Luvdisc, Sealeo and Crawdaunt."
        },
        {
          "species": "Shroomish",
          "why": "Breloom beats Whiscash, Sealeo and Crawdaunt."
        },
        {
          "species": "Magnemite",
          "why": "Magneton has no gender and resists Ice."
        },
        {
          "species": "Seedot",
          "why": "Shiftry hits Whiscash for four times the damage."
        }
      ],
      "unlocks": [
        "Rain Badge",
        "TM03 Water Pulse",
        "Waterfall outside battle"
      ]
    },
    {
      "id": "e31",
      "title": "Ever Grande City & Victory Road",
      "summary": "Climb the waterfall to Ever Grande City, cross Victory Road and beat Wally at the entrance.",
      "areas": [
        "MAP_ROUTE128",
        "MAP_EVER_GRANDE_CITY",
        "MAP_EVER_GRANDE_CITY_POKEMON_CENTER_1F",
        "MAP_VICTORY_ROAD_1F",
        "MAP_VICTORY_ROAD_B1F",
        "MAP_VICTORY_ROAD_B2F",
        "MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F"
      ],
      "levelCap": 45,
      "sections": [
        {
          "title": "Ever Grande City",
          "zone": "MAP_EVER_GRANDE_CITY",
          "steps": [
            "Surf east over **Route 128** and climb the waterfall. The path leads through a field of flowers.",
            "Heal at the [[Pokémon Center|marker:MAP_EVER_GRANDE_CITY:warp:2]], then you can fly here at any time.",
            "You need **Surf**, **Waterfall**, **Strength** and **Rock Smash** in your team, and **Flash** for the lower floors. A second HM user keeps your best Pokémon free of weak moves."
          ]
        },
        {
          "title": "Victory Road 1F",
          "zone": "MAP_VICTORY_ROAD_1F",
          "intro": "The trainers here have fully evolved Pokémon from Lv. 42 to 45. Use Repels between them if you only want to pass.",
          "steps": [
            "**Wally** stops you behind the first bridge. Heal before you cross it.",
            "Go on to the [[Max Elixir|marker:MAP_VICTORY_ROAD_1F:item:1]] in the east, then take the ladder in the **northwest** down to B1F.",
            "The Pokémon are at Lv. 36 to 40: Hariyama and Golbat (25% each), **Lairon** (10%) and Loudred (10%)."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Wally",
              "text": "**Altaria Lv. 44**, **Delcatty Lv. 43**, **Roselia Lv. 44**, **Magneton Lv. 41** and **Gardevoir Lv. 45**. **Ice** beats Altaria (four times) and Roselia. A Fighting type beats Delcatty and hits Magneton. **Ground** or Fire beats Magneton. Gardevoir uses **Calm Mind**: hit it quickly with a physical Ghost, Bug or strong neutral move. Dark types are immune to its Psychic and Future Sight.",
              "after": 1
            },
            {
              "kind": "missable",
              "label": "The southeast corner",
              "text": "The [[PP Up|marker:MAP_VICTORY_ROAD_1F:item:2]] and a hidden [[Ultra Ball|marker:MAP_VICTORY_ROAD_1F:hidden:1]] lie in a part that you only reach over the ladder in the **east of B1F**."
            }
          ]
        },
        {
          "title": "B1F and B2F",
          "zone": "MAP_VICTORY_ROAD_B1F",
          "intro": "It is dark here. Use Flash at the first ladder.",
          "steps": [
            "Move the boulders with Strength and break the rocks. Behind them, you find the [[Full Restore|marker:MAP_VICTORY_ROAD_B1F:item:2]] in the north and the ladder down in the middle.",
            "On the way to the east ladder you can go up to the PP Up on 1F.",
            "The rocks hide **Graveler** (70%). In the grassless caves you meet **Mawile** (5%), which lives almost only here.",
            "**B2F:** near the ladder, a [[Max Repel|marker:MAP_VICTORY_ROAD_B2F:hidden:2]] is hidden in the northeast. The ladder there leads up to a closed corner of B1F with [[TM29 Psychic|marker:MAP_VICTORY_ROAD_B1F:item:1]]. Do not leave it behind.",
            "Surf over the lake and use **Waterfall**. The [[Full Heal|marker:MAP_VICTORY_ROAD_B2F:item:1]] lies in the northwest and a hidden [[Elixir|marker:MAP_VICTORY_ROAD_B2F:hidden:1]] in the north. The ladder in the **southwest** brings you up.",
            "**Sableye** (35%) is common on B2F. It has no weakness at all.",
            "Back on B1F, solve the last boulders, and go up to 1F. The exit is north of you."
          ]
        },
        {
          "title": "The Pokémon League",
          "zone": "MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F",
          "steps": [
            "Inside the [[building|marker:MAP_EVER_GRANDE_CITY:warp:1]] you find a [[nurse|marker:MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F:center:1]] and a [[shop|marker:MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F:mart:1]] with **Full Restores** and **Revives**.",
            "You cannot leave between the five battles of the League. Prepare your team here: the next chapter shows what you need."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "How strong should you be?",
              "text": "Pokémon around **Lv. 50** can win. The trainers in Victory Road and Wally give the best experience before the League."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_VICTORY_ROAD_1F",
          "name": "Wally"
        }
      ],
      "recommended": [
        {
          "species": "Aron",
          "why": "Lairon (Lv. 40) lives here and becomes Aggron at Lv. 42."
        },
        {
          "species": "Snorunt",
          "why": "Glalie beats Altaria with one Ice move."
        },
        {
          "species": "Carvanha",
          "why": "Sharpedo is immune to Gardevoir's Psychic moves."
        },
        {
          "species": "Makuhita",
          "why": "Hariyama can be caught here at Lv. 38 to 44."
        }
      ]
    },
    {
      "id": "e32",
      "title": "Elite Four & Champion Wallace",
      "summary": "Beat the Elite Four and Champion Wallace in a row to enter the Hall of Fame.",
      "areas": [
        "MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F",
        "MAP_EVER_GRANDE_CITY_SIDNEYS_ROOM",
        "MAP_EVER_GRANDE_CITY_PHOEBES_ROOM",
        "MAP_EVER_GRANDE_CITY_GLACIAS_ROOM",
        "MAP_EVER_GRANDE_CITY_DRAKES_ROOM",
        "MAP_EVER_GRANDE_CITY_CHAMPIONS_ROOM"
      ],
      "levelCap": 58,
      "sections": [
        {
          "title": "Preparation",
          "zone": "MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F",
          "steps": [
            "You fight five times in a row and cannot leave. If you lose, you start again with Sidney.",
            "Buy about **ten Full Restores**, ten Revives and some Full Heals. Heal your team between the battles in the Bag menu.",
            "Good types for the League: **Electric** (Glacia, Wallace), **Ice** (Drake), **Fighting** (Sidney, Glacia) and **Dark** or **Ghost** (Phoebe). **Grass** helps against Wallace's Whiscash.",
            "Useful TMs: [[TM13 Ice Beam|marker:MAP_MAUVILLE_CITY:warp:4]] and [[TM24 Thunderbolt|marker:MAP_MAUVILLE_CITY:warp:2]] from the Game Corner, [[TM26 Earthquake|marker:MAP_SEAFLOOR_CAVERN_ROOM9:item:1]] and [[TM30 Shadow Ball|marker:MAP_MT_PYRE_6F:item:1]].",
            "Save in the hall, and save again between the battles."
          ]
        },
        {
          "title": "Sidney",
          "zone": "MAP_EVER_GRANDE_CITY_SIDNEYS_ROOM",
          "steps": [
            "Leave your Psychic types in the back. The door to the next room opens after the battle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Sidney (Dark)",
              "text": "**Mightyena Lv. 46**, **Shiftry Lv. 48**, **Cacturne Lv. 46**, **Crawdaunt Lv. 48** and **Absol Lv. 49**. **Fighting** and **Bug** beat almost everything. Fire, Ice and Flying beat Shiftry and Cacturne, Electric beats Crawdaunt. Do not let Absol use **Swords Dance**: Rock Slide and Aerial Ace hurt a lot afterwards. Psychic moves do nothing.",
              "after": 0
            }
          ]
        },
        {
          "title": "Phoebe",
          "zone": "MAP_EVER_GRANDE_CITY_PHOEBES_ROOM",
          "steps": [
            "Restore PP with an Elixir if you need it."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Phoebe (Ghost)",
              "text": "**Dusclops Lv. 48**, **Banette Lv. 49**, **Sableye Lv. 50**, **Banette Lv. 49** and **Dusclops Lv. 51**. Normal and Fighting moves have no effect. **Dark** and **Ghost** moves beat Dusclops and Banette. Sableye has no weakness, use your strongest attack. The first Dusclops uses Curse and Confuse Ray, the last one knows **Ice Beam, Rock Slide and Earthquake**. One Banette uses **Grudge**: the move that defeats it loses all its PP, so do not finish it with your best attack.",
              "after": 0
            }
          ]
        },
        {
          "title": "Glacia",
          "zone": "MAP_EVER_GRANDE_CITY_GLACIAS_ROOM",
          "steps": [
            "Heal completely here: Drake hits the hardest."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Glacia (Ice)",
              "text": "**Sealeo Lv. 50**, **Glalie Lv. 50**, **Sealeo Lv. 52**, **Glalie Lv. 52** and **Walrein Lv. 53**. **Fighting** and **Rock** beat all five. **Electric** and Grass beat Sealeo and Walrein, **Fire** and Steel beat Glalie. The second Glalie can use **Explosion**, so attack it with a Rock, Steel or Ghost type. **Hail** hurts everyone who is not an Ice type. Walrein's **Sheer Cold** defeats you with one hit, but it rarely works.",
              "after": 0
            }
          ]
        },
        {
          "title": "Drake",
          "zone": "MAP_EVER_GRANDE_CITY_DRAKES_ROOM",
          "steps": [
            "Send an Ice type first. Altaria and Kingdra get faster and stronger with **Dragon Dance**, so attack at once and do not switch around."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Drake (Dragon)",
              "text": "**Shelgon Lv. 52**, **Altaria Lv. 54**, **Kingdra Lv. 53**, **Flygon Lv. 53** and **Salamence Lv. 55**. One **Ice Beam** is often enough: it does four times the damage to Altaria, Flygon and Salamence, and double to Shelgon. Kingdra is weak only to **Dragon**. Flygon and Salamence know **Flamethrower**, so protect your Ice and Steel types. Salamence lowers your Attack with **Intimidate**, which makes a special attacker better.",
              "after": 0
            }
          ]
        },
        {
          "title": "Champion Wallace",
          "zone": "MAP_EVER_GRANDE_CITY_CHAMPIONS_ROOM",
          "steps": [
            "**Your rival** and **Professor Birch** come in. Wallace leads you to the **Hall of Fame**, and the game is saved.",
            "After the credits, you wake up at home. New places are open now."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Champion Wallace (Water)",
              "text": "**Wailord Lv. 57**, **Tentacruel Lv. 55**, **Ludicolo Lv. 56**, **Whiscash Lv. 56**, **Gyarados Lv. 56** and **Milotic Lv. 58**. **Electric** beats Wailord, Tentacruel, Milotic and above all **Gyarados** (four times). **Ludicolo** is Water/Grass: use Flying, Poison or Bug. **Whiscash** takes four times the damage from Grass. Hit Wailord early, because **Water Spout** gets weaker when its HP go down. Milotic heals with **Recover** and uses **Toxic**, so keep two strong Electric or Grass attacks for the end.",
              "after": 0
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_EVER_GRANDE_CITY_SIDNEYS_ROOM",
          "name": "Sidney"
        },
        {
          "map": "MAP_EVER_GRANDE_CITY_PHOEBES_ROOM",
          "name": "Phoebe"
        },
        {
          "map": "MAP_EVER_GRANDE_CITY_GLACIAS_ROOM",
          "name": "Glacia"
        },
        {
          "map": "MAP_EVER_GRANDE_CITY_DRAKES_ROOM",
          "name": "Drake"
        },
        {
          "map": "MAP_EVER_GRANDE_CITY_CHAMPIONS_ROOM",
          "name": "Wallace"
        }
      ],
      "recommended": [
        {
          "species": "Electrike",
          "why": "Manectric is your best Pokémon against Wallace."
        },
        {
          "species": "Snorunt",
          "why": "Glalie with Ice Beam beats Drake."
        },
        {
          "species": "Makuhita",
          "why": "Hariyama is strong against Sidney and Glacia."
        },
        {
          "species": "Carvanha",
          "why": "Sharpedo with Crunch beats Phoebe."
        }
      ],
      "unlocks": [
        "Hall of Fame",
        "Post-game"
      ]
    }
  ],
  "postgame": [
    {
      "id": "p01",
      "title": "After the Credits: Gifts, Beldum & the Roaming Eon Pokémon",
      "summary": "Collect the gifts that wait after the credits, and choose which Eon Pokémon roams through Hoenn.",
      "areas": [
        "MAP_LITTLEROOT_TOWN",
        "MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_1F",
        "MAP_LITTLEROOT_TOWN_MAYS_HOUSE_1F",
        "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB",
        "MAP_MOSSDEEP_CITY_STEVENS_HOUSE"
      ],
      "levelCap": 40,
      "sections": [
        {
          "title": "At home",
          "zone": "MAP_LITTLEROOT_TOWN",
          "steps": [
            "You wake up in your room. Go downstairs: **Norman** gives you the **S.S. Ticket** for the ferry in Slateport and Lilycove City.",
            "When he has left, the TV shows a report about a flying Pokémon. Your mom asks for its color.",
            "Go to [[Professor Birch's Lab|zone:MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB]]. He upgrades your Pokédex to the **National Pokédex**. From now on, Pokémon from other regions appear, and trades with other games are possible."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Red or blue",
              "text": "**Red** lets **Latias (Lv. 40)** fly through Hoenn, **blue** lets **Latios (Lv. 40)** fly. You choose only once. The other one lives on Southern Island, which needs a Nintendo event ticket.",
              "after": 2
            }
          ]
        },
        {
          "title": "Steven's house",
          "zone": "MAP_MOSSDEEP_CITY_STEVENS_HOUSE",
          "steps": [
            "Fly to Mossdeep City. [[Steven's house|marker:MAP_MOSSDEEP_CITY:warp:5]] is empty, but there is a letter and a Poké Ball on the table.",
            "Take the ball: it holds **Beldum (Lv. 5)**. It knows only Take Down until it becomes **Metang** at Lv. 20. At Lv. 45, it becomes **Metagross**."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Raise Beldum",
              "text": "Give it the **Exp. Share**, or put it in the first place and switch at once. Metagross has the best mix of Attack and Defense of all Pokémon in Hoenn that are not legendary."
            }
          ]
        },
        {
          "title": "The roaming Pokémon",
          "zone": "MAP_LITTLEROOT_TOWN",
          "steps": [
            "Latias or Latios moves to another route each time you do. After the first meeting, the Pokédex shows where it is.",
            "Go to a place between two routes, look at the Pokédex, and change the area until you are on the same route. Put a Pokémon of **Lv. 40 or a little below** first and use a **Repel**: then no weaker Pokémon appears.",
            "It runs away in the first turn. **Mean Look** (Golbat at Lv. 42) or the Ability **Shadow Tag** (Wobbuffet from the Safari Zone) stops it.",
            "Damage and paralysis stay until the next meeting. It heals only if you lose it by defeating it, so be careful with strong attacks."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Master Ball",
              "text": "If you still have the **Master Ball** from the Aqua Hideout, this is a good moment to use it."
            }
          ]
        },
        {
          "title": "A gift from Johto",
          "zone": "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB",
          "steps": [
            "Fill the Hoenn Pokédex (200 Pokémon, without Jirachi and Deoxys) and show it to Professor Birch. You may pick **one** of **Chikorita**, **Cyndaquil** and **Totodile** at Lv. 5."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Event islands",
              "text": "**Southern Island** (Eon Ticket), **Faraway Island** (Old Sea Map), **Birth Island** (Aurora Ticket) and **Navel Rock** (Mystic Ticket) can only be reached with tickets that Nintendo gave away at events. You cannot get them by playing."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Beldum",
          "why": "Metagross at Lv. 45, one of the best Pokémon of the game."
        },
        {
          "species": "Golbat",
          "why": "Learns Mean Look at Lv. 42."
        },
        {
          "species": "Chikorita",
          "why": "One of three gifts for the full Hoenn Pokédex."
        }
      ],
      "unlocks": [
        "S.S. Ticket",
        "National Pokédex",
        "Beldum"
      ]
    },
    {
      "id": "p02",
      "title": "The Battle Frontier",
      "summary": "Sail to the Battle Frontier, learn how its seven facilities work and catch Sudowoodo and Smeargle.",
      "areas": [
        "MAP_SLATEPORT_CITY_HARBOR",
        "MAP_SS_TIDAL_ROOMS",
        "MAP_SS_TIDAL_LOWER_DECK",
        "MAP_BATTLE_FRONTIER_OUTSIDE_WEST",
        "MAP_BATTLE_FRONTIER_OUTSIDE_EAST",
        "MAP_BATTLE_FRONTIER_POKEMON_CENTER_1F",
        "MAP_BATTLE_FRONTIER_MART",
        "MAP_BATTLE_FRONTIER_SCOTTS_HOUSE",
        "MAP_BATTLE_FRONTIER_EXCHANGE_SERVICE_CORNER",
        "MAP_ARTISAN_CAVE_1F",
        "MAP_ARTISAN_CAVE_B1F",
        "MAP_BATTLE_FRONTIER_LOUNGE1",
        "MAP_BATTLE_FRONTIER_LOUNGE5",
        "MAP_BATTLE_FRONTIER_LOUNGE6",
        "MAP_BATTLE_FRONTIER_LOUNGE7"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "The S.S. Tidal",
          "zone": "MAP_SS_TIDAL_ROOMS",
          "steps": [
            "Show the **S.S. Ticket** in the harbor of [[Slateport City|marker:MAP_SLATEPORT_CITY:warp:7]] or Lilycove City. The trip takes a while, so walk through the ship.",
            "A passenger in a cabin gives you [[TM49 Snatch|marker:MAP_SS_TIDAL_ROOMS:gift:1]]. [[Leftovers|marker:MAP_SS_TIDAL_LOWER_DECK:hidden:1]] are hidden in the northwest of the lower deck, probably the best held item of the game.",
            "The trainers in the cabins have Pokémon up to Lv. 45, and a bed heals your team.",
            "**Scott** is on board as well. He invites you to the **Battle Frontier**. After the first visit, you can fly there."
          ]
        },
        {
          "title": "The island",
          "zone": "MAP_BATTLE_FRONTIER_OUTSIDE_WEST",
          "steps": [
            "You get a **Frontier Pass** at the gate. It shows your symbols and your Battle Points (BP).",
            "Visit [[Scott's house|marker:MAP_BATTLE_FRONTIER_OUTSIDE_WEST:warp:2]] first. He gives you between 1 and 4 BP. You get more if you met him often during your trip.",
            "He gives you a [[Lansat Berry|marker:MAP_BATTLE_FRONTIER_SCOTTS_HOUSE:gift:1]] for all seven **Silver Symbols** and a Starf Berry for all seven **Gold Symbols**.",
            "The [[Mart|marker:MAP_BATTLE_FRONTIER_MART:mart:1]] sells all vitamins for ₽9800 each. The [[Pokémon Center|marker:MAP_BATTLE_FRONTIER_POKEMON_CENTER_1F:center:1]] is in the southwest of the eastern half.",
            "In [[Lounge 1|marker:MAP_BATTLE_FRONTIER_LOUNGE1:imp_npc:31]], a breeder tells you how good the hidden values of a Pokémon are. In [[Lounge 5|marker:MAP_BATTLE_FRONTIER_LOUNGE5:imp_npc:32]], a girl explains natures."
          ]
        },
        {
          "title": "The seven facilities",
          "zone": "MAP_BATTLE_FRONTIER_OUTSIDE_EAST",
          "intro": "You choose between Lv. 50 and Open Level (from Lv. 60). Your Pokémon get no experience and keep no damage. Very strong legendary Pokémon such as Kyogre, Groudon and Rayquaza are not allowed.",
          "steps": [
            "**Battle Tower:** seven battles in a row with three Pokémon. **Anabel** comes in battle 35 and 70.",
            "**Battle Dome:** a tournament with 16 trainers. You see the team of your opponent and choose two of three Pokémon. **Tucker** waits in the fifth and the tenth tournament.",
            "**Battle Palace:** you cannot give orders. The nature of a Pokémon decides how it fights. **Spenser** comes in battle 21 and 42.",
            "**Battle Arena:** a judge decides after three turns. Attack always, because defense costs points. **Greta** comes in battle 28 and 56.",
            "**Battle Factory:** you borrow Pokémon and may exchange one after each win. **Noland** comes in battle 21 and 42.",
            "**Battle Pike:** choose one of three doors in each room and hope for the best. **Lucy** waits in room 28 and 140.",
            "**Battle Pyramid:** climb seven dark floors without your own items. **Brandon** waits on floor 21 and 70."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Where to begin",
              "text": "The **Battle Factory** needs no trained team at all. The **Battle Dome** is short, and a team of three strong Pokémon at Lv. 50 is enough for the first points."
            }
          ]
        },
        {
          "title": "What to buy",
          "zone": "MAP_BATTLE_FRONTIER_EXCHANGE_SERVICE_CORNER",
          "steps": [
            "The [[exchange corner|marker:MAP_BATTLE_FRONTIER_EXCHANGE_SERVICE_CORNER:imp_npc:33]] sells vitamins for 1 BP each. The [[counter in the east|marker:MAP_BATTLE_FRONTIER_EXCHANGE_SERVICE_CORNER:imp_npc:34]] has Leftovers and Quick Claw (48 BP), **Choice Band**, Scope Lens and King's Rock (64 BP).",
            "Two tutors in [[Lounge 7|marker:MAP_BATTLE_FRONTIER_LOUNGE7:imp_npc:14]] teach moves for BP as often as you want: the left one Body Slam, Rock Slide, Counter and others, the [[right one|marker:MAP_BATTLE_FRONTIER_LOUNGE7:imp_npc:15]] **Ice Punch**, **ThunderPunch**, **Fire Punch**, Icy Wind and others.",
            "In Lounge 6, a girl trades her [[Meowth|marker:MAP_BATTLE_FRONTIER_LOUNGE6:imp_npc:3]] for a **Skitty**. There is no other Meowth in Emerald."
          ]
        },
        {
          "title": "Sudowoodo and Artisan Cave",
          "zone": "MAP_ARTISAN_CAVE_1F",
          "steps": [
            "A strange tree blocks the way in the southeast. Use the **Wailmer Pail** from the flower shop on Route 104: [[Sudowoodo (Lv. 40)|marker:MAP_BATTLE_FRONTIER_OUTSIDE_EAST:static:sudowoodo]] attacks. Save before.",
            "Surf behind it to **Artisan Cave**. Only **Smeargle** (Lv. 40 to 50) lives here. It learns **Sketch** every ten levels and copies a move forever.",
            "1F: [[Carbos|marker:MAP_ARTISAN_CAVE_1F:item:1]]. B1F: [[HP Up|marker:MAP_ARTISAN_CAVE_B1F:item:1]] and, hidden, [[Zinc|marker:MAP_ARTISAN_CAVE_B1F:hidden:1]], [[Calcium|marker:MAP_ARTISAN_CAVE_B1F:hidden:2]], [[Protein|marker:MAP_ARTISAN_CAVE_B1F:hidden:3]] and [[Iron|marker:MAP_ARTISAN_CAVE_B1F:hidden:4]]."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Beldum",
          "why": "Metagross is one of the best Pokémon for the Battle Frontier."
        },
        {
          "species": "Smeargle",
          "why": "Artisan Cave. Can learn False Swipe and Spore for catching."
        },
        {
          "species": "Sudowoodo",
          "why": "Only one, on the east side of the island."
        }
      ],
      "unlocks": [
        "Battle Frontier",
        "TM49 Snatch",
        "Artisan Cave"
      ]
    },
    {
      "id": "p04",
      "title": "Sky Pillar: Rayquaza",
      "summary": "Ride the Mach Bike over the cracked floors of Sky Pillar and catch Rayquaza.",
      "areas": [
        "MAP_ROUTE131",
        "MAP_SKY_PILLAR_OUTSIDE",
        "MAP_SKY_PILLAR_1F",
        "MAP_SKY_PILLAR_3F",
        "MAP_SKY_PILLAR_5F",
        "MAP_SKY_PILLAR_TOP"
      ],
      "levelCap": 70,
      "sections": [
        {
          "title": "Before you climb",
          "zone": "MAP_SKY_PILLAR_OUTSIDE",
          "intro": "You can come here right after the storm in Sootopolis City. The Hall of Fame is not needed.",
          "steps": [
            "Get the **Mach Bike** at Rydel's Cycles in Mauville City.",
            "Take a Pokémon that can paralyze or sleep, one that survives strong attacks, and about **30 Ultra Balls** and Timer Balls.",
            "Fly to Pacifidlog Town and surf east over [[Route 131|zone:MAP_ROUTE131]] to the rocks in the north. A few Max Repels save a lot of time inside."
          ]
        },
        {
          "title": "The cracked floors",
          "zone": "MAP_SKY_PILLAR_1F",
          "steps": [
            "**1F:** walk to the stairs in the northeast.",
            "**2F:** the floor is full of cracks now. Get on the bike, take a long straight run and cross them at full speed. Do not turn on a crack and do not touch a wall, or you fall to 1F.",
            "**3F:** go to the stairs in the **northeast**. The other stairs in the middle are closed off by walls.",
            "**5F:** [[Altaria|zone:MAP_SKY_PILLAR_5F]] (6%) appears in the grassless tower only here. Take the [[last stairs|marker:MAP_SKY_PILLAR_5F:warp:1]] to the roof."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Fall on purpose",
              "text": "On **4F**, you cannot reach the stairs to 5F directly. Step on a crack next to the wall on the way and **fall**. You land in the closed part of **3F**, next to the stairs in the middle. Go up there, and you are on the right side of 4F.",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "Save on 3F",
              "text": "Save before you ride over the cracks on 2F and 4F. A fall costs only a minute, but wild Pokémon at Lv. 33 to 39 meet you on each floor."
            }
          ]
        },
        {
          "title": "Rayquaza",
          "zone": "MAP_SKY_PILLAR_TOP",
          "steps": [
            "Heal, put the right Pokémon first and save in front of [[Rayquaza (Lv. 70)|marker:MAP_SKY_PILLAR_TOP:static:1]].",
            "If you defeat it or run away, load your save. You need it for the last pages of the Pokédex, and its Ability **Air Lock** cancels all weather effects."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rayquaza (Lv. 70)",
              "text": "Dragon/Flying with **Fly**, **ExtremeSpeed**, **Outrage** and **Rest**. A **Steel** type such as Aggron, Skarmory or Metagross resists all of its attacks. **Ice** does four times the damage, so do not use it for catching. Paralysis or sleep makes the catch much easier. When it uses Rest, it has full HP again but sleeps for two turns: throw your best balls then. **Timer Balls** get better the longer the battle takes.",
              "after": 1
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Aron",
          "why": "Aggron resists all attacks of Rayquaza."
        },
        {
          "species": "Skarmory",
          "why": "Route 113. Resists Outrage, Fly and ExtremeSpeed."
        },
        {
          "species": "Shroomish",
          "why": "Learns Spore only if it does not evolve before Lv. 54."
        }
      ]
    },
    {
      "id": "p05",
      "title": "Weather Institute: Kyogre & Groudon",
      "summary": "Follow the weather reports from Route 119 to the caves of Kyogre and Groudon.",
      "areas": [
        "MAP_ROUTE119_WEATHER_INSTITUTE_2F",
        "MAP_ROUTE105",
        "MAP_ROUTE125",
        "MAP_ROUTE127",
        "MAP_ROUTE129",
        "MAP_MARINE_CAVE_END",
        "MAP_ROUTE114",
        "MAP_ROUTE115",
        "MAP_ROUTE116",
        "MAP_ROUTE118",
        "MAP_TERRA_CAVE_END"
      ],
      "levelCap": 70,
      "sections": [
        {
          "title": "The weather report",
          "zone": "MAP_ROUTE119_WEATHER_INSTITUTE_2F",
          "steps": [
            "After the Hall of Fame, fly to Fortree City and walk to the [[Weather Institute|zone:MAP_ROUTE119_WEATHER_INSTITUTE_1F]] on Route 119. Talk to the scientist on **2F**.",
            "He tells you a route where it **rains heavily** or where the **sun burns**. Go there directly: the place changes after some time.",
            "When you have caught or defeated one of the two, he looks for the other."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Fast travel",
              "text": "Before you ask, put Fly, Surf and Dive into your team and buy balls. Then you need only a few minutes from the report to the cave."
            }
          ]
        },
        {
          "title": "Heavy rain: Kyogre",
          "zone": "MAP_MARINE_CAVE_END",
          "steps": [
            "The rain falls on **Route 105, 125, 127 or 129**. Look for a new dark patch in the water and dive. Surface inside the **Marine Cave**.",
            "Walk to the end and save in front of [[Kyogre (Lv. 70)|marker:MAP_MARINE_CAVE_END:static:1]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Kyogre (Lv. 70)",
              "text": "**Hydro Pump**, **Double-Edge**, **Rest** and **Sheer Cold**. Its Ability brings rain, which makes Water moves stronger. **Ludicolo** and other Grass types resist Hydro Pump. **Net Balls** work well on Water types. Sheer Cold defeats a Pokémon with one hit, but it fails against Pokémon of a higher level and rarely hits the others."
            }
          ]
        },
        {
          "title": "Burning sun: Groudon",
          "zone": "MAP_TERRA_CAVE_END",
          "steps": [
            "The sun shines on **Route 114, 115, 116 or 118**. Look for a new cave entrance in the rock and enter the **Terra Cave**.",
            "Walk to the end and save in front of [[Groudon (Lv. 70)|marker:MAP_TERRA_CAVE_END:static:1]].",
            "**Rayquaza** in your team removes both weather effects with Air Lock."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Groudon (Lv. 70)",
              "text": "**Fire Blast**, **SolarBeam** (without charging in the sun), **Fissure** and **Rest**. **Flying** types and Pokémon with Levitate are immune to Fissure. **Salamence** and Altaria resist both Fire Blast and SolarBeam. Do not weaken it with Water moves in the sun, because they do little damage. Use paralysis, then Ultra Balls and Timer Balls.",
              "after": 2
            },
            {
              "kind": "missable",
              "label": "Only one of each",
              "text": "If you defeat Kyogre or Groudon, it does not come back. Always save in front of it."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Rayquaza",
          "why": "Air Lock cancels the rain and the sun."
        },
        {
          "species": "Lotad",
          "why": "Ludicolo takes very little damage from Kyogre."
        },
        {
          "species": "Swablu",
          "why": "Altaria resists the attacks of Groudon and is immune to Fissure."
        }
      ]
    },
    {
      "id": "p06",
      "title": "Sealed Chamber & the Legendary Golems",
      "summary": "Read the braille in the Sealed Chamber and wake Regirock, Regice and Registeel.",
      "areas": [
        "MAP_ROUTE132",
        "MAP_ROUTE133",
        "MAP_ROUTE134",
        "MAP_UNDERWATER_ROUTE134",
        "MAP_UNDERWATER_SEALED_CHAMBER",
        "MAP_ROUTE111",
        "MAP_DESERT_RUINS",
        "MAP_ROUTE105",
        "MAP_ISLAND_CAVE",
        "MAP_ROUTE120",
        "MAP_ANCIENT_TOMB"
      ],
      "levelCap": 40,
      "sections": [
        {
          "title": "What you need",
          "zone": "MAP_ROUTE134",
          "steps": [
            "**Surf**, **Dive**, **Dig**, **Rock Smash** and **Flash** in your team.",
            "**Wailord:** raise a Wailmer to Lv. 40, or find it on Route 129 (1%).",
            "**Relicanth:** it swims under Routes 124 and 126 (5%)."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Also before the League",
              "text": "You can solve this as soon as you own Dive. The three golems are always at Lv. 40."
            }
          ]
        },
        {
          "title": "Over the currents",
          "zone": "MAP_ROUTE132",
          "intro": "The currents run from east to west. You cannot swim back, only fly.",
          "steps": [
            "Fly to Pacifidlog Town and surf west. On **Route 132**, a [[Rare Candy|marker:MAP_ROUTE132:item:1]] lies in the northwest and a [[Protein|marker:MAP_ROUTE132:item:2]] in the southwest.",
            "On **Route 133** you find a [[Big Pearl|marker:MAP_ROUTE133:item:1]] in the north, a [[Star Piece|marker:MAP_ROUTE133:item:2]] in the northwest and a [[Max Revive|marker:MAP_ROUTE133:item:3]] in the south.",
            "On **Route 134**, take the [[Carbos|marker:MAP_ROUTE134:item:1]] in the middle and the [[Star Piece|marker:MAP_ROUTE134:item:2]] in the southwest.",
            "Fish for **Horsea** with the Super Rod. It becomes Seadra at Lv. 32.",
            "You need several trips for all of it, because each current brings you to another island. The trainers have Pokémon up to Lv. 35."
          ]
        },
        {
          "title": "The Sealed Chamber",
          "zone": "MAP_UNDERWATER_SEALED_CHAMBER",
          "steps": [
            "On Route 134, keep to the **southern** side until you reach calm water with a dark patch between rocks. Dive there, swim into the cave and press B at the back wall with the braille.",
            "**First room:** read the wall in the north and use **Dig** in front of it. A door opens."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "First comes Wailord, last comes Relicanth",
              "text": "Put **Wailord first** and **Relicanth last** in your team. Then read the text on the back wall of the second room. The earth shakes, and three doors open somewhere in Hoenn. If nothing happens, check the order."
            }
          ]
        },
        {
          "title": "Regirock",
          "zone": "MAP_DESERT_RUINS",
          "steps": [
            "Go to the [[Desert Ruins|marker:MAP_DESERT_RUINS:warp:1]] in the desert on Route 111. You need the Go-Goggles.",
            "[[Regirock (Lv. 40)|marker:MAP_DESERT_RUINS:static:1]] has a very high Defense. Use special attacks such as Water or Grass moves with little power."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Desert Ruins",
              "text": "Read the braille on the back wall. From there, go **two steps left** and **two steps down**, then use **Rock Smash**.",
              "after": 1
            }
          ]
        },
        {
          "title": "Regice",
          "zone": "MAP_ISLAND_CAVE",
          "steps": [
            "Surf to the [[Island Cave|marker:MAP_ISLAND_CAVE:warp:1]] on Route 105, south of Petalburg City.",
            "[[Regice (Lv. 40)|marker:MAP_ISLAND_CAVE:static:1]] has a very high Special Defense. Weaken it with physical attacks."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Island Cave",
              "text": "Read the braille on the back wall. Then walk **once around the whole room**, always along the wall, without leaving it. The door opens at the end of the lap.",
              "after": 1
            }
          ]
        },
        {
          "title": "Registeel",
          "zone": "MAP_ANCIENT_TOMB",
          "steps": [
            "Go to the [[Ancient Tomb|marker:MAP_ANCIENT_TOMB:warp:1]] in the west of Route 120.",
            "[[Registeel (Lv. 40)|marker:MAP_ANCIENT_TOMB:static:1]] has high values in both. Poison does not work on it, so paralyze it or put it to sleep."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Ancient Tomb",
              "text": "Walk to the exact **middle** of the room and use **Flash**.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "Catching the golems",
              "text": "All three are very hard to catch. They know **Curse** and **Superpower**. Bring about 30 Ultra Balls and Timer Balls for each and save in front of them."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Relicanth",
          "why": "Under Routes 124 and 126, 5%. Must be last in the team."
        },
        {
          "species": "Wailmer",
          "why": "Wailord at Lv. 40. Must be first in the team."
        },
        {
          "species": "Shroomish",
          "why": "Breloom's Stun Spore helps with all three."
        }
      ]
    },
    {
      "id": "p08",
      "title": "Meteor Falls Depths: Bagon & Steven",
      "summary": "Climb the waterfall in Meteor Falls, catch Bagon and find Steven behind the new entrance.",
      "areas": [
        "MAP_METEOR_FALLS_1F_1R",
        "MAP_METEOR_FALLS_1F_2R",
        "MAP_METEOR_FALLS_B1F_1R",
        "MAP_METEOR_FALLS_B1F_2R",
        "MAP_METEOR_FALLS_STEVENS_CAVE"
      ],
      "levelCap": 78,
      "sections": [
        {
          "title": "Behind the waterfall",
          "zone": "MAP_METEOR_FALLS_1F_1R",
          "steps": [
            "Fly to Fallarbor Town and walk over Route 114 to [[Meteor Falls|zone:MAP_METEOR_FALLS_1F_1R]]. You need **Surf** and **Waterfall**.",
            "Surf to the waterfall in the middle, climb it and go through the entrance in the **north**. You can already do this after the Rain Badge.",
            "If you have not taken [[TM23 Iron Tail|marker:MAP_FALLARBOR_TOWN:warp:4]] on the lower path yet, do it now."
          ]
        },
        {
          "title": "The depths",
          "zone": "MAP_METEOR_FALLS_1F_2R",
          "steps": [
            "In the next rooms, **Golbat** (65%) and **Solrock** (35%) are at Lv. 33 to 40.",
            "The old couple **John and Jay** fights as a pair with Medicham and Hariyama at Lv. 39. The Dragon Tamer has two **Altaria Lv. 37**.",
            "Go down the ladder in the west, follow the path north on B1F and enter the small room at the end.",
            "Surf to [[TM02 Dragon Claw|marker:MAP_METEOR_FALLS_B1F_2R:item:1]] in the northwest.",
            "**Bagon** (25%) lives only in this room. It becomes Shelgon at Lv. 30 and **Salamence** at Lv. 50."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Bagon with a good nature",
              "text": "Put a Pokémon with **Synchronize** first, for example Ralts or Natu. In Emerald, half of the wild Pokémon then have the same nature. Adamant or Naive fits Salamence."
            }
          ]
        },
        {
          "title": "Steven's cave",
          "zone": "MAP_METEOR_FALLS_STEVENS_CAVE",
          "steps": [
            "After the Hall of Fame, a new entrance is open in the **northwest** of the first cave, above the waterfall.",
            "[[Steven|marker:MAP_METEOR_FALLS_STEVENS_CAVE:trainer:1]] stands at the end. You can fight him only once. Heal and save.",
            "This is the strongest trainer of the game. Your team should be at **Lv. 70** or higher. **Kyogre** and **Groudon** are a great help here."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Steven",
              "text": "**Skarmory Lv. 77**, **Claydol Lv. 75**, **Aggron Lv. 76**, **Cradily Lv. 76**, **Armaldo Lv. 76** and **Metagross Lv. 78**. **Fire** beats Skarmory and Metagross, **Electric** beats Skarmory. **Water** beats Claydol, Aggron and Armaldo. **Ground** does four times the damage to Aggron and also hits Metagross. **Cradily** takes normal damage from Water: use Ice, Fighting, Bug or Steel. Skarmory poisons you with **Toxic** and lays **Spikes**, so beat it fast. Metagross with **Meteor Mash** and Earthquake is the hardest one: a Fire type that moves first, or a Pokémon that survives one hit and answers with Earthquake.",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_METEOR_FALLS_STEVENS_CAVE",
          "name": "Steven"
        }
      ],
      "recommended": [
        {
          "species": "Bagon",
          "why": "B1F, 25%. Salamence at Lv. 50."
        },
        {
          "species": "Groudon",
          "why": "Earthquake beats Aggron and Metagross."
        },
        {
          "species": "Kyogre",
          "why": "Surf in the rain beats three of his Pokémon."
        },
        {
          "species": "Magnemite",
          "why": "Magneton beats Skarmory."
        }
      ]
    },
    {
      "id": "p09",
      "title": "Gym Leader & Wally Rematches and Trainer Hill",
      "summary": "Fight the Gym Leaders again, meet Wally in Victory Road and race up Trainer Hill.",
      "areas": [
        "MAP_RUSTBORO_CITY_GYM",
        "MAP_DEWFORD_TOWN_GYM",
        "MAP_MAUVILLE_CITY_GYM",
        "MAP_LAVARIDGE_TOWN_GYM_1F",
        "MAP_PETALBURG_CITY_GYM",
        "MAP_FORTREE_CITY_GYM",
        "MAP_MOSSDEEP_CITY_GYM",
        "MAP_SOOTOPOLIS_CITY_GYM_1F",
        "MAP_VICTORY_ROAD_1F",
        "MAP_TRAINER_HILL_ENTRANCE"
      ],
      "levelCap": 66,
      "sections": [
        {
          "title": "How rematches work",
          "zone": "MAP_RUSTBORO_CITY_GYM",
          "steps": [
            "After the Hall of Fame, the Gym Leaders call you. Look at **Match Call** in the PokéNav: a Poké Ball next to a name means that this trainer wants a battle.",
            "Wild battles and steps make new trainers ready. It takes a while until a Leader appears.",
            "Every rematch with a Leader is a **double battle**. Each time, the team gets stronger, up to four times. Then it stays at the highest level."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Double battles",
              "text": "**Surf** hits both opponents and not your partner. **Earthquake** hits everyone, so put a Flying type or a Pokémon with Levitate next to it. Protect saves a weak partner."
            }
          ]
        },
        {
          "title": "Rustboro City to Lavaridge Town",
          "zone": "MAP_RUSTBORO_CITY_GYM",
          "intro": "The levels below belong to the strongest version of each team.",
          "steps": [
            "Heal in the town and go on to the next Leader who is ready."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Roxanne",
              "text": "**Aerodactyl, Golem and Omastar Lv. 47**, **Kabutops and Steelix Lv. 50**, **Nosepass Lv. 52**. Water and Grass beat most of them, Grass does four times the damage to Omastar, Kabutops and Golem.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Brawly",
              "text": "**Hitmonlee and Hitmonchan Lv. 46**, **Machamp and Medicham Lv. 48**, **Hitmontop Lv. 50**, **Hariyama Lv. 52**. Flying and Psychic are safe choices.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Wattson",
              "text": "**Electabuzz Lv. 50**, **Raichu and Ampharos Lv. 51**, **Electrode and Magneton Lv. 53**, **Manectric Lv. 55**. One Earthquake hits two of them at once.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Flannery",
              "text": "**Arcanine, Houndoom and Rapidash Lv. 51**, **Magcargo and Camerupt Lv. 53**, **Torkoal Lv. 55**. Surf beats the whole team.",
              "after": 0
            }
          ]
        },
        {
          "title": "Petalburg City to Sootopolis City",
          "zone": "MAP_PETALBURG_CITY_GYM",
          "steps": [
            "They give you much experience and money. Train here before you challenge Steven."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Norman",
              "text": "**Kangaskhan Lv. 55**, **Slaking, Blissey and Tauros Lv. 57**, **Spinda Lv. 58**, **Slaking Lv. 60**. Use strong Fighting types. Slaking rests every second turn.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Winona",
              "text": "**Noctowl Lv. 53**, **Tropius Lv. 54**, **Pelipper and Dragonite Lv. 55**, **Skarmory Lv. 58**, **Altaria Lv. 60**. Ice and Electric together beat everything.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Tate and Liza",
              "text": "**Hypno and Slowking Lv. 63**, **Claydol and Xatu Lv. 64**, **Lunatone and Solrock Lv. 65**. Dark and Ghost moves are the best choice, Surf helps against three of them.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Juan",
              "text": "**Lapras and Politoed Lv. 61**, **Whiscash, Walrein and Crawdaunt Lv. 63**, **Kingdra Lv. 66**. Bring Electric and Grass, and a Dragon move for Kingdra.",
              "after": 0
            }
          ]
        },
        {
          "title": "Wally",
          "zone": "MAP_VICTORY_ROAD_1F",
          "steps": [
            "**Wally** now stands near the exit of Victory Road 1F. He calls you as well."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Wally",
              "text": "At the end he has **Altaria and Roselia Lv. 56**, **Delcatty Lv. 55**, **Magneton Lv. 53** and **Gardevoir Lv. 57**. The plan is the same as before: Ice, Fighting, Ground, and a fast attack against Gardevoir."
            }
          ]
        },
        {
          "title": "Trainer Hill",
          "zone": "MAP_TRAINER_HILL_ENTRANCE",
          "steps": [
            "Trainer Hill stands on Route 111, north of Mauville City. Heal at the [[counter|marker:MAP_TRAINER_HILL_ENTRANCE:center:1]]. The [[shop|marker:MAP_TRAINER_HILL_ENTRANCE:mart:2]] now sells Full Restores and Max Potions too.",
            "Choose one of four courses: **Normal**, **Variety**, **Unique** or **Expert**. Beat the trainers on four floors as fast as you can and talk to the owner on the roof.",
            "You get neither experience nor money, but a prize depending on the course and your time. The best ones are a Rare Candy, a Luxury Ball, a Max Revive or a **TM** such as Earthquake or Brick Break."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_RUSTBORO_CITY_GYM",
          "name": "Roxanne"
        },
        {
          "map": "MAP_DEWFORD_TOWN_GYM",
          "name": "Brawly"
        },
        {
          "map": "MAP_MAUVILLE_CITY_GYM",
          "name": "Wattson"
        },
        {
          "map": "MAP_LAVARIDGE_TOWN_GYM_1F",
          "name": "Flannery"
        },
        {
          "map": "MAP_PETALBURG_CITY_GYM",
          "name": "Norman"
        },
        {
          "map": "MAP_FORTREE_CITY_GYM",
          "name": "Winona"
        },
        {
          "map": "MAP_MOSSDEEP_CITY_GYM",
          "name": "Tate & Liza"
        },
        {
          "map": "MAP_SOOTOPOLIS_CITY_GYM_1F",
          "name": "Juan"
        },
        {
          "map": "MAP_VICTORY_ROAD_1F",
          "name": "Wally"
        }
      ],
      "recommended": [
        {
          "species": "Beldum",
          "why": "Metagross resists many attacks and knows Earthquake."
        },
        {
          "species": "Bagon",
          "why": "Salamence flies over your own Earthquake."
        },
        {
          "species": "Trapinch",
          "why": "Flygon has Levitate and fits next to Earthquake."
        }
      ]
    },
    {
      "id": "p10",
      "title": "Safari Zone Expansion, Desert Underpass, Altering Cave & Mirage Island",
      "summary": "Explore the places that open after the Hall of Fame: the new Safari areas, the Desert Underpass and more.",
      "areas": [
        "MAP_SAFARI_ZONE_NORTHEAST",
        "MAP_SAFARI_ZONE_SOUTHEAST",
        "MAP_ROUTE114_FOSSIL_MANIACS_HOUSE",
        "MAP_ROUTE114_FOSSIL_MANIACS_TUNNEL",
        "MAP_ROUTE103",
        "MAP_ALTERING_CAVE",
        "MAP_ROUTE130",
        "MAP_DESERT_UNDERPASS"
      ],
      "levelCap": 40,
      "sections": [
        {
          "title": "The new Safari Zone",
          "zone": "MAP_SAFARI_ZONE_NORTHEAST",
          "steps": [
            "Go to the [[Safari Zone|zone:MAP_SAFARI_ZONE_SOUTH]] on Route 121. The way in the **east** is open now, with two areas and Pokémon from Johto.",
            "**Northeast:** **Aipom** and **Teddiursa** (30% each), Sunkern, Ledyba, Hoothoot, Pineco, **Houndour** and **Miltank** (5% each). Break the rocks for **Shuckle** (100%).",
            "Take the [[Nugget|marker:MAP_SAFARI_ZONE_NORTHEAST:item:1]] in the west. Hidden: a [[Rare Candy|marker:MAP_SAFARI_ZONE_NORTHEAST:hidden:1]] in the southeast and a [[Zinc|marker:MAP_SAFARI_ZONE_NORTHEAST:hidden:2]] in the north.",
            "**Southeast:** Sunkern and **Mareep** (30% each), Aipom, Spinarak, Hoothoot, Snubbull, **Stantler** and **Gligar** (5% each).",
            "In the water: **Wooper** (60%), Marill, Quagsire (1%), and with the Super Rod **Remoraid** and **Octillery** (1%).",
            "Surf to the [[Big Pearl|marker:MAP_SAFARI_ZONE_SOUTHEAST:item:1]] in the east. A [[PP Up|marker:MAP_SAFARI_ZONE_SOUTHEAST:hidden:1]] and a [[Full Restore|marker:MAP_SAFARI_ZONE_SOUTHEAST:hidden:2]] are hidden in the south."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Pokéblocks",
              "text": "Put a Pokéblock in a feeder and catch nearby. A Pokémon whose nature likes the taste appears more often."
            }
          ]
        },
        {
          "title": "Desert Underpass",
          "zone": "MAP_DESERT_UNDERPASS",
          "steps": [
            "Go to the [[Fossil Maniac's house|marker:MAP_ROUTE114:warp:2]] on Route 114. The back wall of his tunnel is open now.",
            "**Ditto** (50%) lives here at Lv. 38 to 45, together with Whismur and Loudred.",
            "At the end lies the [[other fossil|marker:MAP_DESERT_UNDERPASS:fossil]] from the Mirage Tower. Bring it to the Devon Corporation in Rustboro City."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Ditto and the Everstone",
              "text": "Put Ditto with almost any Pokémon in the Day Care on Route 117 to get eggs. In Emerald, a Ditto that holds an **Everstone** gives its nature to half of the young."
            }
          ]
        },
        {
          "title": "Altering Cave",
          "zone": "MAP_ALTERING_CAVE",
          "steps": [
            "Surf north on Route 103 to a small beach with the [[cave|zone:MAP_ALTERING_CAVE]]. Only **Zubat** (Lv. 6 to 16) lives here."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "A cave for events",
              "text": "Other Pokémon were planned for this cave through Nintendo events, but without such an event only Zubat appears."
            }
          ]
        },
        {
          "title": "Mirage Island",
          "zone": "MAP_ROUTE130",
          "steps": [
            "An old man in [[Pacifidlog Town|zone:MAP_PACIFIDLOG_TOWN]] tells you every day whether he can see **Mirage Island**.",
            "It appears on Route 130 only when a secret number of the day fits one of the Pokémon in your team. The chance is very small, so just ask when you pass by.",
            "**Wynaut** (Lv. 5 to 50) lives there, and a tree has a **Liechi Berry**."
          ]
        },
        {
          "title": "The last Trick House",
          "zone": "MAP_ROUTE103",
          "steps": [
            "After the Hall of Fame, the **eighth puzzle** of the [[Trick House|marker:MAP_ROUTE110:warp:2]] on Route 110 opens. The Trick Master gives you a **red or blue tent** for your Secret Base at the end.",
            "If you have left puzzles behind, solve them first. The rewards are a Rare Candy, a Timer Ball, a Hard Stone, a Smoke Ball, TM12 Taunt, a Magnet and a **PP Max**."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Ditto",
          "why": "Desert Underpass, 50%. The best partner for breeding."
        },
        {
          "species": "Houndour",
          "why": "Safari Zone Northeast, 5%. Houndoom at Lv. 24."
        },
        {
          "species": "Mareep",
          "why": "Safari Zone Southeast, 30%. Ampharos at Lv. 30."
        },
        {
          "species": "Teddiursa",
          "why": "Safari Zone Northeast, 30%. Ursaring at Lv. 30."
        }
      ]
    }
  ]
};
