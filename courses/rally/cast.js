// Cast wiki for "Caution Three" (AFOQT). Each section unlocks after the reader reaches the given chapter. Chapters 1 to 12 are written: every card
// and section is safe for the chapter it unlocks at and true on every decision path. Add later sections as chapters land, and never unlock a fact before its chapter.
// Each card's intro is what its "Hear" button plays.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.cast=C.cast||[];
C.cast.push(
 { id:`noa`, intro:`I'm Noa Winslow. I sit in the right seat of a race car and tell the driver what's coming, about one second before it gets there. I'm very good at it. I got one word wrong, one time. This is the same race, the same desert, and a much worse car.`, name:`Noa Winslow`, role:`Reads the page. 28, from Kanab, Utah. You.`, firstChapter:1, speaker:`Noa`,
   look:`Woman, 28, cropped dark hair, green eyes, sun lines, a scar across each palm, a pencil behind her ear, a dusty race suit with the sleeves tied at the waist.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Noa grew up in Kanab, Utah, where her mom draws the jeep trail maps they sell in gas stations. She was six when she started riding along and calling out the miles.`,`She puts one pencil dot by every danger mark on the page, the night before. When she's done with hers, she does Paz's.`]},
    {unlock:1, title:`Two years ago`, body:[`Her husband, Tate, was driving. She said two. They showed her the page afterward, and there were three. He died two stages short of the sea.`]},
    {unlock:2, title:`The edge`, body:[`In a dust storm on Thursday she read Barbara's dial out loud when nobody could see the ground. She talked a lost helicopter right side up by looking at it. Then she stood in front of a car with a wedding plate.`]},
    {unlock:3, title:`The ring`, body:[`She keeps her wedding ring on a bootlace around her neck, because it catches when she's working. On Saturday morning she put it on her right hand.`]},
    {unlock:4, title:`Ninety five`, body:[`The new page for Sunday said 31 at the bottom, and her card said 95. She looked it up three times at the side of the road. It took four minutes, and nobody else stopped.`]},
    {unlock:5, title:`Fourteenth`, body:[`On Monday she and Rémy ran fourth for the day, out of a car that was dead last on Wednesday. She put her fist in the air before she could stop it.`]},
    {unlock:6, title:`N. WINSLOW`, body:[`On Tuesday the man with the chalk wrote her name on the board. They don't usually put the navigator.`]},
    {unlock:7, title:`The report`, body:[`She's carried it in her bag for two years. It's one page, and it's gone soft along the folds. On Wednesday she read it out loud for the first time.`]},
    {unlock:8, title:`One dot for every mark`, body:[`She reads Paz's page out loud while she's marking it, so Paz will know what's coming. At the bottom she writes something, and signs it N.`]},
    {unlock:9, title:`Three hundred and eighty six kilometers`, body:[`There isn't a road to the strip, only a page for the trucks. She's read it twice, and she's got it on her board.`]},
    {unlock:10, title:`Twenty five kilometers`, body:[`On Friday, past the last crest, Rémy asked her what was next. It took her a minute. She told him.`]},
    {unlock:11, title:`Five bends`, body:[`Uncle Baye drew a road on her good arm on Friday night, with her own pencil. He did it with his eyes shut.`]},
    {unlock:12, title:`Four thousand, seven hundred and fifty two`, body:[`She takes a hundred and thirty two steps to a hundred meters. She's known that since she was about ten.`]}
   ]},
 { id:`remy`, intro:`I drive. Noa tells me where, and I go there. People say I'm hard on navigators. It isn't true. I am very soft on them. It's the ground that's hard.`, name:`Rémy Vasseur`, role:`The driver, 30, from Marseille.`, firstChapter:1, speaker:`Rémy`,
   look:`Man, 30, six foot two, black curls, a nose that's been broken, a slow smile, strong forearms, a torn T-shirt and a race suit rolled to the waist, an orange in one hand.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Rémy was Tate's best friend. He laughs when it's bad, and when it's worse he peels an orange. Three navigators have ridden with him and gone to the hospital, and they all send him Christmas cards.`,`He didn't call anybody before he called Noa.`]},
    {unlock:2, title:`Three pumps`, body:[`Barbara's brakes got bent on Wednesday, and he told Sully it was his fault. It takes three pumps to stop her now, and sometimes four.`]},
    {unlock:3, title:`Forthright`, body:[`On Wednesday night he told Arnaud about Noa's hand, and asked him to send her home. When she asked him about it, he said yes. He didn't say he was sorry.`]},
    {unlock:4, title:`The other glove`, body:[`His feet were still wrapped up when he got behind a rolling car on the airplane. That morning he only had one pair of gloves, so he gave Noa the right one.`]},
    {unlock:5, title:`Cards`, body:[`He's very bad at cards. He once lost his watch, his boots and all his money in an hour and a half, and he told everybody what he was holding.`]},
    {unlock:6, title:`Ninety six`, body:[`They won a day. He ran in a circle carrying Noa, and then he went back three times to look at her name.`]},
    {unlock:7, title:`Check for leaks`, body:[`Tate taught him English off a truck manual, one part at a time. The first thing he could say to a girl was check for leaks.`]},
    {unlock:9, title:`Without a page`, body:[`He can drive with three wheels, and he can drive with no lights. He told her on the first day what he can't drive with.`]},
    {unlock:10, title:`Once`, body:[`He asked her to open the page one time, and then he said that he wouldn't ask again.`]},
    {unlock:12, title:`One hand`, body:[`A truck door shut on his right hand on Saturday morning, and two of the fingers won't close. He starts the car with his left.`]}
   ]},
 { id:`paz`, intro:`Hi! I'm Paz. Number sixty one. I've got a motorcycle, a sleeping bag and four bucks, and I'm going to beat people with helicopters. Hey, do you have any gum? Do you know what seven ninths is?`, name:`Paz Winslow`, role:`Motorcycle rider, number 61. 26, from San Diego.`, firstChapter:1, speaker:`Paz`,
   look:`Woman, 26, small and strong, a long dark braid, a gold tooth, a sunburn in the shape of goggles, a yellow race vest with 61 on it, a motorcycle helmet under one arm.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Paz is Tate's little sister. She turned up on Noa's couch at nineteen with a motorcycle and a trash bag full of clothes, and she never left. She calls Noa Win.`,`She's got no team and no money, and she sleeps under Barbara. The sticker on her gas tank says YOUR NAME HERE.`]},
    {unlock:1, title:`The final's in January`, body:[`She's one algebra class away from finishing her degree. Her flash cards are stuck all over the car with gum. If you miss one, you owe her a hotel soap, in the paper.`]},
    {unlock:2, title:`Thirtieth`, body:[`She sat out the storm behind her motorcycle with a man who'd lost his jacket. She'd given him hers. Arnaud fixed her time that night. She's thirtieth.`]},
    {unlock:3, title:`Refund`, body:[`She bought a goat from a woman who didn't own it. She named him Refund. That night she led a truck full of armed men away from the tents, with every light on and the goat on her gas tank.`]},
    {unlock:4, title:`Fifteenth`, body:[`She's fifteenth, and it's on her helmet, on a piece of tape. On Sunday she stopped for a man with a broken collarbone and sat down next to him before anybody could ask.`]},
    {unlock:5, title:`Hitchhiking`, body:[`She's sixth. Her tank was six miles short on Monday, and Noa ran out to the start line and taped a bottle of gas to her bike.`]},
    {unlock:6, title:`Birdhouses`, body:[`She wants to teach shop in a high school. She's told Noa, and she's told the goat.`]},
    {unlock:8, title:`The card box`, body:[`It's an old recipe box of Noa's mom's, with a rooster on the lid. It's where Paz keeps the cards that aren't stuck to the car.`]}
   ]},
 { id:`arnaud`, intro:`Good evening. I am Arnaud Delorme. I make the route, I type the pages, and I apologize for the coffee. Everything you need to know about tomorrow is on the paper. Please read it.`, name:`Arnaud Delorme`, role:`Race director, 47, from Lyon.`, firstChapter:1, speaker:`Arnaud`,
   look:`Man, 47, lean, silver at the sides, a linen shirt, reading glasses on a string, a paper coffee cup in each hand.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Arnaud's run the Azimuth for eighteen years. He types every page of the route himself, on a typewriter, and he's careful with his adjectives. If he types BAD, you bring a doctor.`]},
    {unlock:2, title:`Behind the generator`, body:[`He strapped Noa's broken wrist himself on Thursday night, and he didn't send her home.`]},
    {unlock:3, title:`Last year's promises`, body:[`A teacher came two days on a bus to read him what he'd promised her village: a pump, two hundred books, a road. That night armed men came through the camp asking for him by name.`]},
    {unlock:5, title:`The form`, body:[`He plays cards with anybody, until one in the morning. When nobody would let Rémy start a race, Arnaud sent him the form already filled out.`]}
   ]},
 { id:`joaquim`, intro:`I'm Joaquim. I'm winning, I think. Somebody will tell me. If you see a white car upside down, tell the girl in it she owes me twenty euros.`, name:`Joaquim`, role:`Motorcycle rider, 31, from Lisbon.`, firstChapter:1, speaker:`Joaquim`,
   look:`Man, 31, sleepy eyes, a mustache, handsome and in no hurry, sitting sideways on a parked rally motorcycle.`,
   sections:[
    {unlock:1, title:`Twenty euros`, body:[`Joaquim won the first day and looked like he'd done it lying down. He bet Noa twenty euros that she won't get to the sea in Barbara. She doesn't have twenty euros.`]},
    {unlock:4, title:`The boat`, body:[`He's bought a boat. It's thirty one feet, with a kitchen and a bed, and it's up on blocks in somebody's yard. He can't swim. He's going to stay where it's shallow.`]}
   ]},
 { id:`sully`, intro:`I'm Sully. I fix her. The car, I mean. I'm fine, it's just dusty in here. Did you check your belts? Can I check your belts?`, name:`Sully`, role:`Noa and Rémy's one mechanic, 34, from Bakersfield, California.`, firstChapter:1, speaker:`Sully`,
   look:`Man, 34, enormous, a big beard, small careful hands, greasy coveralls, red eyes, a ratchet.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Sully cries at seat belts. He goes around the bolts on the seats three times. He built the last car, too.`]},
    {unlock:4, title:`Four pumps`, body:[`He got on the radio on Sunday to tell them one more thing about the brakes. When they're hot it isn't three pumps. It's four.`]},
    {unlock:10, title:`The centerline`, body:[`The television people flew him to the strip on Friday afternoon. He sat down in front of the airplane, and he kept on doing it.`]},
    {unlock:11, title:`Joaquim's name`, body:[`He's got two things inside his shirt now. He took Paz home on Friday night, with his arm over her.`]}
   ]},
 { id:`ilaria`, intro:`Ilaria Corso. I drive the clean one. I used to date Rémy, and I tell everyone, because otherwise he will, and he tells it badly.`, name:`Ilaria Corso`, role:`Rival driver, 31, from Turin.`, firstChapter:1, speaker:`Ilaria`,
   look:`Woman, 31, high cheekbones, dark hair pulled back, a spotless white race suit, a silver lighter in her hand and no cigarette.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Ilaria drives for the richest team in the race. Her car's clean, and so is she. She has a lighter and she doesn't smoke.`]},
    {unlock:2, title:`The wrong way`, body:[`She got turned around in the storm and drove straight at the edge of a plateau. She stopped with her hood against Noa's knees.`]},
    {unlock:3, title:`Four years`, body:[`She had four years of Rémy. She told Noa one true thing about him, and she tucked in her collar.`]},
    {unlock:12, title:`One question`, body:[`On Saturday morning she asked Noa one question, and Noa didn't have an answer.`]}
   ]},
 { id:`birgit`, intro:`This is Birgit. I fly the medical helicopter. If you can hear me, that's good. If you can see me, please tell me which way up I am. One moment. I'm eating.`, name:`Birgit`, role:`Flies the medical helicopter, 33, from Norway.`, firstChapter:2, speaker:`Birgit`,
   look:`Woman, 33, white blond crew cut, freckles, a white flight helmet under one arm, half a sandwich in her other hand.`,
   sections:[
    {unlock:2, title:`Who she is`, body:[`Birgit flies for the race's doctors. She's precise, and she's always eating. In the storm on Thursday she lost the ground, and Noa told her which way she was leaning. She was about to be upside down. She hates that.`]},
    {unlock:6, title:`The fork`, body:[`She'll explain anything if you give her something to explain it with. She used Noa's fork, and Noa's eggs.`]},
    {unlock:11, title:`The little book`, body:[`She writes down what she saw, and she puts the time. If you tell her something that isn't so, she'll write that down, too.`]},
    {unlock:12, title:`Six thirty five`, body:[`She left the strip on Saturday in the first light there was, with Arnaud next to her and not a lot of gas.`]}
   ]},
 { id:`dassine`, intro:`I'm Dassine. I run a crew. We go ahead, and then you come, and then you say how easy the road was. You're welcome. Is this anybody's bread?`, name:`Dassine`, role:`Runs a crew that goes ahead of the race, 30.`, firstChapter:3, speaker:`Dassine`,
   look:`Woman, 30, tall, silver rings, a dark blue headscarf, one work boot and one carbon running blade painted yellow, eating a piece of flat bread.`,
   sections:[
    {unlock:3, title:`Leaning`, body:[`Dassine put her shoulder against a falling car and held it until Rémy was out from under it. She wasn't helping. She was leaning. If you ask about her foot, she'll tell you she lent it to somebody.`]},
    {unlock:5, title:`Eleven villages`, body:[`The race pays 240,000 dollars a year to eleven villages, and hers is one of them. It pays for her crew, too.`]},
    {unlock:11, title:`Follow me`, body:[`She said to stay on her lights as long as they could. She didn't say anything else.`]},
    {unlock:12, title:`Fifty`, body:[`Her truck does fifty, so she comes along behind. Her crew went around on Friday with the water, and they're at the other end.`]}
   ]},
 { id:`florian`, intro:`I'm Florian. I start the race. I have read the rulebook, both parts. Please stay behind the line. Ten. Nine.`, name:`Florian`, role:`The start marshal, 27, from Bern.`, firstChapter:5, speaker:`Florian`,
   look:`Man, 27, white zinc on his nose, a marshal's vest, a stopwatch in one hand and a rulebook under his arm.`,
   sections:[
    {unlock:5, title:`Who he is`, body:[`Florian drops the flag every morning. He's so scared of getting it wrong that he counts out loud.`]},
    {unlock:8, title:`His own tape`, body:[`If there's a paper to be carried across the camp at four in the morning, it's Florian who carries it.`]},
    {unlock:12, title:`Fifteen minutes`, body:[`That's the penalty for a false start. He knew it without looking it up.`]}
   ]},
 { id:`baye`, intro:`They call me Uncle Baye. I'm not everybody's uncle. I used to drive a truck. Quiet, please, there's a song on.`, name:`Uncle Baye`, role:`Dassine's uncle, 66.`, firstChapter:3, speaker:`Uncle Baye`,
   look:`Man, 66, white beard, a gray cardigan with a small radio in the pocket, very light eyes.`,
   sections:[
    {unlock:3, title:`Approximate`, body:[`There's an army map on the door of the clinic truck. He stood in front of it with his hands on a steering wheel that wasn't there, and he found something he didn't agree with.`]},
    {unlock:11, title:`Two years`, body:[`He was nineteen, and he drove the army's water truck. If you ask him if a road's still there, he'll ask you where it would go. If you ask him if it's clear, he'll tell you to ask Dassine.`]},
    {unlock:12, title:`The knob on the left`, body:[`He gave Noa his little radio through the window of the car. It doesn't carry far. The knob on the left is the music.`]}
   ]},
 { id:`barbara`, intro:`She doesn't talk. She makes a noise. Then she makes a different noise, and that's when you pull over.`, name:`Barbara`, role:`The car. Number 217.`, firstChapter:1, speaker:`Noa`,
   look:`A small white two seat desert race buggy, badly painted, dented, with the number 217 on the door, one headlight and no windshield.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Barbara's five years old. They bought her used, from a man who'd set her on fire. She's named for Rémy's grandmother, who also overheats.`]}
   ]}
);
})();
