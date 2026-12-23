#!/usr/bin/env python3
"""Writes assets/data/sword/guide.js: the walkthrough, in the order of Bulbapedia's Sword and Shield walkthrough.

Checks every area, boss, bold TM and recommended Pokemon against map.js and dex.js.
"""

import json
import re

from gfdata import ROOT

DATA = ROOT / "assets/data/sword"


def ch(cid, title, summary, areas, cap, steps, tips=(), bosses=(), rec=(), unlocks=()):
    return dict(id=cid, title=title, summary=summary, areas=areas.split(), levelCap=cap, steps=list(steps), tips=list(tips),
                bosses=[dict(name=b) for b in bosses], recommended=[dict(species=s, why=w) for s, w in rec], unlocks=list(unlocks))


ISLE = "Isle of Armor (DLC): "
MAIN = [
    ch("sw01", "Postwick, Route 1 and the Slumbering Weald", "Pick your first partner, beat Hop and get lost in the fog.",
       "t0101 r0101 t0201 d0101", 8, [
           "Grab your bag at home and follow **Hop** next door, then take the straight path over **Route 1** to **Wedgehurst** to meet Leon.",
           "Back in Postwick, choose **Grookey**, **Scorbunny** or **Sobble**. Hop takes the one yours beats.",
           "Battle **Hop** in front of his house.",
           "Chase the runaway Wooloo into the **Slumbering Weald**. Follow the path to the end; the battle in the fog cannot be won or lost.",
           "Leave town for Route 1 with your five **Poké Balls**."],
       ["Sobble has an easy time with the first Fire Gym, Grookey with the Water Gym and Scorbunny with the Grass Gym. All three can finish the game."],
       ["Hop (first battle)"], [("Rookidee", "Route 1. Becomes **Corviknight**, one of the sturdiest team members in Galar."),
                                ("Blipbug", "Route 1. Becomes **Orbeetle** early, which is a big help in the first half of the game.")], ["First partner"]),
    ch("sw02", "Wedgehurst, Route 2 and Magnolia's house", "Get your Pokédex and earn Leon's endorsement.",
       "r0101 t0201 r0201 r0202", 10, [
           "Take the grass path through **Route 1** to Wedgehurst and meet Leon.",
           "Sonia in the **Pokémon Research Lab** gives you the **Pokédex**.",
           "On **Route 2**, Leon shows how to catch Pokémon and gives you 20 **Poké Balls**.",
           "Go northeast to **Professor Magnolia's house** by the lake and battle **Hop** outside.",
           "Collect the **Endorsement** and the **Dynamax Band**, then go back to **Wedgehurst Station**. Your mum hands you the **Camping Gear** before you board."],
       ["The Berry Grocer in Wedgehurst sells simple healing Berries."],
       ["Hop (Magnolia's house)"], [("Yamper", "Route 2. A fast Electric type that is strong right through the early Gyms."),
                                    ("Chewtle", "Route 2. **Drednaw** hits very hard for a Pokémon you can have this early.")], ["Pokédex", "Dynamax Band", "Camping Gear"]),
    ch("sw03", "Wild Area (south)", "Your train stops early, so cross the Wild Area on foot.",
       "wr0101 wr0102 wr0103 wr0104 wr0105 wr0106 wr0107 wr0108 wr0109 wr0110", 13, [
           "At the **Wild Area Station**, the backpacker gives you five **Poké Dolls**. Players with Let's Go save data get a Pikachu or Eevee here.",
           "Step outside. Sonia gives you the **Pokémon Box Link**, so you can reach your boxes from anywhere.",
           "Go north through **Rolling Fields** and **East Lake Axewell** to the big gate of **Motostoke**.",
           "Pick up Watts from glowing dens and join one-star **Max Raid Battles** on the way."],
       ["Before your first Badge you can only catch Pokémon up to Lv. 20. Run from the big ones.",
        "Wild Pokémon change with the weather and most items come back every day, so visit often."],
       [], [("Tyrogue", "Rolling Fields. Evolves at Lv. 20 into Hitmonlee, Hitmonchan or Hitmontop."),
            ("Gastly", "Watchtower Ruins. **Haunter** is a very strong special attacker early on.")], ["Pokémon Box Link", "Max Raid Battles"]),
    ch("sw04", "Motostoke", "Sign up for the Gym Challenge and meet Team Yell.",
       "c0101", 14, [
           "Meet Sonia in the lower **Pokémon Center** for a tour of the Rotomi.",
           "Take the lift to the upper tier. Leon gives you an item that powers up your partner's type.",
           "Register at **Motostoke Stadium**, then head west to the **Budew Drop Inn**.",
           "Beat the **Team Yell Grunts** in the lobby. Hop joins you for the last battle. Then rest for the night.",
           "Watch the opening ceremony the next morning. You can now use the **Flying Taxi**.",
           "Go west towards Route 3 and battle **Hop** at the edge of town."],
       ["The lower Pokémon Center has a trade: your Bunnelby for a Skwovet.", "Win the Battle Café fight once a day for a sweet."],
       ["Team Yell Grunts (Budew Drop Inn)", "Hop (Motostoke)"], [], ["Flying Taxi"]),
    ch("swi1", ISLE + "arrival", "Optional. You can start the first DLC now.",
       "wr0201 wr0201_i0101", 16, [
           "With the Expansion Pass, go to **Wedgehurst Station** and catch the **Galarian Slowpoke** that holds up the trains.",
           "Take the train to **Armor Station** and battle **Klara** outside.",
           "Walk to the **Master Dojo** in the Fields of Honor and battle **Mustard** on the court behind it.",
           "Talk to the Diglett owner near the station. He wants his **Alolan Diglett** back and pays in Alolan Pokémon."],
       ["Every hidden Diglett is on the map. Look for three hairs poking out of the ground."],
       ["Klara (first battle)", "Mustard (first battle)"], [("Alolan Meowth", "Your prize for the first five Diglett.")], ["Isle of Armor"]),
    ch("sw05", "Route 3, Galar Mine and Route 4", "The road west to the first Gym.",
       "r0301 d0201 r0401", 18, [
           "Follow **Route 3** west. Sonia gives you the **Escape Rope**, which never runs out.",
           "Pass the camp and enter **Galar Mine**. Follow the rails north; side tunnels hold TMs.",
           "Battle **Bede** just before the exit.",
           "Cross **Route 4** to Turffield. The wheat fields are full of optional trainers and items."],
       ["The girl at the Route 3 camp gives you a Cheri Berry."],
       ["Bede (Galar Mine)"], [("Rolycoly", "Galar Mine. **Coalossal** beats Grass, Fire, Ice and Bug types."),
                               ("Vulpix", "Route 3. A good answer to the Grass Gym.")], ["Escape Rope"]),
    ch("swi2", ISLE + "trials 1 and 2", "Optional. Chase three fast Slowpoke and hunt for mushrooms.",
       "wr0202 wr0203 wr0209 wr0210", 20, [
           "First trial: catch up with the three speedy **Galarian Slowpoke** in the **Soothing Wetlands**.",
           "Honey lets you pick **Bulbasaur** or **Squirtle** as a reward. Both can Gigantamax once fully evolved.",
           "Second trial: go through the **Forest of Focus** to the **Warm-Up Tunnel** in the Training Lowlands.",
           "Beat **Klara** beside the **Max Mushrooms**, pick three and return to the dojo."],
       ["The Slowpoke turn slowly. Cut across their circle instead of following behind.",
        "The Armorite Ore tutor in the dojo opens after the first trial."],
       ["Klara (Warm-Up Tunnel)"], [("Bulbasaur", "Honey's gift. **Venusaur** is excellent for the Water and Rock Gyms."),
                                    ("Squirtle", "Honey's gift. **Blastoise** covers the Fire and Rock Gyms.")], ["Armorite Ore tutor"]),
    ch("sw06", "Turffield and Route 5", "First Badge: Milo's Grass Gym, then a bicycle.",
       "t0301 t0301_g0102 r0501", 21, [
           "Follow Sonia's Yamper to the hill figure west of town, then heal.",
           "At **Turffield Stadium**, herd all 20 Wooloo to the end of each field. Yamper turns them away until you beat the trainer beside it.",
           "Beat **Milo** for the **Grass Badge** and **TM10 (Magical Leaf)**.",
           "On **Route 5**, visit the **Nursery**. A breeder there gives you a **Toxel**.",
           "Beat two Team Yell Grunts on the bridge to receive the **Rotom Bike**.",
           "Battle **Hop** at the end of the route."],
       ["Fire, Flying, Bug, Poison and Ice moves all work well on Milo.",
        "The three standing stones around town are a treasure hunt. The prize is an Expert Belt."],
       ["Gym Leader Milo", "Hop (Route 5)"], [("Toxel", "A gift on Route 5. **Toxtricity** is a brilliant attacker from Lv. 30 on."),
                                              ("Corvisquire", "Rookidee's evolution shrugs off Grass moves.")], ["Grass Badge", "TM10", "Rotom Bike"]),
    ch("swi3", ISLE + "trial 3", "Optional. One last battle with Klara for the secret armor.",
       "wr0201 wr0201_i0101", 25, [
           "Talk to **Mustard** in the dojo, then step out to the battle court.",
           "Beat **Klara**. She starts by putting two layers of Toxic Spikes on your side.",
           "The secret armor is **Kubfu**, Lv. 10. It joins your team."],
       ["Any grounded Poison type clears the Toxic Spikes when it enters. Steel and Flying types ignore them.",
        "This is a Power Spot, so you can Dynamax."],
       ["Klara (third trial)"], [("Kubfu", "A gift. Its evolution **Urshifu** is one of the best Pokémon in the game.")], ["Kubfu"]),
    ch("sw07", "Hulbury and Galar Mine No. 2", "Second Badge: Nessa's Water Gym.",
       "t0401 t0401_g0102 d0302", 25, [
           "The stadium is empty at first. Find **Nessa** at the lighthouse east of town.",
           "In the **Hulbury Stadium** mission, step on colored switches to turn the matching water jets on and off.",
           "Beat **Nessa** for the **Water Badge** and **TM36 (Whirlpool)**.",
           "Meet Rose at the **Captain's Table**. Sonia then gives you **TM79 (Retaliate)**.",
           "Enter **Galar Mine No. 2** and battle **Bede** again.",
           "Beat the Team Yell Grunts with Hop near the far exit."],
       ["Nessa Dynamaxes Drednaw. Grass moves hit it for four times the damage.",
        "Odd lumps in the mine floor are hidden **Galarian Stunfisk**."],
       ["Gym Leader Nessa", "Bede (Galar Mine No. 2)", "Team Yell Grunts (Galar Mine No. 2)"],
       [("Boltund", "Evolve Yamper at Lv. 25 for a fast Electric attacker.")], ["Water Badge", "TM36", "TM79"]),
    ch("sw08", "Motostoke Outskirts and Kabu", "Third Badge: Kabu's Fire Gym.",
       "d0301 c0101 c0101_g0102", 27, [
           "Cross the dark **Motostoke Outskirts** back to town.",
           "Battle **Marnie** in the Budew Drop Inn and sleep there.",
           "In the **Motostoke Stadium** mission, you need five points: two for each wild Pokémon you catch, one for each you knock out. A Gym Trainer works against you.",
           "Beat **Kabu** for the **Fire Badge** and **TM38 (Will-O-Wisp)**.",
           "The three Gym Leaders see you off at the Wild Area gate."],
       ["Kabu's Gigantamax Centiskorch is part Bug, so Rock moves do four times the damage.",
        "Catch a Litwick, Vulpix or Sizzlipede during the mission. You keep it."],
       ["Marnie (Budew Drop Inn)", "Gym Leader Kabu"], [("Drednaw", "Water and Rock moves are both perfect against Kabu."),
                                                         ("Litwick", "From the Gym mission. **Chandelure** has huge Special Attack.")], ["Fire Badge", "TM38"]),
    ch("swi4", ISLE + "Kubfu's training", "Optional. Travel with Kubfu and choose its style.",
       "wr0204 wr0207 wr0208 wr0205 wr0206 wr0211 " + " ".join(f"wr0201_i0{t}0{n}" for t in "23" for n in range(1, 6)), 30, [
           "Keep **Kubfu** in your party and visit the dojo students at the viewing spots: Challenge Beach, Loop Lagoon, Brawlers' Cave, Challenge Road and Potbottom Desert among them.",
           "Once you are best friends, talk to **Mustard**.",
           "Pick one tower. The **Tower of Darkness** (Challenge Road) makes a Dark-type Urshifu, the **Tower of Waters** (Challenge Beach) a Water-type one.",
           "Climb it with **Kubfu alone** and beat Mustard at the top."],
       ["Bring Kubfu to about Lv. 30 before you climb.", "The choice is final for this Kubfu, so save first."],
       ["Mustard (Tower of Darkness)", "Mustard (Tower of Waters)"], [], ["Urshifu"]),
    ch("sw09", "Wild Area (north)", "Three Badges open the bridge to Hammerlocke.",
       "wr0121 wr0122 wr0131 wr0135 wr0132 wr0133 wr0136 wr0134", 33, [
           "Cross the bridge past **North Lake Miloch** to the **Motostoke Riverbank**.",
           "In **Bridge Field** you find a second Nursery and the **Digging Duo**, who dig up treasure for 500 W.",
           "Go north over the **Stony Wilderness** to **Hammerlocke Hills**.",
           "Climb the stairs into **Hammerlocke**."],
       ["Pokémon above Lv. 35 cannot be caught yet.",
        "To get **Runerigus**, let a Galarian Yamask lose at least 49 HP without fainting, then walk under the stone arch in the Dusty Bowl."],
       [], [("Hawlucha", "A quick Fighting and Flying type, very good against the next Gym."),
            ("Duskull", "Ghost types are immune to Fighting moves.")], ["Digging Duo"]),
    ch("sw10", "Hammerlocke, Route 6 and Stow-on-Side", "Fourth Badge: Bea's Fighting Gym.",
       "c0201 r0601 t0501 t0501_g0102", 36, [
           "Meet Rose at **Hammerlocke Stadium**, then find Sonia at the top of the **Hammerlocke Vault** in the west.",
           "On **Route 6**, beat two Team Yell Grunts and climb the ladders. The scientist near the camp turns two fossils into a Pokémon.",
           "Battle **Hop** below the stairs in **Stow-on-Side**.",
           "In the stadium mission, you ride a spinning cup. Steer it past the boxing gloves and fight the trainers on the way.",
           "Beat **Bea** for the **Fighting Badge** and **TM42 (Revenge)**.",
           "Meet Sonia at the mural above town and battle **Bede** there."],
       ["Fairy, Flying and Psychic moves all work on Bea. Watch out for the Dark move on her Gigantamax Machamp.",
        "The Stow-on-Side market buys one treasure a day for far more than a Poké Mart pays."],
       ["Hop (Stow-on-Side)", "Gym Leader Bea", "Bede (Stow-on-Side mural)"],
       [("Corviknight", "Flying moves and great Defense make Bea's Gym simple."),
        ("Togepi", "Trade a Toxel for it by the vault in Hammerlocke. **Togekiss** is superb."),
        ("Dracozolt", "Combine a Fossilized Bird and a Fossilized Drake on Route 6.")], ["Fighting Badge", "TM42", "Fossil revival"]),
    ch("swi5", ISLE + "Max Soup", "Optional. Teach your partner to Gigantamax.",
       "wr0201_i0101 wr0203 wr0210 wr0205 wr0207", 38, [
           "Collect three **Max Mushrooms**. They grow in the Forest of Focus, Warm-Up Tunnel, Brawlers' Cave and Courageous Cavern.",
           "Ask the student in the dojo kitchen to cook **Max Soup** and give it to a Pokémon that has a Gigantamax form, such as your fully evolved partner."],
       ["Picked mushrooms return after three Max Raid Battles."], [], [], ["Max Soup"]),
    ch("sw11", "Glimwood Tangle and Ballonlea", "Fifth Badge: Opal's Fairy Gym.",
       "d0401 t0601 t0601_g0104", 38, [
           "Walk east from Stow-on-Side into **Glimwood Tangle**. Touch the mushrooms for light and keep to the right-hand wall.",
           "In **Ballonlea**, a breeder battles you for an **Eviolite** and an old lady gives you **TM77 (Hex)**.",
           "At the stadium, three trainers each ask you a question during battle: **Poison or Steel**, **Annette**, **omelets**.",
           "Beat **Opal** for the **Fairy Badge** and **TM87 (Draining Kiss)**. She asks questions too.",
           "Go back to **Hammerlocke** with Opal, meet Sonia near the station, then leave the city to the east."],
       ["Steel and Poison moves are what you want. Her first Pokémon, Galarian Weezing, is a Poison type itself.",
        "Opal's own questions: **the wizard**, **purple**, **16 years old**. Right answers raise your stats."],
       ["Gym Leader Opal"], [("Corviknight", "Its Steel moves beat nearly all of Opal's team."),
                             ("Impidimp", "Glimwood Tangle. **Grimmsnarl** is a powerful Dark and Fairy type.")], ["Fairy Badge", "TM87"]),
    ch("sw12", "Route 7, Route 8 and Circhester", "Sixth Badge: Gordie's Rock Gym.",
       "r0701 r0801 r0901 t0701 t0701_g0102", 42, [
           "Battle **Hop** on the bridge at **Route 7**.",
           "Work your way through the ruins of **Route 8**. The ladders form a loop, so explore for TMs and a King's Rock.",
           "Pass the snowy **Steamdrift Way** into **Circhester**.",
           "In the stadium mission, your controller rumbles near hidden pits. Walk slowly across the sand.",
           "Beat **Gordie** for the **Rock Badge** and **TM48 (Rock Tomb)**.",
           "Meet Sonia and Hop in the restaurant on the west side, then battle **Hop** by the Hero's Bath."],
       ["Grass and Water moves beat Gordie. Shuckle is slow to fall, so save your strong hits for his Gigantamax Coalossal, which takes four times the damage from Water and Ground.",
        "A man in the southernmost house on the west side gives you **TM27 (Icy Wind)** after this Gym."],
       ["Hop (Route 7)", "Gym Leader Gordie", "Hop (Circhester)"], [("Falinks", "Route 8. They patrol the ruins and beat Rock types."),
                                                                     ("Drednaw", "Water moves are the answer to Gordie.")], ["Rock Badge", "TM48"]),
    ch("sw13", "Route 9 and Spikemuth", "Seventh Badge: Piers and his Dark types.",
       "r0902 r0904 r0903 t0801", 46, [
           "Beat the Team Yell Grunt on **Route 9**. Your **Rotom Bike** can now cross water.",
           "Cross **Circhester Bay**. Look for TMs and treasures on the small beaches.",
           "The gate of **Spikemuth** is shut. Follow Marnie around the corner and beat her to get in.",
           "Fight your way down the street. When Mr. Mime blocks the way, step back and the next grunt appears.",
           "Beat **Piers** for the **Dark Badge** and **TM85 (Snarl)**."],
       ["There is no Power Spot in Spikemuth, so nobody can Dynamax. Fighting, Bug and Fairy moves work best.",
        "Now that you can ride on water, go back to the Wild Area lakes for new Pokémon and items."],
       ["Marnie (Spikemuth)", "Gym Leader Piers"], [("Grapploct", "It swims in Circhester Bay and beats Dark types."),
                                                     ("Grimmsnarl", "Resists Dark and hits back with Fairy moves.")], ["Rotom Bike on water", "Dark Badge", "TM85"]),
    ch("swi6", ISLE + "the open sea", "Optional. Your bike can reach every island now.",
       "wr0221 wr0222 wr0223 wr0224 wr0231", 48, [
           "Ride out to the **Workout Sea**, **Stepping-Stone Sea**, **Insular Sea** and **Honeycalm Sea**.",
           "Bring eight **Galarica Twigs** to the woman on the island with the arches for a **Galarica Cuff**. It evolves Galarian Slowpoke into **Slowbro**.",
           "Collect the last of the **Alolan Diglett** for the bigger rewards."],
       ["Lady Clear, on the small island east of the dojo, resets a Pokémon's base points for Armorite Ore."], [],
       [("Galarian Slowbro", "Poison and Psychic. Use the Galarica Cuff.")], ["Galarica Cuff"]),
    ch("sw14", "Hammerlocke Stadium", "Eighth Badge: Raihan and his weather teams.",
       "d0501 r0701 c0201 c0201_g0102", 48, [
           "Take the **Route 9 Tunnel** back to Route 7 and on to **Hammerlocke**.",
           "Sign up at the stadium. The mission takes place in the **vault**: three Double Battles, each with its own weather.",
           "Beat **Raihan** in a Double Battle for the **Dragon Badge** and **TM99 (Breaking Swipe)**.",
           "Go to **Hammerlocke Station** and take the train north."],
       ["The Safety Goggles south of the Route 7 bridge protect the holder from sandstorm damage.",
        "Raihan's Gigantamax Duraludon is Steel and Dragon: use Fighting or Ground moves. Ice works on Flygon."],
       ["Gym Leader Raihan"], [("Snom", "Steamdrift Way. **Frosmoth** has strong Ice moves for Flygon."),
                               ("Excadrill", "Ground moves for Gigalith and Duraludon, and it is safe in a sandstorm.")], ["Dragon Badge", "TM99"]),
    ch("sw15", "Route 10 and Wyndon", "Through the snow to the Champion Cup.",
       "r1003 r1002 r1001 c0301", 50, [
           "Stock up at **White Hill Station**, then climb **Route 10** through the hail.",
           "Rest at the camp, beat the last trainers and walk down into **Wyndon**.",
           "Look around the city. A League Staff member in one of the houses battles you for the **Rotom Catalog**.",
           "Walk northeast to **Wyndon Stadium**."],
       ["Ice types and the Safety Goggles keep you safe from the hail."],
       ["League Staff Isaac"], [("Duraludon", "Trade a Frosmoth for it in Wyndon."), ("Galarian Darumaka", "Route 10. **Galarian Darmanitan** is one of the hardest hitters in Galar.")], ["Rotom Catalog"]),
    ch("sw16", "Champion Cup semifinals", "Marnie, then Hop.",
       "pl0101", 53, [
           "Register at the desk in **Wyndon Stadium**.",
           "Beat **Marnie**. She Gigantamaxes Grimmsnarl.",
           "Change your team in the locker room if you like, then beat **Hop**."],
       ["Your team is healed between the two matches.", "Fighting, Bug and Fairy moves handle most of Marnie's team. Use Steel or Poison on Grimmsnarl."],
       ["Marnie (Champion Cup semifinal)", "Hop (Champion Cup semifinal)"], [], ["Finals"]),
    ch("sw17", "Rose Tower", "Leon is late for dinner. Find out why.",
       "c0301 c0301_i0201", 53, [
           "Find **Eric**, the League Staff member with the key. He hides three times around the plaza: by the station, west of the statue and in the phone booth.",
           "Ride the monorail to **Rose Tower** and beat the guard.",
           "Win three Double Battles on the elevator with Hop, who heals you in between.",
           "Beat **Oleana** at the top."],
       ["Nearly everyone from Macro Cosmos uses Steel types. Bring Fire, Fighting and Ground moves.",
        "Do not lower the stats of Oleana's Milotic. Its Competitive Ability turns that into a Special Attack boost."],
       ["League Staff Eric (Wyndon)", "Macro Cosmos (Rose Tower elevator)", "Oleana (Rose Tower)"], [], []),
    ch("sw18", "Champion Cup finals", "Four opponents in a row.",
       "pl0101", 55, [
           "Check in at **Wyndon Stadium**. **Bede** interrupts the ceremony and challenges you.",
           "Beat **Nessa**, **Bea** and **Raihan** one after the other. You can change your team between matches.",
           "Watch what happens before the championship match."],
       ["Steel moves for Bede, Electric or Grass for Nessa, Fairy, Flying or Psychic for Bea.",
        "Raihan fights a Single Battle this time. Ice moves hit most of his Dragons, and Ground or Fighting beats Duraludon."],
       ["Bede (Champion Cup finals)", "Nessa (Champion Cup finals)", "Bea (Champion Cup finals)", "Raihan (Champion Cup finals)"], [], []),
    ch("sw19", "The Darkest Day", "Back to where the story began.",
       "d0101 d0103 d0102 d0602", 60, [
           "Return to the **Slumbering Weald** and follow Hop deeper into the forest.",
           "Take the **Rusted Sword** from the altar.",
           "At **Hammerlocke Stadium**, ride the lift down to the **Energy Plant** and beat **Chairman Rose**.",
           "Go up to the roof, defeat **Eternatus**, and win the raid that follows with Hop.",
           "Catch **Eternatus**. It cannot escape the throw."],
       ["Fire moves hurt two of Rose's Steel types four times over.",
        "You always catch Eternatus, so choose a Poké Ball you like the look of. Do not waste a Master Ball."],
       ["Chairman Rose"], [], ["Eternatus"]),
    ch("sw20", "The championship match", "Leon, the unbeaten Champion.",
       "pl0101", 65, [
           "Leave the hotel and enter **Wyndon Stadium** one last time.",
           "Beat **Champion Leon**. His team depends on your first partner.",
           "Enjoy the credits."],
       ["Rock moves hit Leon's Gigantamax Charizard for four times the damage.",
        "Fairy and Ice moves cover his two Dragons, Dragapult and Haxorus. You can use items, so bring Max Potions and Revives."],
       ["Champion Leon"], [], ["Champion"]),
]

POST = [
    ch("swp1", "Sordward and Shielbert", "Two strange brothers want the relics.",
       "t0101 t0201 d0102 t0301 t0401 c0101", 65, [
           "Professor Magnolia gives you a **Master Ball**. Pick up the Gigantamax **Charmander** in Leon's bedroom.",
           "Meet **Hop** at the altar in the **Slumbering Weald** and beat him, then beat **Sordward**.",
           "Return to the **Pokémon Research Lab** in Wedgehurst and beat both brothers with Hop.",
           "Calm the Dynamax Pokémon at the **Turffield**, **Hulbury** and **Motostoke** stadiums."],
       ["Finish every stadium to collect the rare League Cards you need for the tournament later."],
       ["Hop (Slumbering Weald)", "Sordward", "Sordward and Shielbert"], [("Charmander", "Leon's gift. Its Charizard can Gigantamax.")], ["Master Ball"]),
    ch("swp2", "Dynamax rampage and the hero of the sword", "More stadiums, then the Energy Plant.",
       "t0501 t0601 t0701 c0201 d0602 d0102", 70, [
           "Visit the **Stow-on-Side**, **Ballonlea**, **Circhester** and **Hammerlocke** stadiums. **Bede** battles you in Ballonlea.",
           "Beat **Sordward** in the **Energy Plant**.",
           "On the roof, stop the raging Zamazenta, then battle and catch **Zacian**, Lv. 70.",
           "Meet **Hop** at the altar in the Slumbering Weald for one more battle."],
       ["Fire moves deal with most of Sordward's Steel types.", "Save before Zacian. If it faints, you can try again."],
       ["Bede (Ballonlea Stadium)", "Sordward (Energy Plant)", "Hop (last battle)"], [], ["Zacian"]),
    ch("swp3", "Battle Tower, tournament and side trips", "What Champions do for fun.",
       "c0306 c0301 pl0101 t0801 t0701", 75, [
           "Rose Tower is now the **Battle Tower**. Collect **Type: Null** and its memory discs in the lobby.",
           "Earn **BP** in single and double battles and spend them on mints and battle items.",
           "Rerun the **Champion Tournament** at **Wyndon Stadium**. Invite anyone whose rare League Card you own.",
           "Battle **Marnie** in Spikemuth and **Morimoto** in Circhester's Hotel Ionia once a day.",
           "Raid dens go up to five stars now."],
       ["Hyper Training needs a Lv. 100 Pokémon and Bottle Caps.", "The GAME FREAK director in Hotel Ionia rewards a complete Pokédex."],
       ["GAME FREAK's Morimoto", "Gym Leader Marnie", "Champion Tournament"], [("Type: Null", "A gift. Evolves into **Silvally** with high friendship.")],
       ["Battle Tower", "Five-star raids"]),
    ch("swi7", ISLE + "honey and the final match", "Finish the Isle of Armor story.",
       "wr0201_i0101 wr0203 wr0231 wr0201", 80, [
           "Talk to everyone in the **Master Dojo**. Urshifu will not eat Max Soup without a secret ingredient.",
           "Meet **Hop** in the **Forest of Focus**. Lead the lost Lilligant back, then shake the tree the Applin hides in.",
           "Ride to **Honeycalm Island** and win the raid against **Vespiquen** for **Max Honey**.",
           "Feed Urshifu the soup, then beat **Mustard** on the battle court."],
       ["Flying and Fairy types do well against Mustard. You do not have to bring Urshifu.",
        "His Mienshao opens with Fake Out, which does nothing to Ghost types."],
       ["Mustard (final battle)", "Honey"], [], ["Gigantamax Urshifu"]),
    ch("swc1", "Crown Tundra (DLC): Max Lair", "The second DLC. Best with a team around Lv. 70.",
       "wr0301 d0901 wr0302", 72, [
           "Take the train from **Wedgehurst Station** to the **Crown Tundra**.",
           "Battle **Peony** outside the station. The story goes on even if you lose.",
           "Go east to the **Max Lair** and finish a **Dynamax Adventure** with rental Pokémon.",
           "Follow Peony to the Freeze Inn in **Freezington** for the three **Legendary Clues**."],
       ["You catch the Legendary Pokémon at the end of an Adventure for certain if you win. You keep one Pokémon per run."],
       ["Peony"], [], ["Dynamax Adventures", "Legendary Clues"]),
    ch("swc2", "Crown Tundra (DLC): the king and his steed", "Legendary Clue 1.",
       "wr0302 wr0303 wr0305 wr0306 wr0307 wr0308 wr0309 d0701", 80, [
           "Take the **Wooden Crown** from the table in the inn and put it back on the statue in **Freezington**.",
           "Beat the king that appears, then ask the villagers about him and his steed.",
           "Buy **Carrot Seeds** for eight Dynite Ore from the farmer in Freezington. Plant them in the snow field on **Snowslide Slope** for **Glastrier**, or in the **Old Cemetery** for **Spectrier**.",
           "Battle the steed when it comes for the carrot, then follow it to the **Crown Shrine**.",
           "Catch **Calyrex**, Lv. 80, riding its steed."],
       ["The choice of steed is final: Glastrier is a slow Ice type with great Attack, Spectrier a fast Ghost type with great Special Attack."],
       [], [("Calyrex", "Caught together with its steed.")], ["Calyrex", "Reins of Unity"]),
    ch("swc3", "Crown Tundra (DLC): the giants", "Legendary Clue 2.",
       "wr0304 d0801 d0802 d0803 wr0310 wr0311 wr0312 wr0313 d0811", 75, [
           "**Rock Peak Ruins**: give your first Pokémon an **Everstone** to hold. Light every dot on the floor and battle **Regirock**.",
           "**Iceberg Ruins**: walk up with a **Cryogonal** following you for **Regice**.",
           "**Iron Ruins**: get off your bike and whistle for **Registeel**.",
           "**Split-Decision Ruins**: with all three in your party, choose the pattern for **Regieleki** or **Regidrago**.",
           "Put all four giants in your party and visit the den in **Giant's Bed** for **Regigigas**, Lv. 100."],
       ["You can only get one of Regieleki and Regidrago per save.", "If you knock a giant out, talk to its statue to try again."],
       [], [("Regieleki", "The fastest Pokémon in the game."), ("Regidrago", "A Dragon type with enormous HP.")], ["Regigigas"]),
    ch("swc4", "Crown Tundra (DLC): the birds", "Legendary Clue 3.",
       "wr0321 wr0323 wr0322", 75, [
           "Ride to **Dyna Tree Hill** at **Ballimere Lake** and watch the three birds fight. Each one then flies to a different region.",
           "**Galarian Articuno** stays in the Crown Tundra. It splits into three copies: touch the one whose tail swirls out of step with the other two.",
           "**Galarian Zapdos** runs around the **Wild Area**. Follow it by bike and cut corners until it tires.",
           "**Galarian Moltres** circles the **Isle of Armor**. Whistle when you are on its path and it comes to you."],
       ["If you defeat Articuno by accident, it flies to another part of the tundra and you can try again.", "Shake the Dyna Tree itself to meet a Lv. 90 **Greedent**."],
       [], [("Galarian Zapdos", "Fighting and Flying, with superb Attack.")], ["Galarian birds"]),
    ch("swc5", "Crown Tundra (DLC): footprints and Ultra Beasts", "The last secrets of the tundra.",
       "wr0303 wr0304 wr0312 wr0321 wr0322 d0901 wr0302", 80, [
           "Look at the footprints outside the inn and talk to Sonia. Find 50 prints each for **Cobalion**, **Terrakion** and **Virizion**.",
           "Show her each finished set and she marks where to find them: the **Frigid Sea**, **Lakeside Cave** and **Giant's Bed**.",
           "Cook curry on the island in **Ballimere Lake** with all three in your party to meet **Keldeo**.",
           "After the first three clues, Peony drops a fourth. Go to the **Max Lair** and catch **Necrozma** in a Dynamax Adventure.",
           "You receive an **Ability Patch** and a **Beast Ball**. **Poipole** and **Cosmog** can also be yours."],
       ["Necrozma is a pure Psychic type. If the last den of an Adventure shows another type, it is not there."],
       [], [("Poipole", "A gift in the Max Lair."), ("Cosmog", "A gift from the old lady in Freezington.")], ["Ability Patch", "Ultra Beasts"]),
]

INTRO = ("This walkthrough covers **Pokémon Sword** with both Expansion Pass areas. Chapters marked **DLC** are optional and stand where they fit your "
         "level. Every trainer team, item and shop comes from the game's own data. Areas, bosses and wild Pokémon link to the map.")


def main():
    js = lambda f, k: json.loads((DATA / f).read_text().split(f".{k} = ", 1)[1].rstrip().rstrip(";"))  # noqa: E731
    m, dex = js("map.js", "map"), js("dex.js", "dex")
    zones = {z["id"]: z for q in m["layers"] for z in q["zones"]}
    names = {s["name"] for s in dex["species"]}
    titles = {k["title"] for k in m["markers"] if k.get("party")}
    tms = dex.get("tms") or {}
    bad = []
    for c in MAIN + POST:
        bad += [(c["id"], "area", a) for a in c["areas"] if a not in zones]
        bad += [(c["id"], "boss", b["name"]) for b in c["bosses"] if b["name"] not in titles]
        bad += [(c["id"], "species", r["species"]) for r in c["recommended"] if r["species"] not in names]
        for code, mv in re.findall(r"\b(T[MR]\d\d) \(([^)]+)\)", json.dumps(c, ensure_ascii=False)):
            t = tms.get(code)
            if (t if isinstance(t, str) else (t or {}).get("move")) != mv:
                bad.append((c["id"], "tm", code, mv, t))
        if "—" in json.dumps(c, ensure_ascii=False):
            bad.append((c["id"], "dash"))
    print("problems:", bad)
    listed = {a for c in MAIN + POST for a in c["areas"]}
    print("areas in no chapter:", [(z, v["name"]) for z, v in zones.items() if z not in listed])
    data = dict(title="Pokémon Sword walkthrough", intro=INTRO, chapters=MAIN, postgame=POST)
    (DATA / "guide.js").write_text('window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["sword"] = window.GAME_DATA["sword"] || {};\n'
                                   'window.GAME_DATA["sword"].guide = ' + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(len(MAIN), "chapters,", len(POST), "post-game")


if __name__ == "__main__":
    main()
