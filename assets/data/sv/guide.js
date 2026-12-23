window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["sv"] = window.GAME_DATA["sv"] || {};
window.GAME_DATA["sv"].guide = {
  "title": "Pokémon Scarlet Walkthrough",
  "intro": "A chapter-by-chapter route through **Pokémon Scarlet**: the eight Gyms, the five Titans, the five Team Star bases, the League, Area Zero, and both parts of **The Hidden Treasure of Area Zero**. Paldea is open, so you can go anywhere, but wild Pokémon and bosses do **not** scale to your level. This order follows their levels. Teams on the map come from the game's own data. Evolutions marked **(Mod)** in the Pokédex belong to the no-trade evolutions mod.",
  "chapters": [
    {
      "id": "sv01",
      "title": "Cabo Poco",
      "summary": "Pick your first partner and have your first battle with Nemona.",
      "areas": ["paldea:a_w01"],
      "levelCap": 5,
      "steps": [
        "Create your character at home in **Cabo Poco**. Director Clavell visits and brings three partners to meet.",
        "Spend some time with **Sprigatito** (Grass), **Fuecoco** (Fire) and **Quaxly** (Water), then choose one next door at Nemona's house.",
        "Battle **Nemona** on the beach court. She takes the partner that is weak to yours, so this is a gentle start."
      ],
      "tips": [
        "Fuecoco has the easiest early route: the first two Gyms by level use Bug and Grass types.",
        "Any partner can finish the game. Coverage from wild Pokémon matters more than the starter."
      ],
      "bosses": [{"name": "Nemona (first battle)"}],
      "recommended": [
        {"species": "Fuecoco", "why": "Beats the Bug and Grass Gyms and later becomes a bulky Fire and Ghost type."},
        {"species": "Sprigatito", "why": "Fast Grass attacker that turns into a Grass and Dark type."},
        {"species": "Quaxly", "why": "Water starter that gains Fighting, handy against Normal and Steel bosses."}
      ],
      "unlocks": ["First partner"]
    },
    {
      "id": "sv02",
      "title": "Poco Path, Inlet Grotto & Los Platos",
      "summary": "Learn to catch Pokémon, meet Koraidon and battle Arven at the lighthouse.",
      "areas": ["paldea:a_w01"],
      "levelCap": 8,
      "steps": [
        "Walk up **Poco Path** with Nemona. She hands you Poké Balls and shows you how to catch Pokémon. Try it on a **Lechonk**.",
        "Follow the strange cry down to the beach and share your sandwich with **Koraidon**, then follow it through **Inlet Grotto**.",
        "Pick up **TM032 Swift** on the way and climb out to the **Poco Path Lighthouse**.",
        "Battle **Arven** at the lighthouse. He has one Skwovet.",
        "Head north to **Los Platos** for your first Pokémon Center, Poké Mart and TM Machine."
      ],
      "tips": [
        "Press the button that sends your lead Pokémon out to battle on its own. It gathers materials for the TM Machine.",
        "Sparkling spots on the ground are random items that change daily. The map shows the fixed ones."
      ],
      "bosses": [{"name": "Arven (first battle)"}],
      "recommended": [
        {"species": "Fletchling", "why": "Common right away and grows into a Fire and Flying type, great for the first Gyms."},
        {"species": "Pawmi", "why": "Early Electric type that gains Fighting when it evolves."},
        {"species": "Azurill", "why": "Evolves into Azumarill, a sturdy Water and Fairy type."}
      ],
      "unlocks": ["Pokémon Centers", "TM Machine"]
    },
    {
      "id": "sv03",
      "title": "Mesagoza & Naranja Academy",
      "summary": "Get your Tera Orb, enrol at the academy and start the Treasure Hunt.",
      "areas": ["paldea:a_w01", "paldea:a_w04"],
      "levelCap": 10,
      "steps": [
        "Go north to the gates of **Mesagoza** and battle **Nemona** again. The story continues even if you lose.",
        "At the academy steps, two **Team Star Grunts** are bothering a student. Beat their **Yungoos** and **Shroodle**, using the **Tera Orb** Nemona lends you.",
        "Enter **Naranja Academy**, look around the classrooms and meet the staff.",
        "Three stories open up: **Victory Road** from Nemona (Gyms), **Path of Legends** from Arven in the cafeteria (Titans) and **Starfall Street** from a call by Cassiopeia (Team Star).",
        "When the **Treasure Hunt** begins, ride out on **Koraidon** through the west or east gate."
      ],
      "tips": [
        "The Tera Orb holds one use. Touch a Tera crystal or visit a Pokémon Center to charge it.",
        "Academy classes are optional but give useful items. Come back between chapters."
      ],
      "bosses": [{"name": "Nemona (second battle)"}],
      "recommended": [
        {"species": "Paldean Wooper", "why": "Poison and Ground type found on the way to Mesagoza. Very sturdy once it evolves."},
        {"species": "Gastly", "why": "Appears in this area at night and hits hard from early on."}
      ],
      "unlocks": ["Tera Orb", "Koraidon ride", "Treasure Hunt"]
    },
    {
      "id": "sv04",
      "title": "Cortondo Gym (Katy)",
      "summary": "Cross South Province (Area Two) and beat the Bug-type Gym.",
      "areas": ["paldea:a_w04"],
      "levelCap": 15,
      "steps": [
        "Leave Mesagoza by the west gate. Activate the **watchtower** in South Province (Area Two): **TM072 Electro Ball** is there too.",
        "Beat **5 trainers** in the area and speak to the League rep at the Pokémon Center for a TM.",
        "Register at the **Cortondo Gym**, then do the **Olive Roll** north of town: push the giant olive into the goal.",
        "Battle **Katy**. Her last Pokémon, **Teddiursa**, turns into a Bug type when it Terastallizes."
      ],
      "tips": [
        "Fire, Flying and Rock moves hit Katy's whole Bug team, including Teddiursa after it Terastallizes.",
        "Nymble knows Double Kick, so be careful with Normal and Rock types."
      ],
      "bosses": [{"name": "Gym Leader Katy"}],
      "recommended": [
        {"species": "Fletchling", "why": "Flying moves beat every Pokémon Katy has."},
        {"species": "Starly", "why": "Strong Flying attacker that lasts the whole game."},
        {"species": "Smoliv", "why": "Grass and Normal type that is useful for the next few Water and Rock foes."}
      ],
      "unlocks": ["Bug Badge (Pokémon up to Lv. 25 obey)", "TM021 Pounce"]
    },
    {
      "id": "sv05",
      "title": "Stony Cliff Titan: Klawf",
      "summary": "Head to the cliffs of South Province (Area Three) for the first Titan.",
      "areas": ["paldea:a_w08"],
      "levelCap": 16,
      "steps": [
        "From Mesagoza's east gate, ride into **South Province (Area Three)** and activate the watchtower. **TM080** is nearby.",
        "Follow the cliffs to **Klawf**, clinging to the wall. Get close and it climbs higher, so chase it.",
        "Beat it once, then follow it to the **Herba Mystica** cave.",
        "The second fight is alongside **Arven** and his Shellder. Win and share the sandwich."
      ],
      "tips": [
        "Klawf is a pure Rock type: use Water, Grass, Fighting, Ground or Steel moves.",
        "Its Anger Shell Ability makes it stronger but frailer below half HP. Finish it quickly from there."
      ],
      "bosses": [{"name": "Stony Cliff Titan: Klawf"}],
      "recommended": [
        {"species": "Makuhita", "why": "Fighting type found right here that hits Klawf for double damage."},
        {"species": "Shinx", "why": "Solid Electric type for the Flying and Water bosses that follow."},
        {"species": "Nacli", "why": "Tough Rock type with great late-game bulk."}
      ],
      "unlocks": ["Rock Badge", "Koraidon: Dash"]
    },
    {
      "id": "sv06",
      "title": "Artazon Gym (Brassius)",
      "summary": "Find the Sunflora and beat the Grass-type Gym.",
      "areas": ["paldea:a_w08", "paldea:a_w07"],
      "levelCap": 17,
      "steps": [
        "Continue east to **Artazon**, the town of art.",
        "The Gym Test is **Sunflora Hide-and-Seek**: find **10 Sunflora** around town and bring them back. A few want a battle first.",
        "Battle **Brassius**. He Terastallizes **Sudowoodo** into a Grass type.",
        "Collect **TM020 Trailblaze** along with the badge."
      ],
      "tips": [
        "Fire, Flying, Bug, Ice and Poison moves all work. Water and Ground do not once Sudowoodo is a Grass type."
      ],
      "bosses": [{"name": "Gym Leader Brassius"}],
      "recommended": [
        {"species": "Rookidee", "why": "Flying type that evolves into the very sturdy Corviknight."},
        {"species": "Growlithe", "why": "Fire type found in South Province (Area Three)."}
      ],
      "unlocks": ["Grass Badge (Pokémon up to Lv. 30 obey)", "TM020 Trailblaze"]
    },
    {
      "id": "sv07",
      "title": "Open Sky Titan: Bombirdier",
      "summary": "Climb the mountain in West Province (Area One) while boulders rain down.",
      "areas": ["paldea:a_w09"],
      "levelCap": 20,
      "steps": [
        "Go past Cortondo into **West Province (Area One)**. The **Central** Pokémon Center is a good base, and the watchtower has **TM039**.",
        "Ride up the mountain path and steer around the falling boulders. A hit only stuns you for a moment.",
        "**Bombirdier** attacks as soon as you reach the top, and both rounds happen back to back.",
        "**Arven** joins with Nacli for the second round."
      ],
      "tips": [
        "Bombirdier is Flying and Dark: use Rock, Electric, Ice or Fairy moves.",
        "It uses Rock Throw, so leave Fire, Ice, Bug and Flying types in reserve."
      ],
      "bosses": [{"name": "Open Sky Titan: Bombirdier"}],
      "recommended": [
        {"species": "Rockruff", "why": "Rock type that lives in this province."},
        {"species": "Pawmo", "why": "Electric attacks hit Bombirdier for double damage."}
      ],
      "unlocks": ["Flying Badge", "Koraidon: Swim"]
    },
    {
      "id": "sv08",
      "title": "Team Star Dark Crew (Giacomo)",
      "summary": "Storm your first Team Star base.",
      "areas": ["paldea:a_w09"],
      "levelCap": 21,
      "steps": [
        "Ride to the Dark Crew's base in **West Province (Area One)** and beat the grunt at the gate. A student named **Clive** joins you.",
        "Ring the bell to start the **Star Barrage**: defeat **30 Pokémon in 10 minutes** by sending out your first three party members with R.",
        "Beat **Giacomo**. After Pawniard comes the **Segin Starmobile**."
      ],
      "tips": [
        "Put three Pokémon with an advantage at the front of your party before you start.",
        "Healing machines inside the base restore your party during the raid.",
        "Fighting moves wreck Pawniard and also beat the Dark-type Starmobile. Fairy and Bug moves hurt the Starmobile too."
      ],
      "bosses": [{"name": "Team Star Boss Giacomo"}],
      "recommended": [
        {"species": "Mankey", "why": "Fighting type from this province, and Pawniard takes quadruple damage from it."},
        {"species": "Makuhita", "why": "Bulky Fighting type if you skipped it earlier."}
      ],
      "unlocks": ["Dark Badge", "TM062 Foul Play", "New TM recipes"]
    },
    {
      "id": "sv09",
      "title": "Levincia Gym (Iono)",
      "summary": "Help a streamer find Clavell and win the Electric-type badge.",
      "areas": ["paldea:a_w16", "paldea:a_w15"],
      "levelCap": 24,
      "steps": [
        "Travel up the east coast to **Levincia**. If this is your third Gym, **Nemona** challenges you first. Losing does not matter.",
        "In Iono's stream you must spot the disguised **Director Clavell** three times, with a trainer battle between rounds.",
        "Battle **Iono**. Her **Mismagius** Terastallizes into an Electric type.",
        "Geeta, the Top Champion, introduces herself afterwards."
      ],
      "tips": [
        "Ground moves beat her first three except Wattrel, which is part Flying.",
        "Mismagius has Levitate, so Ground does nothing to it. As a pure Electric type it has no other weakness: use your strongest neutral attack."
      ],
      "bosses": [{"name": "Gym Leader Iono"}],
      "recommended": [
        {"species": "Mudbray", "why": "Ground type that ignores most of Iono's attacks."},
        {"species": "Paldean Wooper", "why": "Found further south. Immune to Electric and very hard to knock out once evolved."}
      ],
      "unlocks": ["Electric Badge (Pokémon up to Lv. 35 obey)", "TM048 Volt Switch"]
    },
    {
      "id": "sv10",
      "title": "Team Star Fire Crew (Mela)",
      "summary": "Put out the Schedar Squad in East Province (Area One).",
      "areas": ["paldea:a_w15"],
      "levelCap": 27,
      "steps": [
        "Head to the Fire Crew's base in **East Province (Area One)** and beat the guard.",
        "Clear the Star Barrage. It works the same way as before.",
        "Beat **Mela**: first Torkoal, then the **Schedar Starmobile**."
      ],
      "tips": [
        "Water, Ground and Rock moves work on everything here.",
        "Torkoal's Drought weakens Water moves while the sun is out, so Ground and Rock are more reliable.",
        "The Starmobile gets faster every turn. Hit it hard early."
      ],
      "bosses": [{"name": "Team Star Boss Mela"}],
      "recommended": [
        {"species": "Mudbray", "why": "Ground moves are strong against both of Mela's battlers."},
        {"species": "Psyduck", "why": "Easy Water type to find in the ponds nearby."}
      ],
      "unlocks": ["Fire Badge", "TM038 Flame Charge"]
    },
    {
      "id": "sv11",
      "title": "Lurking Steel Titan: Orthworm",
      "summary": "Chase the burrowing Titan in East Province (Area Three).",
      "areas": ["paldea:a_w14"],
      "levelCap": 29,
      "steps": [
        "From the **Levincia (North)** Pokémon Center, go up to the mining area in **East Province (Area Three)**.",
        "Run at **Orthworm**. It digs away twice before it finally fights.",
        "Follow it to its cave and beat it again with **Arven** and Toedscool."
      ],
      "tips": [
        "Orthworm's Earth Eater turns Ground moves into healing. Use Fire or Fighting moves.",
        "Koraidon can jump much higher after this, which opens many ledges you passed earlier."
      ],
      "bosses": [{"name": "Lurking Steel Titan: Orthworm"}],
      "recommended": [
        {"species": "Torkoal", "why": "Fire type found here that resists Orthworm's Steel moves."},
        {"species": "Rolycoly", "why": "Rock type that gains Fire when it evolves."}
      ],
      "unlocks": ["Steel Badge", "Koraidon: High Jump"]
    },
    {
      "id": "sv12",
      "title": "Cascarrafa Gym (Kofu)",
      "summary": "Return a lost wallet, win an auction and beat the Water-type Gym.",
      "areas": ["paldea:a_w10", "paldea:a_w11"],
      "levelCap": 30,
      "steps": [
        "Cross the **Asado Desert** to **Cascarrafa**. Kofu has left without his wallet.",
        "Take the wallet to the market at **Porto Marinada** and beat Hugo, who doubts you can handle the job.",
        "Win the **seaweed auction** with the 50,000 you are given, then go back to the Gym.",
        "Battle **Kofu**. **Crabominable** Terastallizes into a Water type."
      ],
      "tips": [
        "Electric and Grass moves beat all three of his Pokémon once Crabominable has changed type.",
        "The Porto Marinada auctions stay open afterwards and sell rare items."
      ],
      "bosses": [{"name": "Gym Leader Kofu"}],
      "recommended": [
        {"species": "Flaaffy", "why": "Electric type from West Province (Area Two), close to the market."},
        {"species": "Capsakid", "why": "Grass type that lives in the desert on the way."}
      ],
      "unlocks": ["Water Badge (Pokémon up to Lv. 40 obey)", "Porto Marinada auctions"]
    },
    {
      "id": "sv13",
      "title": "Team Star Poison Crew (Atticus)",
      "summary": "Find the hidden base in Tagtree Thicket.",
      "areas": ["paldea:a_w13"],
      "levelCap": 33,
      "steps": [
        "Pass through **Zapapico**. A resident trades **Auspicious Armor** for 10 Bronzor Fragments, which evolves Charcadet.",
        "Enter **Tagtree Thicket**. Outside the base, a trainer named **Youssef** battles you in place of the guards.",
        "Clear the Star Barrage, then beat **Atticus** and the **Navi Starmobile**."
      ],
      "tips": [
        "Ground moves are the best choice: Psychic does nothing to Skuntank, which is part Dark.",
        "The Starmobile's Toxic Debris scatters Toxic Spikes when hit by physical moves. Special attacks avoid that."
      ],
      "bosses": [{"name": "Team Star Boss Atticus"}],
      "recommended": [
        {"species": "Dugtrio", "why": "Fast Ground type. Catch one in East Province (Area Three) before you come here."},
        {"species": "Oranguru", "why": "Psychic type from the thicket that handles Muk."}
      ],
      "unlocks": ["Poison Badge", "TM102 Gunk Shot"]
    },
    {
      "id": "sv14",
      "title": "Medali Gym (Larry)",
      "summary": "Solve the secret menu and beat the Normal-type Gym.",
      "areas": ["paldea:a_w12"],
      "levelCap": 36,
      "steps": [
        "Go through **Dalizapa Passage**, or up from Cascarrafa, to **Medali**.",
        "Gather hints for the **secret menu item** by beating the Gym's trainers around town.",
        "At the **Treasure Eatery**, order: **grilled rice balls**, **medium**, **extra crispy, Fire Blast style**, with **lemon**.",
        "Battle **Larry** inside the restaurant. **Staraptor** Terastallizes into a Normal type.",
        "If this is your fifth Gym, **Nemona** battles you afterwards and Geeta hands out **TM171 Tera Blast**."
      ],
      "tips": [
        "Fighting moves beat Komala, Dudunsparce and the Terastallized Staraptor.",
        "The Treasure Eatery changes a Pokémon's Tera Type for 50 Tera Shards of the new type."
      ],
      "bosses": [{"name": "Gym Leader Larry"}],
      "recommended": [
        {"species": "Primeape", "why": "Fighting type from West Province (Area Three)."},
        {"species": "Breloom", "why": "Grass and Fighting type found near Medali."}
      ],
      "unlocks": ["Normal Badge (Pokémon up to Lv. 45 obey)", "TM025 Facade", "Tera Type changes"]
    },
    {
      "id": "sv15",
      "title": "Montenevera Gym (Ryme)",
      "summary": "Climb Glaseado Mountain for a Double Battle on stage.",
      "areas": ["paldea:a_w17", "paldea:a_w19"],
      "levelCap": 42,
      "steps": [
        "Leave Medali to the east and climb **Glaseado Mountain** to **Montenevera**, near the peak.",
        "The Gym Test is a run of **Double Battles** on the concert stage. Your party is healed between them.",
        "Battle **Ryme**, also a Double Battle. **Toxtricity** Terastallizes into a Ghost type."
      ],
      "tips": [
        "The crowd raises the stats of whichever side it is cheering for.",
        "Dark and Ghost moves work on most of her team. Dark types also resist her Ghost attacks.",
        "Two Pokémon that do not hit each other with area moves make this much easier."
      ],
      "bosses": [{"name": "Gym Leader Ryme"}],
      "recommended": [
        {"species": "Honchkrow", "why": "Dark type found on the mountain."},
        {"species": "Sneasel", "why": "Fast Dark and Ice type, common in the snow."}
      ],
      "unlocks": ["Ghost Badge (Pokémon up to Lv. 50 obey)", "TM114 Shadow Ball"]
    },
    {
      "id": "sv16",
      "title": "Quaking Earth Titan: Great Tusk",
      "summary": "Return to the Asado Desert for an ancient-looking Titan.",
      "areas": ["paldea:a_w10"],
      "levelCap": 45,
      "steps": [
        "Go back to the **Asado Desert** and look for the ring of rocks on its west side.",
        "Approach **Great Tusk** and it attacks at once.",
        "Follow it to its cave and win the second round with **Arven** and Scovillain."
      ],
      "tips": [
        "Great Tusk is Ground and Fighting: use Water, Grass, Ice, Flying, Psychic or Fairy moves.",
        "It hits very hard with physical moves. Lower its Attack or lead with a Flying type."
      ],
      "bosses": [{"name": "Quaking Earth Titan: Great Tusk"}],
      "recommended": [
        {"species": "Flittle", "why": "Psychic type that lives in this desert. Evolve it first."},
        {"species": "Rufflet", "why": "Flying type found here, immune to Ground moves."}
      ],
      "unlocks": ["Ground Badge", "Koraidon: Glide"]
    },
    {
      "id": "sv17",
      "title": "Alfornada Gym (Tulip)",
      "summary": "Reach the far south-west corner for the Psychic-type Gym.",
      "areas": ["paldea:a_w06"],
      "levelCap": 45,
      "steps": [
        "Go through **Alfornada Cavern** or over the hills of **South Province (Area Six)** to **Alfornada**.",
        "The Gym Test is the **Emotional Spectrum Practice**. Copy Dendra's poses with the right button. There is a battle after each half.",
        "Battle **Tulip** by the observatory. **Florges** Terastallizes into a Psychic type."
      ],
      "tips": [
        "Bug, Ghost and Dark moves are the plan. Dark types take nothing from Psychic moves.",
        "Watch for Fairy moves from Gardevoir and Florges if you bring Dark types."
      ],
      "bosses": [{"name": "Gym Leader Tulip"}],
      "recommended": [
        {"species": "Lokix", "why": "Bug and Dark type, found right outside town."},
        {"species": "Banette", "why": "Ghost type from this same area."}
      ],
      "unlocks": ["Psychic Badge (Pokémon up to Lv. 55 obey)", "TM120 Psychic"]
    },
    {
      "id": "sv18",
      "title": "Glaseado Gym (Grusha)",
      "summary": "Race down the slopes and take the last badge by level.",
      "areas": ["paldea:a_w17", "paldea:a_w19"],
      "levelCap": 48,
      "steps": [
        "Fly to Montenevera and ride over to the **Glaseado Gym** on the mountainside.",
        "The **Snow Slope Run** asks you to reach the goal within **90 seconds** on Koraidon. Each missed gate adds 5 seconds.",
        "Battle **Grusha**. **Altaria** Terastallizes into an Ice type.",
        "If this is your seventh Gym, **Nemona** battles you before the test."
      ],
      "tips": [
        "Fire, Fighting, Rock and Steel moves cover the team after Altaria changes type.",
        "Two harder slope courses open once you have the badge."
      ],
      "bosses": [{"name": "Gym Leader Grusha"}],
      "recommended": [
        {"species": "Pyroar", "why": "Fire type that lives on this mountain."},
        {"species": "Hariyama", "why": "Fighting type that takes little from Ice moves thanks to Thick Fat."}
      ],
      "unlocks": ["Ice Badge", "TM124 Ice Spinner"]
    },
    {
      "id": "sv19",
      "title": "Team Star Fairy Crew (Ortega)",
      "summary": "Take on the Ruchbah Squad in North Province (Area Three).",
      "areas": ["paldea:a_w20"],
      "levelCap": 51,
      "steps": [
        "Travel to **North Province (Area Three)** on the far north coast.",
        "A trainer named **Harrington** guards the entrance.",
        "Clear the Star Barrage, then beat **Ortega** and the **Ruchbah Starmobile**."
      ],
      "tips": [
        "Steel and Poison moves are strong here, and Steel types resist Fairy attacks.",
        "Azumarill also takes double damage from Electric and Grass moves."
      ],
      "bosses": [{"name": "Team Star Boss Ortega"}],
      "recommended": [
        {"species": "Bellibolt", "why": "Electric type from this province for Azumarill."},
        {"species": "Revavroom", "why": "Steel and Poison type, found on Glaseado Mountain. Both types beat Fairy."}
      ],
      "unlocks": ["Fairy Badge"]
    },
    {
      "id": "sv20",
      "title": "False Dragon Titan: Dondozo & Tatsugiri",
      "summary": "Find the real Titan of Casseroya Lake.",
      "areas": ["paldea:a_w18"],
      "levelCap": 57,
      "steps": [
        "Swim out to the islands of **Casseroya Lake**.",
        "Talk to the Tatsugiri on the northern island until one answers with a different cry. **Dondozo** surfaces and swallows it.",
        "Beat Dondozo, then follow it and beat it again with **Arven** and Greedent.",
        "**Tatsugiri** itself fights last. Your party is healed before that battle."
      ],
      "tips": [
        "Dondozo is a Water type: use Electric or Grass moves.",
        "Tatsugiri is Dragon and Water, so those become neutral. Switch to Dragon or Fairy moves."
      ],
      "bosses": [{"name": "False Dragon Titan: Dondozo"}],
      "recommended": [
        {"species": "Dragonair", "why": "Dragon type from the lake that hits Tatsugiri hard."},
        {"species": "Tropius", "why": "Grass type found around the lake."}
      ],
      "unlocks": ["Dragon Badge", "Koraidon: Climb"]
    },
    {
      "id": "sv21",
      "title": "Team Star Fighting Crew (Eri)",
      "summary": "The strongest Team Star base, in North Province (Area Two).",
      "areas": ["paldea:a_w22"],
      "levelCap": 56,
      "steps": [
        "Go to **North Province (Area Two)**. The **Caph Squad** base is in the hills.",
        "Clear the Star Barrage.",
        "Beat **Eri**, who has four Pokémon before the **Caph Starmobile**."
      ],
      "tips": [
        "Flying and Psychic moves work on most of the team. Psychic does quadruple damage to Toxicroak.",
        "Annihilape is part Ghost, so Normal and Fighting moves do nothing to it. Flying, Psychic, Ghost and Fairy moves do."
      ],
      "bosses": [{"name": "Team Star Boss Eri"}],
      "recommended": [
        {"species": "Noivern", "why": "Fast Flying type that appears in this area."},
        {"species": "Oranguru", "why": "Psychic type found here too."}
      ],
      "unlocks": ["Fighting Badge"]
    },
    {
      "id": "sv22",
      "title": "Optional: the rest of Paldea",
      "summary": "Corners the main route skips.",
      "areas": ["paldea:a_w05", "paldea:a_w07", "paldea:a_w21", "paldea:a_w24", "paldea:a_w25", "paldea:a_w26", "paldea:a_w27"],
      "levelCap": 56,
      "steps": [
        "Explore **South Province (Area Four)** and **(Area Five)** for early Pokémon you missed.",
        "Visit **North Province (Area One)** in the far north-east.",
        "Search the coasts of the **Paldean Sea** now that Koraidon can swim, glide and climb.",
        "Pull the **ominous stakes**. Each color has eight, and a full set opens one sealed shrine with a powerful Lv. 60 Pokémon."
      ],
      "tips": [
        "Every stake is on the map. Search for **Ominous Stake**.",
        "Shrine Pokémon are part Dark, so Fighting moves hurt them. Save before each one."
      ],
      "bosses": [],
      "recommended": [
        {"species": "Goomy", "why": "Lives in South Province (Area Four) and becomes a sturdy Dragon type."},
        {"species": "Tinkatuff", "why": "Fairy and Steel type from North Province (Area One)."}
      ],
      "unlocks": ["Treasures of Ruin"]
    },
    {
      "id": "sv23",
      "title": "Victory Road: the Pokémon League",
      "summary": "Pass the interview, beat the Elite Four and Geeta, then face Nemona.",
      "areas": ["paldea:a_w03"],
      "levelCap": 66,
      "steps": [
        "With all eight Gym Badges, go to the **Pokémon League** west of Mesagoza.",
        "Pass the **interview**. Answer honestly about why you came and which Gyms you beat. If you fail you can try again.",
        "Beat the Elite Four in order: **Rika** (Ground), **Poppy** (Steel), **Larry** (Flying) and **Hassel** (Dragon).",
        "Beat Top Champion **Geeta** to earn the Champion Rank.",
        "Meet **Nemona** in Mesagoza for her full-strength battle."
      ],
      "tips": [
        "Stock up first: you cannot visit a Pokémon Center between League battles, but you can use items.",
        "Rika: Water, Grass and Ice. Poppy: Fire, but keep Ground away from Corviknight and Bronzong. Larry: Electric, Ice and Rock. Hassel: Fairy and Ice.",
        "Geeta's team is mixed. Her Glimmora Terastallizes into a Rock type, so Water, Grass, Fighting, Ground and Steel all work."
      ],
      "bosses": [{"name": "Elite Four Rika"}, {"name": "Elite Four Poppy"}, {"name": "Elite Four Larry"}, {"name": "Elite Four Hassel"}, {"name": "Top Champion Geeta"}, {"name": "Champion Nemona"}],
      "recommended": [
        {"species": "Baxcalibur", "why": "Dragon and Ice type that threatens three of the Elite Four."},
        {"species": "Azumarill", "why": "Water and Fairy type for Rika and Hassel."},
        {"species": "Ceruledge", "why": "Strong Fire attacker for Poppy."}
      ],
      "unlocks": ["Champion Rank"]
    },
    {
      "id": "sv24",
      "title": "Path of Legends & Starfall Street finales",
      "summary": "Close the other two stories: Arven, Clavell and Cassiopeia.",
      "areas": ["paldea:a_w01"],
      "levelCap": 63,
      "steps": [
        "After all five Titans, go to the **Poco Path Lighthouse** and battle **Arven** at full strength.",
        "After all five Team Star bosses, go to the **academy** at night when Cassiopeia calls.",
        "Beat **Director Clavell**, then **Cassiopeia**, who turns out to be **Penny**."
      ],
      "tips": [
        "Penny's team is all Eevee evolutions, each a different type, so bring wide coverage.",
        "Clavell's last Pokémon depends on your first partner."
      ],
      "bosses": [{"name": "Arven (final battle)"}, {"name": "Director Clavell"}, {"name": "Penny (Cassiopeia)"}],
      "recommended": [
        {"species": "Garganacl", "why": "Very hard to knock out and useful against both mixed teams."},
        {"species": "Annihilape", "why": "Fighting moves cover Umbreon, Greedent and Mabosstiff."}
      ],
      "unlocks": ["The Way Home"]
    },
    {
      "id": "sv25",
      "title": "The Way Home: Area Zero",
      "summary": "Descend into the Great Crater with your friends.",
      "areas": ["paldea:a_w23"],
      "levelCap": 67,
      "steps": [
        "Finish all three stories, then meet Arven, Nemona and Penny at the **Zero Gate**.",
        "Work down through the crater. At each of the **four research stations**, unlock one of the locks on the lab.",
        "Ancient **Paradox Pokémon** attack along the way. Your friends fight beside you.",
        "Enter the **Zero Lab** and battle the professor's AI, **AI Sada**.",
        "In the last battle, use **Koraidon**, and Terastallize when prompted."
      ],
      "tips": [
        "There is no Pokémon Center inside, but the research stations have beds that heal your party.",
        "Koraidon cannot be ridden during the story here, so plan for a walk.",
        "Sada's team is mostly part Fighting, Fairy, Dark or Ghost. Fairy moves cover Slither Wing and Roaring Moon."
      ],
      "bosses": [{"name": "AI Sada"}],
      "recommended": [
        {"species": "Corviknight", "why": "Steel and Flying type found in the crater that walls most of Sada's team."},
        {"species": "Flutter Mane", "why": "Ghost and Fairy Paradox Pokémon that appears inside the crater."}
      ],
      "unlocks": ["Post-game", "Koraidon in battle"]
    }
  ],
  "postgame": [
    {
      "id": "svp1",
      "title": "Gym rematches & Academy Ace Tournament",
      "summary": "Geeta asks you to inspect the Gyms, then Nemona sets up a tournament.",
      "areas": ["paldea:a_w01"],
      "levelCap": 72,
      "steps": [
        "Rematch all **eight Gym Leaders**. Their second teams are in the mid-60s and are marked on the map.",
        "Enter the **Academy Ace Tournament** in Mesagoza: four Single Battles in a row. The first run is always **Arven, Jacq, Dendra and Geeta**.",
        "Win it to open **6-star Tera Raid Battles**.",
        "Return to the bottom of Area Zero to catch a **second Koraidon** (Lv. 72)."
      ],
      "tips": [
        "Your party is healed between tournament rounds, but you cannot change Pokémon or moves.",
        "The five former Titans can be caught where you fought them, each with the Titan Mark."
      ],
      "bosses": [{"name": "Gym Leader Katy (rematch)"}, {"name": "Gym Leader Brassius (rematch)"}, {"name": "Gym Leader Iono (rematch)"}, {"name": "Gym Leader Kofu (rematch)"}, {"name": "Gym Leader Larry (rematch)"}, {"name": "Gym Leader Ryme (rematch)"}, {"name": "Gym Leader Tulip (rematch)"}, {"name": "Gym Leader Grusha (rematch)"}],
      "recommended": [
        {"species": "Koraidon", "why": "Powerful Fighting and Dragon type that brings its own sun."}
      ],
      "unlocks": ["6-star Tera Raids"]
    },
    {
      "id": "svp2",
      "title": "DLC: The Teal Mask",
      "summary": "A school trip to Kitakami. Available once the Treasure Hunt has started.",
      "areas": ["kitakami:a_su0101", "kitakami:a_su0102", "kitakami:a_su0103", "kitakami:a_su0104", "kitakami:a_su0105", "kitakami:a_su0106", "kitakami:a_su0107", "kitakami:a_su0108", "kitakami:a_su0109", "kitakami:a_su0110", "kitakami:a_su0111"],
      "levelCap": 38,
      "steps": [
        "Join the trip and walk to **Mossui Town**. Battle **Carmine**, then her brother **Kieran**, who becomes your partner.",
        "Photograph the first two **signposts** that tell the local legend, then battle Kieran outside the **Dreaded Den**.",
        "Battle Carmine back in town, then go to the **Festival of Masks** at **Kitakami Hall** and try Ogre Oustin'.",
        "Visit the last signpost in **Paradise Barrens** and battle Kieran.",
        "Climb to the **Crystal Pool** for the material that repairs the mask. A large **Milotic** appears.",
        "Battle Kieran at **Loyalty Plaza** to get the mask back.",
        "With Carmine, defeat the Titanic **Okidogi**, **Munkidori** and **Fezandipiti** to recover three more masks.",
        "Battle Kieran one last time at the Dreaded Den, then beat **Ogerpon** in all four masks and catch it."
      ],
      "tips": [
        "Levels depend on your progress. If you have finished The Way Home, trainers and bosses here start around Lv. 60.",
        "Each mask changes Ogerpon's second type, so be ready for Grass alone, Water, Fire and Rock.",
        "The Loyal Three are all part Poison: Okidogi is weak to Psychic, Flying and Ground, Munkidori to Ground, Ghost and Dark, and Fezandipiti to Steel, Ground and Psychic."
      ],
      "bosses": [{"name": "Carmine (first battle)"}, {"name": "Kieran (first battle)"}, {"name": "Kieran (second battle)"}, {"name": "Carmine (second battle)"}, {"name": "Kieran (third battle)"}, {"name": "Kieran (fourth battle)"}, {"name": "Titanic Okidogi"}, {"name": "Titanic Munkidori"}, {"name": "Titanic Fezandipiti"}, {"name": "Kieran (fifth battle)"}, {"name": "Carmine (third battle)"}],
      "recommended": [
        {"species": "Swinub", "why": "Found on Reveler's Road and becomes a strong Ice and Ground type."},
        {"species": "Ralts", "why": "Psychic and Fairy type that helps against the Loyal Three's partners."},
        {"species": "Gligar", "why": "Ground and Flying type from Paradise Barrens and Fellhorn Gorge."}
      ],
      "unlocks": ["Ogerpon", "Loyal Three"]
    },
    {
      "id": "svp3",
      "title": "DLC: The Indigo Disk",
      "summary": "Study at Blueberry Academy. Needs the main story and The Teal Mask.",
      "areas": ["blueberry:a_su0201", "blueberry:a_su0202", "blueberry:a_su0203", "blueberry:a_su0204"],
      "levelCap": 85,
      "steps": [
        "Accept the exchange invitation and travel to **Blueberry Academy**. Its **Terarium** holds four biomes.",
        "Battle **Carmine** at the **Central Plaza**, then join the **League Club**.",
        "Beat the BB League's Elite Four in any order: **Crispin** (Savanna), **Lacey** (Coastal), **Amarys** (Canyon) and **Drayton** (Polar). Each has an **Elite Trial** to pass first.",
        "Challenge the BB League Champion, **Kieran**.",
        "Go with Briar, Carmine and Kieran to the **Area Zero Underdepths**, below the Zero Lab.",
        "Face **Terapagos** and catch it at the end."
      ],
      "tips": [
        "Almost every battle here is a **Double Battle**, with full teams, good items and planned pairs.",
        "**Blueberry Quests** give BP, the school's currency. Do them as you explore.",
        "Protect, Fake Out and speed control win more battles here than raw power."
      ],
      "bosses": [{"name": "Carmine (Central Plaza)"}, {"name": "BB Elite Four Crispin"}, {"name": "BB Elite Four Lacey"}, {"name": "BB Elite Four Amarys"}, {"name": "BB Elite Four Drayton"}, {"name": "BB League Champion Kieran"}],
      "recommended": [
        {"species": "Duraludon", "why": "Steel and Dragon type from the Polar Biome that can evolve in this DLC."},
        {"species": "Rhyhorn", "why": "Ground and Rock type from the Savanna Biome for Crispin and Amarys."},
        {"species": "Alolan Vulpix", "why": "Polar Biome Pokémon that becomes an Ice and Fairy type for Drayton."}
      ],
      "unlocks": ["Terapagos", "Stellar Tera Type", "Blueberry Quests"]
    },
    {
      "id": "svp4",
      "title": "Snacksworth's Legendary treats",
      "summary": "Track down 25 Legendary Pokémon across Paldea.",
      "areas": ["paldea:a_w01"],
      "levelCap": 70,
      "steps": [
        "After The Indigo Disk, speak to **Snacksworth** at the entrance of Blueberry Academy.",
        "He gives one treat for every **10 solo** Blueberry Quests, and one for each **group** quest, up to 12.",
        "Go to the matching spot in Paldea and catch the Pokémon. All 25 are marked on the map as Legendary, with the kind of quest that unlocks each."
      ],
      "tips": [
        "Group quests unlock the ones that solo quests in Scarlet do not.",
        "They are all Lv. 70 except **Kubfu**, which is Lv. 30."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": ["25 Legendary Pokémon"]
    },
    {
      "id": "svp5",
      "title": "Epilogue: Mochi Mayhem",
      "summary": "Bring your friends to Kitakami. Needs both DLC stories and the Academy Ace Tournament.",
      "areas": ["kitakami:a_su0101"],
      "levelCap": 88,
      "steps": [
        "Get the **Mythical Pecha Berry** through Mystery Gift, then visit the Pokémon Center in **Mossui Town**.",
        "Meet Kieran with Nemona, Arven and Penny. The townspeople start acting strangely.",
        "Fight side by side with **Kieran** in several Multi Battles.",
        "Follow the small purple Pokémon to **Loyalty Plaza**, battle Nemona there, then catch **Pecharunt** (Lv. 88)."
      ],
      "tips": [
        "Pecharunt is Poison and Ghost: use Ground, Psychic, Ghost or Dark moves."
      ],
      "bosses": [],
      "recommended": [],
      "unlocks": ["Pecharunt"]
    }
  ]
};
