window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["sword"] = window.GAME_DATA["sword"] || {};
window.GAME_DATA["sword"].guide = {
  "title": "Pokémon Sword walkthrough",
  "intro": "This walkthrough covers **Pokémon Sword** (1.3.2) with both Expansion Pass areas, updated for **GameBanana mod #51340** (All Exclusives Added, Evolve without Trading + Alternatives, and Added Held Items). Chapters marked **DLC** are optional and stand where they fit your level. Every trainer team, item, shop and wild encounter table comes from the game and mod data. Areas, bosses and wild Pokémon link to the map.",
  "chapters": [
    {
      "id": "sw01",
      "title": "Postwick, Route 1 and the Slumbering Weald",
      "summary": "Pick your first partner, win your first battle against Hop, then follow a runaway Wooloo into a forest you were told never to enter.",
      "areas": [
        "t0101",
        "r0101",
        "t0201",
        "d0101"
      ],
      "levelCap": 8,
      "sections": [
        {
          "title": "Postwick",
          "zone": "t0101",
          "intro": "The story opens in your own house at the south end of Galar. Nothing here can go wrong, so take a minute to look around.",
          "steps": [
            "Hop drops in while you watch the Champion's exhibition match. Take your **Bag** from your room and follow him outside.",
            "Hop lives next door. His mum says that Leon, his older brother and Galar's unbeaten Champion, has just reached the station in Wedgehurst, so walk there with Hop."
          ]
        },
        {
          "title": "Route 1 and Wedgehurst Station",
          "zone": "r0101",
          "steps": [
            "Follow the path north over Route 1. Hop steers you around the tall grass, because you have no Pokémon yet.",
            "Pick up the [[Potion|marker:sw:item:r0101_ItemNormal_0_0]] beside the road.",
            "[[Wedgehurst|zone:t0201]] is the first town. Leon is greeting fans in front of the station. After the scene, all three of you go back to Postwick."
          ]
        },
        {
          "title": "Choosing your first partner",
          "marker": "sw:gift:grookey",
          "steps": [
            "Leon lets out three Pokémon at Hop's house. Pick [[Grookey|dex:Grookey]], [[Scorbunny|dex:Scorbunny]] or [[Sobble|dex:Sobble]]. You choose first, and Hop takes the one that is weak to yours.",
            "[[Grookey|dex:Grookey]] is a Grass type and becomes [[Rillaboom|dex:Rillaboom]], a slow but very strong physical attacker.",
            "[[Scorbunny|dex:Scorbunny]] is a Fire type and becomes [[Cinderace|dex:Cinderace]], which is fast and hits hard from the start.",
            "[[Sobble|dex:Sobble]] is a Water type and becomes [[Inteleon|dex:Inteleon]], the fastest of the three and a special attacker."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Which one is easiest?",
              "text": "Scorbunny beats the first Gym, Grookey the second and Sobble the third. The later Gyms are kind to none of them in particular, so take the one you like."
            }
          ]
        },
        {
          "title": "Battle with Hop",
          "marker": "sw:tr:hop1",
          "steps": [
            "The next morning Leon wants to see how you both handle a battle. Talk to him when you are ready.",
            "Hop asks to join the Gym Challenge. Leon sends you both to the Pokémon Research Lab in Wedgehurst first."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Wooloo Lv. 3 and his starter Lv. 5",
              "text": "Both only know weak moves such as Tackle and Pound, so attack every turn and use your Potion if your partner drops below half. His starter has no move that is strong against yours yet.",
              "after": 1
            }
          ]
        },
        {
          "title": "Slumbering Weald",
          "zone": "d0101",
          "intro": "A crash comes from the fence behind the houses. The Wooloo that kept using Tackle on it has broken through.",
          "steps": [
            "Follow Hop through the gate. There is one path, and the fog grows thicker with every bend.",
            "Wild Pokémon here are only Lv. 2 or 3: [[Skwovet|dex:Skwovet]], [[Rookidee|dex:Rookidee]], [[Blipbug|dex:Blipbug]] and [[Grubbin|dex:Grubbin]]. Hop heals your partner on the way.",
            "At the end a strange Pokémon steps out of the fog and a battle starts by itself. Your attacks pass straight through it and it does nothing to you. The fog ends the battle after a few turns.",
            "Leon finds you both and walks you out. The Wooloo is fine."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "You cannot come back yet",
              "text": "The deeper forest stays closed for most of the story. There is nothing to pick up on this first visit, so you miss nothing."
            }
          ]
        },
        {
          "title": "Say goodbye at home",
          "zone": "t0101",
          "steps": [
            "Talk to your mum before you leave town. She gives you pocket money and five **Poké Balls**, so you can catch Pokémon from Route 1 on."
          ]
        }
      ],
      "tips": [
        "Save from the X menu whenever you like. Autosave is on by default and can be turned off in the options.",
        "From here on, everyone in your team shares experience after each battle. This cannot be turned off."
      ],
      "bosses": [
        {
          "name": "Hop (first battle)"
        }
      ],
      "recommended": [
        {
          "species": "Rookidee",
          "why": "Route 1. Becomes **Corviknight**, one of the sturdiest team members in Galar."
        },
        {
          "species": "Blipbug",
          "why": "Route 1 and the Weald. Becomes **Orbeetle** at Lv. 27, which is a big help in the first half of the game."
        }
      ],
      "unlocks": [
        "First partner"
      ]
    },
    {
      "id": "sw02",
      "title": "Wedgehurst, Route 2 and Magnolia's house",
      "summary": "Get your Pokédex from Sonia, build a small team on Route 2 and earn Leon's endorsement by beating Hop again.",
      "areas": [
        "r0101",
        "t0201",
        "r0201",
        "r0202"
      ],
      "levelCap": 10,
      "sections": [
        {
          "title": "Route 1, through the grass",
          "zone": "r0101",
          "steps": [
            "A flock of Wooloo blocks the road, so take the tall grass on the east side. This time you can fight and catch.",
            "[[Rookidee|dex:Rookidee]] and [[Skwovet|dex:Skwovet]] are common. [[Wooloo|dex:Wooloo]] (15%) and [[Nickit|dex:Nickit]] (5%) take longer."
          ]
        },
        {
          "title": "Wedgehurst",
          "zone": "t0201",
          "steps": [
            "Leon waits at the [[Pokémon Research Lab|zone:t0201]], the house with the purple roof on the east side. Inside, Sonia sets up your **Pokédex** and asks you to visit her grandmother across Route 2.",
            "Hop offers a tour of the [[Pokémon Center|marker:sw:pc:t0201_pc0101]]. The counter in the middle heals, the Poké Mart is on the right, and the man on the left lets a Pokémon remember or forget moves for free.",
            "A [[Rare Candy|marker:sw:item:t0201_ItemNormal_0]] lies at the south edge of town.",
            "The [[Berry Grocer|marker:sw:shop:t0201berrygrocer]] sells Oran, Cheri and Pecha Berries. Give one to each Pokémon to hold: they use it by themselves when they need it."
          ]
        },
        {
          "title": "Route 2",
          "zone": "r0201",
          "steps": [
            "Hop stops you before the first grass. If you have not caught anything yet, Leon shows you how. Either way he hands you 20 **Poké Balls**.",
            "[[Yamper|dex:Yamper]] (5%) and [[Chewtle|dex:Chewtle]] (10%) are the two best catches here. One of each may also walk around in the open at Lv. 8.",
            "[[Galarian Zigzagoon|dex:Galarian Zigzagoon]] is the rarest at 2%. At Lv. 35 a Galarian Linoone that levels up at night becomes [[Obstagoon|dex:Obstagoon]].",
            "Three young Trainers battle you on the way: Jake (Skwovet Lv. 6), Lauren (Chewtle Lv. 6) and Benjamin (Blipbug Lv. 5, Nickit Lv. 7).",
            "Grab the [[Potions|marker:sw:item:r0201_ItemNormal_0]], the [[Poké Balls|marker:sw:item:r0201_ItemNormal_0_0]] and a [[Great Ball|marker:sw:item:r0201_ItemNormal_0_2]]. **TM57 (Payback)** is at [[the north end|marker:sw:item:r0201_ItemNormal_0_6]]."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Lake side for later",
              "text": "The [[far shore of the lake|zone:r0202]] has a PP Max, TM69 (Psycho Cut) and a Water Stone. You need a bike that rides on water, which is still many hours away. The wild Pokémon there are Lv. 40 and up."
            }
          ]
        },
        {
          "title": "Professor Magnolia's house",
          "marker": "sw:tr:hop2",
          "steps": [
            "The house stands by the lake at the northeast end. Magnolia asks Leon to endorse you both, and he makes it depend on a battle in front of the house.",
            "Leon hands you both an **Endorsement**. Two **Wishing Stars** fall from the sky, and Magnolia turns them into **Dynamax Bands** overnight.",
            "With the band you can Dynamax one Pokémon per battle for three turns, but only at a Power Spot. Gym stadiums and dens are the usual ones.",
            "You also find a [[Choice Band|marker:sw:item:r0201_ItemRare_0]] near the house. It raises Attack by half but locks the holder into one move."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Wooloo Lv. 6, Rookidee Lv. 5, starter Lv. 8",
              "text": "His starter now has a move of its own type, and that move is weak against yours. Beat Rookidee with Yamper's Electric moves, then finish with your own starter. There are no healing breaks between his Pokémon, so visit the Pokémon Center first.",
              "after": 1
            }
          ]
        },
        {
          "title": "Back to the station",
          "zone": "t0201",
          "steps": [
            "Walk back down Route 2. Hop reminds you that you can sneak past Pokémon by tilting the stick lightly, and call them with a whistle.",
            "In [[Wedgehurst Station|marker:sw:st:t0201_s0101]] your mum brings the **Camping Gear**. Now you can camp almost anywhere outdoors, play with your team and cook curry, which heals them.",
            "Board the train to Motostoke."
          ]
        }
      ],
      "tips": [
        "The Trainers on Route 2 only fight you when you cross their line of sight. Beating them early gives you money for Poké Balls."
      ],
      "bosses": [
        {
          "name": "Hop (Magnolia's house)"
        }
      ],
      "recommended": [
        {
          "species": "Yamper",
          "why": "Route 2. A fast Electric type that is strong right through the early Gyms."
        },
        {
          "species": "Chewtle",
          "why": "Route 2. **Drednaw** hits very hard for a Pokémon you can have this early."
        }
      ],
      "unlocks": [
        "Pokédex",
        "Dynamax Band",
        "Camping Gear"
      ]
    },
    {
      "id": "sw03",
      "title": "Wild Area (south)",
      "summary": "The train stops in the middle of nowhere. Cross the south half of the Wild Area on foot, catch what you can and learn about Max Raid Battles.",
      "areas": [
        "wr0101",
        "wr0102",
        "wr0103",
        "wr0104",
        "wr0105",
        "wr0106",
        "wr0107",
        "wr0108",
        "wr0109",
        "wr0110"
      ],
      "levelCap": 13,
      "sections": [
        {
          "title": "Wild Area Station",
          "zone": "wr0101",
          "steps": [
            "A flock of Wooloo sits on the tracks, so the train ends here instead of in Motostoke.",
            "The [[Backpacker|marker:sw:give:sub_event_004]] beside the exit gives you five **Poké Dolls**. Each one ends a wild battle for certain.",
            "Do you have Let's Go save data on this Switch? The two children by the ticket gates give you a [[Pikachu|marker:sw:gift:pikachu]] or an [[Eevee|marker:sw:gift:eevee]] with the Gigantamax Factor. These two cannot evolve.",
            "Outside, Sonia hands you the **Pokémon Box Link**. You can now swap team members from the menu wherever you are."
          ]
        },
        {
          "title": "How the Wild Area works",
          "marker": "sw:watt:wr0101",
          "steps": [
            "You turn the camera yourself here. Pokémon in the grass fit your level. The ones that walk in the open can be far stronger.",
            "Every area has its own weather, and the weather decides what appears. Look at the Town Map to see today's.",
            "Shake Berry trees for Berries. Stop when the tree shakes hard: a wild Pokémon drops out and eats part of the pile.",
            "Dens that glow red hold a **Max Raid Battle**. You and three others fight one Dynamax Pokémon. You win Exp. Candies, Berries and TRs, and you get one chance to catch it.",
            "Every glowing den also gives **Watts** the first time you touch it. [[Watt Traders|marker:sw:watt:wr0101]] sell TRs, which are one-use moves, and a different stock every day."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "You can only catch Pokémon up to Lv. 20",
              "text": "Without a Badge, every ball fails on anything stronger. Each Badge raises the limit by 5 levels. Raids are different: you can reach only the one-star dens now, but you may catch what is inside."
            }
          ]
        },
        {
          "title": "Rolling Fields",
          "zone": "wr0102",
          "steps": [
            "The first meadow. Depending on the weather you meet [[Ralts|dex:Ralts]], [[Vulpix|dex:Vulpix]], [[Electrike|dex:Electrike]], [[Combee|dex:Combee]] or [[Baltoy|dex:Baltoy]] at Lv. 7 to 10.",
            "**TM84 (Tail Slap)** lies in the [[southwest corner|marker:sw:item:wr0102_ItemNormal_0]].",
            "[[Tyrogue|dex:Tyrogue]] lives here too. At Lv. 20 it becomes Hitmonlee with higher Attack, Hitmonchan with higher Defense, or Hitmontop if both are equal.",
            "The Onix that patrols the hill is Lv. 26. Walk around it."
          ]
        },
        {
          "title": "West side: Dappled Grove and the Watchtower",
          "zone": "wr0103",
          "steps": [
            "[[Dappled Grove|zone:wr0103]] has Lv. 13 to 15 Pokémon such as [[Oddish|dex:Oddish]] and [[Tympole|dex:Tympole]], two good partners for the first Gyms. A [[White Herb|marker:sw:item:wr0103_ItemNormal_0]] lies in the north.",
            "[[Watchtower Ruins|zone:wr0104]] is the home of [[Gastly|dex:Gastly]] and [[Golett|dex:Golett]]. Those in the grass are Lv. 26 to 29, too strong to catch now. Remember the place.",
            "[[West Lake Axewell|zone:wr0106]] is gentler at Lv. 8 to 14, with [[Seedot|dex:Seedot]], [[Wooper|dex:Wooper]] and [[Dwebble|dex:Dwebble]]."
          ]
        },
        {
          "title": "East Lake Axewell",
          "zone": "wr0105",
          "steps": [
            "Go east and north from Rolling Fields along the water. [[Mudbray|dex:Mudbray]], [[Snover|dex:Snover]] and [[Munna|dex:Munna]] appear here at Lv. 10 to 15.",
            "The [[Camping King|marker:sw:svc:campking:wr0105]] near the big gate explains curry. Show him your Curry Dex later for prizes.",
            "The steps up to Motostoke are right behind him."
          ]
        },
        {
          "title": "South lakes and Giant's Seat, if you like",
          "zone": "wr0108",
          "steps": [
            "[[South Lake Miloch|zone:wr0108]] has [[Machop|dex:Machop]], [[Stunky|dex:Stunky]] and [[Bronzor|dex:Bronzor]] at Lv. 14 to 16.",
            "[[Giant's Seat|zone:wr0109]] holds two prizes you can take without a fight: **TM81 (Bulldoze)** in [[the middle|marker:sw:item:wr0109_ItemRare_0]] and [[Leftovers|marker:sw:item:wr0109_ItemNormal_0]] in the north. The Pokémon there are Lv. 33 and up, so walk slowly and keep a Poké Doll ready.",
            "[[North Lake Miloch|zone:wr0110]] has a [[Thunder Stone|marker:sw:item:wr0110_ItemNormal_0]] on the south side. The bridge beyond it is closed until you have three Badges."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Axew's Eye",
              "text": "The small island in the lake has **TM95 (Air Slash)** and wild Haxorus. You can only get there with the water-ready bike."
            }
          ]
        }
      ],
      "tips": [
        "Items that sparkle on the ground in the Wild Area come back every day. Sweep an area whenever you pass.",
        "Is a big Pokémon chasing you? Leave the grass and run in a wide curve. It gives up after a short while."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Tyrogue",
          "why": "Rolling Fields. Evolves at Lv. 20 into Hitmonlee, Hitmonchan or Hitmontop."
        },
        {
          "species": "Oddish",
          "why": "Dappled Grove. A calm answer to the Water Gym, and a Leaf Stone makes it **Vileplume**."
        }
      ],
      "unlocks": [
        "Pokémon Box Link",
        "Max Raid Battles"
      ]
    },
    {
      "id": "sw04",
      "title": "Motostoke",
      "summary": "Register for the Gym Challenge, deal with a noisy fan club at the hotel and meet Hop at the west gate.",
      "areas": [
        "c0101"
      ],
      "levelCap": 14,
      "sections": [
        {
          "title": "Lower Motostoke",
          "zone": "c0101",
          "intro": "Galar's industrial city has two levels. You enter at the bottom, in the south.",
          "steps": [
            "Meet Sonia in the [[lower Pokémon Center|marker:sw:pc:c0101_pc0101]]. She shows you the **Rotomi**, a machine for your boxes, your League Card, the daily Loto-ID and Poké Jobs.",
            "A girl in the same Pokémon Center trades her Skwovet [[for a Bunnelby|marker:sw:trade:skwovet]].",
            "The [[TR fan|marker:sw:give:sub_event_017]] gives you **TR13 (Focus Energy)** and a man nearby hands out the [[Hi-tech Earbuds|marker:sw:give:sub_event_022]], which add separate volume sliders to the options.",
            "There is a boutique and a [[hair salon|marker:sw:svc:hair_salon:c0101_h0101]] here if you want to change your look.",
            "Walk to the lift in the north. Leon stops you there and gives you an item that boosts your starter's own type: Miracle Seed, Charcoal or Mystic Water."
          ]
        },
        {
          "title": "Upper Motostoke",
          "marker": "sw:pc:c0101_pc0201",
          "steps": [
            "The [[upper Pokémon Center|marker:sw:pc:c0101_pc0201]] has a second clerk who sells TMs for ₽10,000 each: False Swipe, Round, Light Screen, Reflect, Safeguard, Protect and Helping Hand. **TM94 (False Swipe)** leaves the target with 1 HP, so it is the one to buy if you want to fill your Pokédex.",
            "**Café Master Dwight** in the Battle Café has one Combee at Lv. 10. Beat him once a day for a sweet. Sweets evolve Milcery.",
            "Look for the [[Silk Scarf|marker:sw:item:c0101_ItemNormal_0]] next to two shipping containers southeast of the upper Pokémon Center and for **TM02 (Pay Day)** and three [[Great Balls|marker:sw:item:c0101_ItemRare_0_0]] in [[the west|marker:sw:item:c0101_ItemRare_0]].",
            "In the Budew Drop Inn, a man in the leftmost room gives you a [[Star Piece|marker:sw:give:sub_event_027]]. Sell it."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "The lost Minccino",
              "text": "A boy near the upper Pokémon Center [[has lost his Minccino|marker:sw:give:sub_event_042]]. Accept, then go to the fountains and the canal and listen for its cry. Whistle, and it comes out. It gives you a **Throat Spray**. Try the fountain east of the stadium first: an old man climbs out instead and leaves you a present, but only while the Minccino is still missing."
            }
          ]
        },
        {
          "title": "Motostoke Stadium",
          "marker": "sw:give:sub_event_026",
          "steps": [
            "Go inside to sign up and choose your uniform number. The boy who sneers at you is **Bede**, whom Chairman Rose has endorsed.",
            "The [[Ball Guy|marker:sw:give:sub_event_026]] outside gives you a Poké Ball the first time you talk to him. In other stadiums he has much better ones."
          ]
        },
        {
          "title": "Budew Drop Inn",
          "marker": "sw:tr:yell1",
          "steps": [
            "The hotel is west of the stadium. Sonia tells you about the statue of the hero in the lobby. Then you see why nobody can check in: **Team Yell** has blocked the desk.",
            "**Marnie** arrives, sends her fans away and says sorry. Check in and sleep."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Yell: Galarian Zigzagoon and Nickit, all Lv. 9",
              "text": "Two short battles. The second is a double battle with Hop at your side. Every one of them is part Dark, so Fighting and Bug moves are strong, and Yamper or any starter at Lv. 12 wins without trouble.",
              "after": 1
            }
          ]
        },
        {
          "title": "The opening ceremony",
          "marker": "sw:tr:hop3",
          "steps": [
            "Back in the stadium you put on your uniform and walk out with the other challengers. Rose explains the rules: eight Badges, then the Champion Cup.",
            "After the ceremony the **Flying Taxi** is yours. Open the Town Map and pick any place you have already visited. It is free and works from anywhere outdoors.",
            "Your first Gym is in Turffield. A worn-out Corviknight blocks the road to the east, so use the west gate. Hop waits there."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Wooloo Lv. 11, Rookidee Lv. 12, starter Lv. 14",
              "text": "His starter is the only real threat, and your own starter beats it. Electric moves take care of Rookidee. No Dynamax here."
            }
          ]
        }
      ],
      "tips": [
        "With the Expansion Pass you can start the Isle of Armor right now. It has its own chapters in this guide.",
        "Poké Jobs on the Rotomi let boxed Pokémon earn experience while you play. Send them out before every long break."
      ],
      "bosses": [
        {
          "name": "Team Yell Grunts (Budew Drop Inn)"
        },
        {
          "name": "Hop (Motostoke)"
        }
      ],
      "recommended": [
        {
          "species": "Combee",
          "why": "Rolling Fields. Only females evolve, and **Vespiquen** is a solid early wall."
        },
        {
          "species": "Milcery",
          "why": "Route 4, your next stop. Keep the café sweets for it: **Alcremie** is a sturdy Fairy type."
        }
      ],
      "unlocks": [
        "Flying Taxi"
      ]
    },
    {
      "id": "swi1",
      "title": "Isle of Armor (DLC): arrival",
      "summary": "Optional, with the Expansion Pass. Ride to the Isle of Armor, meet Klara and join Mustard's dojo.",
      "areas": [
        "wr0201",
        "wr0201_i0101"
      ],
      "levelCap": 16,
      "sections": [
        {
          "title": "The Slowpoke at Wedgehurst Station",
          "intro": "You can start very early, but after the opening ceremony your team is a much better fit.",
          "steps": [
            "Fly to **Wedgehurst** and enter the station. A [[Galarian Slowpoke|marker:sw:leg:slowpoke]] (Lv. 12) sits in front of the gates and holds up the trains.",
            "Catch it. If you knock it out or run away, it simply comes back.",
            "The girl in pink who pushes past you is **Klara**, on her way to the same island. Show your **Armor Pass** at the gate and follow her."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Slowpoke's own evolutions",
              "text": "Galarian Slowpoke needs a Galarica Cuff to become [[Galarian Slowbro|dex:Galarian Slowbro]]. The twigs for it lie on the ground all over the island."
            }
          ]
        },
        {
          "title": "Armor Station",
          "marker": "sw:tr:klara1",
          "steps": [
            "A scientist adds the Isle of Armor Pokédex to yours. Many of its Pokémon live nowhere else in Galar.",
            "Klara takes you for the new student she should pick up, and asks for a battle outside."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Klara: Venipede Lv. 10, Galarian Slowpoke Lv. 12",
              "text": "Venipede is Bug and Poison: Fire, Flying and Rock moves beat it. Her Slowpoke is pure Psychic, so Yamper's Bite or Nickit works well. Her Poison moves can poison you, so carry a Pecha Berry."
            }
          ]
        },
        {
          "title": "Fields of Honor",
          "zone": "wr0201",
          "steps": [
            "Wild Pokémon are Lv. 10 to 15 for now: [[Buneary|dex:Buneary]], [[Jigglypuff|dex:Jigglypuff]], [[Krabby|dex:Krabby]], and with luck [[Abra|dex:Abra]], [[Ralts|dex:Ralts]] or [[Klefki|dex:Klefki]]. More [[Galarian Slowpoke|dex:Galarian Slowpoke]] sit on the beach.",
            "Pick up the [[Sun Stone|marker:sw:item:wr0201_ItemNormal_0_0]] in the middle, the [[Expert Belt|marker:sw:item:wr0201_ItemNormal_0_2]] in the northeast and **TR64 (Focus Blast)** [[close to it|marker:sw:item:wr0201_ItemRare_0]].",
            "The [[Berry shop|marker:sw:shop:wr0201berryshop]] and a [[Watt Trader|marker:sw:watt:isle]] are near the dojo.",
            "Is a woman called [[Regina|marker:sw:regina:wr0201_WR02_TradeNPC]] standing around? She takes a Galarian form and gives you the form of the same Pokémon from another region. She moves every day."
          ]
        },
        {
          "title": "151 Alolan Diglett",
          "marker": "sw:diglett:owner",
          "steps": [
            "A worker behind the first bridge [[has lost his Alolan Diglett|marker:sw:diglett:owner]]. All 151 are hidden on the island, and you can only see three hairs sticking out of the ground.",
            "Eighteen of them are in the Fields of Honor. The map on this page shows every one, for example [[here|marker:sw:dig:wr0201_F_DHIGUDA_3]] and [[here|marker:sw:dig:wr0201_F_DHIGUDA_7]].",
            "He pays in Alolan Pokémon with Hidden Abilities: Meowth for 5, Slowpoke in its Kantonian form for 10, then Vulpix (20), Sandshrew (30), Raichu (40), Marowak (50) and Exeggutor (75)."
          ]
        },
        {
          "title": "Master Dojo",
          "zone": "wr0201_i0101",
          "steps": [
            "Walk to the big house in the middle of the field. **Honey** lets you in although Klara would rather have you gone.",
            "Dojo master **Mustard** wants a battle on the court behind the house at once. Save first.",
            "You get the dojo uniform. The boy who meets you inside is **Hyde**, Mustard's son. He gives you the **Exp. Charm**, which raises the experience your team earns.",
            "Hyde's [[Cram-o-matic|marker:sw:svc:rigel1_sub_event_007:wr0201_i0101]] turns four items into one. Pay him 500 Watts once and it is yours to use.",
            "Mustard names three trials for the dojo's secret armor. In the first you must chase down three very fast Slowpoke. They are Lv. 17, so go on to Turffield and come back a little stronger."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Mustard: Mienfoo Lv. 13, Shinx Lv. 13",
              "text": "Mienfoo opens with Fake Out, which makes you flinch on the first turn. Flying, Psychic and Fairy moves beat it. Use a Ground or Grass type against Shinx, and expect Bite.",
              "after": 2
            }
          ]
        }
      ],
      "tips": [
        "Pokémon that walk in the open or swim here can be Lv. 20 to 45. The catch limit of your Badges counts on the island too."
      ],
      "bosses": [
        {
          "name": "Klara (first battle)"
        },
        {
          "name": "Mustard (first battle)"
        }
      ],
      "recommended": [
        {
          "species": "Alolan Meowth",
          "why": "Your prize for the first five Diglett. It evolves with high friendship."
        },
        {
          "species": "Shinx",
          "why": "From the Training Lowlands later on. **Luxray** hits hard with Electric and Dark moves."
        }
      ],
      "unlocks": [
        "Isle of Armor"
      ]
    },
    {
      "id": "sw05",
      "title": "Route 3, Galar Mine and Route 4",
      "summary": "Walk west along Route 3, cut through Galar's first mine and battle Bede before you reach farm country.",
      "areas": [
        "r0301",
        "d0201",
        "r0401"
      ],
      "levelCap": 18,
      "sections": [
        {
          "title": "Route 3",
          "zone": "r0301",
          "steps": [
            "[[Vulpix|dex:Vulpix]] (9%), [[Stunky|dex:Stunky]] and [[Trubbish|dex:Trubbish]] live in this grass, and all three are good against the first Gym. [[Rolycoly|dex:Rolycoly]] is the most common catch.",
            "Six Trainers stand along the road with Pokémon at Lv. 12 to 14. If you want to avoid them, wait until they look away or use the grass.",
            "Three [[Heal Balls|marker:sw:item:r0301_ItemNormal_0_0]] lie in a clearing close to Motostoke.",
            "Sonia waits at the fork in the middle. She tells you more about Galar's past, heals your team and gives you the **Escape Rope**. It is a Key Item here, so it never runs out.",
            "**TM37 (Beat Up)** is on [[the ledge south of the fork|marker:sw:item:r0301_ItemRare_0]].",
            "Talk to Becca in front of her tent for a Cheri Berry. The camp also works as a Flying Taxi stop from now on.",
            "Pick up the [[Super Potion|marker:sw:item:r0301_ItemNormal_0_3]] in the grass before the mine. The woman by the entrance heals your team."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "TM54 (Rock Blast)",
              "text": "You can see [[it on a ledge|marker:sw:item:r0301_ItemNormal_0_1]] but not reach it. The way up is through the mine: take the first branch to the west and walk out onto the cliff."
            }
          ]
        },
        {
          "title": "Galar Mine",
          "zone": "d0201",
          "intro": "The rails show the way. Follow them north and you cannot get lost.",
          "steps": [
            "Take the first branch on the left for three [[Great Balls|marker:sw:item:d0201_ItemNormal_0]], a Trainer and the exit to TM54.",
            "A side tunnel farther on has **TM26 (Scary Face)** [[at its west end|marker:sw:item:d0201_ItemRare_0]]. Look for the [[Hard Stone|marker:sw:hid:d0201_HiddenItem_0_1]] in the east and [[Heavy-Duty Boots|marker:sw:item:d0201_ItemNormal_0_1]] in the north. The boots protect the holder from Stealth Rock and Spikes.",
            "[[Timburr|dex:Timburr]], [[Diglett|dex:Diglett]], [[Drilbur|dex:Drilbur]], [[Woobat|dex:Woobat]] and [[Roggenrola|dex:Roggenrola]] live here. [[Drilbur|dex:Drilbur]] is the pick of the group: **Excadrill** at Lv. 31 carries many teams through Galar.",
            "Two [[Super Potions|marker:sw:item:d0201_ItemNormal_0_2]] lie in the northwest.",
            "The woman outside the exit heals your team again."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Bede: Solosis Lv. 13, Gothita Lv. 15, Hatenna Lv. 16",
              "text": "All three are pure Psychic. Nickit, Galarian Zigzagoon and any Bug or Ghost move take them apart. Solosis may use Endeavor to bring you down to its own low HP, so knock it out in one or two hits.",
              "after": 4
            }
          ]
        },
        {
          "title": "Route 4",
          "zone": "r0401",
          "steps": [
            "The road to Turffield is short, but the wheat fields on both sides hold six more Trainers and most of the items.",
            "Pick up three [[Nest Balls|marker:sw:item:r0401_ItemNormal_0]] in the southeast field and **TM07 (Pin Missile)** in the [[northeast one|marker:sw:item:r0401_ItemRare_0]].",
            "[[Galarian Meowth|dex:Galarian Meowth]] (Steel), [[Yamper|dex:Yamper]], [[Electrike|dex:Electrike]] and [[Pumpkaboo|dex:Pumpkaboo]] are common. [[Milcery|dex:Milcery]] (20%) is in the smaller patches, and [[Eevee|dex:Eevee]] is a 1% find.",
            "Two [[Diglett|dex:Diglett]] at Lv. 17 also pop out of the ground on this route.",
            "At the north end a Wooloo runs into you. Its keeper is **Milo**, the first Gym Leader, and he goes ahead to his stadium."
          ]
        }
      ],
      "tips": [
        "Galarian Meowth evolves at Lv. 28 into Perrserker, a Steel type you will like against the Fairy Gym.",
        "The camp on Route 3 is a good place to try your first curry. A shared curry restores HP and raises friendship."
      ],
      "bosses": [
        {
          "name": "Bede (Galar Mine)"
        }
      ],
      "recommended": [
        {
          "species": "Rolycoly",
          "why": "Galar Mine. **Coalossal** beats Grass, Fire, Ice and Bug types."
        },
        {
          "species": "Vulpix",
          "why": "Route 3. A good answer to the Grass Gym."
        },
        {
          "species": "Drilbur",
          "why": "Galar Mine. Ground and Steel **Excadrill** stays useful to the very end."
        }
      ],
      "unlocks": [
        "Escape Rope"
      ]
    },
    {
      "id": "swi2",
      "title": "Isle of Armor (DLC): trials 1 and 2",
      "summary": "Optional. Chase three very fast Slowpoke through the swamp, then look for mushrooms and meet Klara in a tunnel.",
      "areas": [
        "wr0202",
        "wr0203",
        "wr0209",
        "wr0210"
      ],
      "levelCap": 20,
      "sections": [
        {
          "title": "First trial: the fast Slowpoke",
          "zone": "wr0202",
          "steps": [
            "Leave the dojo to the west for the [[Soothing Wetlands|zone:wr0202]]. Three [[Galarian Slowpoke|dex:Galarian Slowpoke]] race around in circles with parts of Klara's uniform.",
            "They are Lv. 17, and you must battle each one. Their Speed is raised to the maximum, so they nearly always move first.",
            "While you are here, take **TR77 (Grass Knot)** in [[the north|marker:sw:item:wr0202_ItemRare_0]], the [[Damp Rock|marker:sw:item:wr0202_ItemNormal_0_1]] and **TR45 (Muddy Water)** [[in the middle|marker:sw:item:wr0202_ItemRare_0_0_0]].",
            "Twenty Alolan Diglett hide in the wetlands. [[Wooper|dex:Wooper]], [[Skorupi|dex:Skorupi]] and [[Lickitung|dex:Lickitung]] are worth a look too."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Catching up with them",
              "text": "They run a fixed circle and turn badly. Do not follow. Stand still on the path, or cut across the middle, and let them run into you.",
              "after": 2
            }
          ]
        },
        {
          "title": "Honey's gift",
          "steps": [
            "Go back to Mustard. **Honey** lets you choose a [[Bulbasaur or Squirtle|marker:sw:gift:bulbasaur]], Lv. 5. Both have the Gigantamax Factor, and you get five pieces of Armorite Ore on top.",
            "The [[student in the north of the dojo|marker:sw:svc:armor]] now teaches special moves for five Armorite Ore each."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "You only get one of them",
              "text": "The other one cannot be had from Honey later (though with mod #51340, wild [[Bulbasaur|dex:Bulbasaur]] appear in [[Forest of Focus|zone:wr0203]] and wild [[Squirtle|dex:Squirtle]] appear at [[Challenge Beach|zone:wr0204]] and [[Loop Lagoon|zone:wr0208]]). Choose by your first partner: Squirtle if you took Grookey or Scorbunny, Bulbasaur if you took Sobble.",
              "after": 1
            }
          ]
        },
        {
          "title": "Second trial: Forest of Focus",
          "zone": "wr0203",
          "steps": [
            "Mustard wants Max Soup, and for that you need three **Max Mushrooms**. The ones in the forest have all been eaten, so he sends you on to the Warm-Up Tunnel.",
            "Cross the wetlands and go into the [[Forest of Focus|zone:wr0203]].",
            "Pick up the [[Leaf Stone|marker:sw:item:wr0203_ItemNormal_0_1]] in the east, a [[Hyper Potion|marker:sw:item:wr0203_ItemNormal_0_0_0]] and **TR78 (Sludge Wave)** [[in the middle|marker:sw:item:wr0203_ItemRare_0_0]].",
            "The forest has [[Foongus|dex:Foongus]], [[Tangela|dex:Tangela]], [[Venipede|dex:Venipede]] and, with luck, [[Zorua|dex:Zorua]]. Zorua hides as another Pokémon until you battle it."
          ]
        },
        {
          "title": "Training Lowlands",
          "zone": "wr0209",
          "steps": [
            "East of the forest the land opens up. [[Tauros|dex:Tauros]], [[Miltank|dex:Miltank]], [[Scyther|dex:Scyther]] and [[Pinsir|dex:Pinsir]] are all found here at Lv. 13 to 18.",
            "Take the [[Upgrade|marker:sw:item:wr0209_ItemNormal_0_1]] in the east (with mod #51340, Porygon evolves by leveling up holding it, at Lv. 22, or by trade) and **TR49 (Calm Mind)** [[in the middle|marker:sw:item:wr0209_ItemRare_0]].",
            "[[Digging Pa|marker:sw:svc:rigel1_sub_event_009:wr0209]] buys Armorite Ore for Watts."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Big Pokémon in the open",
              "text": "Stoutland and Barraskewda here are Lv. 42, and several others are Lv. 28. They are far above your catch limit, so walk around them."
            }
          ]
        },
        {
          "title": "Warm-Up Tunnel",
          "zone": "wr0210",
          "steps": [
            "Enter the cave in the east of the lowlands. [[Sandshrew|dex:Sandshrew]] and [[Cubone|dex:Cubone]] live inside. **TR76 (Stealth Rock)** is on [[the west side|marker:sw:item:wr0210_ItemRare_0]].",
            "The mushrooms glow red near the far end. Klara says she saw them first.",
            "Pick the three mushrooms and take them back to Mustard. You and Klara are the only two who pass."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Klara: Galarian Slowpoke Lv. 18, Koffing Lv. 18, Whirlipede Lv. 19",
              "text": "Psychic moves are the safe answer to Koffing, because Ground misses it if it has Levitate. Fire and Rock beat Whirlipede, and Dark, Bug or Ghost beat Slowpoke. Steel types cannot be poisoned and make this easy.",
              "after": 2
            }
          ]
        }
      ],
      "tips": [
        "The third trial follows after the second Badge. Its Pokémon are Lv. 23 to 25.",
        "Max Mushrooms are rare at first, so do not spend any on soup yet. A later chapter explains it."
      ],
      "bosses": [
        {
          "name": "Klara (Warm-Up Tunnel)"
        }
      ],
      "recommended": [
        {
          "species": "Bulbasaur",
          "why": "Honey's gift. **Venusaur** is excellent for the Water and Rock Gyms."
        },
        {
          "species": "Squirtle",
          "why": "Honey's gift. **Blastoise** covers the Fire and Rock Gyms."
        }
      ],
      "unlocks": [
        "Armorite Ore tutor"
      ]
    },
    {
      "id": "sw06",
      "title": "Turffield and Route 5",
      "summary": "Herd twenty Wooloo, win the Grass Badge with your first Dynamax battle and get a bicycle on Route 5.",
      "areas": [
        "t0301",
        "t0301_g0102",
        "r0501"
      ],
      "levelCap": 21,
      "sections": [
        {
          "title": "Turffield",
          "zone": "t0301",
          "steps": [
            "Sonia's Yamper waits by the entrance. Follow it to the hill in the west, where the giant picture on the slope shows the Darkest Day. Sonia gives you Milo's League Card and two **Revives**.",
            "A man near the middle trades a Kantonian Meowth for a [[Galarian Meowth|marker:sw:trade:meowth]].",
            "Walk around the back of the stadium for **TM97 (Brutal Swing)** in [[the fenced area|marker:sw:item:t0301_ItemNormal_0]]. An Everstone is hidden beside the path southeast of the stadium."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The Turffield treasure",
              "text": "Talk to the girl on the hill, [[who has a treasure map|marker:sw:give:sub_event_003]]. Then read the standing stones in the order **Grass, Water, Fire**. Each one is weak to the one before. The ground at the Fire stone gives you an **Expert Belt**."
            },
            {
              "kind": "missable",
              "label": "TM11 (Solar Beam)",
              "text": "It lies [[across the water in the northeast|marker:sw:item:t0301_ItemNormal_0_0]]. Come back with the water-ready bike."
            }
          ]
        },
        {
          "title": "Turffield Stadium: the Gym Mission",
          "zone": "t0301_g0102",
          "steps": [
            "The [[Ball Guy|marker:sw:ballguy:t0301_g0101]] in the lobby gives you a **Friend Ball**. Then sign in at the desk and change into your uniform.",
            "The three Gym Trainers use Gossifleur, Budew, Oddish and Bounsweet at Lv. 16 and 17. You do not have to beat all of them if you can steer the flock around their Yamper."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Herd the Wooloo",
              "text": "Drive all 20 Wooloo into the straw wall at the end of each field. They run away from you, so stay behind the group and close to the middle. In the later fields a Yamper barks and scatters them. Beat the Trainer standing next to it and it stops.",
              "after": 1
            }
          ]
        },
        {
          "title": "Gym Leader Milo",
          "marker": "sw:gym:gym01l_01",
          "steps": [
            "You win the **Grass Badge**, **TM10 (Magical Leaf)** and the Grass uniform. You can now catch Pokémon up to Lv. 25, and Poké Marts sell Great Balls and Super Potions."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Milo: Gossifleur Lv. 19, Eldegoss Lv. 20",
              "text": "He Dynamaxes Eldegoss as soon as it comes out. Both are pure Grass, so Fire, Flying, Bug, Poison and Ice all hit hard. Keep your own Dynamax for Eldegoss: Max Airstream from Corvisquire also raises your Speed, and Max Flare from a Fire type usually ends the battle in two turns.",
              "after": 0
            }
          ]
        },
        {
          "title": "Route 5, west side",
          "zone": "r0501",
          "steps": [
            "Leave town to the east. Three [[Heal Balls|marker:sw:item:r0501_ItemNormal_0_2]] and **TM31 (Attract)** lie behind [[the tall grass|marker:sw:item:r0501_ItemRare_0]] in the south.",
            "[[Stufful|dex:Stufful]], [[Swirlix|dex:Swirlix]] and [[Minccino|dex:Minccino]] are common. [[Galarian Farfetch'd|dex:Galarian Farfetch'd]] (5%) is only found in Sword.",
            "The [[Pokémon Nursery|marker:sw:svc:azukariya:r0501]] raises two Pokémon and finds their Eggs. The breeder inside gives you a [[Toxel|marker:sw:gift:toxel]] and five Exp. Candies XS."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Save a Minccino",
              "text": "Someone in Hulbury trades a Cottonee for one."
            }
          ]
        },
        {
          "title": "The bridge",
          "marker": "sw:tr:yell3",
          "steps": [
            "Two Team Yell Grunts want to take a doctor's bike.",
            "The doctor gives you the **Rotom Bike**. Press + or - to ride.",
            "Hop stands farther along the bridge and wants a battle.",
            "Cross over to the east end. The gate there leads to Hulbury."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Yell: Galarian Zigzagoon Lv. 17, Thievul Lv. 18, then Sableye Lv. 18",
              "text": "Two single battles in a row. Fighting and Bug beat the first pair. Sableye is Dark and Ghost, so only Fairy moves are strong against it.",
              "after": 1
            },
            {
              "kind": "boss",
              "label": "Hop: Wooloo Lv. 18, Corvisquire Lv. 19, second-stage starter Lv. 21",
              "text": "Wooloo knows Double Kick, which hurts Dark and Steel types. Use Electric or Rock on Corvisquire and keep your own starter healthy for the last one. No Dynamax. He hands you a Revive afterwards.",
              "after": 3
            }
          ]
        }
      ],
      "tips": [
        "A Leaf Stone is hidden near the hilltop in Turffield. Oddish becomes Vileplume with it once it is a Gloom.",
        "You can come back to any Gym's Ball Guy later, but he gives his special ball only once."
      ],
      "bosses": [
        {
          "name": "Gym Leader Milo"
        },
        {
          "name": "Hop (Route 5)"
        }
      ],
      "recommended": [
        {
          "species": "Toxel",
          "why": "A gift on Route 5. **Toxtricity** is a brilliant attacker from Lv. 30 on."
        },
        {
          "species": "Corvisquire",
          "why": "Rookidee's evolution shrugs off Grass moves."
        }
      ],
      "unlocks": [
        "Grass Badge",
        "TM10",
        "Rotom Bike"
      ]
    },
    {
      "id": "swi3",
      "title": "Isle of Armor (DLC): trial 3",
      "summary": "Optional. One last battle against Klara decides who gets the dojo's secret armor.",
      "areas": [
        "wr0201",
        "wr0201_i0101"
      ],
      "levelCap": 25,
      "sections": [
        {
          "title": "The third trial",
          "marker": "sw:tr:klara3",
          "steps": [
            "Ride back to the Isle of Armor once you have a few Pokémon around Lv. 25. Talk to **Mustard** in the TV room on the right side of the dojo.",
            "Heal your team, then step out to the court behind the house. The battle starts when you talk to Mustard there.",
            "Put a Pecha Berry on every Pokémon that touches the ground.",
            "Skorupi is Poison and Bug: use Flying, Rock, Fire or Psychic.",
            "Galarian Weezing is Poison and Fairy. Psychic and Steel moves always hit it, while Ground misses if it has Levitate.",
            "Slowbro is Poison and Psychic. She Dynamaxes it. Ground, Ghost and Dark moves are strong against it.",
            "This court is a Power Spot, so you can Dynamax as well. Save it for Slowbro."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Klara: Skorupi Lv. 23, Galarian Weezing Lv. 24, Whirlipede Lv. 24, Galarian Slowbro Lv. 25",
              "text": "She cheats: two layers of **Toxic Spikes** lie on your side before the first turn, so everything that touches the ground gets badly poisoned. Lead with a Poison type such as Toxel, which clears the spikes when it comes in. Steel and Flying types are not affected at all.",
              "after": 3
            }
          ]
        },
        {
          "title": "The secret armor",
          "zone": "wr0201_i0101",
          "steps": [
            "Talk to Mustard inside after the battle. The secret armor is a Pokémon: [[Kubfu|marker:sw:gift:kubfu]], Lv. 10, a pure Fighting type. It joins your team at once.",
            "Klara admits that she cheated. Mustard forgives her, but she has to look after the dojo's Pokémon for six months.",
            "Take Kubfu with you when you go back to the mainland. It gains levels with the rest of the team and has to be about Lv. 30 for its own test."
          ]
        }
      ],
      "tips": [
        "Exp. Candies from raids bring Kubfu up to your team's level in a minute.",
        "Kubfu will evolve only at the end of its training, not by level."
      ],
      "bosses": [
        {
          "name": "Klara (third trial)"
        }
      ],
      "recommended": [
        {
          "species": "Kubfu",
          "why": "A gift. Its evolution **Urshifu** is one of the best Pokémon in the game."
        }
      ],
      "unlocks": [
        "Kubfu"
      ]
    },
    {
      "id": "sw07",
      "title": "Hulbury and Galar Mine No. 2",
      "summary": "Find the Water Gym Leader at the lighthouse, solve the pipe maze and follow Hop into the second mine.",
      "areas": [
        "t0401",
        "t0401_g0102",
        "d0302"
      ],
      "levelCap": 25,
      "sections": [
        {
          "title": "Hulbury",
          "zone": "t0401",
          "steps": [
            "A crowd surrounds **Chairman Rose**, whose disguise fools nobody. He invites you to a meal after your Gym battle.",
            "The market has a [[Herb Shop|marker:sw:shop:t0401herbshop]] and an [[Incense Shop|marker:sw:shop:t0401incenseshop]]. Herbs are cheap medicine, but they taste bitter and lower friendship.",
            "A trader in the southwest gives you a Cottonee [[for a Minccino|marker:sw:trade:cottonee]]. **Whimsicott** is a fine Pokémon for the later Dragon and Dark Gyms.",
            "Pick up five [[Net Balls|marker:sw:item:t0401_ItemNormal_0_0]] on the round pier and the [[Shell Bell|marker:sw:item:t0401_ItemNormal_0_1]] at the end of the southern jetty.",
            "The stadium's gatekeeper says that Nessa is not in. Walk east to the lighthouse and talk to her. She gives you her League Card and goes back to the Gym.",
            "Behind the lighthouse you find **TM82 (Electroweb)** in [[the northeast corner|marker:sw:item:t0401_ItemRare_0]]. An Electric move that also slows the target is very welcome for the next battle."
          ]
        },
        {
          "title": "Hulbury Stadium: the Gym Mission",
          "zone": "t0401_g0102",
          "steps": [
            "Get the **Lure Ball** from the [[Ball Guy|marker:sw:ballguy:t0401_g0101]] in the lobby.",
            "Three Trainers stand on the way with Tympole, Krabby, Corphish, Remoraid and Chewtle at Lv. 20 and 21."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The pipe maze",
              "text": "Red, yellow and blue pipes pour water over the path. A colored switch turns off every running pipe of its color and turns on every one that was off. Press a switch, look at which paths are open now, and go on to the next switch of the other color. If you are stuck, press the last one again: it always undoes itself.",
              "after": 1
            }
          ]
        },
        {
          "title": "Gym Leader Nessa",
          "marker": "sw:gym:gym02l_01",
          "steps": [
            "You win the **Water Badge**, **TM36 (Whirlpool)** and the Water uniform. The catch limit goes up to Lv. 30.",
            "Oleana outside the stadium reminds you of the invitation. Go to the **Captain's Table** near the [[Pokémon Center|marker:sw:pc:t0401_pc0101]]. Rose has to leave early, and Sonia gives you **TM79 (Retaliate)**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nessa: Goldeen Lv. 22, Arrokuda Lv. 23, Drednaw Lv. 24",
              "text": "Drednaw is Water and Rock and Dynamaxes at once. Grass moves do four times the damage. Electric moves are strong on the whole team. Gossifleur, Gloom or the Grookey line can win this alone. Without a Grass type, use Max Guard to sit out part of Drednaw's three Dynamax turns and hit back afterwards.",
              "after": 0
            }
          ]
        },
        {
          "title": "Galar Mine No. 2",
          "zone": "d0302",
          "steps": [
            "Hop waits at the way into the mine. He has heard that Kabu, the third Gym Leader, trains in there.",
            "[[Wimpod|dex:Wimpod]], [[Shellos|dex:Shellos]], [[Scraggy|dex:Scraggy]], [[Binacle|dex:Binacle]] and [[Noibat|dex:Noibat]] are the wild Pokémon, all at Lv. 20 to 24.",
            "Bede stops you partway through.",
            "Search the side paths for the [[Grip Claw|marker:sw:item:d0302_ItemNormal_0_0]], **TM49 (Sand Tomb)** in [[the south|marker:sw:item:d0302_ItemRare_0_0]] and three [[Dusk Balls|marker:sw:item:d0302_ItemNormal_0_1]] in the northeast. TM53 (Mud Shot) is across the water, so [[leave it for later|marker:sw:item:d0302_ItemRare_0]].",
            "Near the exit Team Yell blocks Kabu's way. Hop fights at your side.",
            "Kabu thanks you both and hurries home. Go on to the Motostoke Outskirts."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Flat round things on the floor",
              "text": "They look like items but are **Galarian Stunfisk**, Lv. 25. Step on one and it snaps shut. It is Ground and Steel and worth catching.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Bede: Solosis Lv. 21, Gothita Lv. 22, Galarian Ponyta Lv. 22, Hatenna Lv. 23",
              "text": "Still all pure Psychic, Ponyta included, so Dark, Ghost and Bug moves work on every one of them. Gothita has Rock Tomb for your Flying types. Afterwards he gives you his League Card.",
              "after": 3
            },
            {
              "kind": "boss",
              "label": "Team Yell: Galarian Linoone Lv. 22, Pancham Lv. 21, Thievul Lv. 21, Liepard Lv. 22",
              "text": "A double battle with four Pokémon against you. Fighting moves are strong on all but Pancham, which is a Fighting type itself: use Flying or Fairy there. Fairy moves are strong on all four.",
              "after": 5
            }
          ]
        }
      ],
      "tips": [
        "Give your lead an Oran Berry before every Gym. A Gym Leader's first hit is often the one that decides the battle.",
        "The Incense items matter only for a few Eggs. Skip them unless you want the baby Pokémon."
      ],
      "bosses": [
        {
          "name": "Gym Leader Nessa"
        },
        {
          "name": "Bede (Galar Mine No. 2)"
        },
        {
          "name": "Team Yell Grunts (Galar Mine No. 2)"
        }
      ],
      "recommended": [
        {
          "species": "Boltund",
          "why": "Evolve Yamper at Lv. 25 for a fast Electric attacker."
        },
        {
          "species": "Wimpod",
          "why": "Galar Mine No. 2. Slow to raise, but **Golisopod** at Lv. 30 hits like a truck."
        }
      ],
      "unlocks": [
        "Water Badge",
        "TM36",
        "TM79"
      ]
    },
    {
      "id": "sw08",
      "title": "Motostoke Outskirts and Kabu",
      "summary": "Walk back to Motostoke by night, settle things with Marnie and win Kabu's Fire Badge.",
      "areas": [
        "d0301",
        "c0101",
        "c0101_g0102"
      ],
      "levelCap": 27,
      "sections": [
        {
          "title": "Motostoke Outskirts",
          "zone": "d0301",
          "steps": [
            "It is a short, dark path with [[Noctowl|dex:Noctowl]], [[Sudowoodo|dex:Sudowoodo]], [[Koffing|dex:Koffing]] and a rare [[Hatenna|dex:Hatenna]] or [[Sawk|dex:Sawk]].",
            "[[Sudowoodo|dex:Sudowoodo]] looks like a tree beside the road. It is a pure Rock type and will help a lot in the coming Gym.",
            "Two Trainers wait here: Caroline (Yamper Lv. 22, Swoobat Lv. 24) and the police officer Raymond (Growlithe Lv. 23).",
            "Pick up the three [[Great Balls|marker:sw:item:d0301_ItemRare_0]] at the east end."
          ]
        },
        {
          "title": "Budew Drop Inn: Marnie",
          "marker": "sw:tr:marnie1",
          "steps": [
            "Go to the hotel to stay the night. Marnie is in the lobby.",
            "She gives you Kabu's League Card and two Burn Heals. Take the hint and stock up on more."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Marnie: Croagunk Lv. 24, Scraggy Lv. 24, Morpeko Lv. 26",
              "text": "Croagunk is Poison and Fighting, so Psychic does four times the damage. Scraggy is Dark and Fighting, and Fairy does four times the damage to it. Morpeko is Electric and Dark. Its Hunger Switch changes how it looks every turn but not its types, so Ground, Fighting, Bug and Fairy moves are always strong.",
              "after": 1
            }
          ]
        },
        {
          "title": "Motostoke Stadium: the Gym Mission",
          "zone": "c0101_g0102",
          "steps": [
            "A Gym Trainer joins every battle and tries to spoil it. If their Pokémon lands the last hit, you get nothing.",
            "Attack their Pokémon first or put the wild one to sleep. Then throw balls early: the wild Pokémon are weak, and two catches and one knockout are enough.",
            "You keep what you catch. All three are strong picks for the rest of the game."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Five points",
              "text": "Three patches of grass hold a wild Pokémon each time you step in: [[Sizzlipede|dex:Sizzlipede]], [[Litwick|dex:Litwick]] and [[Vulpix|dex:Vulpix]]. Knocking one out is worth one point, and catching one is worth two. You need five.",
              "after": 0
            }
          ]
        },
        {
          "title": "Gym Leader Kabu",
          "marker": "sw:gym:gym03l_01",
          "steps": [
            "Drednaw fits perfectly here with Water and Rock moves. Give it a Rawst Berry to cure a burn at once.",
            "You win the **Fire Badge**, **TM38 (Will-O-Wisp)** and the Fire uniform. The catch limit goes up to Lv. 35."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Kabu: Ninetales Lv. 25, Arcanine Lv. 25, Centiskorch Lv. 27",
              "text": "Ninetales and Arcanine both carry Will-O-Wisp, and a burn halves your physical damage. Use special attackers or Fire types, which cannot be burned. He **Gigantamaxes Centiskorch** at once: it is Fire and Bug, so Rock moves do four times the damage. Its G-Max move traps your Pokémon and hurts it every turn.",
              "after": 0
            }
          ]
        },
        {
          "title": "Off to the north",
          "zone": "c0101",
          "steps": [
            "Milo, Nessa and Kabu see you off at the south gate. Not many challengers make it past all three of them.",
            "In the Wild Area, Bede stops Hop and beats him badly. Hop goes on alone.",
            "With three Badges the guard at the bridge north of Lake Miloch lets you pass."
          ]
        }
      ],
      "tips": [
        "The upper Pokémon Center is a short walk from the hotel. Heal between Marnie and the Gym.",
        "Shops now sell Repels. They keep weaker Pokémon in the tall grass away, but not the ones you can see."
      ],
      "bosses": [
        {
          "name": "Marnie (Budew Drop Inn)"
        },
        {
          "name": "Gym Leader Kabu"
        }
      ],
      "recommended": [
        {
          "species": "Drednaw",
          "why": "Water and Rock moves are both perfect against Kabu."
        },
        {
          "species": "Litwick",
          "why": "From the Gym mission. **Chandelure** has huge Special Attack."
        }
      ],
      "unlocks": [
        "Fire Badge",
        "TM38"
      ]
    },
    {
      "id": "swi4",
      "title": "Isle of Armor (DLC): Kubfu's training",
      "summary": "Optional. Show Kubfu the island, choose one of two towers and climb it with Kubfu alone.",
      "areas": [
        "wr0204",
        "wr0207",
        "wr0208",
        "wr0205",
        "wr0206",
        "wr0211",
        "wr0201_i0201",
        "wr0201_i0202",
        "wr0201_i0203",
        "wr0201_i0204",
        "wr0201_i0205",
        "wr0201_i0301",
        "wr0201_i0302",
        "wr0201_i0303",
        "wr0201_i0304",
        "wr0201_i0305"
      ],
      "levelCap": 30,
      "sections": [
        {
          "title": "Becoming best friends",
          "steps": [
            "Mustard marks spots with a view on your Town Map. A dojo student waits at each one. Bring Kubfu in your team and enjoy the view together to raise its friendship.",
            "Battles, camping and curry count as well, and a Soothe Bell speeds things up. When the game says that you and Kubfu are the best of friends, you can skip the other spots."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "You do not have to do it in one trip",
              "text": "Kubfu grows closer to you while you play the main story. Come back when it is near Lv. 30."
            }
          ]
        },
        {
          "title": "Challenge Beach and Courageous Cavern",
          "zone": "wr0204",
          "steps": [
            "From the wetlands, go through the forest to the coast. The view is next to the blue [[Tower of Waters|zone:wr0201_i0301]]. **TR98 (Liquidation)** lies in [[the north|marker:sw:item:wr0204_ItemRare_0]] and **TR80 (Electro Ball)** in [[the east|marker:sw:item:wr0204_ItemRare_0_0]].",
            "[[Magnemite|dex:Magnemite]] and [[Psyduck|dex:Psyduck]] live here, and [[Staryu|dex:Staryu]] on the sand.",
            "[[Courageous Cavern|zone:wr0207]] is the way to the next bay. Look for the [[Icy Rock|marker:sw:item:wr0207_ItemNormal_0]], **TR37 (Taunt)** [[in the north|marker:sw:item:wr0207_ItemRare_0]] and a few Max Mushrooms."
          ]
        },
        {
          "title": "Loop Lagoon",
          "zone": "wr0208",
          "steps": [
            "A student at the water shows you the second view. Take the [[Heat Rock|marker:sw:item:wr0208_ItemNormal_0]], the [[Sea Incense|marker:sw:item:wr0208_ItemNormal_0_0]] and **TR25 (Psyshock)** [[in the north|marker:sw:item:wr0208_ItemRare_0]].",
            "[[Mareanie|dex:Mareanie]], [[Clobbopus|dex:Clobbopus]] and [[Sandygast|dex:Sandygast]] are the finds of this bay."
          ]
        },
        {
          "title": "Brawlers' Cave and Challenge Road",
          "zone": "wr0205",
          "steps": [
            "The cave starts at the east edge of the wetlands. Its viewing spot is inside. A [[Moon Stone|marker:sw:hid:wr0205_HiddenItem_0_13]] and **TR31 (Iron Tail)** lie in [[the east half|marker:sw:item:wr0205_ItemRare_0]].",
            "The far exit leads up to [[Challenge Road|zone:wr0206]] with the red [[Tower of Darkness|zone:wr0201_i0201]] and another view. The [[Metal Coat|marker:sw:item:wr0206_ItemNormal_0]] and the [[Muscle Band|marker:sw:item:wr0206_ItemNormal_0_0]] are in the west, and **TR95 (Throat Chop)** is in [[the north|marker:sw:item:wr0206_ItemRare_0]].",
            "[[Jangmo-o|dex:Jangmo-o]], [[Rockruff|dex:Rockruff]], [[Mienfoo|dex:Mienfoo]] and [[Salandit|dex:Salandit]] live on this road."
          ]
        },
        {
          "title": "Potbottom Desert",
          "zone": "wr0211",
          "steps": [
            "Go through the Warm-Up Tunnel to reach it. The student stands right at the entrance.",
            "This is the best place on the island for evolution items: the [[Protector|marker:sw:item:wr0211_ItemNormal_1_0]] for Rhydon and a [[Fire Stone|marker:sw:item:wr0211_ItemNormal_0_1]]. The [[Flame Orb|marker:sw:item:wr0211_ItemNormal_0_0]], the [[Rocky Helmet|marker:sw:item:wr0211_ItemNormal_0]] and the [[Smooth Rock|marker:sw:item:wr0211_ItemNormal_1]] are here too."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Strong ones in the sand",
              "text": "Rhyperior is Lv. 50, and several others are Lv. 42. Give them room."
            }
          ]
        },
        {
          "title": "Choosing a tower",
          "zone": "wr0201_i0201",
          "steps": [
            "Show Kubfu to Mustard. He takes you outside and explains the **Towers of Two Fists**.",
            "Kubfu must climb alone, so put everyone else in your boxes. Level it to about 30 and teach it Brick Break, Aerial Ace or a move from the TRs you have found.",
            "The guard at the door heals Kubfu for free if you lose and come back out."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "This choice is final",
              "text": "The **Tower of Darkness** makes a Fighting and Dark [[Urshifu|dex:Urshifu]], Single Strike Style, with one heavy blow that always lands a critical hit. The **Tower of Waters** makes a Fighting and Water one, Rapid Strike Style, with three quick hits. The other tower closes for good, though with mod #51340 wild [[Kubfu|dex:Kubfu]] ([[Fields of Honor|zone:wr0201]], fog) and both [[Urshifu|dex:Urshifu]] styles ([[Challenge Road|zone:wr0206]], fog) can still be caught later. Save before you go in.",
              "after": 1
            }
          ]
        },
        {
          "title": "Tower of Darkness",
          "zone": "wr0201_i0205",
          "steps": [
            "Four students wait on the way, one per floor: Zorua Lv. 23, Scraggy Lv. 24, Inkay Lv. 25 and Krokorok Lv. 26. Fighting moves are strong on all but Inkay, whose Psychic side cancels the bonus. A Bug move does four times the damage to it."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Mustard: Kubfu Lv. 30",
              "text": "He opens with Aerial Ace, then Focus Energy. Aerial Ace is strong against you as well, so attack first and heal once if you drop below half."
            }
          ]
        },
        {
          "title": "Tower of Waters",
          "zone": "wr0201_i0305",
          "steps": [
            "Here the students use Psyduck Lv. 23, Krabby Lv. 24, Marill Lv. 25 and Poliwhirl Lv. 26. Brick Break gets you through three of them. Marill is part Fairy and shrugs it off, so use Aerial Ace there.",
            "Afterwards, look at the scroll on the wall with Kubfu. It evolves on the spot, and Mustard gives you his League Card."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Mustard: Kubfu Lv. 30",
              "text": "The same battle as in the other tower. Your own Aerial Ace hits his Kubfu hard.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Urshifu can Gigantamax as well, but it needs a special soup. That comes much later.",
        "The next part of the island story opens after you become Champion."
      ],
      "bosses": [
        {
          "name": "Mustard (Tower of Darkness)"
        },
        {
          "name": "Mustard (Tower of Waters)"
        }
      ],
      "recommended": [
        {
          "species": "Urshifu",
          "why": "One of the best Pokémon in the game. Single Strike is simpler to use. Rapid Strike breaks a Substitute or a Focus Sash and keeps hitting."
        }
      ],
      "unlocks": [
        "Urshifu"
      ]
    },
    {
      "id": "sw09",
      "title": "Wild Area (north)",
      "summary": "With three Badges you can cross the bridge into the north half of the Wild Area. Hammerlocke is on the far side.",
      "areas": [
        "wr0121",
        "wr0122",
        "wr0131",
        "wr0135",
        "wr0132",
        "wr0133",
        "wr0136",
        "wr0134"
      ],
      "levelCap": 33,
      "sections": [
        {
          "title": "Motostoke Riverbank",
          "zone": "wr0121",
          "steps": [
            "The bridge past North Lake Miloch opens once you have three Badges.",
            "[[Rhyhorn|dex:Rhyhorn]], [[Sneasel|dex:Sneasel]], [[Skorupi|dex:Skorupi]] and [[Clefairy|dex:Clefairy]] appear here at Lv. 26 to 28, depending on the weather.",
            "Take **TM39 (Facade)** in [[the middle|marker:sw:item:wr0121_ItemRare_0_0]] and a [[Fire Stone|marker:sw:item:wr0121_ItemNormal_0]] in the south.",
            "A Snorlax sleeps in the open at Lv. 36. That is one level too high to catch today, but not for long."
          ]
        },
        {
          "title": "Bridge Field",
          "zone": "wr0122",
          "steps": [
            "The second [[Pokémon Nursery|marker:sw:svc:azukariya:wr0122]] stands here, so Eggs hatch while you ride around the wide open ground.",
            "The [[Digging Duo|marker:sw:svc:horidashioyaji:wr0122]] beside it dig for 500 Watts a time. The brother on the left finds better things but tires sooner. The one on the right lasts longer. Fossils and evolution stones are the usual finds.",
            "Pick up **TM75 (Low Sweep)** in [[the south|marker:sw:item:wr0122_ItemRare_0]] and a [[Water Stone|marker:sw:item:wr0122_ItemRare_0_0]] in the west.",
            "[[Cubchoo|dex:Cubchoo]], [[Stufful|dex:Stufful]], [[Maractus|dex:Maractus]] and [[Wobbuffet|dex:Wobbuffet]] are typical here. Keep a [[Maractus|dex:Maractus]] in your boxes: someone in Stow-on-Side wants one."
          ]
        },
        {
          "title": "Stony Wilderness and Giant's Cap",
          "zone": "wr0131",
          "steps": [
            "The road goes on north between the standing stones of the [[Stony Wilderness|zone:wr0131]]. Wild Pokémon are Lv. 28 to 30.",
            "Next to it lies [[Giant's Cap|zone:wr0135]], with a [[Dawn Stone|marker:sw:item:wr0135_ItemNormal_0]] near the west edge and many dens. A Dawn Stone turns a male Kirlia into Gallade and a female Snorunt into Froslass."
          ]
        },
        {
          "title": "Dusty Bowl and Giant's Mirror",
          "zone": "wr0132",
          "steps": [
            "The Pokémon in the [[Dusty Bowl|zone:wr0132]] are Lv. 42 and up, so you can look but not catch.",
            "Grab the [[Moon Stone|marker:sw:item:wr0132_ItemNormal_0]] in the north, the [[Sun Stone|marker:sw:item:wr0132_ItemNormal_0_0]] in the west and **TM73 (Cross Poison)** in [[the northwest|marker:sw:item:wr0132_ItemRare_0]].",
            "[[Giant's Mirror|zone:wr0133]] beside it has [[Pawniard|dex:Pawniard]] and [[Drilbur|dex:Drilbur]] around its lake."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "How to get Runerigus",
              "text": "Take a [[Galarian Yamask|dex:Galarian Yamask]] from Route 6 and let it lose at least 49 HP in battle without fainting. Do not heal it. Then walk under the big stone arch in the Dusty Bowl.",
              "after": 2
            },
            {
              "kind": "missable",
              "label": "Lake of Outrage",
              "text": "The [[lake in the far northwest|zone:wr0136]] has a ring of standing stones that hides eight kinds of evolution stone, the [[Focus Sash|marker:sw:item:wr0136_ItemNormal_0]], the [[Assault Vest|marker:sw:item:wr0136_ItemNormal_0_0]] and TM65 (Shadow Claw). You need a bike that rides on water, which comes after the sixth Badge."
            }
          ]
        },
        {
          "title": "Hammerlocke Hills",
          "zone": "wr0134",
          "steps": [
            "[[Honedge|dex:Honedge]] and [[Morelull|dex:Morelull]] are the best catches at Lv. 29 to 31. A [[Hawlucha|dex:Hawlucha]] (Lv. 36) walks around in the open.",
            "Heal at a camp, then climb the long stairs in the north. The city gate looks like a dragon's head.",
            "The guard at the top checks your Badges. Bede is there too and boasts about his win over Hop, but he does not battle you."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Catch limit",
              "text": "With three Badges, balls work on Pokémon up to Lv. 35. Poké Dolls get you away from everything else."
            }
          ]
        }
      ],
      "tips": [
        "Check the Town Map for a thunderstorm, snow or fog before you hunt. Rare weather brings rare Pokémon.",
        "Dens show more stars as you win Badges, and the TRs they drop are the cheapest way to strong moves."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Hawlucha",
          "why": "A quick Fighting and Flying type, very good against the next Gym."
        },
        {
          "species": "Honedge",
          "why": "Hammerlocke Hills. **Aegislash** (Dusk Stone after Lv. 35) is immune to Fighting moves."
        }
      ],
      "unlocks": [
        "Digging Duo"
      ]
    },
    {
      "id": "sw10",
      "title": "Hammerlocke, Route 6 and Stow-on-Side",
      "summary": "Meet the Chairman in Hammerlocke, climb Route 6 and win the Fighting Badge. Then stop Bede at the old mural.",
      "areas": [
        "c0201",
        "r0601",
        "t0501",
        "t0501_g0102"
      ],
      "levelCap": 36,
      "sections": [
        {
          "title": "Hammerlocke",
          "zone": "c0201",
          "intro": "The biggest city so far, with three Pokémon Centers and Galar's hardest Gym, which you cannot enter yet.",
          "steps": [
            "Go straight ahead to the stadium. Rose explains that it is also a power plant and tells you to see the vault. The [[Ball Guy|marker:sw:ballguy:c0201_g0201]] gives you a **Level Ball**.",
            "Visit the first house east of the stadium: [[the girl|marker:sw:give:sub_event_016]] gives you a **Soothe Bell**. Two other people there check [[base points|marker:sw:svc:effort_power_check:c0201_i0401]] and [[friendship|marker:sw:svc:nakayoshi_check:c0201_i0401]].",
            "In the house west of the central Pokémon Center, **Black Belt Brian** sends out a single Cottonee at Lv. 2 that is harder to knock out than it looks. Win for a **Focus Sash**.",
            "The [[weather enthusiast|marker:sw:give:sub_event_018]] on the way to the station gives you the Heat Rock today, and the Damp, Icy and Smooth Rocks on the following days. The last gift is a Utility Umbrella.",
            "The two outer Pokémon Centers sell TMs. The [[west one|marker:sw:pc:c0201_pc0101]] has weather moves and Bullet Seed, the [[east one|marker:sw:pc:c0201_pc0301]] the elemental fangs, Weather Ball and the terrains.",
            "The [[move tutor|marker:sw:svc:waza_oshie_gattai:c0201]] in the southwest teaches your starter its Pledge move for free."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "An old letter",
              "text": "A girl called **Paula** stands by the castle wall near the station. Take her letter to Frank in Ballonlea. He gives you a **Choice Scarf**. Afterwards a Reaper Cloth lies where Paula stood, and she is gone."
            }
          ]
        },
        {
          "title": "Hammerlocke Vault",
          "marker": "sw:item:c0201_ItemNormal_0",
          "steps": [
            "Raihan, the eighth Gym Leader, guards the door in the west. Sonia is on the top floor with tapestries that tell a story of two heroes. She gives you two Revives. **TM29 (Charm)** lies [[on the roof|marker:sw:item:c0201_ItemNormal_0]].",
            "A woman in front of the vault trades a [[Togepi for a Toxel|marker:sw:trade:togepi]]. The one from the Nursery is fine. **Togekiss** needs friendship and a Shiny Stone and is worth it.",
            "The [[boy by the vault|marker:sw:give:sub_event_034]] looks for an Applin. Lend him one, and he gives it back together with a **Tart Apple**, which evolves it into [[Flapple|dex:Flapple]]. Applin lives on Route 5."
          ]
        },
        {
          "title": "Route 6",
          "zone": "r0601",
          "steps": [
            "Two Team Yell Grunts stop you past the bridge. You fight them one after the other.",
            "Opal, an elderly Gym Leader, introduces herself and gives you her League Card.",
            "Climb the ladders. [[Galarian Yamask|dex:Galarian Yamask]] is common, and [[Axew|dex:Axew]] (5%) and [[Trapinch|dex:Trapinch]] (1%) are the rare ones.",
            "**TM30 (Steel Wing)** is on [[the cliff|marker:sw:item:r0601_ItemRare_0]], three [[Ultra Balls|marker:sw:item:r0601_ItemNormal_0_1]] lie on a ledge in the south, and **TM15 (Dig)** is [[beside the camp|marker:sw:item:r0601_ItemNormal_0_0]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Yell: Stunky Lv. 29, Galarian Linoone Lv. 30, then Liepard Lv. 30",
              "text": "Fighting moves deal with Linoone and Liepard. Stunky is Poison and Dark, so only Ground is strong against it.",
              "after": 1
            },
            {
              "kind": "puzzle",
              "label": "Galar's mixed-up fossils",
              "text": "**Cara Liss** near the camp joins two half fossils into one Pokémon. Bird and Drake make [[Dracozolt|dex:Dracozolt]], Bird and Dino [[Arctozolt|dex:Arctozolt]], Fish and Drake [[Dracovish|dex:Dracovish]], Fish and Dino [[Arctovish|dex:Arctovish]]. Two Fossilized Dinos are hidden behind a rock south of the camp, and the Digging Duo find more."
            }
          ]
        },
        {
          "title": "Stow-on-Side",
          "zone": "t0501",
          "steps": [
            "The man in the [[Pokémon Center|marker:sw:pc:t0501_pc0101]] asks [[type questions|marker:sw:give:sub_event_006]]. Answer all of them for two **Fossilized Birds**.",
            "The cabbie in the house below the stairs gives you **TM06 (Fly)** [[as a thank you|marker:sw:give:sub_event_019]].",
            "Climb the ladders for **TM74 (Venoshock)** on [[the west roof|marker:sw:item:t0501_ItemNormal_0_0]] and a [[Cracked Pot|marker:sw:item:t0501_ItemNormal_0_1]] on the south one, which evolves Sinistea. A [[Dusk Stone|marker:sw:item:t0501_ItemRare_0]] lies behind the Pokémon Center and a [[Rocky Helmet|marker:sw:item:t0501_ItemNormal_0]] on the lower level.",
            "A man on a rooftop in the west trades a [[Hatenna for a Maractus|marker:sw:trade:hatenna]].",
            "The market has two useful stalls. One sells a single rare item a day for ₽3,000. The other buys one treasure a day for much more than a Poké Mart."
          ]
        },
        {
          "title": "Hop below the stadium",
          "marker": "sw:tr:hop5",
          "steps": [
            "Opal turns up again and gives you Bea's League Card."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Cramorant Lv. 28, Toxel Lv. 29, Silicobra Lv. 30, starter Lv. 33",
              "text": "He has changed nearly his whole team. Electric beats Cramorant, Ground beats Toxel, and Water or Grass beats Silicobra. Beware of Silicobra's Glare, which paralyzes.",
              "after": 0
            }
          ]
        },
        {
          "title": "Stow-on-Side Stadium",
          "zone": "t0501_g0102",
          "steps": [
            "The [[Ball Guy|marker:sw:ballguy:t0501_g0101]] has a **Heavy Ball** for you.",
            "You win the **Fighting Badge**, **TM42 (Revenge)** and the Fighting uniform. The catch limit is now Lv. 40."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The spinning cup",
              "text": "You ride down a slope in a round cup. Turn the stick in circles to steer it left or right. Boxing gloves on the walls punch you in the direction they point, so aim to pass on the side that sends you forward. Three stops on the way are Gym Trainers with Pokémon at Lv. 31 to 33.",
              "after": 1
            },
            {
              "kind": "boss",
              "label": "Bea: Hitmontop Lv. 34, Pangoro Lv. 34, Sirfetch'd Lv. 35, Machamp Lv. 36",
              "text": "Flying, Psychic and Fairy moves are strong on her Pokémon, but Pangoro is part Dark, so Psychic does nothing to it while Fairy does four times the damage. She **Gigantamaxes Machamp**. Its G-Max move raises her critical hit chance, so do not try to outlast it: use Max Airstream or a Ghost type. Machamp has Knock Off for Ghosts.",
              "after": 1
            }
          ]
        },
        {
          "title": "The mural",
          "marker": "sw:tr:bede3",
          "steps": [
            "Sonia waits outside, and then something crashes on the hill. Climb the stairs left of the stadium.",
            "Bede is using the Chairman's Copperajah to break the mural for Wishing Stars.",
            "Rose arrives and throws Bede out of the Gym Challenge. Behind the broken wall are statues of two heroes and two Pokémon. Sonia gives you two more Revives."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Bede: Duosion Lv. 32, Gothorita Lv. 32, Galarian Ponyta Lv. 33, Hattrem Lv. 35",
              "text": "Duosion may put up Light Screen and Reflect first. Dark, Bug and Ghost moves are still all you need. Steel types take Hattrem's Fairy moves easily.",
              "after": 2
            }
          ]
        }
      ],
      "tips": [
        "Heal in town before you walk up to the mural. The battle starts as soon as you reach the top."
      ],
      "bosses": [
        {
          "name": "Hop (Stow-on-Side)"
        },
        {
          "name": "Gym Leader Bea"
        },
        {
          "name": "Bede (Stow-on-Side mural)"
        }
      ],
      "recommended": [
        {
          "species": "Corviknight",
          "why": "Flying moves and great Defense make Bea's Gym simple."
        },
        {
          "species": "Togepi",
          "why": "Trade a Toxel for it by the vault in Hammerlocke. **Togekiss** is superb."
        },
        {
          "species": "Dracozolt",
          "why": "Combine a Fossilized Bird and a Fossilized Drake on Route 6."
        }
      ],
      "unlocks": [
        "Fighting Badge",
        "TM42",
        "Fossil revival"
      ]
    },
    {
      "id": "swi5",
      "title": "Isle of Armor (DLC): Max Soup",
      "summary": "Optional. By now your partner is fully evolved, and the dojo's kitchen can teach it to Gigantamax.",
      "areas": [
        "wr0201_i0101",
        "wr0203",
        "wr0210",
        "wr0205",
        "wr0207"
      ],
      "levelCap": 38,
      "sections": [
        {
          "title": "What Max Soup does",
          "zone": "wr0201_i0101",
          "steps": [
            "The student in the dojo kitchen, left of the main room, cooks **Max Soup** from three **Max Mushrooms**. Everything else is already in the pot.",
            "A Pokémon that drinks it gets the Gigantamax Factor. Give it a second bowl and it loses the factor again.",
            "It works on fully evolved Pokémon of kinds that have a Gigantamax form. The book on the kitchen shelf lists them all: your starter, Corviknight, Orbeetle, Drednaw, Coalossal, Toxtricity, Centiskorch, Hatterene, Grimmsnarl, Copperajah and more."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Pikachu, Eevee and Meowth",
              "text": "These three have to drink it before they evolve, and then they can never evolve. Use a spare one."
            }
          ]
        },
        {
          "title": "Where the mushrooms grow",
          "zone": "wr0203",
          "steps": [
            "You need three per Pokémon. If you still have the three from the second trial, you can cook at once.",
            "Look in the [[Forest of Focus|zone:wr0203]], the [[Warm-Up Tunnel|zone:wr0210]], [[Brawlers' Cave|zone:wr0205]] and [[Courageous Cavern|zone:wr0207]]. The forest has the most spots, twelve in all."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "They come back slowly",
              "text": "Picked mushrooms do not grow again by the day. One comes back after about three Max Raid Battles. Raids also earn the Watts for Honey's dojo upgrades."
            }
          ]
        },
        {
          "title": "What to feed first",
          "zone": "wr0201_i0101",
          "steps": [
            "[[Rillaboom|dex:Rillaboom]], [[Cinderace|dex:Cinderace]] and [[Inteleon|dex:Inteleon]] get G-Max moves with a fixed power of 160 that ignore the target's Ability. They are the safe first choice.",
            "[[Venusaur|dex:Venusaur]] and [[Blastoise|dex:Blastoise]] from Honey already have the factor, so do not waste soup on them.",
            "[[Urshifu|dex:Urshifu]] needs a stronger recipe. Mustard's family learns it after the main story."
          ]
        }
      ],
      "tips": [
        "Gigantamax works wherever Dynamax works and also lasts three turns. The only change is the look and the special G-Max move.",
        "Go back to the mainland when you are done. Glimwood Tangle is next."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Coalossal",
          "why": "Its G-Max move keeps hurting the other side for four turns."
        }
      ],
      "unlocks": [
        "Max Soup"
      ]
    },
    {
      "id": "sw11",
      "title": "Glimwood Tangle and Ballonlea",
      "summary": "Find your way through a dark forest full of glowing mushrooms, then pass Opal's quiz to win the Fairy Badge.",
      "areas": [
        "d0401",
        "t0601",
        "t0601_g0104"
      ],
      "levelCap": 38,
      "sections": [
        {
          "title": "Glimwood Tangle",
          "zone": "d0401",
          "steps": [
            "The path east of Stow-on-Side leads into the forest. It is dark, but every mushroom you touch lights up for a while.",
            "At the first fork go right, then keep to the right-hand wall. That is the shortest way.",
            "For the items, look around first: Bright Powder west of the first fork, a Big Root on the east path, **TM24 (Snore)** in a [[dead end|marker:sw:item:d0401_ItemRare_0_0]] and **TM56 (U-turn)** on [[a ledge behind Madame Judy|marker:sw:item:d0401_ItemRare_0]].",
            "[[Morgrem|dex:Morgrem]], [[Hattrem|dex:Hattrem]] and [[Shiinotic|dex:Shiinotic]] are common. [[Indeedee|dex:Indeedee]] (5%) and [[Sinistea|dex:Sinistea]] take longer. A few mushrooms hide an [[Impidimp|dex:Impidimp]] at Lv. 31.",
            "Four Trainers wait in the dark. Cook Derek and Madame Judy are hard to avoid."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Two kinds of Sinistea",
              "text": "One in ten Sinistea is the Antique Form, and it needs a Chipped Pot instead of a Cracked Pot. Both evolve into Polteageist.",
              "after": 4
            }
          ]
        },
        {
          "title": "Ballonlea",
          "zone": "t0601",
          "steps": [
            "Heal at the [[Pokémon Center|marker:sw:pc:t0601_pc0101]] and pick up **TM21 (Rest)** by the tall green mushrooms [[northeast of it|marker:sw:item:t0601_ItemNormal_0]].",
            "In the northern house, breeder **Elena** has one Dottler at Lv. 30. Beat it for an **Eviolite**. The [[old lady|marker:sw:give:sub_event_029]] in the same house gives you **TM77 (Hex)**.",
            "Frank lives in the southern house. Give him Paula's letter for the **Choice Scarf**.",
            "The [[man in costume|marker:sw:give:sub_event_001]] outside wants to see Fire-type clothes. Wear the Fire-type Tracksuit Jacket from the boutique in Hammerlocke and he gives you **TM78 (Acrobatics)**."
          ]
        },
        {
          "title": "Ballonlea Stadium",
          "zone": "t0601_g0104",
          "steps": [
            "Marnie gives you her League Card at the door. The [[Ball Guy|marker:sw:ballguy:t0601_g0101]] has a **Love Ball**, and a child in the lobby trades a Kantonian [[Yamask for a Galarian one|marker:sw:trade:yamask]].",
            "Annette (Spritzee and Slurpuff Lv. 34) asks about the weakness of Fairy types. **Poison** and **Steel** are both right.",
            "Teresa (Swirlix and Aromatisse Lv. 34) asks for the name of the Trainer before her. It is **Annette**.",
            "Theodora (Morgrem and Gardevoir Lv. 35) asks what Opal eats for breakfast. It is **omelets**."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The quiz",
              "text": "You battle three Trainers in a row, and each asks a question during the fight. A right answer raises some of your stats, a wrong one lowers them.",
              "after": 1
            }
          ]
        },
        {
          "title": "Gym Leader Opal",
          "marker": "sw:gym:gym05l_01",
          "steps": [
            "You win the **Fairy Badge**, **TM87 (Draining Kiss)** and the Fairy uniform. The catch limit is now Lv. 45, and shops sell Ultra Balls."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Opal: Galarian Weezing Lv. 36, Mawile Lv. 36, Togekiss Lv. 37, Alcremie Lv. 38",
              "text": "Steel is the best type here: it is strong on Weezing, Togekiss and Alcremie, and Mawile takes normal damage from it. Ground and Fire beat Mawile. Poison moves do nothing to Mawile and no extra damage to Weezing. She **Gigantamaxes Alcremie**, whose G-Max move heals her side, so hit it with your own Dynamax at once.",
              "after": 0
            },
            {
              "kind": "puzzle",
              "label": "Opal's questions",
              "text": "Her nickname is **the wizard**. Her favorite color is **purple**. When she asks how old she is, say **16 years old**. Each right answer raises your stats by two steps: Speed first, then the defenses, then both kinds of attack.",
              "after": 0
            }
          ]
        },
        {
          "title": "Back to Hammerlocke",
          "zone": "t0601",
          "steps": [
            "Opal gives you a free ride to Hammerlocke. By the stadium she finds Bede, who is out of the Challenge, and takes him along to be trained.",
            "Walk on to the station and talk to Sonia. A loud bang shakes the city and a red light shoots out of the stadium. Leon goes to look at it and sends you on.",
            "Hop meets you here, and the east gate to Route 7 is open."
          ]
        }
      ],
      "tips": [
        "If you need Steel moves, teach Corviknight TM30 (Steel Wing) from Route 6."
      ],
      "bosses": [
        {
          "name": "Gym Leader Opal"
        }
      ],
      "recommended": [
        {
          "species": "Corviknight",
          "why": "Its Steel moves beat nearly all of Opal's team."
        },
        {
          "species": "Impidimp",
          "why": "Glimwood Tangle. **Grimmsnarl** is a powerful Dark and Fairy type."
        }
      ],
      "unlocks": [
        "Fairy Badge",
        "TM87"
      ]
    },
    {
      "id": "sw12",
      "title": "Route 7, Route 8 and Circhester",
      "summary": "Beat Hop's new team on Route 7, climb through the ruins of Route 8 and cross a floor full of pitfalls in snowy Circhester.",
      "areas": [
        "r0701",
        "r0801",
        "r0901",
        "t0701",
        "t0701_g0102"
      ],
      "levelCap": 42,
      "sections": [
        {
          "title": "Route 7",
          "marker": "sw:tr:hop6",
          "steps": [
            "Hop waits on the long bridge just outside Hammerlocke.",
            "Behind the bridge, take the path to the north. Team Yell blocks the way east for now.",
            "Three [[Quick Balls|marker:sw:item:r0701_ItemNormal_0_1]] lie in the grass near the next route. Throw one on the first turn and it works five times as well.",
            "[[Perrserker|dex:Perrserker]], [[Thievul|dex:Thievul]] and [[Galvantula|dex:Galvantula]] live here, and [[Morpeko|dex:Morpeko]] is a 5% find."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Trevenant Lv. 34, Heatmor Lv. 34, Snorlax Lv. 35, Boltund Lv. 35, starter Lv. 37",
              "text": "Every member asks for another type: Fire or Dark for Trevenant, Water or Ground for Heatmor, Fighting for Snorlax and Ground for Boltund. A good Ground type covers two of them.",
              "after": 1
            }
          ]
        },
        {
          "title": "Route 8",
          "zone": "r0801",
          "intro": "Old ruins full of ladders and ledges. You can walk straight through, but the side paths are worth it.",
          "steps": [
            "Go down the first stairs, then north, and take the first ladder on the right past Doctor Joanna. Keep following ladders to the north and you come out near the camp.",
            "Look for **TM96 (Smart Strike)** on [[the west ledge|marker:sw:item:r0801_ItemRare_0]], **TM43 (Brick Break)** in [[the northwest|marker:sw:item:r0801_ItemNormal_0_4]], a [[Shiny Stone|marker:sw:item:r0801_ItemNormal_0]], three [[Luxury Balls|marker:sw:item:r0801_ItemNormal_0_2]] and the [[King's Rock|marker:sw:item:r0801_ItemNormal_0_1]] in the northeast corner.",
            "A pair of office workers blocks the last path with a double battle: Hippowdon, Perrserker, Excadrill and Lucario at Lv. 36 and 37. Ground and Fire moves settle most of it.",
            "[[Steamdrift Way|zone:r0901]] is short and snowy. [[Snom|dex:Snom]], [[Snorunt|dex:Snorunt]] and [[Sneasel|dex:Sneasel]] live here. Keep a [[Vanillish|dex:Vanillish]] for a trade in town."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Falinks on patrol",
              "text": "Rows of [[Falinks|dex:Falinks]] march out of holes in the walls. Wait until the row has passed, or battle one at Lv. 40: it is a pure Fighting type and you want one for the next Gym.",
              "after": 2
            }
          ]
        },
        {
          "title": "Circhester",
          "zone": "t0701",
          "steps": [
            "**TM51 (Icicle Spear)** lies [[beside the Hero's Bath|marker:sw:item:t0701_ItemRare_0]] in the middle of town. An ice cream seller nearby trades a [[Throh for a Vanillish|marker:sw:trade:throh]].",
            "**Hotel Ionia** has two buildings. In the west one, the [[game director|marker:sw:svc:comp_director:t0701_i0813]] in the last room gives you the **Catching Charm**, which makes critical catches more likely.",
            "In the east one a [[musician|marker:sw:give:sub_event_023]] has **TM47 (Fake Tears)** and a [[hiker|marker:sw:give:sub_event_020]] **TM16 (Screech)**.",
            "The [[tutor in town|marker:sw:svc:waza_oshie_ryuuseigun:t0701]] teaches Draco Meteor to Dragon types that trust you completely."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Who ate the Berries?",
              "text": "Detective [[Howses|marker:sw:give:sub_event_021]] in the east building asks you to question the guests. The culprit is the **Skwovet**. He gives you a **Wide Lens**.",
              "after": 3
            }
          ]
        },
        {
          "title": "Circhester Stadium",
          "zone": "t0701_g0102",
          "steps": [
            "Hop comes out as you go in. He gives you Gordie's League Card. The [[Ball Guy|marker:sw:ballguy:t0701_g0101]] has a **Moon Ball**.",
            "Four Gym Trainers use one Pokémon each: Boldore, Crustle, Carkol and Sudowoodo at Lv. 38 and 39."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "The pitfalls",
              "text": "You hold two Trap Detectors. The controller shakes harder the closer you are to a hidden hole, and the rods on the screen show it as well. Take small steps, and turn away when it gets strong. If you fall in, you go back to the last safe floor. In the third room a sandstorm hides almost everything, so trust the shaking.",
              "after": 1
            }
          ]
        },
        {
          "title": "Gym Leader Gordie",
          "marker": "sw:gym:gym06la_01",
          "steps": [
            "You win the **Rock Badge**, **TM48 (Rock Tomb)** and the Rock uniform. The catch limit is now Lv. 50.",
            "The [[man in the southernmost house|marker:sw:give:sub_event_030]] on the west side now gives you **TM27 (Icy Wind)**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Gordie: Barbaracle Lv. 40, Shuckle Lv. 40, Stonjourner Lv. 41, Coalossal Lv. 42",
              "text": "Barbaracle can use Shell Smash and become fast and strong, so knock it out at once: Grass does four times the damage. Shuckle only stalls. Stonjourner has weak Special Defense. He **Gigantamaxes Coalossal**, and both Water and Ground do four times the damage to it. A Water hit that does not finish it triggers Steam Engine and raises its Speed to the top, so Ground is the safer choice.",
              "after": 0
            }
          ]
        },
        {
          "title": "Dinner and one more battle",
          "marker": "sw:tr:hop7",
          "steps": [
            "Sonia and Hop are in the restaurant on the west side, **Bob's Your Uncle**. After the talk, go to the Hero's Bath.",
            "The road south to Route 9 is free now."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Dubwool Lv. 40, Corviknight Lv. 40, Pincurchin Lv. 39, Snorlax Lv. 39, starter Lv. 41",
              "text": "He has found his style, and Wooloo is back as Dubwool. Fighting moves beat Dubwool and Snorlax, Fire or Electric beats Corviknight, and Ground beats Pincurchin.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Tar Shot makes your Pokémon weak to Fire and slows it down. Switch it out to clear the effect."
      ],
      "bosses": [
        {
          "name": "Hop (Route 7)"
        },
        {
          "name": "Gym Leader Gordie"
        },
        {
          "name": "Hop (Circhester)"
        }
      ],
      "recommended": [
        {
          "species": "Falinks",
          "why": "Route 8. They patrol the ruins and beat Rock types."
        },
        {
          "species": "Drednaw",
          "why": "Water moves are the answer to Gordie."
        }
      ],
      "unlocks": [
        "Rock Badge",
        "TM48"
      ]
    },
    {
      "id": "sw13",
      "title": "Route 9 and Spikemuth",
      "summary": "Get a bike that floats, cross the icy bay and fight without Dynamax in the narrow streets of Spikemuth.",
      "areas": [
        "r0902",
        "r0904",
        "r0903",
        "t0801"
      ],
      "levelCap": 46,
      "sections": [
        {
          "title": "Route 9",
          "zone": "r0902",
          "steps": [
            "Take the bridge south of Circhester. Two Trainers stand in the grass, and a [[Max Potion|marker:sw:item:r0902_ItemNormal_0]] lies in the clearing.",
            "Two Team Yell Grunts cheer for a Drednaw in the middle of the road and will not let the doctor pass.",
            "The doctor upgrades your **Rotom Bike**. From now on it rides on water.",
            "Turn back at once for **TM64 (Avalanche)** on [[the inlet to the west|marker:sw:item:r0902_ItemRare_0]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Team Yell: Galarian Linoone Lv. 39, Pangoro Lv. 40",
              "text": "Fighting moves beat Linoone, and Fairy does four times the damage to Pangoro.",
              "after": 2
            }
          ]
        },
        {
          "title": "Circhester Bay",
          "zone": "r0904",
          "steps": [
            "You can go around the island either way. The Trainers here use Water and Fighting types.",
            "Pick up the [[Zoom Lens|marker:sw:item:r0904_ItemNormal_0]], **TM22 (Rock Slide)** on [[a hidden shore|marker:sw:item:r0904_ItemNormal_0_2]] in the west, the [[Protector|marker:sw:item:r0904_ItemNormal_0_4]] in the east and the [[Ice Stone|marker:sw:hid:r0904_HiddenItem_0_6]].",
            "Two swimmers on a [[secret beach|marker:sw:give:sub_event_024]] give you **TM45 (Dive)**. Three [[Dive Balls|marker:sw:item:r0904_ItemNormal_0_1]] lie next to them.",
            "Rare catches: [[Dhelmise|dex:Dhelmise]] (1%) and [[Bergmite|dex:Bergmite]] in the grass, [[Mantine|dex:Mantine]] on the water."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "Grapploct under water",
              "text": "Dark shapes near the island are [[Grapploct|dex:Grapploct]] at Lv. 50 that shoot out at your bike. With six Badges you can just catch them.",
              "after": 3
            }
          ]
        },
        {
          "title": "Outer Spikemuth",
          "zone": "r0903",
          "steps": [
            "Land in the south and take the [[Scope Lens|marker:sw:item:r0903_ItemNormal_0]] in the grass. The town's shutter is closed.",
            "Marnie waves to you. Follow her around the corner to the south.",
            "She keeps her word and shows you the back door."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Marnie: Liepard Lv. 42, Toxicroak Lv. 43, Scrafty Lv. 43, Morpeko Lv. 44",
              "text": "Fairy moves beat all of them except Toxicroak, which is Poison and Fighting: use Psychic or Ground on it. Liepard opens with Fake Out.",
              "after": 2
            }
          ]
        },
        {
          "title": "The street of Spikemuth",
          "zone": "t0801",
          "steps": [
            "The [[Pokémon Center|marker:sw:pc:t0801_pc0101]] is right at the entrance. Use it now, because the Gym Mission starts a few steps later. Marnie gives you her brother's League Card.",
            "The grunts use Galarian Linoone, Thievul, Scrafty, Weavile and Liepard at Lv. 42 and 43. Fighting moves are strong on every one of them."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Mr. Mime in the way",
              "text": "The whole street is the Gym. When Mr. Mime's wall blocks you, walk back a few steps. The next Team Yell Grunt jumps out, and Mr. Mime leaves after you win.",
              "after": 1
            }
          ]
        },
        {
          "title": "Gym Leader Piers",
          "marker": "sw:gym:gym07l_01",
          "steps": [
            "You win the **Dark Badge** and the Dark uniform. A grunt outside gives you **TM85 (Snarl)**. The catch limit is now Lv. 55.",
            "Go back to the end of the street for the [[Choice Specs|marker:sw:item:t0801_ItemNormal_0_0]] below the stage. A grunt in the booth trades his Kantonian [[Mr. Mime for an Obstagoon|marker:sw:trade:mr.mime]].",
            "The noise outside is another red light. Leon wants you to finish the Gym Challenge, and the **Route 9 Tunnel** is open now."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Piers: Scrafty Lv. 44, Malamar Lv. 45, Skuntank Lv. 45, Obstagoon Lv. 46",
              "text": "There is no Power Spot here, so nobody can Dynamax. Scrafty starts with Fake Out: protect yourself or use that turn for an X item. Bug does four times the damage to Malamar, Fairy to Scrafty and Fighting to Obstagoon. Obstagoon's Obstruct blocks a hit and lowers your Defense sharply if you touched it, so use special moves.",
              "after": 0
            },
            {
              "kind": "missable",
              "label": "Places you can reach now",
              "text": "The water-ready bike opens the lake side of Route 2, TM11 in Turffield, TM53 in Galar Mine No. 2, Axew's Eye and the Lake of Outrage. Make a round before the last Gym."
            }
          ]
        }
      ],
      "tips": [
        "Piers cannot Dynamax, so he can send out his Pokémon in any order."
      ],
      "bosses": [
        {
          "name": "Marnie (Spikemuth)"
        },
        {
          "name": "Gym Leader Piers"
        }
      ],
      "recommended": [
        {
          "species": "Grapploct",
          "why": "It swims in Circhester Bay and beats Dark types."
        },
        {
          "species": "Grimmsnarl",
          "why": "Resists Dark and hits back with Fairy moves."
        }
      ],
      "unlocks": [
        "Rotom Bike on water",
        "Dark Badge",
        "TM85"
      ]
    },
    {
      "id": "swi6",
      "title": "Isle of Armor (DLC): the open sea",
      "summary": "Optional. Your bike rides on water now, so every small island around the Isle of Armor is open.",
      "areas": [
        "wr0221",
        "wr0222",
        "wr0223",
        "wr0224",
        "wr0231"
      ],
      "levelCap": 48,
      "sections": [
        {
          "title": "Workout Sea",
          "zone": "wr0221",
          "steps": [
            "Ride out from the beach near the dojo. The giant [[Wailord|dex:Wailord]] (Lv. 80) far out in the water is real, but you cannot catch it yet.",
            "The woman on the island with the stone arches weaves a **Galarica Cuff** [[from eight Galarica Twigs|marker:sw:svc:rigel1_sub_event_021:wr0221]]. Use it on a Galarian Slowpoke to get [[Galarian Slowbro|dex:Galarian Slowbro]]. The twigs lie on the ground everywhere on the island.",
            "**Lady Clear** on the small island east of the dojo [[resets base points|marker:sw:svc:rigel1_sub_event_018:wr0221]] for ten Armorite Ore.",
            "Take the [[Dubious Disc|marker:sw:item:wr0221_ItemNormal_0]] in the southeast, a [[Rare Candy|marker:sw:item:wr0221_ItemNormal_0_1]] and **TR43 (Overheat)** in [[the southwest|marker:sw:item:wr0221_ItemRare_0]]. With mod #51340, Porygon2 evolves by leveling up holding the Dubious Disc, at Lv. 44, or by trade.",
            "[[Ditto|dex:Ditto]] is common on the bigger island at Lv. 40 to 45. Bring one to the Nursery if you want Eggs of almost anything."
          ]
        },
        {
          "title": "Stepping-Stone Sea",
          "zone": "wr0222",
          "steps": [
            "A chain of small islands with the [[Toxic Orb|marker:sw:item:wr0222_ItemNormal_0]] in the south and **TR89 (Hurricane)** in [[the north|marker:sw:item:wr0222_ItemRare_0]].",
            "[[Exeggcute|dex:Exeggcute]] and [[Chansey|dex:Chansey]] appear in the grass of nearly every island."
          ]
        },
        {
          "title": "Insular Sea",
          "zone": "wr0223",
          "steps": [
            "[[Horsea|dex:Horsea]] swims in this water. **TR62 (Dragon Pulse)** lies [[on the island in the middle|marker:sw:item:wr0223_ItemRare_0]].",
            "Two [[Exeggutor|dex:Exeggutor]] at Lv. 50 walk along the beach."
          ]
        },
        {
          "title": "Honeycalm Sea and Honeycalm Island",
          "zone": "wr0224",
          "steps": [
            "The [[Dragon Scale|marker:sw:item:wr0224_ItemNormal_0]] for Seadra is here, and **TR19 (Tri Attack)** is on [[the south side|marker:sw:item:wr0224_ItemRare_0]].",
            "[[Honeycalm Island|zone:wr0231]] is the farthest point, with a huge tree and plenty of Combee. [[Petilil|dex:Petilil]] and [[Lilligant|dex:Lilligant]] live there, and **TR96 (Pollen Puff)** lies [[in the middle|marker:sw:item:wr0231_ItemRare_0]]. Remember the place for later."
          ]
        },
        {
          "title": "The last Alolan Diglett",
          "zone": "wr0221",
          "steps": [
            "Many of the missing Diglett sit on these islands, eleven of them in the Workout Sea alone. Use the map to tick them off.",
            "For 100 Diglett the worker gives you an Alolan starter of the same type as your first partner: Rowlet, Litten or Popplio. For all 151 he gives you one of the Diglett."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Sharpedo behind you",
              "text": "Sharpedo chase your bike and push you around. Use the boost to get away, or head for land."
            },
            {
              "kind": "warn",
              "label": "Wild Pokémon grow with the story",
              "text": "At the end of the main story the island's wild Pokémon jump to Lv. 60 and more. If you still want something small, catch it now."
            }
          ]
        }
      ],
      "tips": [
        "Items on the small islands come back every day, and each has a tiny chance to be a Wishing Piece."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Galarian Slowbro",
          "why": "Poison and Psychic. Use the Galarica Cuff."
        },
        {
          "species": "Horsea",
          "why": "Insular Sea. With mod #51340, Seadra evolves into **Kingdra** at Lv. 50, by leveling up holding a Dragon Scale, or by trade."
        }
      ],
      "unlocks": [
        "Galarica Cuff"
      ]
    },
    {
      "id": "sw14",
      "title": "Hammerlocke Stadium",
      "summary": "Three double battles in the vault, then Raihan. Prepare for weather and for two opponents at once.",
      "areas": [
        "d0501",
        "r0701",
        "c0201",
        "c0201_g0102"
      ],
      "levelCap": 48,
      "sections": [
        {
          "title": "Back to Hammerlocke",
          "zone": "d0501",
          "steps": [
            "The [[Route 9 Tunnel|zone:d0501]] is straight and empty. It brings you out on the east half of [[Route 7|zone:r0701]].",
            "Hop tells you that Pokémon Dynamax all over the region. On the way, take **TM58 (Assurance)** by [[the east bridge|marker:sw:item:r0701_ItemRare_0]] and the [[Safety Goggles|marker:sw:item:r0701_ItemNormal_0_2]] at the end of the path south of it. The goggles protect the holder from sandstorm damage.",
            "Gentleman Caden by the bridge has three Pokémon at Lv. 44. You can pass him on the south side.",
            "In front of the stadium, Leon, Sonia and Professor Magnolia talk about the red light. Then you may sign up."
          ]
        },
        {
          "title": "The Gym Mission in the vault",
          "zone": "c0201_g0102",
          "steps": [
            "**Sebastian** uses rain: Pelipper and Sliggoo at Lv. 45. Electric beats Pelipper, and Fairy or Ice beats Sliggoo.",
            "**Camilla** uses strong sunlight: Ninetales and Turtonator. Water moves are weak in it, so bring Rock or Ground.",
            "**Aria** uses hail: Abomasnow and Hakamo-o. Fire does four times the damage to Abomasnow, and Fairy does the same to Hakamo-o.",
            "There is time to heal from your Bag between the battles."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Three double battles",
              "text": "The mission takes place in the Hammerlocke Vault. Each Trainer brings weather and a team that profits from it. Bring two Pokémon that work well side by side and avoid moves such as Earthquake that hit your partner.",
              "after": 0
            }
          ]
        },
        {
          "title": "Gym Leader Raihan",
          "marker": "sw:gym:gym08l_01",
          "steps": [
            "Duraludon comes last and **Gigantamaxes**. It is Steel and Dragon, so only Fighting and Ground moves are strong. Its Stone Edge hits Flying types hard.",
            "A good pair is a bulky Water type and Excadrill, which the sand does not hurt. Frosmoth or any Ice move takes care of Flygon.",
            "Attack the same target with both Pokémon. Two against one ends this battle much faster than two against two.",
            "You win the **Dragon Badge**, **TM99 (Breaking Swipe)** and the Dragon uniform. With eight Badges you can catch Pokémon of any level."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Raihan: Gigalith Lv. 46, Flygon Lv. 47, Sandaconda Lv. 46, Duraludon Lv. 48",
              "text": "A double battle in a sandstorm that Gigalith's Ability starts at once. The storm also raises Gigalith's Special Defense. Water, Grass and Fighting beat it, and Ice does four times the damage to Flygon. Sandaconda likes to paralyze with Glare.",
              "after": 0
            }
          ]
        },
        {
          "title": "The train to the north",
          "zone": "c0201",
          "steps": [
            "Talk to Hop and go to [[Hammerlocke Station|marker:sw:st:c0201_s0101]] in the east of the city. The train takes you to Route 10."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Stock up",
              "text": "Buy Full Restores and Max Potions now. The next road is long and cold, and the Champion Cup waits at its end."
            }
          ]
        }
      ],
      "tips": [
        "A Utility Umbrella protects its holder from sun and rain, not from sand."
      ],
      "bosses": [
        {
          "name": "Gym Leader Raihan"
        }
      ],
      "recommended": [
        {
          "species": "Snom",
          "why": "Steamdrift Way. **Frosmoth** has strong Ice moves for Flygon."
        },
        {
          "species": "Excadrill",
          "why": "Ground moves for Gigalith and Duraludon, and it is safe in a sandstorm."
        }
      ],
      "unlocks": [
        "Dragon Badge",
        "TM99"
      ]
    },
    {
      "id": "sw15",
      "title": "Route 10 and Wyndon",
      "summary": "Climb a snowy pass in constant hail and walk down into the capital, where the Champion Cup is held.",
      "areas": [
        "r1003",
        "r1002",
        "r1001",
        "c0301"
      ],
      "levelCap": 50,
      "sections": [
        {
          "title": "White Hill Station",
          "marker": "sw:st:r1001_s0101",
          "steps": [
            "The train ends at [[White Hill Station|marker:sw:st:r1001_s0101]]. The clerk sells the same goods as any Poké Mart, so fill up on healing items.",
            "Hop is outside, says hello and runs ahead to Wyndon."
          ]
        },
        {
          "title": "The lower slope",
          "zone": "r1001",
          "steps": [
            "It hails in every battle on this route. Ice types are safe from it, and so is a Pokémon with **Safety Goggles**. Everyone else loses a little HP each turn.",
            "Doctor Graham (Gardevoir Lv. 45) stands on the way up. Hiker Douglas (Steelix and Mudsdale Lv. 45) is a little to the side and can be avoided.",
            "A Max Revive lies in the tall grass southeast of the station.",
            "[[Galarian Mr. Mime|dex:Galarian Mr. Mime]], [[Cubchoo|dex:Cubchoo]] and [[Snover|dex:Snover]] are common. In other patches look for [[Galarian Darumaka|dex:Galarian Darumaka]] (5%) and [[Snom|dex:Snom]]."
          ]
        },
        {
          "title": "The top of the pass",
          "zone": "r1002",
          "steps": [
            "You must beat either Cabbie Geoffrey or Postman Harper to get on. Harper has the easier team.",
            "The Pokémon camp in the west lies just before three battles you cannot avoid, and the last one is a double battle. Rest there first.",
            "Bring Fire or Fighting moves for the Ice and Rock types, and Electric for the many birds.",
            "[[Duraludon|dex:Duraludon]] hides in this grass at 1%. A trade in Wyndon is a much easier way to get one.",
            "The [[Power Herb|marker:sw:item:r1002_ItemNormal_0]] is at the end of a path southeast of the last slope. From the top, turn right for **TM98 (Stomping Tantrum)** [[on the cliff|marker:sw:item:r1003_ItemRare_0]] before you walk down."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Two big ones in the open",
              "text": "Abomasnow and Beartic at Lv. 55 walk around here. You can catch anything now, and both come back when you leave the area."
            }
          ]
        },
        {
          "title": "Wyndon",
          "zone": "c0301",
          "steps": [
            "Heal at the [[southern Pokémon Center|marker:sw:pc:c0301_pc0101]]. The [[northern one|marker:sw:pc:c0301_pc0201]] near the stadium sells strong TMs for ₽50,000 each: the elemental punches, Drain Punch, Solar Blade, Hyper Beam and Giga Impact.",
            "The [[Air Balloon|marker:sw:item:c0301_ItemNormal_0_0]] is by the phone booth in front of the hotel, the Rose of the Rondelands.",
            "In the east of the city, someone trades a [[Duraludon for a Frosmoth|marker:sw:trade:duraludon]].",
            "The [[tutor|marker:sw:svc:waza_oshie_kyuukyoku:c0301]] in the east teaches a fully evolved starter with high friendship its strongest move: Frenzy Plant, Blast Burn or Hydro Cannon.",
            "**Café Master Richard** has a daily double battle with Slurpuff and Alcremie at Lv. 47.",
            "Walk northeast to [[Wyndon Stadium|zone:pl0101]] when your team is ready. Everyone should be around Lv. 48 to 50."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "League Staff Isaac: Mow Rotom, Wash Rotom and Heat Rotom, all Lv. 34",
              "text": "He lives in the second house from the north end of the eastern street. An easy battle at this point. You win the **Rotom Catalog**, which lets a Rotom change its form whenever you like.",
              "after": 4
            }
          ]
        }
      ],
      "tips": [
        "Money is tight? Sell the Nuggets, Pearls and Comet Shards you found. They have no other use."
      ],
      "bosses": [
        {
          "name": "League Staff Isaac"
        }
      ],
      "recommended": [
        {
          "species": "Duraludon",
          "why": "Trade a Frosmoth for it in Wyndon."
        },
        {
          "species": "Galarian Darumaka",
          "why": "Route 10. **Galarian Darmanitan** is one of the hardest hitters in Galar."
        }
      ],
      "unlocks": [
        "Rotom Catalog"
      ]
    },
    {
      "id": "sw16",
      "title": "Champion Cup semifinals",
      "summary": "Four challengers are left. Beat Marnie, then beat Hop, and you are in the finals.",
      "areas": [
        "pl0101"
      ],
      "levelCap": 53,
      "sections": [
        {
          "title": "Before you sign up",
          "zone": "pl0101",
          "steps": [
            "Talk to the [[Ball Guy|marker:sw:ballguy:pl0101]] on the left for a **Dream Ball**. Marnie and Hop are in the lobby too.",
            "Register at the desk. In the locker room you can still use your boxes and change your team.",
            "Here and in every later Champion Cup battle you may use items, and your team is fully healed between matches."
          ]
        },
        {
          "title": "Semifinal: Marnie",
          "marker": "sw:tr:cup1",
          "steps": [
            "She **Gigantamaxes Grimmsnarl**. It is Dark and Fairy, which makes Fighting moves only normal, so use Steel or Poison. Its G-Max move can make your Pokémon fall asleep at the end of the next turn. Switch out to stop that.",
            "Dynamax your own Steel type on the same turn, and she cannot do much to it."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Marnie: Liepard, Toxicroak and Scrafty Lv. 47, Morpeko Lv. 48, Grimmsnarl Lv. 49",
              "text": "Liepard starts with Fake Out: lead with a Ghost type or spend that turn on an X item. Fighting, Bug and Fairy moves beat most of the team. Toxicroak wants to poison you first and then hits hard with Venoshock, so knock it out with Psychic or Ground.",
              "after": 0
            }
          ]
        },
        {
          "title": "Semifinal: Hop",
          "marker": "sw:tr:cup2",
          "steps": [
            "A staff member tells you that Hop won his match without trouble. Change your team again if you like.",
            "He **Dynamaxes** his starter. It carries moves against exactly the types that beat it: Inteleon has Icy Wind against Grass, and Rillaboom has High Horsepower against Fire. Attack first or start with Max Guard.",
            "Hop heals his Pokémon once they are low. Hard hits work better than slow damage.",
            "After the match Leon congratulates you both and wants to take you to dinner. Go back to the hotel. He does not turn up, and Piers brings word that the Champion went to Rose Tower."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Dubwool and Corviknight Lv. 48, Pincurchin and Snorlax Lv. 47, starter Lv. 49",
              "text": "Dubwool raises its Defense with Cotton Guard, so use special moves or finish it quickly with Fighting. Fire and Electric beat Corviknight, Ground beats Pincurchin, and Fighting beats Snorlax.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "If you lose a Cup match, you only pay some prize money. Change your lead and try again."
      ],
      "bosses": [
        {
          "name": "Marnie (Champion Cup semifinal)"
        },
        {
          "name": "Hop (Champion Cup semifinal)"
        }
      ],
      "recommended": [
        {
          "species": "Corviknight",
          "why": "Steel moves for Grimmsnarl and a safe switch for most of both teams."
        }
      ],
      "unlocks": [
        "Finals"
      ]
    },
    {
      "id": "sw17",
      "title": "Rose Tower",
      "summary": "Hunt a man with sunglasses through the plaza, ride the monorail and fight your way up Rose Tower.",
      "areas": [
        "c0301",
        "c0301_i0201"
      ],
      "levelCap": 53,
      "sections": [
        {
          "title": "The key",
          "marker": "sw:tr:eric",
          "steps": [
            "Piers, Marnie, Hop and all of Team Yell wait outside the hotel. Oleana appears, says that nobody may disturb the Chairman and gives the key for the monorail to a League Staff member, **Eric**.",
            "Every staff member looks the same, but Eric wears different sunglasses. You have to find him three times.",
            "He runs into the station. Piers starts a concert, everybody watches, and you get the key. Take the monorail."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Where Eric hides",
              "text": "First: facing the wall to the right of the station. Second: in a group of three talking people west of the statue. Third: farther west, inside the phone booth.",
              "after": 2
            },
            {
              "kind": "boss",
              "label": "Eric: three battles, two Pokémon each, all Lv. 47",
              "text": "Galarian Meowth and Durant, then Mawile and Excadrill, then Ferroseed and Steelix. Fire beats nearly all of them, and Water or Ground takes Excadrill and Steelix. After the first turn Team Yell cheers and raises your stats by two steps: Speed, then both defenses, then both attacks.",
              "after": 2
            },
            {
              "kind": "warn",
              "label": "No easy way back",
              "text": "Five more battles wait in the tower. Heal at the northern Pokémon Center before you look for Eric the third time."
            }
          ]
        },
        {
          "title": "The entrance of Rose Tower",
          "marker": "sw:tr:rose1",
          "steps": [
            "One guard with a Durant at Lv. 48 is all that stands between you and the elevator. Fire does four times the damage to it."
          ]
        },
        {
          "title": "The elevator",
          "marker": "sw:tr:rosetower",
          "steps": [
            "Three times the elevator stops for a battle at Hop's side. He uses Dubwool, Corviknight and his starter.",
            "Avoid moves that hit all Pokémon around you, because Hop's take damage too."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Macro Cosmos: Bronzong and Cufant, Klang and Mawile Lv. 48, Steelix and Galarian Stunfisk Lv. 49",
              "text": "Everything is a Steel type. Fire and Ground do nearly all the work. Bronzong may have Levitate, so do not count on Ground against it. Hop heals everybody between the rounds.",
              "after": 1
            }
          ]
        },
        {
          "title": "Oleana",
          "marker": "sw:tr:oleana",
          "steps": [
            "Do not lower Milotic's stats and do not send in a Pokémon with Intimidate. Its Competitive Ability turns every drop into a big Special Attack boost.",
            "She **Gigantamaxes Garbodor**. Psychic and Ground are strong. Physical hits lower its Defense but raise its Speed.",
            "At the top Leon and Rose finish an argument about Galar's energy. Leon wants the match to go ahead first. Everybody goes back to the hotel."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Oleana: Froslass, Tsareena and Salazzle Lv. 50, Milotic Lv. 51, Garbodor Lv. 52",
              "text": "No common type this time. Use Fire or Steel for Froslass, Fire, Flying or Ice for Tsareena and Ground for Salazzle, which takes four times the damage. Use Electric or Grass for Milotic.",
              "after": 0
            }
          ]
        }
      ],
      "tips": [
        "Hop brings only three Pokémon to the elevator battles, but you may use your whole team."
      ],
      "bosses": [
        {
          "name": "League Staff Eric (Wyndon)"
        },
        {
          "name": "Macro Cosmos (Rose Tower elevator)"
        },
        {
          "name": "Oleana (Rose Tower)"
        }
      ],
      "recommended": [
        {
          "species": "Centiskorch",
          "why": "Or any other Fire type. This chapter is made for them."
        }
      ],
      "unlocks": []
    },
    {
      "id": "sw18",
      "title": "Champion Cup finals",
      "summary": "The finals of the Champion Cup: a surprise challenger, two Gym Leaders you know, and Raihan with a different plan.",
      "areas": [
        "pl0101"
      ],
      "levelCap": 55,
      "sections": [
        {
          "title": "Back at the stadium",
          "zone": "pl0101",
          "steps": [
            "Hop waits at the steps. Check in, set up your team in the locker room and walk out for the opening.",
            "Before the first match, **Bede** storms onto the pitch in a Fairy uniform."
          ]
        },
        {
          "title": "Bede",
          "marker": "sw:tr:cup3",
          "steps": [
            "He **Gigantamaxes Hatterene**. G-Max Smite confuses your Pokémon."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Bede: Mawile and Gardevoir Lv. 51, Galarian Rapidash Lv. 52, Hatterene Lv. 53",
              "text": "He is Opal's student now. Steel moves are strong on three of the four, and Mawile falls to Fire or Ground. Mawile has Intimidate, so lead with a special attacker. Because the other three are part Psychic, Poison Pokémon are a bad idea, but Ghost moves work.",
              "after": 0
            }
          ]
        },
        {
          "title": "Nessa",
          "marker": "sw:tr:cup4",
          "steps": [
            "She **Gigantamaxes Drednaw**. Grass still does four times the damage."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Nessa: Golisopod and Pelipper Lv. 51, Barraskewda and Seaking Lv. 52, Drednaw Lv. 53",
              "text": "Golisopod opens with First Impression and leaves the field at half HP to do it again later. Pelipper brings rain, which boosts her Water moves and doubles the Speed of Barraskewda and Seaking. Grass and Electric beat all of them, and Electric does four times the damage to Pelipper.",
              "after": 0
            }
          ]
        },
        {
          "title": "Bea",
          "marker": "sw:tr:cup5",
          "steps": [
            "Between the matches you go back to the locker room. Marnie and Piers are there after Bea: Piers has just lost to Raihan."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Bea: Hawlucha and Grapploct Lv. 52, Sirfetch'd and Falinks Lv. 53, Machamp Lv. 54",
              "text": "Her whole team attacks physically. A Flying or Psychic type with good Defense takes little damage. Do not let Falinks set up with No Retreat. She **Gigantamaxes Machamp**, which has Fire Punch for Steel types.",
              "after": 0
            }
          ]
        },
        {
          "title": "Raihan",
          "marker": "sw:tr:cup6",
          "steps": [
            "He **Gigantamaxes Duraludon**. Fighting and Ground are the only weaknesses, and it is much weaker on the special side."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Raihan: Torkoal Lv. 53, Goodra, Turtonator and Flygon Lv. 54, Duraludon Lv. 55",
              "text": "A single battle this time. Torkoal brings strong sunlight and hits Water types with Solar Beam, so Rock or Ground is safer, or change the weather yourself. Fairy and Ice are strong on Goodra and Flygon. Turtonator's Shell Trap explodes only if a physical move hits it: use special moves.",
              "after": 0
            }
          ]
        },
        {
          "title": "The match that does not happen",
          "zone": "pl0101",
          "steps": [
            "You and Leon stand on the pitch when Rose appears on the big screen. He starts the Darkest Day, and red light bursts out of every stadium. Leon leaves for Hammerlocke.",
            "You and Hop decide to look for the two Pokémon from the Slumbering Weald. The game takes you home to Postwick. Sonia is there, now with the title of Professor, and gives you three **Max Revives**."
          ]
        }
      ],
      "tips": [
        "You choose your team again before every match. Four matches with four different leads is easier than one team for all."
      ],
      "bosses": [
        {
          "name": "Bede (Champion Cup finals)"
        },
        {
          "name": "Nessa (Champion Cup finals)"
        },
        {
          "name": "Bea (Champion Cup finals)"
        },
        {
          "name": "Raihan (Champion Cup finals)"
        }
      ],
      "recommended": [
        {
          "species": "Aegislash",
          "why": "Steel and Ghost. Excellent against Bede and safe against Bea's Fighting moves."
        }
      ],
      "unlocks": []
    },
    {
      "id": "sw19",
      "title": "The Darkest Day",
      "summary": "Find the sword in the deep forest, stop the Chairman under Hammerlocke Stadium and face the Pokémon behind the Darkest Day.",
      "areas": [
        "d0101",
        "d0103",
        "d0102",
        "d0602"
      ],
      "levelCap": 60,
      "sections": [
        {
          "title": "Slumbering Weald, second visit",
          "zone": "d0103",
          "steps": [
            "Go through the gate behind Hop's house again. After the first patches the [[inner forest|zone:d0103]] opens up, and its wild Pokémon are Lv. 45 to 47.",
            "The fast way: left at the first fork, right at the second, then keep left until you meet Hop.",
            "The other paths have the [[Life Orb|marker:sw:item:d0103_ItemNormal_0_1]] across the water in the east, the [[Mental Herb|marker:sw:item:d0103_ItemNormal_0]] in the west, the [[Smoke Ball|marker:sw:item:d0103_ItemNormal_0_2]] and **TM86 (Phantom Force)** at the end of [[a western branch|marker:sw:item:d0103_ItemRare_0]].",
            "Follow Hop to the [[altar|zone:d0102]]. You take the **Rusted Sword** and he takes the Rusted Shield. Talk to him to fly to Hammerlocke."
          ]
        },
        {
          "title": "Hammerlocke Stadium",
          "zone": "d0602",
          "steps": [
            "The city has been cleared. Raihan and Oleana send you on, and the lift in the stadium takes you down to the **Energy Plant**."
          ],
          "callouts": [
            {
              "kind": "warn",
              "label": "The last chance to prepare",
              "text": "Heal and buy Full Restores and Revives before you talk to Oleana. From here the battles follow each other quickly."
            },
            {
              "kind": "boss",
              "label": "Chairman Rose: Escavalier, Ferrothorn and Perrserker Lv. 55, Klinklang Lv. 56, Copperajah Lv. 57",
              "text": "All Steel. Fire does four times the damage to Escavalier and Ferrothorn and beats the others as well. Ground and Fighting are good for the last three. He **Gigantamaxes Copperajah**. Special attacks work better than physical ones on the whole team."
            }
          ]
        },
        {
          "title": "The roof: Eternatus",
          "marker": "sw:leg:eternatus",
          "steps": [
            "Leon throws a ball at it, and it breaks out. Now it is your turn.",
            "At the end you throw a ball at [[Eternatus|marker:sw:leg:eternatus]], and it always works. Choose any ball you like and save your Master Ball."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Eternatus, Lv. 60",
              "text": "It is Poison and Dragon. Ground, Psychic, Ice and Dragon moves are strong. Fairy moves do only normal damage, and its Poison attacks are dangerous for Fairy types. You cannot throw a ball in this first battle, so just knock it out.",
              "after": 1
            },
            {
              "kind": "puzzle",
              "label": "The second form",
              "text": "Next comes a battle like a Max Raid with Hop at your side. For the first turns no move works at all. Keep choosing moves until Hop has his idea, then use the **Rusted Sword**. Zacian and Zamazenta arrive and fight with you. After that, attack as usual.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Your team is healed between the two battles with Eternatus, so you can use everything you have in the first one.",
        "Grass, Water, Fire, Electric and Fighting moves are weak against Eternatus. Leave your starter out of the lead if it has nothing else."
      ],
      "bosses": [
        {
          "name": "Chairman Rose"
        }
      ],
      "recommended": [
        {
          "species": "Excadrill",
          "why": "Ground moves for Rose and for Eternatus."
        }
      ],
      "unlocks": [
        "Eternatus"
      ]
    },
    {
      "id": "sw20",
      "title": "The championship match",
      "summary": "Three days later the championship match finally takes place. Beat Leon and you are the Champion of Galar.",
      "areas": [
        "pl0101"
      ],
      "levelCap": 65,
      "sections": [
        {
          "title": "Before the match",
          "zone": "pl0101",
          "steps": [
            "You wake up in the hotel in Wyndon. Hop comes to say that Leon is waiting.",
            "Spend your money first: Full Restores, Max Revives and X items can all be used in this battle.",
            "A team at Lv. 60 to 65 is comfortable. Exp. Candies from raids close the last gap."
          ]
        },
        {
          "title": "Champion Leon",
          "marker": "sw:tr:leon",
          "steps": [
            "**Aegislash** (Steel and Ghost) blocks with King's Shield, which lowers the Attack of anyone who touches it. Use Fire, Ground, Ghost or Dark, best with special moves or right after it has attacked, when its defenses are down.",
            "**Dragapult** (Dragon and Ghost) is the fastest of the team. Ice, Fairy, Dark and Ghost are strong, but it hits first, so send in something that can take a hit.",
            "**Haxorus** has only Dragon weaknesses: Ice, Fairy and Dragon. Its Poison Jab and Iron Tail are meant for Fairy types.",
            "If you chose Grookey, he has Cinderace and Seismitoad. If you chose Scorbunny, he has Inteleon and Mr. Rime. If you chose Sobble, he has Rillaboom and Rhyperior. Grass does four times the damage to Seismitoad, and Water or Grass does the same to Rhyperior.",
            "**Charizard** Gigantamaxes at once. It is Fire and Flying, so **Rock moves do four times the damage**. Save your own Dynamax for it, and Max Rockfall usually ends the match. G-Max Wildfire keeps hurting your side for four turns.",
            "You are the new Champion. The credits run, and the game goes on afterwards at your house."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leon: Aegislash and Dragapult Lv. 62, Haxorus Lv. 63, two more at Lv. 64, Charizard Lv. 65",
              "text": "He always leads with Aegislash and always ends with Charizard. The two in the middle depend on your first partner.",
              "after": 0
            },
            {
              "kind": "tip",
              "label": "A safe plan",
              "text": "Keep a Water or Rock type healthy for Charizard and use your turn to heal while a sturdy Pokémon is out. Leon does not get stronger with time.",
              "after": 5
            }
          ]
        }
      ],
      "tips": [
        "If you lose, you simply try again. No other battles have to be repeated."
      ],
      "bosses": [
        {
          "name": "Champion Leon"
        }
      ],
      "recommended": [
        {
          "species": "Coalossal",
          "why": "Resists all of Charizard's Fire moves and answers with Rock."
        }
      ],
      "unlocks": [
        "Champion"
      ]
    }
  ],
  "postgame": [
    {
      "id": "swp1",
      "title": "Sordward and Shielbert",
      "summary": "The game goes on. Collect your presents, then deal with two very strange brothers who claim to be kings.",
      "areas": [
        "t0101",
        "t0201",
        "d0102",
        "t0301",
        "t0401",
        "c0101"
      ],
      "levelCap": 65,
      "sections": [
        {
          "title": "Presents in Postwick",
          "zone": "t0101",
          "steps": [
            "Professor Magnolia comes to your room and gives you a **Master Ball**.",
            "Walk over to Hop's house and go upstairs to Leon's room. The Poké Ball there holds a [[Charmander|marker:sw:gift:charmander]] with the Gigantamax Factor."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "What changes now",
              "text": "Wild Pokémon in the Wild Area rise to about Lv. 60, five-star raids begin to appear, and many people have new battles for you. Your mum also names Wyndon's Battle Tower as a place to visit."
            }
          ]
        },
        {
          "title": "Hop at the altar",
          "marker": "sw:tr:hop8",
          "steps": [
            "Go through the [[Slumbering Weald|zone:d0102]] once more. Hop stands at the altar.",
            "Sonia gives you her finished book. You both put the sword and the shield back."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Dubwool and Corviknight Lv. 59, Pincurchin, Snorlax and Cramorant Lv. 58, starter Lv. 60",
              "text": "The team you know plus Cramorant, which falls to Electric or Rock. It is easier than Leon.",
              "after": 1
            }
          ]
        },
        {
          "title": "Sordward",
          "marker": "sw:tr:sordward1",
          "steps": [
            "Two men with remarkable hair call the book a lie and take both relics.",
            "You get the sword back, but the shield is gone. Meet Sonia in the lab in Wedgehurst. Her new detector shows a strong signal in Turffield."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Sordward: Sirfetch'd, Golisopod, Doublade and Bisharp, all Lv. 60",
              "text": "Fire beats Doublade and Bisharp, and Fighting does four times the damage to Bisharp. Use Flying, Psychic or Fairy on Sirfetch'd and Electric, Flying or Rock on Golisopod.",
              "after": 1
            }
          ]
        },
        {
          "title": "Turffield, Hulbury and Motostoke",
          "zone": "t0301",
          "steps": [
            "In each stadium a wild Pokémon has Dynamaxed. You fight like in a raid, with one Pokémon, next to Hop, Piers and the Gym Leader. The first Pokémon in your team is the one that fights, so choose it **before** you go in.",
            "[[Turffield|zone:t0301]] comes first: Tsareena. Fire, Flying, Ice, Poison or Bug.",
            "[[Hulbury|zone:t0401]]: Gyarados. Electric does four times the damage.",
            "[[Motostoke|zone:c0101]]: Torkoal. Its sunlight weakens Water moves, so use Rock or Ground.",
            "Each Leader thanks you with a rare League Card. You need these cards later to invite people to a tournament."
          ]
        },
        {
          "title": "The brothers in the lab",
          "marker": "sw:tr:sordward2",
          "steps": [
            "Sonia calls: the brothers want her Wishing Stars. Go back to Wedgehurst.",
            "The new assistant turns out to work for them and runs off with the stones."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Sordward and Shielbert: six Pokémon at Lv. 62",
              "text": "A battle at Hop's side against Golisopod, Doublade and Bisharp on one side and Bronzong, Falinks and Klinklang on the other. You may use all six of yours. Four of their Pokémon are part Steel, so a Fire type does most of the work. Only Bisharp's Stone Edge is a danger to it.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Berries that restore HP are more useful than power items in raids of this kind."
      ],
      "bosses": [
        {
          "name": "Hop (Slumbering Weald)"
        },
        {
          "name": "Sordward"
        },
        {
          "name": "Sordward and Shielbert"
        }
      ],
      "recommended": [
        {
          "species": "Charmander",
          "why": "Leon's gift. Its Charizard can Gigantamax."
        }
      ],
      "unlocks": [
        "Master Ball"
      ]
    },
    {
      "id": "swp2",
      "title": "Dynamax rampage and the hero of the sword",
      "summary": "Four more stadiums, one more battle under Hammerlocke, and then the legendary hero with the sword.",
      "areas": [
        "t0501",
        "t0601",
        "t0701",
        "c0201",
        "d0602",
        "d0102"
      ],
      "levelCap": 70,
      "sections": [
        {
          "title": "Stow-on-Side",
          "zone": "t0501",
          "steps": [
            "You can visit the four stadiums in any order. From now on you fight alone, but with your whole team.",
            "Bea has kept a Dynamax Conkeldurr for you. Flying, Psychic and Fairy moves beat it."
          ]
        },
        {
          "title": "Ballonlea",
          "marker": "sw:tr:bede4",
          "steps": [
            "Bede has already cleaned up. He wants a battle instead, and it starts as soon as you walk in.",
            "You receive the rare cards of both Bede and Opal."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Bede: Mawile and Gardevoir Lv. 61, Galarian Rapidash Lv. 62, Hatterene Lv. 63",
              "text": "The same team as in the Cup, ten levels higher. Steel moves, a Fire type for Mawile and a special attacker in the lead because of Intimidate. He **Gigantamaxes Hatterene**.",
              "after": 1
            }
          ]
        },
        {
          "title": "Circhester and Hammerlocke",
          "zone": "t0701",
          "steps": [
            "[[Circhester|zone:t0701]]: Gordie leaves you a Dynamax Gigalith. Water, Grass, Fighting, Ground and Steel all work.",
            "[[Hammerlocke|zone:c0201]]: Raihan leaves you a Dynamax Haxorus. Use Ice, Fairy or Dragon.",
            "Sonia then calls you to the lift of the Energy Plant. Yamper gives the broken door a spark, and it opens."
          ]
        },
        {
          "title": "The Energy Plant",
          "marker": "sw:tr:sordward3",
          "steps": [
            "Heal, then take the lift to the roof."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Sordward: Sirfetch'd, Golisopod, Doublade and Bisharp, all Lv. 64",
              "text": "The same four again. Sirfetch'd has to rest after Meteor Assault, which gives you a free turn to raise a stat. A strong Fire type can sweep the other half.",
              "after": 0
            }
          ]
        },
        {
          "title": "Zamazenta and Zacian",
          "marker": "sw:tr:sordward3",
          "steps": [
            "Shielbert has made **Zamazenta** go wild. You cannot catch it. It is a pure Fighting type in this form, so Flying, Psychic and Fairy moves are strong.",
            "**Zacian** arrives, protects Hop and then turns to you."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Zacian, Lv. 70",
              "text": "It wears the Crowned Sword, which makes it Fairy and Steel, and its Attack goes up when it enters. Only Fire and Ground are strong. Poison and Dragon moves do nothing. Save first (if you knock it out by accident, you can come back and try again). With mod #51340, wild [[Zacian|dex:Zacian]] (holding Rusted Sword) and [[Zamazenta|dex:Zamazenta]] (holding Rusted Shield) also appear on [[Path to the Peak|zone:wr0308]] during snowstorm or fog."
            },
            {
              "kind": "tip",
              "label": "Catching it",
              "text": "The Master Ball is a fine choice here. Otherwise bring it down with weak hits, put it to sleep or paralyze it, and throw Dusk or Timer Balls. A bulky Fire type that resists Steel and Fairy keeps you safe."
            }
          ]
        },
        {
          "title": "Hop's last battle",
          "marker": "sw:tr:hop9",
          "steps": [
            "Hop has run after Zamazenta. Go to the altar in the Slumbering Weald.",
            "Hop finds out what he really wants to be. He gives you his rare League Card, and the main story of the game is over."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Hop: Dubwool and Corviknight Lv. 69, Snorlax and Pincurchin Lv. 68, starter Lv. 70, Zamazenta Lv. 70",
              "text": "He has calmed Zamazenta and caught it. It comes out last as a Fighting and Steel type: use Fire, Ground or Fighting. Dubwool does not hit hard, so raise your stats on the first turns and sweep from there.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Give the **Rusted Sword** back to Zacian to hold. Without it, it loses its Steel type and a good part of its strength."
      ],
      "bosses": [
        {
          "name": "Bede (Ballonlea Stadium)"
        },
        {
          "name": "Sordward (Energy Plant)"
        },
        {
          "name": "Hop (last battle)"
        }
      ],
      "recommended": [
        {
          "species": "Zacian",
          "why": "With the Rusted Sword it is among the strongest attackers of all time."
        }
      ],
      "unlocks": [
        "Zacian"
      ]
    },
    {
      "id": "swp3",
      "title": "Battle Tower, tournament and side trips",
      "summary": "Everything that is left on the mainland: the Battle Tower, daily rematches, a tournament and the last rewards.",
      "areas": [
        "c0306",
        "c0301",
        "pl0101",
        "t0801",
        "t0701"
      ],
      "levelCap": 75,
      "sections": [
        {
          "title": "The Battle Tower",
          "zone": "c0306",
          "steps": [
            "Rose Tower is under new management: Leon's. Talk to the staff member on the left of the lobby for [[Type: Null|marker:sw:gift:type]] (Lv. 50) and all its memory discs. It evolves with high friendship into [[Silvally|dex:Silvally]], whose type follows the disc it holds.",
            "**TM93 (Eerie Impulse)** lies [[behind the sign|marker:sw:item:c0306_ItemRare_0]] in front of the tower.",
            "Sign up at [[the counter|marker:sw:svc:battle_tower:bt0101]] for single or double battles. All Pokémon are set to Lv. 50, and you can borrow a rental team. Every win gives 2 BP and every new rank a few more.",
            "Spend BP on [[mints|marker:sw:shop:bt0101battletower:3]], which change how a Pokémon's stats grow, and on [[battle items|marker:sw:shop:bt0101battletower:2]]. The [[TM clerk|marker:sw:shop:bt0101battletower]] has expensive ones such as Trick Room, Giga Drain and Mystical Fire.",
            "[[Hyper Training|marker:sw:svc:hyper_training:bt0101]] is at the right-hand counter. It takes a Lv. 100 Pokémon and Bottle Caps."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Leon in the tower",
              "text": "He waits at the end of the third rank with well-trained Pokémon and always brings a Gigantamax Charizard. Your level advantage is gone here, so a Rock move is worth more than ever. Your first win unlocks the **Judge** function for your boxes.",
              "after": 3
            }
          ]
        },
        {
          "title": "The Champion Tournament",
          "marker": "sw:tr:rematch",
          "steps": [
            "At [[Wyndon Stadium|zone:pl0101]] you can now play a tournament of three matches again and again. The Ball Guy hands you a Wishing Piece for your first win each day and a random prize for every further one.",
            "The rare League Cards let you invite someone, but nobody promises that the two of you will meet."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Tournament teams, Lv. 60 to 62",
              "text": "Everyone brings five Pokémon, and nearly every Leader Gigantamaxes the last one: Milo has Flapple, Kabu Centiskorch, Allister Gengar and Melony Lapras. Piers never Dynamaxes. Hop is the hardest guest, with Zamazenta at Lv. 70."
            }
          ]
        },
        {
          "title": "Daily battles",
          "marker": "sw:tr:marnie3",
          "steps": [
            "The Battle Cafés in Motostoke, Hammerlocke and Wyndon also have a battle for you every day."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Marnie: five Pokémon at Lv. 59 and 60",
              "text": "She leads the Gym in [[Spikemuth|zone:t0801]] now and waits outside the Pokémon Center. No Dynamax there, as always. Bring Fighting, Fairy and Bug moves.",
              "after": 0
            },
            {
              "kind": "boss",
              "label": "GAME FREAK's Morimoto: six Pokémon at Lv. 65",
              "text": "In the west building of Hotel Ionia in [[Circhester|marker:sw:tr:morimoto]]. A double battle with Dragapult, Coalossal and Snorlax among others. Your first win earns the **Oval Charm**, so that the Nursery finds Eggs more often.",
              "after": 0
            }
          ]
        },
        {
          "title": "Side trips",
          "zone": "c0301",
          "steps": [
            "**Hulbury:** the cook of the Captain's Table needs someone to deliver food. The hints lead to the house next to the station, then to the fourth house north of the Pokémon Center where a Swirlix lives, and last to the stall at the east end of the market. The prizes are Nuggets and finally a **Lucky Egg**, which raises the experience its holder gains.",
            "**Motostoke:** the Ball Guy in front of the stadium gives you his League Card. The [[Steel Beam tutor|marker:sw:svc:waza_oshie_special:c0101]] is in the west of the city.",
            "**Galar Mine:** a former helper of Oleana gives you [[Rose's League Card|marker:sw:give:sub_event_046]].",
            "**Hotel Ionia:** show the [[game director|marker:sw:svc:comp_director:t0701_i0813]] a complete Galar Pokédex for the **Shiny Charm**.",
            "**Dens:** beams of purple light mark Gigantamax raids and rare finds. Five-star raids have the best Exp. Candies and Pokémon with several perfect stats."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "More Legendary Pokémon",
              "text": "The Isle of Armor and the Crown Tundra each have a long story of their own. Both follow in the next chapters and need the Expansion Pass."
            }
          ]
        }
      ],
      "tips": [
        "Digging Pa on the Isle of Armor and the Rotom Rally in the Wild Area are quick ways to earn Watts."
      ],
      "bosses": [
        {
          "name": "GAME FREAK's Morimoto"
        },
        {
          "name": "Gym Leader Marnie"
        },
        {
          "name": "Champion Tournament"
        }
      ],
      "recommended": [
        {
          "species": "Type: Null",
          "why": "A gift. Evolves into **Silvally** with high friendship."
        }
      ],
      "unlocks": [
        "Battle Tower",
        "Five-star raids"
      ]
    },
    {
      "id": "swi7",
      "title": "Isle of Armor (DLC): honey and the final match",
      "summary": "Continue here after you become Champion. Find the secret ingredient that makes Max Soup taste good to Urshifu, then face Mustard at full strength.",
      "areas": [
        "wr0201_i0101",
        "wr0203",
        "wr0231",
        "wr0201"
      ],
      "levelCap": 80,
      "sections": [
        {
          "title": "Hop at the dojo",
          "zone": "wr0201_i0101",
          "steps": [
            "Hop studies Dynamax on the island and lives at the dojo now. Mustard says that Urshifu can Gigantamax too, but it hates the taste of Max Mushrooms.",
            "The soup needs something sweet, and Mustard claims to have forgotten what. Hop thinks of honey and runs to the forest."
          ]
        },
        {
          "title": "Two false trails",
          "zone": "wr0203",
          "steps": [
            "Meet Hop at the entrance of the [[Forest of Focus|zone:wr0203]] on the side of the Soothing Wetlands. A lonely Petilil waits there.",
            "Its Lilligant stands at the other end of the forest, next to the Berry tree near the Training Lowlands. Talk to it and lead it back. Its nectar is too thin.",
            "Next find the Applin on a side path at the back of the forest. It rolls away and hides. Shake the Berry tree at the end of that path, and it falls on your head. Its nectar is wrong as well."
          ]
        },
        {
          "title": "Honeycalm Island",
          "zone": "wr0231",
          "steps": [
            "Ride out to [[Honeycalm Island|zone:wr0231]] in the northeast. Hop stands by the giant tree with only Combee around him. Shake the tree.",
            "**Max Honey** falls out of the tree. Fly back to the dojo.",
            "Cook the soup in the kitchen with three Max Mushrooms and the honey. **Urshifu** now has the Gigantamax Factor."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Dynamax Vespiquen",
              "text": "This works like a raid, but you may use your whole team and cannot catch it. It is Bug and Flying, so Rock does four times the damage. Fire, Electric, Ice and Flying work too.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "More honey",
              "text": "Raids against Combee and Vespiquen on this island can drop more Max Honey. It also works like a Max Revive."
            }
          ]
        },
        {
          "title": "Grand Master Mustard",
          "marker": "sw:tr:mustard4",
          "steps": [
            "He brings the Urshifu style that you did **not** choose and **Gigantamaxes** it. Flying, Psychic and Fairy moves beat the Rapid Strike Style. Fairy does four times the damage to the Single Strike Style, but Psychic does nothing to it.",
            "You do not have to bring your own Urshifu."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Mustard: Mienshao and Luxray Lv. 73, Corviknight Lv. 74, Lycanroc, Kommo-o and Urshifu Lv. 75",
              "text": "Mienshao opens with Fake Out: a Ghost type is immune, or use the turn for an X Defense, because most of his moves are physical. Fairy does four times the damage to Kommo-o and beats Mienshao, but Corviknight resists it: keep a Fire or Electric type for that one. Use Ground on Luxray and Water or Grass on Lycanroc.",
              "after": 0
            }
          ]
        },
        {
          "title": "What opens up afterwards",
          "zone": "wr0201_i0101",
          "steps": [
            "Mustard battles you once a day.",
            "Hyde gives you a **Porygon** (Lv. 25) with its Hidden Ability.",
            "**Restricted Sparring** starts at the dojo: you choose one type and three Pokémon of it, then win five battles in a row. HP does not come back by itself, but you may heal your team twice. Each win pays 3 BP and every fifth one 20 BP. You can go on after five for a longer streak.",
            "Go to the Potbottom Desert too: Klara trains a Galarian Slowpoke there and gives you her rare League Card."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Honey, Lv. 58 to 60",
              "text": "Give her one million Watts in total for the [[dojo upgrades|marker:sw:svc:rigel1_sub_event_006:wr0201_i0101]] and she battles you once a day, with Blissey, Togekiss and a Gigantamax Blastoise among others. Her team is at Lv. 73 to 75 in later battles. Fighting moves beat Blissey and Darmanitan.",
              "after": 3
            }
          ]
        }
      ],
      "tips": [
        "Mushrooms short? Three Max Raid Battles bring another one back.",
        "The upgrades pay off early: at 5,000 Watts a hair stylist moves in, later come vending machines and a fridge with ingredients."
      ],
      "bosses": [
        {
          "name": "Mustard (final battle)"
        },
        {
          "name": "Honey"
        }
      ],
      "recommended": [
        {
          "species": "Galarian Rapidash",
          "why": "Psychic and Fairy moves for most of Mustard's team."
        }
      ],
      "unlocks": [
        "Gigantamax Urshifu"
      ]
    },
    {
      "id": "swc1",
      "title": "Crown Tundra (DLC): Max Lair",
      "summary": "The second part of the Expansion Pass. Meet a loud father on a snowy mountain and try your first Dynamax Adventure.",
      "areas": [
        "wr0301",
        "d0901",
        "wr0302"
      ],
      "levelCap": 72,
      "sections": [
        {
          "title": "Getting there",
          "marker": "sw:st:wr0301_s0101",
          "steps": [
            "Talk to the staff at the gates in **Wedgehurst Station** and take the train to the Crown Tundra. You need the Expansion Pass.",
            "You may come here as soon as you have seen the Wild Area. The wild Pokémon are Lv. 60 to 65 though, and balls work on them only with all eight Badges.",
            "The scientist at the [[station|marker:sw:st:wr0301_s0101]] adds the Crown Tundra Pokédex to your own."
          ]
        },
        {
          "title": "Peony",
          "marker": "sw:tr:peony",
          "steps": [
            "Outside, a father and his daughter argue. Talk to them.",
            "His daughter Peonia has used the battle to run off to the **Max Lair**."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Peony: Copperajah and Aggron Lv. 70",
              "text": "Both are Steel types with a lot of Defense. Fighting and Ground do four times the damage to Aggron and beat Copperajah as well. The story goes on even if you lose, so a small team is no problem.",
              "after": 1
            }
          ]
        },
        {
          "title": "Slippery Slope",
          "zone": "wr0301",
          "steps": [
            "Walk east. Take **TR44 (Cosmic Power)** in [[the southeast|marker:sw:item:wr0301_ItemRare_0]], four [[Ultra Balls|marker:sw:item:wr0301_ItemNormal_0_2]] in the south and the [[Odd Incense|marker:sw:item:wr0301_ItemNormal_0]] in the middle.",
            "[[Amaura|dex:Amaura]], [[Swablu|dex:Swablu]] and [[Snom|dex:Snom]] walk through the snow. Weavile and Mamoswine at Lv. 63 to 65 are the strong ones."
          ]
        },
        {
          "title": "Your first Dynamax Adventure",
          "zone": "d0901",
          "steps": [
            "Peony is at the counter in the [[Max Lair|zone:d0901]]. Listen to the explanation, then go in.",
            "The map shows one type of every Pokémon on the way. Choose the path on which your team has the better types, and look at the type of the last one before you start.",
            "You may keep **one** Pokémon at the end. Every ball works, even a plain Poké Ball. No Badge is needed, and Shiny Pokémon are far more common here than in the wild.",
            "If you play offline, the first Legendary Pokémon is always **Suicune**. Bring an Electric or Grass type to the end if you can.",
            "The [[ore trader|marker:sw:shop:d0901dyniteoret]] takes the **Dynite Ore** that you earn here. Ability Patches, Bottle Caps and other rare items are on the list."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "How an Adventure works",
              "text": "Four Trainers with one borrowed Pokémon each choose a path through the den. You win three raids and then meet a Legendary Pokémon. When four Pokémon have fainted in total, you are thrown out. After each raid one of you may swap the borrowed Pokémon for the one you caught.",
              "after": 1
            },
            {
              "kind": "missable",
              "label": "Do not throw the Legendary back",
              "text": "Each Legendary Pokémon can be caught only once in your game. If you like another catch better, leave the Legendary and let the scientist remember the path for a later try.",
              "after": 4
            }
          ]
        },
        {
          "title": "Freezington",
          "zone": "wr0302",
          "steps": [
            "You meet Peonia inside. She wants you to go on her father's tour in her place. Peony gives you his League Card and hurries down to the village.",
            "The Mayor greets you with a sweater. Go into the inn with the flag.",
            "Peony names you expedition chief and hands you the **Expedition Uniform** and three **Legendary Clues**. If you are Champion, he adds a **Master Ball**.",
            "In the village, look for a [[Bottle Cap|marker:sw:item:wr0302_ItemNormal_0_0_0]] in the west, the [[Blunder Policy|marker:sw:item:wr0302_ItemNormal_0_0_0_0]] and the [[Utility Umbrella|marker:sw:item:wr0302_ItemNormal_0]] in the north, **TR17 (Amnesia)** in [[the northwest|marker:sw:item:wr0302_ItemRare_0]] and **TR73 (Gunk Shot)** in [[the south|marker:sw:item:wr0302_ItemRare_0_0]].",
            "The [[peddler|marker:sw:shop:wr0302peddler]] by the fields sells Great and Ultra Balls no matter how many Badges you have."
          ]
        }
      ],
      "tips": [
        "The three clues can be done in any order. You can read them again under Key Items.",
        "Pokémon from the Max Lair have at least four perfect stats, Legendary ones included."
      ],
      "bosses": [
        {
          "name": "Peony"
        }
      ],
      "recommended": [
        {
          "species": "Amaura",
          "why": "Slippery Slope. Evolves into **Aurorus** at night."
        }
      ],
      "unlocks": [
        "Dynamax Adventures",
        "Legendary Clues"
      ]
    },
    {
      "id": "swc2",
      "title": "Crown Tundra (DLC): the king and his steed",
      "summary": "Legendary Clue 1. Give a forgotten king his crown, find his steed and ride with him to his shrine.",
      "areas": [
        "wr0302",
        "wr0303",
        "wr0305",
        "wr0306",
        "wr0307",
        "wr0308",
        "wr0309",
        "d0701"
      ],
      "levelCap": 80,
      "sections": [
        {
          "title": "The wooden crown",
          "zone": "wr0302",
          "steps": [
            "Peony sleeps on a strange wooden block in the inn. Take it from the table: it is the **Wooden Crown**.",
            "Put it on the statue in the middle of the village, and Calyrex appears.",
            "Calyrex speaks through Peony. It has lost its power because nobody believes in it any more."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Calyrex, Lv. 80",
              "text": "You cannot catch it now. It is Psychic and Grass, and Bug does four times the damage. Fire, Ice, Flying, Poison, Ghost and Dark work as well.",
              "after": 2
            }
          ]
        },
        {
          "title": "What the villagers know",
          "zone": "wr0302",
          "steps": [
            "Ask the man by the crops, the two women with the Swablu and the Mayor. Report to Calyrex: nobody remembers.",
            "Now ask them about the steed. The Mayor has gone to the fields in the [[Giant's Bed|zone:wr0304]], so walk through [[Frostpoint Field|zone:wr0303]], keep left and talk to him there. The [[Focus Sash|marker:sw:item:wr0303_ItemNormal_0_1]] is on the way in the west.",
            "In the Mayor's house, read the **fourth book** on the shelf. The steed loves carrots. Tell Calyrex.",
            "The man by the crops sells **Carrot Seeds** for eight Dynite Ore. If you are short, play another Dynamax Adventure or two."
          ]
        },
        {
          "title": "One choice, two steeds",
          "marker": "sw:leg:steed",
          "steps": [
            "[[Glastrier|dex:Glastrier]] is an Ice type with great Attack and little Speed. Together with Calyrex it is perfect under Trick Room.",
            "[[Spectrier|dex:Spectrier]] is a very fast Ghost type with great Special Attack. It is easier to use in normal battles.",
            "For Glastrier, go left in the Giant's Bed, past the lake, and up [[Snowslide Slope|zone:wr0306]]. The field lies behind a small pool on the right.",
            "For Spectrier, go down to the [[Old Cemetery|zone:wr0305]] in the south. **TR33 (Shadow Ball)** lies [[in the northeast|marker:sw:item:wr0305_ItemRare_0]] and a [[Soothe Bell|marker:sw:item:wr0305_ItemNormal_0_2]] in the north."
          ],
          "callouts": [
            {
              "kind": "missable",
              "label": "Glastrier or Spectrier",
              "text": "Plant the seeds in the snow on **Snowslide Slope** for an Iceroot Carrot and **Glastrier**, or in the **Old Cemetery** for a Shaderoot Carrot and **Spectrier**. The story choice cannot be undone, though with mod #51340 you can still catch wild [[Glastrier|dex:Glastrier]] ([[Snowslide Slope|zone:wr0306]], snowstorm) and [[Spectrier|dex:Spectrier]] ([[Old Cemetery|zone:wr0305]], fog) later. Save first.",
              "after": 0
            }
          ]
        },
        {
          "title": "The steed in the village",
          "zone": "wr0302",
          "steps": [
            "The smell of the carrot brings the steed to Freezington. Hurry back.",
            "It runs away and leaves a few **mane hairs**. Calyrex adds a **Radiant Petal**, and the Mayor's family knows how to make the **Reins of Unity** from both. Take them to Calyrex, who asks you to come to the Crown Shrine."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Glastrier or Spectrier, Lv. 75",
              "text": "You cannot catch it here. Use Fire, Fighting, Rock or Steel against Glastrier, and Dark or Ghost against Spectrier. A Normal type cannot be hit by Spectrier's Ghost moves.",
              "after": 1
            }
          ]
        },
        {
          "title": "The way to the Crown Shrine",
          "zone": "wr0306",
          "steps": [
            "Cross Frostpoint Field and the Giant's Bed, then climb [[Snowslide Slope|zone:wr0306]] to its top. On the way pick up **TR53 (Close Combat)** in [[the south|marker:sw:item:wr0306_ItemRare_0]], **TR05 (Ice Beam)** in [[the west|marker:sw:item:wr0306_ItemRare_0_0]] and a [[Dusk Stone|marker:sw:item:wr0306_ItemNormal_0_4]].",
            "The [[Tunnel to the Top|zone:wr0307]] is a long cave with [[Bagon|dex:Bagon]] and [[Carbink|dex:Carbink]]. Look for the [[Dragon Fang|marker:sw:item:wr0307_ItemNormal_0]], a [[Moon Stone|marker:sw:item:wr0307_ItemNormal_0_0]], **TR15 (Fire Blast)** in [[the middle|marker:sw:item:wr0307_ItemRare_0]] and the [[Heavy-Duty Boots|marker:sw:item:wr0307_ItemNormal_0_1_0]] in the east.",
            "[[Path to the Peak|zone:wr0308]] is short. An [[Ice Stone|marker:sw:item:wr0308_ItemNormal_0]] lies here, and Absol appears at 10%.",
            "At the shrine take **TR11 (Psychic)** [[in the north|marker:sw:item:wr0309_ItemRare_0]] and a [[Bottle Cap|marker:sw:hid:wr0309_HiddenItem_0_0]]."
          ]
        },
        {
          "title": "Calyrex, king and rider",
          "marker": "sw:leg:calyrex",
          "steps": [
            "Give Calyrex the reins. The steed attacks once more, then accepts its old master.",
            "You keep the **Reins of Unity** and can separate and reunite the two whenever you like. Tell Peony about it to finish the clue."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Calyrex on its steed, Lv. 80",
              "text": "Now you can catch it. As **Ice Rider** it is Psychic and Ice, as **Shadow Rider** Psychic and Ghost: Dark and Ghost moves do four times the damage to the Shadow Rider. If you knock it out, it waits here for another try.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Dusk Balls and Ultra Balls are cheap and good enough. Sleep helps more than low HP."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Calyrex",
          "why": "Caught together with its steed."
        },
        {
          "species": "Gible",
          "why": "Tunnel to the Top, in the open. **Garchomp** is worth the search."
        }
      ],
      "unlocks": [
        "Calyrex",
        "Reins of Unity"
      ]
    },
    {
      "id": "swc3",
      "title": "Crown Tundra (DLC): the giants",
      "summary": "Legendary Clue 2. Solve four locked doors to wake Regirock, Regice, Registeel and one new giant.",
      "areas": [
        "wr0304",
        "d0801",
        "d0802",
        "d0803",
        "wr0310",
        "wr0311",
        "wr0312",
        "wr0313",
        "d0811"
      ],
      "levelCap": 75,
      "sections": [
        {
          "title": "How the ruins work",
          "zone": "wr0304",
          "steps": [
            "Each door has a riddle. Behind it is a statue and a pattern of dots on the floor. Step on a dot to light it, step again to put it out.",
            "When all seven dots are lit, talk to the statue to start the battle. If you knock the giant out or run away, talk to the statue again.",
            "Fly to the [[Giant's Bed|zone:wr0304]]. The southern flying point appears after your first visit to the Rock Peak Ruins."
          ]
        },
        {
          "title": "Rock Peak Ruins",
          "marker": "sw:leg:regirock",
          "steps": [
            "They are south of the Old Cemetery. Turn left through the trees before the river. **TR75 (Stone Edge)** lies [[to the right of the door|marker:sw:item:wr0304_ItemRare_0_0]]."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Let the first Pokémon hold a never-changing stone",
              "text": "Give the first Pokémon in your team an **Everstone**. If you have none, wild Roggenrola and Boldore hold it, and the Digging Duo finds it."
            },
            {
              "kind": "boss",
              "label": "Regirock, Lv. 70",
              "text": "Its Defense is enormous, so use special moves. Water, Grass, Fighting, Ground and Steel are strong. A burn weakens all of its attacks."
            }
          ]
        },
        {
          "title": "Iceberg Ruins",
          "marker": "sw:leg:regice",
          "steps": [
            "Climb Snowslide Slope to the first two ruined houses. Behind the left one a path leads down and through a small tunnel."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Walk together with a living crystal of snow",
              "text": "Put a **Cryogonal** first in your team and let it walk behind you. It floats around in Frostpoint Field and on the slopes. If your Pokémon stays in its ball, the girl in the Eevee costume in Freezington can change that."
            },
            {
              "kind": "boss",
              "label": "Regice, Lv. 70",
              "text": "This one has enormous Special Defense, so use physical moves: Fire, Fighting, Rock or Steel. Do not wait long, because it uses Amnesia. Zap Cannon paralyzes."
            }
          ]
        },
        {
          "title": "Iron Ruins",
          "marker": "sw:leg:registeel",
          "steps": [
            "They are at the west wall of the Giant's Bed, just below Frostpoint Field."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Let ring the piercing note",
              "text": "Get off your bike and **whistle** by pressing the left stick."
            },
            {
              "kind": "boss",
              "label": "Registeel, Lv. 70",
              "text": "Strong on both sides, but its attacks are moderate. Fire, Fighting and Ground work. Burn it or put it to sleep, and stop Charge Beam from making it stronger for too long."
            }
          ]
        },
        {
          "title": "The way to Split-Decision Ruins",
          "zone": "wr0310",
          "steps": [
            "Cross the Giant's Bed to the [[Giant's Foot|zone:wr0310]] in the east. [[Archen|dex:Archen]], [[Omanyte|dex:Omanyte]] and [[Kabuto|dex:Kabuto]] live here. **TR58 (Dark Pulse)** lies [[in the east|marker:sw:item:wr0310_ItemRare_0]].",
            "Ride up the river into the [[Roaring-Sea Caves|zone:wr0311]], turn right at the top and take the path straight across from you in the big hall. **TR10 (Earthquake)** is [[in the east|marker:sw:item:wr0311_ItemRare_0]] and a [[Rare Candy|marker:sw:item:wr0311_ItemNormal_0_0_0]] in the northwest.",
            "A woman in the cave weaves a **Galarica Wreath** from 15 [[Galarica Twigs|marker:sw:svc:rigel2_sub_event_015:wr0311]]. It turns Galarian Slowpoke into [[Galarian Slowking|dex:Galarian Slowking]].",
            "You come out at the [[Frigid Sea|zone:wr0312]]. Keep right across the water to the shore with one tall tree, and go on to [[Three-Point Pass|zone:wr0313]]. The left path ends at the ruins."
          ]
        },
        {
          "title": "Regieleki or Regidrago",
          "marker": "sw:leg:regi2",
          "steps": [
            "Take **TR24 (Outrage)** and **TR09 (Thunder)** [[on the stairs|marker:sw:item:wr0313_ItemRare_0]]."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "When gather the three giants",
              "text": "Have Regirock, Regice and Registeel in your team and touch the door."
            },
            {
              "kind": "missable",
              "label": "One giant only",
              "text": "Inside you do not light every dot. Copy one of the two patterns on the outer wall: the yellow side stands for **Regieleki**, the red side for **Regidrago**. After you say yes at the statue, the other temple encounter is gone, though with mod #51340 wild [[Regieleki|dex:Regieleki]] (thunderstorm) and [[Regidrago|dex:Regidrago]] (fog) both appear in [[Three-Point Pass|zone:wr0313]]."
            },
            {
              "kind": "boss",
              "label": "Regieleki, Lv. 70",
              "text": "The fastest Pokémon there is, but it can take very little. It has only Electric and Normal attacks, so a Ghost and Ground type such as [[Golurk|dex:Golurk]] cannot be hurt. Use weak moves, or you will knock it out."
            },
            {
              "kind": "boss",
              "label": "Regidrago, Lv. 70",
              "text": "A huge amount of HP. Dragon Energy is strongest while its HP is full, so land one big hit first. A Fairy type is immune to its Dragon moves."
            }
          ]
        },
        {
          "title": "Regigigas",
          "marker": "sw:leg:regigigas",
          "steps": [
            "Go back to Peony to complete the clue.",
            "Put all **four giants** in your team and touch the den in the northeast of the Giant's Bed. The raid with [[Regigigas|marker:sw:leg:regigigas]] at Lv. 100 begins."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "It needs time to wake up",
              "text": "Slow Start cuts its Attack and Speed for the first five turns. Attack with Fighting moves from the start. If it gets away, come back with the four and try again."
            }
          ]
        }
      ],
      "tips": [
        "Fill your Boxes on the way: Glaceon, Aerodactyl and Nidoking walk around in the Giant's Bed."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Regieleki",
          "why": "The fastest Pokémon in the game."
        },
        {
          "species": "Regidrago",
          "why": "A Dragon type with enormous HP."
        }
      ],
      "unlocks": [
        "Regigigas"
      ]
    },
    {
      "id": "swc4",
      "title": "Crown Tundra (DLC): the birds",
      "summary": "Legendary Clue 3. Three birds fight at a red tree, then flee to three different parts of Galar.",
      "areas": [
        "wr0321",
        "wr0323",
        "wr0322"
      ],
      "levelCap": 75,
      "sections": [
        {
          "title": "Ballimere Lake",
          "zone": "wr0321",
          "steps": [
            "Go south through the Giant's Bed and cross the river on your bike.",
            "[[Tyrunt|dex:Tyrunt]] and [[Aron|dex:Aron]] live on this peninsula, and [[Dratini|dex:Dratini]] (5%) swims in the lake.",
            "Take the [[Dawn Stone|marker:sw:item:wr0321_ItemNormal_0_0]] in the middle, the [[Prism Scale|marker:sw:item:wr0321_ItemNormal_0]] in the north, **TR65 (Energy Ball)** in [[the middle|marker:sw:item:wr0321_ItemRare_0_1]], a [[Chipped Pot|marker:sw:item:wr0321_ItemNormal_0_4]] in the southwest and a [[Bottle Cap|marker:sw:item:wr0321_ItemNormal_0_1_1]] in the south.",
            "[[Lakeside Cave|zone:wr0322]] in the northeast has a [[Shiny Stone|marker:sw:item:wr0322_ItemNormal_0]] and [[Noivern|dex:Noivern]]."
          ]
        },
        {
          "title": "Dyna Tree Hill",
          "marker": "sw:leg:birds",
          "steps": [
            "Walk up to the red tree. Articuno, Zapdos and Moltres fight each other, but they look nothing like the ones from Kanto. A phone call scares them away.",
            "Peony calls again and tells you what is on the news: one bird is on each part of the map.",
            "Before you leave, take **TR66 (Brave Bird)** in [[the west|marker:sw:item:wr0323_ItemRare_0]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Greedent, Lv. 90",
              "text": "Shake the [[Dyna Tree|marker:sw:leg:greedent]] and you are in a Max Raid Battle with Greedent. Fighting moves are the answer."
            }
          ]
        },
        {
          "title": "Galarian Articuno: the Crown Tundra",
          "marker": "sw:leg:birds",
          "steps": [
            "Look for it among the trees high on Snowslide Slope, above the Iceberg Ruins."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Three birds, one real",
              "text": "When you get close, it splits into three. Look at the tails: two move together, one swirls at a different time. Walk into that one. If you guess wrong, it flies to another area."
            },
            {
              "kind": "boss",
              "label": "Galarian Articuno, Lv. 70",
              "text": "Psychic and Flying. Do not lower its stats, because Competitive raises its Special Attack in return. Psycho Shift hands a burn or paralysis back to you, so use sleep. A Dark type is immune to its Psychic moves."
            }
          ]
        },
        {
          "title": "Galarian Zapdos: the Wild Area",
          "marker": "sw:leg:birds",
          "steps": [
            "Fly to the Meetup Spot and go east to the lake. It runs around Lake Axewell counterclockwise. Follow by bike: after a full lap it stands still and lets you catch up. You can also cut corners."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Galarian Zapdos, Lv. 70",
              "text": "Fighting and Flying. Defiant raises its Attack when you lower a stat. Reversal gets stronger the fewer HP it has. A burn or a Ghost type takes most of the danger away."
            }
          ]
        },
        {
          "title": "Galarian Moltres: the Isle of Armor",
          "marker": "sw:leg:birds",
          "steps": [
            "Take the taxi to the island's station. Moltres flies away from you in a circle. Go left at once to cut it off by Digging Ma and **whistle**, and it dives at you.",
            "Tell Peony about all three. When all three clues are done, he gives you his rare League Card, and a mysterious fourth clue lies in the doorway of the inn."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Galarian Moltres, Lv. 70",
              "text": "Dark and Flying with high Special Defense, so use physical moves. Berserk and Nasty Plot raise its Special Attack, but here you may lower its stats without a penalty.",
              "after": 1
            },
            {
              "kind": "tip",
              "label": "No bird is ever lost",
              "text": "If you knock one out, lose or run, it appears again in another place of the same region. None of the three can be Shiny.",
              "after": 1
            }
          ]
        }
      ],
      "tips": [
        "Quick Balls on the first turn work on all three. It costs nothing to try."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Galarian Zapdos",
          "why": "Fighting and Flying, with superb Attack."
        }
      ],
      "unlocks": [
        "Galarian birds"
      ]
    },
    {
      "id": "swc5",
      "title": "Crown Tundra (DLC): footprints and Ultra Beasts",
      "summary": "Follow footprints to four sword fighters, meet beasts from another world and play the last tournament.",
      "areas": [
        "wr0303",
        "wr0304",
        "wr0312",
        "wr0321",
        "wr0322",
        "d0901",
        "wr0302"
      ],
      "levelCap": 80,
      "sections": [
        {
          "title": "Sonia and the footprints",
          "zone": "wr0303",
          "steps": [
            "The first time you leave Freezington next to the inn, you see tracks by a tree. Sonia comes along: they belong to three Legendary Pokémon. She sets up in a house in Freezington."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Fifty prints each",
              "text": "Every print adds 2% to one of three sets. The prints point in the direction you should walk. There are more than fifty of each kind, so you can miss some. At 100%, talk to Sonia, and she tells you where the Pokémon is."
            }
          ]
        },
        {
          "title": "Virizion",
          "zone": "wr0304",
          "steps": [
            "Green prints. They start next to a den on the slope below Frostpoint Field and run through the whole northern [[Giant's Bed|zone:wr0304]]: past the ruined houses, around the small lake and east to Snowslide Slope."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Virizion, Lv. 70",
              "text": "Grass and Fighting, near a den on the way down to the Old Cemetery. Flying does four times the damage. Swords Dance makes it dangerous, so burn it or put it to sleep."
            }
          ]
        },
        {
          "title": "Cobalion",
          "zone": "wr0312",
          "steps": [
            "Blue prints. They start at the river in the south of the Giant's Bed, go north along the cliff to the Giant's Foot and then through the Roaring-Sea Caves to the [[Frigid Sea|zone:wr0312]]."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Cobalion, Lv. 70",
              "text": "Steel and Fighting, on the large island in the middle of the Frigid Sea. Its Defense is high. Fire, Fighting and Ground special moves work best."
            }
          ]
        },
        {
          "title": "Terrakion",
          "zone": "wr0322",
          "steps": [
            "Brown prints. They start by the stone arch in the southern Giant's Bed and lead over the river to [[Ballimere Lake|zone:wr0321]], into [[Lakeside Cave|zone:wr0322]] and out to Dyna Tree Hill.",
            "Sonia gives you ten Exp. Candies for each of the three, and each time a bigger size. A Pokémon you knocked out comes back when you talk to her. All three can be Shiny."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Terrakion, Lv. 70",
              "text": "Rock and Fighting, in the big hall of Lakeside Cave. It has seven weaknesses, among them Water, Grass, Steel and Fairy. Take care not to knock it out.",
              "after": 1
            }
          ]
        },
        {
          "title": "Keldeo",
          "zone": "wr0321",
          "steps": [
            "Put all three in your team and ride to the small island in [[Ballimere Lake|zone:wr0321]]. Look at the pot behind the tree, set up camp and cook any curry."
          ],
          "callouts": [
            {
              "kind": "boss",
              "label": "Keldeo, Lv. 65",
              "text": "When you leave the camp, it stands on the island. Water and Fighting, and never Shiny. A Jellicent with Water Absorb takes no damage from most of its moves. You can swap the three swords out of your team before you start."
            }
          ]
        },
        {
          "title": "Beasts in the Max Lair",
          "zone": "d0901",
          "steps": [
            "Show Peony the fourth clue in the [[Max Lair|zone:d0901]]. The **Ultra Beasts** can now wait at the end of an Adventure.",
            "You receive an **Ability Patch**, which changes a Pokémon's Ability to its Hidden Ability, and a **Beast Ball**.",
            "After five Ultra Beasts from Adventures, a scientist gives you [[Poipole|marker:sw:gift:poipole]] (Lv. 20). It evolves into Naganadel once it knows Dragon Pulse.",
            "The old lady in [[Freezington|zone:wr0302]] gives you [[Cosmog|marker:sw:gift:cosmog]] when you have caught your steed. It becomes Cosmoem at Lv. 43 and Solgaleo in Sword at Lv. 53."
          ],
          "callouts": [
            {
              "kind": "puzzle",
              "label": "Find Necrozma",
              "text": "The task is to catch **Necrozma**. It is a pure Psychic type, so skip every Adventure whose last Pokémon shows another type. Peonia in the lobby sometimes knows a path to a certain Pokémon. If it is Necrozma, let her note it down.",
              "after": 1
            }
          ]
        },
        {
          "title": "The Galarian Star Tournament",
          "zone": "d0901",
          "steps": [
            "When you leave the Max Lair, Leon calls you to Wyndon Stadium. In this tournament two Trainers fight side by side.",
            "Choose Hop or Marnie as your partner the first time. After your first win you can ask more people, and the other teams are mixed as well.",
            "The first opponents are Milo and Nessa, then Bea and Gordie. With Hop you meet Leon and Raihan in the final, with Marnie it is Piers and Raihan, which is easier. You may use six Pokémon, everyone else only three."
          ],
          "callouts": [
            {
              "kind": "tip",
              "label": "Attack one side",
              "text": "Each Trainer sends out only their own Pokémon. Beat one of them completely, and it is two against one for the rest of the match."
            }
          ]
        }
      ],
      "tips": [
        "Ability Patches cost 200 Dynite Ore. The steady way is an Adventure or two each day.",
        "Spiritomb appears at the tombstone by Ballimere Lake after you have talked to 32 other players online in the Crown Tundra."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Poipole",
          "why": "A gift in the Max Lair."
        },
        {
          "species": "Cosmog",
          "why": "A gift from the old lady in Freezington."
        }
      ],
      "unlocks": [
        "Ability Patch",
        "Ultra Beasts"
      ]
    }
  ]
};
