// Cast wiki for "No Match" (CPHIMS), bible draft v1 (2026-12-21). Replaces the Islands cast. Each section unlocks after the reader reaches the given chapter.
// Spoiler rule: a section unlocks only at the chapter where the reader learns it. Unlock 1 sections and every locked section title show from the start, so titles stay plain.
// Chapter 1 to 6 entries written 2026-12-21; later chapters add people and sections as they're written.
// No intro lines yet: a card's intro is what its "Hear" button plays, and the new cast has no voice samples recorded (the Islands
// samples in cast/voice are the old story). The intros live on the nomatch-draft branch for when the samples are made.
// Portraits: courses/cphims/cast/<id>.svg (tools/cast_avatars_cphims.py); a card without one shows initials. The Islands portraits retire with the story.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.cphims=D.cphims||{};
C.cast=C.cast||[];
C.cast.push(
 { id:`declan`, name:`Declan Briggs`, role:`Director of identity, Highline Health Exchange, 31. The narrator.`, firstChapter:1, speaker:`Declan`,
   look:`Man, 31, six foot one and lean, dark hair worn a little long, a two day beard kept exactly at two days, gray eyes, a dark jacket over a good shirt, a watch he keeps leaving in other people's apartments.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Declan has worked at Highline since he was twenty three. He owns the master patient index, the matching rules and the restriction process. Conferences put him on last, because people stay in their seats for it.`,`He drives a black 911 and lives in a loft in RiNo. He's good at the first night. He's never there for the morning.`]},
    {unlock:1, title:`The Crawlspace`, body:[`Twenty one people testified against the Yard, and nobody official would hide them. Declan and his brother do, for free and against the law. He gives each one a new name and makes the old one vanish from every hospital record in the state. A tripwire on his phone watches all forty two names.`]},
    {unlock:1, title:`Friday, September 10`, body:[`At 11:44 PM the tripwire went off in a stranger's bed on Capitol Hill. It had gone off twenty minutes earlier too, and he'd let it. A vendor's matching rule had merged Josie Ruelas's new name with her old one and with a stranger from Pueblo, and Highline had told the Yard's clinic she was in St. Brigid's ER.`,`He split her back apart in eleven minutes from the back of his brother's ambulance, and changed records no policy let him touch. Then he spent the rest of the night undoing three thousand one hundred overlays the honest way.`]},
    {unlock:2, title:`Sixty four dollars`, body:[`Luca had texted him the Friday before to borrow sixty four dollars for an inhaler. Declan read it on the stairs of a bar and thought, tomorrow. When Luca wrote back that he'd figured it out for 18.40, Declan sent a thumbs up. That price meant an old insurance card, and the card is how the Yard found him.`]},
    {unlock:2, title:`2007`, body:[`His mother kept the books at a Commerce City body shop and agreed to testify. One line on an ER form gave away the motel where she'd hidden her boys, and two nights later a man burned their car in the lot. He was eleven. He slept in a crawlspace on top of her case file so nobody could get it. He told Odessa Vance, and he'd never told anybody before.`]},
    {unlock:3, title:`Tuesday, September 21`, body:[`On Tuesday, September 21, he copied a real discharge message in Highline's queue and put Josie's old name on it, so the Yard would send somebody to a pharmacy in Pueblo. He also built a watch on the Yard's laptop and told no one. The next night the watch opened a stranger's chart, and he kept reading after he had his answer.`]},
    {unlock:4, title:`The switch`, body:[`He could have beaten Keelson by changing one number on a whiteboard, and he gave the marker back. He lost seven to two, and Iris put him in charge of the switch.`,`The next morning Delia asked him to stay for breakfast. He told her a server was on fire. That night, to win an argument about a test plan, he signed in to the new console on Vera Kessling's work laptop.`]},
    {unlock:5, title:`A second tab`, body:[`He held a bag of saline at a fire and photographed the Yard's laptop without touching it. The pictures blinded Prairie Gate in five days. He had them for six before he saw the other clinic's name, and by then he'd parked his car in front of a motel in Craig.`]},
    {unlock:6, title:`12:38`, body:[`He put a line back in a report that he could've let a lawyer cross out. It said he'd hidden one person by hand. It was the honest thing to do, and twenty people got a copy.`]}
   ],
   quote:{unlock:1, text:`I'd said it in a lot of doorways. I'd never had to remember which ones.`},
   ties:[{id:`grady`, unlock:1, text:`His brother. He raised him.`},{id:`josie`, unlock:1, text:`One of the twenty one.`},{id:`paige`, unlock:1, text:`Three weeks in 2025. Then he stopped answering.`},{id:`kofi`, unlock:1, text:`His deputy.`},{id:`iris`, unlock:1, text:`His boss. She hired him at twenty three.`}]},
 { id:`grady`, name:`Grady Briggs`, role:`Firefighter paramedic, North Range Fire Rescue, 27. Declan's brother.`, firstChapter:1, speaker:`Grady`,
   look:`Man, 27, six foot three and big through the shoulders, buzzed hair, a nose broken by a hockey stick at fifteen, a North Range Fire Rescue hoodie, an easy grin.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Seven years on the job, twenty four hours on and forty eight off. Calm, funny, few words under pressure and a great many about his brother's love life. Strangers trust him at two in the morning.`]},
    {unlock:1, title:`The rig`, body:[`A 2009 box ambulance he bought for sixty two hundred dollars, clean title in his name. The driver's side still says AMBU in ghost letters. It lives in a rented bay in Globeville that the brothers call the garage. Grady drives the twenty one at night.`]},
    {unlock:1, title:`May`, body:[`He and Marlee set the date for Saturday, May 20, 2028. At 3:30 in the morning, in a grocery store lot, he asked Declan to be his best man. Declan said yes.`]},
    {unlock:2, title:`Two exclamation points`, body:[`He worked on Luca Novak on the asphalt until a city medic took hold of his wrist. Luca had asked him for the money first, and Grady had told him to ask Declan. The brothers told each other on I-70 the next night, in the snow.`]},
    {unlock:3, title:`Sunny Side Bread`, body:[`He hid the rig behind two bakery magnets as big as doors and backed it into a lot in Pueblo. One of them blew off. He lost the silver car in a car wash with the lights out, like a submarine.`]},
    {unlock:4, title:`A great wave`, body:[`He painted the rig white with a roller. In a motel lot in Lakewood he backed it across the way out, a bike's width from the Yard's bumper, and waved like a man with a delivery to finish.`]},
    {unlock:5, title:`The coat`, body:[`He crawled into a burning body shop and dragged out a kid from the Yard. He knew who it was before he got him to the door. He called him chef.`]}
   ],
   quote:{unlock:1, text:`You raised me, Dec. You can stand next to me for twenty minutes in a rented suit.`},
   ties:[{id:`declan`, unlock:1, text:`His brother.`},{id:`josie`, unlock:1, text:`Wheeled her past the man in the cap.`}]},
 { id:`josie`, name:`Josie Ruelas`, role:`Witness against the Yard, 46. Papers say Jo Whitaker.`, firstChapter:1, speaker:`Josie`,
   look:`Woman, 46, warm brown skin, dark hair with some gray pulled back, reading glasses on her head, a cardigan, a wry half smile.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Josie kept the books at a Yard body shop from 2019 to 2026, testified in a state case in February 2027, and has been one of the twenty one since March.`]},
    {unlock:1, title:`Bay fourteen`, body:[`A kidney stone put her in St. Brigid's ER on a Friday night. In pain, she gave the registrar her real first name before she remembered the new one. She signed out against medical advice at 12:39 AM in a paper mask and Grady's hoodie, past a man in a Broncos cap who read the station number on the sleeve.`]},
    {unlock:3, title:`Brighton`, body:[`She writes down every plate that comes down her street, in columns, on the back of a receipt. She paid the Finder's invoices for the Yard, by the name. She asked Declan if his mother ever testified. He said she did, and that it came out fine.`]}
   ],
   quote:{unlock:1, text:`Forty six years I've been Josefina. The one night it hurts, I say it.`},
   ties:[{id:`declan`, unlock:1, text:`Made her Jo Whitaker.`},{id:`paige`, unlock:1, text:`Her nurse in bay fourteen.`}]},
 { id:`paige`, name:`Paige Lindell`, role:`ER nurse, nights, St. Brigid Medical Center, 30.`, firstChapter:1, speaker:`Paige`,
   look:`Woman, 30, small and strong, curly hair tied up, navy scrubs with a cartoon cat on the pocket, tired sharp eyes.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Dry, precise and hard to impress. Three weeks with Declan in August 2025, and then he stopped answering. She never got a reason.`]},
    {unlock:1, title:`The fingerstick`, body:[`Josie's outside records showed a stranger's warfarin, and the doctor ordered an INR and a CT for a bleed and wrote for a night in observation. Paige ran a fingerstick INR before anybody gave anything. One point oh. She got Josie out the door instead.`]},
    {unlock:6, title:`Forty Fridays`, body:[`St. Brigid's fired her for forty charts she never opened. She had a paper calendar with cats on it, and thirty one of the forty were nights she wasn't working. On one of them she was a bridesmaid in Tulsa, in teal.`]},
    {unlock:6, title:`The reservation`, body:[`Declan told her why he'd stopped answering. She poured out his coffee, washed the cup, and filled it again. She'd had a table for two that night and never canceled it. They called her twice.`]}
   ],
   quote:{unlock:1, text:`She's not on warfarin. Somebody else is.`},
   ties:[{id:`declan`, unlock:1, text:`He stopped answering.`},{id:`josie`, unlock:1, text:`Her patient.`}]},
 { id:`kofi`, name:`Kofi Asante`, role:`Identity analyst, Highline Health Exchange, 26. Declan's deputy.`, firstChapter:1, speaker:`Kofi`,
   look:`Man, 26, slim, close cut hair, wire glasses, a pressed button down with the sleeves still buttoned at three in the morning.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Precise, deadpan, and faster to the office at midnight than his boss has ever been. He wants Declan's chair someday, earned and not handed.`]},
    {unlock:1, title:`A careful question`, body:[`At 2:45 AM he asked whether the overlay report should include the other unlinks from this summer. Declan said just tonight's. Kofi didn't ask again.`]},
    {unlock:2, title:`Emergency procedure one`, body:[`With twenty five minutes to spare he told Declan that a freeze that was only a line in a plan couldn't stop a scheduled change. By 10:56 he owned a signed one. He says he'd like it framed.`]},
    {unlock:3, title:`Pueblo's queue`, body:[`He came in at 11:19 at night in a raincoat over his pajamas to bring a dead feed back. He asked if the last message in the line was one of Pueblo's, and Declan said it was. The next day he asked to learn the restriction process, and what he'd see in there.`]},
    {unlock:4, title:`In the stairwell`, body:[`He told Declan somebody might ask how he knows where people go. He looked at the wall when he said it. That night he kept five hundred real people out of a test nobody had signed for.`]},
    {unlock:5, title:`June was quiet`, body:[`He ran the access reviews nobody had done since June, and handed Declan a clean page for a month that wasn't. He straightened the pens while Declan read it.`]},
    {unlock:6, title:`One change, by hand`, body:[`He found the hole that was swallowing St. Brigid's records and closed it nine minutes before midnight. The next day he sat on a bucket and read a night out loud, and when he got to 12:38 he read that too.`]}
   ],
   ties:[{id:`declan`, unlock:1, text:`His boss.`}]},
 { id:`iris`, name:`Iris Weller`, role:`Executive director, Highline Health Exchange, 49.`, firstChapter:1, speaker:`Iris`,
   look:`Woman, 49, lean runner's build, short silver streaked hair, reading glasses pushed up, a fleece over a blouse.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Wry, tired and loyal. In February 2023 Highline's index went dark for forty one hours, and Declan rebuilt it. She hasn't forgotten.`]},
    {unlock:4, title:`It's yours`, body:[`She gave the switch to the one person who'd argued against it. She said nobody would watch it harder.`]},
    {unlock:6, title:`She didn't ask`, body:[`She read the line about 12:38 twice. Then she looked at Declan for a while, and told him to send it.`]}
   ],
   quote:{unlock:1, text:`Not forty things. Five, with names.`},
   ties:[{id:`declan`, unlock:1, text:`Hired him at twenty three.`},{id:`kofi`, unlock:1, text:`Works for her director of identity.`}]},
 { id:`callahan`, name:`Shane Callahan`, role:`Sergeant, Denver Police, detailed to a state medical identity fraud task force.`, firstChapter:1,
   look:`Man, 41, big, ginger, freckled forearms, a Broncos lanyard, a friendly grin.`,
   sections:[
    {unlock:1, title:`12:52 AM`, body:[`A name on a records request in Highline's legal queue. All records, all members, for Josefina Ruelas, filed fourteen minutes after Declan made her stop existing.`]},
    {unlock:2, title:`At the tape`, body:[`Big, funny and good with names. He brought the patrol cops coffee the night Luca died, and called Highline's on call from forty feet away without knowing it. He asked for two weeks of silence on the case, and then for a list of everybody whose records are locked.`]},
    {unlock:3, title:`A photograph`, body:[`He's in the photo with his arm around Amos Burke's neck, laughing. The card under the frame says partner.`]},
    {unlock:4, title:`Is that a burrito?`, body:[`He brought Delia coffee, called Amos Burke the best partner he ever had and asked about a truck with a bread sign on it. He got close enough to a wanted phone to hear the foil crinkle.`]},
    {unlock:6, title:`A nice picture`, body:[`He sat in a chair by the ER desk every Friday for three years. When Paige lost her badge, he got down on the floor to help her look for it.`,`He came to Declan's door with a photo of a black 911 in Craig, admired the record player, and left his card in the pocket of Delia's jacket.`]}
   ],
   ties:[{id:`josie`, unlock:1, text:`Asked for her records by her old name.`},{id:`declan`, unlock:2, text:`Saw his keynote in Keystone.`}]},
 { id:`luca`, name:`Luca Novak`, role:`Line cook, Aurora, 24. Papers say Luke Hadley.`, firstChapter:2, speaker:`Luca`,
   look:`Man, 24, skinny, dark hair flattened by a cook's cap, checkered kitchen pants, a white T-shirt, a canvas knife roll under one arm, a big grin.`,
   sections:[
    {unlock:2, title:`Who he is`, body:[`He testified against the Yard in 2025 and was the second person Grady ever drove. He'd just been moved up to sauté for a Saturday wedding. He makes jokes when he's scared.`]},
    {unlock:2, title:`Wednesday, September 15`, body:[`A man at his pharmacy asked for him by his old name. He ran home and texted Grady. At 6:07 PM a silver sedan hit him on the sidewalk outside his building. He died at 6:19.`]}
   ],
   quote:{unlock:2, text:`I testified against actual criminals, and the only thing that ever hurt me was your bedpans.`},
   ties:[{id:`grady`, unlock:2, text:`Drove him in 2025. Called him chef.`},{id:`declan`, unlock:2, text:`Named him Luke Hadley.`},{id:`delia`, unlock:2, text:`Her witness. He cooked for her once.`}]},
 { id:`delia`, name:`Delia Avila`, role:`Investigator, Denver DA's witness unit, 32.`, firstChapter:2, speaker:`Delia`,
   look:`Woman, 32, small and quick, black hair in a low knot, a scar through one eyebrow, a navy blazer a little too big for her.`,
   sections:[
    {unlock:2, title:`Who she is`, body:[`When the witness program turns somebody down, she brings Declan the name. It breaks every rule she swore to. She covers her mouth when she laughs.`]},
    {unlock:2, title:`At the tape`, body:[`She called Declan to come stand with her outside Luca's building. When he told her he was the one who'd said which door, she didn't tell him it wasn't his fault. She did step in front of him when the sergeant started looking at faces.`]},
    {unlock:3, title:`Pueblo`, body:[`She photographed two of the Yard's men from the back of a bread truck, with the clocks set right. Then she stayed about an inch from Declan's mouth most of the way to Monument. In the morning she found one of the two men on the wall of her own break room.`]},
    {unlock:4, title:`Breakfast`, body:[`She told Shane Callahan a phone was a burrito. A week later she parked a county car across a motel driveway to stop the Yard, and locked it. At six the next morning she asked Declan to stay for breakfast. She only asked once.`]},
    {unlock:5, title:`Two buses`, body:[`She took two buses to get her car back. Then she drew the Yard's whole hunt on Declan's wall in one night and had it in front of the state by nine. She's still mad, and she said so for the record.`]},
    {unlock:6, title:`A cardboard box`, body:[`She sat on a fire escape in her socks while Shane Callahan looked at her jacket. The next morning they suspended her over a county car. She had a stapler, a plant, and a file nobody could take from her.`]}
   ],
   quote:{unlock:2, text:`Don't be nice to me. I'll hit you.`},
   ties:[{id:`declan`, unlock:2, text:`Brings him the names. He's careful around her.`},{id:`luca`, unlock:2, text:`Her witness.`}]},
 { id:`hector`, name:`Hector Salas`, role:`Tow truck driver and witness, 29.`, firstChapter:2, speaker:`Hector`,
   look:`Man, 29, compact, brown skin, short black hair, a work jacket with the patch picked off, a bag of sunflower seeds in one hand.`,
   sections:[
    {unlock:2, title:`Who he is`, body:[`He told a judge in August where the Yard's stolen cars went at night. Quiet, careful and very neat with sunflower seeds. He asked for one thing, a phone call home to his mother in Trinidad.`]},
    {unlock:2, title:`Vail Pass`, body:[`He spent two and a half hours in a chain up lot with the Yard parked four rows back. Odessa Vance drove him the rest of the way to Grand Junction, and he made his call from her phone.`]}
   ],
   ties:[{id:`odessa`, unlock:2, text:`Drove him over the pass.`}]},
 { id:`odessa`, name:`Odessa Vance`, role:`Former long haul trucker, 34. Papers say Ona Hollis.`, firstChapter:2, speaker:`Odessa`,
   look:`Woman, 34, tall and broad, red hair going gray at the temples, sun on her forearms, a feed cap, a canvas coat, a trucker's squint, a handheld radio on her belt.`,
   sections:[
    {unlock:2, title:`Who she is`, body:[`She hauled freight for sixteen years, then testified that a Yard chop shop had used her own trailer. Client number three. Declan told her to stay home in Silverthorne, keep quiet and get rid of the radio. She kept the radio.`]},
    {unlock:2, title:`Channel nineteen`, body:[`She turned up at the Vail Pass chain up lot with her own chains and a lecture. When the man in the Broncos cap went for the rig's side door, she said one sentence into her radio, and fourteen truckers got out of bed.`]},
    {unlock:5, title:`The trial`, body:[`She followed Beau to Craig in her Tahoe and put his taste in music on trial over the radio. Hers was a song about a truck. The truck dies.`]}
   ],
   quote:{unlock:2, text:`I said nobody I know is that stupid. Then I put my boots on.`},
   ties:[{id:`declan`, unlock:2, text:`Gave her a new name. She got the truth out of him.`},{id:`hector`, unlock:2, text:`Her passenger.`}]},
 { id:`josephine`, name:`Josephine Ruelas-Ortiz`, role:`Retired, Pueblo, 71. The stranger whose records were stitched to Josie's.`, firstChapter:3, speaker:`Josephine`,
   look:`Woman, 71, small, white hair set in curls, a purple coat, a cane she's quick with, a wire shopping cart.`,
   sections:[
    {unlock:3, title:`Two Ruelases`, body:[`Highline's bad rule merged her with Josie on September 10, a stranger with the same birthday and a name close enough. On Tuesday night Declan matched a dangerous blood test to her the right way, and her doctor told her to pick up a weaker pill on Wednesday. It was the same pharmacy he'd just baited.`]},
    {unlock:3, title:`The purple coat`, body:[`She'd never seen Declan before. She hit him in the shin with her cane, told him he was late and let him walk her out past two of the Yard's men. She can't go home for a while. She's at her daughter's.`]}
   ],
   quote:{unlock:3, text:`And who's the one who breaks it?`},
   ties:[{id:`declan`, unlock:3, text:`He got her out. He's also why she was in it.`},{id:`josie`, unlock:3, text:`Same birthday, different year. They've never met.`}]},
 { id:`locke`, name:`Locke`, role:`The Finder. Finds people for the Yard.`, firstChapter:3,
   look:`Nobody in the book has seen him yet.`,
   sections:[
    {unlock:3, title:`By the name`, body:[`He finds people through their doctors. Josie never met him, but she paid his invoices, nine names in all. On Tuesday, September 21, he asked Highline for every witness against the Yard, one at a time, in alphabetical order. He was counting how many came back with nothing.`]}
   ],
   ties:[{id:`josie`, unlock:3, text:`Paid his invoices.`}]},
 { id:`burke`, name:`Amos Burke`, role:`Retired Denver police detective, 63.`, firstChapter:3,
   look:`Man, 63, heavy through the shoulders, gray mustache, a tan coat, a still face.`,
   sections:[
    {unlock:3, title:`The old man`, body:[`He held a pharmacy door in Pueblo for Declan and never said a word. In the photo from that night a big orange sign lights up his face. Declan had seen it lit that color once before, from a motel window in Longmont, with his mother's car on fire.`,`He retired from the Denver police in June 2015, after twenty five years. His partner was Shane Callahan.`]},
    {unlock:5, title:`Carnations`, body:[`He watched the body shop burn from behind the tape. Three nights later he came to the burn unit with flowers, and a nurse about five feet tall sent him back to the elevator.`]}
   ],
   ties:[{id:`callahan`, unlock:3, text:`His last partner on the job.`}]},
 { id:`vera`, name:`Vera Kessling`, role:`Implementation lead, Talus Health Partners, 33.`, firstChapter:4, speaker:`Vera`,
   look:`Woman, 33, tall, freckles, a sharp bob, a gray company fleece over a white shirt, a laugh that seems to surprise her.`,
   sections:[
    {unlock:4, title:`Who she is`, body:[`She writes test plans, and she's funny about them. She put the pizza on the critical path. She lives on Zuni Street with a cat named Rollback, and Zuni Street is how she's listed in Declan's phone.`]},
    {unlock:4, title:`Four hundred and twelve tests`, body:[`Declan told her there wasn't one for somebody who's hiding. She said there had to be, and slid her laptop over so he could show her. He was right. She thanked him and started writing it.`]}
   ],
   quote:{unlock:4, text:`Whoever wrote that one's been hurt.`},
   ties:[{id:`declan`, unlock:4, text:`Beat him seven to two. Still wanted to know what the five was.`},{id:`rusk`, unlock:4, text:`Works with him at Talus.`}]},
 { id:`rusk`, name:`Martin Rusk`, role:`Conversion lead, Talus Health Partners.`, firstChapter:4, speaker:`Rusk`,
   look:`Man, late thirties, medium height and build, a pressed shirt, reading glasses on a cord, a mild face that's hard to remember.`,
   sections:[
    {unlock:4, title:`One good question`, body:[`He'd be the one who moves Highline's records to the new engine. At the demo he asked how Highline looks after its restricted patients. Nobody else had. He wrote down the answer and said thank you.`]}
   ],
   ties:[{id:`vera`, unlock:4, text:`Works with her at Talus.`}]},
 { id:`beau`, name:`Beau Tobias`, role:`Witness against the Yard, 19.`, firstChapter:4, speaker:`Beau`,
   look:`Man, 19, broad shouldered, a wrestler's build, short messy brown hair, a wrestling hoodie, a duffel bag on his back and a round speaker under one arm.`,
   sections:[
    {unlock:4, title:`Who he is`, body:[`Loud, sweet and never without a speaker. He testified on Monday, September 27, and two nights later the Yard was driving past his motel window every nine minutes.`]},
    {unlock:4, title:`The letter`, body:[`He was born with his heart's plumbing switched, and it was fixed when he was six days old. The heart clinic asked where he was staying, so he told them. He'd asked for his records to be locked, and he had a letter from Highline that promised somebody checked who opened them. Nobody had since June.`]},
    {unlock:5, title:`One fifty seven`, body:[`He got a room over a feed store in Craig, two blocks from a wrestling club that was short a man at his weight. He was on the mat in ten minutes.`]},
    {unlock:6, title:`This guy`, body:[`They offered him Durango. He'd made a friend named Moose, who's little. He said he liked the person he was in Craig and asked if he could keep him.`]}
   ],
   quote:{unlock:4, text:`Is this witness protection? It looks like a bread truck.`},
   ties:[{id:`grady`, unlock:4, text:`Got him out of the parking lot.`},{id:`delia`, unlock:4, text:`Her witness.`}]},
 { id:`marlee`, name:`Marlee Ochs`, role:`Middle school science teacher, Thornton, 27. Engaged to Grady.`, firstChapter:5, speaker:`Marlee`,
   look:`Woman, 27, average height, light brown hair in a loose braid, a school hoodie with a paint stain on the cuff, a pie dish in both hands, an amused, level look.`,
   sections:[
    {unlock:5, title:`Who she is`, body:[`She teaches seventh grade science, and she isn't afraid of either brother. She brought the pie to Station 6 and found Declan by the engine. She knows Grady's keeping something from her. She asked for one wedding present, which was Grady, in May, in one piece.`]}
   ],
   quote:{unlock:5, text:`I'm not going to ask you. You'd tell me something very good.`},
   ties:[{id:`grady`, unlock:5, text:`She's marrying him in May.`},{id:`declan`, unlock:5, text:`He promised her.`}]},
 { id:`travis`, name:`Travis`, role:`Works for the Yard.`, firstChapter:5,
   look:`Man, mid twenties, slim, a good haircut, a nice jacket, a quick, charming grin.`,
   sections:[
    {unlock:5, title:`The phone`, body:[`He put a stranger's pills in her cart for her in Pueblo and left his phone in the bag. The Yard had him sleeping in a body shop after that, and the night it burned, the side door was locked from the outside.`]},
    {unlock:5, title:`What he said`, body:[`He gave the state his passcode and everything he knew. When they asked about the truck in Pueblo, he said he'd never got a look at the driver.`]}
   ],
   ties:[{id:`grady`, unlock:5, text:`Pulled him out.`},{id:`burke`, unlock:5, text:`Worked for him.`}]}
);
})();
