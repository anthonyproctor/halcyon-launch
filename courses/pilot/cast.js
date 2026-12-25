// Cast wiki for "Payload" (Private Pilot), rebuilt 2026-12-20 (Callum Brody). Each section unlocks after the reader reaches the
// given chapter. Chapters 1 to 12 are written: every card and section is safe for the chapter it unlocks at and true on every decision
// path, written from courses/pilot/full/ch01.js to ch12.js. Add later sections as chapters land, and never unlock a fact before its chapter.
// Each card's intro is what its "Hear" button plays (cast/voice/samples.json, recorded 2026-12-24, Biscuit's spoken by Marisol). Portraits are cast/*.jpg.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.pilot=D.pilot||{};
C.cast=C.cast||[];
C.cast.push(
 { id:`callum`, intro:`I'm Callum Brody. I ski mountains for a living. Last March one of them threw me eight hundred feet, and the bill came to a hundred and ninety six thousand dollars. It's got my little sister's name on it. So I took a flying lesson. It went great. Then, in the middle of the night, a big guy knocked on my truck window, and he didn't want an autograph.`, name:`Callum Brody`, role:`Big mountain skier, 29, nine months after a fall in Alaska. You.`, firstChapter:1, speaker:`Callum`,
   look:`Man, 29, six foot, lean and heavy through the legs, a sunglass tan, sun bleached hair under a beanie, a nose that healed a little crooked, a beacon harness over a ski jacket.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Callum skis big mountain lines for film, and his sister Jules has shot every one of them. He's read the Hourglass at Bellows for ten winters. He learned his Spanish at sixteen in restaurant kitchens in Grand Junction.`,`Last March he fell eight hundred feet in Alaska. The bill settled at a hundred and ninety six thousand dollars, fourteen thousand on the first of every month. He can recite it like a frequency.`]},
    {unlock:1, title:`Friday, December 11`, body:[`At first light his sister said go, and he walked off the slope instead. At 11:20 it slid anyway, and he dug a buried guest out at nine minutes.`,`That afternoon he finally used the discovery flight Jules gave him for his birthday. That night he slept in his truck at the Eagle airport, with BRODY LINES on both doors in letters a foot high.`]},
    {unlock:2, title:`The hangar floor`, body:[`At 2:40 in the morning a big man knocked on his truck window and said two words. Callum packed a gunshot wound on Summit Air's hangar floor and held it for two hours.`,`In January he read a frozen reservoir for Gage Voss in the dark and told a King Air where to stop. It stopped there.`]},
    {unlock:3, title:`Right seat, left seat`, body:[`In January Voss put him in the left seat of a gray 172 at night and had him land it on bare ice by the light of his own flares, five times. It was the best line he'd skied in a year.`,`The same month, with Abby, a mountain wave he couldn't see dropped Biscuit fifteen hundred feet a minute toward a ridge, and they flew it out together.`]}
    ,{unlock:4, title:`Bravo`, body:[`In February he flew his first cross country, Eagle to Centennial with Abby, with twenty seven thousand dollars of cash rolled in a ski sock under his seat. The alternator quit over Bailey, the radio died in the snow under Denver's airspace, and he landed on a light from the tower.`,`The next morning he bought three cashier's checks in Denver and deposited them into his sister's company account. It was the first time he'd ever looked at it.`]}
    ,{unlock:5, title:`Probe`, body:[`On a probe line below the Hourglass, his probe found a man he had kept alive in December. When a deputy asked if anyone knew him, Callum said nothing.`,`Two weeks later he read the ice at Cross Creek for a King Air and called it good when his own numbers said it wasn't.`]}
    ,{unlock:6, title:`First solo`, body:[`On Tuesday, March 23, at Leadville, Callum flew three full stops alone at eleven thousand feet of density altitude. A turboprop with no radio call crossed his pattern; he gave way and read the N-number painted on its tail. On his third takeoff the right door blew open, and he flew the pattern anyway.`,`Four days later, on Voss's signature, he flew a solo cross country to Rifle, a ranch strip in Utah and Grand Junction with a duffel buckled into the back seat. It went fine.`]}
    ,{unlock:7, title:`The Pass`, body:[`On April 9 he read a line on Abby's iPad: an email scheduled for May 1 to a federal agent, about Summit Air's lake nights. Sure it named him, he found the white turboprop's strip on the White River Plateau and talked Abby into a mountain checkout in the club's 182.`,`He wrote Leadville on the sign out, filed no flight plan, and switched the transponder to standby once Eagle's tower let them go. Over the strip, when Abby said my airplane, he didn't let go. The 182 went into a canyon below the rim.`]}
    ,{unlock:8, title:`Walkout`, body:[`The 182 came down on a snow slope in a canyon below the plateau's rim. His right knee, the Haines knee, locked bent against the panel. The ELT's antenna had torn off the tail, the search went to the Sawatch, and a storm grounded it by three.`,`Three days later a rancher feeding cattle by the South Fork of the White River watched him walk out of the trees. He couldn't feel three toes on his left foot. He was carrying Abby's iPad.`]}
    ,{unlock:9, title:`Owned`, body:[`A bone scan in Aurora drew a line across three toes on his left foot. Surgery is June 9.`,`On May 1 his best friend was shot at a trailhead above Minturn, sitting beside him on a tailgate. The fight after it cracked two of Callum's ribs. When a deputy asked if he'd seen who did it, Callum said he didn't see him.`]}
    ,{unlock:10, title:`Ghost Route`, body:[`On May 15 he flew his long solo cross country alone in Sasha's Cessna: Green River, Price, Canyonlands, and one dirt strip in the San Rafael desert that wasn't on the plan. A dry microburst nearly put him into the rocks. At the strip a man with a rifle recognized him from his film.`,`Three days later he passed the knowledge test with a 95.`]}
    ,{unlock:11, title:`Checkride`, body:[`On Saturday, June 5, he passed his private pilot checkride at Eagle on three black toes and two cracked ribs, with his sister filming from the roof of the FBO.`,`Before the flight he signed his application as true. It had nine night entries in it signed by Gage Voss. At noon he walked into a back room in the county building with Abby's iPad and both logbooks.`]}
    ,{unlock:12, title:`The meadow`, body:[`On the evening of June 5 he flew Gage Voss from Rifle to a ranch meadow in the club's Cessna, lit and legal, his first passenger. He landed it well. In the roll Voss took the controls to go around, and Callum let him.`,`The aspen won. Callum dragged Voss out of the fire. Two days later he told federal agents everything, and wrote the truth on his accident report. The surgeon took three toes from his left foot, and his big mountain skiing with them.`]}
   ],
   quote:{unlock:1, text:`Not today.`},
   ties:[{unlock:1,id:`jules`,text:`His little sister. She films everything.`},{unlock:1,id:`tavo`,text:`His best friend. Had him at seven.`},{unlock:1,id:`abby`,text:`His instructor, for the first hour, anyway.`},{unlock:1,id:`biscuit`,text:`The first line in his logbook.`},{unlock:2,id:`voss`,text:`Pays him in cash.`},{unlock:2,id:`nestor`,text:`Held his leg for two hours.`}] },

 { id:`jules`, intro:`Jules Brody. I film my brother skiing off things, and I run the company with his name on it. Yes, I talk in shot lists. Wide, tight, then you. This is his old parka, and I've rolled the sleeves four times, and I'm keeping it. He thinks he looks after me. It's adorable. And the light was perfect, by the way.`, name:`Jules Brody`, role:`Callum's sister, 26. Films everything he skis and runs the company with his name on it.`, firstChapter:1, speaker:`Jules`,
   look:`Woman, 26, small and quick, short dark blond hair cut with kitchen scissors, chipped black polish, an oversized pro model ski parka with the sleeves rolled four times, a long lens.`,
   sections:[
    {unlock:1, title:`The far ridge`, body:[`Jules lies on her stomach on the far ridge behind a lens as long as her arm, with a radio on each shoulder. She talks in shot lists when she's nervous. Wide, then tight, then you.`,`She runs Brody Lines, the little company that holds her brother's name. She lives in Minturn, and she's the only person who calls him Cal.`]},
    {unlock:1, title:`The voucher`, body:[`She gave Callum a discovery flight for his birthday. On the back, in her handwriting: Since you were nine. Don't be weird about it.`]},
    {unlock:2, title:`The party`, body:[`Her Christmas party in Minturn had forty people in a duplex built for twenty, and a red punch in a mop bucket. When Dex stopped breathing on her bathroom floor, she ran barefoot across the street in the snow for the red bag under her brother's truck seat.`]},
    {unlock:3, title:`The edit bay`, body:[`She cuts his films at one in the morning in the spare room in Minturn, under a desk lamp you turn on by screwing in the bulb. She never uses radio audio. She cuts to music.`,`She sold her B camera in September. She misses it. She'd sell it again.`]}
    ,{unlock:4, title:`The blazer`, body:[`She wore a borrowed blazer to Cirque's office in Denver and told the team manager that Brody Lines had a private partner, for now.`]}
    ,{unlock:5, title:`The Gore`, body:[`On a heli day for Cirque's segment she lay on the spotting ridge behind the long lens and called her brother in. When he skied it clean, she screamed on the radio with no words at all.`]}
    ,{unlock:6, title:`The door shot`, body:[`At Dex's memorial above Avon she didn't speak. She kept her hand on a hard drive in her pocket, and said into her brother's jacket that whoever sold Dex that should be dead.`,`She put four seconds of Dex in the helicopter door at the end of Cirque's segment, cut the music under it, and delivered it on the last day of March.`]}
    ,{unlock:7, title:`Renewed`, body:[`Cirque renewed on April 1. In her brother's truck in a grocery store lot in Avon, with a bag of limes at her feet, she cried for the first time he'd ever seen. April was paid. She told him they were okay.`]}
    ,{unlock:8, title:`The hallway chair`, body:[`She drove to the hospital in Meeker and fell asleep in a plastic chair outside her brother's room, in his old parka with the sleeves rolled four times, her phone still lit in her lap.`]}
    ,{unlock:9, title:`Olives`, body:[`She dressed her brother's frostbitten toes on his living room floor and told him they looked like olives somebody forgot. He started to tell her something about Haines. She started to tell him something about October. Neither of them finished.`]}
    ,{unlock:10, title:`Some`, body:[`When her brother asked on her front step how much was left on the helicopter bill, she said some. Then she asked him to sleep on her couch, and wouldn't say why.`]}
    ,{unlock:11, title:`One phone call`, body:[`When her brother said he needed a federal lawyer that day, Jules didn't ask why. She scrolled to a name she already had and made one call.`,`On the morning of his checkride she walked at his turning propeller to get the shot, and then filmed the rest from the roof.`]}
    ,{unlock:12, title:`The edit bay`, body:[`A week after the meadow, at one in the morning, she told her brother everything she'd done, out loud, before he could tell her anything.`,`Then he asked for her radio file from Alaska, the one she'd never opened, and played it against the picture.`]}
   ],
   quote:{unlock:1, text:`Cal. It's gold. I will kill you and edit it to look like an accident.`},
   ties:[{unlock:1,id:`callum`,text:`Her big brother.`},{unlock:1,id:`dex`,text:`Her camera assistant. Carries the tripods.`}] },

 { id:`abby`, intro:`Abby Strand. I teach mountain flying in Eagle, Colorado, till May. Then the airlines get me. Before we go anywhere I'll ask if you slept, if you're sick, if you're sad. I ask everybody. Then I hand you the checklist and follow you around the airplane with my mouth shut. Mostly. So, why do you want this?`, name:`Abby Strand`, role:`The flying club's mountain instructor at Eagle, 28. Leaving for the airlines in May.`, firstChapter:1, speaker:`Abby`,
   look:`Woman, 28, tall, a sun streaked ponytail, cheeks red from wind, a front tooth with a chip out of one corner, a headset around her neck.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Abby teaches mountain flying for the Eagle Valley Flying Club. She starts at the airlines on May 2, and the club knows it. She hands you the club checklist and follows you around the airplane while you do it.`,`On a discovery flight she lets you do the walkaround and keeps her mouth shut. Mostly.`]},
    {unlock:1, title:`The first line`, body:[`After the flight she wrote it up in Callum's new logbook. Discovery flight, Cessna 172, N4791E, KEGE local. 0.8 dual. Her signature, small and square.`]},
    {unlock:2, title:`The three o'clock`, body:[`Callum paid for one lesson himself. Abby taught it below ten thousand feet, with Biscuit's ADS-B box placarded, and laughed at him over Gypsum when the carb iced.`,`She notices who pays for whose lessons.`]},
    {unlock:3, title:`The wave`, body:[`When a wave nobody could see pushed Biscuit down toward a ridge, Abby put her hand over Callum's on the yoke and turned them toward the open valley, and laughed into the intercom on the way up.`,`She doesn't tell students her start date. Callum already knew it.`]}
    ,{unlock:4, title:`Centennial`, body:[`When Denver read them a phone number over a possible deviation, Abby read it back like a dinner reservation. On the ground she told them she was the pilot in command, and put her hand over Callum's mouth when he tried to say otherwise.`,`At four in the morning she told him about a student she'd liked and signed off, and lost.`]}
    ,{unlock:5, title:`The checklist`, body:[`The night a skier found a body, she came to Callum's door. The next morning at the wing she asked him the same question she always asks, because the checklist isn't for the person who already knows.`,`Her airline confirmed her class for May 2. She picked his next instructor herself: her old roommate from Grand Junction.`]}
    ,{unlock:6, title:`Three, full stop`, body:[`She flew Callum to Leadville, made him wait out a crosswind that was over his card, and signed his solo on her knee on the ramp. Then she got out and watched from the edge of the ramp with a handheld.`,`That night, outside the bar, she kissed him, and asked if he was working for Gage Voss. He said no.`]}
    ,{unlock:7, title:`The 182`, body:[`She told him to quit looking at her wrist, and neither of them said what it was about. On April 14 she took Callum up in the club's 182 for a mountain checkout and gave him the airplane for an hour over the White River.`,`Over a strip on the plateau she photographed a white airplane on the gravel, then saw the transponder on standby, and said my airplane. When he finally let go, she put the 182 on a snow slope, uphill, wings level, as slow as it would fly.`]}
    ,{unlock:8, title:`Night one`, body:[`Pinned in the wreck and hurt inside, she told Callum she'd found his other logbook in February and taken his name out of her report that same night. Then she made him tell her everything. When he had, she asked him for one thing.`,`Abby died in the 182 on Thursday, April 15, a little before noon.`]}
    ,{unlock:9, title:`Six o'clock`, body:[`On May 1 at six in the morning, the email she'd scheduled went to a federal agent on its own.`]}],
   quote:{unlock:1, text:`Why do you want this?`},
   ties:[{unlock:1,id:`callum`,text:`Her discovery flight.`},{unlock:1,id:`marisol`,text:`The club's mechanic.`},{unlock:1,id:`biscuit`,text:`The club airplane she teaches in.`}] },

 { id:`tavo`, intro:`Tavo Vela, ski patrol, Bellows. Best beard in Eagle County and the worst voice, and I'll sing on any channel you leave open. Callum Brody's my best friend. I dug him out of an avalanche once. Seven minutes. I hardly ever bring it up. I brought it up at breakfast. He owes me, like, all the beers.`, name:`Tavo Vela`, role:`Bellows ski patroller and Callum's best friend, 27.`, firstChapter:1, speaker:`Tavo`,
   look:`Man, 27, short and strong, a beard he's proud of, a red patrol jacket, frost in the beard.`,
   sections:[
    {unlock:1, title:`Patrol`, body:[`Tavo is a ski patroller at Bellows, Callum's best friend, and the worst singer in Eagle County, and he's proud of all three. He dug Callum out of a slide in 2025 at seven minutes.`,`When the Hourglass slid, he was second on the debris.`]},
    {unlock:2, title:`Kenzie`, body:[`Tavo has a key to Callum's condo and no sense of boundaries. He named Callum's smoke detector after Callum's tenth grade girlfriend, because it screams every time he cooks eggs.`,`He went back to the airport lot at three in the morning to make sure his friend hadn't died in an idling truck. The truck was running. Callum wasn't in it.`]},
    {unlock:3, title:`June nineteenth`, body:[`Tavo is marrying Luz in Leadville on Saturday, June 19. Before Callum could drink the beer he'd just bought him, Tavo asked him to fly the two of them out of Leadville after the wedding, once he has his certificate. First passengers. Then he told the whole bar.`]}
    ,{unlock:5, title:`The probe line`, body:[`On a probe line he explained the wedding seating chart to a search dog. When the probe struck, his shovel was in first, and he was the one who looked up at the crown and asked who cuts a cornice by hand in February.`,`For three thousand dollars of wedding money he held a flare on Cross Creek in the dark. He's not doing it again.`]}
    ,{unlock:6, title:`The shirt tail`, body:[`He cut the tail off Callum's shirt with trauma shears and gave a speech from his chair as if it were a wedding. Then he asked for a ride on Saturday, him and Luz. Students can't carry passengers. June nineteenth, then.`]}
    ,{unlock:7, title:`The front seat`, body:[`On the morning of April 14 he texted Callum to ask whether the bride gets the front seat.`]}
    ,{unlock:9, title:`Grouse Creek`, body:[`Tavo told Gage Voss he'd do the driving, and he told Callum why in the truck: he wanted to see what was in the bags with his own eyes. On the first run he opened one, handed it back, and said he was out.`,`He died at the Grouse Creek trailhead above Minturn on Saturday, May 1, at 3:10 in the afternoon. He was laughing at his own joke.`]}],
   quote:{unlock:1, text:`Show off. I had you at seven.`},
   ties:[{unlock:1,id:`callum`,text:`His best friend.`},{unlock:3,id:`callum`,text:`His ride out of Leadville.`}] },

 { id:`dex`, intro:`Hey, I'm Dex. I carry stuff for Jules. Two tripods, a thermos, whatever's heavy. We hiked up in the dark this morning so a guy could look at some snow and go, nah. Which, are you allowed to do that? I ask a lot of questions. The mullet's on purpose. I bleached it myself. You can kind of tell.`, name:`Dex Mahler`, role:`Jules's camera assistant, 24.`, firstChapter:1, speaker:`Dex`,
   look:`Man, 24, lanky, a bleached mullet sticking out of a beanie, two tripods and a thermos.`,
   sections:[
    {unlock:1, title:`Behind the lens`, body:[`Dex carries Jules's tripods and her thermos, and his bleached mullet sticks out of his beanie like a warning sign. He asks the question everybody else is thinking.`]},
    {unlock:2, title:`Christmas`, body:[`At Jules's party Dex stopped breathing on the bathroom floor. Callum breathed for him and gave him two doses of naloxone, and he came back swearing.`,`His first question was whether Callum had put his mouth on him. His second was to please not tell anybody.`]},
    {unlock:3, title:`Counting`, body:[`Since Christmas he's been sleeping on Jules's couch. She took his car keys. He counts his days out loud at breakfast, and she says it's very annoying, and she loves it.`]}
    ,{unlock:5, title:`Sixty eight`, body:[`On the heli day he hung out of the open door in a harness with a rented camera, sixty eight days clean, and told the pilot twice. When he makes his own film, Callum is in it, and doesn't get paid.`]}
    ,{unlock:6, title:`Four seconds`, body:[`Dex died alone in his apartment in Avon on March 11. His back was sore from the heli day, and a man at a bar sold him what he said was a pharmacy painkiller. It was fentanyl, pressed blue with a thirty on it.`,`His last shot for Jules was four seconds in the helicopter door with his eyes closed in the wind. She kept it in.`]}],
   quote:{unlock:1, text:`Is he allowed to do that?`},
   ties:[{unlock:1,id:`jules`,text:`His boss, and his friend.`},{unlock:2,id:`callum`,text:`Breathed for him. Twice.`}] },

 { id:`marisol`, intro:`Marisol Tran. I'm the mechanic for the flying club. If it's got a wing and it's in Hangar Six, I've had it apart. You want an almond? Okay. When I show you a latch, you look at the latch. Skip it and the door pops open on takeoff, and you'll think you're dying. You won't be. You'll be embarrassed.`, name:`Marisol Tran`, role:`The flying club's mechanic, at Eagle.`, firstChapter:1, speaker:`Marisol`,
   look:`Vietnamese American woman, mid forties, short gray streaked hair, a pencil behind each ear, ropy forearms, dark navy fleece jacket over a gray shirt.`,
   sections:[
    {unlock:1, title:`The club's mechanic`, body:[`Marisol keeps the club's airplanes flying, eats almonds out of her hand behind the counter, and knows every quirk Biscuit has. Before she let Callum near the deice fluid, she walked him to the door and showed him the latch up top.`]},
    {unlock:2, title:`The throttle plate`, body:[`While Biscuit's frost melted in the sun, Marisol taught carb ice with a brass throttle plate out of a coffee can. If an engine runs rough, she pulls the plugs, even when she already knows why.`]}
    ,{unlock:4, title:`The phone call`, body:[`When the FAA's district office called the club about an airplane with no lights, Marisol told them every club airplane was in its hangar that night. They were.`]}
    ,{unlock:5, title:`The switch`, body:[`At the gray 172's annual she found a toggle switch under the panel that killed its lights and transponder at once. She took it out, put it in a sandwich bag, and wrote it in the logbook with her certificate number.`,`Everything she touches, she writes down.`]}
    ,{unlock:11, title:`The sign out`, body:[`On the morning of Callum's checkride, with two board members looking into their coffee, she wrote his line on the sign out sheet herself and initialed it.`]}
    ,{unlock:12, title:`Back means back`, body:[`She initialed Callum's last sign out in the margin and told him back means back.`]}
   ],
   quote:{unlock:1, text:`If it ever won't click into BOTH, you don't go.`},
   ties:[{unlock:1,id:`biscuit`,text:`Knows every squawk on her.`},{unlock:1,id:`abby`,text:`The club's instructor.`}] },

 { id:`voss`, intro:`Gage Voss. Summit Air's mine, the big hangar on the south side. I like this field, and I like the people on it, so when the flying club needed a new hangar door, I bought them one. It's only a door. I have a good memory for faces. I've seen your work, I think. Come by sometime. We'll have a coffee.`, name:`Gage Voss`, role:`Owns Summit Air, the big hangar at Eagle, 34.`, firstChapter:1, speaker:`Voss`,
   look:`Man, 34, lean, tanned in December, quiet expensive clothes with no logos, reading glasses pushed up in his hair.`,
   sections:[
    {unlock:1, title:`Summit Air`, body:[`Voss owns Summit Air, the big hangar on the ramp at Eagle, and he gives the flying club money. He's soft spoken, and he remembers everything.`,`He knew Callum on sight. He liked the Haines segment. Shame about the knee.`]},
    {unlock:2, title:`The office`, body:[`His office sits up a flight of stairs at the back of Summit's hangar, with a framed glacier on the wall and a window over the King Air. His Spanish is better than Callum's.`,`He pays in cash, and he already knew Callum wanted to fly.`]},
    {unlock:3, title:`Tucson`, body:[`He flew King Airs at night along the border once, chasing airplanes. He says the people he chased paid better than the people he worked for, and that it isn't an interesting story.`,`He tells Callum he isn't being paid to fly. He's being paid to know.`]}
    ,{unlock:5, title:`The guest`, body:[`When a polite man from Hermosillo sat in his chair, Voss stood. He folded and unfolded his reading glasses the whole time.`]}
    ,{unlock:6, title:`The pen`, body:[`When Callum asked to fly his runs, Voss told him the last pilot who sat in that chair and asked was Abby's student, Jace Whitlow, who's in Florence.`,`He signs in fountain pen. He signed Callum's solo cross country endorsements, and paid forty thousand in cash for the flight.`]}
    ,{unlock:7, title:`A date`, body:[`He texted Callum a date for the next run: Saturday, May 15.`]}
    ,{unlock:8, title:`Roses`, body:[`Near midnight on April 17 he walked into the hospital in Meeker with white roses, stood over Jules asleep in her chair, and told her brother she was very loyal.`]}
    ,{unlock:9, title:`Mr. Vela`, body:[`He tested Callum on a heading with a pencil line on a sectional. Then he accepted his best friend's offer to drive, and knew the man's name before anyone said it.`]}
    ,{unlock:10, title:`The cream one`, body:[`He texted Callum to leave from where he was, and to bring the cream one home lit. Callum had never told him where he was, or whose airplane he was flying.`]}
    ,{unlock:11, title:`A meeting`, body:[`He owes the man from Hermosillo for April, in person, at a ranch meadow on the north side of the plateau. Every way he could get there is watched. Callum sold him one that isn't.`]}
    ,{unlock:12, title:`Kyle`, body:[`He rode to his meeting in a line kid's coveralls with someone else's name on the pocket. He flew the go around exactly by the book. He left the meadow on a backboard, in handcuffs.`]}
   ],
   quote:{unlock:1, text:`Marisol. Tell the board the check cleared.`},
   ties:[{unlock:1,id:`abby`,text:`Asked if she's still leaving.`},{unlock:1,id:`marisol`,text:`The club's mechanic.`},{unlock:2,id:`callum`,text:`Thanked him by name.`},{unlock:2,id:`rourke`,text:`Works for him.`}] },

 { id:`rourke`, intro:`Rourke. I work for Mister Voss. I drive. I load. I hold your phone. You'll get it back. People like to talk in the truck. I don't mind. I don't do it.`, name:`Rourke`, role:`Works for Gage Voss at Summit Air.`, firstChapter:2, speaker:`Rourke`,
   look:`Man, 33, big, pale eyes, chapped lips, a dark softshell like a patroller's, hands in his pockets.`,
   sections:[
    {unlock:2, title:`Two words`, body:[`Rourke works for Voss at Summit Air. He's big, he's quiet, and he spends words like they cost him money. He drives, he loads, he carries, and he holds your phone.`]},
    {unlock:3, title:`Across the street`, body:[`After a night flight, Rourke's white pickup sat across the street from Callum's building in Vail with its engine running until morning. He never got out.`]}
    ,{unlock:4, title:`The lobby`, body:[`He drove two hours over the passes in the snow to lean on the counter at the Centennial FBO with a coffee and not look at anybody.`]}
    ,{unlock:5, title:`Cross Creek`, body:[`He met Callum and Tavo at the gate with three snowmobiles. When a bag split on the ice, he raked everything back with his gloves and said one word.`]}
    ,{unlock:6, title:`The back seat`, body:[`He carried a duffel out to Biscuit and buckled it into the back seat like a kid.`]}
    ,{unlock:7, title:`The brush`, body:[`On the morning of April 14 he was washing the AStar in front of Summit's hangar. He stopped and watched Callum and Abby walk out to the club's 182.`]}
    ,{unlock:8, title:`The open door`, body:[`The morning after the crash, a white helicopter with a blue stripe down its tail boom came over the rim and worked the canyon slowly, back and forth. A big man sat in its open door with binoculars.`]}
    ,{unlock:9, title:`Grouse Creek`, body:[`He drove his white pickup to a trailhead above Minturn with a rifle. He said two words to Callum, and then he drove away.`]}
    ,{unlock:10, title:`Canyonlands`, body:[`He met Callum's airplane at the tie downs in Moab, lifted a duffel out of the back seat with one hand, and left an envelope on the right seat. He didn't say anything at all.`]}
    ,{unlock:11, title:`Company`, body:[`The night before the checkride he climbed into the passenger seat of Callum's truck at the Eagle airport and slept there, with his boots on the floor mat.`]}
    ,{unlock:12, title:`The creek`, body:[`At the meadow he ran for the trees across a snow bridge over a meltwater creek. It didn't hold.`]}
   ],
   quote:{unlock:2, text:`Medic. Now.`},
   ties:[{unlock:2,id:`voss`,text:`His boss.`},{unlock:2,id:`callum`,text:`Knocked on his window.`}] },

 { id:`nestor`, intro:`My name is Nestor. I load the airplanes, at night. I have two girls, in Rifle. One is eleven, and she wants a phone. One is seven, and she plays soccer in the snow, and she's very good. I'm her father, so I'm the one to ask. On the ice, listen to me. Be careful of the water underneath.`, name:`Nestor Salgado`, role:`A loader at Summit Air. Two daughters in Rifle.`, firstChapter:2, speaker:`Nestor`,
   look:`Man, forties, small, a gray work jacket with a reflective stripe, a phone with a cracked screen.`,
   sections:[
    {unlock:2, title:`The pilots' lounge`, body:[`Nestor came off the King Air at two in the morning with a gunshot wound high in his thigh. Callum packed it and held it, and changed his dressing twice a week after that, on a cot in Summit's pilots' lounge.`,`He has two daughters in Rifle, eleven and seven. He'd seen Callum's video, like everybody.`]}
    ,{unlock:5, title:`The Hourglass`, body:[`In February a slide ran in the Hourglass under a cornice somebody had cut by hand. Callum's probe found Nestor in the debris, in a work shirt, with no coat.`]}],
   quote:{unlock:2, text:`Tú eres el del video.`},
   ties:[{unlock:2,id:`callum`,text:`Packed his wound.`}] },

 { id:`sasha`, intro:`Sasha Lennox. I haul freight out of Grand Junction, five nights a week, by myself, in a Caravan full of other people's boxes. I chew ice. It keeps me awake, and it keeps people from sitting next to me. Here's the deal. The night sky's where I work. If you do something dumb in it, I'm going to notice.`, name:`Sasha Lennox`, role:`Flies freight at night for Basalt Air Freight out of Grand Junction, 27.`, firstChapter:4, speaker:`Sasha`,
   look:`Woman, 27, cropped dark hair, freckles, wiry, a sleeve tattoo of the west half of the Denver sectional on her left forearm, a men's flight jacket with the patches picked off, a paper cup of ice.`,
   sections:[
    {unlock:4, title:`The photograph`, body:[`Sasha flies a Caravan at night out of Grand Junction five nights a week, and she has receivers on three ridges and a lens as long as a forearm. She put a photograph of Callum on the ice on the counter at Eagle, and then she kept it.`,`She roomed with Abby Strand when they were training to be instructors in Grand Junction.`]}
    ,{unlock:5, title:`The backup`, body:[`Abby picked her to take over Callum's training once Abby leaves for the airline. Abby asked if he'd ever met her. He said never.`]}
    ,{unlock:9, title:`The strip`, body:[`Sasha keeps a long dirt strip in the sage outside Fruita, with solar runway lights on a radio receiver, and a tired Cessna named Dolly with one cassette stuck in the deck. The day after the trailhead she drove over the mountains, took Callum home, and dressed his toes without a word about them.`,`Before anything else, she asked for his logbook, and then she asked where his night was.`]}
    ,{unlock:10, title:`The pen`, body:[`She read his plan for the long solo cross country with one finger, found the fuel that didn't add up, and signed the endorsement anyway. Day VFR only, she wrote. Wheels down by sunset.`]}
    ,{unlock:11, title:`What she flew`, body:[`She flew three short prep flights with Callum before his checkride and signed every one, then the endorsement for the test. She signs what she flew, she said.`]}
    ,{unlock:12, title:`The signature`, body:[`When a federal agent asked Callum whether Sasha knew about the missing stop on his May plan, he told the truth. So did she.`]}
   ],
   quote:{unlock:4, text:`Cops look at everybody who flies at night, and I fly at night.`},
   ties:[{unlock:4,id:`abby`,text:`Her old roommate.`},{unlock:4,id:`callum`,text:`Has his picture.`},{unlock:9,id:`callum`,text:`Dressed his toes.`}] },

 { id:`pryce`, intro:`Teagan Pryce, Homeland Security Investigations. I'm a special agent, out of Denver. I don't sit down, and I don't stay long. I'll put a piece of paper in front of you and ask you two questions, and I usually know one of the answers. Then I leave my card. Most people put it in a drawer.`, name:`Teagan Pryce`, role:`Special agent, Homeland Security Investigations, Denver, 31.`, firstChapter:9, speaker:`Pryce`,
   look:`Woman, 31, small, a runner's build, a black braid over one shoulder, a runner's jacket.`,
   sections:[
    {unlock:9, title:`Two sheets of paper`, body:[`She came to Callum's bed in Aurora with the 182's radar track and the search's flight restriction, and asked him two questions. He answered both with something true. She left her card.`,`On May 3 she drove out to a dirt strip near Fruita to tell him what Abby's email said, and what it didn't.`]}
    ,{unlock:10, title:`The gate`, body:[`When he didn't answer her question, she told him Abby had left him out, and that she wouldn't.`]}
    ,{unlock:11, title:`Noon`, body:[`At noon on June 5 she sat across a table in the county building from Callum and his lawyer and read a sticky note without touching it. She told him she couldn't promise him anything.`]}
    ,{unlock:12, title:`Her drawer`, body:[`She cuffed Callum herself at the meadow, in front of everyone. Two days later, in her office, she put his temporary certificate in her desk drawer, not in an evidence bag, and didn't say why.`]}
   ],
   quote:{unlock:9, text:`Why would she leave you out?`},
   ties:[{unlock:9,id:`abby`,text:`The name on Abby's email.`},{unlock:9,id:`callum`,text:`Very good at true.`}] },

 { id:`hermosillo`, intro:`Ah, you're very kind. My name isn't important. I'm from Hermosillo, a guest here, and they've given me the good chair. I love films about skiing. Where I live there's no snow, you understand, so to me these people are like astronauts. I always want to ask them the same thing. How long do you look, before you go?`, name:`The man from Hermosillo`, role:`A guest in Gage Voss's office.`, firstChapter:5,
   look:`Man, forties, elegant, a camel overcoat, legs crossed, a coffee cup in his hand.`,
   sections:[
    {unlock:5, title:`A fan`, body:[`He watched the Haines film three times and wanted to know how long Callum looked at the spine before he dropped. Then he asked how many people die in avalanches in Colorado in a winter, and whether they find all of them.`]}
    ,{unlock:10, title:`A phone call`, body:[`He called Callum on a satellite phone buried in a duffel at a desert strip. He knew the day of Callum's knowledge test, and wished him luck. Then he made him an offer.`]}
    ,{unlock:12, title:`The answer`, body:[`He called Callum once more, from the meadow, and asked if he was licensed now. He was. Callum turned the offer down, in Spanish.`]}
   ],
   quote:{unlock:5, text:`Famoso. A los famosos nadie los ve. Nada más los miran.`},
   ties:[{unlock:5,id:`voss`,text:`Sat in his chair.`}] },

 { id:`keeper`, intro:`This is a private strip. I watch it. It's me, a radio, a pickup, and about a million miles of red dirt, and I'm out of sunscreen. Nobody comes here by accident. You want to land, you turn your lights off. I get one bar of signal up on the ridge, so I watch a lot of ski movies. Don't laugh.`, name:`The man at the strip`, role:`Watches a dirt strip in the San Rafael desert.`, firstChapter:10,
   look:`Man, thirties, a sunburned neck, a rifle carried like a shovel, a radio clipped to his chest.`,
   sections:[
    {unlock:10, title:`The strip`, body:[`He keeps an old uranium era dirt strip in the Utah desert for somebody. He didn't like that Callum's airplane was lit. Then he got a look at Callum's face in the low sun and lowered the rifle a few inches. He'd watched the Haines film a hundred times.`]}],
   quote:{unlock:10, text:`You're the Haines guy.`},
   ties:[{unlock:10,id:`callum`,text:`A fan.`}] },

 { id:`talia`, intro:`Talia Haskins. I'm a pilot examiner. Before this I flew air tankers on wildfires, five seasons, one engine. People come in for a checkride and want to know if I'm the nice one. I don't know what they've heard. I'll read your logbook, every line. Then we'll go fly. I'd eat something first, if I were you.`, name:`Talia Haskins`, role:`Designated pilot examiner at Eagle, 31.`, firstChapter:11, speaker:`Talia`,
   look:`Woman, 31, freckled, sunburned forearms, a fleece vest, a pilot's watch on a canvas strap.`,
   sections:[
    {unlock:11, title:`The examiner`, body:[`Talia flew single engine air tankers for five fire seasons before she started giving checkrides. She watches how an applicant walks to the chair.`,`She asked to see Callum's feet. She asked if Voss had given him night. At the run up she asked if he was fit to fly, and let the answer be his.`]}],
   quote:{unlock:11, text:`He gave you night?`},
   ties:[{unlock:11,id:`callum`,text:`Gave him his checkride.`}] },

 { id:`simone`, intro:`Simone Adair. I'm a federal defense lawyer in Denver. Nobody calls me because they're having a good day. I take my coffee black, and I wear running shoes, because courthouses are longer than they look. Tell me the truth. Once, and early. I won't make a face. I'll write down one line, and then we'll get to work.`, name:`Simone Adair`, role:`A federal defense lawyer in Denver.`, firstChapter:11, speaker:`Simone`,
   look:`Woman, late thirties, running shoes, a legal pad, black coffee.`,
   sections:[
    {unlock:11, title:`Once, and early`, body:[`Jules found her in one phone call on a Friday afternoon. She wants the truth from a client once, early, and she got it at Jules's kitchen table.`,`She gave a federal agent a window and nothing else: Saturday, last light, west of Eagle, details at noon.`]}
    ,{unlock:12, title:`Late`, body:[`She sat beside Callum while he told federal agents everything. She called it the truth, once, late.`]}
   ],
   quote:{unlock:11, text:`The truth. Once, and early.`},
   ties:[{unlock:11,id:`callum`,text:`His lawyer.`},{unlock:11,id:`jules`,text:`Came from her phone.`}] },

 { id:`walt`, intro:`Walt Herrera. I work the front counter at the Eagle airport, two days a week. I was an airline dispatcher. I did my course in nineteen eighty five, and then I spent a career telling captains about weather they didn't care for. I'm retired. I don't recall what I had for lunch. I can give you every tail number on the ramp.`, name:`Walt Herrera`, role:`Works the FBO counter at Eagle two days a week. A retired airline dispatcher, 65.`, firstChapter:6, speaker:`Walt`,
   look:`Latino man, 65, short gray hair, reading glasses hanging on a cord, a weathered face with a few lines, a tan canvas work jacket.`,
   sections:[
    {unlock:6, title:`The counter`, body:[`Walt works the FBO counter at Eagle two days a week and remembers every tail number on the field. He did his dispatcher course in 1985 and spent a career telling captains what they didn't want to hear about the weather.`,`At the bar the night of Callum's first solo he raised a club soda, and told him one thing about his instructor.`]}],
   quote:{unlock:6, text:`Your instructor's the best weather head I've met since 1985. Listen to her.`},
   ties:[{unlock:6,id:`abby`,text:`Thinks she's the best weather head on the field.`},{unlock:6,id:`callum`,text:`Raised a glass to his first solo.`}] },

 { id:`biscuit`, intro:`That's Biscuit. She can't talk, so you get me. It's Marisol. She's a Cessna one seventy two, nineteen seventy eight, white with a maroon stripe. That's silver tape on the glare shield, and it's staying there. The fuel handle sticks, the door pops, and the tachometer lies by fifty. I wrote it all down. She's a good airplane.`, name:`Biscuit`, role:`N4791E, a 1978 Cessna 172N in the club's Hangar Six at Eagle.`, firstChapter:1,
   look:`A 1978 Cessna 172N in side view: white high wing airplane with a faded maroon stripe down the side, N4791E on the tail, wheel fairings, a red beacon on the tail.`,
   sections:[
    {unlock:1, title:`What she is`, body:[`Biscuit is N4791E, a 1978 Cessna 172N owned by the Eagle Valley Flying Club and kept in Hangar Six. She's white with a maroon stripe, and the crack in her glare shield is held together with silver tape.`]},
    {unlock:1, title:`Her quirks`, body:[`The fuel selector sticks a few degrees short of BOTH. Lift and twist and feel for the click. The door pops open at rotation unless you latch the top. The tachometer reads 50 RPM high.`]},
    {unlock:2, title:`December`, body:[`In the cold her ADS-B box faulted, and she flew placarded INOPERATIVE until the part came from Denver. The same afternoon her carburetor iced over Gypsum at twenty nine degrees.`]}
    ,{unlock:4, title:`February`, body:[`Over Bailey her alternator quit, and she flew the last half hour into Centennial on her battery. A shop there had a new one in her by noon.`]}
    ,{unlock:5, title:`March`, body:[`Freezing fog packed her fuel vent with ice and cracked the tube, and she stayed on the ground until a new one was on and signed off. At Grand Junction a rejected takeoff flat spotted her left tire down to the cord.`]}
    ,{unlock:6, title:`Leadville`, body:[`At Leadville on Callum's third solo takeoff her right door popped open at rotation, the way Marisol said it would if nobody set the top latch. He left it alone and flew the pattern.`]}
    ,{unlock:11, title:`June 5`, body:[`She carried Callum through his checkride: steep turns north of Wolcott, a simulated engine failure over a hay meadow, a no flap slip and a short field go around. Her fuel selector AD had thirteen point seven hours left on it.`]}
    ,{unlock:12, title:`The aspen`, body:[`On the evening of June 5 she carried Callum and his first passenger to a ranch meadow at eighty six hundred feet. She burned in the aspen past its far end.`]}
   ],
   ties:[{unlock:1,id:`marisol`,text:`Keeps her flying.`},{unlock:1,id:`abby`,text:`Teaches in her.`}] }
);
})();
