// Cast wiki for "Two Minutes Dead" (PMP). Each section unlocks after the reader reaches the given chapter, and it's true on every decision path.
// What shows sooner than its unlock number: a card's name and role once the chapter before its first is finished, a quote one chapter before its number,
// and a locked section's title from the start. So those three never say what's coming, and a quote that would is numbered one chapter later.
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
    {unlock:1, title:`Who he is`, body:[`Every rich party in town has Gabe parked outside, just in case. He runs red lights because he likes it.`]},
    {unlock:6, title:`Gloves`, body:[`Dean gave him a pair of black leather ones, with fur on the inside. Nobody'd ever gotten him gloves before.`]},
    {unlock:10, title:`His rules`, body:[`They're on little bits of white tape, stuck up all over the ambulance. The one on the oxygen says, turn it on. The one on the back doors says, shut them. The one on the steering wheel says, breathe.`]}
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
    {unlock:1, title:`Who he is`, body:[`He's polite, he cries easily, and he'll take you out to see the golf course.`]},
    {unlock:3, title:`What he's owed`, body:[`He cried for Dean, and he sent flowers, and then Dean turned up with a tray. He says that was good crying, and he doesn't get it back. Dean owes him a funeral.`]},
    {unlock:8, title:`The light switch`, body:[`The lights went out while he was looking at a chair, and he never even turned around. "You ought to get that switch looked at," he said.`]},
    {unlock:11, title:`New Year's Eve`, body:[`He's sitting in Kelly's chair, and he'd like you to know that it isn't his. "I'm only keeping it warm," he says.`]}
   ],
   quote:{unlock:1, text:`That's a hamburger.`} },
 { id:`price`, intro:`Price. I'm with the state. I'm looking for some money that went missing in a bathroom. Are you going to finish that shrimp?`, name:`Price`, role:`An investigator for the state, 52.`, firstChapter:2, speaker:`Price`,
   look:`Woman, 52, gray hair cut short, a tan raincoat in dry weather, reading glasses on a cord, a small paper plate.`,
   sections:[
    {unlock:2, title:`Who she is`, body:[`She was the first cop through the bathroom door, three years ago. Two million dollars went missing, and she found four hundred thousand, in the sink. Every year she sent Dean a birthday card in prison, with a kitten on the front.`]},
    {unlock:8, title:`The ham`, body:[`It was her own ham, and she brought it herself. Dean asked her what she was doing there. "I go to all of them," she said.`]},
    {unlock:9, title:`The dog`, body:[`She went up to that bathroom by herself, three years ago. When it was over, she went out and got a dog.`]},
    {unlock:9, title:`The window`, body:[`She left it open for three weeks, so that somebody'd climb in. She got a cold. "It took you two long enough," she said, and she made them pancakes.`]},
    {unlock:11, title:`The broom`, body:[`On New Year's Eve, she's got an orange vest, and a paper hat, and a broom. The badge is under the vest.`]}
   ],
   quote:{unlock:2, text:`Did you get my card?`},
   ties:[{id:`dean`, unlock:2, text:`She'd like to know where her money is.`},{id:`backup`, unlock:9, text:`Her dog. He slept through the whole thing.`}] },
 { id:`nash`, intro:`My name's Nash. I look after things at the Solitaire. You must be cold. Sit down, please. What can I get you?`, name:`Nash`, role:`He runs security at the Solitaire, 45.`, firstChapter:2, speaker:`Nash`,
   look:`Man, 45, slim, a gray suit, beautiful shoes, a ring of old keys in one hand.`,
   sections:[
    {unlock:2, title:`Who he is`, body:[`He's got lovely manners, and you have to lean in to hear him. On New Year's Eve, the old tower comes down when he says so, and not before. He gave Dean the key to the penthouse.`]},
    {unlock:6, title:`The toast`, body:[`He got up at the Christmas ball in a plain black suit, and he looked at his shoes. He didn't use the microphone. "I'm only security," he said. "If you're listening to me, something's gone wrong." They loved him.`]}
   ],
   quote:{unlock:2, text:`I ought to throw you out.`} },
 { id:`senator`, intro:`My fellow Americans! Has anybody seen my swan?`, name:`The senator`, role:`A United States senator.`, firstChapter:2, speaker:`Senator`,
   look:`Man, about 60, silver hair, a wet tuxedo, a cigar, riding a big inflatable swan.`,
   sections:[
    {unlock:2, title:`The swan`, body:[`He could shut the Solitaire down with one phone call, and he couldn't care less. He went down with his swan, saluting.`]}
   ],
   quote:{unlock:2, text:`Carry on!`} },
 { id:`bartender`, intro:`Evening. What'll it be? I never forget a face. I never forget a tab, either.`, name:`The bartender`, role:`He pours the drinks at the Solitaire.`, firstChapter:2, speaker:`Bartender`,
   look:`Man, behind a long bar, a clean white cloth, a small slip of paper in one hand.`,
   sections:[
    {unlock:2, title:`The tab`, body:[`Dean, Mia and Tommy ran out on it, three years ago. He's still got it.`]}
   ] },
 { id:`bandleader`, intro:`We've been playing since Wednesday. Is it still Wednesday? Have you got anything to eat?`, name:`The band leader`, role:`His band plays at the Solitaire.`, firstChapter:2, speaker:`Bandleader`,
   look:`Man, a rumpled dinner jacket, tired eyes, one sock.`,
   sections:[
    {unlock:2, title:`The ledge`, body:[`He'd been playing for three days, and nobody had thought to feed the band. Dean talked him in off the wrong side of a rail.`]},
    {unlock:6, title:`The red folder`, body:[`It was up on his music stand, and there was something in it that Dean wanted. He'd have given it to Dean, if Dean had asked. So Dean didn't ask.`]}
   ],
   ties:[{id:`dean`, unlock:2, text:`Dean got him down, and they've been friends ever since.`}] },
 { id:`kelly`, intro:`Hi! I'm Kelly. Are you going to eat that? Okay, sit down, I'll deal you in. I should tell you, I can't keep a secret. I'm terrible! Look at my face!`, name:`Kelly`, role:`A card player, 28.`, firstChapter:3, speaker:`Kelly`,
   look:`Woman, 28, blonde, a green dress, bare feet, and a laugh that goes all the way up into her hair.`,
   sections:[
    {unlock:3, title:`Who she is`, body:[`She plays cards for a living, and she can't do a poker face. She gets a good card, and it's all over her, and everybody thinks it's a trick. That's how she wins.`]},
    {unlock:3, title:`Forty thousand dollars`, body:[`It was everything she had. She bet all of it on one card, to win Dean back from Junior. It was the three of hearts, and she told him to keep it.`]},
    {unlock:4, title:`A party she left early`, body:[`She was the girl in the bathtub, three years ago. She went over that whole night with Dean and Mia, till the sun came up. She'd been asleep for most of it.`]},
    {unlock:5, title:`Knots`, body:[`Her daddy had a boat. She tied Dean a knot, and she took it apart, and she sat on her hands and made him do it till it held.`]},
    {unlock:6, title:`Her hands`, body:[`It isn't in her face. It's in her hands. She can keep a secret now, for one whole minute, if she sits on them.`]},
    {unlock:7, title:`What she wants`, body:[`She'd like to get a room, and put a whole lot of chairs in it, and teach girls to play cards. Her mother thinks she's a teacher. She'd like to quit lying to her.`]}
   ],
   quote:{unlock:3, text:`I don't cheat at things that matter.`},
   ties:[{id:`dean`, unlock:3, text:`She took him home the day he got out. She's had it, and it's fine.`},{id:`mia`, unlock:3, text:`They'd talked for ten floors before they ever met.`},{id:`junior`, unlock:3, text:`She won a man off him.`},{id:`gabe`, unlock:4, text:`She won his watch off him twice in one night. She gave it back once.`}] },
 { id:`priest`, intro:`Good evening, my child. I only came back for the one drink. Would you like to cut the cards?`, name:`The priest`, role:`He came for one drink.`, firstChapter:3, speaker:`Priest`,
   look:`Man, a black suit and a white collar, a hand of cards, a plate of shrimp.`,
   sections:[
    {unlock:3, title:`Why he deals`, body:[`There were a lot of people on that balcony, and he was the only one that everybody trusted.`]}
   ],
   quote:{unlock:3, text:`Would you like me to say something, my son?`} },
 { id:`walt`, intro:`Evening. I'm Walt. I've got the door till six. Have you seen a sandwich? It's got my name on it.`, name:`Walt`, role:`A guard at the Solitaire, about 60.`, firstChapter:4, speaker:`Walt`,
   look:`Man, about 60, very tall, gray hair, a guard's uniform, the saddest face you ever saw.`,
   sections:[
    {unlock:4, title:`The sandwich`, body:[`His wife Carol made it. When she got sick, she filled up the whole freezer in one weekend, so he'd have something. He'd been trying to make them last. She used the good mustard.`]},
    {unlock:11, title:`His night off`, body:[`He didn't know what to do with it, so he came up and sat in his chair, with a sandwich. He thinks that Dean and Mia are newlyweds, and he had one note for them. "Slower," Walt said.`]}
   ],
   quote:{unlock:4, text:`In pen, Howie. I wrote it in pen.`},
   ties:[{id:`howie`, unlock:4, text:`They share a door. He calls him son.`}] },
 { id:`howie`, intro:`Hey. I'm Howie. I didn't take it. Whatever Walt told you, I didn't take it.`, name:`Howie`, role:`The other guard. He's just a kid.`, firstChapter:4, speaker:`Howie`,
   look:`Man, in his twenties, big ears, a guard's uniform that's too big for him.`,
   sections:[
    {unlock:4, title:`Who he is`, body:[`He can't have bread. He'd never take a man's sandwich, and it hurt him that Walt could even think it.`]}
   ],
   quote:{unlock:4, text:`I can't even have bread, Walt!`},
   ties:[{id:`walt`, unlock:4, text:`They share a door.`}] },
 { id:`demolition`, intro:`Morning. Is it morning? Mind the wires. They aren't hooked up to anything.`, name:`The demolition man`, role:`He's getting the old tower ready to come down.`, firstChapter:5, speaker:`Demolition`,
   look:`Man, in his late sixties, a hat over his eyes, a paper cup of coffee, a doughnut.`,
   sections:[
    {unlock:5, title:`Who he is`, body:[`He'll push the button on New Year's Eve, and not till Nash says it's clear. He takes his coffee with a doughnut.`]},
    {unlock:5, title:`June`, body:[`They were married for forty one years. They had their honeymoon in the old tower, on a round bed that took quarters.`]}
   ],
   quote:{unlock:5, text:`You've got to kick it.`} },
 { id:`dot`, intro:`Sit by me, honey. I'm Dot. I've had four husbands, and I can't say a word against any of them.`, name:`Dot`, role:`She's had four husbands, and she's very well off.`, firstChapter:7,
   look:`Woman, past seventy, a great many diamonds, a big purse, a roll of money.`,
   sections:[
    {unlock:7, title:`The ladies' room`, body:[`Mia needed twenty thousand dollars, and she put up the bar for it. Dot was the first one to open her purse. Then she took the key to the bar, and she looked at it, and she hung it right back around Mia's neck.`]}
   ] },
 { id:`mother`, intro:`Hello, dear. I'm down from Duluth. My daughter's a teacher, you know. She says that most of them never learn a thing.`, name:`Kelly's mother`, role:`She's from Duluth.`, firstChapter:8, speaker:`Mother`,
   look:`Woman, Kelly's face, a good winter coat, a purse held on her knees.`,
   sections:[
    {unlock:8, title:`Her daughter`, body:[`Kelly's name was Ruth. Her mother still thinks that Ruth taught grown men at a night school, and nobody's going to tell her any different.`]}
   ],
   quote:{unlock:9, text:`We always knew what we were getting for Christmas.`} }, // said in chapter 8: numbered 9 so it waits till 8 is finished
 { id:`backup`, intro:`This is Backup. He's my dog. He doesn't talk, and I've always liked that about him.`, name:`Backup`, role:`A dog, about the size of a couch.`, firstChapter:9,
   look:`A very big dog, a head like a bucket, asleep on somebody's feet.`,
   sections:[
    {unlock:9, title:`Who he is`, body:[`He's Price's dog. He's supposed to guard the house. He took one look at Mia, and he put his chin on her foot, and he sighed.`]}
   ],
   ties:[{id:`price`, unlock:9, text:`She lives with him.`},{id:`mia`, unlock:9, text:`He'd like to sleep on her feet.`}] },
 { id:`nightclerk`, intro:`County permits. It's ten working days.`, name:`The night clerk`, role:`He looks after permits for the county.`, firstChapter:9, speaker:`Nightclerk`,
   look:`Man, a desk lamp, a rubber stamp, a phone held on one shoulder.`,
   sections:[
    {unlock:9, title:`A little something`, body:[`He mentioned that people sometimes leave one, for Christmas. It turned out that there was a form for a hurry, and it was free.`]}
   ],
   quote:{unlock:9, text:`It's ten working days.`} },
 { id:`vanman`, intro:`You never know, with a van.`, name:`The van man`, role:`He rents out vans.`, firstChapter:9, speaker:`Vanman`,
   look:`Man, a cap, a clipboard, a set of keys, a pink light going on and off behind him.`,
   sections:[
    {unlock:9, title:`What they ordered`, body:[`It was a white van, with no windows, and nothing written on it. He brought a pink one, with a clown on the side. The nose lights up.`]}
   ],
   quote:{unlock:9, text:`You never know, with a van.`} },
 { id:`groom`, intro:`I'm getting married! What time is it?`, name:`The groom`, role:`He's getting married at three.`, firstChapter:10, speaker:`Groom`,
   look:`Man, a tuxedo that's been slept in, a flower in his coat, no watch.`,
   sections:[
    {unlock:10, title:`Three o'clock`, body:[`He got there with two minutes to go, in an ambulance, with six brides. She hit him with the flowers. Then she kissed him for so long that they had to start the organ over.`]}
   ],
   quote:{unlock:10, text:`What time is it?`} }
);
})();
