// Cast wiki for "No Match" (CPHIMS), bible draft v1 (2026-12-21). Replaces the Islands cast. Each section unlocks after the reader reaches the given chapter.
// Spoiler rule: a section unlocks only at the chapter where the reader learns it. Unlock 1 sections and every locked section title show from the start, so titles stay plain.
// Chapter 1 entries written 2026-12-21; later chapters add people and sections as they're written.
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
    {unlock:1, title:`Friday, September 10`, body:[`At 11:44 PM the tripwire went off in a stranger's bed on Capitol Hill. It had gone off twenty minutes earlier too, and he'd let it. A vendor's matching rule had merged Josie Ruelas's new name with her old one and with a stranger from Pueblo, and Highline had told the Yard's clinic she was in St. Brigid's ER.`,`He split her back apart in eleven minutes from the back of his brother's ambulance, and changed records no policy let him touch. Then he spent the rest of the night undoing three thousand one hundred overlays the honest way.`]}
   ],
   quote:{unlock:1, text:`I'd said it in a lot of doorways. I'd never had to remember which ones.`},
   ties:[{id:`grady`, unlock:1, text:`His brother. He raised him.`},{id:`josie`, unlock:1, text:`One of the twenty one.`},{id:`paige`, unlock:1, text:`Three weeks in 2025. Then he stopped answering.`},{id:`kofi`, unlock:1, text:`His deputy.`},{id:`iris`, unlock:1, text:`His boss. She hired him at twenty three.`}]},
 { id:`grady`, name:`Grady Briggs`, role:`Firefighter paramedic, North Range Fire Rescue, 27. Declan's brother.`, firstChapter:1, speaker:`Grady`,
   look:`Man, 27, six foot three and big through the shoulders, buzzed hair, a nose broken by a hockey stick at fifteen, a North Range Fire Rescue hoodie, an easy grin.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Seven years on the job, twenty four hours on and forty eight off. Calm, funny, few words under pressure and a great many about his brother's love life. Strangers trust him at two in the morning.`]},
    {unlock:1, title:`The rig`, body:[`A 2009 box ambulance he bought for sixty two hundred dollars, clean title in his name. The driver's side still says AMBU in ghost letters. It lives in a rented bay in Globeville that the brothers call the garage. Grady drives the twenty one at night.`]},
    {unlock:1, title:`May`, body:[`He and Marlee set the date for Saturday, May 20, 2028. At 3:30 in the morning, in a grocery store lot, he asked Declan to be his best man. Declan said yes.`]}
   ],
   quote:{unlock:1, text:`You raised me, Dec. You can stand next to me for twenty minutes in a rented suit.`},
   ties:[{id:`declan`, unlock:1, text:`His brother.`},{id:`josie`, unlock:1, text:`Wheeled her past the man in the cap.`}]},
 { id:`josie`, name:`Josie Ruelas`, role:`Witness against the Yard, 46. Papers say Jo Whitaker.`, firstChapter:1, speaker:`Josie`,
   look:`Woman, 46, warm brown skin, dark hair with some gray pulled back, reading glasses on her head, a cardigan, a wry half smile.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Josie kept the books at a Yard body shop from 2019 to 2026, testified in a state case in February 2027, and has been one of the twenty one since March.`]},
    {unlock:1, title:`Bay fourteen`, body:[`A kidney stone put her in St. Brigid's ER on a Friday night. In pain, she gave the registrar her real first name before she remembered the new one. She signed out against medical advice at 12:39 AM in a paper mask and Grady's hoodie, past a man in a Broncos cap who read the station number on the sleeve.`]}
   ],
   quote:{unlock:1, text:`Forty six years I've been Josefina. The one night it hurts, I say it.`},
   ties:[{id:`declan`, unlock:1, text:`Made her Jo Whitaker.`},{id:`paige`, unlock:1, text:`Her nurse in bay fourteen.`}]},
 { id:`paige`, name:`Paige Lindell`, role:`ER nurse, nights, St. Brigid Medical Center, 30.`, firstChapter:1, speaker:`Paige`,
   look:`Woman, 30, small and strong, curly hair tied up, navy scrubs with a cartoon cat on the pocket, tired sharp eyes.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Dry, precise and hard to impress. Three weeks with Declan in August 2025, and then he stopped answering. She never got a reason.`]},
    {unlock:1, title:`The fingerstick`, body:[`Josie's outside records showed a stranger's warfarin, and the doctor ordered an INR and a CT for a bleed and wrote for a night in observation. Paige ran a fingerstick INR before anybody gave anything. One point oh. She got Josie out the door instead.`]}
   ],
   quote:{unlock:1, text:`She's not on warfarin. Somebody else is.`},
   ties:[{id:`declan`, unlock:1, text:`He stopped answering.`},{id:`josie`, unlock:1, text:`Her patient.`}]},
 { id:`kofi`, name:`Kofi Asante`, role:`Identity analyst, Highline Health Exchange, 26. Declan's deputy.`, firstChapter:1, speaker:`Kofi`,
   look:`Man, 26, slim, close cut hair, wire glasses, a pressed button down with the sleeves still buttoned at three in the morning.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Precise, deadpan, and faster to the office at midnight than his boss has ever been. He wants Declan's chair someday, earned and not handed.`]},
    {unlock:1, title:`A careful question`, body:[`At 2:45 AM he asked whether the overlay report should include the other unlinks from this summer. Declan said just tonight's. Kofi didn't ask again.`]}
   ],
   ties:[{id:`declan`, unlock:1, text:`His boss.`}]},
 { id:`iris`, name:`Iris Weller`, role:`Executive director, Highline Health Exchange, 49.`, firstChapter:1, speaker:`Iris`,
   look:`Woman, 49, lean runner's build, short silver streaked hair, reading glasses pushed up, a fleece over a blouse.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Wry, tired and loyal. In February 2023 Highline's index went dark for forty one hours, and Declan rebuilt it. She hasn't forgotten.`]}
   ],
   quote:{unlock:1, text:`Not forty things. Five, with names.`},
   ties:[{id:`declan`, unlock:1, text:`Hired him at twenty three.`},{id:`kofi`, unlock:1, text:`Works for her director of identity.`}]},
 { id:`callahan`, name:`Shane Callahan`, role:`Sergeant, Denver Police, detailed to a state medical identity fraud task force.`, firstChapter:1,
   look:`Man, 41, big, ginger, freckled forearms, a Broncos lanyard, a friendly grin.`,
   sections:[
    {unlock:1, title:`12:52 AM`, body:[`A name on a records request in Highline's legal queue. All records, all members, for Josefina Ruelas, filed ten minutes after Declan made her stop existing.`]}
   ],
   ties:[{id:`josie`, unlock:1, text:`Asked for her records by her old name.`}]}
);
})();
