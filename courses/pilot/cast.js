// Cast wiki for "Payload" (Private Pilot), rebuilt 2026-12-20 (Callum Brody). Each section unlocks after the reader reaches the
// given chapter. Only chapter 1 is written: every card and section here is chapter 1 safe and true on every decision path, written
// from courses/pilot/full/ch01.js. Add later sections as chapters land, and never unlock a fact before its chapter.
// No intro lines yet: a card's intro is what its "Hear" button plays, and the old samples in cast/voice are the old story
// (Danny's Logbook), so nobody gets one until the new cast is recorded. Abby, Marisol and Biscuit keep their portraits.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.pilot=D.pilot||{};
C.cast=C.cast||[];
C.cast.push(
 { id:`callum`, name:`Callum Brody`, role:`Big mountain skier, 29, nine months after a fall in Alaska. You.`, firstChapter:1, speaker:`Callum`,
   look:`Man, 29, six foot, lean and heavy through the legs, a sunglass tan, sun bleached hair under a beanie, a nose that healed a little crooked, a beacon harness over a ski jacket.`,
   sections:[
    {unlock:1, title:`Who he is`, body:[`Callum skis big mountain lines for film, and his sister Jules has shot every one of them. He's read the Hourglass at Bellows for ten winters. He learned his Spanish at sixteen in restaurant kitchens in Grand Junction.`,`Last March he fell eight hundred feet in Alaska. The helicopter bill settled at a hundred and ninety six thousand dollars, fourteen thousand on the first of every month. He can recite it like a frequency.`]},
    {unlock:1, title:`Friday, December 11`, body:[`At first light his sister said go, and he walked off the slope instead. At 11:20 it slid anyway, and he dug a buried guest out at nine minutes.`,`That afternoon he finally used the discovery flight Jules gave him for his birthday. That night he slept in his truck at the Eagle airport, with BRODY LINES on both doors in letters a foot high.`]}],
   quote:{unlock:1, text:`Not today.`},
   ties:[{unlock:1,id:`jules`,text:`His little sister. She films everything.`},{unlock:1,id:`tavo`,text:`His best friend. Had him at seven.`},{unlock:1,id:`abby`,text:`His instructor, for the first hour, anyway.`},{unlock:1,id:`biscuit`,text:`The first line in his logbook.`}] },

 { id:`jules`, name:`Jules Brody`, role:`Callum's sister, 26. Films everything he skis and runs the company with his name on it.`, firstChapter:1, speaker:`Jules`,
   look:`Woman, 26, small and quick, short dark blond hair cut with kitchen scissors, chipped black polish, an oversized pro model ski parka with the sleeves rolled four times, a long lens.`,
   sections:[
    {unlock:1, title:`The far ridge`, body:[`Jules lies on her stomach on the far ridge behind a lens as long as her arm, with a radio on each shoulder. She talks in shot lists when she's nervous. Wide, then tight, then you.`,`She runs Brody Lines, the little company that holds her brother's name. She lives in Minturn, and she's the only person who calls him Cal.`]},
    {unlock:1, title:`The voucher`, body:[`She gave Callum a discovery flight for his birthday. On the back, in her handwriting: Since you were nine. Don't be weird about it.`]}],
   quote:{unlock:1, text:`Cal. It's gold. I will kill you and edit it to look like an accident.`},
   ties:[{unlock:1,id:`callum`,text:`Her big brother.`},{unlock:1,id:`dex`,text:`Her camera assistant. Carries the tripods.`}] },

 { id:`abby`, name:`Abby Strand`, role:`The flying club's mountain instructor at Eagle, 28. Leaving for the airlines in May.`, firstChapter:1, speaker:`Abby`,
   look:`Woman, 28, tall, a sun streaked ponytail, cheeks red from wind, a front tooth with a chip out of one corner, a headset around her neck.`,
   sections:[
    {unlock:1, title:`Who she is`, body:[`Abby teaches mountain flying for the Eagle Valley Flying Club. She starts at the airlines on May 2, and the club knows it. She hands you the club checklist and follows you around the airplane while you do it.`,`On a discovery flight she lets you do the walkaround and keeps her mouth shut. Mostly.`]},
    {unlock:1, title:`The first line`, body:[`After the flight she wrote it up in Callum's new logbook. Discovery flight, Cessna 172, N4791E, KEGE local. 0.8 dual. Her signature, small and square.`]}],
   quote:{unlock:1, text:`Why do you want this?`},
   ties:[{unlock:1,id:`callum`,text:`Her discovery flight.`},{unlock:1,id:`marisol`,text:`The club's mechanic.`},{unlock:1,id:`biscuit`,text:`The club airplane she teaches in.`}] },

 { id:`tavo`, name:`Tavo Vela`, role:`Bellows ski patroller and Callum's best friend, 27.`, firstChapter:1, speaker:`Tavo`,
   look:`Man, 27, short and strong, a beard he's proud of, a red patrol jacket, frost in the beard.`,
   sections:[
    {unlock:1, title:`Patrol`, body:[`Tavo is a ski patroller at Bellows, Callum's best friend, and the worst singer in Eagle County, and he's proud of all three. He dug Callum out of a slide in 2025 at seven minutes.`,`When the Hourglass slid, he was second on the debris.`]}],
   quote:{unlock:1, text:`Show off. I had you at seven.`},
   ties:[{unlock:1,id:`callum`,text:`His best friend.`}] },

 { id:`dex`, name:`Dex Mahler`, role:`Jules's camera assistant, 24.`, firstChapter:1, speaker:`Dex`,
   look:`Man, 24, lanky, a bleached mullet sticking out of a beanie, two tripods and a thermos.`,
   sections:[
    {unlock:1, title:`Behind the lens`, body:[`Dex carries Jules's tripods and her thermos, and his bleached mullet sticks out of his beanie like a warning sign. He asks the question everybody else is thinking.`]}],
   quote:{unlock:1, text:`Is he allowed to do that?`},
   ties:[{unlock:1,id:`jules`,text:`His boss, and his friend.`}] },

 { id:`marisol`, name:`Marisol Tran`, role:`The flying club's mechanic, at Eagle.`, firstChapter:1, speaker:`Marisol`,
   look:`Vietnamese American woman, mid forties, short gray streaked hair, a pencil behind each ear, ropy forearms, dark navy work jacket over a gray shirt.`,
   sections:[
    {unlock:1, title:`The club's mechanic`, body:[`Marisol keeps the club's airplanes flying, eats almonds out of her hand behind the counter, and knows every quirk Biscuit has. Before she let Callum near the deice fluid, she walked him to the door and showed him the latch up top.`]}],
   quote:{unlock:1, text:`If it ever won't click into BOTH, you don't go.`},
   ties:[{unlock:1,id:`biscuit`,text:`Knows every squawk on her.`},{unlock:1,id:`abby`,text:`The club's instructor.`}] },

 { id:`voss`, name:`Gage Voss`, role:`Owns Summit Air, the big hangar at Eagle, 34.`, firstChapter:1, speaker:`Voss`,
   look:`Man, 34, lean, tanned in December, quiet expensive clothes with no logos, reading glasses pushed up in his hair.`,
   sections:[
    {unlock:1, title:`Summit Air`, body:[`Voss owns Summit Air, the big hangar on the ramp at Eagle, and he gives the flying club money. He's soft spoken, and he remembers everything.`,`He knew Callum on sight. He liked the Haines segment. Shame about the knee.`]}],
   quote:{unlock:1, text:`Marisol. Tell the board the check cleared.`},
   ties:[{unlock:1,id:`abby`,text:`Asked if she's still leaving.`},{unlock:1,id:`marisol`,text:`The club's mechanic.`}] },

 { id:`biscuit`, name:`Biscuit`, role:`N4791E, a 1978 Cessna 172N in the club's Hangar Six at Eagle.`, firstChapter:1,
   look:`A 1978 Cessna 172N in side view: white high wing airplane with a faded maroon stripe down the side, N4791E on the tail, wheel fairings, a red beacon on the tail.`,
   sections:[
    {unlock:1, title:`What she is`, body:[`Biscuit is N4791E, a 1978 Cessna 172N owned by the Eagle Valley Flying Club and kept in Hangar Six. She's white with a maroon stripe, and the crack in her glare shield is held together with silver tape.`]},
    {unlock:1, title:`Her quirks`, body:[`The fuel selector sticks a few degrees short of BOTH. Lift and twist and feel for the click. The door pops open at rotation unless you latch the top. The tachometer reads 50 RPM high.`]}],
   ties:[{unlock:1,id:`marisol`,text:`Keeps her flying.`},{unlock:1,id:`abby`,text:`Teaches in her.`}] }
);
})();
