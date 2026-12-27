// Cast wiki for "Two Minutes Dead" (PMP). Each section unlocks after the reader reaches the given chapter, and it's true on every decision path.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.heist=D.heist||{};
C.cast=C.cast||[];
C.cast.push(
 { id:`dean`, intro:`I'm Dean Cade. I got out of prison this morning, and I've had a wonderful day. I was dead once, for two minutes. I didn't care for it. Sit down. What are you drinking?`, name:`Dean Cade`, role:`He tells it. 29, from Reno. You.`, firstChapter:1, speaker:`Dean`,
   look:`Man, 29, very handsome, dark hair, a scar through one eyebrow, a black suit and no tie.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`He did three years for robbing the Solitaire. He can talk nearly anybody into nearly anything, and he can deal a card off the bottom of the deck with either hand.`]},
    {unlock:1, title:`One rule`, body:[`Never on the job. At the best party in Las Vegas, he carried two whiskeys all the way across the room and set them down full.`]}
   ],
   quote:{unlock:1, text:`I've been dead before.`},
   ties:[{id:`jesse`, unlock:1, text:`His little brother.`},{id:`mia`, unlock:1, text:`She's the reason he went to prison.`},{id:`gabe`, unlock:1, text:`His best friend. Gabe brought him back once.`}] },
 { id:`mia`, intro:`Mia Costa. I open safes. He'll tell you I tried to drown him. If I'd been trying, he wouldn't be telling you.`, name:`Mia Costa`, role:`The best safecracker in Nevada, 28.`, firstChapter:1, speaker:`Mia`,
   look:`Woman, 28, small, black hair, a dancer's back, burn marks on two fingers, a plain black dress.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`She was born in Las Vegas, and she lives in two rooms over a wedding chapel. She opens safes with her eyes shut. She owns one black dress and one of Dean's shirts.`]},
    {unlock:1, title:`Tommy`, body:[`Her brother's picture hangs next to the bathroom door. Don't touch it.`]}
   ],
   quote:{unlock:1, text:`You're supposed to be dead.`},
   ties:[{id:`dean`, unlock:1, text:`She never came to see him, not one time.`},{id:`jesse`, unlock:1, text:`She's known him since he was twelve. She taught him to drive.`}] },
 { id:`gabe`, intro:`Hey, I'm Gabe! I drive the ambulance. If you're meeting me at work, you're having a terrible night, and I'm so glad you're here. Do you want some cake?`, name:`Gabe Novak`, role:`A paramedic, 33. Dean's best friend.`, firstChapter:1, speaker:`Gabe`,
   look:`Man, 33, big and rumpled, a paramedic's jacket, frosting on his thumb.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Every rich party in town has Gabe parked outside, just in case. He runs red lights because he likes it.`]}
   ],
   quote:{unlock:1, text:`Not him! Keep singing!`},
   ties:[{id:`dean`, unlock:1, text:`He brought Dean back once, and he's been unbearable about it.`}] },
 { id:`jesse`, intro:`It's Jesse. I'm fine. I'm tied up right now. That's a joke. Tell my brother I'm hilarious.`, name:`Jesse Cade`, role:`Dean's little brother, 22, from Reno.`, firstChapter:1, speaker:`Jesse`,
   look:`Man, 22, dark hair in his eyes, a quick grin, a sweatshirt that's too big.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Somebody's holding him till New Year's Eve. He gets a minute on the phone, and he spends it making Mia laugh.`]}
   ],
   quote:{unlock:1, text:`Are you guys back together?`},
   ties:[{id:`dean`, unlock:1, text:`His big brother.`},{id:`mia`, unlock:1, text:`He still parks like her.`}] },
 { id:`sunshine`, intro:`Hello, hello! Are you having fun? Oh, good. I won't keep you. I've just got one tiny thing for you to steal.`, name:`Sunshine`, role:`The man on the phone.`, firstChapter:1, speaker:`Sunshine`,
   look:`A phone with a black screen, lit up in the dark.`,
   sections:[
    {unlock:1, title:`What Dean calls him`, body:[`Dean doesn't know his name, but he had to call him something. He's got Jesse, and he wants eleven million dollars on New Year's Eve.`]}
   ],
   quote:{unlock:1, text:`Are you having fun?`} },
 { id:`widow`, intro:`I was married for six years. I'd like my passport now, please.`, name:`The widow`, role:`She's married to the birthday boy.`, firstChapter:1, speaker:`Widow`,
   look:`Woman, about 50, a gold evening dress, a cigarette, a thin old ring on her hand.`,
   sections:[
    {unlock:1, title:`Everything`, body:[`Her own passport, her mother's ring, and her papers. They were locked in her husband's safe for six years. She walked out past six of his men, and not one of them looked at her face.`]}
   ],
   quote:{unlock:1, text:`Sleep in the middle of the bed.`} },
 { id:`junior`, intro:`I'm sorry to bother you. They call me Junior. Did you know my daddy? It's his birthday.`, name:`Junior`, role:`The birthday boy's son, in his forties.`, firstChapter:1, speaker:`Junior`,
   look:`Man, in his forties, huge, a black suit, a big soft face, wet eyes, a white handkerchief.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`He's polite, he cries easily, and he'll take you out to see the golf course.`]}
   ],
   quote:{unlock:1, text:`That's a hamburger.`} },
 { id:`price`, intro:`Price. I'm with the state. I'm looking for some money that went missing in a bathroom. Are you going to finish that shrimp?`, name:`Price`, role:`An investigator for the state, 52.`, firstChapter:2, speaker:`Price`,
   look:`Woman, 52, gray hair cut short, a tan raincoat in dry weather, reading glasses on a cord, a small paper plate.`,
   sections:[
    {unlock:2, title:`Who she is`, body:[`She was the first cop through the bathroom door, three years ago. Two million dollars went missing, and she found four hundred thousand, in the sink. Every year she sent Dean a birthday card in prison, with a kitten on the front.`]}
   ],
   quote:{unlock:2, text:`Did you get my card?`},
   ties:[{id:`dean`, unlock:2, text:`She'd like to know where her money is.`}] },
 { id:`nash`, intro:`My name's Nash. I look after things at the Solitaire. You must be cold. Sit down, please. What can I get you?`, name:`Nash`, role:`He runs security at the Solitaire, 45.`, firstChapter:2, speaker:`Nash`,
   look:`Man, 45, slim, a gray suit, beautiful shoes, a ring of old keys in one hand.`,
   sections:[
    {unlock:2, title:`Who he is`, body:[`He's got lovely manners, and you have to lean in to hear him. On New Year's Eve, the old tower comes down when he says so, and not before. He gave Dean the key to the penthouse.`]}
   ],
   quote:{unlock:2, text:`I ought to throw you out.`} },
 { id:`senator`, intro:`My fellow Americans! Has anybody seen my swan?`, name:`The senator`, role:`A United States senator.`, firstChapter:2, speaker:`Senator`,
   look:`Man, about 60, silver hair, a wet tuxedo, a cigar, riding a big inflatable swan.`,
   sections:[
    {unlock:2, title:`The swan`, body:[`He could shut the Solitaire down with one phone call, and he couldn't care less. He went down with his swan, saluting.`]}
   ],
   quote:{unlock:2, text:`Carry on!`} }
);
})();
