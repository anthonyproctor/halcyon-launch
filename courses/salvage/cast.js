// Cast wiki for "No Cure, No Pay" (PMP). Each section unlocks after the reader reaches the given chapter.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.salvage=D.salvage||{};
C.cast=C.cast||[];
C.cast.push(
 {
   id:`tamsin`,
   intro:`I'm Tamsin Pascoe. When a ship's dying and everybody sensible has got off her, I get on. This one's lying on her side on a rock in the Atlantic, and I've got twenty eight days. If she doesn't float, I don't get paid. I haven't spoken to my twin in two years, and he's holding my rope. Oh, and something in there's knocking.`,
   name:`Tamsin Pascoe`,
   role:`Salvor, 30. The narrator.`,
   firstChapter:1,
   speaker:`Tamsin`,
   look:`Woman, 30, tall, strong shoulders, dark hair hacked short with rope scissors, a chipped front tooth she never fixed, gray eyes, grease on her neck.`,
   sections:[
     {
       unlock:1,
       title:`Who she is`,
       body:[
         `She gets on ships that everybody else has got off. She's from Falmouth, she thinks about everything in weight, and she gets funnier when she's scared.`,
         `Two years ago she lost a tug, the <i>Marigold</i>, with her dad aboard. The helicopters stopped coming after that.`
       ]
     },
     {
       unlock:1,
       title:`Sunday, October 3`,
       body:[
         `She signed for the <i>Halcyon</i> on terms that pay nothing unless the ship's saved. She's got 28 days, which is fifty four tides, and only the last few are big enough. At twenty to six that evening she saw a light in a window ten feet under the water.`
       ]
     }
   ],
   quote:{unlock:1, text:`It said no cure, no pay. That's not a threat. It's just the whole contract.`},
   ties:[{id:`jory`, unlock:1, text:`Her twin. They hadn't spoken in two years.`}]
 },
 {
   id:`jory`,
   intro:`Jory Pascoe. I work for the ship's insurer, and I'm Tamsin's twin. I'm the elder, by eleven minutes, and I do think it shows. I count the waves on our dad's watch, so that somebody does. She'll tell you I'm cross with her. I've brought a good coat to a shipwreck to hold a rope for her. You can decide.`,
   name:`Jory Pascoe`,
   role:`Works for the ship's insurer, 30. Tamsin's twin.`,
   firstChapter:1,
   speaker:`Jory`,
   look:`Man, 30, the same gray eyes as his sister, tidy, dark hair, reading glasses pushed up on his head, a good wool coat that's getting ruined.`,
   sections:[
     {
       unlock:1,
       title:`Who he is`,
       body:[
         `Eleven minutes older, and he mentions it. He's mild and careful, and funny when you've stopped expecting it. He's left handed and hangs everything backward.`
       ]
     },
     {
       unlock:1,
       title:`The watch`,
       body:[`He wears their dad's watch. He counts the wave sets on it, nine minutes apart.`]
     }
   ],
   quote:{unlock:1, text:`I'm not cross. I'm holding the rope.`},
   ties:[{id:`tamsin`, unlock:1, text:`His twin. He had the rope when she landed.`}]
 },
 {
   id:`selby`,
   intro:`Hello, it's Bastian. Bastian Selby. The Halcyon's my ship, I'm afraid. I'm no use on a wreck, I'd only be in the way, so what I do is call people up and ask how they're getting on. Have you eaten? Nobody ever has. Go and get something hot, love, and call me back after. I'll be up.`,
   name:`Bastian Selby`,
   role:`Owner of the Halcyon, 43.`,
   firstChapter:1,
   speaker:`Selby`,
   look:`Man, 43, big and rumpled, sandy hair, one bad shoulder, kind eyes.`,
   sections:[
     {
       unlock:1,
       title:`The owner`,
       body:[
         `A tired, kind voice on the phone. He called Tamsin when nobody else would, and he asked if she'd had breakfast.`
       ]
     },
     {
       unlock:4,
       title:`In person`,
       body:[`He came out to the wreck on Friday to say thank you, in his good shoes.`]
     }
   ],
   quote:{unlock:1, text:`Is it awful?`},
   ties:[{id:`tamsin`, unlock:1, text:`He hired her.`}]
 },
 {
   id:`una`,
   intro:`Skarra harbor. This is Una MacAulay, harbormaster. I read the notices to mariners at ten. If there's a light out, I'll say so, and if there's a gale coming, I'll say that, and I'll use the same voice for both. You'd do well to stay on for the end. That's when I say what's in at the shop.`,
   name:`Una MacAulay`,
   role:`Harbormaster on Skarra, 50.`,
   firstChapter:1,
   speaker:`Una`,
   look:`Woman, 50, straight backed, a long silver braid, an old oilskin.`,
   sections:[
     {
       unlock:1,
       title:`The voice on the radio`,
       body:[`She reads the notices for Skarra harbor: the broken pier light, the wreck, the rocket range and the lamb.`]
     },
     {
       unlock:2,
       title:`Two candles`,
       body:[
         `She'd lit one for each of the drowned, and she came out with forty boats to ask which one to blow out. She can shut the harbor. She brought thirty people, a generator and the school's slates.`
       ]
     }
   ],
   quote:{unlock:1, text:`She'll not come out on a small one.`},
   ties:[{id:`murdo`, unlock:2, text:`Her son.`}]
 },
 {
   id:`greer`,
   intro:`Greer. I'm the government's salvage officer. If I give an order about a ship, it's done there and then, and you can shout at me afterward. I'm here for the oil. I don't want any of it in the sea. I've got three other wrecks on and a dentist waiting, so tell me the worst bit first, would you?`,
   name:`Greer`,
   role:`The government's salvage officer, 44. They/them.`,
   firstChapter:1,
   speaker:`Greer`,
   look:`Person, 44, close cropped gray hair, shirtsleeves in any weather.`,
   sections:[
     {
       unlock:1,
       title:`The last word`,
       body:[
         `Greer can give an order about the ship on the spot, and it stands. They came down a helicopter wire in shirtsleeves and asked who was bleeding.`
       ]
     }
   ],
   quote:{unlock:1, text:`I'm the government. Who's bleeding?`},
   ties:[{id:`tamsin`, unlock:1, text:`Can overrule her, and said so.`}]
 },
 {
   id:`zadie`,
   intro:`I'm Zadie, I'm the naval architect. I work out why ships fall over, and what it'd take to make one change its mind. It's all weight, and where the weight is. Give me the angle and I'm happy. Don't tell me it's about sixty, though. Is it sixty? Go and look again. I'll wait. I've got plenty of pencils.`,
   name:`Zadie`,
   role:`Naval architect, 27.`,
   firstChapter:1,
   speaker:`Zadie`,
   look:`Woman, 27, tall, braids in a bobble hat, a pencil behind each ear.`,
   sections:[
     {
       unlock:1,
       title:`About`,
       body:[
         `She knows why ships fall over. She worked out that the <i>Halcyon</i> stops fighting them at fifty two degrees. About. She hated saying about.`
       ]
     }
   ],
   quote:{unlock:1, text:`If I give you Thursday, I'm making it up.`},
   ties:[{id:`tamsin`, unlock:1, text:`Working for her.`}]
 },
 {
   id:`dov`,
   intro:`Dov. I run the divers. I have three, and I had three yesterday, and that is the job. If one of them doesn't like something, we stop. Nobody has to say why, and nobody laughs. I tell you a thing one time. So listen the first time. It's cheaper.`,
   name:`Dov`,
   role:`Dive supervisor, 35.`,
   firstChapter:1,
   speaker:`Dov`,
   look:`Man, 35, compact, shaved head, strong forearms.`,
   sections:[
     {
       unlock:1,
       title:`Once`,
       body:[
         `He runs three divers and says everything once. His crew stops for anybody's doubt, and nobody's allowed to laugh.`
       ]
     }
   ],
   quote:{unlock:1, text:`It's in a hurry.`},
   ties:[{id:`tamsin`, unlock:1, text:`Working for her.`}]
 },
 {
   id:`murdo`,
   intro:`Murdo MacAulay, I'm on the crane! You'll hear me before you see me. I do sing, aye. Nobody's asked me to, and one or two have asked me not to. If you're ever dangling off something and a big hook comes down past your nose, that's me, pal. Just clip on, and I'll find you somewhere nice to sit.`,
   name:`Murdo MacAulay`,
   role:`Crane operator, 26.`,
   firstChapter:1,
   speaker:`Murdo`,
   look:`Man, 26, red hair, huge hands, no hood in any weather.`,
   sections:[
     {
       unlock:1,
       title:`The hook`,
       body:[
         `He put a loop of strap in a hanging man's hand, off the end of a crane hook, like he was passing him a cup of tea, and he didn't stop singing.`
       ]
     },
     {unlock:4, title:`Good morning`, body:[`He's teaching Tamsin to say it in Gaelic.`]}
   ],
   quote:{unlock:1, text:`Is this one yours?`},
   ties:[{id:`una`, unlock:2, text:`His mother.`}]
 },
 {
   id:`ines`,
   intro:`I am Inês Duarte, second officer of the Halcyon. It's written with a hat on the E. People leave off the hat, and I put it back. I have a flashlight and the top bunk, and I've been winning at tic tac toe. She thinks I cheat. She's on the other side of the glass, so what can she do?`,
   name:`Inês Duarte`,
   role:`Second officer of the Halcyon, 28.`,
   firstChapter:2,
   speaker:`Inês`,
   look:`Woman, 28, small and strong, black curls, a burn scar on one wrist.`,
   sections:[
     {
       unlock:2,
       title:`Behind the glass`,
       body:[
         `She's been in the last corner of a cabin since the ship went over, on the end of the top bunk with a flashlight. She breathed on the window and put the hat back on her name with one finger.`,
         `She can't hear anything through the steel. One flash is yes and two is no.`
       ]
     },
     {
       unlock:2,
       title:`How she plays`,
       body:[`She cheats at tic tac toe, and she'd like a cheese sandwich. No onion.`]
     },
     {
       unlock:3,
       title:`The way she goes`,
       body:[`She knows her way across the bridge in the dark. It's the way she goes when she's late.`]
     }
   ],
   quote:{unlock:2, text:`I KNOCK ALL DAY`},
   ties:[{id:`tamsin`, unlock:2, text:`On the other side of the glass.`}]
 },
 {
   id:`kester`,
   intro:`I'm Kester. I was first officer on the Halcyon. I've brought soup out for everybody, and real mugs, because it doesn't taste right out of plastic. Do take one. They're hot, so hold it by the handle. If I'm slow to answer you, I'm sorry. I like to get a thing right. I would like the mugs back, when you've finished.`,
   name:`Kester`,
   role:`First officer of the Halcyon, 36.`,
   firstChapter:2,
   speaker:`Kester`,
   look:`Man, 36, lean, very neat, very still.`,
   sections:[
     {
       unlock:2,
       title:`The soup`,
       body:[
         `He got the twelve of them off the ship. He came out to the wreck with soup and real mugs. Whatever you say to him, you wait a second for the answer.`
       ]
     }
   ],
   quote:{unlock:2, text:`She'd have been so tired.`},
   ties:[{id:`selby`, unlock:2, text:`Works for him.`}]
 },
 {
   id:`diver`,
   intro:`I'm one of Dov's three. You'll not see much of me. I'm the bubbles. It's black down there, and you do most of it by feel, so I couldn't tell you what color the ship is. When Dov says down, I sit down, wherever I am. I've sat in some terrible places. It was a puddle, last time.`,
   name:`The diver`,
   role:`One of Dov's three.`,
   firstChapter:2,
   speaker:`Diver`,
   look:`Woman, 30s, square shouldered, short wet hair, one fingernail missing.`,
   sections:[
     {
       unlock:3,
       title:`Bottom clip`,
       body:[`She dives for Dov. She lost a fingernail to the bottom clip, and then she went back down.`]
     },
     {
       unlock:6,
       title:`Effie`,
       body:[`That's her name. Vic's the one who kept doing her clip up again.`]
     }
   ],
   quote:{unlock:3, text:`Every time I got it undone it did itself up again.`},
   ties:[{id:`dov`, unlock:2, text:`Dives for him.`}]
 },
 {
   id:`fraser`,
   intro:`Fraser. I mind a radar for the rocket range, nights mostly, in a hut at the far end of Skarra. It's me and a kettle and whatever's going by. I can't tell you what I've seen. I can tell you there's a form. If you've walked all the way out here in the dark, you'd better have a cup of tea first.`,
   name:`Fraser`,
   role:`Minds a radar at the rocket range, 33.`,
   firstChapter:5,
   speaker:`Fraser`,
   look:`Man, 33, dark hair, very dark eyes, a broken nose, a wool sweater with a hole in it.`,
   sections:[
     {
       unlock:5,
       title:`The hut`,
       body:[
         `He works nights on the headland at the far end of Skarra, under a radar dish, and he grew up speaking Gaelic.`
       ]
     }
   ],
   quote:{unlock:5, text:`You'll be the wreck.`},
   ties:[]
 },
 {
   id:`quietdiver`,
   intro:`Basia. I dive for Dov. I come from Gdynia. My English is, I think, forty words, and when I'm tired, ten. In the water is good. In the water nobody has English. On the boat everybody talks, very fast, and says, yes, love, in a minute. I know this one. Minute is long.`,
   name:`Basia`,
   role:`The quiet diver, the third of Dov's three.`,
   firstChapter:6,
   speaker:`Quiet diver`,
   look:`Woman, 20s, pale hair in a short braid, watchful.`,
   sections:[
     {
       unlock:6,
       title:`Forty words`,
       body:[`She's from Gdynia, and she doesn't have much English. She's fine in the water, where nobody talks.`]
     }
   ],
   quote:{unlock:6, text:`Is not there.`},
   ties:[{id:`dov`, unlock:6, text:`Dives for him.`}]
 },
 {
   id:`maureen`,
   intro:`Hello, my bird, it's Maureen, down in Falmouth. I was married to Wilf. I call Tamsin once a year, on the day, and I don't keep her long. She thinks I don't know who sends me an envelope on the first of the month. Well, it comes with fish scales in it. I've never said. I just give the mailman a look.`,
   name:`Maureen`,
   role:`Wilf's widow, in Falmouth.`,
   firstChapter:7,
   speaker:`Maureen`,
   look:`Woman, 60s, short gray hair, a cardigan, reading glasses on a chain.`,
   sections:[
     {
       unlock:7,
       title:`The day`,
       body:[`She calls Tamsin once a year, and she knows whose envelopes smell of fish.`]
     }
   ],
   quote:{unlock:7, text:`Yours comes on the first.`},
   ties:[]
 },
 {
   id:`norrie`,
   intro:`Good day to you. I'm Norrie. I farm the salmon here on Skarra, and I've a tank of diesel that you could park next to a bus. I'm never in a hurry. If you want something off me, I'll have a wee look at what you've brought, and I'll not say a bad word. Then I'll ask what else you've got.`,
   name:`Norrie`,
   role:`A salmon farmer on Skarra.`,
   firstChapter:7,
   speaker:`Norrie`,
   look:`Man, about 70, white stubble, a boiler suit, slow and careful.`,
   sections:[
     {unlock:7, title:`The tank`, body:[`He's got a diesel tank the size of a bus, and he isn't short of a boat.`]}
   ],
   quote:{unlock:7, text:`What else have you got?`},
   ties:[]
 },
 {
   id:`surveyor`,
   intro:`I look at wire. That's the job, and I've come over from Aberdeen to do it. I go along it on my knees, every foot, with my bare hands, because a hand'll find what a lamp won't. I bring my own bit of carpet. It's two hours. Ask me at one hour, and I'll tell you it's two.`,
   name:`The surveyor`,
   role:`Checks wires for a living.`,
   firstChapter:8,
   speaker:`Surveyor`,
   look:`Man, 60s, narrow, gray, big scarred hands, a lamp around his neck and a square of carpet under his arm.`,
   sections:[
     {
       unlock:8,
       title:`The square of carpet`,
       body:[
         `He's come out from Aberdeen to go over the winch wire on his knees, every foot of it, with his hands. It takes him two hours and he won't be hurried.`
       ]
     }
   ],
   quote:{unlock:8, text:`I'd say three, till I've finished.`},
   ties:[{id:`tamsin`, unlock:8, text:`She signs under him.`}]
 },
 {
   id:`pumphand`,
   intro:`Angus. I look after the pumps. When they're running nobody knows I'm here, and that suits me fine. I'm not a big talker. I did have the football on, or I was trying to. You wouldn't think you could get in much bother that way, looking for a soccer score. You'd be surprised.`,
   name:`Angus`,
   role:`The pump hand.`,
   firstChapter:8,
   speaker:`Pump hand`,
   look:`Man, 40s, big and quiet, a dark beard, shadows under his eyes.`,
   sections:[
     {
       unlock:8,
       title:`The soccer score`,
       body:[`He looks after the pumps. He was only trying to find the soccer score on his phone.`]
     }
   ],
   quote:{unlock:8, text:`I thought somebody would say.`},
   ties:[{id:`tamsin`, unlock:8, text:`Works for her.`}]
 },
 {
   id:`lorne`,
   intro:`Lorne. I've the tug Bryony, and two bad knees, and a carrier bag of love stories. I'll not hear a word against them. Somebody always turns up in the rain. I knew Tamsin's father forty years. I taught that girl to swear, and I'm told she's kept it up. No, I'll not say what I charge. Did anybody ask?`,
   name:`Lorne`,
   role:`Skipper of the tug Bryony.`,
   firstChapter:9,
   speaker:`Lorne`,
   look:`Man, 58, big gray beard, bad knees, a thick sweater and a carrier bag of paperbacks.`,
   sections:[
     {
       unlock:9,
       title:`A bag of love stories`,
       body:[
         `He knew Tamsin's dad for forty years. He sat behind her every day of the inquiry, with a book. He taught her to swear.`
       ]
     }
   ],
   quote:{unlock:9, text:`Did I ask?`},
   ties:[{id:`tamsin`, unlock:9, text:`He's known her since she was small.`}]
 },
 {
   id:`tugskipper`,
   intro:`Come aboard, mind the gap, it moves. You'll have been sent by my nephew. He does the ropes for the ferry, and he can't keep a thing to himself. She's a good old tug. She's a bit short of crew, there's just me, so I've stopped bothering with boots. If something rolls at you, get your back against it. It does that.`,
   name:`The uncle`,
   role:`He's got an old tug and nobody to crew it.`,
   firstChapter:9,
   speaker:`Tug skipper`,
   look:`Man, about 60, thin, gray stubble, a cardigan, slippers on deck.`,
   sections:[
     {
       unlock:9,
       title:`Slippers`,
       body:[`He's laid up off Uist with one lamp on. His nephew does the ropes for the ferry, and tells people things.`]
     }
   ],
   quote:{unlock:9, text:`It does that.`},
   ties:[{id:`tamsin`, unlock:9, text:`He's got something she needs.`}]
 },
 {
   id:`newhand`,
   intro:`Hello. Sorry. I'm the new one. It's my second day. I'm nineteen. Nobody said to bring a coat, so that's my own fault really. I'm not cold. I don't know what most of this is called yet. If I see something funny I just say it, and then I go red. I'm probably doing it now.`,
   name:`The new one`,
   role:`Nineteen, and new.`,
   firstChapter:10,
   speaker:`New hand`,
   look:`Person, 19, slight, short brown hair, big ears, a thin hoodie, arms wrapped around themselves.`,
   sections:[
     {
       unlock:10,
       title:`Second day`,
       body:[`The yard sent them over with no coat. They say what they see, and they go red when they say it.`]
     },
     {
       unlock:12,
       title:`The tag board`,
       body:[`Their name's Wren. Nobody had asked. They went into the sea after Una, in Murdo's jacket, and they held on to her and the boom.`]
     }
   ],
   quote:{unlock:10, text:`Can I put one?`},
   ties:[{id:`tamsin`, unlock:10, text:`Works for her.`}]
 },
 {
   id:`hammerman`,
   intro:`I hit things with a hammer. Then I listen. Good steel rings and bad steel doesn't, and folk will argue with me, but they'll not argue with that. I'm from Peterhead. I came out here behind a tug, and I was sick the whole road. I'm not here to be liked. Wheesht a minute. Listen.`,
   name:`The man with the hammer`,
   role:`He's from Peterhead, and he checks things.`,
   firstChapter:10,
   speaker:`Man with the hammer`,
   look:`Man, 50s, square, bald, ear defenders around his neck, a small hammer in his hand.`,
   sections:[
     {
       unlock:10,
       title:`The hammer`,
       body:[`He hits a thing and he listens to it. He came out behind a tug and he was sick all the way.`]
     }
   ],
   quote:{unlock:10, text:`Listen.`},
   ties:[{id:`tamsin`, unlock:10, text:`He doesn't mind if she likes him.`}]
 },
 {
   id:`cook`,
   intro:`I'm the cook on the Bryony. It's soup, mostly. It's the one thing that stays in a mug in a big sea. I've two little girls at home, and they won't touch it. They'll have toast. I've got one pot, and it's a very big one, and it's always on. Get that down you. There's more.`,
   name:`The cook`,
   role:`Cooks on the Bryony.`,
   firstChapter:12,
   speaker:`Cook`,
   look:`Man, 40s, round, tired, a striped apron over a fleece.`,
   sections:[{unlock:12, title:`Soup`, body:[`He's got two little girls and a very big pot.`]}],
   quote:{unlock:12, text:`Ask me in the harbor.`},
   ties:[{id:`lorne`, unlock:12, text:`Works on his tug.`}]
 },
 {
   id:`oldman`,
   name:`The old man`,
   role:`Sits on the pier at Skarra.`,
   firstChapter:4,
   look:`Man, 84, thin, white hair, a flat hat, shorts in any weather.`,
   sections:[
     {
       unlock:12,
       title:`Eleven years`,
       body:[`He was at sea before most of the island was born. He's got very good manners.`]
     }
   ],
   ties:[{id:`tamsin`, unlock:12, text:`She says good morning to him, more or less.`}]
 }
);
})();
