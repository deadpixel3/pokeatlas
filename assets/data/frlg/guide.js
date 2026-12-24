window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["frlg"] = window.GAME_DATA["frlg"] || {};
window.GAME_DATA["frlg"].guide = {
  "title": "Pokémon FireRed & LeafGreen Walkthrough",
  "intro": "This walkthrough covers the official Game Boy Advance versions of **Pokémon FireRed** and **Pokémon LeafGreen**, from leaving Pallet Town through the Kanto Gyms, the Pokémon League, and the Sevii Islands postgame. Each chapter lists the areas you pass through, a suggested level target around the next major battle, boss teams, and catches available by that point (noting FireRed and LeafGreen version exclusives). Keep in mind that TMs are single-use and almost all Move Tutors teach their move only once per save file. Tap any area or trainer to jump straight to it on the map.",
  "chapters": [
    {
      "id": "f01",
      "title": "Pallet Town & Route 1",
      "summary": "Pick your starter Pokémon in Professor Oak's lab, face your rival for the first time, and walk north over Route 1.",
      "areas": [
        "MAP_PALLET_TOWN",
        "MAP_ROUTE1"
      ],
      "levelCap": 5,
      "sections": [
        {
          "title": "Pallet Town: your room and the road north",
          "zone": "MAP_PALLET_TOWN",
          "intro": "You start upstairs in your own house in Pallet Town. There is no Pokémon Center here, but Mom heals your party for free whenever you talk to her.",
          "steps": [
            "Check the PC in your bedroom and withdraw the free **Potion**. Press Start and open Options if you want faster text.",
            "Go downstairs and step outside. Your rival's house is next door and **Professor Oak's lab** is the large building to the southeast.",
            "Walk north toward the tall grass of Route 1. **Professor Oak** stops you before you can enter it and takes you to his lab."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Water around town",
              "text": "Pallet Town has a shoreline to the south. It holds **Tentacool** for surfers, but you need Surf or a fishing rod, so leave it for later."
            }
          ]
        },
        {
          "title": "Professor Oak's lab: choose a starter",
          "zone": "MAP_PALLET_TOWN",
          "intro": "Three Poké Balls wait on the table. This choice also decides which starter your rival uses for the whole game.",
          "steps": [
            "Take [[Bulbasaur|marker:kanto:PalletTown_ProfessorOaksLab:starter:bulbasaur]] (Grass/Poison), [[Squirtle|marker:kanto:PalletTown_ProfessorOaksLab:starter:squirtle]] (Water) or [[Charmander|marker:kanto:PalletTown_ProfessorOaksLab:starter:charmander]] (Fire). All three are Lv. 5.",
            "Your rival takes the starter that beats yours: Charmander if you chose Bulbasaur, Bulbasaur if you chose Squirtle, Squirtle if you chose Charmander.",
            "Head for the exit and your rival challenges you. Afterwards you are free to leave town."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Which starter is easiest?",
              "text": "**Bulbasaur** has the smoothest start: it beats Brock and Misty by type. **Squirtle** beats Brock and stays sturdy to the end. **Charmander** has the hardest opening, because the first two Gyms are Rock and Water."
            },
            {
              "kind": "boss",
              "label": "Rival in Oak's lab",
              "text": "A single **Lv. 5 starter**. Neither side has a move that uses the type advantage yet, so just attack every turn. Oak explains the basics while you fight, and the story continues even if you lose."
            }
          ]
        },
        {
          "title": "Route 1",
          "zone": "MAP_ROUTE1",
          "intro": "A short, straight route with ledges you can only hop down going south.",
          "steps": [
            "Talk to the **Poké Mart clerk** near the start of the route for a free [[Potion|marker:kanto:Route1:item:0]].",
            "Walk north through the grass. Only **Pidgey** (Lv. 2-5) and **Rattata** (Lv. 2-4) live here, in both versions.",
            "You have no Poké Balls yet, so use the wild battles for experience. Go around the ledges and continue into **Viridian City**."
          ]
        }
      ],
      "tips": [
        "Save often. You can save anywhere outside of battle from the Start menu."
      ],
      "bosses": [
        {
          "map": "MAP_PALLET_TOWN",
          "name": "Professor Oak's Lab: Rival"
        }
      ],
      "recommended": [
        {
          "species": "Bulbasaur",
          "why": "Easiest early game. Vine Whip (Lv. 10) handles the first two Gyms and Sleep Powder arrives at Lv. 15."
        },
        {
          "species": "Squirtle",
          "why": "Learns Bubble at Lv. 7 and Water Gun at Lv. 13, and stays sturdy from start to finish."
        },
        {
          "species": "Charmander",
          "why": "Tougher opening Gyms, though it learns Metal Claw at Lv. 13 for Brock and pays off with strong Fire moves later."
        }
      ],
      "unlocks": [
        "Starter Pokémon"
      ]
    },
    {
      "id": "f02",
      "title": "Viridian City & Route 22",
      "summary": "Deliver Oak's Parcel, earn the Pokédex and the Town Map, and take on the optional rival battle on Route 22.",
      "areas": [
        "MAP_VIRIDIAN_CITY",
        "MAP_ROUTE22",
        "MAP_ROUTE1",
        "MAP_PALLET_TOWN"
      ],
      "levelCap": 9,
      "sections": [
        {
          "title": "Viridian City: Oak's Parcel",
          "zone": "MAP_VIRIDIAN_CITY",
          "intro": "The first town with a Pokémon Center and a Poké Mart. An old man lying on the road blocks the way north for now, and the Gym is locked.",
          "steps": [
            "Heal at the **Pokémon Center** in the middle of town.",
            "Enter the [[Viridian Poké Mart|marker:kanto:ViridianCity:martwarp:4]] to the east. The clerk recognizes that you come from Pallet Town and hands you **Oak's Parcel**.",
            "Go back south over **Route 1**. Hopping down the ledges makes this quick."
          ]
        },
        {
          "title": "Pallet Town: Pokédex and Town Map",
          "zone": "MAP_PALLET_TOWN",
          "intro": "Your errand turns into the real start of the adventure.",
          "steps": [
            "Give the parcel to **Professor Oak** in his lab. Your rival arrives, and Oak gives both of you a **Pokédex**. You also get **5 Poké Balls**.",
            "Visit your rival's house next door and talk to his sister **Daisy**. She gives you the **Town Map**.",
            "Walk back up Route 1. From now on you can catch what you meet."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Daisy's Town Map",
              "text": "You can only get the map after you have the Pokédex. It is easy to forget, so pick it up before you leave town again."
            }
          ]
        },
        {
          "title": "Viridian City: moving on",
          "zone": "MAP_VIRIDIAN_CITY",
          "steps": [
            "The Poké Mart now sells its normal stock: **Poké Balls** (₽200), **Potions** (₽300), **Antidotes** (₽100) and **Parlyz Heals** (₽200). Buy several Poké Balls and two or three Antidotes for the forest ahead.",
            "Walk north past the old man, who is back on his feet. He shows you how to catch a Pokémon and gives you the [[Teachy TV|marker:kanto:ViridianCity:item:3]].",
            "A [[Potion|marker:kanto:ViridianCity:item:8]] in the north of town and the [[Dream Eater tutor|marker:kanto:ViridianCity:tutor:0]] in the west are both behind small trees. Come back once you can use Cut.",
            "The [[Viridian Gym|marker:kanto:ViridianCity:warp:2]] in the northeast stays closed. Its Leader is away."
          ]
        },
        {
          "title": "Route 22: optional rival battle",
          "zone": "MAP_ROUTE22",
          "intro": "Go west from Viridian City. The gate at the far end leads to the Pokémon League, which you cannot enter yet.",
          "steps": [
            "Catch a **Mankey** (45%, both versions) in the grass. **Rattata** (45%) and **Spearow** (10%) are here too.",
            "Walk west to meet your [[rival|marker:kanto:Route22:story:0:2]] for the second battle.",
            "Return to Viridian City, heal, and leave by the north exit."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival on Route 22",
              "text": "**Pidgey Lv. 9** (Tackle, Sand-Attack) and his **starter Lv. 9**, which only knows Normal attacks and a stat move at this point. Get your own team to Lv. 8 or 9 first. If Sand-Attack hits you more than once, switch out to reset your accuracy."
            },
            {
              "kind": "missable",
              "label": "First Route 22 battle",
              "text": "This battle disappears once you beat Brock and earn the Boulder Badge. It is good experience and money, so take it now."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ROUTE22",
          "name": "Rival: first Route 22 battle"
        }
      ],
      "recommended": [
        {
          "species": "Mankey",
          "why": "Route 22 in both versions. Low Kick at Lv. 6 is an ideal Fighting-type answer to Pewter Gym."
        },
        {
          "species": "Spearow",
          "why": "Route 22. A fast early Flying type that evolves into Fearow at Lv. 20."
        },
        {
          "species": "Pidgey",
          "why": "Route 1. A reliable Flying type that evolves into Pidgeotto at Lv. 18."
        }
      ],
      "unlocks": [
        "Pokédex",
        "Town Map",
        "Poké Balls for sale"
      ]
    },
    {
      "id": "f03",
      "title": "Route 2 & Viridian Forest",
      "summary": "Walk through Viridian Forest, collect its items and look for Pikachu on your way to Pewter City.",
      "areas": [
        "MAP_ROUTE2",
        "MAP_VIRIDIAN_FOREST"
      ],
      "levelCap": 10,
      "sections": [
        {
          "title": "Route 2 (south)",
          "zone": "MAP_ROUTE2",
          "intro": "Route 2 is split in two by Viridian Forest. The eastern strip is closed off by small trees until you can use Cut.",
          "steps": [
            "Go north from Viridian City through the grass. **Pidgey** and **Rattata** are common, **Caterpie** and **Weedle** appear at 5% each.",
            "Remember what waits on the eastern side for later: an [[Ether|marker:kanto:Route2:item:4]], a [[Parlyz Heal|marker:kanto:Route2:item:5]], the house where [[Reyley trades Mr. Mime for an Abra|marker:kanto:Route2_House:trade:1]], the aide with [[HM05 Flash|marker:kanto:Route2_EastBuilding:item:0]] and the exit of [[Diglett's Cave|marker:kanto:Route2:warp:3]].",
            "Enter the [[southern gatehouse|marker:kanto:Route2:warp:1]] to reach the forest."
          ]
        },
        {
          "title": "Viridian Forest",
          "zone": "MAP_VIRIDIAN_FOREST",
          "intro": "One large winding path runs from the south entrance to the exit in the northwest. There are five Bug Catchers, and most of them see you from a distance.",
          "steps": [
            "From the entrance go right first. A [[Potion|marker:kanto:ViridianForest:item:10]] lies in the southeast corner, and **Bug Catcher Rick** and **Bug Catcher Doug** wait along the eastern side.",
            "In the northeast you find an [[Antidote|marker:kanto:ViridianForest:item:6]] and **Bug Catcher Anthony**.",
            "Work back through the middle for another [[Potion|marker:kanto:ViridianForest:item:7]], then go to the western edge for a [[Poké Ball|marker:kanto:ViridianForest:item:5]].",
            "Two items are hidden: an [[Antidote|marker:kanto:ViridianForest:hidden:7]] near the entrance in the south and a [[Potion|marker:kanto:ViridianForest:hidden:6]] at the northwest edge.",
            "**Bug Catcher Sammy** (Weedle Lv. 9) and **Bug Catcher Charlie** guard the last stretch. Leave through the northern gatehouse."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Poison",
              "text": "**Weedle** and the Bug Catchers' Weedle use Poison Sting. A poisoned Pokémon keeps losing HP while you walk, so carry a few Antidotes."
            },
            {
              "kind": "tip",
              "label": "What to catch",
              "text": "**Caterpie** and **Weedle** make up most encounters. **Kakuna** is more common in FireRed and **Metapod** in LeafGreen. **Pikachu** has a 5% chance in both versions, so you may need patience."
            }
          ]
        },
        {
          "title": "Route 2 (north)",
          "zone": "MAP_ROUTE2",
          "intro": "A short piece of road between the forest and Pewter City.",
          "steps": [
            "The Diglett's Cave entrance is on the far side of the small trees, so there is nothing to do here yet.",
            "Walk north into **Pewter City** and heal."
          ]
        }
      ],
      "tips": [
        "Aim for Lv. 10 to 12 before Pewter Gym. The forest trainers and wild bugs give enough experience to get there."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Butterfree",
          "why": "Evolve a Caterpie at Lv. 7 and again at Lv. 10 for Confusion. Sleep Powder arrives at Lv. 15."
        },
        {
          "species": "Pikachu",
          "why": "Viridian Forest, 5%. ThunderShock and Thunder Wave (Lv. 8) give early Electric support."
        },
        {
          "species": "Mankey",
          "why": "If you skipped Route 22, go back for one: Low Kick makes Pewter Gym much easier."
        }
      ],
      "unlocks": [
        "Access to Pewter City"
      ]
    },
    {
      "id": "f04",
      "title": "Pewter City: Brock",
      "summary": "Beat Brock's Rock types for your first Badge and pick up the Running Shoes on the way out.",
      "areas": [
        "MAP_PEWTER_CITY",
        "MAP_PEWTER_CITY_GYM"
      ],
      "levelCap": 14,
      "sections": [
        {
          "title": "Pewter City",
          "zone": "MAP_PEWTER_CITY",
          "intro": "A stone-gray city with a museum in the north, the Gym in the west and the road to Mt. Moon in the east. A boy at the eastern exit leads you back to the Gym until you have beaten Brock.",
          "steps": [
            "Heal at the **Pokémon Center** in the south and restock at the [[Pewter Poké Mart|marker:kanto:PewterCity:martwarp:3]]. It adds **Escape Ropes** (₽550), **Repels** (₽350), **Awakenings** and **Burn Heals** (₽250 each) to the usual items.",
            "Visit the **Pewter Museum of Science** in the north for ₽50. The [[Seismic Toss tutor|marker:kanto:PewterCity_Museum_1F:tutor:5]] on 1F teaches his move to one Pokémon, once per save file.",
            "A [[Poké Ball|marker:kanto:PewterCity:hidden:5]] is hidden in the northwest corner of the city, west of the museum.",
            "The museum's eastern wing, where a scientist holds the [[Old Amber|marker:kanto:PewterCity_Museum_1F:item:2]], is behind a small tree. You need Cut to reach it."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Seismic Toss",
              "text": "It always deals damage equal to the user's level. This early, that is a lot. A Pokémon you plan to keep is the best choice, because the tutor only works once."
            }
          ]
        },
        {
          "title": "Pewter Gym",
          "zone": "MAP_PEWTER_CITY_GYM",
          "intro": "The Gym has one trainer and then Brock. There is no puzzle.",
          "steps": [
            "Beat **Camper Liam** (Geodude Lv. 10, Sandshrew Lv. 11). You can walk around him, but the experience helps.",
            "Challenge [[Leader Brock|marker:kanto:PewterCity_Gym:trainer:0]].",
            "You receive the **Boulder Badge**, which raises your party's Attack a little and allows **Flash** outside battle, and **TM39 Rock Tomb**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Brock",
              "text": "**Geodude Lv. 12** (Tackle, Defense Curl) and **Onix Lv. 14** (Tackle, Bind, Rock Tomb). Both are Rock/Ground with very low Special Defense, so Water and Grass moves do four times the damage: **Bubble**, **Water Gun** or **Vine Whip** end it quickly. **Butterfree's Confusion** and **Mankey's Low Kick** also work well. With Charmander, train to **Lv. 13 for Metal Claw** and heal when Rock Tomb lands, because it also lowers your Speed."
            }
          ]
        },
        {
          "title": "Leaving for Route 3",
          "zone": "MAP_PEWTER_CITY",
          "steps": [
            "Heal, then walk to the eastern exit. **Professor Oak's aide** catches up with you and hands over the **Running Shoes** from your Mom.",
            "Hold **B** to run. It works outdoors and in caves, but not inside buildings.",
            "Buy a few **Potions** and an **Escape Rope** for the cave ahead, then continue east onto **Route 3**."
          ]
        }
      ],
      "tips": [
        "TMs break after one use in FireRed and LeafGreen. Think before you teach TM39 Rock Tomb."
      ],
      "bosses": [
        {
          "map": "MAP_PEWTER_CITY_GYM",
          "name": "Brock"
        }
      ],
      "recommended": [
        {
          "species": "Mankey",
          "why": "Route 22. Low Kick deals heavy damage to Onix and Geodude."
        },
        {
          "species": "Butterfree",
          "why": "From Caterpie. Confusion hits the Rock types' low Special Defense."
        },
        {
          "species": "Squirtle",
          "why": "Starter choice. Bubble (Lv. 7) and Water Gun (Lv. 13) do four times the damage to Brock's whole team."
        }
      ],
      "unlocks": [
        "Boulder Badge",
        "TM39 Rock Tomb",
        "Running Shoes",
        "Route 3"
      ]
    },
    {
      "id": "f05",
      "title": "Route 3 & Mt. Moon",
      "summary": "Battle across Route 3, find your way through Mt. Moon and Team Rocket, choose a fossil and come down Route 4 to Cerulean City.",
      "areas": [
        "MAP_ROUTE3",
        "MAP_ROUTE4",
        "MAP_MT_MOON_1F",
        "MAP_MT_MOON_B1F",
        "MAP_MT_MOON_B2F"
      ],
      "levelCap": 14,
      "sections": [
        {
          "title": "Route 3",
          "zone": "MAP_ROUTE3",
          "intro": "A route full of trainers. There is no Pokémon Center until the far end, so heal in Pewter City first.",
          "steps": [
            "Eight trainers stand along the path, with Pokémon from Lv. 9 to 14. **Youngster Calvin** (Spearow Lv. 14) and **Lass Robin** (Jigglypuff Lv. 14) are the strongest.",
            "An [[Oran Berry|marker:kanto:Route3:hidden:1]] is hidden near the western end.",
            "Catch a Nidoran in the grass: **Nidoran♂** is 14% in FireRed and only 1% in LeafGreen, and **Nidoran♀** is the reverse. **Jigglypuff** (10%) and **Mankey** (10%) appear in both versions.",
            "Walk north at the eastern end to reach Route 4."
          ]
        },
        {
          "title": "Route 4 Pokémon Center",
          "zone": "MAP_ROUTE4",
          "intro": "The Pokémon Center stands right next to the cave entrance. Heal here before going in.",
          "steps": [
            "A salesman inside offers a [[Lv. 5 Magikarp|marker:kanto:Route4_PokemonCenter_1F:legend:1]] for ₽500. It only knows Splash, but it evolves into **Gyarados** at Lv. 20.",
            "A [[Persim Berry|marker:kanto:Route4:hidden:3]] is hidden just west of the building.",
            "The grass here has **Ekans** (FireRed) or **Sandshrew** (LeafGreen) at 25%."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Magikarp for ₽500",
              "text": "Put it first in your party and switch it out at the start of battles, so that it shares the experience. A Gyarados this early is worth the patience."
            }
          ]
        },
        {
          "title": "Mt. Moon 1F",
          "zone": "MAP_MT_MOON_1F",
          "intro": "One big open cave floor. Three ladders lead down, and only one of them is the way out.",
          "steps": [
            "Collect the items first: a [[Potion|marker:kanto:MtMoon_1F:item:9]] in the south, [[TM09 Bullet Seed|marker:kanto:MtMoon_1F:item:8]] in the southwest, a [[Rare Candy|marker:kanto:MtMoon_1F:item:10]] in the southeast corner, an [[Escape Rope|marker:kanto:MtMoon_1F:item:11]] in the east, a [[Parlyz Heal|marker:kanto:MtMoon_1F:item:7]] in the west and a [[Moon Stone|marker:kanto:MtMoon_1F:item:12]] in the northwest corner.",
            "Seven trainers with Lv. 10 to 14 Pokémon are spread over the floor. **Hiker Marcos** (two Geodude and an Onix) stands near the northwest ladder.",
            "**Clefairy** has a 1% chance here. It is easier to find on B2F."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Which ladder?",
              "text": "The **northwest ladder** is the way through: it leads to a B1F tunnel and then to the main part of B2F. The **center ladder** also comes out in the main part of B2F, further north. The **eastern ladder** leads to a separate room on B2F with a [[Star Piece|marker:kanto:MtMoon_B2F:item:7]] and one Rocket Grunt, then you have to come back."
            }
          ]
        },
        {
          "title": "Mt. Moon B1F",
          "zone": "MAP_MT_MOON_B1F",
          "intro": "B1F is a set of four short tunnels that are not connected to each other. The only wild Pokémon here is **Paras**.",
          "steps": [
            "Six mushrooms are hidden on this floor: three [[Tinymushrooms|marker:kanto:MtMoon_B1F:hidden:1]] and three [[Big Mushrooms|marker:kanto:MtMoon_B1F:hidden:4]]. Two of the Big Mushrooms are next to each other in the southern tunnel, on the way to the Star Piece.",
            "Mushrooms have no use in battle, but shops pay well for them."
          ]
        },
        {
          "title": "Mt. Moon B2F: fossils",
          "zone": "MAP_MT_MOON_B2F",
          "intro": "Team Rocket is digging for fossils on this floor.",
          "steps": [
            "Beat the Rocket Grunts on the main part of the floor. Pick up [[TM46 Thief|marker:kanto:MtMoon_B2F:item:8]] in the northeast, a [[Revive|marker:kanto:MtMoon_B2F:item:9]] in the north and an [[Antidote|marker:kanto:MtMoon_B2F:item:10]] near the exit.",
            "Search the center of the floor for a hidden [[Moon Stone|marker:kanto:MtMoon_B2F:hidden:0]], and the northeast for a hidden [[Ether|marker:kanto:MtMoon_B2F:hidden:1]].",
            "In the northwest, beat [[Super Nerd Miguel|marker:kanto:MtMoon_B2F:trainer:2]]. Then take **one** fossil: the [[Dome Fossil|marker:kanto:MtMoon_B2F:item:0]] (Kabuto) or the [[Helix Fossil|marker:kanto:MtMoon_B2F:item:1]] (Omanyte). Miguel keeps the other one.",
            "Take the ladder in the northwest up to the last tunnel, which leads out to Route 4. A Tinymushroom is hidden right before the exit."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Super Nerd Miguel",
              "text": "**Grimer, Voltorb and Koffing**, all Lv. 12. None of them is dangerous alone, but they can poison you and Voltorb is fast. **Geodude** resists most of what they do, and **Butterfree's Confusion** beats Grimer and Koffing."
            },
            {
              "kind": "missable",
              "label": "One fossil per save",
              "text": "You only get one of the two fossils. **Kabutops** is a fast physical attacker, **Omastar** a sturdy special attacker. The fossil can be revived much later."
            }
          ]
        },
        {
          "title": "Route 4 to Cerulean City",
          "zone": "MAP_ROUTE4",
          "steps": [
            "Two Black Belts outside the exit are one-time Move Tutors: [[Mega Punch|marker:kanto:Route4:tutor:4]] and [[Mega Kick|marker:kanto:Route4:tutor:5]].",
            "Pick up [[TM05 Roar|marker:kanto:Route4:item:2]] and the two hidden items, a [[Great Ball|marker:kanto:Route4:hidden:2]] near the tutors and a [[Razz Berry|marker:kanto:Route4:hidden:4]] in the south.",
            "Hop down the ledges to the east and enter **Cerulean City**."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "One-way ledges",
              "text": "Once you jump down toward Cerulean City you cannot walk back to Mt. Moon. Take the fossil, the Moon Stones and the tutors first."
            }
          ]
        }
      ],
      "tips": [
        "Moon Stones evolve **Nidorino**, **Nidorina**, **Clefairy** and **Jigglypuff**. You can have two by the end of this chapter."
      ],
      "bosses": [
        {
          "map": "MAP_MT_MOON_B2F",
          "name": "Super Nerd Miguel"
        }
      ],
      "recommended": [
        {
          "species": "Nidoran♂",
          "why": "Route 3, mainly FireRed. Learns Double Kick at Lv. 12, evolves at Lv. 16, then becomes Nidoking with a Moon Stone."
        },
        {
          "species": "Geodude",
          "why": "Mt. Moon, 25% or more. Resists Normal and Flying moves and is immune to Electric."
        },
        {
          "species": "Jigglypuff",
          "why": "Route 3. High HP and Sing. Evolves into Wigglytuff with a Moon Stone."
        },
        {
          "species": "Paras",
          "why": "Mt. Moon. Learns Spore at Lv. 25, the most reliable sleep move for catching Pokémon."
        }
      ],
      "unlocks": [
        "Dome or Helix Fossil",
        "Moon Stones",
        "Route 4 to Cerulean"
      ]
    },
    {
      "id": "f06",
      "title": "Cerulean City, Nugget Bridge & Bill",
      "summary": "Beat your rival, clear Nugget Bridge, help Bill for the S.S. Ticket and take TM28 Dig back from Team Rocket.",
      "areas": [
        "MAP_CERULEAN_CITY",
        "MAP_ROUTE24",
        "MAP_ROUTE25"
      ],
      "levelCap": 18,
      "sections": [
        {
          "title": "Cerulean City",
          "zone": "MAP_CERULEAN_CITY",
          "intro": "A city full of water, with exits on all four sides. You can go north right away. The south opens after you have helped Bill.",
          "steps": [
            "Heal, then check the [[Poké Mart|marker:kanto:CeruleanCity:martwarp:6]] in the south. It sells **Super Potions** (₽700) for the first time.",
            "The [[Bike Shop|marker:kanto:CeruleanCity_BikeShop:service:0]] in the southwest asks a million for a Bicycle. You need a voucher, so ignore it for now.",
            "In the house in the north, a man gives you the [[Powder Jar|marker:kanto:CeruleanCity_House5:item:0]] if you have the Berry Pouch and at least one Berry. It stores Berry Powder from the wireless Berry crushing game.",
            "In the house to the west, **Dontae** trades [[Jynx for a Poliwhirl|marker:kanto:CeruleanCity_House3:trade:0]].",
            "The man in the northwest house explains what each Badge does. Walk out of his back door to find a hidden [[Rare Candy|marker:kanto:CeruleanCity:hidden:4]] behind the houses."
          ]
        },
        {
          "title": "Your rival and Nugget Bridge",
          "zone": "MAP_ROUTE24",
          "intro": "The way north leads over Nugget Bridge to Route 24. Heal first, because the battles come one after another.",
          "steps": [
            "Walk north. Your [[rival|marker:kanto:CeruleanCity:story:0:2]] stops you at the edge of town. After the battle he gives you the **Fame Checker**.",
            "Five trainers wait on the bridge with Lv. 10 to 18 Pokémon: Bug Catcher Cale, Lass Ali, Youngster Timmy, Lass Reli and Camper Ethan (Mankey Lv. 18).",
            "The man at the end hands you a [[Nugget|marker:kanto:Route24:item:0]] and then turns out to be a **Team Rocket recruiter**. Beat his Ekans and Zubat, both Lv. 15.",
            "Take [[TM45 Attract|marker:kanto:Route24:item:7]] north of the bridge. **Camper Shane** stands in the grass to the west."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival in Cerulean City",
              "text": "**Pidgeotto Lv. 17**, **Abra Lv. 16** (Teleport only), **Rattata Lv. 15** and his **starter Lv. 18**. Pidgeotto's Sand-Attack is the main annoyance, so beat it first with an Electric or Rock move. Abra cannot hurt you. Save your best counter for the starter."
            },
            {
              "kind": "tip",
              "label": "Catch an Abra",
              "text": "**Abra** (15%) appears on Routes 24 and 25. It only knows Teleport and leaves on its first turn. Throw a Poké Ball right away, or put it to sleep with a faster Pokémon. It evolves into **Kadabra** at Lv. 16."
            }
          ]
        },
        {
          "title": "Route 25 and Bill",
          "zone": "MAP_ROUTE25",
          "intro": "Follow the path east. The nine trainers are optional in part, but they are the best training before Misty.",
          "steps": [
            "Trainers here use Pokémon from Lv. 13 to 17. **Hiker Wayne** (Onix Lv. 17) and **Youngster Dan** (Slowpoke Lv. 17) are easy targets for Grass moves.",
            "[[TM43 Secret Power|marker:kanto:Route25:item:9]] lies in the north. You can walk around to it without Cut.",
            "Hidden on this route: an [[Elixir|marker:kanto:Route25:hidden:1]] in the northwest, an [[Ether|marker:kanto:Route25:hidden:2]] east of Bill's house, and an [[Oran Berry|marker:kanto:Route25:hidden:3]] and a [[Bluk Berry|marker:kanto:Route25:hidden:4]] along the middle.",
            "In the **Sea Cottage** at the end, a Pokémon talks to you. It is **Bill**, who mixed himself up with a Pokémon in his own machine. Let him walk into the machine, then use the **computer** to separate them.",
            "Talk to Bill again for the [[S.S. Ticket|marker:kanto:Route25_SeaCottage:item:0]]."
          ]
        },
        {
          "title": "The burgled house",
          "zone": "MAP_CERULEAN_CITY",
          "intro": "Back in Cerulean City, the officer has moved away from the house in the northeast.",
          "steps": [
            "Walk in, then leave through the hole in the back wall.",
            "Beat the **Team Rocket Grunt** in the backyard (Machop and Drowzee, both Lv. 17). He returns the stolen [[TM28 Dig|marker:kanto:CeruleanCity:item:1]].",
            "From here the path leads around to the south of the city and **Route 5**. Heal and take on the Gym first."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Who should learn Dig?",
              "text": "Dig does great damage at this point and also works like an Escape Rope in caves. It is very useful in the third Gym. **Diglett**, **Nidoran♂** or **Geodude** are good users."
            }
          ]
        }
      ],
      "tips": [
        "**Oddish** lives on Routes 24 and 25 in FireRed only, **Bellsprout** in LeafGreen only (25% each). Both are ideal for Cerulean Gym."
      ],
      "bosses": [
        {
          "map": "MAP_CERULEAN_CITY",
          "name": "Rival (Story Event)"
        }
      ],
      "recommended": [
        {
          "species": "Abra",
          "why": "Routes 24 and 25. Evolves into Kadabra at Lv. 16 with Confusion and a high Special Attack."
        },
        {
          "species": "Oddish",
          "why": "FireRed only, Routes 24 and 25. Grass/Poison resists Water and handles Misty's Gym."
        },
        {
          "species": "Bellsprout",
          "why": "LeafGreen only, Routes 24 and 25. Knows Vine Whip from Lv. 1 and learns Sleep Powder at Lv. 15."
        }
      ],
      "unlocks": [
        "Fame Checker",
        "S.S. Ticket",
        "TM28 Dig",
        "Nugget"
      ]
    },
    {
      "id": "f07",
      "title": "Cerulean Gym: Misty",
      "summary": "Defeat Misty's Water-type Gym and her fast Starmie to earn the Cascade Badge.",
      "areas": [
        "MAP_CERULEAN_CITY_GYM",
        "MAP_CERULEAN_CITY"
      ],
      "levelCap": 21,
      "sections": [
        {
          "title": "Cerulean Gym",
          "zone": "MAP_CERULEAN_CITY_GYM",
          "intro": "A pool hall with two trainers on the walkways. There is no puzzle, so the only question is whether your team can handle Starmie.",
          "steps": [
            "Beat **Swimmer Luis** (Horsea and Shellder, both Lv. 16) and **Picnicker Diana** (Goldeen Lv. 19).",
            "Leave and heal if you need to. The Pokémon Center is right next door.",
            "Challenge [[Leader Misty|marker:kanto:CeruleanCity_Gym:trainer:2]] at the far end of the pool.",
            "You receive the **Cascade Badge** and **TM03 Water Pulse**. The Badge lets you use Cut outside battle and makes traded Pokémon up to Lv. 30 obey."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Misty",
              "text": "**Staryu Lv. 18** (Tackle, Harden, Recover, Water Pulse) and **Starmie Lv. 21** (Swift, Recover, Rapid Spin, Water Pulse). Starmie is faster than almost everything you own, and Water Pulse can confuse you. Slow it down first: **Sleep Powder** from Oddish, Bellsprout or Butterfree, or **Thunder Wave** from Pikachu. Then use Grass or Electric moves. Weak hits only invite Recover, so go for the strongest attack you have."
            },
            {
              "kind": "tip",
              "label": "No good matchup?",
              "text": "With **Charmander** you need help. Catch **Oddish** (FireRed) or **Bellsprout** (LeafGreen) on Route 24, or bring **Pikachu** from Viridian Forest. **Ivysaur** or a well-trained Bulbasaur can beat both of her Pokémon alone."
            }
          ]
        },
        {
          "title": "Getting ready to go south",
          "zone": "MAP_CERULEAN_CITY",
          "steps": [
            "Heal and restock Super Potions.",
            "If you have not done it yet, clear the burgled house in the northeast for [[TM28 Dig|marker:kanto:CeruleanCity:item:1]].",
            "Follow the path behind that house around the eastern side of the city, and go south to **Route 5**."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_CERULEAN_CITY_GYM",
          "name": "Misty"
        }
      ],
      "recommended": [
        {
          "species": "Pikachu",
          "why": "Viridian Forest. Thunder Wave and ThunderShock shut down Staryu and Starmie."
        },
        {
          "species": "Oddish",
          "why": "FireRed only, Routes 24 and 25. Resists Water, and learns Sleep Powder at Lv. 18."
        },
        {
          "species": "Bellsprout",
          "why": "LeafGreen only, Routes 24 and 25. Vine Whip and Sleep Powder handle both Pokémon."
        },
        {
          "species": "Butterfree",
          "why": "From Caterpie. Sleep Powder gives the rest of your party safe turns against Starmie."
        }
      ],
      "unlocks": [
        "Cascade Badge",
        "TM03 Water Pulse"
      ]
    },
    {
      "id": "f08",
      "title": "Vermilion City & the S.S. Anne",
      "summary": "Pass under Saffron City to Vermilion City, collect several key items, and board the S.S. Anne for HM01 Cut.",
      "areas": [
        "MAP_ROUTE5",
        "MAP_UNDERGROUND_PATH_NORTH_SOUTH_TUNNEL",
        "MAP_ROUTE6",
        "MAP_VERMILION_CITY",
        "MAP_SSANNE_EXTERIOR",
        "MAP_SSANNE_1F_CORRIDOR",
        "MAP_SSANNE_2F_CORRIDOR",
        "MAP_SSANNE_3F_CORRIDOR",
        "MAP_SSANNE_B1F_CORRIDOR",
        "MAP_SSANNE_DECK",
        "MAP_SSANNE_KITCHEN",
        "MAP_SSANNE_CAPTAINS_OFFICE"
      ],
      "levelCap": 20,
      "sections": [
        {
          "title": "Route 5 and the Underground Path",
          "zone": "MAP_ROUTE5",
          "intro": "Saffron City lies straight ahead, but the guards at its gates are thirsty and let nobody through. A tunnel takes you past the city.",
          "steps": [
            "Walk south through the grass. **Meowth** (35%) lives here in both versions, **Oddish** in FireRed and **Bellsprout** in LeafGreen.",
            "The [[Day Care|marker:kanto:Route5_PokemonDayCare:service:0]] in the middle raises one Pokémon while you walk. It costs ₽100 plus ₽100 per level gained.",
            "Enter the small building at the end of the route. The girl inside [[trades Nidoran|marker:kanto:UndergroundPath_NorthEntrance:trade:0]]: she gives you a Nidoran♀ for a Nidoran♂ in FireRed, and the reverse in LeafGreen.",
            "Take the stairs down into the [[tunnel|zone:MAP_UNDERGROUND_PATH_NORTH_SOUTH_TUNNEL]] and walk south. Seven items are hidden along it, among them an [[Ether|marker:kanto:UndergroundPath_NorthSouthTunnel:hidden:6]] in the middle, a [[Potion|marker:kanto:UndergroundPath_NorthSouthTunnel:hidden:0]] and several status healers."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Itemfinder later",
              "text": "You cannot see hidden items, but you can press A on suspicious spots. If you want them all, come back once you have the Itemfinder."
            }
          ]
        },
        {
          "title": "Route 6",
          "zone": "MAP_ROUTE6",
          "steps": [
            "Six trainers use Pokémon from Lv. 16 to 20. **Camper Ricky** (Squirtle Lv. 20) and **Bug Catcher Elijah** (Butterfree Lv. 20) are the strongest.",
            "Look for a hidden [[Rare Candy|marker:kanto:Route6:hidden:2]] in the northeast and a hidden [[Sitrus Berry|marker:kanto:Route6:hidden:1]] in the northwest.",
            "Continue south into **Vermilion City**."
          ]
        },
        {
          "title": "Vermilion City",
          "zone": "MAP_VERMILION_CITY",
          "intro": "A harbor city with a lot of free gifts. Collect them before you board the ship.",
          "steps": [
            "Talk to the woman next to the counter in the **Pokémon Center** for the [[VS Seeker|marker:kanto:VermilionCity_PokemonCenter_1F:item:4]]. It lets you battle trainers on routes again after you have walked 100 steps.",
            "In the house to the west of the Pokémon Center, the **Fishing Guru** gives you the [[Old Rod|marker:kanto:VermilionCity_House1:item:0]].",
            "Listen to the chairman of the **Pokémon Fan Club** praise his Rapidash. He thanks you with the [[Bike Voucher|marker:kanto:VermilionCity_PokemonFanClub:item:0]].",
            "In the house in the middle of the city, **Elyssa** trades a [[Farfetch'd for a Spearow|marker:kanto:VermilionCity_House2:trade:0]].",
            "A [[Max Ether|marker:kanto:VermilionCity:hidden:5]] is hidden in the northwest, below the Pokémon Center.",
            "The [[Gym|marker:kanto:VermilionCity:warp:9]] is behind a small tree, so you need Cut first. That is what the ship is for."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Get the Bicycle",
              "text": "Walk back to the [[Bike Shop|marker:kanto:CeruleanCity_BikeShop:service:0]] in Cerulean City with the voucher and trade it for a [[Bicycle|marker:kanto:CeruleanCity_BikeShop:item:0]]. The detour is short and saves a lot of time for the rest of the game."
            }
          ]
        },
        {
          "title": "S.S. Anne: first floor and lower deck",
          "zone": "MAP_SSANNE_1F_CORRIDOR",
          "intro": "Show the S.S. Ticket at the [[pier in the south|marker:kanto:VermilionCity:warp:0]]. The ship has cabins on three floors, a kitchen and a deck.",
          "steps": [
            "On **1F**, enter the cabins from the corridor. [[TM31 Brick Break|marker:kanto:SSAnne_1F_Room2:item:3]] is in one of them. A woman in another cabin heals your party for free, as often as you like.",
            "Go down to **B1F**. Its cabins hold [[TM44 Rest|marker:kanto:SSAnne_B1F_Room2:item:1]], an [[Ether|marker:kanto:SSAnne_B1F_Room3:item:1]] and a [[Super Potion|marker:kanto:SSAnne_B1F_Room5:item:2]]. A [[Hyper Potion|marker:kanto:SSAnne_B1F_Corridor:hidden:0]] is hidden in the corridor.",
            "In the **kitchen** pick up a [[Great Ball|marker:kanto:SSAnne_Kitchen:item:7]] and search the bins for three hidden Berries: [[Chesto|marker:kanto:SSAnne_Kitchen:hidden:0]], [[Pecha|marker:kanto:SSAnne_Kitchen:hidden:1]] and [[Cheri|marker:kanto:SSAnne_Kitchen:hidden:2]].",
            "Two sailors on the **deck** want to battle: Trevor and Edmond, with Machop, Tentacool and Shellder at Lv. 17 and 18."
          ]
        },
        {
          "title": "S.S. Anne: second floor and the Captain",
          "zone": "MAP_SSANNE_2F_CORRIDOR",
          "steps": [
            "Check the 2F cabins for a [[Stardust|marker:kanto:SSAnne_2F_Room2:item:2]] and an [[X Attack|marker:kanto:SSAnne_2F_Room4:item:2]]. Most cabins with trainers are on this floor and on B1F.",
            "Return to the healer on 1F before you go on.",
            "Walk to the end of the 2F corridor. Your [[rival|marker:kanto:SSAnne_2F_Corridor:story:0:1]] is waiting in front of the stairs to the Captain's office.",
            "Rub the seasick **Captain's** back. He gives you [[HM01 Cut|marker:kanto:SSAnne_CaptainsOffice:item:0]].",
            "Leave the ship when you have everything."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival on the S.S. Anne",
              "text": "**Pidgeotto Lv. 19**, **Raticate Lv. 16**, **Kadabra Lv. 18** and his evolved **starter Lv. 20**. Kadabra hits hard but falls to one good physical attack, so use Dig or a Normal move at once. An Electric type takes care of Pidgeotto. Keep a full-health counter for the starter."
            },
            {
              "kind": "missable",
              "label": "The ship leaves for good",
              "text": "When you walk off the S.S. Anne with HM01 Cut, it sails away and never returns. Collect [[TM31 Brick Break|marker:kanto:SSAnne_1F_Room2:item:3]], [[TM44 Rest|marker:kanto:SSAnne_B1F_Room2:item:1]] and the other items, and beat the trainers, before you go."
            }
          ]
        }
      ],
      "tips": [
        "HM moves cannot be overwritten in the normal way. Teach Cut to a Pokémon that is not one of your main attackers.",
        "The last item on the pier, a hidden Lava Cookie, needs Surf."
      ],
      "bosses": [
        {
          "map": "MAP_SSANNE_2F_CORRIDOR",
          "name": "Rival (Story Event)"
        }
      ],
      "recommended": [
        {
          "species": "Meowth",
          "why": "Routes 5 and 6. Its Pickup ability finds items after battles, and it can learn Cut."
        },
        {
          "species": "Nidorino",
          "why": "Evolve Nidoran♂ at Lv. 16, then use a Moon Stone for Nidoking."
        },
        {
          "species": "Pikachu",
          "why": "Viridian Forest. Electric attacks beat your rival's Pidgeotto quickly."
        }
      ],
      "unlocks": [
        "VS Seeker",
        "Old Rod",
        "Bike Voucher / Bicycle",
        "HM01 Cut"
      ]
    },
    {
      "id": "f09",
      "title": "Vermilion Gym: Lt. Surge & Diglett's Cave",
      "summary": "Solve Lt. Surge's trash cans for the Thunder Badge, then cross Diglett's Cave for HM05 Flash and the Old Amber.",
      "areas": [
        "MAP_VERMILION_CITY_GYM",
        "MAP_VERMILION_CITY",
        "MAP_ROUTE11",
        "MAP_DIGLETTS_CAVE_SOUTH_ENTRANCE",
        "MAP_DIGLETTS_CAVE_B1F",
        "MAP_DIGLETTS_CAVE_NORTH_ENTRANCE",
        "MAP_ROUTE2",
        "MAP_PEWTER_CITY"
      ],
      "levelCap": 24,
      "sections": [
        {
          "title": "Vermilion Gym",
          "zone": "MAP_VERMILION_CITY_GYM",
          "intro": "Cut down the small tree in front of the [[Gym|marker:kanto:VermilionCity:warp:9]]. Inside, an electric barrier keeps you away from the Leader.",
          "steps": [
            "Teach **Cut** to a Pokémon and remove the tree.",
            "Three trainers use Electric Pokémon from Lv. 21 to 23: **Engineer Baily**, **Sailor Dwayne** and **Gentleman Tucker**.",
            "Search the trash cans for the two hidden switches.",
            "Beat [[Leader Lt. Surge|marker:kanto:VermilionCity_Gym:trainer:0]] for the **Thunder Badge** and **TM34 Shock Wave**. The Badge raises Speed a little and allows Fly outside battle."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The trash cans",
              "text": "Check the cans one by one until you find the first switch. The second switch is always in a can **directly next to the first one**: above, below, left or right. If you check a wrong can, both switches reset and you start again. Save after you find a good order, and be ready to try a few times."
            },
            {
              "kind": "boss",
              "label": "Leader Lt. Surge",
              "text": "**Voltorb Lv. 21** (SonicBoom, Tackle, Screech, Shock Wave), **Pikachu Lv. 18** and **Raichu Lv. 24** (both with Quick Attack, Thunder Wave, Double Team and Shock Wave). Shock Wave never misses. **Ground types are immune to it and to Thunder Wave**: one Diglett, Geodude or Sandshrew with Dig can beat the whole team. SonicBoom always deals 20 damage, so do not send in a Pokémon that is almost out of HP."
            },
            {
              "kind": "tip",
              "label": "Diglett first",
              "text": "You can walk into Diglett's Cave on Route 11 before you fight Surge. **Diglett** makes up 95% of encounters there and knows Magnitude and Dig early."
            }
          ]
        },
        {
          "title": "Route 11",
          "zone": "MAP_ROUTE11",
          "intro": "The route east of Vermilion City. Ten trainers here are good for experience, but a sleeping Pokémon blocks the road beyond the gate.",
          "steps": [
            "Battle the trainers (Lv. 17 to 21), and pick up an [[Awakening|marker:kanto:Route11:item:12]] in the northwest, an [[X Defend|marker:kanto:Route11:item:10]] in the middle and a [[Great Ball|marker:kanto:Route11:item:11]] in the southeast. An [[Escape Rope|marker:kanto:Route11:hidden:1]] is hidden in the northeast.",
            "**Drowzee** (25%) is here in both versions, **Ekans** in FireRed and **Sandshrew** in LeafGreen.",
            "Upstairs in the eastern gate, Professor Oak's aide gives you the [[Itemfinder|marker:kanto:Route11_EastEntrance_2F:item:1]] if you have caught **30 kinds** of Pokémon. The boy next to him [[trades Nidorina for Nidorino|marker:kanto:Route11_EastEntrance_2F:trade:0]] (the reverse in LeafGreen)."
          ]
        },
        {
          "title": "Diglett's Cave",
          "zone": "MAP_DIGLETTS_CAVE_B1F",
          "intro": "The [[entrance|marker:kanto:Route11:warp:0]] is at the western end of Route 11. One straight tunnel leads all the way back to Route 2.",
          "steps": [
            "Only **Diglett** (Lv. 15-22) and **Dugtrio** (Lv. 29-31, 5%) live here. A wild Dugtrio is far stronger than anything else you can catch now.",
            "Follow the tunnel northwest and leave at the other end."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Arena Trap",
              "text": "Wild Diglett and Dugtrio can have an ability that stops you from running away. Use Repels if you only want to pass, and be careful when a Lv. 30 Dugtrio appears."
            }
          ]
        },
        {
          "title": "Route 2 (east)",
          "zone": "MAP_ROUTE2",
          "intro": "You come out on the eastern side of Route 2, which you could not reach before.",
          "steps": [
            "In the house south of the cave, **Reyley** trades [[Mr. Mime for an Abra|marker:kanto:Route2_House:trade:1]].",
            "Cut the tree below the house. In the building further south, Oak's aide gives you [[HM05 Flash|marker:kanto:Route2_EastBuilding:item:0]] if you have caught **10 kinds** of Pokémon.",
            "Beyond the building, collect an [[Ether|marker:kanto:Route2:item:4]] and a [[Parlyz Heal|marker:kanto:Route2:item:5]]. Cutting another tree there brings you back to the road to Viridian City."
          ]
        },
        {
          "title": "Pewter City: Old Amber",
          "zone": "MAP_PEWTER_CITY",
          "steps": [
            "From the cave exit, cut the tree to the west and walk north to **Pewter City**.",
            "Cut the small tree behind the museum and enter the eastern wing. A scientist gives you the [[Old Amber|marker:kanto:PewterCity_Museum_1F:item:2]], which contains a prehistoric Pokémon.",
            "In Viridian City, trees no longer keep you from the [[Potion|marker:kanto:ViridianCity:item:8]] and the [[Dream Eater tutor|marker:kanto:ViridianCity:tutor:0]] either.",
            "Return to **Cerulean City** through Diglett's Cave and Route 5, or walk over Route 3 and through Mt. Moon."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_VERMILION_CITY_GYM",
          "name": "Lt. Surge"
        }
      ],
      "recommended": [
        {
          "species": "Diglett",
          "why": "Diglett's Cave. Immune to Electric moves, fast, and learns Magnitude (Lv. 9) and Dig (Lv. 17). Evolves at Lv. 26."
        },
        {
          "species": "Geodude",
          "why": "Mt. Moon. Rock/Ground walls Lt. Surge's whole team."
        },
        {
          "species": "Sandshrew",
          "why": "LeafGreen only, Routes 4 and 11. A sturdy Ground type."
        },
        {
          "species": "Drowzee",
          "why": "Route 11. Hypnosis and Confusion on a bulky Psychic type."
        }
      ],
      "unlocks": [
        "Thunder Badge",
        "TM34 Shock Wave",
        "HM05 Flash",
        "Old Amber"
      ]
    },
    {
      "id": "f10",
      "title": "Rock Tunnel & Lavender Town",
      "summary": "Cut your way east from Cerulean City, light up Rock Tunnel with Flash and reach Lavender Town.",
      "areas": [
        "MAP_ROUTE9",
        "MAP_ROUTE10",
        "MAP_ROCK_TUNNEL_1F",
        "MAP_ROCK_TUNNEL_B1F",
        "MAP_LAVENDER_TOWN"
      ],
      "levelCap": 25,
      "sections": [
        {
          "title": "Route 9",
          "zone": "MAP_ROUTE9",
          "intro": "The route starts east of Cerulean City, behind a small tree. Heal in Cerulean first.",
          "steps": [
            "Cut the tree and follow the path. Nine trainers use Pokémon from Lv. 18 to 23, many of them Hikers with Geodude, Machop and Onix. Bring a Water or Grass type.",
            "Follow the lower path back to the southwest for [[TM40 Aerial Ace|marker:kanto:Route9:item:10]]. A [[Burn Heal|marker:kanto:Route9:item:11]] lies in the southeast.",
            "Hidden items: an [[Ether|marker:kanto:Route9:hidden:1]] in the west, a [[Rare Candy|marker:kanto:Route9:hidden:2]] in the northeast corner and a [[Chesto Berry|marker:kanto:Route9:hidden:3]] nearby.",
            "Walk east, then follow the road south onto Route 10."
          ]
        },
        {
          "title": "Route 10 (north)",
          "zone": "MAP_ROUTE10",
          "intro": "The Pokémon Center here is your last stop before the tunnel.",
          "steps": [
            "Heal and talk to Professor Oak's aide in the [[Pokémon Center|marker:kanto:Route10_PokemonCenter_1F:item:4]]. He gives you an **Everstone** if you have caught **20 kinds** of Pokémon.",
            "Hidden near the building: a [[Super Potion|marker:kanto:Route10:hidden:3]] by the trees, a [[Cheri Berry|marker:kanto:Route10:hidden:5]] to the west and a [[Persim Berry|marker:kanto:Route10:hidden:6]] to the east.",
            "**Voltorb** (40%) lives in the grass, along with **Ekans** (FireRed) or **Sandshrew** (LeafGreen).",
            "The river east of the Pokémon Center leads down to the [[Power Plant|marker:kanto:Route10:warp:2]]. You need Surf to follow it.",
            "Enter [[Rock Tunnel|marker:kanto:Route10:warp:0]] west of the Pokémon Center."
          ]
        },
        {
          "title": "Rock Tunnel 1F: north side",
          "zone": "MAP_ROCK_TUNNEL_1F",
          "intro": "The tunnel is pitch dark. Use **Flash** from the party menu right after you enter. You can get through without it, but you only see one step around you.",
          "steps": [
            "You arrive in the north. Walk east past **PokéManiac Ashton** and take the [[Repel|marker:kanto:RockTunnel_1F:item:7]] on the way.",
            "Take the ladder in the **northeast corner** down to B1F."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The way through Rock Tunnel",
              "text": "You change floors four times. **1F northeast ladder**, then on B1F go north to the **northeast ladder**. Back on 1F you are in the northwest corner: walk to the ladder in the **center**. On B1F again, go west to the ladder in the **northwest corner**. The last part of 1F leads south to the exit."
            }
          ]
        },
        {
          "title": "Rock Tunnel B1F: east side",
          "zone": "MAP_ROCK_TUNNEL_B1F",
          "steps": [
            "You arrive in the southeast. Five trainers are in this half, with Pokémon from Lv. 20 to 25. **Hiker Allen** (Geodude Lv. 25) stands near the way out.",
            "For a [[Revive|marker:kanto:RockTunnel_B1F:item:9]], walk to the far southwest corner first.",
            "Go north and take the ladder in the northeast."
          ]
        },
        {
          "title": "Rock Tunnel 1F: northwest corner",
          "zone": "MAP_ROCK_TUNNEL_1F",
          "steps": [
            "Pass **Hiker Lenny** and **Hiker Oliver** on the way to the center. Hiker Lucas guards the area around the ladder.",
            "Pick up an [[Escape Rope|marker:kanto:RockTunnel_1F:item:9]] south of the ladder, then go down again."
          ]
        },
        {
          "title": "Rock Tunnel B1F: west side",
          "zone": "MAP_ROCK_TUNNEL_B1F",
          "steps": [
            "Walk west past **Picnicker Sofia**, **Hiker Dudley** and **PokéManiac Cooper**.",
            "In the southwest, a Move Tutor teaches [[Rock Slide|marker:kanto:RockTunnel_B1F:tutor:8]] to one Pokémon, once per save file.",
            "Take the [[Max Ether|marker:kanto:RockTunnel_B1F:item:10]] in the north, then climb the ladder in the northwest corner."
          ]
        },
        {
          "title": "Rock Tunnel exit and Route 10 (south)",
          "zone": "MAP_ROCK_TUNNEL_1F",
          "steps": [
            "Three Picnickers wait in the last part. Take the [[Pearl|marker:kanto:RockTunnel_1F:item:8]] and leave through the south exit.",
            "On the southern half of **Route 10**, four more trainers stand on the way down. A [[Nanab Berry|marker:kanto:Route10:hidden:7]] is hidden near the eastern edge.",
            "Continue south into **Lavender Town**."
          ]
        },
        {
          "title": "Lavender Town",
          "zone": "MAP_LAVENDER_TOWN",
          "intro": "A small town with no Gym. Its landmark is Pokémon Tower, a graveyard with ghosts that nobody can identify.",
          "steps": [
            "Heal. The [[Poké Mart|marker:kanto:LavenderTown:martwarp:5]] sells **Great Balls** (₽600), **Revives** (₽1500) and **Super Repels** (₽500).",
            "The [[Name Rater|marker:kanto:LavenderTown_House2:service:0]] in the south changes the nicknames of your Pokémon.",
            "You can enter [[Pokémon Tower|marker:kanto:LavenderTown:warp:0]], but without a way to see the ghosts you cannot get to the top. Leave it for later.",
            "Go west onto **Route 8**."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Machop",
          "why": "Rock Tunnel. Karate Chop at Lv. 13 and Revenge at Lv. 25. Evolves into Machoke at Lv. 28."
        },
        {
          "species": "Onix",
          "why": "Rock Tunnel. Very high Defense and useful as a wall against Normal and Flying moves."
        },
        {
          "species": "Voltorb",
          "why": "Route 10. A fast Electric type with Spark (Lv. 21)."
        },
        {
          "species": "Ekans",
          "why": "FireRed only, Routes 9 to 11. Learns Glare at Lv. 20 and evolves into Arbok at Lv. 22."
        }
      ],
      "unlocks": [
        "Lavender Town",
        "Route 8 to Celadon"
      ]
    },
    {
      "id": "f11",
      "title": "Celadon City",
      "summary": "Take the tunnel under Saffron City to Celadon City, shop in the Department Store, and pick up the Tea and a free Eevee.",
      "areas": [
        "MAP_ROUTE8",
        "MAP_UNDERGROUND_PATH_EAST_WEST_TUNNEL",
        "MAP_ROUTE7",
        "MAP_CELADON_CITY"
      ],
      "levelCap": 26,
      "sections": [
        {
          "title": "Route 8",
          "zone": "MAP_ROUTE8",
          "intro": "Saffron City's eastern gate is closed too, so another tunnel takes you to the west.",
          "steps": [
            "Thirteen trainers stand along the route, with Pokémon from Lv. 19 to 26. Fire types and Clefairy are common among them.",
            "**Growlithe** and **Ekans** appear in FireRed, **Vulpix** and **Sandshrew** in LeafGreen. **Meowth** is common in both.",
            "Three Berries are hidden here: a [[Rawst Berry|marker:kanto:Route8:hidden:1]], a [[Lum Berry|marker:kanto:Route8:hidden:2]] and a [[Leppa Berry|marker:kanto:Route8:hidden:3]].",
            "Enter the small building before the Saffron gate and go down."
          ]
        },
        {
          "title": "Underground Path and Route 7",
          "zone": "MAP_UNDERGROUND_PATH_EAST_WEST_TUNNEL",
          "steps": [
            "Walk west through the tunnel. It hides seven items, including an [[Ether|marker:kanto:UndergroundPath_EastWestTunnel:hidden:5]] near the eastern end.",
            "You come out on [[Route 7|zone:MAP_ROUTE7]]. A [[Wepear Berry|marker:kanto:Route7:hidden:1]] is hidden in the southeast. **Growlithe** or **Vulpix** also appears here, together with **Oddish** (FireRed) or **Bellsprout** (LeafGreen).",
            "Walk west into **Celadon City**."
          ]
        },
        {
          "title": "Celadon City: free gifts",
          "zone": "MAP_CELADON_CITY",
          "intro": "The largest shopping city in Kanto. Take the gifts first, because one of them opens the gates of Saffron City.",
          "steps": [
            "Enter the **Celadon Condominiums** in the north by the front door and talk to the old lady on 1F. She gives you [[Tea|marker:kanto:CeladonCity_Condominiums_1F:item:3]], the drink the thirsty guards want.",
            "Walk around the building to the **back door** and climb to the top. A Poké Ball on the table in the roof room holds a [[Lv. 25 Eevee|marker:kanto:CeladonCity_Condominiums_RoofRoom:legend:1]].",
            "In the **restaurant** in the south, a man gives you the [[Coin Case|marker:kanto:CeladonCity_Restaurant:item:3]]. You need it to play at or buy coins from the Game Corner.",
            "An [[Ether|marker:kanto:CeladonCity:item:13]] lies in the northwest, and a [[PP Up|marker:kanto:CeladonCity:hidden:8]] is hidden in the east.",
            "The [[Softboiled tutor|marker:kanto:CeladonCity:tutor:6]] stands across the pond. You need Surf to reach him."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Saffron City is open now",
              "text": "Show the Tea to any gate guard, and all four gates open. You can now walk through Saffron City instead of using the tunnels. The Pokémon Center there is handy, but Team Rocket has the city in its grip."
            }
          ]
        },
        {
          "title": "Celadon Department Store",
          "zone": "MAP_CELADON_CITY",
          "intro": "Five floors and a roof in the [[west of the city|marker:kanto:CeladonCity:martwarp:1]].",
          "steps": [
            "**2F**: Great Balls, Super Potions, Revives, Super Repels and TMs. **TM28 Dig** (₽2000), **TM31 Brick Break** (₽3000) and **TM43 Secret Power** (₽3000) are sold here, so you can buy second copies.",
            "**3F**: a Move Tutor teaches [[Counter|marker:kanto:CeladonCity_DepartmentStore_3F:tutor:0]] once.",
            "**4F**: **Fire Stone**, **Thunderstone**, **Water Stone** and **Leaf Stone** for ₽2100 each, and Poké Dolls.",
            "**5F**: X items and vitamins.",
            "**Roof**: the vending machines sell Fresh Water, Soda Pop and Lemonade, which heal more HP for their price than Potions. The thirsty girl there trades a TM for each kind of drink: **TM16 Light Screen** for Fresh Water, **TM20 Safeguard** for Soda Pop and **TM33 Reflect** for Lemonade."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Which Eeveelution?",
              "text": "**Water Stone** gives Vaporeon, **Thunderstone** Jolteon and **Fire Stone** Flareon. There is no clock in FireRed and LeafGreen, so Espeon and Umbreon are not possible here. Eevee arrives at Lv. 25, after the levels where the evolved forms learn their first elemental move, so plan a TM for it."
            }
          ]
        },
        {
          "title": "Celadon Game Corner",
          "zone": "MAP_CELADON_CITY",
          "intro": "Slot machines in the middle of the city, behind the pond. The [[prize exchange|marker:kanto:CeladonCity_GameCorner_PrizeRoom:service:2]] is in the building next door.",
          "steps": [
            "Search the floor for hidden coins: there are twelve spots, one of them with [[100 coins|marker:kanto:CeladonCity_GameCorner:hidden:10]].",
            "Prizes differ by version. **Abra**, **Clefairy**, **Dratini** and **Porygon** are in both, **Scyther** only in FireRed and **Pinsir** only in LeafGreen.",
            "The TMs are the best prizes: **TM13 Ice Beam**, **TM24 Thunderbolt** and **TM35 Flamethrower** for 4,000 coins each, and **TM30 Shadow Ball** for 4,500.",
            "A Rocket Grunt guards a poster at the back. You will want to look at it soon, after the Gym."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Eevee",
          "why": "Free Lv. 25 gift in the Celadon Condominiums. Becomes Vaporeon, Jolteon or Flareon with a stone from the Department Store."
        },
        {
          "species": "Growlithe",
          "why": "FireRed only, Routes 7 and 8. A strong Fire type that evolves into Arcanine with a Fire Stone."
        },
        {
          "species": "Vulpix",
          "why": "LeafGreen only, Routes 7 and 8. Learns Will-O-Wisp (Lv. 17) and Flamethrower (Lv. 29) before you use a Fire Stone."
        },
        {
          "species": "Meowth",
          "why": "Routes 7 and 8. Pickup helps to pay for stones and coins."
        }
      ],
      "unlocks": [
        "Tea",
        "Eevee",
        "Coin Case",
        "Celadon Dept. Store"
      ]
    },
    {
      "id": "f12",
      "title": "Celadon Gym: Erika",
      "summary": "Cut your way into the garden Gym of Celadon City and beat Erika's Grass types for the Rainbow Badge.",
      "areas": [
        "MAP_CELADON_CITY_GYM",
        "MAP_CELADON_CITY"
      ],
      "levelCap": 29,
      "sections": [
        {
          "title": "Reaching the Gym",
          "zone": "MAP_CELADON_CITY",
          "steps": [
            "Heal at the Pokémon Center in the northeast and buy **Awakenings**, **Parlyz Heals** and **Antidotes** on 2F of the Department Store.",
            "Cut the small tree in the south of the city and follow the path west to the [[Gym|marker:kanto:CeladonCity:warp:6]].",
            "If your team has no Fire or Flying type yet, catch **Growlithe** (FireRed) or **Vulpix** (LeafGreen) on Route 7 first."
          ]
        },
        {
          "title": "Celadon Gym",
          "zone": "MAP_CELADON_CITY_GYM",
          "intro": "The inside is one big garden. Small trees split it into sections, and you use Cut to choose your way.",
          "steps": [
            "Seven trainers use Grass Pokémon from Lv. 21 to 24. Several of them can be skipped, but they are good experience for a Fire type.",
            "**Picnicker Tina** (Bulbasaur and Ivysaur Lv. 24) and **Cooltrainer Mary** (five Pokémon at Lv. 22) are the toughest.",
            "Leave to heal if status problems pile up. The trees grow back, but beaten trainers stay beaten.",
            "Challenge [[Leader Erika|marker:kanto:CeladonCity_Gym:trainer:6]] at the north end.",
            "You receive the **Rainbow Badge** and **TM19 Giga Drain**. The Badge lets you use Strength outside battle and makes traded Pokémon up to Lv. 50 obey."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Erika",
              "text": "**Victreebel Lv. 29** (Stun Spore, Acid, PoisonPowder, Giga Drain), **Tangela Lv. 24** (PoisonPowder, Constrict, Ingrain, Giga Drain) and **Vileplume Lv. 29** (Sleep Powder, Acid, Stun Spore, Giga Drain). Fire, Flying and Ice hit all three for double damage, and Psychic beats Victreebel and Vileplume. Her plan is to disable you and heal with Giga Drain, so attack fast and keep Awakenings ready for Vileplume. Leave Water, Ground and Rock types in the back."
            },
            {
              "kind": "tip",
              "label": "Stones and moves",
              "text": "Growlithe, Vulpix and Eevee learn few or no moves by level after a stone. **Vulpix** learns Flamethrower at Lv. 29, so wait until then before you use a Fire Stone."
            }
          ]
        },
        {
          "title": "After the Gym",
          "zone": "MAP_CELADON_CITY",
          "steps": [
            "Heal up. The Rocket Grunt at the back of the **Game Corner** is next, and there is no Pokémon Center once you are inside his hideout."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_CELADON_CITY_GYM",
          "name": "Erika"
        }
      ],
      "recommended": [
        {
          "species": "Growlithe",
          "why": "FireRed only, Routes 7 and 8. Ember works well here, and Flame Wheel arrives at Lv. 31."
        },
        {
          "species": "Vulpix",
          "why": "LeafGreen only, Routes 7 and 8. Learns Flamethrower at Lv. 29 for the whole Gym."
        },
        {
          "species": "Kadabra",
          "why": "Evolve an Abra from Routes 24 and 25 at Lv. 16. Psybeam (Lv. 21) hits the Grass/Poison types hard."
        },
        {
          "species": "Flareon",
          "why": "Use a Fire Stone on Eevee and teach it TM35 Flamethrower. At Lv. 25 it has no Fire move of its own."
        }
      ],
      "unlocks": [
        "Rainbow Badge",
        "TM19 Giga Drain"
      ]
    },
    {
      "id": "f13",
      "title": "Rocket Game Corner Hideout",
      "summary": "Find the switch behind the Game Corner poster, cross the spin tiles of the Rocket Hideout and take the Silph Scope from Giovanni.",
      "areas": [
        "MAP_CELADON_CITY",
        "MAP_ROCKET_HIDEOUT_B1F",
        "MAP_ROCKET_HIDEOUT_B2F",
        "MAP_ROCKET_HIDEOUT_B3F",
        "MAP_ROCKET_HIDEOUT_B4F"
      ],
      "levelCap": 29,
      "sections": [
        {
          "title": "The Game Corner poster",
          "zone": "MAP_CELADON_CITY",
          "steps": [
            "Heal and bring Antidotes, an Escape Rope and some Super Potions.",
            "Enter the **Celadon Game Corner** and talk to the **Rocket Grunt** at the back wall. Beat his team, and he runs off.",
            "Look at the **poster** behind him. There is a switch under it that opens a staircase down."
          ]
        },
        {
          "title": "Hideout B1F",
          "zone": "MAP_ROCKET_HIDEOUT_B1F",
          "intro": "The hideout has four floors, linked by stairs and an elevator. The elevator only works with a key that you find on the lowest floor.",
          "steps": [
            "The Grunts here use Rattata, Raticate, Grimer, Koffing, Drowzee and Machop at Lv. 19 to 22.",
            "Pick up the [[Escape Rope|marker:kanto:RocketHideout_B1F:item:5]] in the west. A [[PP Up|marker:kanto:RocketHideout_B1F:hidden:0]] is hidden in the middle of the floor.",
            "The southern part, with a [[Hyper Potion|marker:kanto:RocketHideout_B1F:item:6]] and two more Grunts, can only be reached by a second staircase from B2F.",
            "Take the stairs in the north down to B2F."
          ]
        },
        {
          "title": "Hideout B2F: first spin tiles",
          "zone": "MAP_ROCKET_HIDEOUT_B2F",
          "intro": "Arrow tiles make you slide until you hit a wall or a stop tile. Items lie behind them, but the way down does not need them.",
          "steps": [
            "To go straight on, walk down from the stairs, then left along the corridor, and up to the **next staircase in the north**.",
            "For the items, walk past that staircase to the left and step onto the **leftmost arrow of the top row**. You slide all the way to the northwest room with the [[Moon Stone|marker:kanto:RocketHideout_B2F:item:2]].",
            "[[TM12 Taunt|marker:kanto:RocketHideout_B2F:item:3]] lies just below it. An [[X Speed|marker:kanto:RocketHideout_B2F:item:1]] is in the north and a [[Super Potion|marker:kanto:RocketHideout_B2F:item:4]] on the western edge.",
            "Only one Grunt is on this floor. He has five Pokémon, all at Lv. 17."
          ]
        },
        {
          "title": "Hideout B3F: the long way round",
          "zone": "MAP_ROCKET_HIDEOUT_B3F",
          "intro": "Here you do have to ride the arrows to reach the stairs in the southeast.",
          "steps": [
            "For the [[Rare Candy|marker:kanto:RocketHideout_B3F:item:2]] in the center, go left along the north side, down to the open area and step down onto the first arrow. It carries you next to the room with the candy.",
            "[[TM21 Frustration|marker:kanto:RocketHideout_B3F:item:3]] lies in the east, close to a Grunt with two Machop. The [[BlackGlasses|marker:kanto:RocketHideout_B3F:item:4]] are in the south, near the stairs.",
            "A [[Nugget|marker:kanto:RocketHideout_B3F:hidden:0]] is hidden in the northwest corner."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Path to the B4F stairs",
              "text": "From the entrance go left along the north side, down, and left again until you reach the arrows on the west side. Step **left** onto the arrow, and you slide to the western wall. Go **down** onto the next arrow, then walk down the west side past the Grunt. Step **right** onto the arrow there, leave the stop tile to the left, and walk down to the bottom row. Follow it right, then go up to the stairs."
            }
          ]
        },
        {
          "title": "Hideout B4F: Lift Key",
          "zone": "MAP_ROCKET_HIDEOUT_B4F",
          "steps": [
            "The stairs lead to the western half of the floor. Beat the Grunt in the northwest (Koffing and Zubat Lv. 21), then **talk to him again**. He drops the [[Lift Key|marker:kanto:RocketHideout_B4F:item:3]].",
            "Pick up [[TM49 Snatch|marker:kanto:RocketHideout_B4F:item:6]] right below him and the [[Max Ether|marker:kanto:RocketHideout_B4F:item:7]] in the west.",
            "Go back up to B1F or B2F and use the **elevator** in the southeast to reach the other half of B4F."
          ]
        },
        {
          "title": "Hideout B4F: Giovanni",
          "zone": "MAP_ROCKET_HIDEOUT_B4F",
          "steps": [
            "A [[Calcium|marker:kanto:RocketHideout_B4F:item:8]] lies in the southwest corner of this half.",
            "Two Grunts guard the door (Ekans, Sandshrew and their evolutions at Lv. 23). Beat both to open it.",
            "Two balls are hidden in Giovanni's room: a [[Nest Ball|marker:kanto:RocketHideout_B4F:hidden:0]] and a [[Net Ball|marker:kanto:RocketHideout_B4F:hidden:1]].",
            "Beat [[Giovanni|marker:kanto:RocketHideout_B4F:trainer:0]] and pick up the [[Silph Scope|marker:kanto:RocketHideout_B4F:item:1]] he leaves behind. Take the elevator back up."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Boss Giovanni",
              "text": "**Onix Lv. 25**, **Rhyhorn Lv. 24** and **Kangaskhan Lv. 29**. Water and Grass moves do four times the damage to Onix and Rhyhorn. Kangaskhan is the real opponent: put it to sleep, lower its Attack, or use a Fighting type such as Machop. A Ghost type cannot be hit by its Normal moves."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ROCKET_HIDEOUT_B4F",
          "name": "Giovanni"
        }
      ],
      "recommended": [
        {
          "species": "Vaporeon",
          "why": "Water Stone on Eevee, then teach TM03 Water Pulse. It knows no Water move of its own at Lv. 25."
        },
        {
          "species": "Gloom",
          "why": "FireRed only, evolve Oddish at Lv. 21. TM19 Giga Drain hits Onix and Rhyhorn for four times the damage."
        },
        {
          "species": "Weepinbell",
          "why": "LeafGreen only, evolve Bellsprout at Lv. 21. Vine Whip and Sleep Powder handle Giovanni's first two Pokémon."
        },
        {
          "species": "Machop",
          "why": "Rock Tunnel. Fighting moves are super effective against all three of Giovanni's Pokémon."
        }
      ],
      "unlocks": [
        "Silph Scope",
        "Lift Key"
      ]
    },
    {
      "id": "f14",
      "title": "Pokémon Tower",
      "summary": "Identify the ghosts of Pokémon Tower with the Silph Scope, calm the spirit on 6F and free Mr. Fuji.",
      "areas": [
        "MAP_LAVENDER_TOWN",
        "MAP_POKEMON_TOWER_1F",
        "MAP_POKEMON_TOWER_2F",
        "MAP_POKEMON_TOWER_3F",
        "MAP_POKEMON_TOWER_4F",
        "MAP_POKEMON_TOWER_5F",
        "MAP_POKEMON_TOWER_6F",
        "MAP_POKEMON_TOWER_7F"
      ],
      "levelCap": 26,
      "sections": [
        {
          "title": "Back to Lavender Town",
          "zone": "MAP_LAVENDER_TOWN",
          "steps": [
            "Walk back over Routes 7 and 8. With the Tea you can cut straight through Saffron City.",
            "Heal in **Lavender Town** and enter [[Pokémon Tower|marker:kanto:LavenderTown:warp:0]] in the northeast.",
            "Buy **Awakenings** and a few **Super Repels** if you do not want to fight every Gastly."
          ]
        },
        {
          "title": "2F: your rival",
          "zone": "MAP_POKEMON_TOWER_2F",
          "steps": [
            "Your [[rival|marker:kanto:PokemonTower_2F:story:0:2]] stands on 2F and wants to battle.",
            "Go back down to heal, then climb to 3F."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival in Pokémon Tower",
              "text": "**Pidgeotto Lv. 25**, **Kadabra Lv. 20**, his **starter Lv. 25** and two more that depend on your choice. With Bulbasaur you face Exeggcute Lv. 23 and Gyarados Lv. 22, with Squirtle Gyarados Lv. 23 and Growlithe Lv. 22, with Charmander Growlithe Lv. 23 and Exeggcute Lv. 22. An Electric type beats Pidgeotto and Gyarados, and any solid physical attacker takes out Kadabra."
            }
          ]
        },
        {
          "title": "3F to 5F",
          "zone": "MAP_POKEMON_TOWER_3F",
          "intro": "Wild ghosts appear from 3F up. With the Silph Scope you can see, fight and catch them.",
          "steps": [
            "**Gastly** (about 90%), **Cubone** (9%) and a few **Haunter** live here.",
            "On **3F**, beat three Channelers and take the [[Escape Rope|marker:kanto:PokemonTower_3F:item:3]] in the north.",
            "On **4F**, collect an [[Elixir|marker:kanto:PokemonTower_4F:item:3]], an [[Awakening|marker:kanto:PokemonTower_4F:item:4]] and a [[Great Ball|marker:kanto:PokemonTower_4F:item:5]].",
            "On **5F**, step onto the glowing **purified zone** in the middle. It heals your party completely, as often as you like.",
            "Also on 5F: a [[Nugget|marker:kanto:PokemonTower_5F:item:5]] in the southwest, the [[Cleanse Tag|marker:kanto:PokemonTower_5F:item:6]] next to the purified zone and a hidden [[Big Mushroom|marker:kanto:PokemonTower_5F:hidden:0]] in the northwest."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "What works on ghosts",
              "text": "**Normal and Fighting moves do nothing** to Gastly and Haunter. **Psychic**, **Ghost** and **Dark** moves such as Bite are super effective. Ground moves miss because of Levitate."
            },
            {
              "kind": "tip",
              "label": "Train at the purified zone",
              "text": "Free healing next to wild Pokémon and four Channelers makes 5F the best training spot so far."
            }
          ]
        },
        {
          "title": "6F: the restless spirit",
          "zone": "MAP_POKEMON_TOWER_6F",
          "steps": [
            "Beat the three Channelers, and take the [[Rare Candy|marker:kanto:PokemonTower_6F:item:3]] in the southwest and the [[X Accuracy|marker:kanto:PokemonTower_6F:item:4]] in the south.",
            "When you walk to the stairs, a ghost blocks the way. The Silph Scope shows that it is **Marowak**, the mother of an orphaned Cubone.",
            "Defeat it to calm the spirit. You cannot catch it, and a Poké Doll does not work as a shortcut in these games."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Ghost of Marowak",
              "text": "One **Marowak Lv. 30**, a Ground type. Use Water, Grass or Ice moves. Electric moves have no effect."
            }
          ]
        },
        {
          "title": "7F: Mr. Fuji",
          "zone": "MAP_POKEMON_TOWER_7F",
          "steps": [
            "Three Rocket Grunts block the way one after another: [[Zubat, Zubat and Golbat|marker:kanto:PokemonTower_7F:trainer:1]] at Lv. 25, [[Koffing and Drowzee|marker:kanto:PokemonTower_7F:trainer:2]] at Lv. 26, and [[two Zubat, Rattata and Raticate|marker:kanto:PokemonTower_7F:trainer:3]] at Lv. 23. An Electric or Psychic type handles most of them.",
            "Talk to **Mr. Fuji**. He takes you back to his house in Lavender Town.",
            "There he gives you the [[Poké Flute|marker:kanto:LavenderTown_VolunteerPokemonHouse:item:0]], which wakes sleeping Pokémon.",
            "A [[Soothe Bell|marker:kanto:PokemonTower_7F:hidden:0]] is hidden on 7F where Mr. Fuji stood, so climb up again if you want it."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_TOWER_2F",
          "name": "Rival (Story Event)"
        },
        {
          "map": "MAP_POKEMON_TOWER_7F",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Gastly",
          "why": "Pokémon Tower 3F to 7F. Hypnosis and Night Shade. Evolves into Haunter at Lv. 25."
        },
        {
          "species": "Cubone",
          "why": "Pokémon Tower 3F to 7F, 9 to 10%. Learns Bonemerang at Lv. 25."
        },
        {
          "species": "Kadabra",
          "why": "From Abra. Psychic moves beat both the ghosts and the Rocket Grunts' Poison types."
        }
      ],
      "unlocks": [
        "Poké Flute"
      ]
    },
    {
      "id": "f15",
      "title": "Cycling Road & Silence Bridge",
      "summary": "Wake the two sleeping Snorlax, get HM02 Fly and the Super Rod, and travel south to Fuchsia City by Cycling Road or along the coast.",
      "areas": [
        "MAP_ROUTE16",
        "MAP_ROUTE17",
        "MAP_ROUTE18",
        "MAP_ROUTE11",
        "MAP_ROUTE12",
        "MAP_ROUTE13",
        "MAP_ROUTE14",
        "MAP_ROUTE15"
      ],
      "levelCap": 34,
      "sections": [
        {
          "title": "Route 16: Snorlax and HM02 Fly",
          "zone": "MAP_ROUTE16",
          "intro": "Two ways lead to Fuchsia City. The western one starts at Celadon City and is quick with a Bicycle.",
          "steps": [
            "Go west from Celadon City. **Save**, walk up to the sleeping [[Snorlax|marker:kanto:Route16:legend:9]] and use the **Poké Flute**.",
            "Stand where it slept and press A for the hidden [[Leftovers|marker:kanto:Route16:hidden:2]].",
            "Cut the small tree and take the **upper** passage through the gate. In the house behind it, a girl gives you [[HM02 Fly|marker:kanto:Route16_House:item:0]].",
            "Upstairs in the gate, Professor Oak's aide gives you the [[Amulet Coin|marker:kanto:Route16_NorthEntrance_2F:item:2]] if you have caught **40 kinds** of Pokémon."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Snorlax Lv. 30",
              "text": "It has a huge amount of HP and heals itself with sleep. Lower its HP slowly, put it to sleep or paralyze it, and throw Great Balls. Fighting moves are the fastest way to weaken it."
            },
            {
              "kind": "missable",
              "label": "Only two Snorlax",
              "text": "If you defeat a Snorlax or run away, it returns to the mountains for good. Save before each battle and catch at least one of the two."
            }
          ]
        },
        {
          "title": "Cycling Road: Routes 17 and 18",
          "zone": "MAP_ROUTE17",
          "intro": "You need the Bicycle to pass the gate. The road goes downhill, so you roll south on your own.",
          "steps": [
            "Ten Bikers and Cue Balls wait on Route 17 with Pokémon from Lv. 25 to 33. Most use Koffing, Grimer, Machop and Mankey, so a Psychic type does well.",
            "Five strong items are hidden on the road: a [[Rare Candy|marker:kanto:Route17:hidden:6]], a [[Full Restore|marker:kanto:Route17:hidden:7]], a [[PP Up|marker:kanto:Route17:hidden:8]], a [[Max Revive|marker:kanto:Route17:hidden:9]] and a [[Max Elixir|marker:kanto:Route17:hidden:10]]. Hold up or B to slow down while you look for them.",
            "**Doduo** (35%) and **Fearow** live in the grass.",
            "On [[Route 18|zone:MAP_ROUTE18]], three Bird Keepers use Lv. 26 to 34 Pokémon. Upstairs in the gate, a man trades [[Lickitung|marker:kanto:Route18_EastEntrance_2F:trade:0]] for a Golduck (FireRed) or a Slowbro (LeafGreen).",
            "Go east through the gate into **Fuchsia City**."
          ]
        },
        {
          "title": "Route 12: Silence Bridge",
          "zone": "MAP_ROUTE12",
          "intro": "The eastern way starts south of Lavender Town. It is longer, but it has many trainers and the Super Rod.",
          "steps": [
            "Upstairs in the northern gate, a little girl gives you [[TM27 Return|marker:kanto:Route12_NorthEntrance_2F:item:0]].",
            "Follow the piers south past four Fishermen. **Save**, then wake the second [[Snorlax|marker:kanto:Route12:legend:4]]. Another [[Leftovers|marker:kanto:Route12:hidden:3]] is hidden under it.",
            "In the house further south, the Fishing Guru's brother gives you the [[Super Rod|marker:kanto:Route12_FishingHouse:item:0]]. If you show him a very large Magikarp, he gives you a [[Net Ball|marker:kanto:Route12_FishingHouse:item:0:1]].",
            "Cut the trees in the south for an [[Iron|marker:kanto:Route12:item:10]] and a hidden [[Rare Candy|marker:kanto:Route12:hidden:4]]. A [[Hyper Potion|marker:kanto:Route12:hidden:2]] is hidden on the pier north of Snorlax.",
            "[[TM48 Skill Swap|marker:kanto:Route12:item:9]] lies on a small island in the north. It needs Surf."
          ]
        },
        {
          "title": "Routes 13 to 15",
          "zone": "MAP_ROUTE13",
          "intro": "These three routes run west to Fuchsia City. They hold more than thirty trainers, which makes them the best training ground before the next Gym.",
          "steps": [
            "**Route 13** is a maze of fences with ten trainers. A [[PP Up|marker:kanto:Route13:hidden:3]] is hidden in the southwest.",
            "**Route 14** has twelve trainers, most of them Bird Keepers and Bikers. A [[Zinc|marker:kanto:Route14:hidden:1]] and a [[Pinap Berry|marker:kanto:Route14:hidden:2]] are hidden there.",
            "**Route 15** has another twelve. Cut the tree on the upper path for [[TM18 Rain Dance|marker:kanto:Route15:item:10]] in the northwest.",
            "Upstairs in the gate of Route 15, Professor Oak's aide gives you the [[Exp. Share|marker:kanto:Route15_WestEntrance_2F:item:0]] if you have caught **50 kinds** of Pokémon.",
            "**Venonat** (30%) is common, and **Ditto** appears on Routes 13 to 15, most often on Route 14 (15%)."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Use Fly",
              "text": "Fly takes you to any town you have visited, but only outdoors. Teach it to a Pidgeotto, Fearow or Doduo right away."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Snorlax",
          "why": "Routes 12 and 16, Lv. 30. Enormous HP and Special Defense, and Body Slam at Lv. 33."
        },
        {
          "species": "Venonat",
          "why": "Routes 12 to 15. Evolves into Venomoth at Lv. 31 with Psybeam and Sleep Powder."
        },
        {
          "species": "Doduo",
          "why": "Routes 16 to 18. A fast Flying type with Tri Attack (Lv. 21) and Drill Peck (Lv. 37)."
        },
        {
          "species": "Gyarados",
          "why": "Evolve Magikarp at Lv. 20, or use the Super Rod on Routes 11 to 13. Intimidate and a high Attack."
        }
      ],
      "unlocks": [
        "HM02 Fly",
        "Super Rod",
        "Fuchsia City"
      ]
    },
    {
      "id": "f16",
      "title": "Fuchsia City & the Safari Zone",
      "summary": "Explore the Safari Zone for HM03 Surf and the Gold Teeth, then trade the teeth for HM04 Strength.",
      "areas": [
        "MAP_FUCHSIA_CITY",
        "MAP_SAFARI_ZONE_CENTER",
        "MAP_SAFARI_ZONE_EAST",
        "MAP_SAFARI_ZONE_NORTH",
        "MAP_SAFARI_ZONE_WEST"
      ],
      "levelCap": 35,
      "sections": [
        {
          "title": "Fuchsia City",
          "zone": "MAP_FUCHSIA_CITY",
          "intro": "A city with a small zoo, the Gym in the southwest and the Safari Zone in the north.",
          "steps": [
            "Heal in the south and check the [[Poké Mart|marker:kanto:FuchsiaCity:martwarp:2]] in the west. It sells **Ultra Balls** (₽1200), **Full Heals** (₽600) and **Max Repels** (₽700).",
            "In the house in the southeast corner, the Fishing Guru's other brother gives you the [[Good Rod|marker:kanto:FuchsiaCity_House2:item:0]]. Leave by his back door to find a hidden [[Max Revive|marker:kanto:FuchsiaCity:hidden:11]].",
            "The [[Move Deleter|marker:kanto:FuchsiaCity_House3:service:0]] lives next to the Pokémon Center. He can remove HM moves.",
            "In the northwest, by the Kangaskhan pen, a Move Tutor teaches [[Substitute|marker:kanto:FuchsiaCity:tutor:14]] once.",
            "The **Warden** in the southeast mumbles without his teeth, so you cannot understand him yet."
          ]
        },
        {
          "title": "Safari Zone: how it works",
          "zone": "MAP_SAFARI_ZONE_CENTER",
          "intro": "Entry at the [[gate|marker:kanto:FuchsiaCity:warp:0]] costs ₽500. You get 30 Safari Balls and 600 steps. You cannot use your own Pokémon.",
          "steps": [
            "Throw a **Rock** to make a Pokémon easier to catch but more likely to run, or **Bait** to keep it there longer while it gets harder to catch.",
            "Walk to the exit in the **east** of the Center area. The [[Nugget|marker:kanto:SafariZone_Center:item:0]] and a hidden [[Leaf Stone|marker:kanto:SafariZone_Center:hidden:2]] on the island in the middle need Surf."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Save your steps",
              "text": "The first visit should go straight to the Secret House. Do not stop to catch anything on this run. You can come back as often as you like."
            }
          ]
        },
        {
          "title": "East area",
          "zone": "MAP_SAFARI_ZONE_EAST",
          "steps": [
            "Go up through the grass to the exit in the **northwest**. On the way you can take a [[Max Potion|marker:kanto:SafariZone_East:item:0]].",
            "With steps to spare, turn off to the east for [[TM11 Sunny Day|marker:kanto:SafariZone_East:item:2]], a [[Leaf Stone|marker:kanto:SafariZone_East:item:3]] and a [[Full Restore|marker:kanto:SafariZone_East:item:1]]."
          ]
        },
        {
          "title": "North area",
          "zone": "MAP_SAFARI_ZONE_NORTH",
          "steps": [
            "Cross the area to the west. A [[Quick Claw|marker:kanto:SafariZone_North:item:2]] is in the middle, [[TM47 Steel Wing|marker:kanto:SafariZone_North:item:1]] and a [[Protein|marker:kanto:SafariZone_North:item:0]] are further north.",
            "Two exits lead south to the West area. Take the **far western** one for the Secret House. The other one leads to the lower part with the rest house."
          ]
        },
        {
          "title": "West area: Secret House",
          "zone": "MAP_SAFARI_ZONE_WEST",
          "steps": [
            "Pick up the [[Gold Teeth|marker:kanto:SafariZone_West:item:0]] close to the entrance and [[TM32 Double Team|marker:kanto:SafariZone_West:item:1]] to the west.",
            "A [[Revive|marker:kanto:SafariZone_West:hidden:4]] is hidden near the house in the northwest.",
            "Enter the **Secret House**. The attendant gives you [[HM03 Surf|marker:kanto:SafariZone_SecretHouse:item:0]] as the prize for reaching it.",
            "The lower part of this area has a [[Max Potion|marker:kanto:SafariZone_West:item:2]] and a [[Max Revive|marker:kanto:SafariZone_West:item:3]]."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Nothing is lost here",
              "text": "If your steps run out you are taken back to the gate, but you keep the Gold Teeth, HM03 and every item you picked up."
            }
          ]
        },
        {
          "title": "HM04 Strength",
          "zone": "MAP_FUCHSIA_CITY",
          "steps": [
            "Bring the Gold Teeth to the **Warden** in the southeast of Fuchsia City. He gives you [[HM04 Strength|marker:kanto:FuchsiaCity_WardensHouse:item:0]].",
            "The [[Rare Candy|marker:kanto:FuchsiaCity_WardensHouse:item:2]] in his house sits behind a boulder. Teach Strength to a Pokémon, push the boulder aside and take it. The Rainbow Badge already allows Strength.",
            "**Surf** still needs the Soul Badge before you can use it outside battle."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Rare Pokémon",
              "text": "**Scyther** (FireRed) and **Pinsir** (LeafGreen) appear in the Center (4%) and East (1%). **Chansey** is most common in the North (4%), **Kangaskhan** in the East (4%) and **Tauros** in the West (4%). With the Super Rod you can catch **Dratini** and, rarely, **Dragonair** in every pond."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Rhyhorn",
          "why": "Safari Zone, Center and North, 20%. A sturdy Rock/Ground attacker."
        },
        {
          "species": "Exeggcute",
          "why": "Safari Zone, 20% everywhere. Evolves into Exeggutor with the Leaf Stone you find here."
        },
        {
          "species": "Scyther",
          "why": "FireRed only, Safari Zone. Fast, with Slash at Lv. 31."
        },
        {
          "species": "Pinsir",
          "why": "LeafGreen only, Safari Zone. High Attack and Brick Break at Lv. 31."
        }
      ],
      "unlocks": [
        "HM03 Surf",
        "HM04 Strength",
        "Good Rod"
      ]
    },
    {
      "id": "f17",
      "title": "Fuchsia Gym: Koga",
      "summary": "Find your way around the invisible walls of Fuchsia Gym and beat Koga for the Soul Badge.",
      "areas": [
        "MAP_FUCHSIA_CITY_GYM",
        "MAP_FUCHSIA_CITY"
      ],
      "levelCap": 43,
      "sections": [
        {
          "title": "Preparing for Koga",
          "zone": "MAP_FUCHSIA_CITY",
          "steps": [
            "The jump from Erika to Koga is large. Train on Routes 12 to 15 or with the VS Seeker until your team is around Lv. 38 to 40.",
            "Buy **Antidotes** or **Full Heals** at the [[Poké Mart|marker:kanto:FuchsiaCity:martwarp:2]]. All of Koga's Pokémon can poison you badly.",
            "Enter the [[Gym|marker:kanto:FuchsiaCity:warp:4]] in the southwest of the city."
          ]
        },
        {
          "title": "Fuchsia Gym",
          "zone": "MAP_FUCHSIA_CITY_GYM",
          "intro": "You can see Koga from the entrance, but the room is full of invisible walls.",
          "steps": [
            "Six trainers stand between the walls. The four **Jugglers** use Drowzee, Hypno and Kadabra from Lv. 31 to 38, and the two **Tamers** use Arbok and Sandslash at Lv. 33 and 34.",
            "Dark and Ghost moves work on the Jugglers. Ground and Psychic moves work on Arbok.",
            "Challenge [[Leader Koga|marker:kanto:FuchsiaCity_Gym:trainer:6]] in the middle of the room.",
            "You receive the **Soul Badge** and **TM06 Toxic**. The Badge raises Defense a little and lets you use **Surf** outside battle."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Invisible walls",
              "text": "The walls are not fully invisible: look for **small dots** at their edges on the floor. Follow the outer side of the room around and feel your way inward. Walking into a wall costs nothing."
            },
            {
              "kind": "boss",
              "label": "Leader Koga",
              "text": "**Koffing Lv. 37**, **Muk Lv. 39**, **Koffing Lv. 37** and **Weezing Lv. 43**. **Psychic** moves hit all four for double damage. Koffing and Weezing have **Levitate**, so Ground moves only work on Muk. Both Koffing can use **Selfdestruct**: finish them quickly or switch in a Rock or Ghost type. Muk raises its evasion with Minimize, so moves that never miss, such as **Shock Wave** or **Aerial Ace**, are useful. Toxic gets worse every turn. Switch out or use a Full Heal."
            }
          ]
        },
        {
          "title": "Where to go next",
          "zone": "MAP_FUCHSIA_CITY",
          "steps": [
            "Fly to **Saffron City** or Celadon City. The Tea opens Saffron's gates if you have not used it yet.",
            "With Surf you can now also reach the places that were closed by water, such as [[TM48 Skill Swap|marker:kanto:Route12:item:9]] on Route 12 and the [[Softboiled tutor|marker:kanto:CeladonCity:tutor:6]] in Celadon City."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_FUCHSIA_CITY_GYM",
          "name": "Koga"
        }
      ],
      "recommended": [
        {
          "species": "Kadabra",
          "why": "From Abra (Routes 24 and 25). Psychic at Lv. 36 beats Koga's whole team."
        },
        {
          "species": "Hypno",
          "why": "Evolve a Drowzee from Route 11 at Lv. 26. A bulky Psychic type."
        },
        {
          "species": "Exeggcute",
          "why": "Safari Zone. Use a Leaf Stone for a stronger Exeggutor."
        },
        {
          "species": "Dugtrio",
          "why": "Diglett's Cave. Only for Muk: its Ground moves do nothing to Koffing and Weezing."
        }
      ],
      "unlocks": [
        "Soul Badge",
        "TM06 Toxic",
        "Surf outside battle"
      ]
    },
    {
      "id": "f18",
      "title": "Saffron City & Silph Co.",
      "summary": "Enter Saffron City, find the Card Key inside Silph Co. and drive Giovanni out to earn a Lapras and the Master Ball.",
      "areas": [
        "MAP_SAFFRON_CITY",
        "MAP_SILPH_CO_1F",
        "MAP_SILPH_CO_2F",
        "MAP_SILPH_CO_3F",
        "MAP_SILPH_CO_4F",
        "MAP_SILPH_CO_5F",
        "MAP_SILPH_CO_6F",
        "MAP_SILPH_CO_7F",
        "MAP_SILPH_CO_8F",
        "MAP_SILPH_CO_9F",
        "MAP_SILPH_CO_10F",
        "MAP_SILPH_CO_11F"
      ],
      "levelCap": 41,
      "sections": [
        {
          "title": "Saffron City under occupation",
          "zone": "MAP_SAFFRON_CITY",
          "intro": "Show the Tea to a gate guard and all four gates stay open. Team Rocket stands in front of most doors in the city.",
          "steps": [
            "Heal in the southwest and stock up at the [[Poké Mart|marker:kanto:SaffronCity:martwarp:5]] east of the center. It has **Hyper Potions**, **Revives** and **Full Heals**.",
            "[[Mr. Psychic|marker:kanto:SaffronCity_MrPsychicsHouse:item:0]] in the southeastern part of the city gives you **TM29 Psychic**.",
            "The Grunt guarding [[Silph Co.|marker:kanto:SaffronCity:warp:0]] has fallen asleep since you freed Mr. Fuji. Walk past him.",
            "The [[Gym|marker:kanto:SaffronCity:warp:3]] is still blocked. The [[Fighting Dojo|marker:kanto:SaffronCity:warp:2]] next to it is already open."
          ]
        },
        {
          "title": "Card Key first: 5F",
          "zone": "MAP_SILPH_CO_5F",
          "intro": "Silph Co. has eleven floors, warp pads and locked doors. One Card Key opens every door, so get it before anything else.",
          "steps": [
            "Take the **elevator** in the lobby or the stairs up to **5F**.",
            "Walk to the eastern wall, past a Grunt with an Arbok, then follow it south and turn west along the bottom. The [[Card Key|marker:kanto:SilphCo_5F:item:7]] lies in the southern hallway.",
            "**Juggler Dalton** and the Grunt with a Lv. 33 Hypno are also on this floor. A [[PP Up|marker:kanto:SilphCo_5F:hidden:16]] is hidden in the east and an [[Elixir|marker:kanto:SilphCo_5F:hidden:0]] in the south.",
            "With the key, open the room in the west for a [[Protein|marker:kanto:SilphCo_5F:item:5]]."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "How warp pads work",
              "text": "Every pad links to exactly one other pad and works both ways. If you land somewhere you do not want to be, step off and on again to return. The elevator stops on every floor."
            }
          ]
        },
        {
          "title": "Sweep the lower floors",
          "zone": "MAP_SILPH_CO_2F",
          "steps": [
            "**2F**: a woman in the northwest room teaches [[Thunder Wave|marker:kanto:SilphCo_2F:tutor:4]] once. Reach her with the Card Key or from the pad in the northeast of 3F. An [[Ultra Ball|marker:kanto:SilphCo_2F:hidden:8]] is hidden in the south.",
            "**3F**: a [[Hyper Potion|marker:kanto:SilphCo_3F:item:3]] lies in the west room, and a [[Protein|marker:kanto:SilphCo_3F:hidden:8]] is hidden in the southeast.",
            "**4F**: take [[TM41 Torment|marker:kanto:SilphCo_4F:item:7]] in the southeast. The west room holds a [[Max Revive|marker:kanto:SilphCo_4F:item:4]], an [[Escape Rope|marker:kanto:SilphCo_4F:item:5]] and a [[Full Heal|marker:kanto:SilphCo_4F:item:6]]. An [[Iron|marker:kanto:SilphCo_4F:hidden:8]] is hidden in the southeast.",
            "**5F again**: [[TM01 Focus Punch|marker:kanto:SilphCo_5F:item:6]] is in the small southwest room. Use the pad in the southwest of 3F to get in."
          ]
        },
        {
          "title": "The upper floors",
          "zone": "MAP_SILPH_CO_7F",
          "steps": [
            "**6F**: the southwest room has an [[HP Up|marker:kanto:SilphCo_6F:item:7]] and an [[X Special|marker:kanto:SilphCo_6F:item:8]]. A [[Carbos|marker:kanto:SilphCo_6F:hidden:4]] is hidden in the west.",
            "**7F**: [[TM08 Bulk Up|marker:kanto:SilphCo_7F:item:10]] is behind a door in the east, a [[Calcium|marker:kanto:SilphCo_7F:item:9]] in the southwest. A [[Zinc|marker:kanto:SilphCo_7F:hidden:12]] is hidden in the east.",
            "**8F**: take the [[Iron|marker:kanto:SilphCo_8F:item:4]] in the east. A [[Nugget|marker:kanto:SilphCo_8F:hidden:4]] is hidden near it.",
            "**9F**: the woman in the southwest room lets you rest and **heals your party** for free. A [[Max Potion|marker:kanto:SilphCo_9F:hidden:0]] and a [[Calcium|marker:kanto:SilphCo_9F:hidden:17]] are hidden on this floor.",
            "**10F**: [[Carbos|marker:kanto:SilphCo_10F:item:3]], [[Ultra Ball|marker:kanto:SilphCo_10F:item:4]] and [[Rare Candy|marker:kanto:SilphCo_10F:item:5]] lie together in the southwest. An [[HP Up|marker:kanto:SilphCo_10F:hidden:4]] is hidden in the middle.",
            "**11F**: the stairs only lead to the eastern part with a [[Zinc|marker:kanto:SilphCo_11F:item:4]]. Giovanni is on the other side."
          ]
        },
        {
          "title": "Your rival and Lapras",
          "zone": "MAP_SILPH_CO_7F",
          "steps": [
            "Heal on 9F and **save**.",
            "Go to **3F**, open the room in the middle and step on its warp pad. It leads to the closed northwest room of 7F, where your [[rival|marker:kanto:SilphCo_7F:story:0:0]] is waiting.",
            "After the battle, talk to the employee in the same room. He gives you a [[Lapras|marker:kanto:SilphCo_7F:legend:1]] at Lv. 25. Keep a free party slot if you want to use it at once."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival at Silph Co.",
              "text": "**Pidgeot Lv. 37**, **Alakazam Lv. 35**, his **starter Lv. 40** and two of Exeggcute, Gyarados and Growlithe between Lv. 35 and 38. Hit Alakazam with strong physical moves before it attacks. An Electric type covers Pidgeot and Gyarados. Go back to 9F afterwards to heal."
            }
          ]
        },
        {
          "title": "11F: Giovanni",
          "zone": "MAP_SILPH_CO_11F",
          "steps": [
            "Take the **southern** pad in the rival's room. It leads straight to the western half of 11F.",
            "Beat the Grunt (Cubone, Drowzee, Marowak Lv. 32) and walk up to [[Giovanni|marker:kanto:SilphCo_11F:story:0:0]].",
            "Talk to the **Silph president** for the [[Master Ball|marker:kanto:SilphCo_11F:item:0]]. A [[Revive|marker:kanto:SilphCo_11F:hidden:4]] is hidden in the south of the office."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Boss Giovanni",
              "text": "**Nidorino Lv. 37**, **Kangaskhan Lv. 35**, **Rhyhorn Lv. 37** and **Nidoqueen Lv. 41**. Water, Ice, Ground and Psychic moves beat Nidoqueen. Water or Grass finishes Rhyhorn, and Psychic or Ground handles Nidorino. **Surf** on your new Lapras covers most of his team."
            },
            {
              "kind": "warn",
              "label": "Master Ball",
              "text": "You get only one. It catches any wild Pokémon without fail, so do not waste it on a common one."
            }
          ]
        },
        {
          "title": "Saffron City is free",
          "zone": "MAP_SAFFRON_CITY",
          "steps": [
            "The Grunts are gone. In the house in the north, **Copycat** teaches [[Mimic|marker:kanto:SaffronCity_CopycatsHouse_2F:tutor:3]] once if you bring a **Poké Doll** from the Celadon Department Store. A [[Nugget|marker:kanto:SaffronCity_CopycatsHouse_2F:hidden:2]] is hidden on 2F of the same house.",
            "The Trainer Fan Club, the Fighting Dojo and the Gym are the next stops."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_SILPH_CO_7F",
          "name": "Rival (Story Event)"
        },
        {
          "map": "MAP_SILPH_CO_11F",
          "name": "Giovanni"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Gift on 7F. Body Slam and Confuse Ray at once, Ice Beam at Lv. 31, and it learns Surf and Strength."
        },
        {
          "species": "Kadabra",
          "why": "From Abra (Routes 24 and 25). Psychic moves beat the many Poison types here, and Giovanni's Nidorino and Nidoqueen."
        },
        {
          "species": "Dugtrio",
          "why": "Diglett's Cave. Ground moves hit Nidorino, Rhyhorn and Nidoqueen for double damage or more."
        }
      ],
      "unlocks": [
        "Saffron City",
        "TM29 Psychic",
        "Lapras",
        "Master Ball"
      ]
    },
    {
      "id": "f19",
      "title": "Saffron Gym: Sabrina & the Fighting Dojo",
      "summary": "Choose a Fighting type at the Fighting Dojo, then find the way through the warp pads of Saffron Gym and beat Sabrina.",
      "areas": [
        "MAP_SAFFRON_CITY_DOJO",
        "MAP_SAFFRON_CITY_GYM",
        "MAP_SAFFRON_CITY"
      ],
      "levelCap": 43,
      "sections": [
        {
          "title": "Fighting Dojo",
          "zone": "MAP_SAFFRON_CITY_DOJO",
          "intro": "The building left of the Gym was once the city's official Gym. Only Fighting types are used here.",
          "steps": [
            "Four Black Belts use Machop, Machoke, Mankey and Primeape from Lv. 31 to 36. Flying and Psychic moves win quickly.",
            "Beat the master, [[Black Belt Koichi|marker:kanto:SaffronCity_Dojo:trainer:4]].",
            "Two Poké Balls lie at the back. Choose [[Hitmonlee|marker:kanto:SaffronCity_Dojo:legend:5]] or [[Hitmonchan|marker:kanto:SaffronCity_Dojo:legend:6]], both at Lv. 25."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Black Belt Koichi",
              "text": "**Hitmonlee Lv. 37** and **Hitmonchan Lv. 37**. Both have good Special Defense but low HP and Defense, so physical Flying moves such as Drill Peck or Fly work best. A Ghost type is immune to their Fighting moves."
            },
            {
              "kind": "missable",
              "label": "You can only take one",
              "text": "The other Poké Ball stays closed. **Hitmonlee** has more Attack and Speed, **Hitmonchan** has more Defense and learns the elemental punches. You can breed the other one's pre-evolution much later."
            }
          ]
        },
        {
          "title": "Saffron Gym: the warp maze",
          "zone": "MAP_SAFFRON_CITY_GYM",
          "intro": "The Gym consists of nine small rooms linked only by warp pads. Sabrina stands in the middle one.",
          "steps": [
            "Four Psychics and three Channelers wait in the side rooms (Lv. 31 to 38). They are optional, but the experience helps.",
            "Ghost and Dark moves hit almost everything here. Bring **Awakenings** and **Full Heals**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The shortest way to Sabrina",
              "text": "From the entrance step on the only pad. In the next room take the **upper left** pad, then the **lower left** pad, and then the **lower left** pad again. You arrive next to Sabrina without fighting anyone."
            }
          ]
        },
        {
          "title": "Leader Sabrina",
          "zone": "MAP_SAFFRON_CITY_GYM",
          "steps": [
            "Heal first: the pad beside her leads back out the same way.",
            "Challenge [[Leader Sabrina|marker:kanto:SaffronCity_Gym:trainer:6]].",
            "You receive the **Marsh Badge** and **TM04 Calm Mind**. Traded Pokémon up to Lv. 70 now obey you, and you may use **Rock Smash** outside battle once you own the HM."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Sabrina",
              "text": "**Kadabra Lv. 38**, **Mr. Mime Lv. 37**, **Venomoth Lv. 38** and **Alakazam Lv. 43**. All four can boost themselves with Calm Mind or attack with Psybeam or Psychic. They have very low Defense, so hit them with strong **physical** moves: Body Slam, Fly, Slash, or Shadow Ball, which is physical in these games. **Fire and Flying** beat Venomoth. Alakazam heals with Recover, so try to knock it out in one or two hits. Do not bring Poison or Fighting types."
            },
            {
              "kind": "tip",
              "label": "Shadow Ball",
              "text": "**TM30 Shadow Ball** costs 4500 coins at the Celadon Game Corner. On a Snorlax it beats every Pokémon of Sabrina's team."
            }
          ]
        },
        {
          "title": "Before you go to sea",
          "zone": "MAP_SAFFRON_CITY",
          "steps": [
            "You need **Surf** (HM03) and **Strength** (HM04) for the route to Cinnabar Island. Both HMs come from [[Fuchsia City|marker:kanto:FuchsiaCity_WardensHouse:item:0]]."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_SAFFRON_CITY_DOJO",
          "name": "Black Belt Koichi"
        },
        {
          "map": "MAP_SAFFRON_CITY_GYM",
          "name": "Sabrina"
        }
      ],
      "recommended": [
        {
          "species": "Snorlax",
          "why": "Routes 12 and 16. High Special Defense, plus Body Slam at Lv. 33 or TM30 Shadow Ball."
        },
        {
          "species": "Jolteon",
          "why": "Thunder Stone on Eevee. Faster than all but Alakazam, with Pin Missile at Lv. 36."
        },
        {
          "species": "Scyther",
          "why": "FireRed only, Safari Zone. Slash and Wing Attack break through her low Defense."
        },
        {
          "species": "Pinsir",
          "why": "LeafGreen only, Safari Zone. One of the highest Attack stats you can have at this point."
        }
      ],
      "unlocks": [
        "Marsh Badge",
        "TM04 Calm Mind",
        "Hitmonlee or Hitmonchan"
      ]
    },
    {
      "id": "f20",
      "title": "Sea Routes & Seafoam Islands",
      "summary": "Surf from Fuchsia City to Cinnabar Island, solve the boulder puzzle of the Seafoam Islands and meet Articuno.",
      "areas": [
        "MAP_ROUTE19",
        "MAP_ROUTE20",
        "MAP_SEAFOAM_ISLANDS_1F",
        "MAP_SEAFOAM_ISLANDS_B1F",
        "MAP_SEAFOAM_ISLANDS_B2F",
        "MAP_SEAFOAM_ISLANDS_B3F",
        "MAP_SEAFOAM_ISLANDS_B4F",
        "MAP_ROUTE21_NORTH",
        "MAP_ROUTE21_SOUTH"
      ],
      "levelCap": 37,
      "sections": [
        {
          "title": "Route 19",
          "zone": "MAP_ROUTE19",
          "intro": "The beach south of Fuchsia City is the start of a long water route. You need Surf and the Soul Badge.",
          "steps": [
            "Bring Strength, Ultra Balls, Super Repels and Hyper Potions. There is no Pokémon Center until Cinnabar Island.",
            "Twelve Swimmers use Water types from Lv. 27 to 30, among them the double battle against **Lia and Luc**. An Electric or Grass type earns a lot of experience here.",
            "**Tentacool** appear in the water. With the Super Rod you can fish for **Horsea**, **Krabby** and **Gyarados**."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "The quick way",
              "text": "If you only want to reach Cinnabar Island, fly to **Pallet Town** and surf south along [[Route 21|zone:MAP_ROUTE21_NORTH]]. It has no puzzle, and the grass there is the only place with wild [[Tangela|dex:Tangela]]."
            }
          ]
        },
        {
          "title": "Route 20, east side",
          "zone": "MAP_ROUTE20",
          "steps": [
            "Surf west past more Swimmers to the [[Seafoam Islands|marker:kanto:Route20:warp:0]]. The sea is blocked here, so the way on leads through the cave.",
            "**Swimmer Tiffany** (Seaking Lv. 35) and **Swimmer Dean** (Staryu Lv. 35, on the west side) are the strongest trainers of the route."
          ]
        },
        {
          "title": "Seafoam Islands 1F to B2F",
          "zone": "MAP_SEAFOAM_ISLANDS_1F",
          "intro": "Two boulders on 1F must fall all the way down to B3F to stop the current there. Strong moves against Water types help in every room.",
          "steps": [
            "Pick up the [[Ice Heal|marker:kanto:SeafoamIslands_1F:item:2]] on the rocky ledge in the west.",
            "**Left boulder**: push it one step left, then up into the hole.",
            "**Right boulder**: push it left along the eastern ledge, then up into its hole.",
            "On **B1F**, take the [[Revive|marker:kanto:SeafoamIslands_B1F:item:3]] in the middle. Push the left boulder one step down, one step right and up into the next hole. For the right one, push it down once, left twice and up. To reach it, jump into the hole on 1F after it.",
            "On **B2F**, push the left boulder right, and the right boulder left, into the last two holes. The [[Big Pearl|marker:kanto:SeafoamIslands_B2F:item:2]] lies in the middle of this floor.",
            "The [[Water Stone|marker:kanto:SeafoamIslands_B1F:item:2]] in the south of B1F is reached by the ladder in the south of B2F."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Without the boulders",
              "text": "If you drop down to B3F too early, the current carries you to B4F and you have to climb back up. Boulders that are stuck return to their place when you leave the floor."
            }
          ]
        },
        {
          "title": "B3F: the second pair",
          "zone": "MAP_SEAFOAM_ISLANDS_B3F",
          "steps": [
            "With both boulders in the water, the current is gone. Surf to the rocky ledge in the west. A [[Nugget|marker:kanto:SeafoamIslands_B3F:hidden:0]] is hidden there.",
            "Four boulders lie in the southwest. Two of them must fall to B4F."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Boulders on B3F",
              "text": "Push the **far left** boulder straight down into the left hole. Push the boulder beside the ladder **one step right**. In the alcove, push the right boulder **up** out of the way, then push the other one **one step down** and **three steps left**. Now push it down into the right hole."
            }
          ]
        },
        {
          "title": "B4F: Articuno",
          "zone": "MAP_SEAFOAM_ISLANDS_B4F",
          "steps": [
            "Jump down after the boulders. The water is calm now, so surf north to the small island in the northwest.",
            "**Save**, then face [[Articuno|marker:kanto:SeafoamIslands_B4F:legend:2]].",
            "An [[Ultra Ball|marker:kanto:SeafoamIslands_B4F:item:3]] lies on the rocky ledge in the south, and a [[Water Stone|marker:kanto:SeafoamIslands_B4F:hidden:0]] is hidden in the middle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Articuno Lv. 50",
              "text": "Ice/Flying type with Ice Beam, Agility and Mind Reader. Rock moves do four times the damage, so be careful not to defeat it. Put it to sleep or paralyze it, lower its HP to the red area and throw Ultra Balls. **Dewgong**, **Lapras** and other Water or Ice types resist Ice Beam."
            },
            {
              "kind": "missable",
              "label": "Only one try",
              "text": "If you knock Articuno out or run away, it does not come back. Save right in front of it."
            }
          ]
        },
        {
          "title": "Out to Cinnabar Island",
          "zone": "MAP_ROUTE20",
          "steps": [
            "Climb the ladder from B4F to B3F, surf to the eastern shore and take the ladders in the southeast up to 1F. That exit leads to the [[west side of Route 20|marker:kanto:Route20:warp:1]].",
            "A [[Stardust|marker:kanto:Route20:hidden:2]] is hidden on a small island in the northwest of the route.",
            "Surf on to **Cinnabar Island** and heal.",
            "If you use [[Route 21|zone:MAP_ROUTE21_NORTH]], look for the hidden [[Pearl|marker:kanto:Route21_North:hidden:0]] on the rocks in the southeast of its northern part. Ten more trainers wait on Route 21, with Pokémon up to Lv. 37."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Seel",
          "why": "Seafoam Islands. Evolves into Dewgong at Lv. 34, a sturdy Water/Ice type."
        },
        {
          "species": "Tangela",
          "why": "Route 21, the only wild Pokémon in the grass. A bulky Grass type for all the Water trainers."
        },
        {
          "species": "Slowpoke",
          "why": "LeafGreen only, Seafoam Islands. Evolves into Slowbro at Lv. 37."
        },
        {
          "species": "Psyduck",
          "why": "FireRed only, Seafoam Islands. Evolves into Golduck at Lv. 33."
        }
      ],
      "unlocks": [
        "Cinnabar Island"
      ]
    },
    {
      "id": "f21",
      "title": "Cinnabar Island & the Pokémon Mansion",
      "summary": "Bring your fossils back to life in the Pokémon Lab and find the Secret Key in the ruins of the Pokémon Mansion.",
      "areas": [
        "MAP_CINNABAR_ISLAND",
        "MAP_POKEMON_MANSION_1F",
        "MAP_POKEMON_MANSION_2F",
        "MAP_POKEMON_MANSION_3F",
        "MAP_POKEMON_MANSION_B1F"
      ],
      "levelCap": 38,
      "sections": [
        {
          "title": "Cinnabar Island",
          "zone": "MAP_CINNABAR_ISLAND",
          "intro": "A small volcanic island with a Pokémon Center, a Poké Mart, the Pokémon Lab, a locked Gym and a burned mansion.",
          "steps": [
            "Heal and buy **Full Heals**, **Hyper Potions** and **Max Repels** at the [[Poké Mart|marker:kanto:CinnabarIsland:martwarp:4]].",
            "In the last room of the **Pokémon Lab**, give your fossils to the [[scientist|marker:kanto:CinnabarIsland_PokemonLab_ExperimentRoom:service:1]]. Leave the building and come back to receive **Omanyte** (Helix Fossil) or **Kabuto** (Dome Fossil), and **Aerodactyl** (Old Amber), all at Lv. 5.",
            "The research room has a Move Tutor who teaches [[Metronome|marker:kanto:CinnabarIsland_PokemonLab_ResearchRoom:tutor:0]] once.",
            "Three trades are offered in the lab: [[Raichu for Electrode|marker:kanto:CinnabarIsland_PokemonLab_Lounge:trade:1]], [[Venonat for Tangela|marker:kanto:CinnabarIsland_PokemonLab_Lounge:trade:2]] and [[Ponyta for Seel|marker:kanto:CinnabarIsland_PokemonLab_ExperimentRoom:trade:0]].",
            "The [[Gym|marker:kanto:CinnabarIsland:warp:1]] is locked. Its key is somewhere in the [[Pokémon Mansion|marker:kanto:CinnabarIsland:warp:0]] in the northwest."
          ]
        },
        {
          "title": "Pokémon Mansion 1F",
          "zone": "MAP_POKEMON_MANSION_1F",
          "intro": "The mansion has three floors and a basement. Statues hide switches that open some gates and close others on **all floors at once**.",
          "steps": [
            "Wild Pokémon are between Lv. 26 and 38. **Growlithe** and **Weezing** live here in FireRed, **Vulpix** and **Muk** in LeafGreen.",
            "Walk north through the hall. The [[Escape Rope|marker:kanto:PokemonMansion_1F:item:2]] is in the north, and **Youngster Johnson** stands in the northwest.",
            "A [[Moon Stone|marker:kanto:PokemonMansion_1F:hidden:1]] is hidden behind the pillars in the west, and the [[Protein|marker:kanto:PokemonMansion_1F:item:3]] in the east is only reachable while the switch is pressed.",
            "Take the stairs in the west to 2F."
          ]
        },
        {
          "title": "2F and 3F",
          "zone": "MAP_POKEMON_MANSION_2F",
          "steps": [
            "The [[Calcium|marker:kanto:PokemonMansion_2F:item:1]] in the northeast and the [[Zinc|marker:kanto:PokemonMansion_2F:item:2]] in the middle can be reached without the switch.",
            "The small stairs next to where you arrive lead to a part of 3F with a [[Max Potion|marker:kanto:PokemonMansion_3F:item:2]] and **Burglar Simon** (Ninetales Lv. 38).",
            "The stairs in the north lead to another part of 3F with the [[Iron|marker:kanto:PokemonMansion_3F:item:3]].",
            "Before you jump, take the stairs in the east of 3F down to 2F for the [[HP Up|marker:kanto:PokemonMansion_2F:item:3]]. A [[Rare Candy|marker:kanto:PokemonMansion_3F:hidden:2]] is hidden in the east of 3F."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The way to the basement",
              "text": "On 2F, press the switch on the **statue in the west**, close to the stairs. The gate on the east side opens. Go east and take the stairs there up to **3F**. Pass **Scientist Braydon** and walk off the edge of the broken floor on the **left** side. You fall into a closed room on 1F.",
              "after": 3
            }
          ]
        },
        {
          "title": "B1F: the Secret Key",
          "zone": "MAP_POKEMON_MANSION_B1F",
          "steps": [
            "In the closed room on 1F, pick up the [[Carbos|marker:kanto:PokemonMansion_1F:item:1]] in the southeast, then take the stairs down to B1F.",
            "Press the statue in the **south** of the basement. Go east and north, then press the second statue in the **north**. Both must be pressed to open the way west.",
            "Take [[TM14 Blizzard|marker:kanto:PokemonMansion_B1F:item:3]] in the north, [[TM22 Solar Beam|marker:kanto:PokemonMansion_B1F:item:0]] in the west and the [[Full Restore|marker:kanto:PokemonMansion_B1F:item:4]] in the southwest. An [[Elixir|marker:kanto:PokemonMansion_B1F:hidden:3]] is hidden in the northeast.",
            "The [[Secret Key|marker:kanto:PokemonMansion_B1F:item:5]] lies in the study in the northwest.",
            "Use an **Escape Rope** or Dig to get out, or go back up and leave through the southeast door."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Ditto",
              "text": "**Ditto** appears on B1F (10%). It is useful for breeding later on."
            },
            {
              "kind": "tip",
              "label": "The diaries",
              "text": "Four journals in the mansion tell the story of a rare Pokémon and what the scientists did with it."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Omanyte",
          "why": "From the Helix Fossil. Rock/Water resists Fire, which helps in the next Gym once it is trained."
        },
        {
          "species": "Kabuto",
          "why": "From the Dome Fossil. The same types with a higher Attack."
        },
        {
          "species": "Aerodactyl",
          "why": "From the Old Amber. Very fast Rock/Flying type."
        },
        {
          "species": "Ditto",
          "why": "Pokémon Mansion B1F, or Routes 13 to 15."
        }
      ],
      "unlocks": [
        "Secret Key",
        "Revived fossil Pokémon"
      ]
    },
    {
      "id": "f22",
      "title": "Cinnabar Gym: Blaine",
      "summary": "Answer the quizzes of Cinnabar Gym, put out Blaine's flames for the Volcano Badge and meet Bill outside.",
      "areas": [
        "MAP_CINNABAR_ISLAND_GYM",
        "MAP_CINNABAR_ISLAND"
      ],
      "levelCap": 47,
      "sections": [
        {
          "title": "Cinnabar Gym",
          "zone": "MAP_CINNABAR_ISLAND_GYM",
          "intro": "The Secret Key opens the door. Six quiz machines block the way to Blaine, each next to a trainer.",
          "steps": [
            "A right answer opens the door without a fight. A wrong answer starts a battle, and the door opens when you win.",
            "The trainers use Fire types from Lv. 34 to 41. With a Water type it is worth fighting all seven for the experience."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Quiz answers",
              "text": "1. Caterpie evolves into Metapod: **Yes**. 2. There are nine certified Badges: **No**. 3. Poliwag evolves three times: **No**. 4. Electric moves are effective against Ground types: **No**. 5. Pokémon of the same kind and level are not identical: **Yes**. 6. TM28 contains Tombstony: **No**."
            }
          ]
        },
        {
          "title": "Leader Blaine",
          "zone": "MAP_CINNABAR_ISLAND_GYM",
          "steps": [
            "Heal, put a Water type first and challenge [[Leader Blaine|marker:kanto:CinnabarIsland_Gym:trainer:7]].",
            "You receive the **Volcano Badge** and **TM38 Fire Blast**. The Badge raises your Special stats a little and allows **Waterfall** outside battle, an HM you find later."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Blaine",
              "text": "**Growlithe Lv. 42**, **Ponyta Lv. 40**, **Rapidash Lv. 42** and **Arcanine Lv. 47**. All of them know **Fire Blast**, which is strong but often misses. **Surf** beats the whole team, and Ground and Rock moves work as well. Rapidash can avoid Ground moves with **Bounce**. Growlithe and Arcanine use Roar to force you to switch. Do not use Fire moves: they may trigger **Flash Fire** and make his attacks stronger."
            }
          ]
        },
        {
          "title": "Bill's invitation",
          "zone": "MAP_CINNABAR_ISLAND",
          "steps": [
            "Outside the Gym, **Bill** is waiting. He asks you to sail with him to **One Island** in the Sevii Islands.",
            "Say yes to go at once. If you say no, you find him in the Pokémon Center of Cinnabar Island when you are ready."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Prepare first",
              "text": "Buy Ultra Balls, Max Repels and Hyper Potions before you leave. The trainers on the islands are around your level, and a legendary Pokémon lives on the first one."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_CINNABAR_ISLAND_GYM",
          "name": "Blaine"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Gift at Silph Co. Surf and high HP. The easiest choice."
        },
        {
          "species": "Vaporeon",
          "why": "From Eevee with a Water Stone. Surf and even more HP."
        },
        {
          "species": "Rhydon",
          "why": "Evolve Rhyhorn at Lv. 42. Resists Fire and Normal and hits back with Ground and Rock moves."
        },
        {
          "species": "Dewgong",
          "why": "Evolve Seel at Lv. 34. Thick Fat halves Fire damage."
        }
      ],
      "unlocks": [
        "Volcano Badge",
        "TM38 Fire Blast",
        "Trip to the Sevii Islands"
      ]
    },
    {
      "id": "f23",
      "title": "Sevii Islands 1–3 with Bill",
      "summary": "Sail with Bill to the first three Sevii Islands, get HM06 Rock Smash, drive the bikers off Three Island and find a lost girl.",
      "areas": [
        "MAP_ONE_ISLAND",
        "MAP_ONE_ISLAND_TREASURE_BEACH",
        "MAP_ONE_ISLAND_KINDLE_ROAD",
        "MAP_MT_EMBER_EXTERIOR",
        "MAP_MT_EMBER_SUMMIT_PATH_1F",
        "MAP_MT_EMBER_SUMMIT_PATH_2F",
        "MAP_MT_EMBER_SUMMIT_PATH_3F",
        "MAP_MT_EMBER_SUMMIT",
        "MAP_TWO_ISLAND",
        "MAP_TWO_ISLAND_CAPE_BRINK",
        "MAP_THREE_ISLAND",
        "MAP_THREE_ISLAND_PORT",
        "MAP_THREE_ISLAND_BOND_BRIDGE",
        "MAP_THREE_ISLAND_BERRY_FOREST"
      ],
      "levelCap": 39,
      "sections": [
        {
          "title": "One Island",
          "zone": "MAP_ONE_ISLAND",
          "intro": "The Sevii Islands lie south of Kanto. You can leave and come back at any time with the ferry pass you get here.",
          "steps": [
            "In the Pokémon Center, Bill introduces you to **Celio**, who is building a network machine. He gives you the **Tri-Pass** for Islands One, Two and Three.",
            "Bill asks you to bring a **Meteorite** to the owner of the game corner on Two Island.",
            "You can go there at once, but One Island is worth exploring first."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "How to travel",
              "text": "The Seagallop ferry leaves from the harbor of each island. From now on, you can also take it from **Vermilion City**."
            }
          ]
        },
        {
          "title": "Treasure Beach",
          "zone": "MAP_ONE_ISLAND_TREASURE_BEACH",
          "steps": [
            "South of the town is a small beach with hidden items that come back after a while: an [[Ultra Ball|marker:sevii:OneIsland_TreasureBeach:hidden:4]] and another [[Ultra Ball|marker:sevii:OneIsland_TreasureBeach:hidden:5]], a [[Star Piece|marker:sevii:OneIsland_TreasureBeach:hidden:6]], a [[Big Pearl|marker:sevii:OneIsland_TreasureBeach:hidden:7]], [[Pearls|marker:sevii:OneIsland_TreasureBeach:hidden:2]] and [[Stardust|marker:sevii:OneIsland_TreasureBeach:hidden:0]]. Bring the Itemfinder.",
            "[[Tangela|dex:Tangela]] is common in the grass here (30%)."
          ]
        },
        {
          "title": "Kindle Road and HM06 Rock Smash",
          "zone": "MAP_ONE_ISLAND_KINDLE_ROAD",
          "intro": "A long road along the east coast, partly over water, with thirteen trainers between Lv. 33 and 39.",
          "steps": [
            "Surf and walk north from town. Take the [[Max Repel|marker:sevii:OneIsland_KindleRoad:item:27]] on a rock in the water and the [[Ether|marker:sevii:OneIsland_KindleRoad:item:26]] near the spa.",
            "Enter the **Ember Spa**. The hot water [[heals your party|marker:sevii:OneIsland_KindleRoad_EmberSpa:service:0]] for free, and an old man inside gives you [[HM06 Rock Smash|marker:sevii:OneIsland_KindleRoad_EmberSpa:item:4]]. The Marsh Badge already allows you to use it.",
            "Go back for the [[Carbos|marker:sevii:OneIsland_KindleRoad:item:28]] in the southeast, which lies behind rocks you can now break."
          ]
        },
        {
          "title": "Mt. Ember and Moltres",
          "zone": "MAP_MT_EMBER_EXTERIOR",
          "intro": "The volcano at the end of Kindle Road is optional now, but it holds one of the three legendary birds. You need Strength and Rock Smash.",
          "steps": [
            "At the foot of the mountain, a hiker teaches [[Explosion|marker:sevii:MtEmber_Exterior:tutor:0]] once. The two Rocket Grunts in the east do not let you pass yet.",
            "Push the boulder in the southwest aside and climb past **Crush Girl Jocelyn** and two Pokémon Rangers. A [[Dire Hit|marker:sevii:MtEmber_Exterior:item:19]] lies in the east and an [[Ultra Ball|marker:sevii:MtEmber_Exterior:hidden:1]] is hidden in the west.",
            "Go through the three rooms of the Summit Path. Breaking rocks opens the way on the second floor.",
            "Outside again, pick up the [[Fire Stone|marker:sevii:MtEmber_Exterior:item:18]] and the [[Ultra Ball|marker:sevii:MtEmber_Exterior:item:17]] in the northwest. Another [[Fire Stone|marker:sevii:MtEmber_Exterior:hidden:0]] is hidden below it.",
            "Push the boulders at the top aside, **save**, and face [[Moltres|marker:sevii:MtEmber_Summit:legend:0]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Moltres Lv. 50",
              "text": "Fire/Flying type. Rock moves do four times the damage, and Water and Electric double, so take care not to knock it out. Put it to sleep or paralyze it and throw Ultra Balls when its HP is low. Water types resist its Fire moves."
            },
            {
              "kind": "missable",
              "label": "One chance",
              "text": "Moltres does not return if you defeat it or run away. Save directly in front of it."
            }
          ]
        },
        {
          "title": "Two Island",
          "zone": "MAP_TWO_ISLAND",
          "steps": [
            "In the **Joyful Game Corner** in the east, the owner is worried: his daughter **Lostelle** went to Three Island and has not come home.",
            "In the house next to it, the **Move Maniac** [[teaches forgotten moves|marker:sevii:TwoIsland_House:service:0]] for two TinyMushrooms or one Big Mushroom.",
            "The [[market stall|marker:sevii:TwoIsland:shop]] sells only a few things now. Its range grows with your progress.",
            "The [[Revive|marker:sevii:TwoIsland:item:6]] in the southeast is behind a tree you can cut.",
            "North of town, on **Cape Brink**, an old woman teaches a [[final move|marker:sevii:TwoIsland_CapeBrink_House:service:0]] to your starter if it is fully evolved, at the front of your party and has maximum friendship. A [[Rare Candy|marker:sevii:TwoIsland_CapeBrink:hidden:1]] and, on a rock in the water, a [[PP Max|marker:sevii:TwoIsland_CapeBrink:hidden:0]] are hidden there."
          ]
        },
        {
          "title": "Three Island: the bikers",
          "zone": "MAP_THREE_ISLAND",
          "steps": [
            "A gang from Kanto blocks the middle of the town. Talk to them and fight **four battles in a row** without a break.",
            "After you win, a grateful man gives you a [[Full Restore|marker:sevii:ThreeIsland:item:0]].",
            "The [[Mart|marker:sevii:ThreeIsland:martwarp:2]] is open again. Pick up the [[Zinc|marker:sevii:ThreeIsland:item:9]] in the east. A [[PP Up|marker:sevii:ThreeIsland:hidden:1]] is hidden in the west.",
            "A path in the northeast leads to the port, where only **Dunsparce** live, and to the [[Dunsparce Tunnel|marker:sevii:ThreeIsland_Port:warp:0]], where a man is digging for gold."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Cue Ball Paxton and his gang",
              "text": "Three Bikers with Koffing and Grimer at Lv. 37 and 38, then [[Paxton|marker:sevii:ThreeIsland:story:4:3]] with **Weezing Lv. 39** and **Muk Lv. 39**. A Psychic type beats every Pokémon here. Koffing and Weezing can explode, and there is no healing between the battles except from your bag."
            }
          ]
        },
        {
          "title": "Bond Bridge and Berry Forest",
          "zone": "MAP_THREE_ISLAND_BOND_BRIDGE",
          "steps": [
            "Go west over the long **Bond Bridge**. Six trainers stand on it. A [[Max Repel|marker:sevii:ThreeIsland_BondBridge:hidden:1]], a [[Pearl|marker:sevii:ThreeIsland_BondBridge:hidden:2]] and a [[Stardust|marker:sevii:ThreeIsland_BondBridge:hidden:3]] are hidden along the way.",
            "Enter the [[Berry Forest|marker:sevii:ThreeIsland_BondBridge:warp:0]]. Hidden berries grow back all over the forest, among them a [[Lum Berry|marker:sevii:ThreeIsland_BerryForest:hidden:14]] in the northwest and an [[Oran Berry|marker:sevii:ThreeIsland_BerryForest:hidden:6]] in the middle.",
            "Use Cut and Surf to reach the [[Full Heal|marker:sevii:ThreeIsland_BerryForest:item:12]] in the north, the [[Max Ether|marker:sevii:ThreeIsland_BerryForest:item:11]] in the northwest and the [[Max Elixir|marker:sevii:ThreeIsland_BerryForest:item:13]] in the southwest.",
            "**Lostelle** stands in the far northwest. Talk to her, and the Pokémon that scared her attacks.",
            "She gives you an [[Iapapa Berry|marker:sevii:ThreeIsland_BerryForest:item:0]], and you both return to Two Island."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hypno Lv. 30",
              "text": "The [[Hypno|marker:sevii:ThreeIsland_BerryForest:legend:0]] is a normal wild Pokémon. You can catch it, and nothing is lost if you defeat it. Dark, Ghost and Bug moves work well."
            }
          ]
        },
        {
          "title": "Back to Kanto",
          "zone": "MAP_TWO_ISLAND",
          "steps": [
            "Give the **Meteorite** to Lostelle's father. He thanks you with a [[Moon Stone|marker:sevii:TwoIsland_JoyfulGameCorner:item:0]].",
            "Return to One Island and talk to Celio and Bill. Bill takes you back to Kanto, where the last Gym has opened in the meantime."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_THREE_ISLAND",
          "name": "Cue Ball Paxton"
        }
      ],
      "recommended": [
        {
          "species": "Ponyta",
          "why": "Kindle Road and Mt. Ember. Evolves into Rapidash at Lv. 40."
        },
        {
          "species": "Hypno",
          "why": "Berry Forest, the Lv. 30 one or a wild one up to Lv. 40."
        },
        {
          "species": "Magmar",
          "why": "LeafGreen only, outside Mt. Ember, Lv. 38 to 40."
        },
        {
          "species": "Exeggcute",
          "why": "Berry Forest at Lv. 35, or the Safari Zone. Use a Leaf Stone for Exeggutor."
        }
      ],
      "unlocks": [
        "HM06 Rock Smash",
        "Tri-Pass",
        "Moon Stone"
      ]
    },
    {
      "id": "f24",
      "title": "Power Plant & Viridian Gym: Giovanni",
      "summary": "Search the old Power Plant for Zapdos, then return to Viridian City and win the last Badge from Giovanni.",
      "areas": [
        "MAP_ROUTE10",
        "MAP_POWER_PLANT",
        "MAP_VIRIDIAN_CITY",
        "MAP_VIRIDIAN_CITY_GYM"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "Route 10 to the Power Plant",
          "zone": "MAP_ROUTE10",
          "intro": "The Power Plant is optional, but it is close, and Zapdos is a great help at the Pokémon League.",
          "steps": [
            "Fly to [[Rock Tunnel's Pokémon Center|marker:kanto:Route10:hidden:3]] on Route 10. Surf down the river just east of it until you reach the building."
          ]
        },
        {
          "title": "Power Plant",
          "zone": "MAP_POWER_PLANT",
          "steps": [
            "**Magnemite**, **Voltorb** and **Pikachu** are common. **Electabuzz** (5%) appears only in FireRed.",
            "In the southern half, collect the [[Max Potion|marker:kanto:PowerPlant:item:0]] in the west, [[TM25 Thunder|marker:kanto:PowerPlant:item:2]] in the southeast and [[TM17 Protect|marker:kanto:PowerPlant:item:1]] in the east.",
            "An [[Elixir|marker:kanto:PowerPlant:item:4]] lies in the middle, with a [[Max Elixir|marker:kanto:PowerPlant:hidden:0]] hidden nearby. The [[Thunder Stone|marker:kanto:PowerPlant:item:3]] is in the northeast.",
            "Another [[Thunder Stone|marker:kanto:PowerPlant:hidden:1]] is hidden close to Zapdos in the northwest."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Two false item balls",
              "text": "The balls in the [[northeast|marker:kanto:PowerPlant:legend:6]] and in the [[south|marker:kanto:PowerPlant:legend:7]] are **Electrode Lv. 34**. They may use Selfdestruct, but you can also catch them."
            },
            {
              "kind": "boss",
              "label": "Zapdos Lv. 50",
              "text": "[[Zapdos|marker:kanto:PowerPlant:legend:5]] is an Electric/Flying type in the northwest corner. Only Rock and Ice moves are super effective. A **Ground type** is immune to its Electric moves, so it can weaken Zapdos safely. Sleep or paralysis helps a lot. Then throw Ultra Balls."
            },
            {
              "kind": "missable",
              "label": "Save first",
              "text": "Like the other birds, Zapdos appears only once."
            }
          ]
        },
        {
          "title": "Viridian Gym",
          "zone": "MAP_VIRIDIAN_CITY_GYM",
          "intro": "With seven Badges, the Gym in the north of Viridian City is open at last. The floor is covered with arrow tiles.",
          "steps": [
            "Eight trainers with Ground and Fighting types from Lv. 37 to 43 wait inside. **Cooltrainer Yuji** and **Cooltrainer Samuel** have five Pokémon each.",
            "Water, Grass and Ice moves beat most of them. Heal between the battles, as the Pokémon Center is only a short walk away."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "A way without arrows",
              "text": "You can reach Giovanni without a single slide. From the entrance go three steps left, then up through the middle of the room. Keep right around the trainers, walk along the upper wall to the left, and come down to Giovanni from the northeast side."
            }
          ]
        },
        {
          "title": "Leader Giovanni",
          "zone": "MAP_VIRIDIAN_CITY_GYM",
          "steps": [
            "Challenge [[Leader Giovanni|marker:kanto:ViridianCity_Gym:trainer:7]] in the northwest corner.",
            "You receive the **Earth Badge** and **TM26 Earthquake**. All Pokémon now obey you, whatever their level.",
            "Giovanni leaves for good. Search the spot where he stood with the Itemfinder: a [[Macho Brace|marker:kanto:ViridianCity_Gym:hidden:2]] is hidden there."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leader Giovanni",
              "text": "**Rhyhorn Lv. 45**, **Dugtrio Lv. 42**, **Nidoqueen Lv. 44**, **Nidoking Lv. 45** and **Rhyhorn Lv. 50**. All five know **Earthquake**. **Water and Ice** hit the whole team, and Water or Grass does four times the damage to both Rhyhorn. **Flying** types and Pokémon with Levitate are immune to Earthquake, but watch out for Rock Blast from Rhyhorn. Leave Electric, Fire, Rock and Poison types out of this battle."
            },
            {
              "kind": "tip",
              "label": "TM26 Earthquake",
              "text": "There is only one. Teach it to a strong physical attacker such as Snorlax, Rhydon or Nidoking."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_VIRIDIAN_CITY_GYM",
          "name": "Giovanni"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Gift at Silph Co. Surf and Ice Beam beat the whole team."
        },
        {
          "species": "Exeggutor",
          "why": "Leaf Stone on Exeggcute. Grass and Psychic moves cover everything."
        },
        {
          "species": "Dewgong",
          "why": "Evolve Seel at Lv. 34. A sturdy Water/Ice type."
        },
        {
          "species": "Zapdos",
          "why": "Power Plant. Drill Peck and its immunity to Ground moves help here, and it is a star at the Pokémon League."
        }
      ],
      "unlocks": [
        "Earth Badge",
        "TM26 Earthquake",
        "Route 22 gate to Victory Road"
      ]
    },
    {
      "id": "f25",
      "title": "Rival on Route 22, Route 23 & Victory Road",
      "summary": "Beat your rival on Route 22, pass the eight Badge checks and push the boulders of Victory Road.",
      "areas": [
        "MAP_ROUTE22",
        "MAP_ROUTE23",
        "MAP_VICTORY_ROAD_1F",
        "MAP_VICTORY_ROAD_2F",
        "MAP_VICTORY_ROAD_3F"
      ],
      "levelCap": 53,
      "sections": [
        {
          "title": "Route 22: your rival",
          "zone": "MAP_ROUTE22",
          "steps": [
            "Go west from Viridian City. Heal first, because your [[rival|marker:kanto:Route22:story:3:2]] stops you with a full team.",
            "Go back to the Pokémon Center afterwards. The way to the next one is long."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rival before the League",
              "text": "**Pidgeot Lv. 47**, **Rhyhorn Lv. 45**, **Alakazam Lv. 47**, his **starter Lv. 53** and two of Exeggcute, Gyarados and Growlithe at Lv. 45. Water or Grass beats Rhyhorn at once, an Electric type takes Pidgeot and Gyarados, and strong physical moves handle Alakazam. Save a healthy counter for his starter, which is six levels above the rest."
            }
          ]
        },
        {
          "title": "Route 23",
          "zone": "MAP_ROUTE23",
          "intro": "Eight guards check your Badges one after another. You need Surf for the middle part.",
          "steps": [
            "**Mankey** and **Spearow** are common, and you can meet **Primeape** and **Fearow** above Lv. 40.",
            "Many items are hidden here: a [[Full Restore|marker:kanto:Route23:hidden:0]] in the northeast, an [[Ultra Ball|marker:kanto:Route23:hidden:1]] in the east, a [[Max Ether|marker:kanto:Route23:hidden:2]] in the middle of the water, and [[Leppa|marker:kanto:Route23:hidden:6]], [[Aspear|marker:kanto:Route23:hidden:5]] and [[Sitrus Berries|marker:kanto:Route23:hidden:4]] on the way.",
            "Enter [[Victory Road|marker:kanto:Route23:warp:0]] in the northwest. The second [[entrance|marker:kanto:Route23:warp:1]] in the northeast is where you come out later."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Pack for a long cave",
              "text": "Buy Max Repels, Full Heals, Revives and Hyper Potions. You need **Strength**, and an Escape Rope in case your team gets too weak. The boulders reset when you leave a floor."
            }
          ]
        },
        {
          "title": "Victory Road 1F",
          "zone": "MAP_VICTORY_ROAD_1F",
          "intro": "Each floor has switches in the ground. Push a boulder onto a switch to remove a barrier.",
          "steps": [
            "Behind the barrier, beat **Cooltrainer Naomi** and **Cooltrainer Rolando** and take the [[Rare Candy|marker:kanto:VictoryRoad_1F:item:2]] and [[TM02 Dragon Claw|marker:kanto:VictoryRoad_1F:item:3]] in the northwest.",
            "An [[Ultra Ball|marker:kanto:VictoryRoad_1F:hidden:0]] is hidden in the west and a [[Full Restore|marker:kanto:VictoryRoad_1F:hidden:1]] in the north."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Boulder on 1F",
              "text": "Take the boulder left of the entrance. Push it **1 down**, **5 right**, **2 up**, **7 right**, **2 up**, **1 right** and **1 down** onto the switch in the east."
            }
          ]
        },
        {
          "title": "Victory Road 2F",
          "zone": "MAP_VICTORY_ROAD_2F",
          "steps": [
            "Push the southwestern boulder onto the switch in the corner: **2 left**, **2 down**, **2 left**. The first barrier opens.",
            "Take [[TM37 Sandstorm|marker:kanto:VictoryRoad_2F:item:8]] in the west, the [[Full Heal|marker:kanto:VictoryRoad_2F:item:7]] in the middle, the [[Guard Spec.|marker:kanto:VictoryRoad_2F:item:5]] in the north and [[TM07 Hail|marker:kanto:VictoryRoad_2F:item:6]] in the east.",
            "Five trainers stand here. **Pokémaniac Dawson** has a Lapras, and **Juggler Gregory** has a Mr. Mime at Lv. 48.",
            "Climb the ladder in the east to 3F."
          ]
        },
        {
          "title": "Victory Road 3F and the exit",
          "zone": "MAP_VICTORY_ROAD_3F",
          "steps": [
            "Take the [[Max Revive|marker:kanto:VictoryRoad_3F:item:4]] in the east and [[TM50 Overheat|marker:kanto:VictoryRoad_3F:item:5]] in the west.",
            "With the barrier open, go through the south past two Cooltrainers. Push the boulder in the southeast **right into the hole** and jump after it.",
            "Back on 2F, push that boulder all the way **left** onto the second switch. Go back up the ladder in the southeast.",
            "The **Cool Couple Ray and Tyra** (Nidoking and Nidoqueen Lv. 45) wait on the last stretch of 3F as a double battle.",
            "Take the ladder down to the eastern end of 2F. A Move Tutor there teaches [[Double-Edge|marker:kanto:VictoryRoad_2F:tutor:12]] once. The exit is right behind him."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Boulder on 3F",
              "text": "Take the boulder in the northeast. Push it **3 left**, **2 up**, then along the upper wall **19 left**. Continue **1 down**, **4 left**, **3 down** and **1 right** onto the switch."
            }
          ]
        },
        {
          "title": "The last steps",
          "zone": "MAP_ROUTE23",
          "steps": [
            "Back on Route 23, a [[Lum Berry|marker:kanto:Route23:hidden:3]] is hidden in the northwest and a [[Max Elixir|marker:kanto:Route23:hidden:7]] in the north. Go north to **Indigo Plateau** and heal."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_ROUTE22",
          "name": "Rival: before Victory Road"
        }
      ],
      "recommended": [
        {
          "species": "Marowak",
          "why": "Victory Road, Lv. 44 to 48. Strong Ground moves for the League."
        },
        {
          "species": "Machoke",
          "why": "Victory Road, Lv. 44 to 48. Cross Chop at Lv. 46."
        },
        {
          "species": "Primeape",
          "why": "Route 23 and Victory Road, Lv. 42. A fast Fighting type."
        }
      ],
      "unlocks": [
        "Indigo Plateau"
      ]
    },
    {
      "id": "f26",
      "title": "Indigo Plateau: The Elite Four",
      "summary": "Prepare at Indigo Plateau, then beat the Elite Four in four battles without a Pokémon Center in between.",
      "areas": [
        "MAP_INDIGO_PLATEAU_EXTERIOR",
        "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
        "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
        "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
        "MAP_POKEMON_LEAGUE_LANCES_ROOM"
      ],
      "levelCap": 60,
      "sections": [
        {
          "title": "Indigo Plateau",
          "zone": "MAP_INDIGO_PLATEAU_EXTERIOR",
          "steps": [
            "Heal, and buy **Full Restores** (₽3000), **Max Potions**, **Revives** and **Full Heals** at the [[counter|marker:kanto:IndigoPlateau_Exterior:pcwarp:0]]. About fifteen healing items are a good number.",
            "A team around **Lv. 55** with six different types makes this comfortable. Train in Victory Road if you are far below that.",
            "Teach your final moves now. An Ice, an Electric, a Psychic and a Water move cover almost everything ahead.",
            "**Save** and go in. You cannot leave until you win or lose. Heal and save between the rooms."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "All five battles in a row",
              "text": "If you lose, you start again from the first room. You keep the experience, but not the items you used."
            }
          ]
        },
        {
          "title": "Lorelei",
          "zone": "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
          "steps": [
            "Use Electric, Fighting, Rock or Grass types. Leave Ground, Flying and Dragon types in the back."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Lorelei",
              "text": "[[Lorelei|marker:kanto:PokemonLeague_LoreleisRoom:trainer:0]] uses **Dewgong Lv. 52**, **Cloyster Lv. 51**, **Slowbro Lv. 52**, **Jynx Lv. 54** and **Lapras Lv. 54**. Electric moves beat everything except Jynx, which falls to Fire, Rock or any strong physical attack. Jynx uses Lovely Kiss to put you to sleep, and Lapras confuses you before it attacks with Ice Beam and Surf. Hail hurts all types but Ice each turn."
            }
          ]
        },
        {
          "title": "Bruno",
          "zone": "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
          "steps": [
            "Start with a Water or Grass type and keep a Psychic or Flying type ready."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Bruno",
              "text": "[[Bruno|marker:kanto:PokemonLeague_BrunosRoom:trainer:0]] uses **Onix Lv. 51**, **Hitmonchan Lv. 53**, **Hitmonlee Lv. 53**, **Onix Lv. 54** and **Machamp Lv. 56**. Surf or any Grass move beats both Onix in one hit. Psychic and Flying moves handle the three Fighting types, but Hitmonchan and Machamp know Rock Tomb against Flying types. Hitmonchan's Counter returns physical damage, so use special moves on it."
            }
          ]
        },
        {
          "title": "Agatha",
          "zone": "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
          "steps": [
            "Use Psychic, Ghost or Dark moves. Normal and Fighting moves do not work on Gengar and Haunter."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Agatha",
              "text": "[[Agatha|marker:kanto:PokemonLeague_AgathasRoom:trainer:0:1]] uses **Gengar Lv. 54**, **Golbat Lv. 54**, **Haunter Lv. 53**, **Arbok Lv. 56** and **Gengar Lv. 58**. All are partly Poison types, so **Psychic** moves hit the whole team. Your Psychic type must be fast, as it is weak to Shadow Punch and Shadow Ball. Ground moves only work on Arbok. Hypnosis with Dream Eater or Nightmare is dangerous: cure sleep at once. Confuse Ray and Toxic wear you down if the battle gets long."
            }
          ]
        },
        {
          "title": "Lance",
          "zone": "MAP_POKEMON_LEAGUE_LANCES_ROOM",
          "steps": [
            "Heal everyone completely. This is the hardest battle of the four."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Elite Four Lance",
              "text": "[[Lance|marker:kanto:PokemonLeague_LancesRoom:trainer:0]] uses **Gyarados Lv. 56**, two **Dragonair Lv. 54**, **Aerodactyl Lv. 58** and **Dragonite Lv. 60**. Electric does four times the damage to Gyarados and also beats Aerodactyl. **Ice Beam** beats both Dragonair and does four times the damage to Dragonite. All of them know **Hyper Beam**: they must rest for a turn after it, which is your chance to heal or attack. A Rock or Steel type takes Hyper Beam well, and a Ghost type is immune to it."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
          "name": "Elite Four Lorelei"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
          "name": "Elite Four Bruno"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
          "name": "Elite Four Agatha"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_LANCES_ROOM",
          "name": "Elite Four Lance"
        }
      ],
      "recommended": [
        {
          "species": "Zapdos",
          "why": "Power Plant. Electric moves for Lorelei and Lance's Gyarados and Aerodactyl."
        },
        {
          "species": "Jolteon",
          "why": "Thunder Stone on Eevee. Very fast, with Thunderbolt from the Celadon Game Corner."
        },
        {
          "species": "Lapras",
          "why": "Silph Co. Ice Beam for Lance, Surf for Bruno's Onix."
        },
        {
          "species": "Kadabra",
          "why": "From Abra. Psychic beats most of Bruno's and Agatha's Pokémon."
        }
      ],
      "unlocks": [
        "Champion battle"
      ]
    },
    {
      "id": "f27",
      "title": "The Champion",
      "summary": "Defeat the Champion and enter the Hall of Fame.",
      "areas": [
        "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM"
      ],
      "levelCap": 63,
      "sections": [
        {
          "title": "Before the last door",
          "zone": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "steps": [
            "Use your healing items after Lance. Revive everyone, restore PP and cure all status problems.",
            "Put a Pokémon that can beat **Pidgeot** first. An Electric type is ideal.",
            "**Save** and walk into the last room. Your rival got here before you."
          ]
        },
        {
          "title": "The Champion",
          "zone": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "steps": [
            "His team depends on the starter you chose in Pallet Town. Four Pokémon are always the same: Pidgeot, Alakazam, Rhydon and his fully evolved starter."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Champion",
              "text": "Your [[rival|marker:kanto:PokemonLeague_ChampionsRoom:trainer:0]] leads with **Pidgeot Lv. 59**, followed by **Alakazam Lv. 57** and **Rhydon Lv. 59**. If you chose Bulbasaur, he has Exeggutor Lv. 59, Gyarados Lv. 61 and **Charizard Lv. 63**. If you chose Squirtle, he has Gyarados Lv. 59, Arcanine Lv. 61 and **Venusaur Lv. 63**. If you chose Charmander, he has Arcanine Lv. 59, Exeggutor Lv. 61 and **Blastoise Lv. 63**."
            },
            {
              "kind": "tip",
              "label": "Counters one by one",
              "text": "**Pidgeot**: Electric, Ice or Rock. **Alakazam**: strong physical attacks from something sturdy like Snorlax, because it is fast but breaks easily. **Rhydon**: Water or Grass, four times the damage. **Exeggutor**: Fire, Ice, Flying or Bug. Beware of Sleep Powder. **Gyarados**: Electric. **Arcanine**: Water, Ground or Rock."
            },
            {
              "kind": "tip",
              "label": "The starters",
              "text": "**Charizard** falls to Rock moves (four times the damage), Water or Electric. **Venusaur** falls to Fire, Ice, Flying or Psychic. **Blastoise** falls to Electric or Grass."
            }
          ]
        },
        {
          "title": "Hall of Fame",
          "zone": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "steps": [
            "Professor Oak arrives and leads you to the **Hall of Fame**. Your team is recorded, the game saves, and the credits roll.",
            "When you continue, you wake up in **Pallet Town**. Check your Pokédex: with **60 kinds** caught, the story goes on."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "name": "Champion (Rival)"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Ice Beam for Pidgeot and Exeggutor, Surf for Rhydon and Arcanine."
        },
        {
          "species": "Zapdos",
          "why": "Beats Pidgeot, Gyarados and Blastoise."
        },
        {
          "species": "Snorlax",
          "why": "Takes Alakazam's Psychic easily and answers with physical attacks."
        },
        {
          "species": "Jolteon",
          "why": "Fast Electric attacks against Pidgeot, Gyarados and Blastoise."
        }
      ],
      "unlocks": [
        "Hall of Fame",
        "Post-game unlocked"
      ]
    }
  ],
  "postgame": [
    {
      "id": "p01",
      "title": "After the Credits: The National Pokédex",
      "summary": "Catch 60 kinds of Pokémon, receive the National Pokédex and get ready for the rest of the Sevii Islands.",
      "areas": [
        "MAP_PALLET_TOWN",
        "MAP_VERMILION_CITY"
      ],
      "levelCap": 63,
      "sections": [
        {
          "title": "Sixty kinds of Pokémon",
          "zone": "MAP_PALLET_TOWN",
          "steps": [
            "The rest of the story opens only when you have been Champion **and** own at least **60 kinds** of Pokémon.",
            "If you are short, evolve what you have in your boxes. That is the fastest way: Weedle, Caterpie, Pidgey, Rattata and the Nidoran lines alone give more than ten entries.",
            "The Safari Zone, the Power Plant, the Pokémon Mansion and the Seafoam Islands are full of Pokémon you may have skipped. The [[Super Rod|marker:kanto:Route12_FishingHouse:item:0]] adds another dozen Water types.",
            "Trades inside the game and the prizes of the Celadon Game Corner count as well."
          ]
        },
        {
          "title": "The National Pokédex",
          "zone": "MAP_PALLET_TOWN",
          "steps": [
            "Visit **Professor Oak** in his lab in Pallet Town. Your rival comes in too, and both of you receive the **National Pokédex**.",
            "From now on, Pokémon from other regions can be registered, and Pokémon such as **Golbat** and **Chansey** can evolve into Crobat and Blissey. Before this, their evolution stops by itself.",
            "Talk to **Daisy** in your rival's house. As a Champion, you can let her groom one Pokémon at a time, which raises its **friendship**."
          ]
        },
        {
          "title": "Back to sea",
          "zone": "MAP_VERMILION_CITY",
          "steps": [
            "Go to the harbor of **Vermilion City** and sail to **One Island**. Celio needs your help."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Friendship",
              "text": "Crobat and Blissey evolve through friendship. Keep the Pokémon in your party, walk a lot, use vitamins, avoid fainting and let Daisy groom it. The [[Soothe Bell|marker:kanto:PokemonTower_7F:hidden:0]] speeds it up."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Chansey",
          "why": "Safari Zone. Evolves into Blissey, the best special wall in the game."
        },
        {
          "species": "Golbat",
          "why": "Seafoam Islands, Victory Road and others. Evolves into the very fast Crobat."
        },
        {
          "species": "Ditto",
          "why": "Pokémon Mansion or Routes 13 to 15. You need it for breeding very soon."
        }
      ],
      "unlocks": [
        "National Pokédex",
        "Daisy's grooming"
      ]
    },
    {
      "id": "p02",
      "title": "Celio's Request: Mt. Ember & the Ruby",
      "summary": "Catch Team Rocket at Mt. Ember, follow the Ruby Path to the bottom and bring the Ruby to Celio.",
      "areas": [
        "MAP_ONE_ISLAND",
        "MAP_ONE_ISLAND_KINDLE_ROAD",
        "MAP_MT_EMBER_EXTERIOR",
        "MAP_MT_EMBER_SUMMIT_PATH_1F",
        "MAP_MT_EMBER_SUMMIT_PATH_2F",
        "MAP_MT_EMBER_SUMMIT_PATH_3F",
        "MAP_MT_EMBER_SUMMIT",
        "MAP_MT_EMBER_RUBY_PATH_1F",
        "MAP_MT_EMBER_RUBY_PATH_B1F",
        "MAP_MT_EMBER_RUBY_PATH_B2F",
        "MAP_MT_EMBER_RUBY_PATH_B3F",
        "MAP_MT_EMBER_RUBY_PATH_B4F",
        "MAP_MT_EMBER_RUBY_PATH_B5F"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "Celio's request",
          "zone": "MAP_ONE_ISLAND",
          "steps": [
            "Talk to **Celio** in the Pokémon Center of One Island. To connect his machine with Hoenn, he needs a special gem that is said to lie in **Mt. Ember**.",
            "Go north along [[Kindle Road|zone:MAP_ONE_ISLAND_KINDLE_ROAD]]. You need **Strength** and **Rock Smash**, and the Ember Spa heals you on the way."
          ]
        },
        {
          "title": "Two Rocket Grunts",
          "zone": "MAP_MT_EMBER_EXTERIOR",
          "steps": [
            "In the east of the mountain's foot, listen to the Grunts. One of them says the first password for their warehouse: **\"Goldeen need log\"**.",
            "Beat both, one after the other. They leave the entrance of the **Ruby Path** open."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Rocket Grunts",
              "text": "The [[first|marker:sevii:MtEmber_Exterior:trainer:1]] has **Cubone** and **Marowak** at Lv. 37, the [[second|marker:sevii:MtEmber_Exterior:trainer:2]] has **Rattata**, **Raticate**, **Sandshrew** and **Sandslash** at Lv. 35. A Water type beats most of them."
            }
          ]
        },
        {
          "title": "Ruby Path",
          "zone": "MAP_MT_EMBER_RUBY_PATH_1F",
          "intro": "Six floors lead down into the volcano. Geodude and Machop live at the top, Slugma further down. A Water type is the best companion.",
          "steps": [
            "**1F and B1F**: break the rocks and follow the path to the northwest, then to the ladder in the north.",
            "**B2F**: break the rocks in the west. Three boulders block the way in the east. Push them aside with Strength to reach the ladder in the southeast.",
            "**B3F**: clear the rocks in the northwest and push the boulder out of the way. The ladder in the **southwest** leads on. The one in the south is a shortcut back to 1F for later.",
            "**B4F**: cross the empty hall to the southeast.",
            "**B5F**: the [[Ruby|marker:sevii:MtEmber_RubyPath_B5F:item:0]] rests in the middle of the last room."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Slugma",
              "text": "[[Slugma|dex:Slugma]] is the only wild Pokémon in the grassless rooms of B3F. Rock Smash there can also reveal **Magcargo** (10%)."
            },
            {
              "kind": "puzzle",
              "label": "Stuck boulders",
              "text": "If a boulder blocks you, leave the floor by a ladder and come back. All boulders return to their place."
            }
          ]
        },
        {
          "title": "Rainbow Pass",
          "zone": "MAP_ONE_ISLAND",
          "steps": [
            "Bring the Ruby to **Celio**. He takes the Tri-Pass and gives you the [[Rainbow Pass|marker:sevii:OneIsland_PokemonCenter_1F:item:2]], which opens Islands **Four to Seven**. He also needs a second gem, the Sapphire.",
            "On Three Island, the man in the [[Dunsparce Tunnel|marker:sevii:ThreeIsland_Port:warp:0]] has struck gold now that you own the National Pokédex, and he shares a **Nugget** with you.",
            "If you left [[Moltres|marker:sevii:MtEmber_Summit:legend:0]] on the summit, catch it before you sail on."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_MT_EMBER_EXTERIOR",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Slugma",
          "why": "Ruby Path. Evolves into Magcargo at Lv. 38."
        },
        {
          "species": "Moltres",
          "why": "Mt. Ember Summit, Lv. 50. A strong special attacker."
        },
        {
          "species": "Lapras",
          "why": "Surf beats every wild Pokémon in the Ruby Path."
        }
      ],
      "unlocks": [
        "Ruby",
        "Rainbow Pass",
        "Sevii Islands 4–7"
      ]
    },
    {
      "id": "p03",
      "title": "Four Island & Icefall Cave",
      "summary": "Visit Lorelei's home island, open the breeding center, and stop Team Rocket in the Icefall Cave.",
      "areas": [
        "MAP_FOUR_ISLAND",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_ENTRANCE",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_1F",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_B1F",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_BACK"
      ],
      "levelCap": 38,
      "sections": [
        {
          "title": "Four Island",
          "zone": "MAP_FOUR_ISLAND",
          "steps": [
            "Your **rival** greets you shortly at the harbor. Heal in the Pokémon Center.",
            "The [[Day Care|marker:sevii:FourIsland_PokemonDayCare:service:0]] takes **two** Pokémon at once. If they like each other, they leave an **Egg** with the man outside.",
            "In the house north of the center, a Move Tutor teaches [[Body Slam|marker:sevii:FourIsland_House1:tutor:0]] once.",
            "Pick up the [[Star Piece|marker:sevii:FourIsland:item:7]] in the northwest behind a rock and the [[Stardust|marker:sevii:FourIsland:item:8]] on the small island in the pond. A [[Pearl|marker:sevii:FourIsland:hidden:1]] and an [[Ultra Ball|marker:sevii:FourIsland:hidden:2]] are hidden near the shore.",
            "Lorelei's house in the east is empty. The neighbors say that she went to the [[Icefall Cave|marker:sevii:FourIsland:warp:3]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Breeding",
              "text": "A Pokémon with **Ditto**, or two of the same Egg Group and opposite gender, produces Eggs. The child is the first stage of the mother's line and can inherit moves from the father. Keep a free party slot."
            }
          ]
        },
        {
          "title": "Icefall Cave: thin ice",
          "zone": "MAP_FOUR_ISLAND_ICEFALL_CAVE_ENTRANCE",
          "steps": [
            "Surf to the cave in the northeast, and inside surf to the ladder in the west.",
            "**1F** has cracked ice. You can step on each tile **once**. The second step breaks it, and you fall to B1F.",
            "Take the [[Ultra Ball|marker:sevii:FourIsland_IcefallCave_1F:item:0]] in the middle. Then drop through the ice on purpose.",
            "On **B1F**, pick up the [[NeverMeltIce|marker:sevii:FourIsland_IcefallCave_B1F:item:1]] in the east and the [[Full Restore|marker:sevii:FourIsland_IcefallCave_B1F:item:0]] in the south, then take the ladder in the **southeast**.",
            "You come up next to [[HM07 Waterfall|marker:sevii:FourIsland_IcefallCave_1F:item:1]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Rare Pokémon",
              "text": "**Swinub** is common (50%). **Delibird** (FireRed) and **Sneasel** (LeafGreen) appear at 5% on 1F and B1F. **Lapras** can appear on the water in the back of the cave, but only 1% of the time."
            }
          ]
        },
        {
          "title": "Lorelei against Team Rocket",
          "zone": "MAP_FOUR_ISLAND_ICEFALL_CAVE_BACK",
          "steps": [
            "Teach Waterfall to a Water type. The Volcano Badge allows it. Go back to the entrance and swim **up the waterfall** in the north.",
            "Follow the path through the small room into the back cave. **Lorelei** faces three Grunts and asks for your help.",
            "The Grunts flee and mention that their warehouse is on **Five Island**. You already know one password."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Rocket Grunt",
              "text": "The [[Grunt|marker:sevii:FourIsland_IcefallCave_Back:story:0:0]] has two **Zubat Lv. 38** and **Golbat Lv. 38**. Any Electric, Ice, Rock or Psychic type wins easily.",
              "after": 2
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_FOUR_ISLAND_ICEFALL_CAVE_BACK",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Swinub",
          "why": "Icefall Cave. Evolves into Piloswine at Lv. 33."
        },
        {
          "species": "Sneasel",
          "why": "LeafGreen only, Icefall Cave. A fast Dark/Ice type."
        },
        {
          "species": "Delibird",
          "why": "FireRed only, Icefall Cave. For the Pokédex."
        },
        {
          "species": "Dewgong",
          "why": "Icefall Cave, Lv. 49 to 53. Learns Waterfall and Surf."
        }
      ],
      "unlocks": [
        "HM07 Waterfall",
        "Four Island Day Care (breeding)"
      ]
    },
    {
      "id": "p05",
      "title": "Six Island: Dotted Hole & the Sapphire",
      "summary": "Explore Six Island, solve the braille holes of the Dotted Hole and watch the Sapphire being stolen.",
      "areas": [
        "MAP_SIX_ISLAND",
        "MAP_SIX_ISLAND_WATER_PATH",
        "MAP_SIX_ISLAND_RUIN_VALLEY",
        "MAP_SIX_ISLAND_GREEN_PATH",
        "MAP_SIX_ISLAND_OUTCAST_ISLAND",
        "MAP_SIX_ISLAND_PATTERN_BUSH",
        "MAP_SIX_ISLAND_ALTERING_CAVE",
        "MAP_SIX_ISLAND_DOTTED_HOLE_1F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B1F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B2F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B3F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B4F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_SAPPHIRE_ROOM"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "Water Path",
          "zone": "MAP_SIX_ISLAND_WATER_PATH",
          "intro": "Six Island is a long island with the town in the middle. The story leads south, and the north is worth a visit too.",
          "steps": [
            "Heal, shop at the [[Mart|marker:sevii:SixIsland:martwarp:3]] and go east. A [[Leppa Berry|marker:sevii:SixIsland:hidden:1]] is hidden north of town.",
            "Walk south along the **Water Path**. Seven trainers use Pokémon from Lv. 46 to 50.",
            "Take the [[Elixir|marker:sevii:SixIsland_WaterPath:item:7]] in the northeast. Surf in the southeast for the [[Dragon Scale|marker:sevii:SixIsland_WaterPath:item:8]].",
            "In the first house, a woman loves Heracross. Show her a very large one and she gives you a [[Nest Ball|marker:sevii:SixIsland_WaterPath_House1:item:0]]."
          ]
        },
        {
          "title": "Ruin Valley",
          "zone": "MAP_SIX_ISLAND_RUIN_VALLEY",
          "steps": [
            "Pick up the [[Full Restore|marker:sevii:SixIsland_RuinValley:item:15]] in the north. The [[HP Up|marker:sevii:SixIsland_RuinValley:item:14]] in the southwest and the [[Sun Stone|marker:sevii:SixIsland_RuinValley:item:16]] in the southeast are behind boulders, so use Strength.",
            "**Natu** (25%), **Yanma** (10%) and **Wobbuffet** (5%) live in the grass.",
            "In the middle stands a closed [[stone door|marker:sevii:SixIsland_RuinValley:warp:0]] with braille writing. It says **CUT**: use the move Cut in front of it."
          ]
        },
        {
          "title": "Dotted Hole",
          "zone": "MAP_SIX_ISLAND_DOTTED_HOLE_1F",
          "steps": [
            "Go down through the hole in the first room. Each of the next four floors has four holes and a braille sign with a direction.",
            "In the last room, look at the **Sapphire**. **Scientist Gideon** appears, takes it and says the second password: **\"Yes, nah, Chansey\"**.",
            "With both passwords, you can now enter the [[Rocket Warehouse|marker:sevii:FiveIsland_Meadow:warp:0]] on Five Island."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Order of the holes",
              "text": "Jump into the holes in this order: **up**, **left**, **right**, **down**. A wrong hole takes you back to an earlier floor, and you can simply try again.",
              "after": 1
            }
          ]
        },
        {
          "title": "Green Path and Pattern Bush",
          "zone": "MAP_SIX_ISLAND_GREEN_PATH",
          "steps": [
            "North of town, three doors lead in and out of the **Pattern Bush**. Footprints in the grass show where trainers and Pokémon walk.",
            "Twelve trainers wait inside, and **Heracross** (20%) appears from Lv. 15 to 30. **Ledyba** and **Spinarak** live here as well.",
            "An [[Ultra Ball|marker:sevii:SixIsland_GreenPath:hidden:2]] is hidden on the Green Path."
          ]
        },
        {
          "title": "Outcast Island",
          "zone": "MAP_SIX_ISLAND_OUTCAST_ISLAND",
          "steps": [
            "Surf north from the Green Path. Six trainers and a lone [[Rocket Grunt|marker:sevii:SixIsland_OutcastIsland:trainer:0]] are out here.",
            "Take the [[PP Up|marker:sevii:SixIsland_OutcastIsland:item:6]] in the north. A [[Star Piece|marker:sevii:SixIsland_OutcastIsland:hidden:0]] and a [[Net Ball|marker:sevii:SixIsland_OutcastIsland:hidden:1]] are hidden on the rocks.",
            "The [[Altering Cave|marker:sevii:SixIsland_OutcastIsland:warp:0]] at the northern end holds only **Zubat** in the normal game."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rocket Grunt on Outcast Island",
              "text": "**Muk**, **Golbat** and **Raticate**, all Lv. 48. Psychic beats the first two, Fighting the last one."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_SIX_ISLAND_OUTCAST_ISLAND",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Heracross",
          "why": "Pattern Bush. One of the strongest attackers in the game, with Brick Break at Lv. 23 and Megahorn at Lv. 53."
        },
        {
          "species": "Natu",
          "why": "Ruin Valley. Evolves into Xatu at Lv. 25."
        },
        {
          "species": "Yanma",
          "why": "Ruin Valley. Bug/Flying with Speed Boost."
        },
        {
          "species": "Wobbuffet",
          "why": "Ruin Valley, 5%. Its Shadow Tag prevents wild Pokémon from fleeing."
        }
      ],
      "unlocks": [
        "Second Rocket Warehouse password",
        "Sun Stone",
        "Dragon Scale"
      ]
    },
    {
      "id": "p04",
      "title": "Five Island & the Lost Cave",
      "summary": "Receive a Togepi Egg, find the way through the Lost Cave and honor an old friend at Memorial Pillar.",
      "areas": [
        "MAP_FIVE_ISLAND",
        "MAP_FIVE_ISLAND_WATER_LABYRINTH",
        "MAP_FIVE_ISLAND_MEADOW",
        "MAP_FIVE_ISLAND_RESORT_GORGEOUS",
        "MAP_FIVE_ISLAND_MEMORIAL_PILLAR",
        "MAP_FIVE_ISLAND_LOST_CAVE_ENTRANCE",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM1",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM2",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM3",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM4",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM5",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM6",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM7",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM8",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM9",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM10",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM11",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM12",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM13",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM14"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "Water Labyrinth: the Egg",
          "zone": "MAP_FIVE_ISLAND_WATER_LABYRINTH",
          "steps": [
            "Surf north from **Five Island** into the Water Labyrinth.",
            "On a small island in the west, a gentleman gives you an [[Egg|marker:sevii:FiveIsland_WaterLabyrinth:legend:0]] if the first Pokémon in your party likes you very much and you have a free slot. A **Togepi** hatches from it.",
            "**Pokémon Breeder Alize** (Lv. 48) stands nearby. Hoppip and Tentacool appear in the water."
          ]
        },
        {
          "title": "Resort Gorgeous",
          "zone": "MAP_FIVE_ISLAND_RESORT_GORGEOUS",
          "steps": [
            "Follow the water east to the villa. Six trainers on the beach use Pokémon from Lv. 47 to 50, among them three painters with **Smeargle**.",
            "Hidden in the sand: a [[Nest Ball|marker:sevii:FiveIsland_ResortGorgeous:hidden:0]], a [[Star Piece|marker:sevii:FiveIsland_ResortGorgeous:hidden:2]] and [[Stardust|marker:sevii:FiveIsland_ResortGorgeous:hidden:1]] twice.",
            "**Selphy**, the lady of the house, is missing. Surf southeast to the [[Lost Cave|marker:sevii:FiveIsland_ResortGorgeous:warp:0]]."
          ]
        },
        {
          "title": "Lost Cave",
          "zone": "MAP_FIVE_ISLAND_LOST_CAVE_ENTRANCE",
          "intro": "Every room looks the same and has four exits. Wrong exits take you back to the first room.",
          "steps": [
            "**Gastly** and **Haunter** are common. **Murkrow** (FireRed) and **Misdreavus** (LeafGreen) appear at 5%, and at 20% in the four item rooms.",
            "Two trainers stand in the way: **Ruin Maniac Lawson** in the first room and **Psychic Laura** in the fourth.",
            "**Selphy** waits in the last room. She tests you with two **Persian Lv. 49** and then lets you bring her home. A [[Silk Scarf|marker:sevii:FiveIsland_LostCave_Room10:item:1]] lies in the same room."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The right exits",
              "text": "**Right, Up, Down, Down, Right, Left, Down, Right, Up.** If you get lost, you start again in the first room, and you can use the entrance to leave."
            },
            {
              "kind": "puzzle",
              "label": "Four side rooms with items",
              "text": "Each one is a single step off the route, and it sends you back to room 1 afterwards. Room 2, exit **Down**: [[Lax Incense|marker:sevii:FiveIsland_LostCave_Room11:item:0]]. Room 4, exit **Up**: [[Sea Incense|marker:sevii:FiveIsland_LostCave_Room12:item:0]]. Room 6, exit **Right**: [[Max Revive|marker:sevii:FiveIsland_LostCave_Room13:item:0]]. Room 8, exit **Left**: [[Rare Candy|marker:sevii:FiveIsland_LostCave_Room14:item:0]]."
            },
            {
              "kind": "tip",
              "label": "Selphy's wishes",
              "text": "Back in her villa, she asks to see a certain Pokémon. Show it to her in time, and she gives you a **Luxury Ball**, a Nugget, pearls or other treasures. You can repeat this."
            }
          ]
        },
        {
          "title": "Five Isle Meadow",
          "zone": "MAP_FIVE_ISLAND_MEADOW",
          "steps": [
            "South of the town. Three Rocket Grunts guard the area around the [[Rocket Warehouse|marker:sevii:FiveIsland_Meadow:warp:0]].",
            "Take the [[Max Potion|marker:sevii:FiveIsland_Meadow:item:5]] in the north and the [[PP Up|marker:sevii:FiveIsland_Meadow:item:6]] in the west.",
            "The door of the warehouse asks for two passwords. If you do not have both yet, continue with Six Island."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rocket Grunts in the meadow",
              "text": "One has [[Ekans and two Gloom|marker:sevii:FiveIsland_Meadow:trainer:0]], one has [[Rattata, Grimer and Muk|marker:sevii:FiveIsland_Meadow:trainer:1]] (all Lv. 48), and the third has [[Koffing and Weezing|marker:sevii:FiveIsland_Meadow:trainer:2]] at Lv. 49. Psychic moves beat nearly all of them. Weezing may use Selfdestruct."
            }
          ]
        },
        {
          "title": "Memorial Pillar",
          "zone": "MAP_FIVE_ISLAND_MEMORIAL_PILLAR",
          "steps": [
            "Surf south from the meadow past three Bird Keepers. Take the [[Metal Coat|marker:sevii:FiveIsland_MemorialPillar:item:4]] in the southwest. A [[Big Pearl|marker:sevii:FiveIsland_MemorialPillar:hidden:1]] is hidden near the southern tip.",
            "A young man mourns his Onix at the pillar. Place a **Lemonade** there, and he gives you [[TM42 Facade|marker:sevii:FiveIsland_MemorialPillar:item:0]]. You can buy it from the vending machines in Celadon City."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_FIVE_ISLAND_MEADOW",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Misdreavus",
          "why": "LeafGreen only, Lost Cave. Learns Mean Look at Lv. 23."
        },
        {
          "species": "Murkrow",
          "why": "FireRed only, Lost Cave. A Dark/Flying type, good against the many Ghosts here."
        },
        {
          "species": "Hoppip",
          "why": "Memorial Pillar, or on the water around Five Island."
        }
      ],
      "unlocks": [
        "Togepi Egg",
        "TM42 Facade",
        "Metal Coat",
        "Lost Cave items"
      ]
    },
    {
      "id": "p06",
      "title": "Rocket Warehouse & the Network Machine",
      "summary": "Enter the Rocket Warehouse with both passwords, win back the Sapphire and complete Celio's machine.",
      "areas": [
        "MAP_FIVE_ISLAND_MEADOW",
        "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
        "MAP_ONE_ISLAND"
      ],
      "levelCap": 55,
      "sections": [
        {
          "title": "Rocket Warehouse",
          "zone": "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
          "intro": "You need both passwords: **\"Goldeen need log\"** and **\"Yes, nah, Chansey\"**. Arrow tiles cover most of the floor.",
          "steps": [
            "Heal first, there is no healing inside. Bring Psychic, Water and Ground types.",
            "The entrance is in the southeast. Step left twice and up, then follow the arrows west to the [[Big Pearl|marker:sevii:FiveIsland_RocketWarehouse:item:6]] in the southwest.",
            "[[Pearl|marker:sevii:FiveIsland_RocketWarehouse:item:8]] and [[Up-Grade|marker:sevii:FiveIsland_RocketWarehouse:item:9]] are on the west side, and [[TM36 Sludge Bomb|marker:sevii:FiveIsland_RocketWarehouse:item:7]] is in the north. A [[Net Ball|marker:sevii:FiveIsland_RocketWarehouse:hidden:3]] is hidden in the west and a [[Nest Ball|marker:sevii:FiveIsland_RocketWarehouse:hidden:2]] behind Gideon.",
            "Beat the three Grunts (Lv. 48 and 49) in the middle. After that, the way to the Admins on the east side is free."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Arrow tiles",
              "text": "The arrows near the entrance bring you to the southwest corner. From there, the outer left column takes you to the northwest, and the stairs of tiles in the north lead back to the middle. If you land in the wrong place, just ride back. Nothing resets."
            }
          ]
        },
        {
          "title": "The two Admins",
          "zone": "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
          "steps": [
            "They stand one behind the other on the east side. You can use items between the battles, and you can walk out to heal."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "First Admin",
              "text": "The [[first Admin|marker:sevii:FiveIsland_RocketWarehouse:trainer:2]] has **Muk Lv. 52**, **Arbok Lv. 53** and **Vileplume Lv. 54**. Psychic moves beat all three. Muk raises its evasion with Minimize, Arbok answers with Earthquake, and Vileplume puts you to sleep."
            },
            {
              "kind": "boss",
              "label": "Second Admin",
              "text": "The [[second Admin|marker:sevii:FiveIsland_RocketWarehouse:trainer:3]] has **Golbat Lv. 53**, **Weezing Lv. 54** and **Houndoom Lv. 55**. Psychic works on the first two. Houndoom is immune to it and uses Crunch, so switch to a Water, Ground or Fighting type. Weezing may use Explosion."
            }
          ]
        },
        {
          "title": "Scientist Gideon",
          "zone": "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
          "steps": [
            "He waits in the northeast room with the gem. Beat him, and he gives back the **Sapphire**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Scientist Gideon",
              "text": "[[Gideon|marker:sevii:FiveIsland_RocketWarehouse:trainer:5]] has **Voltorb**, **Electrode**, **Magnemite**, **Magneton** and **Porygon**, all Lv. 46. One **Ground** type beats the first four, and any Fighting move finishes Porygon."
            }
          ]
        },
        {
          "title": "The Network Machine",
          "zone": "MAP_ONE_ISLAND",
          "steps": [
            "Take the ferry to **One Island** and give the Sapphire to **Celio**. The machine works now.",
            "Link trades with Ruby, Sapphire, Emerald, Colosseum and XD become possible.",
            "The guard in front of the **Cerulean Cave** is gone.",
            "One **legendary beast** starts to roam Kanto: [[Entei|marker:sevii:OneIsland_PokemonCenter_1F:roamer:entei]] if you chose Bulbasaur, [[Raikou|marker:sevii:OneIsland_PokemonCenter_1F:roamer:raikou]] if you chose Squirtle, [[Suicune|marker:sevii:OneIsland_PokemonCenter_1F:roamer:suicune]] if you chose Charmander.",
            "**Lorelei** returns to the Pokémon League, and the Elite Four have much stronger teams."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "More at the market",
              "text": "The [[market on Two Island|marker:sevii:TwoIsland:shop]] now sells Repeat Balls, Timer Balls and Lava Cookies as well."
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
          "name": "Team Rocket Admin"
        },
        {
          "map": "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
          "name": "Scientist Gideon"
        }
      ],
      "recommended": [
        {
          "species": "Kadabra",
          "why": "Psychic moves beat almost every Pokémon of the two Admins, but not Houndoom."
        },
        {
          "species": "Dugtrio",
          "why": "Ground moves sweep Gideon's Electric types and hit Houndoom and Muk."
        },
        {
          "species": "Lapras",
          "why": "Surf and Ice Beam for Houndoom, Golbat and Vileplume."
        }
      ],
      "unlocks": [
        "Sapphire delivered",
        "Hoenn/Orre link trading",
        "Cerulean Cave open",
        "Roaming Legendary Beast",
        "Elite Four rematch"
      ]
    },
    {
      "id": "p07",
      "title": "Seven Island: Trainer Tower, Sevault Canyon & Tanoby Ruins",
      "summary": "Test your team at the Trainer Tower, cross Sevault Canyon and solve the switch puzzle that wakes the Unown.",
      "areas": [
        "MAP_SEVEN_ISLAND",
        "MAP_SEVEN_ISLAND_TRAINER_TOWER",
        "MAP_SEVEN_ISLAND_SEVAULT_CANYON_ENTRANCE",
        "MAP_SEVEN_ISLAND_SEVAULT_CANYON",
        "MAP_SEVEN_ISLAND_SEVAULT_CANYON_TANOBY_KEY",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_MONEAN_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_LIPTOO_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_WEEPTH_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_DILFORD_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_SCUFIB_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_RIXY_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_VIAPOIS_CHAMBER"
      ],
      "levelCap": 52,
      "sections": [
        {
          "title": "Seven Island",
          "zone": "MAP_SEVEN_ISLAND",
          "steps": [
            "Heal and shop at the [[Mart|marker:sevii:SevenIsland:martwarp:1]]. In the house in the southwest, a Move Tutor teaches [[Swords Dance|marker:sevii:SevenIsland:tutor:0]] once."
          ]
        },
        {
          "title": "Trainer Tower",
          "zone": "MAP_SEVEN_ISLAND_TRAINER_TOWER",
          "intro": "North of town. Four challenges of eight floors each: Single, Double, Knockout and Mixed. The clock is running.",
          "steps": [
            "Your opponents have the level of your strongest Pokémon. You get no experience and no money, but the first run of each mode ends with a prize from the owner on the roof.",
            "The four prizes are an **Up-Grade**, a **Dragon Scale**, a **Metal Coat** and a **King's Rock**. You need them to evolve Pokémon by trade.",
            "A [[Big Pearl|marker:sevii:SevenIsland_TrainerTower:hidden:0]], a [[Pearl|marker:sevii:SevenIsland_TrainerTower:hidden:1]] and a [[Nanab Berry|marker:sevii:SevenIsland_TrainerTower:hidden:2]] are hidden on the way."
          ]
        },
        {
          "title": "Sevault Canyon",
          "zone": "MAP_SEVEN_ISLAND_SEVAULT_CANYON",
          "steps": [
            "Go south from town. Six trainers stand at the [[entrance|zone:MAP_SEVEN_ISLAND_SEVAULT_CANYON_ENTRANCE]], eight more in the canyon itself, with Pokémon up to Lv. 52.",
            "Take the [[Nugget|marker:sevii:SevenIsland_SevaultCanyon:item:18]] in the northeast, the [[King's Rock|marker:sevii:SevenIsland_SevaultCanyon:item:16]] in the east and the [[Max Elixir|marker:sevii:SevenIsland_SevaultCanyon:item:17]] in the west. You need Rock Smash and Strength for some of them.",
            "In the lone house, the man dances with his Chansey. Join in, and your party is [[healed for free|marker:sevii:SevenIsland_SevaultCanyon_House:service:0]]. A [[Lucky Punch|marker:sevii:SevenIsland_SevaultCanyon_House:item:2]] lies in the same house.",
            "**Larvitar** (5%) and **Phanpy** (20%) live in the grass. **Skarmory** (5%) appears only in FireRed."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Cooltrainer Leroy",
              "text": "[[Leroy|marker:sevii:SevenIsland_SevaultCanyon:trainer:4]] has **Rhydon Lv. 47**, **Slowbro Lv. 48**, **Kangaskhan Lv. 47**, **Machoke Lv. 48** and **Ursaring Lv. 50**. Grass or Water for Rhydon, Electric for Slowbro, Psychic for Machoke, Fighting for Kangaskhan and Ursaring. He is a good partner for the VS Seeker later."
            }
          ]
        },
        {
          "title": "Tanoby Key",
          "zone": "MAP_SEVEN_ISLAND_SEVAULT_CANYON_TANOBY_KEY",
          "steps": [
            "At the [[northwestern end of the canyon|marker:sevii:SevenIsland_SevaultCanyon:warp:0]] is a cave with seven boulders and seven switches. Push one boulder onto each switch with Strength.",
            "When the last switch clicks, the ground shakes and the **Tanoby Chambers** open."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Seven boulders",
              "text": "Work from the outside in: move the boulders next to their switches first and keep the middle free to walk. If you block yourself, leave the cave and come back to reset everything."
            }
          ]
        },
        {
          "title": "Tanoby Ruins",
          "zone": "MAP_SEVEN_ISLAND_TANOBY_RUINS",
          "steps": [
            "Surf south of the canyon to the seven chambers. In each of them live only **Unown** at Lv. 25, with different letters. All 28 forms can be caught.",
            "Four trainers stand on the islands. Four [[Heart Scales|marker:sevii:SevenIsland_TanobyRuins:hidden:0]] are hidden here. The Move Reminder does not need them in this game, so sell or keep them.",
            "**Mantine** (LeafGreen, 5%) appears on the water around the ruins and the Trainer Tower."
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_SEVEN_ISLAND_SEVAULT_CANYON",
          "name": "Cooltrainer Leroy"
        }
      ],
      "recommended": [
        {
          "species": "Larvitar",
          "why": "Sevault Canyon, Lv. 15 to 20. Evolves into Pupitar at Lv. 30 and Tyranitar at Lv. 55."
        },
        {
          "species": "Phanpy",
          "why": "Sevault Canyon. Evolves into Donphan at Lv. 25."
        },
        {
          "species": "Skarmory",
          "why": "FireRed only, Sevault Canyon. An excellent physical wall."
        },
        {
          "species": "Mantine",
          "why": "LeafGreen only, on the water. A bulky Water/Flying type."
        }
      ],
      "unlocks": [
        "Trainer Tower prizes",
        "Tanoby Chambers (Unown)"
      ]
    },
    {
      "id": "p08",
      "title": "Cerulean Cave & Mewtwo",
      "summary": "Cross the Cerulean Cave with the strongest wild Pokémon in Kanto and catch Mewtwo.",
      "areas": [
        "MAP_CERULEAN_CITY",
        "MAP_CERULEAN_CAVE_1F",
        "MAP_CERULEAN_CAVE_2F",
        "MAP_CERULEAN_CAVE_B1F"
      ],
      "levelCap": 70,
      "sections": [
        {
          "title": "Getting there",
          "zone": "MAP_CERULEAN_CITY",
          "steps": [
            "The guard leaves only after you have given the Sapphire to Celio.",
            "From Cerulean City go north over the bridge, surf on the river to the west and follow it south to the cave.",
            "Bring **Surf**, **Rock Smash**, Max Repels, an Escape Rope and at least 30 Ultra Balls if you no longer have the **Master Ball**."
          ]
        },
        {
          "title": "Cerulean Cave 1F and 2F",
          "zone": "MAP_CERULEAN_CAVE_1F",
          "intro": "Wild Pokémon reach Lv. 67 here. It is also the best training ground of the game.",
          "steps": [
            "Surf from the entrance to the main part of 1F. Collect the [[Max Elixir|marker:kanto:CeruleanCave_1F:item:2]] in the north, the [[Nugget|marker:kanto:CeruleanCave_1F:item:0]] in the northwest and the [[Full Restore|marker:kanto:CeruleanCave_1F:item:1]] in the southwest. An [[Ultra Ball|marker:kanto:CeruleanCave_1F:hidden:0]] is hidden in the northwest.",
            "Take the ladder in the **middle** of 1F up to 2F. Go west past the rocks to the ladder in the **northwest**, which leads down to a closed corner of 1F.",
            "The ladder in that corner leads to B1F.",
            "Other ladders on 1F lead to small rooms on 2F with a [[PP Up|marker:kanto:CeruleanCave_2F:item:0]] (southwest), an [[Ultra Ball|marker:kanto:CeruleanCave_2F:item:1]] (southeast) and another [[Full Restore|marker:kanto:CeruleanCave_2F:item:2]] (east)."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "What you can catch",
              "text": "**Ditto**, **Kadabra**, **Parasect**, **Magneton**, **Machoke** and **Electrode** are common, and **Wobbuffet** is rare. A Max Repel with a Lv. 60 leader keeps the weaker ones away."
            }
          ]
        },
        {
          "title": "B1F: Mewtwo",
          "zone": "MAP_CERULEAN_CAVE_B1F",
          "steps": [
            "Pick up the [[Ultra Ball|marker:kanto:CeruleanCave_B1F:item:0]] in the east and the [[Max Revive|marker:kanto:CeruleanCave_B1F:item:1]] in the northeast.",
            "Surf around the lake to the island in the west. **Save** in front of [[Mewtwo|marker:kanto:CeruleanCave_B1F:legend:2]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Mewtwo Lv. 70",
              "text": "A Psychic type with Psychic, Swift, Recover and Safeguard. **Dark** types are immune to Psychic, and Steel types resist both attacks. Safeguard protects it from status problems for five turns, so put it to **sleep** as early as possible. It stops Recover and makes catching easier. Then use Ultra Balls, or Timer Balls after many turns."
            },
            {
              "kind": "missable",
              "label": "The only Mewtwo",
              "text": "It does not come back after a defeat. The Master Ball is well spent here if you do not want to use it on your roaming beast."
            }
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Snorlax",
          "why": "Takes Psychic well and can use Yawn."
        },
        {
          "species": "Parasect",
          "why": "Cerulean Cave or Mt. Moon's Paras. Spore never misses."
        },
        {
          "species": "Wobbuffet",
          "why": "Cerulean Cave. Mirror Coat returns Psychic with double damage."
        }
      ],
      "unlocks": [
        "Mewtwo"
      ]
    },
    {
      "id": "p09",
      "title": "Legendary Birds & the Roaming Beast",
      "summary": "Catch the legendary birds you left behind and hunt the beast that roams Kanto.",
      "areas": [
        "MAP_ROUTE10",
        "MAP_POWER_PLANT",
        "MAP_SEAFOAM_ISLANDS_B4F",
        "MAP_MT_EMBER_SUMMIT"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "The three birds",
          "zone": "MAP_POWER_PLANT",
          "steps": [
            "[[Zapdos|marker:kanto:PowerPlant:legend:5]] is in the **Power Plant**. Surf down the river at Route 10.",
            "[[Articuno|marker:kanto:SeafoamIslands_B4F:legend:2]] is on **B4F of the Seafoam Islands**, behind the boulder puzzle.",
            "[[Moltres|marker:sevii:MtEmber_Summit:legend:0]] is at the top of **Mt. Ember** on One Island.",
            "All three are at Lv. 50 and appear only once. Save in front of each. Sleep and low HP are the key, and Timer Balls help in long battles."
          ]
        },
        {
          "title": "The roaming beast",
          "zone": "MAP_ROUTE10",
          "intro": "One beast at Lv. 50 moves from route to route in Kanto after the Network Machine is finished.",
          "steps": [
            "It is **Entei** if you chose Bulbasaur, **Raikou** if you chose Squirtle and **Suicune** if you chose Charmander.",
            "Put a Pokémon at **Lv. 49 or 50** first and use a **Max Repel**. Only the beast is strong enough to appear then.",
            "Go back and forth between a route and a building next to it, for example on Route 7, and walk a few steps in the grass each time.",
            "After the first meeting, your Pokédex shows where it is. It changes its place whenever you go to another area, and it jumps far away if you fly.",
            "Its HP and status stay the same after it flees. Paralyze it first, then wear it down over several meetings."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Roar can delete Raikou and Entei",
              "text": "In FireRed and LeafGreen, if Raikou or Entei ends the battle with **Roar**, it is gone from your save file for good. Use the **Master Ball** at the first meeting, or put it to sleep or use Taunt before it can act. Suicune does not know Roar."
            },
            {
              "kind": "tip",
              "label": "Keep it in battle",
              "text": "**Mean Look** (Misdreavus, Murkrow), **Block** (Snorlax) and Wobbuffet's **Shadow Tag** stop it from fleeing, but they do not stop Roar."
            }
          ]
        },
        {
          "title": "Not reachable without an event",
          "zone": "MAP_ROUTE10",
          "steps": [
            "**Navel Rock** (Ho-Oh and Lugia) needs the **MysticTicket**, and **Birth Island** (Deoxys) needs the **AuroraTicket**. Nintendo gave out both only at special events, so you cannot visit these islands in a normal game."
          ]
        }
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Misdreavus",
          "why": "LeafGreen only, Lost Cave. Mean Look at Lv. 23."
        },
        {
          "species": "Murkrow",
          "why": "FireRed only, Lost Cave. Taunt at Lv. 40 stops Roar, Mean Look follows at Lv. 48."
        },
        {
          "species": "Wobbuffet",
          "why": "Ruin Valley or Cerulean Cave. Shadow Tag works from the first turn."
        },
        {
          "species": "Parasect",
          "why": "Spore keeps the three birds asleep."
        }
      ],
      "unlocks": [
        "Zapdos",
        "Articuno",
        "Moltres",
        "Raikou / Entei / Suicune"
      ]
    },
    {
      "id": "p12",
      "title": "Pokémon League Rematch",
      "summary": "Return to Indigo Plateau and beat the Elite Four and the Champion with their strongest teams.",
      "areas": [
        "MAP_INDIGO_PLATEAU_EXTERIOR",
        "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
        "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
        "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
        "MAP_POKEMON_LEAGUE_LANCES_ROOM",
        "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM"
      ],
      "levelCap": 75,
      "sections": [
        {
          "title": "Preparation",
          "zone": "MAP_INDIGO_PLATEAU_EXTERIOR",
          "steps": [
            "The new teams appear after Celio's machine is finished. They are around **twelve levels** stronger than before and include Pokémon from Johto.",
            "Train until your team is between **Lv. 65 and 70**. Cerulean Cave has the highest wild levels, and the VS Seeker lets you repeat the trainers in Sevault Canyon and on Kindle Road.",
            "Stock up on Full Restores, Revives and Full Heals, and save."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Exact teams",
              "text": "Open the **Rematch** tab on each boss card below to see all moves."
            }
          ]
        },
        {
          "title": "Lorelei and Bruno",
          "zone": "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
          "steps": [
            "Lead with an Electric type against Lorelei and keep a Fighting or Fire type for Piloswine and Jynx.",
            "For Bruno, bring a strong Water type and a Psychic or Flying type."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Lorelei, second team",
              "text": "[[Lorelei|marker:kanto:PokemonLeague_LoreleisRoom:trainer:0]] has **Dewgong Lv. 64**, **Cloyster Lv. 63**, **Piloswine Lv. 63**, **Jynx Lv. 66** and **Lapras Lv. 66**. Electric still works on three of them, but not on **Piloswine**, which is part Ground. Use Water, Fighting, Fire or Grass there."
            },
            {
              "kind": "boss",
              "label": "Bruno, second team",
              "text": "[[Bruno|marker:kanto:PokemonLeague_BrunosRoom:trainer:0]] has **Steelix Lv. 65**, **Hitmonchan Lv. 65**, **Hitmonlee Lv. 65**, **Steelix Lv. 66** and **Machamp Lv. 68**. Water, Fire, Ground and Fighting beat Steelix. Grass no longer does extra damage. Psychic and Flying cover the rest."
            }
          ]
        },
        {
          "title": "Agatha and Lance",
          "zone": "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
          "steps": [
            "Carry Full Heals against Agatha's Hypnosis and Toxic. A fast Psychic type and a Dark type share the work.",
            "Against Lance, an Ice Beam user is worth more than anything else."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Agatha, second team",
              "text": "[[Agatha|marker:kanto:PokemonLeague_AgathasRoom:trainer:0:1]] has **Gengar Lv. 66**, **Crobat Lv. 66**, **Misdreavus Lv. 65**, **Arbok Lv. 68** and **Gengar Lv. 70**. Psychic does not hurt **Misdreavus** more than usual, because it is a pure Ghost type. Dark and Ghost moves work on it."
            },
            {
              "kind": "boss",
              "label": "Lance, second team",
              "text": "[[Lance|marker:kanto:PokemonLeague_LancesRoom:trainer:0]] has **Gyarados Lv. 68**, **Dragonite Lv. 66**, **Kingdra Lv. 66**, **Aerodactyl Lv. 70** and **Dragonite Lv. 72**. Ice does four times the damage to both Dragonite. **Kingdra** is only weak to Dragon moves, so use your strongest neutral attacks."
            }
          ]
        },
        {
          "title": "Champion",
          "zone": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "steps": [
            "Heal, revive and save one last time. He leads with a different team than in your first battle.",
            "After the win, your team enters the Hall of Fame again. You can repeat the League as often as you like for money and experience."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Champion, second team",
              "text": "Your [[rival|marker:kanto:PokemonLeague_ChampionsRoom:trainer:0]] has **Heracross Lv. 72**, **Alakazam Lv. 73**, **Tyranitar Lv. 72**, his **starter Lv. 75** and two of Exeggutor, Gyarados and Arcanine at Lv. 73. Flying does four times the damage to Heracross, and Fighting does four times the damage to Tyranitar.",
              "after": 1
            }
          ]
        }
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
          "name": "Elite Four Lorelei"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
          "name": "Elite Four Bruno"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
          "name": "Elite Four Agatha"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_LANCES_ROOM",
          "name": "Elite Four Lance"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "name": "Champion (Rival)"
        }
      ],
      "recommended": [
        {
          "species": "Heracross",
          "why": "Pattern Bush. Beats Bruno's Steelix, Tyranitar and Alakazam."
        },
        {
          "species": "Tyranitar",
          "why": "From Larvitar at Lv. 55. Good against Agatha, Lance's Aerodactyl and Alakazam."
        },
        {
          "species": "Mewtwo",
          "why": "Cerulean Cave. The strongest attacker you can bring."
        },
        {
          "species": "Lapras",
          "why": "Ice Beam for both Dragonite."
        }
      ],
      "unlocks": [
        "League Rematch Hall of Fame"
      ]
    }
  ]
};
