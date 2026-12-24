window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["sv"] = window.GAME_DATA["sv"] || {};
window.GAME_DATA["sv"].guide = {
  "title": "Pokémon Scarlet Walkthrough",
  "intro": "A chapter-by-chapter route through **Pokémon Scarlet**: the eight Gyms, the five Titans, the five Team Star bases, the League, Area Zero, and both parts of **The Hidden Treasure of Area Zero**. Paldea is open, so you can go anywhere, but wild Pokémon and bosses do **not** scale to your level. This order follows their levels. Teams on the map come from the game's own data. Evolutions marked **(Mod)** in the Pokédex belong to the no-trade evolutions mod.",
  "chapters": [
    {
      "id": "sv01",
      "title": "Cabo Poco",
      "summary": "The story opens in Cabo Poco, a small seaside town on the southern coast of Paldea. Director Clavell brings your first partner to the door, and your neighbour Nemona wants a battle before you have even left for school.",
      "areas": [
        "paldea:a_w01"
      ],
      "levelCap": 5,
      "sections": [
        {
          "title": "At home in Cabo Poco",
          "marker": "sv:gift:starter",
          "intro": "Create your character, then you wake up in your room on the day you start at the academy.",
          "steps": [
            "Talk to your mother downstairs. The doorbell rings and it is **Director Clavell**, who has come in person because your school papers were late.",
            "Go back upstairs and take your bag and hat from the bed. You cannot leave without them.",
            "Outside, Clavell lets three Pokémon walk around the garden with you: [[Sprigatito, Fuecoco and Quaxly|marker:sv:gift:starter]]. You do not choose yet.",
            "Clavell also hands over the **Rotom Phone**. It holds your map, your profile and, later, the Pokédex."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Which partner?",
              "text": "All three can finish the game. **Fuecoco** has the easiest start, because Fire does well against the first Gyms. **Sprigatito** is fast and hits hard. **Quaxly** sits between them. See [[Fuecoco|dex:Fuecoco]], [[Sprigatito|dex:Sprigatito]] and [[Quaxly|dex:Quaxly]] for their moves and evolutions."
            }
          ]
        },
        {
          "title": "Down to Nemona's house",
          "zone": "paldea:a_w01",
          "steps": [
            "Before you follow Clavell, search the town. There is a Poké Ball behind the large tree, a Potion behind your house, an Antidote next to the vegetable garden and another Poké Ball north of the white stairs.",
            "Walk down the hill to the big house by the water. Here you pick your partner for good.",
            "**Nemona** comes out. She is the student council president and already a Champion, but she starts a new team so that the two of you can grow together.",
            "Then she picks the partner that is **weak** to yours: Quaxly if you chose Sprigatito, Sprigatito if you chose Fuecoco, and Fuecoco if you chose Quaxly."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nemona",
              "text": "A single Lv. 5 Pokémon on the beach behind her house. She holds the partner your own type beats, so a few attacks are enough. Try the Potion if you want to see how the Bag works in battle."
            }
          ]
        },
        {
          "title": "The Pokédex and the first money",
          "steps": [
            "After the battle Clavell installs the **Pokédex app**. It pays out a small reward for every ten species you register, so catch one of everything.",
            "Your mother gives you ₽10,000, a **Sandwich** and five Potions. Keep the Sandwich: you need it very soon.",
            "Leave town by the path to the north, where Nemona is waiting to teach you how to catch Pokémon."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Levels and obedience",
              "text": "Without a Gym Badge, a Pokémon only listens to you reliably if it was caught at Lv. 20 or lower. Each Badge raises that limit by five levels."
            }
          ]
        }
      ],
      "tips": [
        "The rewards for the Pokédex are not sent to you. Open the app now and then and collect them.",
        "Once you have seen a Pokémon, its Pokédex page shows where it lives, even before you catch it."
      ],
      "bosses": [
        {
          "name": "Nemona (first battle)"
        }
      ],
      "recommended": [
        {
          "species": "Fuecoco",
          "why": "Beats the Bug and Grass Gyms and later becomes a bulky Fire and Ghost type."
        },
        {
          "species": "Sprigatito",
          "why": "Fast Grass attacker that turns into a Grass and Dark type."
        },
        {
          "species": "Quaxly",
          "why": "Water starter that gains Fighting, handy against Normal and Steel bosses."
        }
      ],
      "unlocks": [
        "First partner"
      ]
    },
    {
      "id": "sv02",
      "title": "Poco Path, Inlet Grotto & Los Platos",
      "summary": "Nemona walks you up Poco Path to the lighthouse. On the way you fall off a cliff, feed your lunch to a strange dragon and follow it through Inlet Grotto.",
      "areas": [
        "paldea:a_w01"
      ],
      "levelCap": 8,
      "sections": [
        {
          "title": "Poco Path",
          "zone": "paldea:a_w01",
          "steps": [
            "Nemona gives you five **Poké Balls** and shows you how to catch a Lechonk. When you have caught something yourself, she adds ten more.",
            "Press ZR to throw your partner's ball at a wild Pokémon. If you hit it from behind, it loses its first turn. Hold ZL to lock on, and press B to crouch and get closer.",
            "Fill two or three places in the team here. [[Fletchling|dex:Fletchling]], [[Pawmi|dex:Pawmi]], [[Hoppip|dex:Hoppip]] and [[Tarountula|dex:Tarountula]] all live in the grass, and [[Buizel|dex:Buizel]] and [[Wingull|dex:Wingull]] near the water.",
            "Not far from the lighthouse you hear a cry. Go to the broken fence on the cliff and look down: the ground gives way."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "An early Ralts or Happiny",
              "text": "Fixed Pokémon stand in the same places for everyone. Look for [[Ralts|dex:Ralts]] and [[Happiny|dex:Happiny]] in this Area. Both are small and easy to miss."
            }
          ]
        },
        {
          "title": "The beach",
          "steps": [
            "You land next to an exhausted dragon that is being bothered by two **Houndour**.",
            "Open the Bag and give it the **Sandwich** from your mother. This is **Koraidon**, and it follows you from here on.",
            "Search the beach for items, then walk after it into the cave. Nemona calls and says she will wait at the other end."
          ]
        },
        {
          "title": "Inlet Grotto",
          "intro": "A straight cave with a few side pockets. Koraidon breaks or jumps past anything you cannot pass.",
          "steps": [
            "Pick up the Potion near the entrance and follow Koraidon while it smashes the boulders in the way.",
            "Search around the stone pillar in the larger room for a Poké Ball and another Potion.",
            "Further in, a pack of Houndour appears, and with it a **Lv. 40 Houndoom**. You do not have to fight it. Run after Koraidon.",
            "At the end Koraidon leaps up to the ledge where Nemona is waiting. She gives you [[TM032 Swift|marker:sv:paldea:itemball_rare_area01_3]], a move that never misses."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Do not battle the Houndoom",
              "text": "It is 30 levels above you. The chase is part of the story, so keep moving and you are safe."
            }
          ]
        },
        {
          "title": "The lighthouse",
          "marker": "sv:boss:pepper_00",
          "steps": [
            "**Arven** is standing at the lab next to the lighthouse. He knows this Koraidon and is not happy to see it with you.",
            "He asks for a battle before he lets you keep it.",
            "When you win, he hands you Koraidon's Poké Ball. It does not battle, and you cannot ride it yet.",
            "Climb the ladder to the top of the lighthouse with Nemona for a first look at Mesagoza."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Arven",
              "text": "One Skwovet at Lv. 5. It is a Normal type with weak attacks, and your partner beats it alone."
            }
          ]
        },
        {
          "title": "Los Platos",
          "steps": [
            "Follow the road north to Los Platos and register the [[Pokémon Center|marker:sv:pc:PC_02]]. From now on you can fly to every Pokémon Center you have visited.",
            "Learn the three counters: healing is free, the **Poké Mart** takes money or **LP** (one LP is worth one ₽), and the **TM Machine** makes TMs out of LP and materials that wild Pokémon drop.",
            "Nemona gives you 5,000 LP and some materials to try the machine.",
            "She also shows **Let's Go**: press R and your lead Pokémon walks ahead, picks up items and fights weak wild Pokémon alone.",
            "Buy a snack at the ice cream stand if you like. The Meal Power lasts 30 minutes and can raise your catch rate or experience."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Collect as you walk",
              "text": "Pokémon beaten in Let's Go still drop materials and still give some experience. Send your lead ahead whenever you cross grass."
            }
          ]
        }
      ],
      "tips": [
        "Items lie on the ground as red balls. The yellow ones hold TMs, and they are always worth a detour.",
        "Glowing spots on the ground hold small items and come back every day."
      ],
      "bosses": [
        {
          "name": "Arven (first battle)"
        }
      ],
      "recommended": [
        {
          "species": "Fletchling",
          "why": "Common right away and grows into a Fire and Flying type, great for the first Gyms."
        },
        {
          "species": "Pawmi",
          "why": "Early Electric type that gains Fighting when it evolves."
        },
        {
          "species": "Azurill",
          "why": "Evolves into Azumarill, a sturdy Water and Fairy type."
        }
      ],
      "unlocks": [
        "Pokémon Centers",
        "TM Machine"
      ]
    },
    {
      "id": "sv03",
      "title": "Mesagoza & Naranja Academy",
      "summary": "The road to Mesagoza, a first look at the Tera Orb, and the school day that starts all three stories: the Gyms, the Titans and Team Star.",
      "areas": [
        "paldea:a_w01",
        "paldea:a_w04"
      ],
      "levelCap": 10,
      "sections": [
        {
          "title": "The road to Mesagoza",
          "zone": "paldea:a_w01",
          "steps": [
            "Walk north from Los Platos and visit the [[Mesagoza (South) Pokémon Center|marker:sv:pc:PC_03]].",
            "Talk to the **Pokémon League representative** in the suit. Beat **four** Trainers in South Province (Area One) and he gives you TM082 Thunder Wave. There is one of these people in nearly every Area, each with a prize.",
            "Trainers in Paldea never stop you. Talk to them yourself if you want the money and the experience.",
            "Collect the TMs you can reach on the way: [[TM131 Pollen Puff|marker:sv:paldea:itemball_rare_area01_2]], [[TM007 Protect|marker:sv:paldea:itemball_rare_area01_8]] and [[TM100 Dragon Dance|marker:sv:paldea:itemball_rare_area01_6]]."
          ]
        },
        {
          "title": "Nemona at the gate",
          "marker": "sv:boss:rival_02_kusa",
          "steps": [
            "Nemona waits at the south gate of Mesagoza and wants a second battle. She shows you **Terastallization** for the first time.",
            "She gives you three Revives afterwards, whether you win or lose."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nemona",
              "text": "She Terastallizes her partner (Lv. 8), which makes its attacks of its own type stronger. Pawmi at Lv. 9 is an Electric type. A Ground move beats Pawmi, for example from [[Paldean Wooper|dex:Paldean Wooper]]. You keep going even if you lose."
            }
          ]
        },
        {
          "title": "Mesagoza",
          "intro": "The capital of Paldea, built around the academy. Come back often, because the best shops are here.",
          "steps": [
            "Go through the south gate to the main square, then up the long stairs to the academy.",
            "On the stairs, two **Team Star Grunts** are bothering a girl with an Eevee backpack. Step in and beat the first one's **Shroodle**.",
            "Nemona gives you a **Tera Orb** so that you can beat the second Grunt's **Yungoos** with a Terastallized partner.",
            "Before or after school, look at the shops. **Delibird Presents** sells held items, and there are three of them in the city."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "The Tera Orb",
              "text": "You can Terastallize once per battle, and then the Orb is empty. A Pokémon Center recharges it, and so does a Tera Raid crystal that you have not touched before."
            }
          ]
        },
        {
          "title": "First day at Naranja Academy",
          "steps": [
            "Meet the staff in the Entrance Hall, then go to homeroom **1-A** with Mr. Jacq. He upgrades your Pokédex.",
            "Nemona calls you to the Staff Room to meet **Geeta**, the head of the Pokémon League, and explains the Gyms. This story is called **Victory Road**.",
            "In the Cafeteria **Arven** asks for help with five Titans that guard the Herba Mystica. This is the **Path of Legends**.",
            "A voice named **Cassiopeia** calls your phone and asks you to bring down the five Team Star bases. This is **Starfall Street**.",
            "In the Director's office you get a video call from **Professor Sada**, who wants you to look after Koraidon.",
            "Go to your room in the dormitory and sleep. A few days later the **Treasure Hunt** begins in the schoolyard."
          ]
        },
        {
          "title": "Koraidon and the open road",
          "zone": "paldea:a_w04",
          "steps": [
            "Outside the city, press the + button to ride Koraidon. It runs, and with B it jumps a short way.",
            "The whole region is open now. This walkthrough follows the **level** of the bosses, so the first stop is the Gym in Cortondo, through the **west gate**.",
            "The east gate leads to the first Titan. It is only one level higher, so the order of these two does not matter much."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Levels do not adapt",
              "text": "Gyms, Titans and bases keep their level wherever you go first. If wild Pokémon are suddenly 15 levels above you, turn around."
            }
          ]
        }
      ],
      "tips": [
        "The academy has classes, and each finished course gives you a few useful items. New lessons open with every couple of Badges.",
        "The save menu also makes a backup. If something goes wrong, hold Up, X and B on the title screen to load it."
      ],
      "bosses": [
        {
          "name": "Nemona (second battle)"
        }
      ],
      "recommended": [
        {
          "species": "Paldean Wooper",
          "why": "Poison and Ground type found on the way to Mesagoza. Very sturdy once it evolves."
        },
        {
          "species": "Gastly",
          "why": "Appears in this area at night and hits hard from early on."
        }
      ],
      "unlocks": [
        "Tera Orb",
        "Koraidon ride",
        "Treasure Hunt"
      ]
    },
    {
      "id": "sv04",
      "title": "Cortondo Gym (Katy)",
      "summary": "Through the olive groves of South Province to Cortondo and the first Gym Leader, the Bug specialist Katy.",
      "areas": [
        "paldea:a_w04"
      ],
      "levelCap": 15,
      "sections": [
        {
          "title": "South Province (Area Two)",
          "zone": "paldea:a_w04",
          "steps": [
            "Leave Mesagoza through the west gate. A girl with an Eevee sits at a picnic table outside. She gives you ingredients, and her picnic heals your team for free.",
            "Visit the [[South Province (Area Two) Pokémon Center|marker:sv:pc:PC_06]] on the way.",
            "Climb the cliff to the north-northwest of it to reach the **watchtower**. It becomes a point you can fly to, and on the top floor stands a chest: it is a **Gimmighoul** in its Chest Form.",
            "Good catches here are [[Mareep|dex:Mareep]], [[Starly|dex:Starly]], [[Smoliv|dex:Smoliv]] and [[Maschiff|dex:Maschiff]]. The [[Fire Tera Fletchling|marker:sv:fix:paldea:area04_01]] at Lv. 15 is an excellent choice for this Gym.",
            "Pick up [[TM072 Electro Ball|marker:sv:paldea:itemball_rare_area04_01]], [[TM042 Night Shade|marker:sv:paldea:itemball_rare_area04_02]] and [[TM040 Air Cutter|marker:sv:paldea:itemball_rare_area04_03]]."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Gimmighoul",
              "text": "The chest attacks when you open it. Beat it for 50 coins or more, or catch it. You need **999 Gimmighoul Coins** to evolve [[Gimmighoul|dex:Gimmighoul]], so collect them all through the game."
            }
          ]
        },
        {
          "title": "Tera crystals",
          "steps": [
            "Shining crystals in the field are **Tera Raid Battles**. You can take them on with three helpers controlled by the game.",
            "One and two star raids are fine at this level, and they pay with Exp. Candy and Tera Shards.",
            "The first time you touch each crystal you also get some LP, even if you do not battle."
          ]
        },
        {
          "title": "Cortondo",
          "steps": [
            "Heal at [[Cortondo (East)|marker:sv:pc:PC_07]]. The League representative here wants **five** wins in Area Two and gives you TM027 Aerial Ace. A Flying move is just what you need for the Gym.",
            "Look into [[Delibird Presents|marker:sv:shop:C01_LEFT_DELIBIRD_02]] and the other shops of the town.",
            "A boy west of the Gym trades his Snom for any Flabébé. Snom is hard to find this early.",
            "Register at the Gym. Nemona is there and gives you three Super Potions."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Gym Test: Olive Roll",
              "text": "Push a giant olive from the start to the goal on the field north of the town, near [[Cortondo (West)|marker:sv:pc:PC_08]]. Push from the middle so that it rolls straight. You can ride Koraidon while you do it. Two Trainers with rows of Smoliv block the shortcuts and step aside if you beat them: **Esmeralda** (Kricketune, Lv. 13) and **Antonio** (Venonat, Lv. 13). Antonio's gate leads almost straight to the goal."
            }
          ]
        },
        {
          "title": "Gym Leader Katy",
          "marker": "sv:boss:gym_mushi_leader_01",
          "steps": [
            "Report back to the Gym, heal and start the battle. It takes place on the open floor above Katy's own patisserie.",
            "Use Fire, Flying or Rock moves. A Fuecoco or a Fletchling does the work alone.",
            "Winning gives you the **Bug Badge**. Pokémon up to **Lv. 25** obey you now, and the shops sell more. You also get **TM021 Pounce**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Katy",
              "text": "**Nymble** and **Tarountula** at Lv. 14 are ordinary Bug types, but Nymble knows Double Kick, which hurts Normal, Rock and Ice types. **Teddiursa** at Lv. 15 becomes a **Bug** type when she uses her Tera Orb. After that, Fighting moves no longer hit it for double damage, so stay with Fire, Flying or Rock. Its Fury Cutter doubles in power each time it hits: finish it quickly."
            }
          ]
        }
      ],
      "tips": [
        "Bug moves are weak against Fire, Flying, Poison, Fighting, Fairy, Ghost and Steel. Any of these can take Fury Cutter.",
        "Heal before you report to the Gym desk, because you go straight from there to the battle."
      ],
      "bosses": [
        {
          "name": "Gym Leader Katy"
        }
      ],
      "recommended": [
        {
          "species": "Fletchling",
          "why": "Flying moves beat every Pokémon Katy has."
        },
        {
          "species": "Starly",
          "why": "Strong Flying attacker that lasts the whole game."
        },
        {
          "species": "Smoliv",
          "why": "Grass and Normal type that is useful for the next few Water and Rock foes."
        }
      ],
      "unlocks": [
        "Bug Badge (Pokémon up to Lv. 25 obey)",
        "TM021 Pounce"
      ]
    },
    {
      "id": "sv05",
      "title": "Stony Cliff Titan: Klawf",
      "summary": "The Path of Legends starts east of Mesagoza. A giant crab lives on the cliffs there, and Koraidon learns to run faster.",
      "areas": [
        "paldea:a_w08"
      ],
      "levelCap": 16,
      "sections": [
        {
          "title": "South Province (Area Three)",
          "zone": "paldea:a_w08",
          "steps": [
            "Leave Mesagoza by the east gate. A man with a Pikachu has a picnic outside, and he heals your team.",
            "Go to the [[South Province (Area Three) Pokémon Center|marker:sv:pc:PC_16]] and talk to the League representative. The prize for his Trainers is a **Shell Bell**, which heals the holder a little with every attack.",
            "Arven calls when you come near the first Titan. Listen to him: you will battle together.",
            "Climb to the **watchtower** north of the road, about halfway to Artazon. Another Gimmighoul chest waits on top.",
            "Pokémon worth a place in the team are [[Nacli|dex:Nacli]], [[Shinx|dex:Shinx]], [[Rookidee|dex:Rookidee]] and [[Makuhita|dex:Makuhita]].",
            "Take [[TM010 Ice Fang|marker:sv:paldea:itemball_rare_area07_10]], [[TM086 Rock Slide|marker:sv:paldea:itemball_rare_area08_11]] and the [[Moon Stone|marker:sv:paldea:itemball_area08_10]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "A fast source of experience",
              "text": "There are 17 Trainers in this Area between Lv. 11 and 17. Beat them before the Titan, and you are also ready for Artazon."
            }
          ]
        },
        {
          "title": "The Stony Cliff Titan",
          "marker": "sv:ev:nusi_962_01",
          "steps": [
            "The Titan sits on a tall rock wall east of the watchtower. Walk up to it and it climbs away.",
            "Take the ramp on the east side. When you get to the top, **Klawf** jumps at you and the battle begins.",
            "When its HP runs out it flees along the cliff. Follow it on foot or on Koraidon.",
            "In the corner it smashes a hole into the rock, eats the glowing herb inside and gets its strength back. Arven arrives."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Klawf, first round",
              "text": "Lv. 16, a pure **Rock** type with far more HP than usual. Use Water, Grass, Fighting, Ground or Steel. Its Ability **Anger Shell** raises Attack, Sp. Atk and Speed when its HP falls below half, but lowers its defences, so save your best attack for the second half.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Klawf, second round",
              "text": "The same crab with full HP, twice as much as before, but now it is two against one. Arven brings a **Shellder** with Water Gun, and it heals both of you a little with Life Dew. Your Tera Orb is charged again for this round. Heal your team while you follow the Titan."
            }
          ]
        },
        {
          "title": "The Sweet Herba Mystica",
          "steps": [
            "Enter the cave and look at the herb. Arven checks it against a book he carries and makes sandwiches with it.",
            "Koraidon comes out of its ball and eats your share. It gets one of its old powers back.",
            "Arven gives you the **Rock Badge**, one of five Titan Badges.",
            "Professor Sada calls and explains the new power: **Dash**. Press the left stick while you ride to run much faster.",
            "Dash into trees. Sometimes a Pokémon falls out."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "The Titan can be caught",
              "text": "Come back to where you fought it for the first time. The [[former Titan Klawf|marker:sv:ev:nusi_962_02]] now stands around like any other Pokémon, with a Titan Mark. There is only one."
            }
          ]
        }
      ],
      "tips": [
        "Titans do not Terastallize, but you can, once in each round.",
        "Pokémon that faint in a Titan battle can be revived between the rounds."
      ],
      "bosses": [
        {
          "name": "Stony Cliff Titan: Klawf"
        }
      ],
      "recommended": [
        {
          "species": "Makuhita",
          "why": "Fighting type found right here that hits Klawf for double damage."
        },
        {
          "species": "Shinx",
          "why": "Solid Electric type for the Flying and Water bosses that follow."
        },
        {
          "species": "Nacli",
          "why": "Tough Rock type with great late-game bulk."
        }
      ],
      "unlocks": [
        "Rock Badge",
        "Koraidon: Dash"
      ]
    },
    {
      "id": "sv06",
      "title": "Artazon Gym (Brassius)",
      "summary": "Artazon is the town of flowers and art. Its Gym Leader, Brassius, hides a surprise behind his last Pokémon.",
      "areas": [
        "paldea:a_w08",
        "paldea:a_w07"
      ],
      "levelCap": 17,
      "sections": [
        {
          "title": "On the way to Artazon",
          "zone": "paldea:a_w08",
          "steps": [
            "Follow the road east from the watchtower. Rest at [[Artazon (West)|marker:sv:pc:PC_19]] and register it.",
            "If your team is under Lv. 15, stay in the hills around the town for a while. [[Fletchling|dex:Fletchling]], [[Rookidee|dex:Rookidee]] and [[Charcadet|dex:Charcadet]] all help with this Gym.",
            "For more to explore, South Province (Area Five) lies to the south. It has [[TM076 Rock Blast|marker:sv:paldea:itemball_rare_area01_9]], [[TM046 Avalanche|marker:sv:paldea:itemball_rare_area15_11]] and [[TM073 Drain Punch|marker:sv:paldea:itemball_rare_area07_5]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Eviolite",
              "text": "The League representative at the [[South Province (Area Five) Pokémon Center|marker:sv:pc:PC_17]] wants **seven** wins in that Area and gives you an **Eviolite**. It raises Defense and Sp. Def of a Pokémon that can still evolve by half."
            }
          ]
        },
        {
          "title": "Artazon",
          "steps": [
            "Look at the hedge maze north of the town and the large windmill in the middle.",
            "Enter the Gym on the south side. Nemona happens to be there and gives you three **Ethers**.",
            "Register, then talk to the staff member at the **Sunflora Lawn**, the fenced field just east of the Gym.",
            "With ten Sunflora behind you, return to the lawn, talk to the staff member and report to the Gym."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Gym Test: Sunflora Hide-and-Seek",
              "text": "Find **ten** Sunflora in the town and bring them back to the lawn. Look behind houses, between the flower beds and in the maze. The ones you find follow you in a line. A few of them want a battle first, and they join you when they are beaten.",
              "after": 3
            }
          ]
        },
        {
          "title": "Gym Leader Brassius",
          "marker": "sv:boss:gym_kusa_leader_01",
          "steps": [
            "The battle court is in the middle of the town, in front of the windmill.",
            "Bring Fire, Flying, Bug, Ice or Poison moves for the first two Pokémon, and Fire or Flying for the last one.",
            "The prize is the **Grass Badge** and **TM020 Trailblaze**. Pokémon up to **Lv. 30** obey you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Brassius",
              "text": "**Petilil** and **Smoliv** at Lv. 16 are easy. **Sudowoodo** at Lv. 17 is a Rock type that turns into a **Grass** type at once. That removes its weakness to Water, Grass and Ground and makes it weak to Fire, Flying, Ice, Bug and Poison. It still knows **Rock Throw**, which hurts Fire, Flying, Ice and Bug types, so send something that can take one hit, or a Poison type."
            }
          ]
        },
        {
          "title": "A visit from the Elite Four",
          "steps": [
            "Back in the Gym, a man in a suit speaks to you. This is **Hassel**, art teacher at the academy and one of the Elite Four.",
            "Ride to the watchtower in the northeast afterwards, on the cliff above Levincia. It has another Gimmighoul chest."
          ]
        }
      ],
      "tips": [
        "Two Badges open new lessons at the academy. The first exams give Exp. Candy.",
        "A Pokémon's Tera Type is on its summary page. Most wild Pokémon have the same type as their normal one, so an unusual one is worth a look."
      ],
      "bosses": [
        {
          "name": "Gym Leader Brassius"
        }
      ],
      "recommended": [
        {
          "species": "Rookidee",
          "why": "Flying type that evolves into the very sturdy Corviknight."
        },
        {
          "species": "Growlithe",
          "why": "Fire type found in South Province (Area Three)."
        }
      ],
      "unlocks": [
        "Grass Badge (Pokémon up to Lv. 30 obey)",
        "TM020 Trailblaze"
      ]
    },
    {
      "id": "sv07",
      "title": "Open Sky Titan: Bombirdier",
      "summary": "Back west for the Open Sky Titan, which throws boulders down a mountain road. Koraidon learns to swim.",
      "areas": [
        "paldea:a_w09"
      ],
      "levelCap": 20,
      "sections": [
        {
          "title": "West Province (Area One)",
          "zone": "paldea:a_w09",
          "steps": [
            "Leave Cortondo to the northwest. A woman with a Polteageist sits under a tree, gives you ingredients and heals your team.",
            "Follow the road over the bridge and up to the [[Central Pokémon Center|marker:sv:pc:PC_09]].",
            "Southwest of it the path splits. Go north, and Arven calls to warn you about falling boulders.",
            "West of the Center, close to the western bridge, a man with a Goomy offers another free picnic. It is the last rest before the Titan.",
            "This Area is large and full of TMs. [[TM055 Dig|marker:sv:paldea:itemball_rare_area12_2]], [[TM125 Flamethrower|marker:sv:paldea:itemball_rare_area09_45]], [[TM097 Fly|marker:sv:paldea:itemball_rare_area09_25]] and [[TM113 Tailwind|marker:sv:paldea:itemball_rare_area09_02]] are all lying around, and so are two [[Thunder Stones|marker:sv:paldea:itemball_area09_35]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Team ideas",
              "text": "[[Rockruff|dex:Rockruff]], [[Mudbray|dex:Mudbray]], [[Capsakid|dex:Capsakid]] and [[Phanpy|dex:Phanpy]] are common here. A Rock type is the best answer to the Titan."
            }
          ]
        },
        {
          "title": "The mountain road",
          "steps": [
            "Cross the western bridge and ride uphill. **Bombirdier** drops boulders from the top, and they roll down the road in waves.",
            "Stay on Koraidon. If a boulder hits you there, you are only slowed down.",
            "Wait behind the large rocks for a wave to pass, then run to the next one.",
            "Two flat stones work as ramps. Jump over them, go around the last bend, and you are at the top."
          ]
        },
        {
          "title": "The Open Sky Titan",
          "marker": "sv:ev:nusi_959_01",
          "steps": [
            "It flies off and breaks open a cave in the cliff next to you. The herb inside heals it.",
            "Heal your team, then go after it. Arven climbs up behind you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Bombirdier, first round",
              "text": "Lv. 20, **Flying and Dark**. Use Electric, Rock, Ice or Fairy moves. Its Ability **Rocky Payload** makes its own Rock moves much stronger, so do not send Ice, Fire, Flying or Bug types into Rock Throw. A Rock or Steel type is safest.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Bombirdier, second round",
              "text": "Arven brings **Nacli** (Lv. 19), a Rock type that takes little damage from it. The Titan now has twice as much HP. Your Tera Orb is charged again, so use it."
            }
          ]
        },
        {
          "title": "The Bitter Herba Mystica",
          "steps": [
            "Arven cooks again and shows you **Mabosstiff**, his oldest partner. It is badly hurt, and nothing has helped so far. According to a book from his mother's lab, the five herbs can heal any illness.",
            "You get the **Flying Badge**, and Koraidon can **swim** now. Ride into the water and it carries you. Press B to jump back out.",
            "Swimming opens every river and lake shore in the region, and the small islands on the coast.",
            "The [[former Titan Bombirdier|marker:sv:ev:nusi_959_02]] can be caught near the place of the first battle."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Come back later",
              "text": "Items, TMs and the former Titans stay where they are, so nothing here can be missed."
            }
          ]
        },
        {
          "title": "Toward the north",
          "steps": [
            "Visit the [[North Pokémon Center|marker:sv:pc:PC_11]]. Its League representative wants **nine** wins in this Area and gives you a **Clear Amulet**, which stops other Pokémon from lowering the holder's stats.",
            "East of it, above a field of ruins, stands a **watchtower**. [[TM039 Low Sweep|marker:sv:paldea:itemball_rare_area09_04]] lies on its second floor, and a Gimmighoul chest waits at the top."
          ]
        }
      ],
      "tips": [
        "Fighting types do well in the next chapter, so catch a [[Mankey|dex:Mankey]] or [[Makuhita|dex:Makuhita]] while you are here.",
        "You can swim with Koraidon, but wild Pokémon in the water can still start a battle."
      ],
      "bosses": [
        {
          "name": "Open Sky Titan: Bombirdier"
        }
      ],
      "recommended": [
        {
          "species": "Rockruff",
          "why": "Rock type that lives in this province."
        },
        {
          "species": "Pawmo",
          "why": "Electric attacks hit Bombirdier for double damage."
        }
      ],
      "unlocks": [
        "Flying Badge",
        "Koraidon: Swim"
      ]
    },
    {
      "id": "sv08",
      "title": "Team Star Dark Crew (Giacomo)",
      "summary": "The first Team Star base. Fight your way through the Dark Crew and beat its boss, Giacomo, and his armoured car.",
      "areas": [
        "paldea:a_w09"
      ],
      "levelCap": 21,
      "sections": [
        {
          "title": "Operation Starfall",
          "zone": "paldea:a_w09",
          "steps": [
            "Go northeast from the [[North Pokémon Center|marker:sv:pc:PC_11]]. At the first crossroads **Cassiopeia** calls and asks if you want to join **Operation Starfall**. Say yes.",
            "A man in an academy uniform has been listening. He calls himself **Clive**, and he wants to help.",
            "The plan is simple: beat the boss of each base, take the Star Badge, and the crew falls apart.",
            "The Segin Squad's base lies between the cliffs to the southeast. A Grunt at the gate attacks with a single Dark type and then runs inside."
          ]
        },
        {
          "title": "Before you ring the bell",
          "steps": [
            "Put your three best Pokémon in the **first three places**. Only these fight in the base.",
            "Good types are Fighting, Bug and Fairy. A [[Mankey|dex:Mankey]], a [[Riolu|dex:Riolu]] or a [[Makuhita|dex:Makuhita]] at Lv. 20 is ideal.",
            "Heal at the North Pokémon Center and save."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Star Barrage",
              "text": "Ring the bell to begin. Press **R** to send out your Pokémon: they fight alone, up to three at a time. You must beat **30 Pokémon in 10 minutes**. Aim each one at an enemy it can beat, because type matters here more than level. Heal at the **vending machines** or by talking to Clive. Press Y to leave if it goes wrong, and try again as often as you like."
            }
          ]
        },
        {
          "title": "Boss: Giacomo",
          "marker": "sv:boss:dan_aku_boss_01",
          "steps": [
            "When the counter reaches 30, Giacomo drives out of a tent on top of his **Starmobile**, and the usual battle rules are back.",
            "All six of your Pokémon can take part now."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Giacomo",
              "text": "**Pawniard** at Lv. 21 is Dark and Steel, so a Fighting move does **four times** the damage. Do not lower its stats, because its Ability **Defiant** then raises its Attack. After it comes the **Segin Starmobile**, a Dark type with a very large amount of HP. Its move **Wicked Torque** can put you to sleep, so carry Awakenings. Your Pokémon with Fighting moves keep hitting for double damage. Use the Tera Orb here."
            }
          ]
        },
        {
          "title": "After the battle",
          "steps": [
            "A flashback shows how the crew came together. Giacomo gives you his **Star Badge** and **TM062 Foul Play**.",
            "He tells you that Team Star is still waiting for its real leader, who disappeared a year and a half ago.",
            "Outside, Cassiopeia sends **5,000 LP** and unlocks more recipes for the **TM Machine**.",
            "**Penny**, the girl with the Eevee backpack, brings you a pack of TM materials."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "New TMs",
              "text": "After every base, look at a TM Machine. The new recipes include strong moves of the type you just beat."
            }
          ]
        }
      ],
      "tips": [
        "Auto battles in the base do not cost PP, and your Pokémon do not faint for good. They return to their balls, and you can heal them.",
        "If you run out of time, bring a better type and not only a higher level."
      ],
      "bosses": [
        {
          "name": "Team Star Boss Giacomo"
        }
      ],
      "recommended": [
        {
          "species": "Mankey",
          "why": "Fighting type from this province, and Pawniard takes quadruple damage from it."
        },
        {
          "species": "Makuhita",
          "why": "Bulky Fighting type if you skipped it earlier."
        }
      ],
      "unlocks": [
        "Dark Badge",
        "TM062 Foul Play",
        "New TM recipes"
      ]
    },
    {
      "id": "sv09",
      "title": "Levincia Gym (Iono)",
      "summary": "Levincia is the city of lights on the east coast. Nemona wants another battle, and Iono turns your Gym Test into a live show.",
      "areas": [
        "paldea:a_w16",
        "paldea:a_w15"
      ],
      "levelCap": 24,
      "sections": [
        {
          "title": "East Province (Area One)",
          "zone": "paldea:a_w15",
          "steps": [
            "Start from [[Artazon (East)|marker:sv:pc:PC_18]] and go north. You can swim straight across the rivers now.",
            "Register the [[East Province (Area One) Pokémon Center|marker:sv:pc:PC_20]]. The League representative there wants **five** wins in this Area and gives you **Loaded Dice**, which help moves that hit several times.",
            "Climb to the [[watchtower|marker:sv:fly:area15_yagura_01]] on the cliff for the view and a Gimmighoul chest.",
            "Take [[TM055 Dig|marker:sv:paldea:itemball_rare_area08_4]]. It is one of the best answers to the next Gym. [[TM125 Flamethrower|marker:sv:paldea:itemball_rare_area15_23]], [[TM135 Ice Beam|marker:sv:paldea:itemball_rare_area15_32]] and [[TM127 Play Rough|marker:sv:paldea:itemball_rare_area15_36]] lie in the west of the Area. If one is on a ledge that you cannot reach, come back for it later.",
            "You pass the gate of a **Team Star base**. Leave it for the next chapter."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Find a Ground type",
              "text": "Iono uses Electric types. [[Sandygast|dex:Sandygast]] lives on the beach near Levincia, and [[Paldean Wooper|dex:Paldean Wooper]] from the start of the game evolves at Lv. 20. A fixed [[Growlithe with a Ground Tera Type|marker:sv:fix:paldea:area16_02]] stands in the south of East Province (Area Two)."
            }
          ]
        },
        {
          "title": "Levincia",
          "zone": "paldea:a_w16",
          "steps": [
            "Register [[Levincia (South)|marker:sv:pc:PC_22]]. The League representative gives you **TM084 Stomping Tantrum**, a Ground move, for **six** wins in East Province (Area Two).",
            "Visit **Delibird Presents** for held items, **Chansey Supply** for Vitamins and [[Picnic-Knacks|marker:sv:shop:C03_RIGHT_PICNIC_01]] for sandwich ingredients.",
            "The [[lighthouse|marker:sv:fly:area16_lighthouse_01]] by the harbour is a point you can fly to.",
            "Enter the Gym. If this is your third Gym, **Nemona** calls, comes over and asks for a battle before the Gym Test."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nemona",
              "text": "**Rockruff** and **Pawmi** at Lv. 21, and her evolved partner at Lv. 22 with its own Tera Type. Pawmi knows Dig, so watch your Electric and Fire types. You can lose without any penalty. She gives you three Full Heals."
            }
          ]
        },
        {
          "title": "Gym Test: Where is Mr. Walksabout?",
          "steps": [
            "Register at the desk and go outside. Iono starts her stream and makes you the guest of the day.",
            "Your team is not healed after the test. Go to the Pokémon Center before you return to the Gym."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Find Director Clavell",
              "text": "You look through three street cameras and point at Clavell. **First:** he sits at a table with a parasol on the right side of the picture. **Second:** he works at the counter of the Pokémon Center. **Third:** he stands on a boat at the far right. After the first two rounds one of Iono's fans battles you: **Marti** with a Luxio at Lv. 22, then **Michael** with Tynamo and Flaaffy at Lv. 22.",
              "after": 1
            }
          ]
        },
        {
          "title": "Gym Leader Iono",
          "marker": "sv:boss:gym_denki_leader_01",
          "steps": [
            "Lead with a Ground type and keep one Pokémon that can hit a Ghost.",
            "You win the **Electric Badge** and **TM048 Volt Switch**. Pokémon up to **Lv. 35** obey you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Iono",
              "text": "**Wattrel**, **Bellibolt** and **Luxio** at Lv. 23. Wattrel is part Flying, so Ground does not touch it: use Rock or Ice. Bellibolt has Water Gun for your Ground types but falls to one or two Ground moves. **Mismagius** at Lv. 24 is the trap. It becomes an **Electric** type, but its Ability **Levitate** keeps it safe from Ground moves, so it has no weakness left. **Charge Beam** often raises its Sp. Atk, and it keeps using it. Beat it fast with your strongest neutral attack, or use a Dark or Normal type to blunt Hex."
            }
          ]
        }
      ],
      "tips": [
        "Bellibolt's Ability Electromorphosis charges it when it is hit, so finish it in one turn if you can.",
        "More lessons open at the academy after this Badge."
      ],
      "bosses": [
        {
          "name": "Gym Leader Iono"
        }
      ],
      "recommended": [
        {
          "species": "Mudbray",
          "why": "Ground type that ignores most of Iono's attacks."
        },
        {
          "species": "Paldean Wooper",
          "why": "Found further south. Immune to Electric and very hard to knock out once evolved."
        }
      ],
      "unlocks": [
        "Electric Badge (Pokémon up to Lv. 35 obey)",
        "TM048 Volt Switch"
      ]
    },
    {
      "id": "sv10",
      "title": "Team Star Fire Crew (Mela)",
      "summary": "The second Team Star base belongs to the Fire Crew. Mela brings harsh sunlight and a Starmobile that gets faster every turn.",
      "areas": [
        "paldea:a_w15"
      ],
      "levelCap": 27,
      "sections": [
        {
          "title": "The way back",
          "zone": "paldea:a_w15",
          "steps": [
            "Fly to the East Province (Area One) Pokémon Center, or walk back by the coast road and register the [[East Province (Area Two) Pokémon Center|marker:sv:pc:PC_21]] on the way.",
            "Water types live all around here. [[Marill|dex:Marill]] and [[Magikarp|dex:Magikarp]] are common in and near the rivers, and Mareanie lives on the beach south of Levincia.",
            "Near the base **Clive** tells you that he is worried: the bosses have not been at school for a year, and he thinks they were bullied.",
            "Beat the Grunt at the gate, who has one **Houndour** at Lv. 25.",
            "Clive introduces **Charlos**, a Charcadet that lives at the academy, and then has to run after it."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Types for this base",
              "text": "Water, Ground and Rock. There is less variety here than in the Dark base, so three good types carry you through. In auto battles you do not choose the moves, so the type of the Pokémon matters most."
            }
          ]
        },
        {
          "title": "Star Barrage",
          "steps": [
            "Put your three best Pokémon first, heal, save and ring the bell.",
            "Work your way along the path and throw your Pokémon at the largest groups first."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Schedar Squad's base",
              "text": "Again **30 Pokémon in 10 minutes**. The Grunts send out Growlithe, Houndour, Numel, Torkoal, Litleo and Charcadet. Numel is part Ground, so Water is best against it. Heal at the vending machines before a Pokémon drops into the red.",
              "after": 1
            }
          ]
        },
        {
          "title": "Boss: Mela",
          "marker": "sv:boss:dan_hono_boss_01",
          "steps": [
            "Keep a Pokémon with a high Sp. Def for the first Overheat, and carry a Burn Heal for your physical attackers.",
            "Terastallize when the Starmobile comes out. Its HP bar is very long."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Mela",
              "text": "**Torkoal** at Lv. 27 brings **harsh sunlight** for five turns, which makes Fire moves stronger and Water moves weaker. Its Clear Smog removes your stat boosts. Use Ground or Rock moves, or wait until the sun is gone before you attack with Water. The **Schedar Starmobile** has the Ability **Speed Boost** and gets faster every turn. **Overheat** hits very hard but lowers its own Sp. Atk, so the first two turns are the worst. **Blazing Torque** can burn you.",
              "after": 0
            }
          ]
        },
        {
          "title": "After the battle",
          "steps": [
            "A memory shows how Mela joined. She gives you the **Fire Badge** and **TM038 Flame Charge**.",
            "Charlos turns out to be her old friend, and Clive asks her to come back to school.",
            "Cassiopeia sends you **6,000 LP** and more TM recipes, and Penny brings materials."
          ]
        }
      ],
      "tips": [
        "Auto battles do not use up PP, so your team only needs its HP back before the boss.",
        "The Starmobile is one single Fire type. Any Pokémon that resists Fire can stand in front of it for several turns."
      ],
      "bosses": [
        {
          "name": "Team Star Boss Mela"
        }
      ],
      "recommended": [
        {
          "species": "Mudbray",
          "why": "Ground moves are strong against both of Mela's battlers."
        },
        {
          "species": "Psyduck",
          "why": "Easy Water type to find in the ponds nearby."
        }
      ],
      "unlocks": [
        "Fire Badge",
        "TM038 Flame Charge"
      ]
    },
    {
      "id": "sv11",
      "title": "Lurking Steel Titan: Orthworm",
      "summary": "A giant worm hides in the quarry of East Province (Area Three). Chase it, avoid the one type that heals it, and Koraidon learns to jump high.",
      "areas": [
        "paldea:a_w14"
      ],
      "levelCap": 29,
      "sections": [
        {
          "title": "East Province (Area Three)",
          "zone": "paldea:a_w14",
          "steps": [
            "Fly to [[Levincia (North)|marker:sv:pc:PC_23]] and follow the road north. The Trainers on the way are between Lv. 23 and 29, just right for this chapter.",
            "[[Makuhita|dex:Makuhita]] and [[Rolycoly|dex:Rolycoly]] live along the road. A Fighting or Fire type is what you need.",
            "Arven calls when you get close and warns you that this Titan likes to hide.",
            "Register the [[East Province (Area Three) Pokémon Center|marker:sv:pc:PC_24]], and use the woman with the tent at the [[rest stop|marker:sv:fly:NPC_area14]] to heal for free.",
            "Useful finds are [[TM058 Brick Break|marker:sv:paldea:itemball_rare_area14_13]], [[TM126 Thunderbolt|marker:sv:paldea:itemball_rare_area14_4]], [[TM086 Rock Slide|marker:sv:paldea:itemball_rare_area14_11]], a [[Fire Stone|marker:sv:paldea:itemball_area14_56]] and a [[Dawn Stone|marker:sv:paldea:itemball_area14_52]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Punching Glove",
              "text": "The League representative at [[Zapapico (East)|marker:sv:pc:PC_25]] wants **seven** wins in this Area. The Punching Glove makes punching moves stronger and avoids contact, which is perfect for Makuhita's family."
            }
          ]
        },
        {
          "title": "The quarry",
          "steps": [
            "A tunnel on the right side of the road leads into a large pit near the [[watchtower|marker:sv:fly:area14_yagura_01]].",
            "You can see the head of the worm sticking out of the sand. Run at it: it dives and comes up somewhere else.",
            "Follow the moving pile of earth. When you reach it for the third time, it stays and fights."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "No Ground moves",
              "text": "Orthworm's Ability **Earth Eater** turns Ground moves into healing. If your team relies on Dig or Mud Shot from the last Gym, teach it something else."
            }
          ]
        },
        {
          "title": "The Lurking Steel Titan",
          "marker": "sv:ev:nusi_944_01",
          "steps": [
            "When it is beaten it digs through the mountain. Take the tunnel to the other side and chase it once more."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Orthworm, first round",
              "text": "Lv. 29, a pure **Steel** type. Use **Fire** or **Fighting**. It attacks with Iron Tail and Headbutt, traps you with Wrap and calls a Sandstorm. Iron Tail misses often but hurts Rock, Ice and Fairy types. Its Defense is very high, so special moves such as Flamethrower are better than physical ones.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Orthworm, second round",
              "text": "Twice as much HP, but Arven helps with **Toedscool** (Lv. 28). Its Grass Knot does decent damage because Orthworm is so heavy. Your Tera Orb is ready again: a Fire Tera is ideal here, since it takes only half the damage from Iron Tail."
            }
          ]
        },
        {
          "title": "The Salty Herba Mystica",
          "steps": [
            "In the cave Arven cooks the third herb. **Mabosstiff** barks for the first time in a long while.",
            "You get the **Steel Badge**, and Professor Sada explains the new power: hold **B** while you jump, and Koraidon jumps much higher.",
            "With the high jump you can reach ledges and roofs, so look again at items above you.",
            "The [[former Titan Orthworm|marker:sv:ev:nusi_944_02]] lies in the pit where the first battle took place. Bring Great Balls and a Pokémon that causes sleep or paralysis."
          ]
        }
      ],
      "tips": [
        "Sandstorm hurts everything that is not Rock, Ground or Steel. Attack instead of using status moves.",
        "The high jump also crosses gaps between cliffs that would be a long detour on foot."
      ],
      "bosses": [
        {
          "name": "Lurking Steel Titan: Orthworm"
        }
      ],
      "recommended": [
        {
          "species": "Torkoal",
          "why": "Fire type found here that resists Orthworm's Steel moves."
        },
        {
          "species": "Rolycoly",
          "why": "Rock type that gains Fire when it evolves."
        }
      ],
      "unlocks": [
        "Steel Badge",
        "Koraidon: High Jump"
      ]
    },
    {
      "id": "sv12",
      "title": "Cascarrafa Gym (Kofu)",
      "summary": "Cascarrafa rises in three levels out of the desert. Its Gym Leader has lost his wallet, and you spend his money at an auction.",
      "areas": [
        "paldea:a_w10",
        "paldea:a_w11"
      ],
      "levelCap": 30,
      "sections": [
        {
          "title": "Cascarrafa",
          "steps": [
            "Fly to the [[West Province (Area One) North Pokémon Center|marker:sv:pc:PC_11]] and follow the road north to the city.",
            "The lifts connect its three levels. The Gym is at the very top.",
            "Shop at [[Delibird Presents|marker:sv:shop:C02_DELIBIRD_02]] and look at the clothes, which you do not find anywhere else.",
            "In front of the Gym, Leader **Kofu** runs past you to the market. His assistant asks you to take his **wallet** to him."
          ]
        },
        {
          "title": "Across the Asado Desert",
          "zone": "paldea:a_w10",
          "steps": [
            "Jump down from the city into the desert and ride west. [[Cacnea|dex:Cacnea]], [[Sandile|dex:Sandile]], [[Capsakid|dex:Capsakid]] and [[Rellor|dex:Rellor]] live here.",
            "Cacnea and Capsakid are Grass types, so one of them is a good partner for this Gym.",
            "The [[watchtower|marker:sv:fly:area10_yagura_01]] is half buried in sand. Two Gimmighoul chests are in this desert.",
            "The League representative at [[Cascarrafa (North)|marker:sv:pc:PC_13]] pays **TM149 Earthquake** for **five** wins in the desert. It is one of the best moves in the game, so do not skip it.",
            "[[TM133 Earth Power|marker:sv:paldea:itemball_rare_area10_05]], [[TM108 Crunch|marker:sv:paldea:itemball_rare_area10_04]] and [[TM118 Heat Wave|marker:sv:paldea:itemball_rare_area10_09]] lie in the sand."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Stay away from the rocks in the west",
              "text": "Some Pokémon here are around Lv. 40, and the fourth Titan of this route also walks about in the desert. Arven calls when you get too close. It is Lv. 45, so turn back for now."
            }
          ]
        },
        {
          "title": "Porto Marinada",
          "zone": "paldea:a_w11",
          "steps": [
            "Register the [[Porto Marinada Pokémon Center|marker:sv:pc:PC_14]] before you go down to the harbour. Its League representative gives you a **Focus Sash** for only **four** wins in West Province (Area Two).",
            "Heal, and put a Grass or Electric type first. When you walk up to Kofu, one of his Gym Trainers stops you.",
            "Give Kofu the seaweed. He goes home, and you can fly back to Cascarrafa. The market holds other auctions from now on."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Gym Trainer Hugo",
              "text": "**Floatzel** and **Clauncher** at Lv. 28. Floatzel moves first with Aqua Jet, but both are plain Water types and lose to Electric or Grass.",
              "after": 2
            },
            {
              "kind": "puzzle",
              "label": "Gym Test: the auction",
              "text": "Kofu gives you **₽50,000** and asks you to win the seaweed. Raise your bid until the others give up. It never costs more than you have, and you keep whatever is left, so do not jump up in large steps.",
              "after": 2
            }
          ]
        },
        {
          "title": "Gym Leader Kofu",
          "marker": "sv:boss:gym_mizu_leader_01",
          "steps": [
            "In the Gym, Hassel introduces you to **Rika**, another member of the Elite Four.",
            "The prize is the **Water Badge** and **TM022 Chilling Water**. Pokémon up to **Lv. 40** obey you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Kofu",
              "text": "**Veluza** (Lv. 29) is Water and Psychic and has Pluck against Grass types, so an Electric move is safer. **Wugtrio** (Lv. 29) uses Mud-Slap against Electric types but has almost no HP. **Crabominable** (Lv. 30) is Fighting and Ice, and it turns into a **Water** type. From that moment Fire, Flying, Psychic and Fairy moves are no longer super effective. Its **Crabhammer** is very strong and lands many critical hits. Hit it with Grass or Electric at once."
            }
          ]
        }
      ],
      "tips": [
        "Kofu's Crabominable is slow. A fast Electric type gets two attacks before it falls.",
        "Come back to the auctions in Porto Marinada now and then. Rare Poké Balls are among the goods."
      ],
      "bosses": [
        {
          "name": "Gym Leader Kofu"
        }
      ],
      "recommended": [
        {
          "species": "Flaaffy",
          "why": "Electric type from West Province (Area Two), close to the market."
        },
        {
          "species": "Capsakid",
          "why": "Grass type that lives in the desert on the way."
        }
      ],
      "unlocks": [
        "Water Badge (Pokémon up to Lv. 40 obey)",
        "Porto Marinada auctions"
      ]
    },
    {
      "id": "sv13",
      "title": "Team Star Poison Crew (Atticus)",
      "summary": "Past the mining town of Zapapico to the dark forest of Tagtree Thicket. The Poison Crew's boss, Atticus, leaves poison on the ground wherever you turn.",
      "areas": [
        "paldea:a_w13"
      ],
      "levelCap": 33,
      "sections": [
        {
          "title": "Zapapico",
          "steps": [
            "Fly to Levincia (North) and take the road west to [[Zapapico|marker:sv:pc:PC_25]]. [[Cufant|dex:Cufant]] and [[Varoom|dex:Varoom]] live on the way, and both are Steel types.",
            "Next to the fountain someone asks if you want to trade. Bring **10 Bronzor Fragments** and you get the **Auspicious Armor**. Use it on [[Charcadet|dex:Charcadet]] to get [[Armarouge|dex:Armarouge]].",
            "Bronzor lives in this Area. Beat them in Let's Go mode to collect the fragments quickly."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Armarouge",
              "text": "It is a Fire and Psychic type, and Psychic is just what you want against the Poison Crew."
            }
          ]
        },
        {
          "title": "Tagtree Thicket",
          "zone": "paldea:a_w13",
          "steps": [
            "From the rest stop on the Zapapico road, take the path north into the forest. A Pokémon Center stands outside the entrance, which is marked with purple Team Star flags.",
            "You can only enter the forest at a few places, so do not try to cross its edge anywhere else.",
            "Clive meets you at the entrance and says he wants to go on with the operation.",
            "Pokémon here are around Lv. 25 to 32. [[Komala|dex:Komala]], [[Zorua|dex:Zorua]], [[Foongus|dex:Foongus]] and [[Impidimp|dex:Impidimp]] are worth a catch. Scarlet also has Oranguru, another Psychic type.",
            "Items: [[Leaf Stone|marker:sv:paldea:itemball_area13_5]], [[TM095 Leech Life|marker:sv:paldea:itemball_rare_area13_1]], [[TM061 Shadow Claw|marker:sv:paldea:itemball_rare_area13_9]] and [[TM116 Stealth Rock|marker:sv:paldea:itemball_rare_area13_5]]."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "A strong Grafaiai",
              "text": "One [[fixed Grafaiai|marker:sv:fix:paldea:area13_03]] in the northeast is Lv. 48 and has a Bug Tera Type. Leave it alone for now."
            }
          ]
        },
        {
          "title": "The gate",
          "steps": [
            "A Grunt is arguing with a student who wants to see the boss. When they hear who you are, the Grunt runs inside and the student, **Youssef**, stays to protect Atticus."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Youssef",
              "text": "**Gulpin** (Lv. 30) badly poisons you with Toxic, then builds up with Stockpile and heals with Swallow. **Shroodle** (Lv. 31) confuses you with Flatter. A Steel type cannot be poisoned and wins both fights."
            },
            {
              "kind": "puzzle",
              "label": "Navi Squad's base",
              "text": "**30 Pokémon in 10 minutes**: mostly Gastly, Haunter, Shroodle, Grafaiai, Paldean Wooper and Clodsire. Ground and Psychic types do the most damage, and Steel types take none from Poison moves. Gastly and Haunter float, so Ground moves miss them. Use at least one Psychic type, but keep it away from the Ghosts' attacks."
            }
          ]
        },
        {
          "title": "Boss: Atticus",
          "marker": "sv:boss:dan_doku_boss_01",
          "steps": [
            "A strong Ground type beats all four. TM149 Earthquake from the desert is worth the trip.",
            "Do not switch around once the Toxic Spikes are down. A Poison type of your own removes them when it comes in, and Steel and Flying types ignore them.",
            "Atticus gives you the **Poison Badge** and **TM102 Gunk Shot**. Cassiopeia sends **7,000 LP** and new recipes."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Atticus",
              "text": "**Skuntank** (Lv. 32) is Poison and Dark, so Psychic does nothing and only Ground is super effective. Its Venoshock doubles against a poisoned target. **Muk** (Lv. 32) hits hard with Sludge Wave. **Revavroom** (Lv. 33) is Steel and Poison: a Ground move does **four times** the damage. The **Navi Starmobile** has **Toxic Debris**, which drops Toxic Spikes when you hit it with a physical move. Spin Out lowers its own Speed sharply, and Flame Charge raises it again.",
              "after": 0
            }
          ]
        }
      ],
      "tips": [
        "The bosses wear outfits that Atticus made himself. In the memory after the battle you learn why.",
        "Full Heals and Antidotes are cheap. Buy ten before you enter."
      ],
      "bosses": [
        {
          "name": "Team Star Boss Atticus"
        }
      ],
      "recommended": [
        {
          "species": "Dugtrio",
          "why": "Fast Ground type. Catch one in East Province (Area Three) before you come here."
        },
        {
          "species": "Oranguru",
          "why": "Psychic type from the thicket that handles Muk."
        }
      ],
      "unlocks": [
        "Poison Badge",
        "TM102 Gunk Shot"
      ]
    },
    {
      "id": "sv14",
      "title": "Medali Gym (Larry)",
      "summary": "Medali is a town of restaurants. Order the secret dish, beat a tired office worker, and then battle Nemona in front of the Champion.",
      "areas": [
        "paldea:a_w12"
      ],
      "levelCap": 36,
      "sections": [
        {
          "title": "Dalizapa Passage and Medali",
          "zone": "paldea:a_w12",
          "steps": [
            "Leave Zapapico by the west exit and take the right fork. The road runs through a cave with the [[Dalizapa Passage Pokémon Center|marker:sv:pc:PC_27]], and the League representative there gives you an **Expert Belt** for **four** wins in the Passage.",
            "Pokémon in the Passage are in the mid 30s, so your team should be there too.",
            "Leave the tunnel and go down the hill to [[Medali (East)|marker:sv:pc:PC_34]]. Five wins in West Province (Area Three) earn you an **Amulet Coin**, which doubles the prize money.",
            "Pick up [[Leftovers|marker:sv:paldea:itemball_area12_3]] in the middle of the Area. A Pokémon that holds them gets a little HP back every turn.",
            "The fixed [[Breloom|marker:sv:fix:paldea:area12_01]] at Lv. 30 is Grass and Fighting. It is the easiest answer to this Gym."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Change Tera Types",
              "text": "The **Treasure Eatery** can change a Pokémon's Tera Type for **50 Tera Shards** of the new type. You get shards from Tera Raids."
            }
          ]
        },
        {
          "title": "Gym Test: the secret menu item",
          "steps": [
            "Register at the Gym. You are told to order the right meal at the Treasure Eatery and get the first hint.",
            "Three Trainers in the town have more hints. They have yellow speech bubbles: **Santiago** (Dunsparce, Lv. 34), **Gisela** (Ursaring, Lv. 34) and **Adara** (Gumshoos and Greedent, Lv. 34).",
            "Tell the waiter the order, then talk to him again to start the Leader battle inside the restaurant."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The order",
              "text": "**Grilled rice balls**, **medium** serving, **extra crispy, Fire Blast style**, with **lemon**. The clues are on the menu of the ice cream stand (the one dish that does not belong), with the blue Squawkabilly, behind the grate in the dark spot between the stairs, and with the man who eats at the counter. You can go straight to the waiter, but then you miss the money and experience of the three battles.",
              "after": 2
            }
          ]
        },
        {
          "title": "Gym Leader Larry",
          "marker": "sv:boss:gym_normal_leader_01",
          "steps": [
            "Bring a Fighting type with a healthy amount of HP.",
            "You get the **Normal Badge** and **TM025 Facade**. Pokémon up to **Lv. 45** obey you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Larry",
              "text": "**Komala** (Lv. 35) is always asleep, so status moves fail, and its Yawn puts you to sleep a turn later. Switch out to avoid that. **Dudunsparce** (Lv. 35) paralyses with Glare and hits hard with Hyper Drill. **Staraptor** (Lv. 36) lowers your Attack with **Intimidate**, then turns into a pure **Normal** type. It loses its weaknesses to Electric, Ice and Rock and is open to **Fighting** moves. Do not burn, poison or paralyse it: that doubles the power of its **Facade**. A Ghost type is safe from Facade, but not from Aerial Ace."
            }
          ]
        },
        {
          "title": "Nemona and the Top Champion",
          "steps": [
            "**Geeta** comes in and wants to see you battle. She heals your team, and Nemona steps up.",
            "Geeta gives you five copies of **TM171 Tera Blast**. The move takes the type of your Tera and uses the better of Attack and Sp. Atk."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nemona",
              "text": "**Lycanroc**, **Goomy** and **Pawmo** at Lv. 36, and her fully evolved partner at Lv. 37, which Terastallizes into its own type. That is Quaquaval if you chose Sprigatito, Meowscarada if you chose Fuecoco, and Skeledirge if you chose Quaxly. Losing costs you nothing.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Glare can paralyse any type except Electric. Give your lead a Cheri Berry.",
        "Tera Blast helps a Pokémon whose Tera Type does not match any of its other moves."
      ],
      "bosses": [
        {
          "name": "Gym Leader Larry"
        }
      ],
      "recommended": [
        {
          "species": "Primeape",
          "why": "Fighting type from West Province (Area Three)."
        },
        {
          "species": "Breloom",
          "why": "Grass and Fighting type found near Medali."
        }
      ],
      "unlocks": [
        "Normal Badge (Pokémon up to Lv. 45 obey)",
        "TM025 Facade",
        "Tera Type changes"
      ]
    },
    {
      "id": "sv15",
      "title": "Montenevera Gym (Ryme)",
      "summary": "Up into the snow of Glaseado Mountain. In Montenevera, Ryme turns every Gym battle into a concert, and all of them are Double Battles.",
      "areas": [
        "paldea:a_w17",
        "paldea:a_w19"
      ],
      "levelCap": 42,
      "sections": [
        {
          "title": "Up Glaseado Mountain",
          "zone": "paldea:a_w17",
          "steps": [
            "Leave Medali by the east side. Head northeast into the snow, or follow the winding road that turns south first and then north again. Both end at Montenevera.",
            "The wild Pokémon are between Lv. 34 and 42 and belong to many types, so do not rely on one Fire type.",
            "[[Snom|dex:Snom]], [[Cetoddle|dex:Cetoddle]], [[Sneasel|dex:Sneasel]] and [[Snorunt|dex:Snorunt]] live here. For the Gym you want Dark or Ghost: Sneasel is a good candidate.",
            "Items on the mountain: [[TM125 Flamethrower|marker:sv:paldea:itemball_rare_area17_34]], [[TM115 Dragon Pulse|marker:sv:paldea:itemball_rare_area17_20]], [[TM110 Liquidation|marker:sv:paldea:itemball_rare_area17_39]], [[TM101 Power Gem|marker:sv:paldea:itemball_rare_area17_16]], an [[Ice Stone|marker:sv:paldea:itemball_area17_30]] and a [[Dusk Stone|marker:sv:paldea:itemball_area19_17]]."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Strong spawns",
              "text": "Some fixed Pokémon are far above the rest, for example the [[Lucario|marker:sv:fix:paldea:area17_23]] at Lv. 75. Look at the level above a Pokémon before you touch it."
            }
          ]
        },
        {
          "title": "Montenevera",
          "zone": "paldea:a_w19",
          "steps": [
            "Register the [[Pokémon Center|marker:sv:pc:PC_28]]. A man with an Abomasnow next to it offers Hyper Training for high-level Pokémon.",
            "[[Chansey Supply|marker:sv:shop:T08_DRUG_01]] sells **Mints**, which change how the stats of a Pokémon grow.",
            "[[Glaseado Mountain Pokémon Center|marker:sv:pc:PC_32]] is a second stop on the slopes nearby.",
            "Enter the Gym. As this is your sixth, **Mr. Jacq** stops by and gives you a **Lucky Egg**. The holder earns half as much experience again, so give it to someone now."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Gym Test: three concerts",
              "text": "Beat three Trainers in a row, all of them in **Double Battles**: **Tas** (Shuppet and Greavard, Lv. 40), **Lani** (Haunter and Misdreavus, Lv. 40) and **MC Sledge** (Sableye and Drifblim, Lv. 40). Your team is healed between the battles. A pair of Dark types does well in all three. Do not use Normal or Fighting moves, because Ghosts are immune."
            }
          ]
        },
        {
          "title": "Gym Leader Ryme",
          "marker": "sv:boss:gym_ghost_leader_01",
          "steps": [
            "Ryme also fights two against two. Put your two best Pokémon in the first two places.",
            "You win the **Ghost Badge** and **TM114 Shadow Ball**. Pokémon up to **Lv. 50** obey you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Ryme",
              "text": "**Banette** and **Mimikyu** at Lv. 41 come first. Mimikyu's **Disguise** blocks the first attack, so hit it with a weak move before the strong one. **Houndstone** (Lv. 41) has Play Rough and Crunch against your Dark and Ghost types. **Toxtricity** (Lv. 42) becomes a **Ghost** type, so Ground and Psychic no longer hurt it more than usual. Its Hyper Voice and Discharge hit both of your Pokémon. The **audience** cheers during the battle, and the side it cheers for gets a stat boost."
            }
          ]
        }
      ],
      "tips": [
        "In a Double Battle, attack the same target with both Pokémon. One that is gone cannot hit back.",
        "A Normal type is immune to Hex and Shadow Sneak, and it can use Crunch or Bite."
      ],
      "bosses": [
        {
          "name": "Gym Leader Ryme"
        }
      ],
      "recommended": [
        {
          "species": "Honchkrow",
          "why": "Dark type found on the mountain."
        },
        {
          "species": "Sneasel",
          "why": "Fast Dark and Ice type, common in the snow."
        }
      ],
      "unlocks": [
        "Ghost Badge (Pokémon up to Lv. 50 obey)",
        "TM114 Shadow Ball"
      ]
    },
    {
      "id": "sv16",
      "title": "Quaking Earth Titan: Great Tusk",
      "summary": "Back to the Asado Desert for the fourth Titan. It is not like anything in your Pokédex, and beating it teaches Koraidon to glide.",
      "areas": [
        "paldea:a_w10"
      ],
      "levelCap": 45,
      "sections": [
        {
          "title": "The rocks in the west",
          "zone": "paldea:a_w10",
          "steps": [
            "Fly to [[Porto Marinada|marker:sv:pc:PC_14]] or to [[Cascarrafa (North)|marker:sv:pc:PC_13]] and ride into the desert.",
            "In the western part, surrounded by large rocks, something with tusks walks back and forth. Arven calls as you come near.",
            "Your team should be at Lv. 43 or higher. The desert has fixed Pokémon around Lv. 36 to 40 for training, such as [[Sandaconda|dex:Sandaconda]] and [[Espathra|dex:Espathra]].",
            "Collect [[TM050 Rain Dance|marker:sv:paldea:itemball_rare_area10_01]] on the way. Rain makes your Water moves stronger."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "The right types",
              "text": "The Titan has six weaknesses: **Water, Grass, Ice, Flying, Psychic and Fairy**. Flying, Psychic and Fairy types also resist its Fighting moves, and a Flying type is immune to its Ground moves."
            }
          ]
        },
        {
          "title": "The Quaking Earth Titan",
          "marker": "sv:ev:nusi_978_01",
          "steps": [
            "When it runs, follow it through the rocks to the place where the herb grows."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Great Tusk, first round",
              "text": "Lv. 45, **Ground and Fighting**. Rapid Spin raises its Speed, and Stomping Tantrum and Brick Break do the damage. **Knock Off** hits harder if your Pokémon holds an item, and removes it for the battle. Its Ability **Protosynthesis** boosts its best stat in harsh sunlight, so do not use Sunny Day.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Great Tusk, second round",
              "text": "Twice as much HP and the same moves. Arven brings **Scovillain** (Lv. 44), a Grass and Fire type that hits it with Razor Leaf. Terastallize a Water, Fairy or Flying Pokémon at the start."
            }
          ]
        },
        {
          "title": "The Sour Herba Mystica",
          "steps": [
            "Arven cooks the fourth herb for Mabosstiff, you and Koraidon.",
            "You receive the **Ground Badge**. The professor calls and explains the new power: **Glide**. Press **B** in the air, and Koraidon spreads its feathers and sails forward.",
            "Use it from high places. From Glaseado Mountain you cover a very long distance.",
            "The [[former Titan Great Tusk|marker:sv:ev:nusi_978_02]] stays in the rocks. It is a strong Pokémon to have for the rest of the story."
          ]
        }
      ],
      "tips": [
        "A Drifblim is immune to everything the Titan knows except Knock Off, which hits it hard.",
        "You lose height while gliding. Start from the highest ledge you can find."
      ],
      "bosses": [
        {
          "name": "Quaking Earth Titan: Great Tusk"
        }
      ],
      "recommended": [
        {
          "species": "Flittle",
          "why": "Psychic type that lives in this desert. Evolve it first."
        },
        {
          "species": "Rufflet",
          "why": "Flying type found here, immune to Ground moves."
        }
      ],
      "unlocks": [
        "Ground Badge",
        "Koraidon: Glide"
      ]
    },
    {
      "id": "sv17",
      "title": "Alfornada Gym (Tulip)",
      "summary": "Alfornada sits on a plateau in the far southwest. Exercise with Dendra, battle Nemona, and meet the make-up artist Tulip.",
      "areas": [
        "paldea:a_w06"
      ],
      "levelCap": 45,
      "sections": [
        {
          "title": "Up to the plateau",
          "zone": "paldea:a_w06",
          "steps": [
            "South Province (Area Six) lies south of West Province (Area One). The town is on top of steep cliffs that you cannot climb yet.",
            "Look for the entrance of **Alfornada Cavern** at the lower eastern edge of the Area, near the sea. The cave leads up to the grass in front of the town.",
            "The cave has [[Deino|dex:Deino]], [[Salandit|dex:Salandit]] and [[Sableye|dex:Sableye]]. Deino becomes one of the strongest Dragons, but only at Lv. 64.",
            "Finds in this Area are a [[Shiny Stone|marker:sv:paldea:itemball_area06_20]], [[TM148 Sludge Bomb|marker:sv:paldea:itemball_rare_area06_20]], [[TM133 Earth Power|marker:sv:paldea:itemball_rare_area06_4]] and [[TM157 Overheat|marker:sv:paldea:itemball_rare_area06_7]].",
            "The [[Leaking Tower|marker:sv:fly:area06_scenicspots_01]] in the lake is one of the Ten Sights of Paldea."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Flare Blitz",
              "text": "Register the [[Alfornada Pokémon Center|marker:sv:pc:PC_10]]. Its League representative gives you **TM165 Flare Blitz** for **seven** wins in this Area."
            }
          ]
        },
        {
          "title": "Nemona in the Gym",
          "steps": [
            "Enter the Gym. As this is your seventh, Nemona wants a battle before the test, and she gives you three Max Potions afterwards."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nemona",
              "text": "**Lycanroc**, **Sliggoo** and **Pawmot** at Lv. 42, and her partner at Lv. 43 with its own Tera Type. Fairy beats Sliggoo and hurts Pawmot, and Water, Grass or Ground beats Lycanroc. As always, you may lose."
            },
            {
              "kind": "puzzle",
              "label": "Gym Test: Emotional Spectrum Practice",
              "text": "**Dendra** teaches it on the square below the observatory. She calls out a feeling, and you press the matching button (**X, A, B or Y**) before the time runs out. The first part has 10 rounds and the second has 15. Look at the colour of the button and do not think about the word. After each part a Trainer battles you: **Emily** (Gothorita and Kirlia, Lv. 43), then **Rafael** (Grumpig, Indeedee and Medicham, Lv. 43)."
            }
          ]
        },
        {
          "title": "Gym Leader Tulip",
          "marker": "sv:boss:gym_esper_leader_01",
          "steps": [
            "Tulip waits at the observatory above the town. Bring Dark, Ghost or Bug moves.",
            "You get the **Psychic Badge** and **TM120 Psychic**. Pokémon up to **Lv. 55** obey you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Tulip",
              "text": "**Farigiraf** (Lv. 44) is part Normal, so Ghost moves miss it, and its Crunch hurts Ghost types. Its Ability Armor Tail stops moves like Sucker Punch and Quick Attack. **Gardevoir** (Lv. 44) punishes Dark types with Dazzling Gleam: use Steel, Poison or Ghost. **Espathra** (Lv. 44) has Shadow Ball. **Florges** (Lv. 45) turns from Fairy into a **Psychic** type, so Steel and Poison are only neutral now and Dark, Ghost and Bug become strong. It keeps **Moonblast** against your Dark types."
            }
          ]
        }
      ],
      "tips": [
        "A Dark and Steel type such as Bisharp is immune to Psychic moves and takes only normal damage from Fairy moves.",
        "With seven Badges the shops sell Max Potions, Full Heals and Dusk Balls."
      ],
      "bosses": [
        {
          "name": "Gym Leader Tulip"
        }
      ],
      "recommended": [
        {
          "species": "Lokix",
          "why": "Bug and Dark type, found right outside town."
        },
        {
          "species": "Banette",
          "why": "Ghost type from this same area."
        }
      ],
      "unlocks": [
        "Psychic Badge (Pokémon up to Lv. 55 obey)",
        "TM120 Psychic"
      ]
    },
    {
      "id": "sv18",
      "title": "Glaseado Gym (Grusha)",
      "summary": "The last Gym stands near the highest peak of Paldea. Ride down a ski slope in 90 seconds, then beat Grusha and his ice.",
      "areas": [
        "paldea:a_w17",
        "paldea:a_w19"
      ],
      "levelCap": 48,
      "sections": [
        {
          "title": "To the top",
          "zone": "paldea:a_w17",
          "steps": [
            "Fly to [[Montenevera|marker:sv:pc:PC_28]] and ride southeast through the snow. The Gym lies high up on the slope.",
            "Register the [[Glaseado Gym Pokémon Center|marker:sv:pc:PC_33]]. The League representative there gives you **TM143 Blizzard** for **ten** wins on the mountain.",
            "[[Paldea's Highest Peak|marker:sv:fly:area19_scenicspots_02]] is close by, and so is a good view of all the places you have been to.",
            "Watch for [[Frigibax|dex:Frigibax]] in the snow. It becomes Baxcalibur at Lv. 54, a Dragon and Ice type with an enormous Attack stat."
          ]
        },
        {
          "title": "Gym Test: Snow Slope Run",
          "steps": [
            "Register in the Gym and talk to the staff member at the top of the slope.",
            "After you beat Grusha you can ride again and unlock two harder courses. The first finish on each of the three gives you a prize: **Never-Melt Ice**, an **Ice Stone** and a **Comet Shard**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "90 seconds to the goal",
              "text": "Ride Koraidon through the gates and reach the goal in time. Every gate that you miss adds **five seconds**. Hold forward on the straight parts and steer early, because Koraidon slides through the bends. Passing the gates is more important than taking the shortest line. You can try as often as you like.",
              "after": 1
            }
          ]
        },
        {
          "title": "Gym Leader Grusha",
          "marker": "sv:boss:gym_koori_leader_01",
          "steps": [
            "Fire is good against almost everything here, but bring a Fighting, Rock or Steel type as well.",
            "You get the **Ice Badge** and **TM124 Ice Spinner**. With all eight Badges, every Pokémon obeys you.",
            "You may go to the Pokémon League now. Its Trainers are around Lv. 60, so this walkthrough visits the remaining Titan and bases first."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Grusha",
              "text": "**Frosmoth** (Lv. 47) is Ice and Bug: Fire and Rock do **four times** the damage. Beat it before it uses Tailwind. **Beartic** (Lv. 47) moves first with Aqua Jet and has Earthquake for Fire, Rock and Steel types. **Cetitan** (Lv. 47) has **Thick Fat**, so Fire does only normal damage: use Fighting, Rock or Steel. **Altaria** (Lv. 48) becomes an **Ice** type. Ice, Dragon and Fairy moves are no longer super effective, but Fire, Fighting, Rock and Steel are. It still has Moonblast and Hurricane for your Fighting types.",
              "after": 2
            }
          ]
        }
      ],
      "tips": [
        "Hail does not exist any more. Snow raises the Defense of Ice types, so special attacks are better while it falls.",
        "A Water type resists Aqua Jet and Liquidation as well as all Ice moves."
      ],
      "bosses": [
        {
          "name": "Gym Leader Grusha"
        }
      ],
      "recommended": [
        {
          "species": "Pyroar",
          "why": "Fire type that lives on this mountain."
        },
        {
          "species": "Hariyama",
          "why": "Fighting type that takes little from Ice moves thanks to Thick Fat."
        }
      ],
      "unlocks": [
        "Ice Badge",
        "TM124 Ice Spinner"
      ]
    },
    {
      "id": "sv19",
      "title": "Team Star Fairy Crew (Ortega)",
      "summary": "The Fairy Crew has the most luxurious base of all. An old gentleman guards the gate, and Ortega built the Starmobiles himself.",
      "areas": [
        "paldea:a_w20"
      ],
      "levelCap": 51,
      "sections": [
        {
          "title": "North Province (Area Three)",
          "zone": "paldea:a_w20",
          "steps": [
            "From Glaseado Gym, ride or glide down the northwest side of the mountain towards the coast.",
            "Register the [[Pokémon Center|marker:sv:pc:PC_35]] by the river. It looks down on the base, and its League representative gives you **TM159 Leaf Storm** for only **four** wins.",
            "[[TM170 Steel Beam|marker:sv:paldea:itemball_rare_area20_1]], [[TM119 Energy Ball|marker:sv:paldea:itemball_rare_area20_2]] and [[TM089 Body Press|marker:sv:paldea:itemball_rare_area20_5]] lie around the base.",
            "The wild Pokémon are between Lv. 43 and 50. [[Kilowattrel|dex:Kilowattrel]] and [[Floatzel|dex:Floatzel]] are common."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Types for this base",
              "text": "**Steel** and **Poison** beat Fairies, and Steel also takes little damage from them. Tinkaton, Copperajah, Clodsire, Toxtricity and Revavroom are all good."
            }
          ]
        },
        {
          "title": "The gate",
          "steps": [
            "**Harrington**, Ortega's old piano teacher, does not want you to go in."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Harrington",
              "text": "**Morgrem** (Lv. 48) is Dark and Fairy, and its Nasty Plot makes Dark Pulse dangerous. **Hattrem** (Lv. 49) is a Psychic type that raises its stats with Calm Mind. A Steel type handles both."
            },
            {
              "kind": "puzzle",
              "label": "Ruchbah Squad's base",
              "text": "**30 Pokémon in 10 minutes**, with Wigglytuff, Azumarill, Gardevoir, Mimikyu, Grimmsnarl, Dachsbun and Tinkaton among them. Tinkaton is part Steel, so Poison does nothing to it: send a Ground or Fire type. Everything else is weak to Poison or Steel."
            }
          ]
        },
        {
          "title": "Boss: Ortega",
          "marker": "sv:boss:dan_fairy_boss_01",
          "steps": [
            "Steel moves win the battle against the Starmobile. Terastallize a Steel type and keep attacking.",
            "You get the **Fairy Badge** and **TM079 Dazzling Gleam**.",
            "Harrington tells Ortega and Clive what really happened at the school a year and a half ago.",
            "Outside, Cassiopeia pays you LP again and Penny delivers more materials."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Ortega",
              "text": "**Azumarill** (Lv. 50) has the Ability **Huge Power**, and its Play Rough and Aqua Tail hurt a lot. Poison, Electric or Grass stops it. **Wigglytuff** (Lv. 50) has much HP and little defence. **Dachsbun** (Lv. 51) is **immune to Fire**, which only raises its Defense. The **Ruchbah Starmobile** (Lv. 50) starts with **Misty Terrain**, so nobody on the ground can be poisoned, burned or put to sleep, and that includes the Starmobile. Magical Torque can confuse you, and Steel Roller only works while the terrain is up.",
              "after": 0
            }
          ]
        }
      ],
      "tips": [
        "Dragon types are the worst choice here: they take double damage from Fairy moves and cannot hurt Fairies.",
        "Huge Power doubles Attack, so a burn on Azumarill is worth a turn."
      ],
      "bosses": [
        {
          "name": "Team Star Boss Ortega"
        }
      ],
      "recommended": [
        {
          "species": "Bellibolt",
          "why": "Electric type from this province for Azumarill."
        },
        {
          "species": "Revavroom",
          "why": "Steel and Poison type, found on Glaseado Mountain. Both types beat Fairy."
        }
      ],
      "unlocks": [
        "Fairy Badge"
      ]
    },
    {
      "id": "sv20",
      "title": "False Dragon Titan: Dondozo & Tatsugiri",
      "summary": "The largest lake of Paldea hides the last Titan. Something is odd about it: the big fish is not the one giving the orders.",
      "areas": [
        "paldea:a_w18"
      ],
      "levelCap": 57,
      "sections": [
        {
          "title": "Casseroya Lake",
          "zone": "paldea:a_w18",
          "steps": [
            "Fly to Porto Marinada or Medali and ride north, or glide down from Glaseado Mountain.",
            "Three watchtowers stand around the lake: [[No. 1|marker:sv:fly:area11_yagura_01]] in the south, [[No. 2|marker:sv:fly:area12_yagura_01]] in the southeast and [[No. 3|marker:sv:fly:area18_yagura_01]] on a cliff in the east. Each has a Gimmighoul chest.",
            "There is **no Pokémon Center** on the lake. The League representative stands at No. 2 and gives you **TM142 Hydro Pump** for **seven** wins.",
            "Look for the [[Life Orb|marker:sv:paldea:itemball_area18_11]] in the west. It makes every attack stronger at the price of a little HP.",
            "[[TM126 Thunderbolt|marker:sv:paldea:itemball_rare_area14_4]] or [[TM147 Wild Charge|marker:sv:paldea:itemball_rare_area12_15]] help a lot in the coming battle.",
            "[[Dratini|dex:Dratini]], [[Veluza|dex:Veluza]] and [[Dondozo|dex:Dondozo]] swim in the lake, and [[Tatsugiri|dex:Tatsugiri]] lies on the islands."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Bring supplies",
              "text": "Three battles in a row wait for you. Buy Hyper Potions and Revives before you swim out."
            }
          ]
        },
        {
          "title": "The island",
          "marker": "sv:ev:nusi_931_01",
          "steps": [
            "Swim to the island in the east of the lake where many Tatsugiri lie on the sand. Arven calls on the way.",
            "Talk to them one after another. One of them calls differently, and when you find it, a huge **Dondozo** rises out of the lake and swallows it.",
            "Follow it across the island to the place with the herb."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Dondozo, first round",
              "text": "Lv. 56, a pure **Water** type with a lot of HP and a high Defense. Use special **Electric** or **Grass** moves. It attacks with Aqua Tail, Body Slam and Water Pulse.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Dondozo, second round",
              "text": "The same Pokémon with double HP and the Dragon move **Order Up**. Arven brings **Greedent** (Lv. 55). A Fairy type takes nothing from Order Up. Thunder Wave is less useful than plain damage, because it is slow already."
            }
          ]
        },
        {
          "title": "The true Titan",
          "steps": [
            "When Dondozo falls, the small Tatsugiri comes back. Your team is healed and the Tera Orb charged before this battle.",
            "With the **Spicy Herba Mystica**, Mabosstiff finally gets well again.",
            "You receive the **Dragon Badge**. Koraidon can **climb** now: ride up to a wall and jump against it.",
            "The [[former Titan Tatsugiri|marker:sv:ev:nusi_952_01]] waits on the same island. The Dondozo cannot be caught."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Tatsugiri",
              "text": "Lv. 57, **Dragon and Water**. Fire, Water and Steel moves are weak, and Electric and Grass are only neutral. Use **Fairy** or **Dragon** moves. It knows Muddy Water, Dragon Pulse, Icy Wind and Taunt. A Fairy type ignores Dragon Pulse and wins easily.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "Climbing changes the map",
              "text": "Cliffs are no borders any more. Go back to TMs and ledges you have marked, and to the shrines behind steep walls."
            }
          ]
        }
      ],
      "tips": [
        "A Fairy type with an Electric or Grass move can win all three battles.",
        "Your Tera Orb is charged again before each of the three battles, so use it every time."
      ],
      "bosses": [
        {
          "name": "False Dragon Titan: Dondozo"
        }
      ],
      "recommended": [
        {
          "species": "Dragonair",
          "why": "Dragon type from the lake that hits Tatsugiri hard."
        },
        {
          "species": "Tropius",
          "why": "Grass type found around the lake."
        }
      ],
      "unlocks": [
        "Dragon Badge",
        "Koraidon: Climb"
      ]
    },
    {
      "id": "sv21",
      "title": "Team Star Fighting Crew (Eri)",
      "summary": "The last and strongest Team Star base. Eri's Fighting Crew hits hard, and her Starmobile gets tougher with every blow.",
      "areas": [
        "paldea:a_w22"
      ],
      "levelCap": 56,
      "sections": [
        {
          "title": "North Province (Area Two)",
          "zone": "paldea:a_w22",
          "steps": [
            "Ride or glide east from Casseroya Lake along the north coast, or down the mountain from Glaseado Gym. The Area is a bamboo forest with high waterfalls.",
            "Register the [[Pokémon Center|marker:sv:pc:PC_30]] in the north. Its League representative gives you **TM156 Outrage** for **five** wins.",
            "[[Fury Falls|marker:sv:fly:area22_scenicspots_01]] is one of the Ten Sights.",
            "Finds: [[TM141 Fire Blast|marker:sv:paldea:itemball_rare_area22_9]], [[TM112 Aura Sphere|marker:sv:paldea:itemball_rare_area22_22]], [[TM129 Calm Mind|marker:sv:paldea:itemball_rare_area22_18]], a [[Leaf Stone|marker:sv:paldea:itemball_area22_54]] and a [[Bottle Cap|marker:sv:paldea:itemball_area22_11]]."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Types for this base",
              "text": "**Psychic, Flying** and **Fairy**. A Flying type also resists Fighting moves. Avoid Normal, Rock, Ice, Dark and Steel."
            }
          ]
        },
        {
          "title": "The gate",
          "steps": [
            "Eri herself stands guard at the gate in the east, until **Carmen** sends her inside and takes over."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Carmen",
              "text": "**Croagunk** (Lv. 54) is Poison and Fighting, so Psychic does four times the damage. **Primeape** (Lv. 55) has Close Combat, Stomping Tantrum and Outrage. Fly over it or use a Fairy type."
            },
            {
              "kind": "puzzle",
              "label": "Caph Squad's base",
              "text": "**30 Pokémon in 10 minutes**: Primeape, Heracross, Breloom, Hariyama, Medicham, Toxicroak, Gallade, Hawlucha, Passimian, Falinks and Flamigo. Flying types are good against nearly all of them. Medicham and Gallade are part Psychic, so give those to a Flying or Ghost type."
            }
          ]
        },
        {
          "title": "Boss: Eri",
          "marker": "sv:boss:dan_kakutou_boss_01",
          "steps": [
            "You get the **Fighting Badge** and **TM167 Close Combat**.",
            "After the memory, Eri also steps down. All five bases are finished.",
            "Outside, Cassiopeia calls. She has a confession to make and wants to meet you at the academy after dark."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Eri",
              "text": "**Toxicroak** (Lv. 55) is Poison and Fighting, and its Sucker Punch hits Psychic types first. **Passimian** (Lv. 55) has Rock Tomb for your Flying types. **Lucario** (Lv. 55) is part Steel: use Fire, Ground or Fighting. **Annihilape** (Lv. 56) is Fighting and Ghost. **Rage Fist** gets stronger every time it is hit, so beat it in one or two strong attacks. The **Caph Starmobile** (Lv. 56) has the Ability **Stamina**: each hit raises its Defense. Use **special** attacks, and end it before Shift Gear makes it fast.",
              "after": 0
            }
          ]
        }
      ],
      "tips": [
        "Do not chip away at Annihilape. Six weak hits make Rage Fist one of the strongest moves in the game.",
        "Star Barrages can be replayed for LP. The new goal is 50 Pokémon in 10 minutes."
      ],
      "bosses": [
        {
          "name": "Team Star Boss Eri"
        }
      ],
      "recommended": [
        {
          "species": "Noivern",
          "why": "Fast Flying type that appears in this area."
        },
        {
          "species": "Oranguru",
          "why": "Psychic type found here too."
        }
      ],
      "unlocks": [
        "Fighting Badge"
      ]
    },
    {
      "id": "sv22",
      "title": "Optional: the rest of Paldea",
      "summary": "A free chapter before the League. Koraidon can swim, glide and climb now, so all of Paldea is open: four sealed Legendary Pokémon, strong TMs and quiet corners you had to pass by.",
      "areas": [
        "paldea:a_w05",
        "paldea:a_w07",
        "paldea:a_w21",
        "paldea:a_w24",
        "paldea:a_w25",
        "paldea:a_w26",
        "paldea:a_w27"
      ],
      "levelCap": 56,
      "sections": [
        {
          "title": "The ominous stakes",
          "intro": "Four shrines hold four Legendary Pokémon called the Treasures of Ruin. Each shrine is sealed by eight stakes of one colour, and all 32 are marked on the map.",
          "steps": [
            "Ask **Ms. Raifort**, the history teacher at the academy, about the stakes. Her lessons tell you where the four treasures came from.",
            "**Purple** stakes stand in South Province: Areas One, Three, Four and Five.",
            "**Yellow** stakes stand in West Province (Area One) and in South Province (Areas Two, Four and Six).",
            "**Green** stakes stand around Casseroya Lake and in West Province (Areas Two and Three).",
            "**Blue** stakes stand in North Province (Areas One and Two), with one in East Province (Area Two) and one on Glaseado Mountain.",
            "Walk up to a stake and pull it out. The game counts them for you, and many stand on cliffs, so climbing helps."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Finish one colour first",
              "text": "A shrine opens as soon as its own eight stakes are gone. You do not need all 32 to get the first Legendary Pokémon."
            }
          ]
        },
        {
          "title": "The four shrines",
          "steps": [
            "[[Wo-Chien|marker:sv:ev:semi_legend_996_01]] waits in the Grasswither Shrine in South Province (Area One), behind the purple stakes.",
            "[[Chien-Pao|marker:sv:ev:semi_legend_995_01]] waits in the Icerend Shrine in West Province (Area One), behind the yellow stakes.",
            "[[Ting-Lu|marker:sv:ev:semi_legend_994_01]] waits in the Groundblight Shrine near Casseroya Lake, behind the green stakes.",
            "[[Chi-Yu|marker:sv:ev:semi_legend_997_01]] waits in the Firescourge Shrine in North Province (Area Two), behind the blue stakes."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Treasures of Ruin",
              "text": "All four are Lv. 60 and part **Dark**, so Psychic moves fail. Wo-Chien is also **Grass**: Bug does four times the damage. Chien-Pao is also **Ice**: Fighting does four times the damage, so be careful not to beat it by accident. Ting-Lu is also **Ground**, and Chi-Yu is also **Fire**. Each lowers one stat of everybody else with its Ability. Save, bring Ultra Balls, Dusk Balls and Timer Balls, lower the HP and use sleep or paralysis."
            }
          ]
        },
        {
          "title": "North Province (Area One)",
          "zone": "paldea:a_w21",
          "steps": [
            "Register the [[Pokémon Center|marker:sv:pc:PC_29]] at the foot of the mountain. The League representative gives you **TM150 Stone Edge** for **six** wins.",
            "In the northwest lie the three strongest moves for the first partners: [[TM153 Blast Burn|marker:sv:paldea:itemball_rare_area21_1]], [[TM155 Frenzy Plant|marker:sv:paldea:itemball_rare_area21_2]] and [[TM154 Hydro Cannon|marker:sv:paldea:itemball_rare_area21_3]].",
            "Dratini swims in the water here, and the wild Pokémon between Lv. 46 and 53 are good training for the League."
          ]
        },
        {
          "title": "The coasts",
          "zone": "paldea:a_w26",
          "steps": [
            "Swim along the shore. East of the mainland you find the three [[Pledge moves|marker:sv:paldea:itemball_rare_area26_3]], [[TM163 Hyper Beam|marker:sv:paldea:itemball_rare_area26_1]] and [[TM152 Giga Impact|marker:sv:paldea:itemball_rare_area26_2]].",
            "[[TM123 Surf|marker:sv:paldea:itemball_rare_area24_1]] lies off the southeast coast.",
            "In the north the sea has [[TM093 Flash Cannon|marker:sv:paldea:itemball_rare_area25_6]] and [[TM108 Crunch|marker:sv:paldea:itemball_rare_area27_2]]."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Strong single Pokémon",
              "text": "A few fixed Pokémon are far above their surroundings, for example the [[Eelektross|marker:sv:fix:paldea:area21_08]] at Lv. 65 in the North Paldean Sea."
            }
          ]
        },
        {
          "title": "Before the League",
          "steps": [
            "Beat enough Trainers near each Pokémon Center to collect the rewards of the League representatives that you skipped.",
            "Your team should be around Lv. 58 to 60. Raids, Exp. Candy and the Lucky Egg close the last gap."
          ]
        }
      ],
      "tips": [
        "Save in front of each shrine. If you beat the Pokémon by mistake, load the game.",
        "The watchtowers and lighthouses are points for the Flying Taxi. Climb each one once."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Goomy",
          "why": "Lives in South Province (Area Four) and becomes a sturdy Dragon type."
        },
        {
          "species": "Tinkatuff",
          "why": "Fairy and Steel type from North Province (Area One)."
        }
      ],
      "unlocks": [
        "Treasures of Ruin"
      ]
    },
    {
      "id": "sv23",
      "title": "Victory Road: the Pokémon League",
      "summary": "The Champion Assessment has three parts: an interview with Rika, the Elite Four one after another, and the Top Champion on the roof. Then Nemona gets the battle she has waited for.",
      "areas": [
        "paldea:a_w03"
      ],
      "levelCap": 66,
      "sections": [
        {
          "title": "The interview",
          "zone": "paldea:a_w03",
          "steps": [
            "The Pokémon League stands on a hill northwest of Mesagoza. Use the [[Pokémon Center|marker:sv:pc:PC_31]] in front of it.",
            "Behind the building lies [[TM132 Baton Pass|marker:sv:paldea:itemball_rare_area03_01]].",
            "Buy Full Restores, Max Potions and Revives, then go in and sit down in front of **Rika**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "How to pass",
              "text": "Rika sends you away after a wrong answer, but you may try again. Tell her that you go to **Naranja Academy** and that you came **to become a Champion**. When she asks which Gym was the hardest, she also wants the name of its **Leader** and the **type**: Cortondo is Katy (Bug), Artazon is Brassius (Grass), Levincia is Iono (Electric), Cascarrafa is Kofu (Water), Medali is Larry (Normal), Montenevera is Ryme (Ghost), Alfornada is Tulip (Psychic) and Glaseado is Grusha (Ice). She also asks about your **first partner**, and at the end whether you like Pokémon: say **yes**."
            }
          ]
        },
        {
          "title": "The Elite Four",
          "intro": "All four battles take place in the same room and always in the same order. Your Tera Orb is recharged after each one, but nobody heals your team in between, so use your items.",
          "steps": [
            "After Hassel your team is fully healed. Take the way up to the roof."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Rika (Ground)",
              "text": "At Lv. 57 come [[Whiscash|marker:sv:boss:e4_jimen_01]], which takes four times the damage from **Grass**, and **Camerupt**, which takes four times the damage from **Water**. **Donphan** has Sturdy and always survives the first hit. **Dugtrio** is fast and has Sucker Punch. **Clodsire** (Lv. 58) becomes a pure Ground type. Water, Grass and Ice win. Flying types ignore her Ground moves, but not Stone Edge, Rock Slide and Blizzard.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Poppy (Steel)",
              "text": "[[Copperajah, Magnezone, Bronzong and Corviknight|marker:sv:boss:e4_hagane_01]] at Lv. 58, and **Tinkaton** at Lv. 59. Use **Fire**. Ground is best against Magnezone, but Corviknight flies and Bronzong has **Levitate**. Tinkaton's **Gigaton Hammer** is very strong, but she cannot use it twice in a row: attack in the pause.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Larry (Flying)",
              "text": "Yes, the same Larry. [[Tropius, Oricorio, Altaria and Staraptor|marker:sv:boss:e4_hikou_01]] at Lv. 59, and **Flamigo** at Lv. 60. **Ice** is super effective against all five and does four times the damage to Tropius and Altaria. Staraptor and Flamigo know Close Combat, so watch your Ice, Rock and Steel types.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Hassel (Dragon)",
              "text": "[[Noivern, Haxorus, Dragalge and Flapple|marker:sv:boss:e4_dragon_01]] at Lv. 60, and **Baxcalibur** at Lv. 61. A **Fairy** type is immune to all the Dragon moves, but Dragalge has Sludge Bomb and Haxorus has Iron Head. **Ice** does four times the damage to Noivern and Flapple. After **Glaive Rush** Baxcalibur takes double damage until its next move.",
              "after": 0
            }
          ]
        },
        {
          "title": "Top Champion Geeta",
          "marker": "sv:boss:chairperson_01",
          "steps": [
            "You are a Champion now. Nemona is waiting outside and asks you to meet her in Mesagoza."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Geeta",
              "text": "**Espathra** (Lv. 61) copies your stat boosts. **Gogoat** absorbs Grass moves and heals with Horn Leech: use Fire, Ice or Flying. **Veluza** is Water and Psychic. **Avalugg** has an enormous Defense, so use special moves, best of all Fire. **Kingambit** is Dark and Steel, and **Fighting** does four times the damage. Its attacks get stronger for every teammate that has fallen. **Glimmora** (Lv. 62) becomes a **Rock** type: Water, Grass, Ground, Fighting and Steel all work.",
              "after": 0
            }
          ]
        },
        {
          "title": "Champion Nemona",
          "marker": "sv:boss:rival_07_kusa",
          "steps": [
            "This ends **Victory Road**. The other two stories still wait for their last chapters."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nemona",
              "text": "**Lycanroc**, **Goodra**, **Dudunsparce**, **Orthworm** and **Pawmot** at Lv. 65, and her partner at Lv. 66 with its own Tera Type. Lycanroc sets up Stealth Rock. Orthworm absorbs Ground moves. Goodra covers four types and falls to Fairy, Ice or Dragon. A Fighting type beats Lycanroc and Dudunsparce, and a Ground type beats Pawmot. Heal before you talk to her.",
              "after": 0
            }
          ]
        }
      ],
      "tips": [
        "If you lose, you have to beat all four of the Elite Four again. Save before you go into the room behind Rika.",
        "Terastallize in every battle. The Orb is charged again before the next one."
      ],
      "bosses": [
        {
          "name": "Elite Four Rika"
        },
        {
          "name": "Elite Four Poppy"
        },
        {
          "name": "Elite Four Larry"
        },
        {
          "name": "Elite Four Hassel"
        },
        {
          "name": "Top Champion Geeta"
        },
        {
          "name": "Champion Nemona"
        }
      ],
      "recommended": [
        {
          "species": "Baxcalibur",
          "why": "Dragon and Ice type that threatens three of the Elite Four."
        },
        {
          "species": "Azumarill",
          "why": "Water and Fairy type for Rika and Hassel."
        },
        {
          "species": "Ceruledge",
          "why": "Strong Fire attacker for Poppy."
        }
      ],
      "unlocks": [
        "Champion Rank"
      ]
    },
    {
      "id": "sv24",
      "title": "Path of Legends & Starfall Street finales",
      "summary": "Two stories end here. Arven asks for a battle at the lighthouse, and somebody waits for you in the schoolyard at night.",
      "areas": [
        "paldea:a_w01"
      ],
      "levelCap": 63,
      "sections": [
        {
          "title": "Path of Legends: the lighthouse",
          "marker": "sv:boss:pepper_01",
          "steps": [
            "After the fifth Titan, Arven calls you to the [[lighthouse at Poco Path|marker:sv:fly:area01_lighthouse_01]]. This is where you met him on the first day.",
            "Professor Sada wants you to bring the **Scarlet Book** to Area Zero. Before Arven goes along, he wants to see how strong you are.",
            "Arven is satisfied and comes with you to Area Zero. This ends the **Path of Legends**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Arven",
              "text": "Six Pokémon from Lv. 58 to 63: **Greedent** (58), **Cloyster** (59), **Scovillain** (60), **Toedscruel** (61), **Garganacl** (62) and **Mabosstiff** (63). Cloyster's Rock Blast and Icicle Spear hit up to five times: beat it with Electric or Fighting. **Toedscruel** puts you to sleep with **Spore**, but Grass types are immune to it. Garganacl is a wall that falls to Water, Grass, Fighting or Ground. Mabosstiff Terastallizes into its own **Dark** type and has Psychic Fangs against Fighting types, so a Fairy type is safer.",
              "after": 2
            }
          ]
        },
        {
          "title": "Starfall Street: the schoolyard at night",
          "marker": "sv:boss:clavel_01_kusa",
          "steps": [
            "After the fifth base, **Cassiopeia** told you that she is the leader of Team Star. She wants you to end the team by beating her.",
            "Go to the academy after your talk with her and choose to visit the schoolyard at night.",
            "**Clive** is there first. He takes off his disguise: he is **Director Clavell**.",
            "He lets you pass. Heal your team before you walk on."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Director Clavell",
              "text": "**Oranguru**, **Abomasnow**, **Polteageist**, **Amoonguss** and **Gyarados** at Lv. 60, and the first partner that neither you nor Nemona took, at Lv. 61. Abomasnow brings snow and sets **Aurora Veil**, which halves your damage, so beat it with Fire in one turn. Polteageist becomes dangerous after Shell Smash. Amoonguss has Spore. Gyarados takes four times the damage from Electric.",
              "after": 3
            }
          ]
        },
        {
          "title": "Cassiopeia",
          "marker": "sv:boss:botan_01",
          "steps": [
            "The leader steps out of the dark: it is **Penny**.",
            "Clavell hears the whole story and apologises to the students. Instead of being expelled, the bosses get a new task: their bases become training centres.",
            "This ends **Starfall Street**. Talk to Penny in front of the school stairs later and she gives you **TM169 Draco Meteor**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Penny",
              "text": "Six evolutions of Eevee: **Umbreon**, **Vaporeon**, **Jolteon**, **Flareon** and **Leafeon** at Lv. 62, and **Sylveon** at Lv. 63 with a Fairy Tera Type. Vaporeon absorbs Water moves and Flareon absorbs Fire moves. Ground beats Jolteon and Flareon, Grass or Electric beats Vaporeon, Fire beats Leafeon, Fighting, Bug or Fairy beats Umbreon, and Steel or Poison beats Sylveon. Baby-Doll Eyes lowers your Attack again and again, so special attackers have it easier.",
              "after": 1
            }
          ]
        },
        {
          "title": "Ready for the last story",
          "steps": [
            "When all three stories are finished, the way into the Great Crater opens. Arven, Nemona and Penny come along."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Stock up",
              "text": "The next chapter is long and has no shop. Take Full Restores, Revives, Full Heals and Ultra Balls, and bring a team at Lv. 63 or higher."
            }
          ]
        }
      ],
      "tips": [
        "You can do these two finales in any order, and also before the Pokémon League.",
        "A single Ground type with Rock moves takes out half of Penny's team."
      ],
      "bosses": [
        {
          "name": "Arven (final battle)"
        },
        {
          "name": "Director Clavell"
        },
        {
          "name": "Penny (Cassiopeia)"
        }
      ],
      "recommended": [
        {
          "species": "Garganacl",
          "why": "Very hard to knock out and useful against both mixed teams."
        },
        {
          "species": "Annihilape",
          "why": "Fighting moves cover Umbreon, Greedent and Mabosstiff."
        }
      ],
      "unlocks": [
        "The Way Home"
      ]
    },
    {
      "id": "sv25",
      "title": "The Way Home: Area Zero",
      "summary": "All three stories meet. With Arven, Nemona and Penny you go down into the Great Crater of Paldea, where Professor Sada is waiting.",
      "areas": [
        "paldea:a_w23"
      ],
      "levelCap": 67,
      "sections": [
        {
          "title": "The Zero Gate",
          "marker": "sv:ev:sub018_AIGUANA",
          "steps": [
            "Fly to the [[Zero Gate|marker:sv:fly:FLY_12]] in the Great Crater. Your friends come one after another.",
            "The professor calls and opens the way. You jump into the crater, and Koraidon glides down.",
            "Inside **Area Zero** you cannot ride Koraidon. Everybody walks, and your friends talk a lot on the way."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Wild Pokémon from Lv. 52 to 62",
              "text": "You will see Pokémon that you know from no other place, such as [[Scream Tail|dex:Scream Tail]] and [[Brute Bonnet|dex:Brute Bonnet]]. They come from the distant past, and most of them are aggressive. They do not breed, so catch the ones you like."
            }
          ]
        },
        {
          "title": "The four Research Stations",
          "zone": "paldea:a_w23",
          "intro": "The door of the Zero Lab has four locks. In each Research Station you open one of them.",
          "steps": [
            "Each station has **beds** that heal your team and a **warp panel**. With it you can go back to the Zero Gate and return later.",
            "Read the journals on the desks. They tell you what the professor was working on.",
            "Outside **Station No. 1** a **Glimmora** (Lv. 62) attacks. Outside **No. 2** it is a **Scream Tail**, and outside **No. 3** a **Great Tusk**. One of your friends fights next to you each time.",
            "After No. 2, go left and up the grassy hill to find a small cave. [[Gible|dex:Gible]] and [[Deino|dex:Deino]] live there.",
            "**Station No. 4** is at the very bottom, among the crystals. Rest here."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "The Tera Orb",
              "text": "Down here the crystals charge your Tera Orb again after every battle. Use it all the time."
            }
          ]
        },
        {
          "title": "The Zero Lab",
          "steps": [
            "With all four locks open, the door lets a group of Paradox Pokémon out. Beat the first of them (Lv. 64) and leave the rest to your friends.",
            "On the ground floor, take the **Booster Energy** near the lift and read the notes.",
            "Professor Sada tells you the truth: she is an **AI**, and the real professor died here some time ago. The time machine must be stopped, or more ancient Pokémon will come to Paldea.",
            "Go down in the lift and save. Put the Scarlet Book into the machine."
          ]
        },
        {
          "title": "AI Sada",
          "marker": "sv:boss:professor_A_01",
          "steps": [
            "After the battle a protection program takes over and locks every Poké Ball that does not belong to the professor.",
            "The AI has to leave with the machine and travels into the distant past. You and your friends walk home."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "AI Sada",
              "text": "Six Paradox Pokémon at Lv. 66 and 67. **Slither Wing** (Bug and Fighting) takes four times the damage from **Flying**. **Scream Tail** (Fairy and Psychic) is weak to Steel, Poison and Ghost. **Brute Bonnet** (Grass and Dark) takes four times the damage from **Bug**. **Flutter Mane** (Ghost and Fairy) is very fast and hits hard, but has little Defense: use Steel or Ghost. **Sandy Shocks** (Electric and Ground) is weak to Water, Grass, Ice and Ground. **Roaring Moon** (Lv. 67, Dragon and Dark) holds **Booster Energy** and takes four times the damage from **Fairy**.",
              "after": 0
            },
            {
              "kind": "puzzle",
              "label": "The last battle",
              "text": "Only **your own Koraidon** can still fight. It stands against another Koraidon that once drove it away. You cannot lose this battle if you keep going: your friends help, and when you are told to, **Terastallize** and use **Tera Blast**.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Every Research Station is also a good place to stop and save. You can leave Area Zero between them.",
        "A Fairy type and a Steel type cover five of Sada's six Pokémon."
      ],
      "bosses": [
        {
          "name": "AI Sada"
        }
      ],
      "recommended": [
        {
          "species": "Corviknight",
          "why": "Steel and Flying type found in the crater that walls most of Sada's team."
        },
        {
          "species": "Flutter Mane",
          "why": "Ghost and Fairy Paradox Pokémon that appears inside the crater."
        }
      ],
      "unlocks": [
        "Post-game",
        "Koraidon in battle"
      ]
    }
  ],
  "postgame": [
    {
      "id": "svp1",
      "title": "Gym rematches & Academy Ace Tournament",
      "summary": "Geeta asks you to inspect the Gyms, and Nemona has an idea for a tournament. There are new raids and a second Koraidon as well.",
      "areas": [
        "paldea:a_w01"
      ],
      "levelCap": 72,
      "sections": [
        {
          "title": "Inspecting the eight Gyms",
          "steps": [
            "After the main story you meet Geeta at the academy. She asks you to visit every Gym Leader for a second battle.",
            "The Leaders wait at their old places. Their teams are in the mid-60s now, have five Pokémon and use better moves.",
            "Bring the same types as the first time. Several Leaders cover their weaknesses this time, so do not rely on one Pokémon."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Order",
              "text": "Start with the Leaders whose type your team beats twice, for example Katy with Fire or Flying and Grusha with Fire and Fighting. You can do the rest in any order."
            }
          ]
        },
        {
          "title": "The Academy Ace Tournament",
          "steps": [
            "When the inspection is done, Nemona gets permission for a tournament at the academy in **Mesagoza**.",
            "Win it once to get the **Sporty Cap** and to unlock **6-star Tera Raid Battles**.",
            "Enter again at the front desk of the academy. Prizes include money, rare Poké Balls and Rare Candy."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Tournament rules",
              "text": "Four **Single Battles** in a row. Your team is healed after each one, but you cannot change your Pokémon, their moves or their held items until the end. The first time you meet **Arven**, **Mr. Jacq**, **Dendra** and then **Geeta**. Later the opponents are drawn from teachers, friends and Leaders.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "A good team",
              "text": "Six Pokémon at Lv. 70 or higher with different types. One of them should be able to raise its stats, for example with Swords Dance or Calm Mind, because all four battles are long."
            }
          ]
        },
        {
          "title": "Area Zero again",
          "steps": [
            "Return to the bottom of Area Zero. The other [[Koraidon|marker:sv:ev:sub018_AIGUANA]] stands there at Lv. 72, and you can catch it.",
            "New Paradox Pokémon appear, among them [[Roaring Moon|dex:Roaring Moon]]."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Only one",
              "text": "There is one Koraidon to catch. Save before you talk to it. If you beat it by mistake, load the game."
            }
          ]
        },
        {
          "title": "Other things to do",
          "steps": [
            "Catch the five former Titans at their old places if you have not done it yet. Each has the **Titan Mark**.",
            "Team Star's bases have become **Star Training Centers**: beat 50 Pokémon in ten minutes, and each boss once a day.",
            "Look for black crystals. They are the 6-star raids and give the best Tera Shards, Herba Mystica and Bottle Caps."
          ]
        }
      ],
      "tips": [
        "Herba Mystica from 5-star and 6-star raids makes the strongest sandwiches.",
        "Hyper Training in Montenevera needs Bottle Caps and a Pokémon at Lv. 50 or higher."
      ],
      "bosses": [
        {
          "name": "Gym Leader Katy (rematch)"
        },
        {
          "name": "Gym Leader Brassius (rematch)"
        },
        {
          "name": "Gym Leader Iono (rematch)"
        },
        {
          "name": "Gym Leader Kofu (rematch)"
        },
        {
          "name": "Gym Leader Larry (rematch)"
        },
        {
          "name": "Gym Leader Ryme (rematch)"
        },
        {
          "name": "Gym Leader Tulip (rematch)"
        },
        {
          "name": "Gym Leader Grusha (rematch)"
        }
      ],
      "recommended": [
        {
          "species": "Koraidon",
          "why": "Powerful Fighting and Dragon type that brings its own sun."
        }
      ],
      "unlocks": [
        "6-star Tera Raids"
      ]
    },
    {
      "id": "svp2",
      "title": "DLC: The Teal Mask",
      "summary": "A school trip to Kitakami, a land of rice fields and old legends. You can start it as soon as the Treasure Hunt has begun. **This is paid downloadable content.**",
      "areas": [
        "kitakami:a_su0101",
        "kitakami:a_su0102",
        "kitakami:a_su0103",
        "kitakami:a_su0104",
        "kitakami:a_su0105",
        "kitakami:a_su0106",
        "kitakami:a_su0107",
        "kitakami:a_su0108",
        "kitakami:a_su0109",
        "kitakami:a_su0110",
        "kitakami:a_su0111"
      ],
      "levelCap": 38,
      "sections": [
        {
          "title": "Arrival in Kitakami",
          "zone": "kitakami:a_su0101",
          "steps": [
            "**Mr. Jacq** calls and tells you that you were chosen for a trip. Talk to him at the academy. **Ms. Briar**, a teacher from Blueberry Academy, leads the group.",
            "From the bus stop, walk along Kitakami Road. The first Trainers have Pokémon around Lv. 10 to 12.",
            "In **Mossui Town** two students stand in your way: **Carmine**, who does not like strangers, and her shy brother **Kieran**.",
            "The caretaker shows you the community centre and gives you your task: find a partner and read the **three signboards** that tell the story of the land. You become Kieran's partner."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Carmine",
              "text": "[[Poochyena, Vulpix|marker:sv:boss:sister_01_01]] (Lv. 12) and **Poltchageist** (Lv. 13). Poltchageist is Grass and Ghost, so Fire and Dark work well.",
              "after": 3
            },
            {
              "kind": "boss",
              "label": "Kieran",
              "text": "[[Sentret and Yanma|marker:sv:boss:brother_01_01]] at Lv. 12. Rock does four times the damage to Yanma."
            },
            {
              "kind": "warn",
              "label": "Levels depend on your progress",
              "text": "If you have already finished **The Way Home**, Trainers and wild Pokémon here start around Lv. 60. The levels in this chapter are those before that."
            }
          ]
        },
        {
          "title": "The first two signboards",
          "zone": "kitakami:a_su0102",
          "steps": [
            "Cross [[Apple Hills|zone:kitakami:a_su0102]]. **Applin** falls out of the trees. If you like it, keep it: with a **Syrupy Apple** it becomes [[Dipplin|dex:Dipplin]].",
            "Take photos at the first signboard at **Loyalty Plaza** with Kieran, and then follow [[Reveler's Road|zone:kitakami:a_su0103]] to the second one at **Kitakami Hall**.",
            "The boards praise the **Loyal Three**, who gave their lives against an ogre. Kieran likes the ogre better and shows you its cave on [[Oni Mountain|zone:kitakami:a_su0104]].",
            "Back in town, Carmine wants another battle. Then you get clothes for the festival."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Kieran at the Dreaded Den",
              "text": "[[Poliwag|marker:sv:boss:brother_01_02]] (Lv. 15), **Yanma** and **Furret** (Lv. 16). Electric beats two of them.",
              "after": 3
            },
            {
              "kind": "boss",
              "label": "Carmine",
              "text": "[[Morpeko and Swadloon|marker:sv:boss:sister_01_02]] (Lv. 16), **Mightyena** (Lv. 18) and **Poltchageist** (Lv. 19). Fire beats Swadloon and Poltchageist, and Fighting or Fairy beats the other two."
            }
          ]
        },
        {
          "title": "The Festival of Masks",
          "steps": [
            "Go to **Kitakami Hall**. Eat something, look at the masks and play **Ogre Oustin'**.",
            "At the edge of the festival you and Carmine meet a small visitor with a mask. It runs away and leaves the mask behind.",
            "The next day, the siblings' grandfather tells you the true story. Kieran must not hear it, but he listens at the door.",
            "Go to the third signboard in the [[Paradise Barrens|zone:kitakami:a_su0110]]."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Ogre Oustin'",
              "text": "Ride Koraidon through the balloons, collect the Berries and bring them to the tables of the same colour before the time runs out. You carry at most 30. The first round belongs to the story, and you get the **Exp. Charm** whatever your score is.",
              "after": 1
            },
            {
              "kind": "boss",
              "label": "Kieran at the third signboard",
              "text": "[[Yanma and Poliwhirl|marker:sv:boss:brother_01_03]] (Lv. 22), **Furret** (Lv. 23) and **Dipplin** (Lv. 25), which is Grass and Dragon: Ice does four times the damage."
            }
          ]
        },
        {
          "title": "The Crystal Pool",
          "zone": "kitakami:a_su0106",
          "steps": [
            "The mask is broken. For the repair you need a crystal from the pool on top of Oni Mountain. Go up with Carmine.",
            "When you come back, Kieran has taken the mask. Find him at **Loyalty Plaza**.",
            "In his anger he hits the monument, and the Loyal Three come back to life. The town gives them the other three masks.",
            "At the Dreaded Den you help Ogerpon and drive off **Munkidori** (Lv. 30)."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Milotic",
              "text": "A large [[Milotic|marker:sv:ev:SDC01_midoriikenushi]] at Lv. 30 rises out of the water, and Carmine fights next to you. Use Electric or Grass.",
              "after": 1
            },
            {
              "kind": "boss",
              "label": "Kieran at Loyalty Plaza",
              "text": "[[Yanma|marker:sv:boss:brother_01_04]] (Lv. 26), **Gligar** and **Cramorant** (Lv. 25), **Dipplin** (Lv. 26) and **Poliwhirl** (Lv. 28). Electric hits Yanma, Cramorant and Poliwhirl, and Ice hits Gligar and Dipplin.",
              "after": 2
            }
          ]
        },
        {
          "title": "The Loyal Three",
          "intro": "With Carmine you chase all three in any order. They have eaten too much and are huge now. All three are at Lv. 35 and part Poison.",
          "steps": [
            "Kieran has told the town the truth in the meantime. Go back to Mossui Town and then bring Ogerpon home."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Okidogi",
              "text": "Poison and Fighting, in the [[Paradise Barrens|marker:sv:ev:SDC01_onitaizi_dokuinu]]. **Psychic** does four times the damage. It returns the **Cornerstone Mask**.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Munkidori",
              "text": "Poison and Psychic, in the [[Wistful Fields|marker:sv:ev:SDC01_onitaizi_monkey]]. Use Ground, Ghost or Dark. It returns the **Wellspring Mask**.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Fezandipiti",
              "text": "Poison and Fairy, in [[Fellhorn Gorge|marker:sv:ev:SDC01_onitaizi_bird]]. Use Ground, Steel or Psychic. It returns the **Hearthflame Mask**.",
              "after": 0
            }
          ]
        },
        {
          "title": "Ogerpon",
          "marker": "sv:ev:SDC01_kamenoni_1",
          "steps": [
            "After you catch it, Ogerpon gives you the three other masks. As a held item, each mask changes its second type.",
            "Carmine waits at Loyalty Plaza for one more battle."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Kieran at the Dreaded Den",
              "text": "[[Six Pokémon|marker:sv:boss:brother_01_05]] from Lv. 33 to 38: **Shiftry**, **Probopass**, **Dipplin**, **Yanmega**, **Gliscor** and **Poliwrath**. Ice hits Shiftry, Dipplin, Yanmega and Gliscor, Ground does four times the damage to Probopass, and Grass or Electric beats Poliwrath, unless it uses Belly Drum first.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Ogerpon, four masks",
              "text": "Lv. 20 (Lv. 70 after The Way Home) with more HP than usual. It is healed and changes its Tera Type in each of the four rounds: **Fire**, **Water**, **Rock** and at last **Grass**. Use Water or Ground against Fire, Electric or Grass against Water, Water or Grass against Rock, and Fire, Flying or Ice against Grass. You can only catch it after the **last** round.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Carmine",
              "text": "[[Mightyena and Morpeko|marker:sv:boss:sister_01_03]] (Lv. 33), **Leavanny** and **Ninetales** (Lv. 34) and **Sinistcha** (Lv. 35). A Fire type with a Dark move is ideal."
            }
          ]
        }
      ],
      "tips": [
        "The Loyal Three can be caught at Lv. 70 after the story, at the places where you fought them.",
        "Seven members of the Ogre Clan with Pokémon at Lv. 75 to 77 are spread over Kitakami. Leave them for later.",
        "Catch 150 species of the Kitakami Pokédex and talk to **Perrin** in Mossui Town. She helps you find a special Ursaluna in the Timeless Woods."
      ],
      "bosses": [
        {
          "name": "Carmine (first battle)"
        },
        {
          "name": "Kieran (first battle)"
        },
        {
          "name": "Kieran (second battle)"
        },
        {
          "name": "Carmine (second battle)"
        },
        {
          "name": "Kieran (third battle)"
        },
        {
          "name": "Kieran (fourth battle)"
        },
        {
          "name": "Titanic Okidogi"
        },
        {
          "name": "Titanic Munkidori"
        },
        {
          "name": "Titanic Fezandipiti"
        },
        {
          "name": "Kieran (fifth battle)"
        },
        {
          "name": "Carmine (third battle)"
        }
      ],
      "recommended": [
        {
          "species": "Swinub",
          "why": "Found on Reveler's Road and becomes a strong Ice and Ground type."
        },
        {
          "species": "Ralts",
          "why": "Psychic and Fairy type that helps against the Loyal Three's partners."
        },
        {
          "species": "Gligar",
          "why": "Ground and Flying type from Paradise Barrens and Fellhorn Gorge."
        }
      ],
      "unlocks": [
        "Ogerpon",
        "Loyal Three"
      ]
    },
    {
      "id": "svp3",
      "title": "DLC: The Indigo Disk",
      "summary": "Study at Blueberry Academy, a school under the sea. You need the main story and The Teal Mask. **This is paid downloadable content**, and it is the hardest part of the game.",
      "areas": [
        "blueberry:a_su0201",
        "blueberry:a_su0202",
        "blueberry:a_su0203",
        "blueberry:a_su0204"
      ],
      "levelCap": 85,
      "sections": [
        {
          "title": "Blueberry Academy",
          "steps": [
            "**Director Cyrano** visits Naranja Academy and invites you as an exchange student. Say yes and travel to Unova.",
            "**Lacey** shows you the academy. The **Terarium** is a huge dome with four biomes and the Central Plaza in the middle.",
            "Meet Carmine at the plaza. Students of this school always fight **two against two**.",
            "Kieran has changed. He is the Champion of the **BB League**, trains day and night and does not talk to anyone.",
            "**Drayton** likes the idea that you beat him. The Elite Four vote, and you may challenge them directly."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Carmine",
              "text": "[[Mightyena, Toucannon and Scrafty|marker:sv:boss:sister_02_01]] at Lv. 74 and **Sinistcha** at Lv. 75, as a **Double Battle**. A Fairy type stops Mightyena and Scrafty, and a Rock type beats Toucannon.",
              "after": 3
            },
            {
              "kind": "tip",
              "label": "Blueberry Points",
              "text": "**Blueberry Quests** are small tasks in the Terarium that pay **BP**. Three of the Elite Trials cost **50 BP** each. Every tenth quest unlocks a bonus quest with a much higher reward."
            },
            {
              "kind": "warn",
              "label": "Think in pairs",
              "text": "Nearly all battles here are Double Battles with full teams between Lv. 73 and 82, held items and planned combinations. Give your team Protect, spread moves and at least one Pokémon with Fake Out or Tailwind."
            }
          ]
        },
        {
          "title": "Crispin, Savanna Biome",
          "marker": "sv:boss:hono4_02_01",
          "steps": [
            "The Savanna Biome is a good first choice. Look for [[Rhyhorn|dex:Rhyhorn]], [[Blitzle|dex:Blitzle]] and [[Trapinch|dex:Trapinch]] on the way.",
            "Report at the biome's plaza, pass the trial and then talk to Crispin.!puzzle Elite Trial: super spicy sandwich || Collect the ingredients from students in the biome, by battle or trade, and make the sandwich: **two Jalapeños, one Onion, one Chorizo**, with **Mustard, Mayonnaise and Chili Sauce**. If it goes wrong, you keep the ingredients and try again."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Crispin (Fire)",
              "text": "**Rotom** and **Talonflame** (Lv. 77), **Exeggutor**, **Camerupt** and **Magmortar** (Lv. 78) and **Blaziken** (Lv. 79). He uses the sun: Exeggutor fires Solar Beam without a pause. Bring your own **rain**, and use Water and Rock moves. Camerupt takes four times the damage from Water, Talonflame from Rock. Rotom floats, so Ground does not hit it."
            }
          ]
        },
        {
          "title": "Lacey, Coastal Biome",
          "marker": "sv:boss:fairy4_02_02",
          "steps": [
            "The Coastal Biome has warm beaches and [[Horsea|dex:Horsea]], [[Inkay|dex:Inkay]] and [[Alolan Grimer|dex:Alolan Grimer]].",
            "Lacey asks the questions herself, and the battle follows when you pass.!puzzle Elite Trial: quiz || Five questions about Pokémon. You look at a picture through a small lens and move it until you know the answer. If you get the same question wrong twice, you have to battle a Trainer."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Lacey (Fairy)",
              "text": "**Whimsicott** and **Granbull** (Lv. 78), **Primarina**, **Galarian Slowbro** and **Alcremie** (Lv. 79) and **Excadrill** (Lv. 80), which becomes a Fairy type. Whimsicott makes the team faster with Tailwind, so attack it first with Poison. Steel beats most of the team, but Granbull has Fire Punch and Stomping Tantrum, and Slowbro has Flamethrower. Alcremie makes its partner much stronger with Decorate."
            }
          ]
        },
        {
          "title": "Amarys, Canyon Biome",
          "marker": "sv:boss:hagane4_02_01",
          "steps": [
            "The Canyon Biome is full of cliffs. [[Beldum|dex:Beldum]] and [[Porygon|dex:Porygon]] live in the Terarium too, and both become excellent in Double Battles.",
            "Talk to Amarys to start the flight. She can also be your last trial if you do not like races.!puzzle Elite Trial: flying time trial || Koraidon can really fly for this test. Follow the course through the rings before the time runs out. Every ring gives you a few more seconds, so take them all and do not hurry past them."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Amarys (Steel)",
              "text": "**Skarmory** and **Alolan Dugtrio** (Lv. 78), **Scizor**, **Reuniclus** and **Empoleon** (Lv. 79) and **Metagross** (Lv. 80). Reuniclus sets up **Trick Room**, and then slow Pokémon move first: beat it at once or bring slow Pokémon yourself. **Fire** is the best type, and four times as strong against Scizor. Use Electric against Skarmory and Ground or Fighting against Empoleon."
            }
          ]
        },
        {
          "title": "Drayton, Polar Biome",
          "marker": "sv:boss:dragon4_02_01",
          "steps": [
            "Catch your team for this trial while you explore the four biomes. [[Duraludon|dex:Duraludon]] from the snow becomes Archaludon with a **Metal Alloy**, which the school store sells for 300 BP.",
            "When the team is ready, talk to Drayton in the Polar Biome.!puzzle Elite Trial: only from the Terarium || Fill your team only with Pokémon that **you caught in the Terarium**. Pokémon from raids do not count. With them you beat three Trainers. This trial costs no BP, and you may use your normal team again against Drayton."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Drayton (Dragon)",
              "text": "**Dragonite** and **Flygon** (Lv. 78), **Haxorus**, **Sceptile** and **Kingdra** (Lv. 79) and **Archaludon** (Lv. 80). **Ice** does four times the damage to Dragonite and Flygon. Fairy types ignore the Dragon moves, but Haxorus has Iron Head and Archaludon has Flash Cannon. In the **rain** of Kingdra, Archaludon fires Electro Shot without a pause: replace the rain, or beat Kingdra first. Archaludon is part Steel, so use Ground or Fighting."
            }
          ]
        },
        {
          "title": "Champion Kieran",
          "marker": "sv:boss:brother_02_01",
          "steps": [
            "Heal, check your held items and go back to the academy for the match.",
            "You are the Champion of the BB League now. Kieran takes it very badly."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Kieran",
              "text": "**Dragonite** and **Politoed** (Lv. 80), **Porygon-Z**, **Grimmsnarl** and **Incineroar** (Lv. 81) and **Hydrapple** (Lv. 82). Politoed brings rain, so that Dragonite's Hurricane and Thunder never miss. Grimmsnarl sets Reflect and Light Screen first. Incineroar lowers your Attack and flinches you with Fake Out. Porygon-Z hits hardest and has little defence: Fighting beats it. Hydrapple is Grass and Dragon, and Ice does four times the damage before it Terastallizes into a **Fighting** type.",
              "after": 1
            }
          ]
        },
        {
          "title": "The Area Zero Underdepths",
          "marker": "sv:ev:SDC02_0330_kodaikame",
          "steps": [
            "Briar finally has permission to enter Area Zero. **Geeta** gives you the **Indigo Disk**, which sends the lift of the Zero Lab further down.",
            "Go down with Briar, Carmine and Kieran. Crystals block the way: beat the shining Pokémon with the **Stellar** Tera Type next to them, and the crystals break. On the island with the crystal tree it is a **Garganacl**.",
            "At the bottom sleeps **Terapagos**. Kieran catches it before you can do anything, and wants a battle with it.",
            "The Stellar power gets out of control. You face Terapagos with Carmine and in the end with Kieran at your side."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "A side cave",
              "text": "One optional crystal is guarded by a Stellar **Garchomp**. The cave behind it is full of items.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Kieran and Terapagos",
              "text": "His Champion team without Politoed and **Terapagos** (Lv. 85). At full HP its shell makes every attack **not very effective**, so take the first bit of HP off with a weak move and then use Fighting.",
              "after": 3
            },
            {
              "kind": "boss",
              "label": "Stellar Terapagos",
              "text": "It has a very large HP bar and absorbs the energy of your Tera. Use a Pokémon that can take several hits, keep it healed, and attack with your strongest moves. Afterwards you can catch [[Terapagos|marker:sv:ev:SDC02_0330_kodaikame]] at **Lv. 85**, and it is easy to catch."
            }
          ]
        },
        {
          "title": "Afterwards",
          "steps": [
            "Briar writes a book about the expedition and gives you a copy. Take it and Terapagos to the **Crystal Pool** in Kitakami for a short, important scene.",
            "In the **League Club Room** you can invite Gym Leaders and friends, use the **Item Printer** and give BP to other clubs. If you pay **3,000 BP** for a biome, first partners from older games appear there.",
            "**Synclaire** in the Central Plaza lets you walk around as your own Pokémon with the Synchro Machine."
          ]
        }
      ],
      "tips": [
        "Wide Guard and Protect take the force out of Heat Wave, Earthquake and other moves that hit two Pokémon.",
        "The four Elite Four members can be fought in any order. Crispin has the lowest levels."
      ],
      "bosses": [
        {
          "name": "Carmine (Central Plaza)"
        },
        {
          "name": "BB Elite Four Crispin"
        },
        {
          "name": "BB Elite Four Lacey"
        },
        {
          "name": "BB Elite Four Amarys"
        },
        {
          "name": "BB Elite Four Drayton"
        },
        {
          "name": "BB League Champion Kieran"
        }
      ],
      "recommended": [
        {
          "species": "Duraludon",
          "why": "Steel and Dragon type from the Polar Biome that can evolve in this DLC."
        },
        {
          "species": "Rhyhorn",
          "why": "Ground and Rock type from the Savanna Biome for Crispin and Amarys."
        },
        {
          "species": "Alolan Vulpix",
          "why": "Polar Biome Pokémon that becomes an Ice and Fairy type for Drayton."
        }
      ],
      "unlocks": [
        "Terapagos",
        "Stellar Tera Type",
        "Blueberry Quests"
      ]
    },
    {
      "id": "svp4",
      "title": "Snacksworth's Legendary treats",
      "summary": "After The Indigo Disk, 25 Legendary Pokémon from other regions appear in Paldea. You need the right treat for each of them.",
      "areas": [
        "paldea:a_w01"
      ],
      "levelCap": 70,
      "sections": [
        {
          "title": "Snacksworth",
          "steps": [
            "**Snacksworth** stands at the entrance of **Blueberry Academy** once you have finished The Indigo Disk.",
            "He counts your Blueberry Quests. For every **10 solo quests** you get one treat, up to 130 quests. Quests that you did before you met him count too.",
            "For each **group quest** in the Union Circle you get one more treat, up to 12. One group quest needs 30 normal and three bonus quests, and all players work on them together."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Fast quests",
              "text": "Take photos, catch Pokémon and beat wild Pokémon in Let's Go mode. You can swap a slow quest for 10 BP. Do the bonus quests at once, because no more than three can wait in the queue."
            }
          ]
        },
        {
          "title": "Finding the Legendary Pokémon",
          "steps": [
            "Talk to Snacksworth again. He gives you a hint about the place where he once saw the Pokémon.",
            "All 25 are marked on the map under Legendary Pokémon, together with the kind of quest that unlocks each of them.",
            "Fly there, save, and walk up to the Pokémon to start the battle."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Save before each one",
              "text": "If you beat one by mistake, it comes back: restart the game and wait for an hour or more. It is quicker to save first. None of them can be Shiny."
            },
            {
              "kind": "warn",
              "label": "Lv. 70",
              "text": "All of them are at Lv. 70, only **Kubfu** is at Lv. 30. Bring sleep or paralysis, Ultra Balls, Timer Balls, and Dusk Balls for the night and for caves."
            }
          ]
        },
        {
          "title": "Which ones are for Scarlet?",
          "steps": [
            "Solo quests in Scarlet give you treats for the three Legendary birds and Kubfu, and for the Pokémon that belong to this version, for example **Ho-Oh**, **Groudon**, **Reshiram** and **Solgaleo**.",
            "**Rayquaza**, **Kyurem** and **Necrozma**, and all those that belong to Violet, come only from group quests."
          ]
        }
      ],
      "tips": [
        "Do your quests in the biome where you want to catch Pokémon anyway. The Blueberry Pokédex fills up at the same time."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": [
        "25 Legendary Pokémon"
      ]
    },
    {
      "id": "svp5",
      "title": "Epilogue: Mochi Mayhem",
      "summary": "The epilogue. Take your friends to Kitakami, where everybody suddenly talks about nothing but mochi. You need both DLC stories and a win in the Academy Ace Tournament.",
      "areas": [
        "kitakami:a_su0101"
      ],
      "levelCap": 88,
      "sections": [
        {
          "title": "A strange toy",
          "steps": [
            "Get the **Mythical Pecha Berry** through **Mystery Gift**, then go to Mossui Town in Kitakami.",
            "In the shop **Peachy's** in Mossui Town, look at the peach-shaped decoration on the desk. Arven calls, and the decoration is gone.",
            "Go home to Cabo Poco. Arven, Nemona and Penny are there, and a letter from Kieran invites all of you.",
            "In Mossui Town **Carmine** dances and says only one word. Stay the night at the community centre. When Nemona disappears, go out with Kieran and look for her."
          ]
        },
        {
          "title": "Multi Battles with Kieran",
          "zone": "kitakami:a_su0101",
          "intro": "Kieran fights at your side with his Champion team at Lv. 85 to 87. You bring your own team.",
          "steps": [
            "Follow Nemona to Reveler's Road, where Kieran's grandparents wait.",
            "Arven and Penny call from Peachy's. Go back to the town and you see the culprit: a small Pokémon that shoots mochi into people's mouths."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Shige and Aya",
              "text": "Ariados, Noctowl, Salazzle and Victreebel at Lv. 79. Psychic and Fire do most of the work.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Yukito and Hideko",
              "text": "Arbok and Weezing at Lv. 80, Chandelure and Mamoswine at Lv. 82. Weezing floats, so Ground does not hit it. Water beats Chandelure and Mamoswine.",
              "after": 1
            },
            {
              "kind": "boss",
              "label": "Arven and Penny",
              "text": "Greedent and Cloyster at Lv. 82 and Mabosstiff at Lv. 83, with Umbreon and Leafeon at Lv. 84 and Sylveon at Lv. 85. A Fighting type beats four of the six, and Steel or Poison beats Sylveon."
            }
          ]
        },
        {
          "title": "Loyalty Plaza",
          "steps": [
            "The town wakes up and remembers almost nothing. Spend a last evening with your friends."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nemona",
              "text": "She is under the same spell. **Lycanroc**, **Kommo-o**, **Goodra**, **Pawmot** and one more Pokémon that depends on your first partner are at Lv. 86, and her partner is at Lv. 87. A Fairy type beats Kommo-o, Goodra and Pawmot. Heal afterwards.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "Pecharunt",
              "text": "Lv. 88, **Poison and Ghost**. Use Ground, Psychic, Ghost or Dark. Normal and Fighting moves do nothing. Its **Malignant Chain** can badly poison you, and whoever it poisons is also **confused**. A Steel type is immune to both. If you lose, you can try again. After you beat it you catch it, and every kind of Ball works.",
              "after": 0
            }
          ]
        }
      ],
      "tips": [
        "If you bring one of the Loyal Three into the battle, Pecharunt reacts to its old follower.",
        "After the epilogue, you can invite Arven, Nemona and Penny to the League Club Room."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": [
        "Pecharunt"
      ]
    }
  ]
};
