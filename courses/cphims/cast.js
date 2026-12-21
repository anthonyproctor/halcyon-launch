// Cast wiki for "The Cascade Chair" (CPHIMS), "Islands" frame (bible approved 2026-12-18). Each section unlocks after the reader reaches the given chapter.
// Spoiler rule: a section unlocks only at the chapter where the reader learns it. Unlock 1 sections and every locked section title show from the start, so titles stay plain.
// Portraits: courses/cphims/cast/<id>.svg (tools/cast_avatars_cphims.py); a card without one shows initials. Voice samples: courses/cphims/cast/voice (tools/cast_samples.py cphims).
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.cphims=D.cphims||{};
C.cast=C.cast||[];
C.cast.push(
 { id:`maria`, intro:`I'm Maria Santos. I started at the Greeley ICU desk at eighteen, answering the phones. I was a nurse on that unit for eight years, and now I'm a vice president at Cascade Valley Health. My job is One Chart: three Wyoming hospitals onto the same record as the other eight, in twenty one days. I'm good at first nights. I'm usually gone before breakfast.`, name:`Maria Santos`, role:`Vice president of clinical systems, Cascade Valley Health, 36. Former Greeley ICU nurse. The narrator.`, firstChapter:1, speaker:`Maria`,
   look:`Latina woman, 36, dark hair in a low knot, navy blazer over a plain top, a hospital badge clipped at the collar, steady eyes that have worked a lot of night shifts.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Maria grew up in Pueblo West. At eighteen she was the night unit secretary at the Greeley ICU, and she stayed on that unit as a nurse from 2013 to 2021. Then informatics, then the Penwright launch, and at 35 a vice president's office in Fort Collins.`,`She counts things. She gives report in short sentences when she's scared. She's charming on a first night and gone before anyone wakes up.`]},
    {unlock:1, title:`Day one`, body:[`On Saturday, September 25, a ransom note came up on every screen at a Cascade clinic in Rawlins. By 3:05 it was every MedaLink hospital in Wyoming, and she knew whose tunnel it was. She'd carried the request into Ochoa's office herself in June 2025, and she didn't say so. At 3:20 she said yes to cutting Cheyenne, Laramie and Rawlins off from everything. Forty minutes later a seventeen year old's head CT had nowhere to go.`,`At 6:02 the attacker typed her name in a chat window a foot from her hand.`]},
    {unlock:2, title:`The rule`, body:[`On night two, in Laramie, she wrote an emergency rule for three hospitals on paper: call the receiving pharmacist when a faxed med list shows exactly twenty. At 11:20 Renee handed her page one of her own mother's list. Maria counted fourteen and read Page 1 of 2 at the bottom. Page two's allergies, she told Renee. Go be with her. I'll fax it myself. Then the pharmacist called her upstairs, and page two stayed in the printer.`]},
    {unlock:3, title:`Something she doesn't talk about`, body:[`There's a night from her first year as a nurse that she keeps to herself. A transfer from a small Wyoming hospital, and a page that wasn't there.`]},
    {unlock:5, title:`The ninth`, body:[`She wanted the ninth for Sam, and because the insurer's forensics team started reading vendor exceptions on the eleventh.`]},
    {unlock:5, title:`The glass`, body:[`She wasn't on the review and she wasn't family, so on Wednesday at 4:10 she stood in the hall on the wrong side of the glass. Renee saw her and pulled the curtain.`]},
    {unlock:6, title:`Her signature`, body:[`With Nate she took the board a plan to move out of the compromised system a week early. She signed it, including the line that cut the last practice run of the conversion.`]},
    {unlock:7, title:`The wrong call`, body:[`When the attackers named Marcus, she let Nate watch his accounts. You could've asked me, Marcus said.`]},
    {unlock:8, title:`Irene's kitchen`, body:[`In May she finally told Irene about the night from her first year. Then it's ours, Irene said.`]},
    {unlock:9, title:`Four hundred yards`, body:[`On cutover night Marcus collapsed in the Relay room. She went to the ED, then walked back to the bridge, because three hospitals were mid cutover and she was the one who'd signed. He died four hundred yards away while she was reading accession numbers.`]},
    {unlock:11, title:`The garage`, body:[`On the night of his memorial she told Sam the whole story of her first year, in his garage. In the morning she was still there for breakfast.`]},
    {unlock:12, title:`The chair`, body:[`Before she gave the board her plan in March, she stood up and told them herself that Ochoa signed the exception because she asked him to. They named her interim CIO. She still works a night in Rawlins every other week, on her own license.`]}
   ],
   quote:{unlock:1, text:`I'm good at third dates. There usually isn't a fourth.`},
   ties:[{id:`ochoa`, unlock:1, text:`Her boss.`},{id:`marcus`, unlock:1, text:`The man who built Relay.`},{id:`nate`, unlock:1, text:`Runs the cyber side of the incident.`},{id:`sam`, unlock:1, text:`A Greeley ICU night nurse she hasn't talked to in six years.`},{id:`irene`, unlock:2, text:`Her old night charge. She calls her on Sundays.`},{id:`renee`, unlock:3, text:`Will never forgive her.`}]},

 { id:`sam`, intro:`Sam Delgado. Night nurse, Greeley ICU, since February 2014. I do search and rescue in the Poudre Canyon and I'm halfway through rebuilding a 1979 Bronco. Tell her it still prints.`, name:`Sam Delgado`, role:`Greeley ICU night nurse, 38.`, firstChapter:1, speaker:`Sam`,
   look:`Man, 38, short dark hair, a few days of stubble, navy scrubs under a faded fire department hoodie, Bronco keys on a carabiner at his hip.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Sam has worked nights in the Greeley ICU since his first week as a nurse. He's blunt and he's the funniest person in the building. On day one, with the islands back on fax, he was the voice behind Bev telling Maria the old machine still prints.`]},
    {unlock:2, title:`2021`, body:[`He and Maria were partners on nights for years and together for three. In March 2021 he asked her to move into his house. The same week her informatics job came through, and she cleared her things out while he was on shift and left a note on the counter.`]},
    {unlock:3, title:`Dee's nurse`, body:[`At 2:30 on Monday morning he pushed the heparin bolus the protocol called for on a transfer from Laramie. Her faxed list had come through missing a page.`]},
    {unlock:4, title:`Instead`, body:[`She came to tell him about page one, and kissed him instead.`]},
    {unlock:4, title:`The fax desk`, body:[`Off patient care while the review was open, he asked to work the Greeley transfer desk, counting every fax that came in from the islands.`]},
    {unlock:5, title:`The catch`, body:[`At 3:05 Thursday morning a Rawlins cover sheet said three pages and two came through. He counted, and called. Maria was on the Rawlins floor at the other end, and she found page three in the tray.`]},
    {unlock:6, title:`The fight`, body:[`She went to his charge nurse to get him off the desk. He finished counting the cover sheet in his hand before he looked at her. Six days of silence followed.`]},
    {unlock:8, title:`Go`, body:[`On the 2 AM checkpoint video he leaned into the camera. Greeley's green. And somebody owes me breakfast. On go/no-go morning he sent her one word.`]},
    {unlock:10, title:`The review`, body:[`His review closed as a system failure. He cried in the Bronco in his driveway, and she sat in the passenger seat. Then he ended things with Jen.`]},
    {unlock:11, title:`The garage`, body:[`After the memorial she told him the whole story. She went home with him and stayed for breakfast.`]},
    {unlock:12, title:`Charge`, body:[`He got Bev's charge slot, and he hates how he got it.`]}
   ],
   quote:{unlock:1, text:`Tell her it still prints.`},
   ties:[{id:`maria`, unlock:2, text:`His ex. She left a note.`},{id:`bev`, unlock:1, text:`His charge nurse.`},{id:`dee`, unlock:3, text:`His patient.`},{id:`renee`, unlock:5, text:`Forgave him.`},{id:`theo`, unlock:8, text:`His friend.`}]},

 { id:`ochoa`, intro:`Raymond Ochoa, CIO. I hired Maria because she's been woken up by every system we own. Before you fix anything, know what you own and who you serve.`, name:`Dr. Raymond Ochoa`, role:`Chief information officer, Cascade Valley Health. Maria's boss.`, firstChapter:1, speaker:`Ochoa`,
   look:`Hispanic man in his early sixties, short gray hair, reading glasses pushed up, open collar shirt under a gray sport coat, a yellow legal pad under one arm.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Ochoa runs information technology for all of Cascade. He's skeptical, fair and blunt about money, and he wants the truth early, even when it's bad. In the Full Course his lessons are on a legal pad.`]},
    {unlock:3, title:`The last few`, body:[`I've signed a lot of things in this job, he tells her. I'd like the last few to be ones I never have to explain.`]},
    {unlock:7, title:`The exception`, body:[`In June 2025 he signed the exception that kept the MedaLink vendor's tunnel open for the Penwright launch. When Nate asked who asked for it, he said, I signed it. That's the part that matters. After Maria put it in writing herself, he said, I'd already written it with only my name on it. Now I write it again, and this time I say why I signed.`]},
    {unlock:10, title:`In his words`, body:[`His letter to the insurer said he signed the exception at the request of the Penwright product owner, Maria, to hold a launch date, and that its one safeguard never ran. The general counsel wanted it softened. Cascade told its insurer in his words.`]},
    {unlock:12, title:`What he hadn't said`, body:[`Ochoa had a plan of his own the whole time. It comes out in the last chapter. Before the board hears her name, he tells them what he signed. Who asked me for it is yours to tell, he tells Maria.`]}
   ],
   ties:[{id:`maria`, unlock:1, text:`He hired her.`},{id:`nate`, unlock:7, text:`Found his signature on the exception.`},{id:`glenn`, unlock:3, text:`The CFO he answers to on money.`}]},

 { id:`marcus`, intro:`Marcus Bell. Interfaces. I built Relay, and I know where every message in this company goes, because I put it there. Drummer showed up. So, good.`, name:`Marcus Bell`, role:`Interface engineer, about sixty. Built Relay.`, firstChapter:1, speaker:`Marcus`,
   look:`Black man around sixty, close cropped gray beard, bald, a fleece vest over a flannel shirt, reading glasses on a cord, a roll of antacids in his shirt pocket.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Marcus runs Relay, the interface engine, from a basement room in Fort Collins with a space heater. He plays pedal steel in a Friday bar band and has a granddaughter in Tucson who laughs at his voice. He keeps most of Relay in his head, and he won't let anyone near production.`]},
    {unlock:3, title:`Omaha`, body:[`In 2009 he was laid off in Omaha after he'd written everything down. He learned what a good binder does for the people who stay.`]},
    {unlock:6, title:`Sixty three in eight`, body:[`To go early, every feed that ever held a MedaLink login had to be rebuilt clean. That was sixty three interfaces in eight days, and only Marcus knew them all. I can do it, he said. You want a second? Clone me.`]},
    {unlock:7, title:`Named`, body:[`The attackers posted a note thanking him for leaving the door open. He hadn't. Maria let Nate watch his accounts anyway. Then she went down and told him the tunnel was hers, and she kept the watch on. I told you I don't forget that, he said. I don't.`]},
    {unlock:8, title:`The binder`, body:[`Thursday night she told him she'd had a door of her own and pointed the room at him. The truth you brought Monday, he said. Sorry took three more days. Then he handed her the binder. Read it, he said. Then quit asking me who my second is.`]},
    {unlock:9, title:`Cutover night`, body:[`At 3:52 the page he built went off, and nobody answered it. Yesenia found him on the Relay room floor at 4:05. He died at the Fort Collins hospital at 7:40. His binder finished the cutover.`]},
    {unlock:10, title:`The last page`, body:[`The last page of the binder cleared him.`]}
   ],
   quote:{unlock:1, text:`Relay gives me heartburn.`},
   ties:[{id:`yesenia`, unlock:1, text:`The only person he lets watch him work.`},{id:`maria`, unlock:1, text:`His boss's boss.`},{id:`nate`, unlock:7, text:`Watched his accounts.`}]},

 { id:`yesenia`, intro:`Yesenia. Relay analyst. I've watched Marcus work for two years and touched nothing. Can I sit with you on the production queues today?`, name:`Yesenia`, role:`Relay analyst, 28.`, firstChapter:1, speaker:`Yesenia`,
   look:`Woman, 28, black hair in a high ponytail, oversized glasses, a cardigan over a Cascade polo, a notebook full of queue names.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Yesenia works for Kiran and wants to work for Marcus. He hasn't let her into production. Not today. Not most days.`]},
    {unlock:3, title:`The whiteboard`, body:[`Her name went up under his on the Relay whiteboard. Still no production.`]},
    {unlock:8, title:`Fresh at six`, body:[`At ten on go/no-go night Marcus sent her home: I need you fresh at six. She couldn't sleep, and came in two hours early with his burrito order.`]},
    {unlock:9, title:`Four oh five`, body:[`She was the one who opened the Relay room door. She ran Relay the rest of that day, and she's angry, at Maria and at herself. He told me to go home, and I went.`]},
    {unlock:10, title:`Packing his desk`, body:[`Packing his desk, she found the last page.`]},
    {unlock:12, title:`Terms`, body:[`She took his chair on her own terms. His coffee maker is on the shelf behind her, and nobody's allowed to use it.`]}
   ],
   ties:[{id:`marcus`, unlock:1, text:`Her teacher, sort of.`},{id:`kiran`, unlock:1, text:`Her boss.`},{id:`sam`, unlock:9, text:`Drove down to sit with her.`}]},

 { id:`kiran`, intro:`Kiran Bhatt. I'm Maria's deputy. I used to be a pharmacy tech, so I know what happens when a screen is wrong. When she's on the road, I take the chair.`, name:`Kiran Bhatt`, role:`Maria's deputy. Former pharmacy technician.`, firstChapter:1, speaker:`Kiran`,
   look:`South Asian man, early thirties, short black hair, rolled shirtsleeves, a lanyard badge, two pens in his shirt pocket, eager and a little tired.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Kiran builds order sets and medication workflows and runs clinical operations whenever Maria is on a floor. He never says no, and he never says he's drowning.`]},
    {unlock:6, title:`The question`, body:[`After the board voted to go early, Kiran asked the room who Marcus's second was. Nobody answered. Downstairs, on the camera, Marcus rubbed his left arm.`]},
    {unlock:9, title:`August`, body:[`In August, at 2:10 in the morning, Kiran was the one who wasn't all right, and Maria had taught him that was a compliment. You did to him what you did to me, he tells her on cutover morning. I just lived.`]},
    {unlock:12, title:`His hours`, body:[`By spring he has a job description with his hours written in.`]}
   ],
   ties:[{id:`maria`, unlock:1, text:`His boss.`},{id:`yesenia`, unlock:1, text:`Works for him.`}]},

 { id:`nate`, intro:`Nate Ostrowski, CISO. Army signal officer before this. I write every name down. What talks to MedaLink? All of it.`, name:`Nate Ostrowski`, role:`Chief information security officer. Runs the cyber branch under incident command.`, firstChapter:1, speaker:`Nate`,
   look:`White man in his late forties, high and tight graying hair, clean shaven, a pressed blue button down with the sleeves down, two laptops under one arm.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Nate joined Cascade in January 2026. On day one he came down to the Relay room with two laptops and didn't go back up. At 3:40 he cut the three Wyoming hospitals off from everything, from his phone, talking to each site's engineer.`]},
    {unlock:6, title:`Moving out`, body:[`You don't clean a house you're moving out of. You move out. He wrote four conditions for going early and taped them to the wall.`]},
    {unlock:7, title:`His own miss`, body:[`The control that would have caught the tunnel was a monthly review of its sign ins. It was his team's, and they never ran it. He wrote himself up in front of Maria.`]},
    {unlock:10, title:`The door`, body:[`After cutover the attackers stopped trying the door and called the help desk instead.`]}
   ],
   ties:[{id:`maria`, unlock:1, text:`Clinical operations to his cyber branch.`},{id:`curt`, unlock:1, text:`Keeps him on the bridge because he knows the boxes.`},{id:`joan`, unlock:1, text:`Works the breach with her.`}]},

 { id:`joan`, intro:`Joan Whitfield, privacy officer. I'm not against technology. I'm against surprises. My clock started Saturday at eight.`, name:`Joan Whitfield`, role:`Privacy officer, Cascade Valley Health.`, firstChapter:1, speaker:`Joan`,
   look:`White woman in her late fifties, silver bob, rimless glasses, a charcoal cardigan over a collared blouse, a thin binder held flat against her chest.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Joan keeps Cascade on the right side of HIPAA. She's precise and unflappable, and from the first morning of the incident she's counting.`]},
    {unlock:2, title:`The clock`, body:[`Sixty days from discovery, she says. And discovery is the day we knew, or should have.`]},
    {unlock:4, title:`One date`, body:[`When the timeline showed signs a diligent look would have caught, she named one date for both files: November 22. The same day Maria told her about Sam, Joan took her to the patient safety officer.`]},
    {unlock:10, title:`The letter`, body:[`She handed Maria an access audit with Maria's name on Dee's chart, without a word. At 2 AM she helped Maria write a letter to the Archuleta family that the general counsel won't let her send.`]},
    {unlock:11, title:`The hold`, body:[`In October she put a letter face down on the table before she let Maria read it.`]}
   ],
   ties:[{id:`maria`, unlock:1, text:`Learns to call her first.`},{id:`nate`, unlock:1, text:`Works the breach with him.`}]},

 { id:`gail`, intro:`Gail, chief nursing officer in Rawlins. Twenty two beds and the only ER for a long way in any direction. Cut me off and my nurses are back in 1995.`, name:`Gail`, role:`Chief nursing officer, the Rawlins hospital. Incident commander at Rawlins.`, firstChapter:1, speaker:`Gail`,
   look:`White woman in her late fifties, short practical gray hair, a fleece over navy scrubs, a ring of keys on a lanyard, weathered and steady.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Gail made the first call on day one. She runs nursing at Rawlins, and since that Saturday the whole building under incident command. She propped her phone on a saline bag so Maria could watch Wyatt's pupil from three hours away.`]},
    {unlock:4, title:`Rawlins`, body:[`If this goes wrong, Rawlins closes, she tells Maria. Maria promises her a night on the floor.`]}
   ],
   ties:[{id:`maria`, unlock:1, text:`Maria owes her a straight answer.`},{id:`wyatt`, unlock:1, text:`Her patient on day one.`},{id:`connie`, unlock:5, text:`Her night nurse.`}]},

 { id:`renee`, intro:`Renee. Charge nurse on the Laramie med surg floor, twenty years on the unit. My mother feeds my night shift.`, name:`Renee`, role:`Charge nurse, Laramie med surg floor. Dee's daughter.`, firstChapter:1, speaker:`Renee`,
   look:`Woman in her mid forties, dark hair in a tight bun, navy scrubs, a pen behind each ear, arms crossed.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Renee has run nights on the Laramie med surg floor for twenty years, and now she runs them on paper. She texted Maria at 6:28 on day one, and Maria called her back herself.`]},
    {unlock:2, title:`Night two`, body:[`On night two she packed her own mother's transfer to Greeley and called report from page one, and let Maria take page two.`]},
    {unlock:3, title:`Your number`, body:[`She had twenty, Maria. Your number. You decided she had fourteen.`]},
    {unlock:5, title:`After`, body:[`She forgave Sam. You did what the paper told you. She never forgave Maria.`]}
   ],
   ties:[{id:`dee`, unlock:1, text:`Her mother.`},{id:`maria`, unlock:3, text:`Won't forgive her.`},{id:`sam`, unlock:5, text:`Forgave him.`}]},

 { id:`dee`, intro:`Dee Archuleta. I drove a Laramie school bus for thirty years. I bring tamales for my daughter's night shift. You're too thin to be from Fort Collins.`, name:`Dee Archuleta`, role:`Renee's mother, 66. Retired school bus driver.`, firstChapter:1, speaker:`Dee`,
   look:`Woman, 66, short gray curls, a purple fleece, reading glasses on a beaded chain, a foil covered dish in both hands.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Last October, at 3 AM, Dee came onto her daughter's floor in a purple fleece with tamales for the crew, and pressed four of them on Maria.`]},
    {unlock:2, title:`Night two`, body:[`On night two she came into the Laramie ED with chest pain. Asked about her home medicines, she said, Just what's on the list, honey. A cardiologist had started her on a new pill six weeks before, and she hadn't told Renee.`]},
    {unlock:5, title:`Wednesday`, body:[`Dee died on Wednesday, September 29, at 4:10, with Renee holding her hand.`]}
   ],
   ties:[{id:`renee`, unlock:1, text:`Her daughter.`},{id:`walt`, unlock:4, text:`Took out her gallbladder in 1998.`},{id:`sam`, unlock:3, text:`Her nurse in Greeley.`}]},

 { id:`bev`, intro:`Bev Hart. Night charge, Greeley ICU. I've called Maria kid since she was eighteen and answering our phones. Kid. It still works. God help us.`, name:`Bev Hart`, role:`Night charge nurse, Greeley ICU.`, firstChapter:1, speaker:`Bev`,
   look:`Woman in her early sixties, short silver hair, a clipboard on her hip, reading glasses on top of her head, a navy fleece over scrubs.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Bev runs nights in the Greeley ICU and precepted Maria's first night as a nurse. On day one she found the old fax machine and the analog jack behind the desk that nobody ever pulled.`]},
    {unlock:4, title:`The desk`, body:[`She gave Sam the transfer desk.`]},
    {unlock:6, title:`No`, body:[`When Maria asked her to take Sam off the desk, Bev refused, and told him.`]},
    {unlock:10, title:`The clipboard`, body:[`After Dee, Bev stepped off charge.`]},
    {unlock:12, title:`The screen`, body:[`By February she watches Wyoming beds at night from a camera screen at the Greeley desk, and sees things first.`]}
   ],
   ties:[{id:`maria`, unlock:1, text:`Calls her kid.`},{id:`sam`, unlock:1, text:`Her night nurse.`}]},

 { id:`curt`, intro:`Curt Lasko, MedaLink support. I'm on the mountain rotation for the Wyoming sites. That login's ours. It's baked into every MedaLink server, same one since 2014.`, name:`Curt Lasko`, role:`MedaLink's support engineer on call for the Wyoming sites, 54.`, firstChapter:1, speaker:`Curt`,
   look:`Man, 54, tired eyes, a gray goatee, a MedaLink fleece, a headset on one ear and a travel mug that's seen a lot of I-25.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Curt joined the bridge by phone on day one with MedaLink's security lead and lawyer. He's quick, tired and good at his job. At 3:41 he confirmed the tunnels were down from MedaLink's side.`]},
    {unlock:2, title:`Sundays`, body:[`Three of us on the rotation, he says. My kid's in Denver. I drive down Sundays.`]},
    {unlock:10, title:`His weeks`, body:[`Marcus's last page put the sign in dates next to the on call sheet. Curt's weeks were circled. MedaLink pulled his access that Tuesday.`]},
    {unlock:10, title:`Denver`, body:[`MedaLink's Wyoming support ended with Cascade's contract, so on October 31, after twenty two years, he was out, and his insurance with him. In his truck outside a Denver treatment center he told Maria the rest. He'd set up her tunnel himself in June 2025. When the buyers asked who'd trade, he gave them her name and told them she'd traded once for a date. He gave them Marcus because Marcus kept nine years of on call sheets and would've found his weeks in an afternoon.`,`Then he took her phone and locked all four doors. You came down here alone, he said, and nobody knows where you are. Then he let her go.`]},
    {unlock:12, title:`March`, body:[`The FBI arrested him at his house in Cheyenne in March. He hadn't run. He'd driven to family hour every Tuesday all winter. The Broker wasn't in the complaint.`]}
   ],
   ties:[{id:`nate`, unlock:1, text:`On his bridge.`},{id:`marcus`, unlock:3, text:`His on call sheet is pinned on Marcus's wall.`}]},

 { id:`broker`, intro:`Hello, Maria. Twenty one days is very tight for One Chart. We can make it easier.`, name:`The Broker`, role:`A name in the corner of a chat window.`, firstChapter:1, speaker:`Broker`,
   look:`A gray chat window with a blinking cursor, and nothing else.`,
   sections:[
    {unlock:1, title:`Who they are`, body:[`Nobody at Cascade has seen them. They're pleasant, precise and patient in a chat window the ransom note points to, and they knew Maria's name before she said a word.`]},
    {unlock:7, title:`Thanks`, body:[`They posted the clinic's stolen file with a thank you note to Marcus. Then they texted Maria's own phone. Hello, Maria. We know whose launch it was. Keep looking at Marcus. We'll keep quiet. That night they wrote again. Friday, Maria. Everybody does.`]},
    {unlock:8, title:`As promised`, body:[`At go/no-go every phone in the command center buzzed at once with the 2025 ticket. TUNNEL: ALWAYS ON. REQUESTED BY: M. SANTOS. Under it, two words. As promised.`]},
    {unlock:11, title:`The loading door`, body:[`On go-live night a man in a cabinet company jacket came in a pharmacy loading door to fix a certificate nobody had called about. His badge had the right logo and somebody else's face. He ran, and left his laptop bag on the steps.`]},
    {unlock:12, title:`Congratulations`, body:[`At 11:58 one night that spring, a note came to the CIO inbox from an address that was nobody's. Hello, Maria. Congratulations on the chair.`,`The man from the loading door was never named. Laramie police had his prints off the laptop bag and no name to put with them, and he wasn't in Curt's complaint either.`]}
   ],
   ties:[{id:`maria`, unlock:1, text:`Writes to her by name.`}]},

 { id:`wyatt`, intro:``, name:`Wyatt Lund`, role:`Seventeen. Rolled his pickup south of Rawlins.`, firstChapter:1,
   look:`Teenage boy, 17, sandy hair, a rodeo T shirt, a cervical collar, a scrape across one cheek.`,
   sections:[
    {unlock:1, title:`Day one`, body:[`Wyatt rolled his pickup on a county road south of Rawlins and came in talking. By 4:45 he was confused, with a slow left pupil. His CT couldn't leave the building. The disc that went to Casper with him held pictures, not a study, and they had to scan him again. Forty one minutes. He lived.`]},
    {unlock:11, title:`Casper`, body:[`Weeks later, a nurse in Casper called before a dose.`]}
   ],
   ties:[{id:`gail`, unlock:1, text:`Her patient.`},{id:`maria`, unlock:1, text:`She cut the wire at 3:40.`}]},

 { id:`irene`, intro:`Irene Kowalski. I ran nights in the Greeley ICU, then the whole unit. Count the pages, not the meds.`, name:`Irene Kowalski`, role:`Retired Greeley ICU nurse manager, 72.`, firstChapter:2, speaker:`Irene`,
   look:`White woman, 72, short white hair, sharp eyes behind round glasses, a cardigan over a turtleneck, a coffee mug in each hand.`,
   sections:[
    {unlock:2, title:`Who she is`, body:[`Irene was night charge when Maria was the unit secretary, and she pushed Maria into nursing school. She managed the unit from 2016 until she retired in 2022. Maria calls her on Sundays. On night two Irene told her, Count the pages, not the meds, and Maria put it on a sticky note.`]},
    {unlock:8, title:`Coffee`, body:[`In May, at her kitchen table in west Greeley, Maria finally told her about the night from her first year. Then it's ours, Irene said.`]},
    {unlock:12, title:`Square capitals`, body:[`She writes in square capitals, and only when it counts.`]}
   ],
   ties:[{id:`maria`, unlock:2, text:`She taught her.`},{id:`bev`, unlock:2, text:`They ran that unit for years.`},{id:`sam`, unlock:8, text:`Sat the Greeley desk with him on cutover night.`}]},

 { id:`glenn`, intro:`Glenn Morrow, CFO. I'm not against spending. I'm against soft numbers. Tell me what a day on fax costs.`, name:`Glenn Morrow`, role:`Chief financial officer.`, firstChapter:3, speaker:`Glenn`,
   look:`White man in his late fifties, neat gray hair, wire glasses, a dark suit and a plain tie, a calculator and a sharpened pencil on the table.`,
   sections:[
    {unlock:3, title:`Who he is`, body:[`Glenn prices everything, and says so. His first job was the cost report for a twenty bed hospital in western Nebraska.`]},
    {unlock:6, title:`The vote`, body:[`My first hospital lost its ER, he said before the board met, and he recommended going early. Don't make it a habit, he told Maria.`]}
   ],
   ties:[{id:`ochoa`, unlock:3, text:`The CIO answers to him on money.`},{id:`aisha`, unlock:6, text:`They don't count benefits the same way.`}]},

 { id:`walt`, intro:`Walt Hagen. General surgeon, Laramie, thirty years. I print every note and I count the clicks out loud, because somebody should.`, name:`Dr. Walt Hagen`, role:`General surgeon at the Laramie hospital.`, firstChapter:4, speaker:`Walt`,
   look:`White man in his early sixties, thinning white hair, deep lines, scrubs under a long white coat, reading glasses low on his nose, a printed note folded in his hand.`,
   sections:[
    {unlock:4, title:`Who he is`, body:[`Walt took out Dee's gallbladder in 1998, and half her family's since. In the surgeons' lounge he tells Maria he doesn't blame her. I'd like to. It'd be easier.`]},
    {unlock:5, title:`The hall`, body:[`He stood beside Maria in the hall on Wednesday and didn't say anything at all.`]},
    {unlock:11, title:`The vest`, body:[`By go-live he's wearing a vest on his own floor.`]}
   ],
   ties:[{id:`dee`, unlock:4, text:`Has been her surgeon since 1998.`},{id:`maria`, unlock:4, text:`Counts her clicks.`}]},

 { id:`henry`, intro:`Morning. Henry Ashby, for the insurer. I'll want the logs and the images as your team preserved them, with the hashes, and a record of who's handled them.`, name:`Henry Ashby`, role:`The cyber insurer's breach investigator. A Londoner based in Denver.`, firstChapter:4, speaker:`Henry`,
   look:`White man in his early forties, dark hair going gray at the temples, a navy blazer over a loosened tie, a hard case under one arm, tired eyes that miss nothing.`,
   sections:[
    {unlock:4, title:`Who he is`, body:[`The insurer sends Henry to Rawlins on day four. He's polite, dry and exact, he asks for evidence as it was preserved, and he won't log in to look for himself.`]}
   ],
   ties:[{id:`nate`, unlock:4, text:`Asks him who decided the backups were clean.`}]},

 { id:`aisha`, intro:`Aisha Rahman, chief medical information officer. I'm a hospitalist and the sepsis alert is mine. I want a warning on the screen for every way a patient can get hurt.`, name:`Dr. Aisha Rahman`, role:`Chief medical information officer. Greeley hospitalist.`, firstChapter:5, speaker:`Aisha`,
   look:`South Asian woman, early forties, dark hair pinned up, small gold earrings, white coat over a gray blouse, a tablet in hand.`,
   sections:[
    {unlock:5, title:`Who she is`, body:[`Aisha speaks for the physicians in every system decision. She's data driven and an ally, and sometimes a rival for the same budget. Island transfers reach Greeley without labs, and her alert can't see them.`]},
    {unlock:6, title:`Against`, body:[`She argued against going early, because the Wyoming sepsis content was never tested.`]},
    {unlock:11, title:`Right`, body:[`She was right.`]}
   ],
   ties:[{id:`maria`, unlock:5, text:`Her peer and her ally.`},{id:`brooke`, unlock:5, text:`A nurse who trusts her own eyes over the alert.`}]},

 { id:`connie`, intro:`Connie. Rawlins nights. Twenty six years. Okay.`, name:`Connie`, role:`Rawlins night nurse.`, firstChapter:5, speaker:`Connie`,
   look:`Woman in her late fifties, gray braid, reading glasses on a cord, navy scrubs, a penlight and three pens in her pocket.`,
   sections:[
    {unlock:5, title:`Who she is`, body:[`Connie has worked nights at Rawlins for twenty six years and says about as many words a shift. Okay, from her, means a great deal.`]},
    {unlock:6, title:`Five ten`, body:[`At 5:10 one morning she had the D50 in her hand before Maria finished reading the number, and Maria held the patient's wrist while she pushed it.`]},
    {unlock:8, title:`The vial`, body:[`She stopped Maria's hand at a dispensing cabinet.`]},
    {unlock:9, title:`Twenty`, body:[`On cutover morning she found a converted home med list that stopped at twenty.`]},
    {unlock:12, title:`First`, body:[`One February night in Rawlins, Bev called from Greeley before the alarm did. Nobody's ever called me first, Connie said, and went for the lactate tubes.`]}
   ],
   ties:[{id:`gail`, unlock:5, text:`Her CNO.`},{id:`maria`, unlock:5, text:`Works at her elbow on nights.`}]},

 { id:`brooke`, intro:`Brooke. 4 West, Greeley. He's not right.`, name:`Brooke`, role:`Greeley 4 West nurse, 23.`, firstChapter:5, speaker:`Brooke`,
   look:`Woman, 23, hair in a messy bun, ceil blue scrubs, a stethoscope around her neck, a badge she turns around when she's off the clock.`,
   sections:[
    {unlock:5, title:`Who she is`, body:[`Brooke is in her second year on 4 West. Last February she answered an alert wrong and cried in the break room, and Maria sat with her. This time the board said a Cheyenne transfer was fine, and she went into his room anyway.`]},
    {unlock:11, title:`Ask me`, body:[`At go-live she travels to Laramie nights as a superuser, in a vest that says ASK ME.`]}
   ],
   ties:[{id:`maria`, unlock:5, text:`Sat with her once.`},{id:`aisha`, unlock:5, text:`Her alert.`}]},

 { id:`winona`, intro:`Winona Haskell, Snowy Range Community Health. Six clinics around Laramie on a federal grant. Two of them are the only doctor in their county.`, name:`Winona Haskell`, role:`Chief executive, Snowy Range Community Health.`, firstChapter:6, speaker:`Winona`,
   look:`Woman in her fifties, dark hair streaked gray in a low braid, a wool blazer, silver earrings, a stack of paper she has read every page of.`,
   sections:[
    {unlock:6, title:`Who she is`, body:[`Winona's clinics ran on Cheyenne's MedaLink box, so when the islands went dark, so did her charts. She reads every page before she signs one, and she signed her own go/no-go.`]},
    {unlock:12, title:`Not a clinic`, body:[`She has no patience for being called a clinic.`]}
   ],
   ties:[{id:`maria`, unlock:6, text:`Brought her clinics onto Cascade's chart.`}]},

 { id:`brett`, intro:`Brett Talbot, Corvane. I'm the account executive, which means I'm the one you call when something's wrong.`, name:`Brett Talbot`, role:`Account executive for Corvane, the EHR vendor.`, firstChapter:7, speaker:`Brett`,
   look:`White man in his late thirties, styled brown hair, a quarter zip with a small logo over a collared shirt, an easy grin, a phone in his hand.`,
   sections:[
    {unlock:7, title:`Who he is`, body:[`Brett sells and supports Corvane, the record most of Cascade runs on. He's good at it, and tired. When his boss called about an acceleration fee, he took the call in Maria's office.`]},
    {unlock:11, title:`The clock`, body:[`My boss doesn't know I'm telling you how the clock works, he says.`]}
   ],
   ties:[{id:`maria`, unlock:7, text:`His biggest customer contact.`}]},

 { id:`theo`, intro:`Theo Reyes, Penwright. I worked nights with Maria in the Greeley ICU for seven years, and I told her she'd be good at informatics.`, name:`Theo Reyes`, role:`Director of clinical delivery at Penwright. Maria's old night partner.`, firstChapter:8, speaker:`Theo`,
   look:`White man in his mid forties, sandy hair going gray, a quarter zip with a small logo, an easy smile, a coffee in hand.`,
   sections:[
    {unlock:8, title:`Who he is`, body:[`Theo got Maria through her first year and left the bedside in 2020. Now he's on the vendor side of Penwright. He's Sam's friend too. At the Greeley diner he told her, before she asked. MedaLink wanted the tunnel open full time, his team wrote the request, and Maria carried it upstairs. I'd have let it be mine, he said. You knew that.`]}
   ],
   ties:[{id:`maria`, unlock:8, text:`Her old night partner.`},{id:`sam`, unlock:8, text:`His friend.`},{id:`irene`, unlock:8, text:`They both came up under her.`}]},

 { id:`tasha`, intro:`Tasha Greene, service desk. On cutover night I run the board that pages people.`, name:`Tasha Greene`, role:`Service desk manager.`, firstChapter:8, speaker:`Tasha`,
   look:`Black woman in her forties, natural hair pulled back, a headset around her neck, a cardigan over a company polo, a second monitor's glow on her glasses.`,
   sections:[
    {unlock:8, title:`Who she is`, body:[`Tasha runs the service desk and lives in the ticket data. Last spring Marcus snapped at her for paging him twice.`]},
    {unlock:9, title:`Eight minutes`, body:[`On cutover night she waited eight minutes before the second page.`]},
    {unlock:10, title:`The script`, body:[`Her desk reset a doctor's sign in by the script, and the script was the hole. You're two for two on following the rules we wrote, Maria tells her.`]}
   ],
   ties:[{id:`marcus`, unlock:8, text:`Pages him.`},{id:`maria`, unlock:8, text:`Reads her trend reports.`}]}
);
})();
