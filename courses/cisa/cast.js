// Cast wiki for "Exception Noted" (CISA), v2 rebuild (Nico Vaughn, bible v2 2026-12-20). Each section unlocks after the reader reaches
// the given chapter. Chapters 1 to 12 are written: every card and section is safe at its unlock chapter and true on the best path,
// written from courses/cisa/full/ch01.js to ch12.js. Add later sections as chapters land, and never unlock a fact before its chapter.
// No intro lines yet: a card's intro is what its "Hear" button plays, and the new cast has no voice samples recorded (the old
// cast's samples in cast/voice are the old story). Leonard and Nkechi keep their portraits and looks; the rest have none yet.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.cisa=D.cisa||{};
C.cast=C.cast||[];
C.cast.push(
 { id:`nico`, name:`Nico Vaughn`, role:`IT auditor in internal audit at Meridian Clearing, 28. You.`, firstChapter:1, speaker:`Nico`,
   look:`Man, 28, six foot one and lean, dark hair worn a little long, a goggle tan, a crooked front tooth, an old navy ski jacket with a lift ticket wicket on the zipper.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Nico is the IT auditor in Meridian Clearing's internal audit team, on the ninth floor of a tower on 17th Street, at a desk between Meridian's night desk and the vendor that runs Meridian's nights. He checks whether the things people say are working actually work.`,`He grew up in Aspen. His mother cleaned a house on Red Mountain for nineteen years, and he learned to run on the service road behind it. He has a savings account named HOUSE, in capitals, for the day she owns something.`]},
    {unlock:1, title:`The January test`, body:[`In January he tested Meridian's backups and put his initials on the result, on the backup tool's word that every job passed. It bothered him for a week. At three in the morning on Friday, March 5, 2027, he came in to watch a restore with his own eyes. At 4:31 the wall of screens went red.`]},
    {unlock:2, title:`Carried`, body:[`On Thursday morning, March 11, his phone warned him that an unknown tracker had been traveling with him since Tuesday night. Its map showed everywhere he'd been, including a bar on Larimer Street. He recorded it, sent the serial number to the Denver police, and put the tracker on a bus to Boulder.`]},
    {unlock:4, title:`Suspended`, body:[`On Tuesday, March 16, Meridian put him on administrative leave and walked him out with a box. His badge wasn't in his jacket when security asked for it.`,`He has two voices. His own, and the bored rich kid drawl he learned at nine from the boys his mother cleaned up after. He uses the second one when he needs a door opened.`]},
    {unlock:5, title:`The colo`, body:[`On Thursday night, March 18, he walked into the Aurora colo behind a night tech carrying two pizzas, to see the camera footage of whoever had opened Meridian's cage with his badge before it recorded over itself. He had no right to be there, and he knew it.`]},
    {unlock:6, title:`Sixty of sixty`, body:[`On Sunday morning, March 21, sixty of Meridian's backup sets were restored on Henry's bench, and none came back whole. Every restore test in the backup tool's year, his January test included, was stamped the same minute its backup finished. He wrote it down himself, in pencil: his test had relied on the tool's PASS and restored nothing.`]},
    {unlock:7, title:`Run`, body:[`On Tuesday, March 23, he woke on Sienna's couch at 6:16 to fourteen missed calls, and the hotel key was gone from his jacket. By night he was in New York on Conrad Delaney's plane, with cracked ribs and Harper's notebook sealed inside his jacket.`]},
    {unlock:8, title:`Clark Street`, body:[`On Wednesday morning, March 24, he kept Harper's meeting at Fulton Street and took one night's payment pages from a woman who works at a New York bank. Eighty feet under Brooklyn, at Clark Street station, he watched the man from his stairs shot dead a foot from him, and climbed out by the emergency stair. He still hasn't told anyone he has Harper's notebook.`]},
    {unlock:9, title:`Valletta`, body:[`He paid for Malta out of HOUSE, fourteen hundred and six dollars one way, and missed his proffer in Denver to go. On Saturday night, March 27, in a rented room above Old Bakery Street, he was offered four million dollars and the end of the case against him, for one signature as a witness. He said yes.`]},
    {unlock:10, title:`The witness`, body:[`On Monday, March 29, at a farmhouse on Gozo, he passed Elias Varga's three tests by dark, told him what goes in the code box on the bank's witness form, and gave him a custodian's name: Marisa Torres. Varga laid a card from a private bank in Zug on his ledger. By Tuesday morning the account in Nico's name held four million dollars.`]},
    {unlock:11, title:`Eleven twenty nine`, body:[`On Wednesday, March 31, he flew to Bern on Varga's jet and asked to see the balance three times on the way to a bunker in the Bernese Oberland. At 11:27 that night, Denver time, with a gun at his ear, he typed 07 in the code box on the sponsor bank's witness form. It means exception noted, custodian under duress. At 11:29 the bank withdrew its trust in Meridian's certificate, and every one of Varga's files was refused.`,`Then a shot went through his right hand. He gave Mireille's phone, still in his left boot, to a Swiss police officer.`]},
    {unlock:12, title:`Exception noted`, body:[`In Bern on Thursday, April 1, he reported the Zug account in the first statement he signed, left handed, and it was frozen in his name. On Friday his report went to Meridian's audit committee under his own name, with a signature that shook, and Leonard took his badge.`,`On Saturday, after Harper's funeral in Aspen, he drove straight to his mother's house in Basalt. A car followed him there.`]}],
   quote:{unlock:1, text:`Nobody buys me.`},
   ties:[{unlock:1,id:`harper`,text:`His best friend since they were eight.`},{unlock:1,id:`sienna`,text:`The desk next to his.`},{unlock:1,id:`leonard`,text:`His boss.`},{unlock:1,id:`conrad`,text:`Paid for his ski racing. Calls him son.`}] },

 { id:`harper`, name:`Harper Delaney`, role:`Federal IT examiner, 28. Nico's best friend since they were eight.`, firstChapter:1, speaker:`Harper`,
   look:`Woman, 28, tall and rangy, dark blond hair she cuts herself, freckles, a nose broken once and set slightly off, an examiner's navy blazer over a climbing hoodie, chalk on her hands.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Harper and Nico met on the ski club bus in Aspen when they were eight. She broke her nose on a race gate at fifteen and finished the run anyway. She climbs, and there's always chalk on her hands.`,`She's a federal IT examiner now, on the exam that covers Meridian, so she can't tell Nico anything she knows about it.`]},
    {unlock:1, title:`The memos`, body:[`The winter Nico studied for the CISA, Harper recorded voice memos for him on her way to work. He still has every one. They're the lessons in this book. She calls him Vaughn.`]},
    {unlock:2, title:`The plate game`, body:[`On the ski club bus when they were eight, she invented a game: call the first number on the next license plate, a dollar for a 1, five for a 9. She called 9 every time and won every winter. Plates are numbers handed out in order, so a 9 comes up as often as anything. She also made up a trail code, run names and lift numbers standing in for letters, so the coaches couldn't read their notes.`]},
    {unlock:2, title:`Ten o'clock`, body:[`On Thursday, March 11, the FBI questioned her about the login. She told them about the bar. Her agency put her on leave.`]},
    {unlock:3, title:`The west steps`, body:[`At dawn on Friday, March 12, on the Capitol's west steps, Nico cut a tracker out of her coat lining and left it on the fifteenth step. She couldn't tell him what she knew, so she gave him a riddle: check the year. Three mile high markers on those steps, from three different surveys. The mile moved twice.`,`She almost kissed him. She said, After this is over.`]},
    {unlock:5, title:`The chute`, body:[`At 10:31 on Thursday night, March 18, against her lawyer's advice, she texted Nico: Bell Cord. You and me. Ski the chute with me when this is done. It's the couloir on the Maroon Bells her father skis every spring. They'd planned it on the bus at twelve. He wrote back yes.`]},
    {unlock:6, title:`Two hours`, body:[`On Monday afternoon, March 22, she texted Nico in trail code. She needed two hours and a table, somewhere nobody knew either of them. He booked a room at the Brown Palace on his own card and left her key at the desk in an envelope marked 1A.`]},
    {unlock:7, title:`Locker 13`, body:[`She was found at 3:40 on the morning of Tuesday, March 23, in a boiler room under the Brown Palace. At 11:48 the night before she had called Nico from a stairwell and reached his voicemail.`,`In October she'd put the spare key to her gym locker, number 13, on his ring. Inside the locker door she'd taped a note for him.`]},
    {unlock:8, title:`Thirty three`, body:[`Her notebook held a riddle in her own hand, circled twice: gold sleeps under thirty three. Nico stood outside 33 Liberty Street, the Federal Reserve, and didn't get it. He got it under the East River, from a bank's pages.`]},
    {unlock:9, title:`The knights`, body:[`She wrote a page for Valletta in their trail code, from Denver, out of things anyone could see: a knight's year on the floor of St John's, and the hour of the noon gun. In February she wrote a letter about Nico to a woman in Valletta. He'll say he's fine. Feed him anyway.`]},
    {unlock:12, title:`Under her name`, body:[`On Saturday morning, April 3, Nico sent her finding to her agency's Inspector General under her name, with every fact in it, including that she'd worked it on her own time. The FBI had signed for her notebook in Denver the day before. She was buried that morning at Red Butte Cemetery in Aspen.`]}],
   quote:{unlock:1, text:`You alive?`},
   ties:[{unlock:1,id:`nico`,text:`Her best friend. He tells her he's fine. She never believes it.`},{unlock:1,id:`conrad`,text:`Her father.`}] },

 { id:`sienna`, name:`Sienna Brandt`, role:`Runs the night desk for Pellridge Data Services on Meridian's ninth floor, 29.`, firstChapter:1, speaker:`Sienna`,
   look:`Woman, 29, black hair knotted up with a pen through it, gray eyes, a Pellridge fleece over a silk shirt.`,
   sections:[
    {unlock:1, title:`The night desk`, body:[`Sienna runs the night desk for Pellridge Data Services, the vendor that runs Meridian's nights. At 4:29 on March 5 she crossed the floor with a coffee for Nico, oat milk, no sugar, which he'd never told her.`,`At 4:31 she called the incident with his coffee still in her hand, and declared it inside Meridian's nine minutes with nothing to spare.`]},
    {unlock:3, title:`The loft`, body:[`She lives in a loft in RiNo. She worked a restaurant line at sixteen, which is where the burn scar on her wrist came from, and where she learned to stitch a cut. On Friday night she stitched Nico's hand at her kitchen counter.`]},
    {unlock:5, title:`Two cameras`, body:[`Nico's badge went missing the weekend his jacket hung over her chair. On Thursday, March 18, he checked her against two garage plate cameras she doesn't run. Her car never left her building that Sunday night. When he told her, she went quiet, then laughed. Good, she said. Somebody should.`]},
    {unlock:6, title:`One night off`, body:[`She took Sunday, March 21, off, her first Sunday in a year. Nico cooked his mother's green chile in her kitchen. She said it was too much. She owns one record, her grandmother's, a woman singing in Spanish about a river.`]},
    {unlock:7, title:`Monday night`, body:[`On Monday night she knotted Nico's tie and poured him a drink. He woke on her couch at 6:16 the next morning to a note on her counter: she was covering a day shift.`]},
    {unlock:9, title:`A cab`, body:[`On Saturday night, March 27, she knocked on Nico's door in Valletta. The night his badge opened Meridian's cage, her car stayed home for the cameras she knew he'd check, and she took a cab. She'd learned his phone's passcode by watching him type it for eleven months. Somebody paid her way out of Pueblo at nineteen, and has paid for everything since. She brought Nico an offer.`]},
    {unlock:11, title:`The mantrap`, body:[`She brought Pellridge's escrow card to Varga's bunker in Switzerland and put it in the reader. In Valletta, she told Nico, she'd had her hand on Harper's notebook in his jacket and hadn't taken it, because nobody asked her to. At 11:29 Varga told Ivo to shoot her too, because she'd brought Nico. Nico dragged her into the mantrap with his good hand, and her weight on the scale locked both doors. Her last words were to him: I told him you'd take the money.`]},
    {unlock:12, title:`S. Brandt`, body:[`In 2016 the Silverking Foundation, Conrad Delaney's charity, paid for a scholarship out of Pueblo. The name on its list was S. Brandt.`]}],
   quote:{unlock:1, text:`You run like someone's always been chasing you.`},
   ties:[{unlock:1,id:`nico`,text:`The auditor at the next desk.`},{unlock:1,id:`marisa`,text:`Meridian's CIO, and the incident owner.`}] },

 { id:`leonard`, name:`Leonard Pratt`, role:`Meridian's director of internal audit. Nico's boss.`, firstChapter:1, speaker:`Leonard`,
   look:`White American man, about 50, neat brown hair, rimless glasses, pressed blue shirt with a company lanyard, eager smile.`,
   sections:[
    {unlock:1, title:`The director`, body:[`Leonard runs internal audit at Meridian. He's helpful and fast, and at five on the morning of March 5 he stood half a step behind Gretchen holding two phones.`,`On Tuesday the chairman's claim landed on his desk with a note from the audit committee chair, and he gave Nico his side table and his door.`]},
    {unlock:12, title:`The charter`, body:[`Meridian's audit committee approved his internal audit charter on Friday, April 2, eight quarters late. That evening he took Nico's badge.`]}],
   ties:[{unlock:1,id:`nico`,text:`His IT auditor.`},{unlock:1,id:`gretchen`,text:`The CFO.`}] },

 { id:`gretchen`, name:`Gretchen Wynn`, role:`Meridian's chief financial officer.`, firstChapter:1, speaker:`Gretchen`,
   look:`Woman, a parka over flannel pajama bottoms at five in the morning, a phone face up on the desk.`,
   sections:[
    {unlock:1, title:`Five in the morning`, body:[`Gretchen drove in from Cherry Hills in a parka over her pajamas. She didn't ask about the man on the stairs. She asked Nico why he was there at three, and then told him not to answer.`]},
    {unlock:3, title:`Kinder`, body:[`Gretchen owns settlement, reconciliation, IT and internal audit at Meridian, and she signed the exceptions Nico found. On Friday afternoon she asked him to call his findings opportunities to strengthen governance.`]},
    {unlock:12, title:`Her own words`, body:[`Her written response to Nico's finding on dual authorization disagreed with it, called the daily reconciliation a compensating control, and promised a monthly review of the approver list from May 1. It went in his report beside the finding, as she wrote it.`]}],
   quote:{unlock:1, text:`Legal has your name. I'm telling you as a courtesy.`},
   ties:[{unlock:1,id:`leonard`,text:`Her director of internal audit.`},{unlock:1,id:`nico`,text:`The one auditor on the floor all night.`}] },

 { id:`marisa`, name:`Marisa Torres`, role:`Meridian's chief information officer.`, firstChapter:1, speaker:`Marisa`,
   look:`Woman, 41, reading glasses pushed up into her hair, a headset on, a phone on hold in her other hand.`,
   sections:[
    {unlock:1, title:`The bridge`, body:[`Marisa owned the incident. She ran the recovery from the bridge on March 5 with a babysitter on hold on her other line.`,`At 6:50 she took her headset off and told the whole floor nothing was coming back.`]},
    {unlock:4, title:`January`, body:[`In January she sat beside Nico at a custodian rotation in Meridian's cage at the Aurora colo and joked about the exception codes on the form nobody ever uses. She told him Simon Kade had asked for him by name.`]},
    {unlock:10, title:`Named`, body:[`On Monday night, March 29, on Gozo, Nico gave Elias Varga her name as one of the five custodians. On Tuesday afternoon in Denver a polite man in a good coat held a car door for her children at their school gate.`]},
    {unlock:11, title:`Silent`, body:[`She was flown to Switzerland with company. She refused to put her card in until Varga told her Nico had chosen her. At 11:27 she watched Nico type 07 in the witness form's code box. She knew what it meant. She said nothing. She didn't look at him afterward.`]},
    {unlock:12, title:`Two pages`, body:[`Her statement to the Swiss police was two pages long. It didn't use Nico's name.`]}],
   quote:{unlock:1, text:`Nobody gets paid today.`},
   ties:[{unlock:1,id:`sienna`,text:`Runs the night desk for Pellridge.`}] },

 { id:`conrad`, name:`Conrad Delaney`, role:`Harper's father, in Aspen, 62. He paid for Nico's ski racing.`, firstChapter:1, speaker:`Conrad`,
   look:`Man, 62, tall, a tan in every season, big mountain hands, climbing skins and a ski jacket on top of a mountain.`,
   sections:[
    {unlock:1, title:`Red Mountain`, body:[`Conrad owns the house on Red Mountain that Nico's mother cleaned for nineteen years. He paid Nico's race fees from the time he was nine, wrote the letter that got him into CU, and paid his last year there.`,`At seven on March 5 he called Nico from the top of Aspen Mountain, out of breath and happy about it.`]},
    {unlock:7, title:`The plane`, body:[`Harper had listed Nico as her emergency contact, not her father. At 12:12 on Tuesday, March 23, Conrad called Nico and offered his plane from Centennial. He wasn't on board.`]},
    {unlock:12, title:`December`, body:[`At Harper's funeral he told Nico he'd given Simon Kade Nico's name as witness in December, and told him the help signs what he's told. He said he'd been nearly sure he was lying, and that he was sorry the Swiss police had waited at the gate from five.`,`The original 1994 Lattice page, with his name on it, was in Carmen's recipe tin. That afternoon he texted Nico. Come up to the house.`]}],
   quote:{unlock:1, text:`Don't let them make you the other kind.`},
   ties:[{unlock:1,id:`harper`,text:`His daughter.`},{unlock:1,id:`nico`,text:`He calls him son.`}] },

 { id:`nkechi`, name:`Nkechi Obi`, role:`FBI special agent, Denver cyber squad.`, firstChapter:1, speaker:`Nkechi`,
   look:`Black woman of Nigerian heritage, about 36, close cropped natural hair, navy parka over a plain blazer, a credential wallet held up steadily, calm and unreadable.`,
   sections:[
    {unlock:1, title:`The garage`, body:[`Meridian called the FBI at six. Nkechi found Nico in the garage and asked for the incident record, the bridge notes and whatever was on his phone. Informally. Today.`]},
    {unlock:3, title:`One question`, body:[`At 7:31 on Friday, March 12, she called Nico with one question: had he seen Harper Delaney since the ninth? He said no. She thanked him and hung up.`]},
    {unlock:7, title:`Why a room`, body:[`On Tuesday, March 23, she bagged Nico's phone for imaging with his consent and walked him out the back of police headquarters. In her car she read him his March 12 answer from her notebook, and asked him why a room.`]},
    {unlock:11, title:`The twenty third`, body:[`On March 23, before Conrad's plane left Denver with Nico on it, she rang the Annex. She had Nico's yes to Varga in writing on Easter Sunday, and his text about Harper's notebook, and sent both to Clare Ashdown with nothing added.`]},
    {unlock:12, title:`Signed for`, body:[`At 1:52 PM on Friday, April 2, at Denver's airport, she signed for Harper's notebook with its seal intact. She told Nico that Ivo Lasch's phone had sent one word to a number tied to Corrigan four seconds before Harper's login signed out on March 5.`]}],
   quote:{unlock:1, text:`I don't get to say that sentence much.`},
   ties:[{unlock:1,id:`nico`,text:`The auditor who chased a man down the stairs.`}] },

 { id:`wade`, name:`Fleece`, role:`The man in the Pellridge fleece who walked away from a signed in console at 4:36. Drives a gray Tahoe.`, firstChapter:1, speaker:`Wade`,
   look:`A broad man in a Pellridge fleece, seen from behind in a concrete garage beside a gray SUV.`,
   sections:[
    {unlock:1, title:`The stairs`, body:[`At 4:36 a man in a Pellridge vendor fleece stood up from the last console on Pellridge's row, still signed in, and walked out. Nico ran after him down nine flights. In the garage he spoke German into his phone, looked at Nico over the roof of a gray Tahoe, and drove at him.`,`Nico got three characters of the plate. Nobody at Meridian knows who he is.`]},
    {unlock:2, title:`Pennsylvania Street`, body:[`On Wednesday evening the gray Tahoe drove past the window of a bar on Larimer Street. That night it sat across from Nico's building with its engine running. Somebody had left a flattened piece of nicotine gum on Nico's roof, right above his kitchen window.`]},
    {unlock:3, title:`The stairwell`, body:[`On Friday night somebody took the bulbs out of every landing in Nico's building and waited on the third floor. He smelled of nicotine gum. He put Nico's hand through the stair window and took his Meridian laptop. Two words, in English: Stay down.`]},
    {unlock:4, title:`Granite`, body:[`On Wednesday night, March 17, he found Nico in a records vault in Englewood, shut him in a cage in the dark, and caught his ankle. He never said a word.`]},
    {unlock:5, title:`3:12`, body:[`The colo's camera has him at Meridian's cage gate at 3:12 on Monday, March 15, holding Nico's badge to the reader. On Thursday he pulled up beside Nico at a red light on Colfax with a split lip and let a strip of Nico's jacket go out his window. That night he walked into Meridian's cage at the colo on a Pellridge badge.`]},
    {unlock:6, title:`One drive`, body:[`On Thursday night a phone rang at the colo's front desk, and he walked out of Meridian's cage with one drive from the old test server, leaving the second half out. On Saturday night a gray Tahoe waited in the colo lot with its lights off and followed Henry's car into town.`]},
    {unlock:7, title:`Locker thirteen`, body:[`At 10:56 on Tuesday, March 23, he asked the front desk of Harper's climbing gym for locker 13 and said it was his wife's. Minutes later his Tahoe caught Nico on Brighton Boulevard.`]},
    {unlock:8, title:`Clark Street`, body:[`On Wednesday, March 24, he followed a woman from a New York bank onto a downtown 2 train, then followed Nico. In the passage by the elevators at Clark Street a man stepped out of an elevator and shot him twice. His last words were to Nico. She never even liked you.`]},
    {unlock:10, title:`Mr. Corrigan`, body:[`Elias Varga called him Mr. Corrigan, and called his death Nico's first payment. Varga said he knows which garage the Tahoe is in.`]},
    {unlock:11, title:`Wade Corrigan`, body:[`His name was Wade Corrigan. On the helicopter down from the bunker Nico asked Clare Ashdown for Corrigan's first name, and she told him. He still wore his ring.`]},
    {unlock:12, title:`The Tahoe`, body:[`Lou found the Tahoe in a garage in Lakewood, at an address from Ivo Lasch's phone, with Nico's Brown Palace key in the console.`]}],
   quote:{unlock:1, text:`Ja. Erledigt.`},
   ties:[{unlock:1,id:`nico`,text:`Saw his face.`}] },

 { id:`lou`, name:`Lou Mancuso`, role:`Denver police detective.`, firstChapter:2, speaker:`Lou`,
   look:`White American man in his late fifties, big and broad, gray hair, gray stubble, gray overcoat with the collar up, a police lanyard.`,
   sections:[
    {unlock:2, title:`The near miss`, body:[`Lou took Nico's report about the Tahoe in the garage and called it a near miss. He answers his phone on the fifth ring and repeats things back like weather reports.`,`When Nico found a tracker in his gym bag, Lou wanted the serial number, because that's what a judge wants.`]},
    {unlock:7, title:`A hand by Friday`, body:[`On Tuesday morning, March 23, he showed Nico the Brown Palace's door log: key two on Nico's booking opened the stair door at 11:44. At Nico's request he asked the hotel to keep its whole door system. His DA wants a hand by Friday.`]},
    {unlock:8, title:`Still Friday`, body:[`At six on Wednesday morning, New York time, he texted Nico one line: No tox, no drink. Still Friday.`]},
    {unlock:9, title:`Drafted`, body:[`At eleven on Friday morning, March 26, Denver time, he texted Nico in Valletta: the warrant was drafted, in Nico's name, in Harper's case, and it goes to a judge Thursday unless Nico gets him a better hand.`]},
    {unlock:12, title:`Dropped`, body:[`On Friday, April 2, the DA dropped Nico as a person of interest, and the warrant never went to a judge. Lou told him by text. At Harper's funeral he stood with the staff and said nothing.`]}],
   quote:{unlock:2, text:`Don't break it. And don't do anything clever.`},
   ties:[{unlock:2,id:`nico`,text:`Took his report about the garage.`}] },

 { id:`varga`, name:`The voice`, role:`An unknown number at two in the morning.`, firstChapter:2, speaker:`Varga`,
   sections:[
    {unlock:2, title:`Two in the morning`, body:[`At 2:00 on Thursday, March 11, an unknown number called Nico. A soft, unhurried voice with an accent he couldn't place said two sentences and was gone.`]},
    {unlock:8, title:`A name`, body:[`A New York bank's file on Calypso Payments, a payment company in Valletta that holds an account at the bank, names its owner: Elias Varga, of Zug.`]},
    {unlock:9, title:`The offer`, body:[`Through Sienna, he offered Nico four million dollars and the end of the case against him, if Nico signs one form as the witness to Meridian's January key rotation. He had her quote the figure from Nico's savings account letter, to the dollar. On Sunday evening his car came to the Upper Barrakka gate.`]},
    {unlock:10, title:`Xagħra`, body:[`He keeps a farmhouse outside Xagħra on Gozo, two red dogs, and a long room of dead men's account books he restores by hand with blotting sand. His father kept two sets of books for a state shoe factory in Budapest. He set Nico three tests by dark and wrote two of his answers in his own ledger.`]},
    {unlock:11, title:`The bunker`, body:[`He ran his night from a bunker in the Bernese Oberland, with Meridian's signing key restored into the spare module from Gozo and four hundred million dollars in files held until 11:27, Denver time. He checked Nico's code against his ledger and nodded. When the bank refused every file, he told Ivo to shoot Sienna too. Swiss police arrested him at the blast door.`]}],
   quote:{unlock:2, text:`You run stairs very well, Mr. Vaughn. Stop running.`},
   ties:[{unlock:2,id:`nico`,text:`Knows his name, and his stairs.`}] },

 { id:`henry`, name:`Henry Ashby`, role:`Breach claims investigator for Vellacott, a syndicate at Lloyd's, in Denver. 42.`, firstChapter:4, speaker:`Henry`,
   look:`White British man, 42, short dark hair going gray at the temples, clean shaven, tired gray eyes, navy suit with a loosened tie, raincoat over one arm, the posture of someone who used to be in the army.`,
   sections:[
    {unlock:4, title:`The insurer's man`, body:[`Henry is a Londoner, once in the Intelligence Corps, and now the investigator in Denver for Vellacott, the syndicate that insures Meridian. He's checking Simon Kade's 300 million dollar claim. He still wears a tie, and he writes everything down in a small black notebook, in pencil.`,`On Tuesday, March 16, he met Nico in his car outside Meridian and told him his report goes to London on Friday, with Nico's name in it.`]},
    {unlock:5, title:`Longitude`, body:[`On Thursday, March 18, with counsel's agreement, he put Meridian's 2019 project file for Longitude, its settlement platform, to Nico as a witness: questions, not access. He drove while Nico read, signaled every turn with a gray Tahoe behind them, and closed the cut on Nico's hand from an old army first aid kit in a hospital car park.`]},
    {unlock:6, title:`The bench`, body:[`On Saturday night, March 20, he stood beside Nico in Meridian's cage at the colo while a wipe of the old test server was held two minutes before it ran. He keeps a bench in two rooms over a bike shop on Wazee Street, where he restored sixty of Meridian's backup sets under seal.`]},
    {unlock:10, title:`A London number`, body:[`At three on Monday afternoon, March 29, Denver time, Nico called his London number from a borrowed phone and asked him to be on the sponsor bank's bridge with its key officer at 11:30 on Wednesday night. Henry asked what code. Nico said he hadn't decided.`]},
    {unlock:11, title:`Code seven`, body:[`At 11:28 on Wednesday night, on the sponsor bank's bridge call, Nico heard his voice behind the bank's key officer: Code seven. Read it now.`]},
    {unlock:12, title:`Paragraph one`, body:[`Vellacott declined Meridian's business interruption claim. Henry moved Nico to paragraph one of his report, as a witness.`]}],
   quote:{unlock:4, text:`Worth a try.`},
   ties:[{unlock:4,id:`nico`,text:`The auditor whose initials are on the backups.`}] },

 { id:`kade`, name:`Simon Kade`, role:`Meridian's founder and chairman. 52.`, firstChapter:3, speaker:`Kade`,
   look:`Man, 52, a cyclist's build, silver at the temples, an easy warm smile, a good suit.`,
   sections:[
    {unlock:3, title:`The chairman`, body:[`Kade founded Meridian Clearing and chairs its board. His 300 million dollar insurance claim says a sophisticated outside attack beat controls his company designed with care. On Friday, March 12, he met the people who would restart settlement on Sunday, and he held Nico's hand a second longer than anyone else's.`]},
    {unlock:11, title:`Geneva`, body:[`At nine on Wednesday night, Denver time, five in the morning in Switzerland, he put his card in the reader in Varga's bunker and left for a 7:40 flight from Geneva. Varga told him his insurer had better pay quickly, because he owed Varga the difference. He was arrested at his gate holding his boarding pass.`]}],
   quote:{unlock:3, text:`We all want the same thing, Nico.`},
   ties:[{unlock:3,id:`nico`,text:`The auditor who ran down nine flights.`},{unlock:3,id:`gretchen`,text:`His CFO.`}] },

 { id:`clare`, name:`Clare Ashdown`, role:`The Annex.`, firstChapter:7, speaker:`Clare`,
   look:`Woman, 34, short dark hair, a navy coat, a paper cup of tea.`,
   sections:[
    {unlock:7, title:`Teterboro`, body:[`She was waiting by the door of the private terminal at Teterboro on Tuesday night, March 23, drinking tea from a paper cup, when Nico came off Conrad Delaney's plane.`]},
    {unlock:8, title:`The Promenade`, body:[`On Wednesday morning she found Nico on a bench on the Brooklyn Heights Promenade and set a cup of tea down beside him. She'd talked to Agent Obi. She asked him whether Harper had left him anything.`]},
    {unlock:9, title:`You're done`, body:[`On Easter Sunday, March 28, on a bench by the Triton fountain outside Valletta's City Gate, Nico told her about Varga's offer and his answer. She told him he was done, and to go home.`]},
    {unlock:10, title:`The notebook`, body:[`Before she told him he was done, Nico held out Harper's notebook, sealed in his own handwriting, and asked her to get it to Agent Obi. She took it.`]},
    {unlock:11, title:`Deniable`, body:[`She was on the police helicopter with a paper cup of tea. She told Nico he'd never been alone, he'd been deniable, and that Agent Obi had rung the Annex on March 23. Then she showed him the cover sheet of the evidence package that brought the Swiss police: a law firm on Main Street in Aspen, dated Tuesday, March 23.`]},
    {unlock:12, title:`Frozen`, body:[`She called Nico's hospital room in Bern to tell him the Zug account would stay frozen for years. She told him about a photograph on Ivo Lasch's phone, and said she wouldn't ask who made the call on Monday.`]}],
   quote:{unlock:7, text:`We've known this aircraft for years.`},
   ties:[{unlock:7,id:`nico`,text:`Met him off the plane.`}] },

 { id:`leah`, name:`Leah Soto`, role:`Payments operations manager at Wardell National Bank, New York. 31.`, firstChapter:8, speaker:`Leah`,
   look:`Woman, 31, small, in a dark coat, a bank lanyard tucked out of sight, a thumbnail bitten down to nothing.`,
   sections:[
    {unlock:8, title:`Fulton Street`, body:[`Harper met her in February. At 8:15 on Wednesday, March 24, on the downtown platform at Fulton Street, Leah gave Nico eleven pages from a workbook she built on her own laptop: one night of her bank's payments to a customer called Calypso. Her desk had flagged that customer eleven times, and every ticket was closed as no fault found. She knows she'll lose her job for it.`]}],
   quote:{unlock:8, text:`I return library books early.`},
   ties:[{unlock:8,id:`harper`,text:`Kept a standing meeting with her.`},{unlock:8,id:`nico`,text:`Gave him the night of March 4.`}] },

 { id:`ivo`, name:`Quarter zip`, role:`The man who stepped out of the elevator at Clark Street.`, firstChapter:8, speaker:`Ivo`,
   look:`Man, in his forties, rimless glasses, a gray quarter zip, a face you'd forget while you were looking at it.`,
   sections:[
    {unlock:8, title:`Clark Street`, body:[`On Wednesday, March 24, at Clark Street station in Brooklyn, he stepped out of an elevator, shot the man from Nico's stairs twice, told Nico to keep running, and rode back up. Twenty minutes later he walked past Nico on the Promenade with a coffee and nodded.`]},
    {unlock:9, title:`Old Bakery Street`, body:[`On Good Friday he sat three rows behind Nico in St John's Co-Cathedral. That evening he was waiting on Nico's step on Old Bakery Street, peeling an orange. On Saturday he followed Nico and a woman down the stairs of St Ursula Street.`]},
    {unlock:10, title:`Ivo`, body:[`His name is Ivo, and he works for Elias Varga. He took Nico's phone at Varga's gate on Gozo and patted him down to the knees. At breakfast on Tuesday, March 30, buttering his toast, he said Miss Zammit's phone had called London the night before at eleven.`]},
    {unlock:11, title:`Ivo Lasch`, body:[`His name is Ivo Lasch. In the bunker he held a gun to Nico's ear while Nico typed the code. At 11:29 he shot Nico through the right hand, and then shot Sienna on Varga's word. Swiss police arrested him in the corridor. As they walked Nico past, he said one thing: The left one, Mr. Vaughn.`]},
    {unlock:12, title:`Sunday, 9:41`, body:[`His phone held a photograph of Nico's left boot by a kitchen door on Gozo, taken on Sunday at 9:41 at night, with Mireille's phone inside it. He sent it to nobody.`]}],
   quote:{unlock:8, text:`He likes you.`},
   ties:[{unlock:8,id:`nico`,text:`Let him go.`}] },
 { id:`mireille`, name:`Mireille Zammit`, role:`Compliance analyst at Calypso Payments, Valletta. 26.`, firstChapter:9, speaker:`Mireille`,
   look:`Woman, 26, small and quick, a lot of curly hair held back by sunglasses, a small gold medal on a chain at her throat.`,
   sections:[
    {unlock:9, title:`The gun`, body:[`Harper met her in February. After that, every Saturday at noon, she came to the rail of the Upper Barrakka Gardens for the gun, in case Harper ever stopped answering. On Saturday, March 27, Nico came instead. She showed him Harper's February letter and what she knew about Calypso, and said she'd take it to Malta's regulator on Monday. She gave him a phone in her own name.`]},
    {unlock:10, title:`The harbour wall`, body:[`On Tuesday morning, March 30, police tape ran along the harbour wall below the Lower Barrakka. From the rail of the ferry coming in from Gozo, Nico saw a small shape under a sheet, and her medal on the stones.`]}],
   quote:{unlock:9, text:`There were two. The other one was German.`},
   ties:[{unlock:9,id:`harper`,text:`Kept a Saturday meeting for her.`},{unlock:9,id:`nico`,text:`Gave him a phone in her name.`}] },
 { id:`carmen`, name:`Carmen Vaughn`, role:`Nico's mother. Keeps books for a bakery in Basalt. 57.`, firstChapter:12, speaker:`Carmen`,
   look:`Woman, 57, small, with strong hands and reading glasses pushed up into her hair.`,
   sections:[
    {unlock:12, title:`Basalt`, body:[`She cleaned the Delaney house on Red Mountain from 1997 to 2016, until Conrad fired her the week he found Nico and Harper asleep in the pool house. Now she keeps books for a bakery and rents half a duplex at the end of a dead end road in Basalt, with a back step that rocks.`]},
    {unlock:12, title:`The tin`, body:[`The week she was fired she took the original 1994 Lattice page and left a blacked out copy, so Conrad would leave her son alone. She kept the page in her recipe tin with his front door key, which she never gave back. Harper found the copy in February and came to see her.`]}],
   quote:{unlock:12, text:`I wanted one thing on your face he didn't pay for.`},
   ties:[{unlock:12,id:`nico`,text:`Her son.`},{unlock:12,id:`conrad`,text:`Cleaned his house for nineteen years.`},{unlock:12,id:`harper`,text:`Sat at her kitchen table in February.`}] }
);
})();
