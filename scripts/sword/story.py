"""Hand-kept tables for Sword: story battles, gifts, services and legendary spots.

Trainer teams, items and positions come from the game files; this file only says which goes with which event
and adds a short note. Every place is (zone id, (x, y, z)).
"""

STARTERS = ["You chose Grookey", "You chose Scorbunny", "You chose Sobble"]  # order of Hop's A, B, C teams


def hop(stem, tail=""):
    return [f"{stem}{c}{tail}" for c in "ABC"]


def dlc(label):
    """DLC trainers have a second, stronger team for Champions."""
    return [label, label + "_2"]


# key, title, zone, position, category, sub, trainers (3 = Hop's teams, strings = trainer labels), note
BATTLES = [
    ("hop1", "Hop (first battle)", "t0101", (19657, 1480, 54478), "trainer", "Story", hop("RIVAL_01"), "First battle, in front of Hop's house in Postwick."),
    ("hop2", "Hop (Magnolia's house)", "r0201", (37462, -1894, 27750), "trainer", "Story", hop("RIVAL_02"), "Beside Professor Magnolia's house. Leon endorses you afterwards."),
    ("yell1", "Team Yell Grunt (Budew Drop Inn)", "c0101_i0201", (766, 200, 1399), "trainer", "Story", ["YELLM_01"], "In the Motostoke hotel lobby, the night before the opening ceremony."),
    ("yell2", "Team Yell Grunts (Budew Drop Inn)", "c0101_i0201", (828, 200, 1490), "trainer", "Story", ["YELLM_02", "YELLF_01"], "Double battle with Hop at your side."),
    ("hop3", "Hop (Motostoke)", "c0101", (20672, 500, 7597), "trainer", "Story", hop("RIVAL_C01"), "On the way out of Motostoke to Route 3."),
    ("bede1", "Bede (Galar Mine)", "d0201", (4239, 53, 3057), "trainer", "Story", ["SENIOR_02"], "Near the western exit of Galar Mine."),
    ("yell3", "Team Yell Grunt (Route 5)", "r0501", (24145, 0, 6863), "trainer", "Story", ["YELLM_R05_01"], "Beat both grunts here to receive the Rotom Bike."),
    ("yell4", "Team Yell Grunt (Route 5)", "r0501", (24082, 0, 7113), "trainer", "Story", ["YELLM_R05_02"], "Beat both grunts here to receive the Rotom Bike."),
    ("hop4", "Hop (Route 5)", "r0501", (31629, 0, 7035), "trainer", "Story", hop("RIVAL_03"), "On the bridge before Hulbury."),
    ("bede2", "Bede (Galar Mine No. 2)", "d0302", (7697, 0, 3123), "trainer", "Story", ["SENIOR_03"], "Near the entrance of Galar Mine No. 2."),
    ("yell5", "Team Yell Grunts (Galar Mine No. 2)", "d0302", (6965, 0, 7079), "trainer", "Story", ["YELL_MULTI01", "YELL_MULTI02"], "Double battle with Hop at your side."),
    ("marnie1", "Marnie (Budew Drop Inn)", "c0101_i0201", (1157, 200, 1650), "trainer", "Story", ["SISTER_03"], "In the Motostoke hotel, before the third Gym."),
    ("yell6", "Team Yell Grunt (Route 6)", "r0601", (29400, -104, 30150), "trainer", "Story", ["YELLM_R06_01"], "Blocks the way to Stow-on-Side."),
    ("yell7", "Team Yell Grunt (Route 6)", "r0601", (29250, -103, 29931), "trainer", "Story", ["YELLM_R06_02"], "Blocks the way to Stow-on-Side."),
    ("hop5", "Hop (Stow-on-Side)", "t0501", (19590, 1710, 24358), "trainer", "Story", hop("RIVAL_04"), "When you first arrive in Stow-on-Side."),
    ("bede3", "Bede (Stow-on-Side mural)", "t0501", (16894, 3735, 16263), "trainer", "Story", ["SENIOR_01"], "At the ancient mural, after the fourth Gym."),
    ("hop6", "Hop (Route 7)", "r0701", (5000, 0, 5500), "trainer", "Story", hop("RIVAL_05"), "On the bridge just outside Hammerlocke."),
    ("hop7", "Hop (Circhester)", "t0701", (6000, 750, 7100), "trainer", "Story", hop("RIVAL_T07"), "By the Hero's Bath, after the sixth Gym."),
    ("yell8", "Team Yell Grunt (Route 9)", "r0902", (10742, -785, 25350), "trainer", "Story", ["YELLR08_01"], "Afterwards your Rotom Bike can cross water."),
    ("yell9", "Team Yell Grunt (Spikemuth)", "t0801", (6331, 0, 2453), "trainer", "Story", ["YELLM_03"], "Part of the Spikemuth Gym mission."),
    ("yell10", "Team Yell Grunt (Spikemuth)", "t0801", (8747, 0, 2513), "trainer", "Story", ["YELLF_02"], "Part of the Spikemuth Gym mission."),
    ("yell11", "Team Yell Grunt (Spikemuth)", "t0801", (11475, 350, 2400), "trainer", "Story", ["YELLM_04"], "Part of the Spikemuth Gym mission."),
    ("yell12", "Team Yell Grunt (Spikemuth)", "t0801", (13625, 0, 2722), "trainer", "Story", ["YELLF_03"], "Part of the Spikemuth Gym mission."),
    ("yell13", "Team Yell Grunt (Spikemuth)", "t0801", (17904, 0, 2734), "trainer", "Story", ["WGYM07_01"], "Part of the Spikemuth Gym mission."),
    ("marnie2", "Marnie (Spikemuth)", "t0801", (4250, 0, 2900), "trainer", "Story", ["SISTER_01"], "Just inside Spikemuth."),
    ("eric", "League Staff Eric (Wyndon)", "c0301", (27733, 10, 6202), "trainer", "Story", ["STAFF_C03A", "STAFF_C03B", "STAFF_C03C"], "Holds the key to the Rose Tower monorail. He runs and changes disguise, so you fight him three times.", ["First battle", "Second battle", "Third battle"]),
    ("rose1", "Macro Cosmos (Rose Tower)", "c0301_i0201", (2505, 2, 4027), "trainer", "Story", ["STAFF_01"], "At the elevator of Rose Tower."),
    ("oleana", "Oleana (Rose Tower)", "c0301_i0210", (19942, 0, 11372), "gym", "Boss", ["SECRETARY_01"], "Top of Rose Tower. Her Garbodor Gigantamaxes."),
    ("cup1", "Marnie (Champion Cup semifinal)", "pl0102", (2062, 0, 2050), "gym", "Champion Cup", ["SISTER_02"], "Semifinals, first match."),
    ("cup2", "Hop (Champion Cup semifinal)", "pl0102", (1430, 0, 1892), "gym", "Champion Cup", hop("RIVAL_06"), "Semifinals, second match."),
    ("cup3", "Bede (Champion Cup finals)", "pl0101", (3055, 4, 4080), "gym", "Champion Cup", ["CC01"], "He storms the pitch before the finals begin."),
    ("cup4", "Nessa (Champion Cup finals)", "pl0101", (3900, 4, 4715), "gym", "Champion Cup", ["CC02N"], "Finals, first round."),
    ("cup5", "Bea (Champion Cup finals)", "pl0101", (2745, 4, 3970), "gym", "Champion Cup", ["CC03NA"], "Finals, second round. Allister takes this place in Shield."),
    ("cup6", "Raihan (Champion Cup finals)", "pl0102", (2081, 0, 2386), "gym", "Champion Cup", ["CC04N"], "Finals, last round."),
    ("rose2", "Chairman Rose", "d0601", (4722, -407, 9141), "gym", "Boss", ["ROSE_01"], "Under Hammerlocke Stadium, in the Energy Plant."),
    ("leon", "Champion Leon", "pl0101", (3620, 4, 4240), "gym", "Champion", ["CHAMPION_01", "CHAMPION_02", "CHAMPION_03"], "The championship match. He has the starter that beats yours, and his Charizard Gigantamaxes."),
    ("hop8", "Hop (Slumbering Weald)", "d0102", (2850, 40, 3567), "trainer", "Post-game", hop("RIVAL_AC01"), "First battle after the credits."),
    ("sordward1", "Sordward", "d0102", (3069, 70, 3205), "trainer", "Post-game", ["SWORD_AC01"], "Slumbering Weald altar. You fight Sordward in Sword."),
    ("sordward2", "Sordward and Shielbert", "t0201_i0101", (1180, 0, 1710), "trainer", "Post-game", ["SWORD_ACW", "SHIELD_ACW"], "Double battle in the Wedgehurst research lab, with Hop at your side."),
    ("bede4", "Bede (Ballonlea Stadium)", "t0601_g0101", (2383, 1, 2096), "trainer", "Post-game", ["SENIOR_AC"], "Gym Leader Bede, during the Dynamax rampage."),
    ("sordward3", "Sordward (Energy Plant)", "d0601", (4618, -407, 9256), "trainer", "Post-game", ["SWORD_AC02"], "Energy Plant under Hammerlocke Stadium."),
    ("hop9", "Hop (last battle)", "d0102", (2993, 70, 3192), "trainer", "Post-game", ["RIVAL_AC02AK", "RIVAL_AC02BK", "RIVAL_AC02CK"], "Slumbering Weald altar, after you catch Zacian."),
    ("klara1", "Klara (first battle)", "wr0201", (62580, 900, 91040), "trainer", "Isle of Armor", dlc("POISON_01"), "Outside Armor Station."),
    ("klara2", "Klara (Warm-Up Tunnel)", "wr0210", (91450, 97, 37940), "trainer", "Isle of Armor", dlc("POISON_02"), "By the Max Mushrooms, during the second trial."),
    ("klara3", "Klara (third trial)", "wr0201_i0110", (20000, -10, 24500), "gym", "Isle of Armor", dlc("POISON_03"), "Dojo battle court. She lays Toxic Spikes on your side first."),
    ("mustard1", "Mustard (first battle)", "wr0201_i0110", (20000, -10, 24400), "trainer", "Isle of Armor", dlc("MASTER1_01"), "Welcome battle on the dojo court."),
    ("mustard2", "Mustard (Tower of Darkness)", "wr0201_i0205", (895, 0, 860), "gym", "Isle of Armor", ["MASTER2_01", "MASTER2_01_2"], "Top floor. Only Kubfu may fight. Winning evolves it into Single Strike Urshifu."),
    ("mustard3", "Mustard (Tower of Waters)", "wr0201_i0305", (895, 0, 860), "gym", "Isle of Armor", ["MASTER2_02", "MASTER2_02_2"], "Top floor. Only Kubfu may fight. Winning evolves it into Rapid Strike Urshifu."),
    ("mustard4", "Mustard (final battle)", "wr0201_i0110", (20000, -10, 24600), "gym", "Isle of Armor", ["MASTER2_03", "MASTER2_04"], "After Honeycalm Island. His Urshifu copies the style you did not choose.", ["Team 1", "Team 2"]),
    ("peony", "Peony", "wr0301", (17040, 7857, 53260), "trainer", "Crown Tundra", ["ADVENTURERM_01"], "Outside Crown Tundra Station."),
    ("honey", "Honey", "wr0201_i0101", (2617, 2, 1528), "gym", "Isle of Armor", ["WIFE_01", "WIFE_03"], "Side battle once the dojo is fully upgraded with Watts.", ["Team 1", "Team 2"]),
    ("morimoto", "GAME FREAK's Morimoto", "t0701_i0812", (1792, 0, 2477), "gym", "Post-game", ["GF_01"], "Hotel Ionia, Circhester. Double battle, once a day after you become Champion. Your first win earns the Oval Charm."),
    ("focus", "Black Belt Brian (Mr. Focus)", "c0201_i0301", (715, 0, 1133), "trainer", "Side battle", ["KARATE_EV01"], "Win for a Focus Sash."),
    ("evio", "Pokémon Breeder Elena", "t0601_i0201", (1703, 2, 1235), "trainer", "Side battle", ["BREEDERF_EV01"], "Win for an Eviolite."),
    ("rotom", "League Staff Isaac", "c0301_i1001", (1024, 2, 754), "trainer", "Side battle", ["STAFF_EV01"], "Beat all his Rotom for the Rotom Catalog."),
    ("marnie3", "Gym Leader Marnie", "t0801", (3609, 0, 2623), "trainer", "Post-game", ["SISTER_EV01"], "Exhibition match in Spikemuth, once a day after you become Champion."),
    ("cafe1", "Café Master Dwight", "c0101_i0301", (983, 2, 822), "trainer", "Battle Café", ["BF_01A", "BF_01B"], "One battle a day at the Battle Café. Win for a sweet.", ["Early team", "Later team"]),
    ("cafe2", "Café Master Bernard", "c0201_i0201", (983, 2, 822), "trainer", "Battle Café", ["BF_02"], "One double battle a day at the Battle Café. Win for a sweet."),
    ("cafe3", "Café Master Richard", "c0301_i1201", (983, 2, 822), "trainer", "Battle Café", ["BF_03"], "One double battle a day at the Battle Café. Win for a sweet."),
]

# Several trainers fought at one spot: key, title, zone, position, sub, [(tab, trainer label)], note
SETS = [
    ("gym3", "Gym mission trainers", "c0101_g0102", (1800, 0, 2103), "Gym Trainer", [("Darren", "GYM03_A"), ("Chaka", "GYM03_B"), ("Elle", "GYM03_C")],
     "They join your wild battles in Kabu's Gym mission and try to beat you to the catch."),
    ("gym5", "Ballonlea Gym trainers", "t0601_g0104", (3278, 0, 868), "Gym Trainer", [("Annette", "GYM05F_01"), ("Teresa", "GYM05F_02"), ("Theodora", "GYM05F_03")],
     "Each asks a quiz question mid-battle. Right answers raise your Pokémon's stats, wrong ones lower them. Answers: Poison or Steel, Annette, omelets."),
    ("gym8", "Hammerlocke Gym trainers", "c0201_g0102", (1120, 0, 730), "Gym Trainer", [("Sebastian", "GYM08_01"), ("Camilla", "GYM08_02"), ("Aria", "GYM08_03")],
     "Three double battles, each built around its own weather."),
    ("rosetower", "Macro Cosmos (Rose Tower elevator)", "c0301_i0201", None, "Story",
     [("Mateo", "STAFF_02"), ("Jane", "STAFF_05"), ("Kevin", "STAFF_03"), ("Carla", "STAFF_06"), ("Adalyn", "STAFF_04"), ("Justin", "STAFF_07")],
     "Double battles on the elevator ride, with Hop at your side. They come in pairs: Mateo and Jane, Kevin and Carla, Adalyn and Justin."),
    ("dark", "Master Dojo students (Tower of Darkness)", "wr0201_i0201", None, "Isle of Armor",
     [("1F", "ILANDM1_01"), ("2F", "ILANDF1_02"), ("3F", "ILANDM1_03"), ("4F", "ILANDF1_04")], "One per floor. Only Kubfu may fight."),
    ("water", "Master Dojo students (Tower of Waters)", "wr0201_i0301", None, "Isle of Armor",
     [("1F", "ILANDF1_01"), ("2F", "ILANDM1_02"), ("3F", "ILANDF1_03"), ("4F", "ILANDM1_04")], "One per floor. Only Kubfu may fight."),
    ("rematch", "Champion Tournament", "pl0101", (3400, 4, 4400), "Post-game",
     [("Milo", "GYM01L_TN"), ("Nessa", "GYM02L_TN"), ("Kabu", "GYM03L_TN"), ("Bea", "GYM04LA_TN"), ("Allister", "GYM04LB_TN"), ("Gordie", "GYM06LA_TN"),
      ("Melony", "GYM06LB_TN"), ("Piers", "GYM07L_TN"), ("Raihan", "GYM08L_TN"), ("Marnie", "SISTER_TN"), ("Bede", "SENIOR_TN"),
      ("Hop (you chose Grookey)", "RIVAL_TNAK"), ("Hop (you chose Scorbunny)", "RIVAL_TNBK"), ("Hop (you chose Sobble)", "RIVAL_TNCK")],
     "Repeatable tournament at Wyndon Stadium after the story. Opponents are drawn from this pool."),
]

# Gym Leaders: label, title, lobby zone, badge, TM item id, note
GYMS = [
    ("GYM01L_01", "Gym Leader Milo", "t0301_g0101", "Grass Badge", 337, "Turffield Stadium, Grass type. Herd the Wooloo into the pen to reach him."),
    ("GYM02L_01", "Gym Leader Nessa", "t0401_g0101", "Water Badge", 363, "Hulbury Stadium, Water type. Switch the colored water jets off to reach her."),
    ("GYM03L_01", "Gym Leader Kabu", "c0101_g0201", "Fire Badge", 365, "Motostoke Stadium, Fire type. Beat or catch wild Pokémon for five points to reach him."),
    ("GYM04LA_01", "Gym Leader Bea", "t0501_g0101", "Fighting Badge", 369, "Stow-on-Side Stadium, Fighting type. Allister runs this Gym in Shield."),
    ("GYM05L_01", "Gym Leader Opal", "t0601_g0101", "Fairy Badge", 414, "Ballonlea Stadium, Fairy type. Her quiz raises or lowers your Pokémon's stats during the battle."),
    ("GYM06LA_01", "Gym Leader Gordie", "t0701_g0101", "Rock Badge", 375, "Circhester Stadium, Rock type. Melony runs this Gym in Shield."),
    ("GYM07L_01", "Gym Leader Piers", "t0801", "Dark Badge", 412, "End of Spikemuth, Dark type. No Dynamax on either side."),
    ("GYM08L_01", "Gym Leader Raihan", "c0201_g0201", "Dragon Badge", 693, "Hammerlocke Stadium, Dragon type. A double battle. Beat his three trainers in the vault first."),
]
PIERS_AT = (22194, 75, 2170)

# event script -> title, sub, item id (or None), count, note. One marker per character that runs the script.
GIFTS = {
    "sub_event_001": ("Artist in costume", "Gift", 405, 1, "Show her the outfits she asks for to earn TM78."),
    "sub_event_003": ("Turffield treasure hunt", "Gift", 268, 1, "Read the standing stones, following Grass and then whatever Grass is strong against. The last spot hides an Expert Belt."),
    "sub_event_004": ("Backpacker", "Gift", 63, 5, "Gives five Poké Dolls."),
    "sub_event_006": ("Type quiz", "Gift", 1105, 2, "Answer every question correctly for two Fossilized Birds."),
    "sub_event_009": ("Professor Magnolia", "Gift", 1, 1, "Gives a Master Ball after you become Champion."),
    "sub_event_016": ("Soothe Bell girl", "Gift", 218, 1, "Gives a Soothe Bell."),
    "sub_event_017": ("Vintage TR fan", "Gift", 1143, 1, "Gives TR13."),
    "sub_event_018": ("Weather enthusiast", "Gift", 1123, 1, "Listen to his weather talks for a Heat Rock, Damp Rock, Smooth Rock and Icy Rock, then Utility Umbrella."),
    "sub_event_019": ("Flying Taxi driver", "Gift", 333, 1, "Gives TM06."),
    "sub_event_020": ("Screech hiker", "Gift", 343, 1, "Gives TM16."),
    "sub_event_021": ("Detective Howses", "Gift", 265, 1, "Help him find who ate the Berries for a Wide Lens."),
    "sub_event_022": ("Hi-tech Earbuds man", "Gift", 1255, 1, "Gives Hi-tech Earbuds, which add separate volume settings."),
    "sub_event_023": ("Musician", "Gift", 374, 1, "Gives TM47."),
    "sub_event_024": ("Secret beach couple", "Gift", 372, 1, "Gives TM45. You need the water-ready Rotom Bike to get here."),
    "sub_event_026": ("Ball Guy", "Gift", 4, 1, "Gives a Poké Ball the first time you talk to him."),
    "sub_event_027": ("Star Piece man", "Gift", 91, 1, "Gives a Star Piece."),
    "sub_event_029": ("Old lady", "Gift", 404, 1, "Gives TM77 after the fourth Gym. Revenge in Shield."),
    "sub_event_030": ("Man in the southern house", "Gift", 354, 1, "Gives TM27 after the sixth Gym. Rock Tomb in Shield."),
    "sub_event_034": ("Boy looking for an Applin", "Gift", 1117, 1, "Bring him an Applin. He gives you a Tart Apple and a Sweet Apple."),
    "sub_event_042": ("Missing Minccino", "Gift", 1118, 1, "Find the boy's Minccino by whistling near the canal for a Throat Spray."),
    "sub_event_046": ("Oleana's old helper", "League Card", None, 1, "Gives Rose's League Card after the story."),
}

# one marker for a script with several placed objects: which object to use
GIFT_SPOT = {"sub_event_003": "t0301_SUB_003", "sub_event_021": "t0701_i0912_OLD_M", "sub_event_042": "c0101_INFANT_M_1",
             "sub_event_034": "c0201_SUB_034_CHILDREN_M"}

BALL_GUY = {"t0301_g0101": 497, "t0401_g0101": 494, "c0201_g0201": 493, "t0501_g0101": 495, "t0601_g0101": 496,
            "t0701_g0101": 498, "pl0101": 576}

# Pokemon handed to you: event script, zone or None, position or None, title, species, level, sub, note
POKEMON_GIFTS = [
    ("t0101", (22820, 878, 52775), "Grookey, Scorbunny or Sobble", "Grookey", 5, "Leon lets you choose one at the start. Hop takes the one yours beats."),
    ("r0501_i0101", (948, 2, 560), "Toxel", "Toxel", 1, "From the Nursery breeder on Route 5, along with five Exp. Candies XS."),
    ("bt0101", (1358, 2, 4568), "Type: Null", "Type: Null", 50, "At the Battle Tower once you are Champion. All its memory discs come with it."),
    ("wr0101_s0101", (347, 0, 639), "Pikachu", "Pikachu", 10, "Gigantamax Factor. For players with Let's Go, Pikachu! save data on the console."),
    ("wr0101_s0101", (392, 0, 548), "Eevee", "Eevee", 10, "Gigantamax Factor. For players with Let's Go, Eevee! save data on the console."),
    ("t0101_i0202", None, "Charmander", "Charmander", 5, "Gigantamax Factor. Pick up the Poké Ball in Leon's room after you become Champion."),
    ("wr0201_i0101", (1726, -60, 1096), "Bulbasaur or Squirtle", "Bulbasaur", 5, "Honey's gift after the first trial. Both have the Gigantamax Factor."),
    ("wr0201_i0101", (3500, 2, 1800), "Porygon", "Porygon", 25, "From Hyde in the Master Dojo."),
    ("wr0201_i0110", (20000, -10, 24300), "Kubfu", "Kubfu", 10, "Mustard's secret armor, after the third trial."),
    ("wr0301_i0401", (940, 2, 1071), "Cosmog", "Cosmog", 5, "From the old lady in Freezington, once you have caught Glastrier or Spectrier."),
    ("d0901", (1548, 0, 689), "Poipole", "Poipole", 20, "From a scientist in the Max Lair, after you catch enough Ultra Beasts there."),
]

DIGLETT_REWARDS = ("Alolan Diglett owner", "Diglett quest", "Find the Alolan Diglett hidden on the Isle of Armor. Rewards: Meowth (5), Slowpoke (10), "
                   "Vulpix (20), Sandshrew (30), Raichu (40), Marowak (50), Exeggutor (75), then Rowlet, Litten or Popplio to match your first partner's type (100), and Diglett (all 151).")

# tutors and services: event script -> title, sub, moves or None, cost, note
SERVICES = {
    "waza_oshie_gattai": ("Pledge move tutor", "Move tutor", ["Grass Pledge", "Fire Pledge", "Water Pledge"], "Free", "Teaches the pledge moves to starters and their evolutions."),
    "waza_oshie_ryuuseigun": ("Draco Meteor tutor", "Move tutor", ["Draco Meteor"], "Free", "For Dragon-type Pokémon with high friendship."),
    "waza_oshie_kyuukyoku": ("Ultimate move tutor", "Move tutor", ["Frenzy Plant", "Blast Burn", "Hydro Cannon"], "Free", "For fully evolved starters with high friendship."),
    "waza_oshie_special": ("Steel Beam tutor", "Move tutor", ["Steel Beam"], "Free", "For Steel-type Pokémon, after you become Champion."),
    "azukariya": ("Pokémon Nursery", "Nursery", None, None, "Leave two Pokémon here to find Eggs."),
    "horidashioyaji": ("Digging Duo", "Service", None, "500 W a dig", "Dig up fossils, evolution stones and other finds."),
    "hyper_training": ("Hyper Training", "Service", None, "Bottle Caps", "Hyper Trains Level 100 Pokémon after you become Champion."),
    "effort_power_check": ("Base point checker", "Service", None, None, "Tells you whether a Pokémon's base points are maxed out."),
    "nakayoshi_check": ("Friendship checker", "Service", None, None, "Tells you how friendly a Pokémon is."),
    "hair_salon": ("Hair Salon", "Service", None, None, "Change hairstyle, colour and makeup."),
    "campking": ("Camping King", "Service", None, None, "Rates the curry you cook."),
    "comp_director": ("GAME FREAK director", "Service", None, None, "Rewards a complete Pokédex: Catching Charm, then Shiny Charm."),
    "battle_tower": ("Battle Tower", "Service", None, None, "Single and double battles for BP after you become Champion."),
    "rigel1_sub_event_006": ("Honey's Watt donations", "Service", None, "Watts", "Donate Watts to upgrade the dojo. Honey battles you when it is done."),
    "rigel1_sub_event_007": ("Cram-o-matic", "Service", None, "4 items", "Turns four items into one. Apricorns make Poké Balls."),
    "rigel1_sub_event_009": ("Digging Pa", "Service", None, "Armorite Ore", "Trades Armorite Ore for Watts."),
    "rigel1_sub_event_010": ("Digging Ma", "Service", None, None, "Take one Armorite Ore, or gamble it for more. Moves around the island, so she is only at one of these spots each day."),
    "rigel1_sub_event_018": ("Base point reset", "Service", None, "Armorite Ore", "Clears all base points of one Pokémon."),
    "rigel1_sub_event_021": ("Galarica Cuff weaver", "Service", None, "8 Galarica Twigs", "Weaves a Galarica Cuff, which evolves Galarian Slowpoke into Slowbro."),
    "rigel2_sub_event_015": ("Galarica Wreath weaver", "Service", None, "15 Galarica Twigs", "Weaves a Galarica Wreath, which evolves Galarian Slowpoke into Slowking."),
    "rigel1_sub_event_012": ("Bike customizer", "Service", None, None, "Repaints your Rotom Bike once it can cross water."),
}
SERVICE_ONE = {"horidashioyaji", "rigel1_sub_event_007", "rigel1_sub_event_006"}  # several objects, one marker
ARMOR_TUTOR = ("rigel1_sub_event_005", "Armorite Ore tutor", "5 Armorite Ore")

# Legendary and one-off Pokemon started by a script: key, zone, position, title, species, level, note
LEGENDS = [
    ("eternatus", "d0602", (8000, 0, 9200), "Eternatus", "Eternatus", 60, "Top of the Energy Plant tower. You catch it at the end of the story."),
    ("zacian", "d0602", (8345, 0, 9600), "Zacian", "Zacian", 70, "End of the Sordward and Shielbert story. Zamazenta in Shield."),
    ("slowpoke", "t0201_s0101", (720, 0, 830), "Galarian Slowpoke", "Galarian Slowpoke", 12, "Outside Wedgehurst Station. Opens the way to the Isle of Armor."),
    ("calyrex", "d0701", (8002, 0, 10400), "Calyrex", "Calyrex", 80, "Crown Shrine, after it reunites with its steed."),
    ("steed", "d0701", (8002, 0, 9800), "Glastrier or Spectrier", "Glastrier", 75, "Iceroot Carrot for Glastrier, Shaderoot Carrot for Spectrier. You can only have one."),
    ("regirock", "d0801", None, "Regirock", "Regirock", 70, "Rock Peak Ruins. The door opens with an Everstone on your lead Pokémon."),
    ("regice", "d0802", None, "Regice", "Regice", 70, "Iceberg Ruins. The door opens while Cryogonal walks with you."),
    ("registeel", "d0803", None, "Registeel", "Registeel", 70, "Iron Ruins. Whistle at the door."),
    ("regi2", "d0811", None, "Regieleki or Regidrago", "Regieleki", 70, "Split-Decision Ruins, after the three giants. The floor pattern decides which you get, and you can only have one."),
    ("regigigas", "wr0304", (59823, 4150, 72460), "Regigigas", "Regigigas", 100, "Raid den in Giant's Bed. Bring Regirock, Regice, Registeel, and Regieleki or Regidrago in your party."),
    ("vespiquen", "wr0231", (56085, 245, 27818), "Vespiquen", "Vespiquen", 80, "Max Raid Battle on Honeycalm Island for Mustard's Max Honey."),
    ("greedent", "wr0323", (54930, 1617, 105940), "Greedent", "Greedent", 90, "Shake the Dyna Tree. Max Raid Battle."),
    ("birds", "wr0323", (54614, 1657, 106025), "Galarian Articuno, Zapdos and Moltres", "Galarian Articuno", 70, "They fight at the Dyna Tree, then each flies off to roam."),
]
LEGENDARY = {"Galarian Zapdos", "Galarian Moltres", "Galarian Articuno", "Virizion", "Cobalion", "Terrakion", "Keldeo", "Spiritomb"}
STATIC_NOTE = {
    "Galarian Zapdos": "Roams the Wild Area at high speed after the Dyna Tree meeting. Keep up with it on your bike.",
    "Galarian Moltres": "Circles the Isle of Armor after the Dyna Tree meeting. Whistle to call it down.",
    "Galarian Articuno": "Roams the Crown Tundra after the Dyna Tree meeting. It splits into three copies: the real one's tail swirls out of step.",
    "Cobalion": "Shows up once you have found 50 of its footprints and Sonia has worked out where it lives.",
    "Terrakion": "Shows up once you have found 50 of its footprints and Sonia has worked out where it lives.",
    "Virizion": "Shows up once you have found 50 of its footprints and Sonia has worked out where it lives.",
    "Keldeo": "Show Sonia the three Swords of Justice, then cook curry on this island with all three in your party.",
    "Spiritomb": "Read the tombstone, talk to 32 different players online in the Crown Tundra, read it again, then leave and come back.",
}

# in-game trades, matched to the game's list by the Pokemon you receive: zone, position, nickname, nature, trainer
TRADES = [
    ("Bunnelby", "Skwovet", "c0101_pc0101", (1590, 2, 1138), "Cheekers", "Haley"),
    ("Galarian Meowth", "Meowth", "t0301_g0101", (2213, 0, 2584), "Cash", "Mattia"),
    ("Minccino", "Cottonee", "t0401", (6679, -280, 12285), "Candyfloss", "Grazia"),
    ("Toxel", "Togepi", "c0201", (7116, 5, 10446), "Snips", "Holly"),
    ("Maractus", "Hatenna", "t0501", (19132, 2446, 24210), "Fringe", "Romeo"),
    ("Galarian Yamask", "Yamask", "t0601_g0101", (1557, 0, 2063), "Masky", "Eve"),
    ("Vanillish", "Throh", "t0701", (7026, 1, 13822), "Reddos", "Grimm"),
    ("Obstagoon", "Mr. Mime", "t0801", (20114, 0, 1850), "Mymo", "Edmund"),
    ("Frosmoth", "Duraludon", "c0301_i0801", (1314, 2, 753), "Linear", "Kapoor"),
]
SHIELD_ONLY_REGINA = {"Ponyta", "Corsola"}

# shops: zone, position (None = shop clerk of a Pokemon Center), title, inventory name, currency, note
SHOPS = [
    ("t0201", (23324, -26, 39254), "Berry Grocer", "Wedgehurst [Berry Shop]", "money", ""),
    ("t0401", (7990, -298, 11755), "Herb Shop", "Hulbury [Herb Shop]", "money", ""),
    ("t0401", (7318, -298, 11658), "Incense Shop", "Hulbury [Incense Shop]", "money", ""),
    ("bt0101", (3812, 2, 4796), "Battle Tower TM clerk", "Battle Tower [TMs]", "money", ""),
    ("bt0101", (1525, 0, 4060), "Battle Tower BP shop (battle items)", "Battle Tower [Battle Items]", "bp", ""),
    ("bt0101", (1663, 0, 3920), "Battle Tower BP shop (mints)", "Battle Tower [Nature Mints]", "bp", ""),
    ("c0201_pc0201", (1604, 2, 1130), "Hammerlocke BP shop", "Hammerlocke [South, BP Shop]", "bp", ""),
    ("wr0201", (73117, 1086, 78663), "Berry shop", "Fields of Honor [Berry Shop]", "money", ""),
    ("wr0302", (30077, 6672, 61002), "Peddler", "Freezington [Peddler]", "money", ""),
    ("d0901", (2294, 0, 1011), "Dynite Ore trader", "Max Lair [Dynite Ore Trader]", "dynite", ""),
]
PC_CLERKS = {
    "c0101_pc0101": "Motostoke [Lower Tier, Miscellaneous]", "c0101_pc0201": "Motostoke [Upper Tier, TMs]",
    "c0201_pc0201": "Hammerlocke [South, Miscellaneous]", "c0201_pc0101": "Hammerlocke [West, TMs]",
    "c0201_pc0301": "Hammerlocke [East, TMs]", "c0301_pc0201": "Wyndon [North, TMs]", "c0301_pc0101": "cbd67b69d8735701",
}
STATIONS = {"c0101_s0101": "Motostoke Station", "c0201_s0101": "Hammerlocke Station", "c0301_s0101": "Wyndon Station",
            "t0201_s0101": "Wedgehurst Station", "t0401_s0101": "Hulbury Station", "wr0101_s0101": "Wild Area Station",
            "r1001_s0101": "White Hill Station", "wr0201_s0101": "Armor Station", "wr0301_s0101": "Crown Tundra Station"}

# names for places the zone table leaves blank or repeats
ZONE_NAMES = {
    "loaddoor_c0101": "Motostoke", "wr01onload": "East Lake Axewell", "wr02onload": "Fields of Honor", "wr03onload": "Slippery Slope",
    "r0202": "Route 2 (Lakeside)", "d0103": "Slumbering Weald (Inner)", "d0102": "Slumbering Weald (Altar)",
    "a_1106": "Wyndon (Rose Tower)", "c0306": "Wyndon (Rose Tower)", "bt0101": "Battle Tower",
    "t0301_g0102": "Turffield Stadium", "t0401_g0102": "Hulbury Stadium", "c0101_g0102": "Motostoke Stadium",
    "t0501_g0102": "Stow-on-Side Stadium", "t0601_g0104": "Ballonlea Stadium", "t0701_g0102": "Circhester Stadium",
    "r0903": "Outer Spikemuth", "wr0307_camlimit": "Tunnel to the Top", "c0102": "Motostoke", "r1003": "Route 10",
    "c0201_g0102": "Hammerlocke Stadium Vault", "c0301_i0201": "Rose Tower", "pl0101": "Wyndon Stadium",
    "wr0201_i0101": "Master Dojo", "d0601": "Energy Plant",
    **{f"wr0201_i020{n}": f"Tower of Darkness ({n}F)" for n in range(1, 6)}, **{f"wr0201_i030{n}": f"Tower of Waters ({n}F)" for n in range(1, 6)}, "d0602": "Energy Plant", "d0701": "Crown Shrine",
}
