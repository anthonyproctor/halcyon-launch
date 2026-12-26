// No Cure, No Pay (PMP) field guide (2026-12-24): the places and things a listener has to picture, in Tamsin's voice. engine.js
// (renderFieldGuide, fgSheet, fgLink) reads window.HALCYON_GUIDE[course id]; courses/pmp/guide.js's header has the entry shape.
// Each entry: id, title, kicker, bg, aliases (whole words, case blind; each is checked against the chapters so it never links the wrong
// thing: breathing sets, the wire a helicopter lets down), svg, what (what it is, then what it's like in real life), levels [{from, text}],
// and for two of them scene (a picture the book already had, labels drawn over it).
// Spoilers: a level shows as soon as its chapter is OPENED, not finished. So a level from chapter N says only what's happened by the end of
// N-1, or on N's opening page, or something with no surprise in it that N introduces. Anything a chapter turns on is held to the next one.
// The same goes for svg parts (data-from) and for a new entry's title: the recorder's bracket and the reindeer are met late in ch4 and ch5,
// so they open in 5 and 6. Canon is full/ch*.js only; never copy bible text here.
// Pictures: drawn in code, 480 by 320, labels 17 and up so they read on a phone. No ids, no <style>, no fonts or images from outside.
// The Anvil and Skarra are made up. South Uist, its range, Barra, Stornoway, St Kilda and Haskeir are real. Copy rules: plain words, contractions, no dashes.
(function(){
// drawing helpers: t = a label, L = a line, svg = the frame. from = the chapter a part shows from
const at=from=>from?` data-from="${from}"`:"";
const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||18}" font-weight="700" fill="${o.c||"#fff6dc"}" text-anchor="${o.a||"start"}"${at(o.from)}>${s}</text>`;
const L=(d,c="#8a96a3",w=3,x="")=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const g=(from,s)=>`<g data-from="${from}">${s}</g>`;
const svg=(title,desc,body,bg="#16303f")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img"><title>${title}</title><desc>${desc}</desc><rect width="480" height="320" fill="${bg}"/><g font-family="Arial,Helvetica,sans-serif">${body}</g></svg>`;
const SEA="#2b6076",ROCK="#3c4348",STEEL="#c9ccd1",HULL="#7d4a3c",AMB="#e0b25c",PALE="#cfe6f7",CREAM="#fff6dc",MUTE="#a9b6c2";
const sea=(y,x=0,w=480)=>`<rect x="${x}" y="${y}" width="${w}" height="${320-y}" fill="${SEA}" opacity=".78"/><path d="M${x} ${y} h${w}" stroke="#8dbcd4" stroke-width="2.5"/>`;
// the ship cut across, seen from one end: her deck is the line along the top, with the lid of the hold on it
const ship=(x,y,deg,k=1)=>`<g transform="translate(${x} ${y}) rotate(${deg}) scale(${k})"><path d="M-80 -44 V28 Q-80 46 -62 46 H62 Q80 46 80 28 V-44Z" fill="${HULL}" stroke="${STEEL}" stroke-width="3"/><rect x="-46" y="-40" width="92" height="66" fill="#0b141b" stroke="${STEEL}" stroke-width="2"/><path d="M-80 -44 H80" stroke="${CREAM}" stroke-width="5"/><rect x="-50" y="-54" width="100" height="9" rx="2" fill="${STEEL}"/><path d="M-80 -44 v-14 M80 -44 v-14" stroke="${CREAM}" stroke-width="3"/></g>`;
const tug=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-46 0 H40 L50 -14 H-46Z" fill="#a8412f" stroke="${CREAM}" stroke-width="2"/><path d="M-46 0 Q-44 16 -30 16 H28 Q40 14 40 0Z" fill="#7a2f24"/><rect x="0" y="-38" width="26" height="24" fill="${CREAM}"/><rect x="5" y="-33" width="16" height="9" fill="#23395b"/><rect x="-14" y="-32" width="9" height="18" fill="#e0b25c"/><path d="M12 -38 v-16" stroke="${CREAM}" stroke-width="2.5"/></g>`;

const halcyon=svg("The Halcyon, seen from one end","The ship cut across, leaning over on her side at sixty degrees. Her high rail is at the top, like the ridge of a roof. Her deck slopes down to the right, into the sea. A slope of rock holds her up underneath.",
 `<path d="M0 320 V214 L70 222 L150 262 L236 286 L330 250 L380 300 L480 306 V320Z" fill="${ROCK}"/>`+ship(214,178,60)+sea(206,268,212)+
 L("M214 84 L250 48",CREAM,2)+t(256,48,"The ridge")+t(256,68,"where we live",{z:17,c:MUTE})+t(286,126,"The deck,")+t(286,148,"like a wet roof")+t(330,236,"The sea",{c:PALE})+t(20,120,"The back",{c:CREAM})+t(20,141,"of her",{c:CREAM})+t(120,308,"Rock",{c:MUTE}));

// labels for art/cover.jpg (1440x600), measured on that painting
const halcyonLabels=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 600" aria-hidden="true" focusable="false"><g font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="50" fill="#fff6dc" stroke="#0b141b" stroke-width="11" paint-order="stroke" stroke-linejoin="round"><text x="700" y="196">The ridge</text><text x="470" y="350">Lid of the hold</text><text x="96" y="470">Bridge and cabins</text><text x="690" y="500">The gutter</text></g></svg>`;

const anvil=svg("The Anvil, cut away","The rock cut away to show the hollow in its back. The ship lies on her side in the hollow. On the right is the lip, the only way out. A big tide covers the lip and a small one doesn't.",
 sea(150)+`<path d="M0 320 V120 L44 92 L84 104 L104 170 L128 250 L200 288 L284 270 L322 208 L346 176 L388 182 L420 250 L480 292 V320Z" fill="${ROCK}" stroke="#596876" stroke-width="2"/>`+ship(206,186,60,.72)+
 L("M8 150 H472","#7fd0a0",3,'stroke-dasharray="9 7"')+L("M300 198 H472",AMB,3,'stroke-dasharray="9 7"')+t(470,138,"A big tide",{a:"end",c:"#7fd0a0"})+t(470,222,"A small one",{a:"end",c:AMB})+t(366,300,"The lip",{a:"middle"})+L("M366 280 V190",CREAM,2)+t(20,62,"The Anvil")+t(20,82,"open sea all around",{z:17,c:MUTE}));

const skarra=svg("Skarra, a sketch map","A sketch map, not to scale. The Anvil is four miles north of Skarra. Skarra has a harbor with a pier, and one shop. South Uist is off to the east.",
 `<path d="M118 196 L170 172 L236 176 L286 196 L306 236 L280 280 L214 300 L148 288 L104 250Z" fill="#4c6b4a" stroke="#d8cfa8" stroke-width="3"/>`+
 `<path d="M196 48 L214 34 L240 40 L246 58 L224 68 L204 64Z" fill="${ROCK}" stroke="${STEEL}" stroke-width="2.5"/>`+t(256,46,"The Anvil")+L("M222 76 V164",MUTE,2.5,'stroke-dasharray="6 6"')+t(232,126,"4 miles",{c:MUTE,z:17})+
 `<path d="M480 96 L436 128 L446 180 L424 224 L448 272 L436 320 H480Z" fill="#4c6b4a" stroke="#d8cfa8" stroke-width="3"/>`+t(470,86,"South Uist",{a:"end"})+
 L("M266 188 L282 170 L306 168",CREAM,5)+`<circle cx="306" cy="168" r="5" fill="${AMB}"/>`+t(316,174,"North pier",{z:17})+`<rect x="236" y="196" width="18" height="13" fill="${CREAM}"/>`+t(200,230,"Harbor, shop",{a:"middle",z:17})+
 g(6,`<path d="M116 262 q8 -16 22 -10 z" fill="${CREAM}"/>`+L("M126 262 v10",CREAM,3)+t(20,304,"The radar hut",{z:17})+L("M88 288 L118 272",CREAM,2))+
 g(8,L("M296 196 q14 6 18 20","#f6d48a",5,'stroke-dasharray="4 5"')+t(322,214,"The bar",{z:17,c:"#f6d48a"}))+
 L("M30 66 V28 M23 38 L30 26 L37 38",CREAM,3)+t(24,88,"N"),"#1f4a5c");

// 54 bars, one a tide: big about October 2, 16 and 31, small in between. A sketch, not a tide table
const bars=Array.from({length:54},(_,i)=>{const d=i*12.42/24,e=Math.cos((d+1.4)*2*Math.PI/14.77),h=Math.round(66+34*e+(d>26.2?22:0)+(i%2?6:0)),x=18+i*8.3;return `<rect x="${x.toFixed(1)}" y="${232-h}" width="5.6" height="${h}" fill="${232-h<=118?"#7fd0a0":"#5aa0d8"}"/>`}).join("");
const tides=svg("Fifty four tides, a sketch","A row of fifty four bars, one for each high tide from October 3 to October 31. They get tall and short and tall again. Only the last few reach the dashed line.",
 bars+L("M12 118 H468","#7fd0a0",3,'stroke-dasharray="9 7"')+t(16,106,"High enough to clear the lip",{c:"#7fd0a0"})+t(18,262,"Oct 3")+t(464,262,"Oct 31",{a:"end"})+t(18,44,"54 high tides",{z:20})+t(240,300,"A sketch. Don't sail on it.",{a:"middle",z:17,c:MUTE}));

const sets=svg("How the waves come in","A wavy line. Four big waves in a row, then a long quiet stretch marked nine minutes, then four big waves again.",
 L("M0 190 q12 -76 24 0 t24 0 q12 -100 24 0 t24 0 q12 -110 24 0 q12 36 24 0 q12 -14 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 q12 -80 24 0 t24 0 q12 -100 24 0 t24 0 q12 -100 24 0","#8dbcd4",5)+
 `<path d="M0 214 H480 V320 H0Z" fill="${SEA}" opacity=".6"/>`+L("M146 248 H336",AMB,3)+L("M154 240 L144 248 L154 256 M328 240 L338 248 L328 256",AMB,3)+t(241,278,"nine minutes",{a:"middle",c:AMB,z:20})+t(66,92,"a set",{a:"middle"})+t(406,92,"a set",{a:"middle"})+t(241,152,"work now",{a:"middle",c:PALE}));

const contract=svg("The contract","One sheet of paper in a plastic sleeve. The top says no cure, no pay. Halfway down is a box for a safety net, marked No.",
 `<rect x="116" y="18" width="248" height="286" rx="6" fill="#8dbcd4" opacity=".25" stroke="#8dbcd4" stroke-width="2"/><rect x="132" y="34" width="216" height="258" fill="${CREAM}"/>`+t(240,70,"No cure,",{a:"middle",c:"#1c2b33",z:22})+t(240,96,"no pay",{a:"middle",c:"#1c2b33",z:22})+
 L("M152 118 H328 M152 134 H328 M152 150 H290","#a9a08c",3)+t(152,190,"Safety net",{c:"#1c2b33"})+`<rect x="272" y="170" width="54" height="30" fill="none" stroke="#1c2b33" stroke-width="3"/>`+t(299,192,"No",{a:"middle",c:"#a8412f",z:20})+L("M152 216 H328 M152 232 H310","#a9a08c",3)+L("M156 270 q12 -20 20 -2 q8 14 18 -4 q12 -14 20 0 q10 12 26 -4","#23395b",3)+L("M152 278 H328","#a9a08c",2));

const hold=svg("The hold, cut across","The hold seen from one end with the ship on her side. A white box as big as a bus is chained in, and there are drums at the low side.",
 `<g transform="translate(240 170) rotate(60) scale(.8)"><path d="M-150 -92 V92 H150 V-92" fill="#0b141b" stroke="${STEEL}" stroke-width="6"/><path d="M-150 -96 H150" stroke="${CREAM}" stroke-width="10"/><rect x="-62" y="6" width="112" height="78" fill="#e8edf0" stroke="#8a96a3" stroke-width="3"/><path d="M-62 10 L-148 60 M50 12 L148 60" stroke="${AMB}" stroke-width="5" stroke-dasharray="7 5"/><rect x="104" y="58" width="22" height="30" rx="3" fill="#c98a2c"/><rect x="128" y="58" width="22" height="30" rx="3" fill="#c98a2c"/></g>`+
 t(330,60,"The lid")+L("M324 58 L284 78",CREAM,2)+t(18,52,"The hold")+t(18,72,"a long way down",{z:17,c:MUTE})+t(18,240,"The white box")+L("M126 226 L180 204",CREAM,2)+t(330,292,"Drums",{c:AMB})+L("M324 286 L250 286",AMB,2)+
 g(8,t(18,130,"This chain's",{c:"#f6d48a",z:17})+t(18,152,"slack",{c:"#f6d48a"})+L("M66 146 L172 112","#f6d48a",2))+g(11,`<g transform="translate(240 170) rotate(60) scale(.8)"><rect x="-54" y="14" width="96" height="62" fill="#0b141b"/></g>`+t(206,190,"Empty",{a:"middle"})));

const range=svg("The rocket range, a sketch map","A sketch map, not to scale. South Uist is on the right. A wide wedge of sea spreads out from it to the west, shut to boats, with the Anvil and Skarra inside it.",
 `<path d="M420 170 L0 20 V320 Z" fill="#a8412f" opacity=".38"/>`+L("M420 170 L0 20 M420 170 L0 320","#e58a76",3,'stroke-dasharray="10 8"')+`<path d="M480 60 L428 100 L436 170 L420 236 L446 320 H480Z" fill="#4c6b4a" stroke="#d8cfa8" stroke-width="3"/>`+t(470,48,"South Uist",{a:"end"})+
 L("M426 170 L374 151","#fff6dc",5)+`<path d="M366 148 l14 -4 l-4 13z" fill="#fff6dc"/>`+`<path d="M196 116 l14 -10 l18 6 l2 12 l-18 6z" fill="${ROCK}" stroke="${STEEL}" stroke-width="2"/>`+t(186,122,"The Anvil",{a:"end"})+`<path d="M168 206 l30 -14 l44 8 l10 22 l-40 14 l-40 -8z" fill="#4c6b4a" stroke="#d8cfa8" stroke-width="2.5"/>`+t(210,220,"Skarra",{a:"middle",z:17})+t(16,176,"No boats",{c:"#f3b8aa",z:20})+t(16,198,"from noon,",{c:"#f3b8aa",z:17})+t(16,218,"October 31",{c:"#f3b8aa",z:17}),"#1f4a5c");

// the arc: 0 is straight up, 60 is where she starts
const P=(a,r)=>{const q=a*Math.PI/180;return [(240+r*Math.sin(q)).toFixed(1),(280-r*Math.cos(q)).toFixed(1)]};
const mark=(a,s,c,from,r=226,o={})=>`<g${at(from)}>`+L(`M${P(a,150).join(" ")} L${P(a,200).join(" ")}`,c,5)+t(+P(a,r)[0]+(o.x||0),+P(a,r)[1]+(o.y||0),s,{c,a:o.a||"middle",z:o.z||20})+`</g>`;
const fiftytwo=svg("Where her weight changes sides","A dial. Straight up is zero. Sixty is where she started. A line at fifty two marks the place where she stops fighting and starts to stand.",
 `<path d="M${P(0,176).join(" ")} A176 176 0 0 1 ${P(52,176).join(" ")} L240 280Z" fill="#5fa37a" opacity=".45"/><path d="M${P(52,176).join(" ")} A176 176 0 0 1 ${P(75,176).join(" ")} L240 280Z" fill="#a8412f" opacity=".5"/>`+L("M240 280 V92",MUTE,2,'stroke-dasharray="6 6"')+t(240,70,"0",{a:"middle",z:20})+
 mark(52,"52",AMB,0,222)+mark(60,"60","#fff6dc",0,226,{y:14})+t(248,196,"she'll stand",{c:"#bfe3cb",z:17})+t(414,282,"she won't",{a:"end",c:"#f3b8aa",z:17})+
 g(8,`<circle cx="${P(56,166)[0]}" cy="${P(56,166)[1]}" r="7" fill="${CREAM}"/>`+t(20,120,"Oct 17: 56"))+g(9,t(20,146,"Oct 19: 53,"))+g(9,t(20,168,"then back to 58"))+g(11,`<circle cx="${P(4,166)[0]}" cy="${P(4,166)[1]}" r="8" fill="#7fd0a0"/>`+t(20,196,"Oct 26: 4",{c:"#7fd0a0"}))+`<circle cx="240" cy="280" r="7" fill="${STEEL}"/>`);

const tag=(x,y,back)=>`<g transform="translate(${x} ${y}) rotate(${back?9:-4})"><circle cx="0" cy="-16" r="4" fill="${STEEL}"/><rect x="-24" y="-12" width="48" height="38" rx="6" fill="${back?"#a8843c":AMB}" stroke="#6b5426" stroke-width="2"/><path d="M${back?"-14 14 H4 M-14 4 H12":"-14 2 H12 M-14 12 H4"}" stroke="#4a3a18" stroke-width="3"/></g>`;
const tagboard=svg("The tag board","A wooden board with two rows of brass tags on hooks, one for each person. One tag is hung the other way around from the rest.",
 `<rect x="46" y="34" width="388" height="214" rx="8" fill="#5a4632" stroke="#8a6b48" stroke-width="4"/>`+[0,1,2,3,4].map(i=>tag(100+i*70,92,false)).join("")+[0,1,2,3,4].map(i=>tag(100+i*70,184,i===3)).join("")+t(240,290,"One's on backward. That's Jory.",{a:"middle"})+L("M310 270 V222",CREAM,2));

const shackle=svg("A shackle","A steel U with a pin through its two ends. A thin twist of wire goes through the pin so it can't undo itself.",
 `<path d="M170 96 V176 Q170 260 240 260 Q310 260 310 176 V96" fill="none" stroke="${STEEL}" stroke-width="30" stroke-linecap="round"/><path d="M134 96 H352" stroke="#8a96a3" stroke-width="22"/><circle cx="352" cy="96" r="17" fill="none" stroke="#8a96a3" stroke-width="9"/>`+L("M352 96 q10 34 -20 44 q-22 8 -20 26",AMB,5)+t(214,58,"The pin",{a:"middle"})+t(372,158,"The bit",{c:AMB})+t(372,180,"of wire",{c:AMB}));

const marigold=svg("A tug and her tow","A small red tug on the sea with a long wire out behind her to a flat barge.",
 sea(196)+tug(350,196,1.35)+`<path d="M34 196 H152 L146 222 H42Z" fill="#596876" stroke="${STEEL}" stroke-width="2"/>`+L("M152 200 Q220 262 288 190",AMB,4)+t(350,108,"The tug",{a:"middle"})+t(92,180,"What she's towing",{a:"middle",z:17})+t(220,274,"The wire",{a:"middle",c:AMB}));

const tidebook=svg("The Tide Book","A notebook, open, with a water stain. The front of the page is for what we thought, and the back is for what we did.",
 `<rect x="70" y="40" width="340" height="236" rx="6" fill="#3a3028"/><rect x="82" y="50" width="316" height="216" fill="${CREAM}"/><path d="M240 50 V266" stroke="#a8412f" stroke-width="3"/><path d="M398 180 Q340 170 330 266 H398Z" fill="#c9b98a" opacity=".6"/>`+t(160,80,"Front: thought",{a:"middle",c:"#1c2b33",z:17})+t(320,80,"Back: did",{a:"middle",c:"#1c2b33",z:17})+L("M98 104 H222 M98 128 H210 M98 152 H226 M98 176 H190","#8a96a3",3)+L("M256 104 H380 M256 128 H372 M256 152 H384 M256 176 H380 M256 200 H352 M256 224 H318","#5b6670",3)+
 g(7,`<rect x="126" y="196" width="100" height="58" fill="#23395b" transform="rotate(-4 176 225)"/>`+t(176,221,"THE TIDE",{a:"middle",z:17})+t(176,243,"BOOK",{a:"middle",z:17})));

const cabin=svg("The cabin under the water","A small room tipped on its side with the sea in the bottom of it. Six coat hooks go up the wall like stairs, four of them out of the water. Someone is sitting in the top corner with a flashlight. There's a round window.",
 `<path d="M56 252 L150 40 L424 160 L330 306 H80Z" fill="#26404e" stroke="${STEEL}" stroke-width="6" stroke-linejoin="round"/><path d="M80 199 H400 L330 303 H82 L60 252Z" fill="${SEA}"/>`+L("M80 199 H400","#8dbcd4",3)+
 [[96,258],[118,226],[142,184],[166,152],[190,120],[214,88]].map(([x,y])=>L(`M${x} ${y} h13 v-9`,y>199?"#8dbcd4":AMB,5)).join("")+`<circle cx="354" cy="172" r="25" fill="#0b141b" stroke="${STEEL}" stroke-width="5"/>`+
 `<circle cx="276" cy="124" r="12" fill="#e8c9a0"/><path d="M264 122 q12 -20 25 0" fill="#1c1512"/><path d="M262 166 q0 -30 16 -30 q16 0 18 30z" fill="#a8412f"/><path d="M296 150 l40 -18 v24z" fill="#f6d48a" opacity=".55"/>`+L("M246 168 H314","#8a6b48",7)+t(14,146,"Four",{c:AMB})+t(14,167,"hooks",{c:AMB})+t(14,30,"Air",{c:PALE})+L("M48 32 L162 66",PALE,2)+t(204,262,"The sea",{c:PALE})+t(470,284,"The window",{a:"end",z:17})+L("M424 266 L374 192",CREAM,2)+
 g(3,L("M262 20 V92","#f3b8aa",7)+t(276,34,"The air hose",{c:"#f3b8aa"})));

const slate=(x,y,s,c="#22303a",w=92)=>`<g transform="translate(${x} ${y})"><path d="M${w/2} -14 V0" stroke="#d8cfa8" stroke-width="2"/><rect width="${w}" height="46" rx="4" fill="#8a6b48"/><rect x="5" y="5" width="${w-10}" height="36" fill="${c}"/><text x="${w/2}" y="30" font-size="17" font-weight="700" fill="${CREAM}" text-anchor="middle">${s}</text></g>`;
const slates=svg("The slates on their ropes","School slates hung on a rope, each with one job chalked on it.",
 L("M0 42 Q240 62 480 42","#d8cfa8",4)+slate(120,66,"PUMP")+slate(226,68,"HOSE")+slate(332,66,"LAMPS")+
 g(6,t(12,84,"Waiting",{z:18})+L("M0 142 Q240 162 480 142","#d8cfa8",4)+t(12,184,"In hand")+slate(120,166,"LADDER")+L("M0 242 Q240 262 480 242","#d8cfa8",4)+t(12,284,"Done")+slate(120,266,"VENTS")+slate(226,268,"DOOR"))+
 g(9,slate(226,168,"STAND HER UP","#22303a",160))+g(11,`<rect x="222" y="150" width="172" height="74" fill="#16303f"/>`+L("M218 151.8 Q310 151 398 149.4","#d8cfa8",4)+slate(326,266,"STAND HER UP","#22303a",150)));

const wayin=svg("The way in to the cabin wall","A side view. From the ridge a steep chute goes down to a steel door. Past the door a passage runs along to the wall of the last cabin.",
 `<path d="M22 40 H458" stroke="${CREAM}" stroke-width="6"/>`+t(24,30,"The ridge")+`<path d="M70 42 L128 214 H440 V270 H86 L22 42Z" fill="#0b141b" stroke="${STEEL}" stroke-width="4" stroke-linejoin="round"/>`+L("M50 44 L108 236",AMB,3,'stroke-dasharray="8 5"')+t(112,96,"The chute,")+t(112,118,"as long as a bus")+`<rect x="136" y="208" width="13" height="66" fill="${STEEL}"/>`+t(142,298,"Steel door",{a:"middle",z:17})+t(270,204,"The passage, forty feet",{a:"middle"})+`<path d="M150 252 H404 V268 H150Z" fill="${SEA}"/><rect x="404" y="208" width="9" height="66" fill="#a8412f"/><circle cx="430" cy="236" r="8" fill="#e8c9a0"/>`+t(462,298,"Her wall",{a:"end",z:17})+
 g(4,`<rect x="360" y="138" width="80" height="40" fill="#26404e" stroke="${STEEL}" stroke-width="3"/>`+t(350,166,"Captain's cabin",{a:"end",z:17})));

const barge=svg("The crane barge from above","A flat raft seen from above, tied up at the low side of the ship by four lines. It has a hut and a crane on it.",
 `<rect width="480" height="320" fill="${SEA}"/><path d="M0 0 H480 V64 H0Z" fill="${HULL}"/>`+L("M0 64 H480",CREAM,5)+t(16,38,"The ship")+`<rect x="110" y="138" width="260" height="140" rx="4" fill="#596876" stroke="${STEEL}" stroke-width="5"/><rect x="128" y="158" width="58" height="46" fill="#c98a2c" stroke="#6b5426" stroke-width="3"/>`+t(157,226,"Hut",{a:"middle"})+
 `<circle cx="290" cy="216" r="30" fill="#a8412f" stroke="${CREAM}" stroke-width="3"/>`+L("M290 216 L232 100",CREAM,7)+L("M232 100 v12",AMB,5)+t(330,262,"Crane",{a:"middle",z:17})+
 L("M116 140 L70 66",AMB,4)+L("M176 138 L160 66",AMB,4)+L("M306 138 L322 66",AMB,4)+L("M364 140 L412 66",AMB,4)+["1","2","3","4"].map((n,i)=>t([68,146,336,420][i],96,n,{a:"middle",z:20})).join("")+t(240,306,"As big as a tennis court",{a:"middle"}),"#2b6076");

const genroom=svg("The generator room","A plan of the back end of the ship, low down. A passage with a gray switchboard on the wall, a thick steel door, and the room with two generators in it.",
 `<rect x="18" y="112" width="180" height="130" fill="#26404e" stroke="${STEEL}" stroke-width="4"/>`+t(108,264,"The passage",{a:"middle"})+`<rect x="60" y="122" width="46" height="70" fill="#8a96a3" stroke="${CREAM}" stroke-width="2"/><circle cx="83" cy="136" r="5" fill="#ff6a4d"/>`+t(26,100,"Switchboard",{z:17})+
 `<rect x="198" y="106" width="16" height="142" fill="${AMB}"/>`+t(206,92,"The door",{a:"middle",c:AMB})+`<rect x="214" y="112" width="120" height="130" fill="#26404e" stroke="${STEEL}" stroke-width="4"/><rect x="238" y="128" width="70" height="36" rx="4" fill="#5fa37a"/><rect x="238" y="188" width="70" height="36" rx="4" fill="#5fa37a"/>`+t(274,264,"Generators",{a:"middle"})+L("M106 156 H198 M106 172 H198","#0b141b",5)+L("M214 156 H238 M214 172 H226 V206 H238","#0b141b",5)+
 g(5,`<rect x="334" y="112" width="124" height="130" fill="#26404e" stroke="${STEEL}" stroke-width="4"/>`+t(396,264,"Control room",{a:"middle",z:17})+`<rect x="414" y="26" width="34" height="88" fill="#26404e" stroke="${STEEL}" stroke-width="4"/>`+L("M424 34 V236 M438 34 V236 M424 56 H438 M424 80 H438 M424 104 H438 M424 128 H438 M424 152 H438 M424 176 H438 M424 200 H438 M424 224 H438",CREAM,2.5)+L("M406 24 H456","#a8412f",8)+t(398,34,"The lid",{a:"end"})+t(404,74,"The air trunk",{a:"end",z:17})+`<circle cx="372" cy="180" r="9" fill="#e8c9a0"/>`+t(348,160,"Jory",{z:17})));

const slack=svg("Slack water","A line that goes up and down for how hard the tide is running. Where it touches the bottom, for a short time, is slack water.",
 `<path d="M20 230 Q90 60 160 226 Q170 238 196 238 Q222 238 232 226 Q300 60 372 226 Q384 238 402 238 H470 V262 H20Z" fill="${SEA}" opacity=".7"/>`+L("M20 230 Q90 60 160 226 Q170 238 196 238 Q222 238 232 226 Q300 60 372 226 Q384 238 402 238 Q426 238 440 214","#8dbcd4",5)+`<rect x="164" y="120" width="64" height="142" fill="#7fd0a0" opacity=".35"/>`+t(196,92,"Slack",{a:"middle",c:"#7fd0a0",z:20})+t(196,112,"go now",{a:"middle",c:"#7fd0a0",z:17})+t(90,74,"Running hard",{a:"middle"})+t(330,74,"Running hard",{a:"middle"})+t(90,292,"one way",{a:"middle",c:MUTE})+t(302,292,"the other way",{a:"middle",c:MUTE}));

const tilly=svg("The Tilly","A small open boat, thirty feet long, the color of a bandage, with a little wheelhouse and a hammer hung on a string.",
 sea(216)+`<path d="M70 176 H390 Q414 174 424 160 Q416 226 372 240 H118 Q78 234 70 176Z" fill="#d9a988" stroke="${CREAM}" stroke-width="4"/><path d="M128 176 V104 H216 L230 176Z" fill="${CREAM}" stroke="#8a6b48" stroke-width="3"/><rect x="142" y="118" width="60" height="28" fill="#23395b"/>`+L("M252 176 v18",AMB,2.5)+L("M252 194 v26","#8a6b48",6)+`<rect x="238" y="214" width="28" height="13" rx="2" fill="#8a96a3"/>`+t(280,214,"The hammer",{c:"#1c2b33"})+t(330,152,"Tilly",{z:24,c:CREAM})+t(240,290,"Dad's boat",{a:"middle"}));

const drop=(y,n,from,c=CREAM)=>`<g${at(from)}>`+L(`M196 ${y} H258`,c,4)+t(270,y+7,n,{c,z:20})+`</g>`;
const oil=svg("The oil, chalked down the side of the ship","A tank with a chalk scale down the side. It starts at 210 tons and the numbers go down as the oil comes out.",
 `<rect x="52" y="40" width="140" height="240" rx="8" fill="#0b141b" stroke="${STEEL}" stroke-width="5"/><rect x="58" y="46" width="128" height="228" rx="4" fill="#3b2616"/>`+g(6,`<rect x="58" y="46" width="128" height="98" fill="#0b141b"/>`)+g(7,`<rect x="58" y="142" width="128" height="68" fill="#0b141b"/>`)+g(11,`<rect x="58" y="208" width="128" height="34" fill="#0b141b"/>`)+
 drop(48,"210 tons")+drop(144,"120",6)+drop(209,"60",7)+drop(242,"30",11,AMB)+drop(274,"0",0,"#7fd0a0")+L("M352 96 H470",AMB,3)+[362,392,422,452].map(x=>`<ellipse cx="${x}" cy="92" rx="13" ry="9" fill="${AMB}"/>`).join("")+L("M352 100 V132 M470 100 V132 M352 132 H470",AMB,2.5,'stroke-dasharray="5 4"')+t(410,70,"The boom",{a:"middle",c:AMB})+t(410,158,"with a skirt on",{a:"middle",z:17,c:MUTE}));

const recorder=svg("The recorder's bracket","A steel bracket on the roof of the bridge with four bolts. There's a dashed outline where a bright box should be.",
 `<path d="M0 236 H480 V320 H0Z" fill="#8a96a3"/>`+L("M0 236 H480",CREAM,4)+`<path d="M150 236 V120 H330 V236" fill="none" stroke="${STEEL}" stroke-width="12"/><rect x="176" y="126" width="128" height="92" rx="16" fill="none" stroke="#f08a3c" stroke-width="4" stroke-dasharray="10 8"/>`+t(240,166,"No box",{a:"middle",c:"#f6b27a",z:20})+t(240,190,"in it",{a:"middle",c:"#f6b27a",z:20})+[132,168,312,348].map(x=>`<circle cx="${x}" cy="250" r="9" fill="#3c4348" stroke="${CREAM}" stroke-width="2"/>`).join("")+t(240,286,"Four bolts, done up by hand",{a:"middle",c:"#1c2b33"})+t(240,70,"On top of the bridge",{a:"middle"}));

const bulb=(x,y,i)=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${i%2?"#ff6a4d":"#fff6dc"}"/>`;
const deer=[[170,206],[190,200],[212,198],[234,198],[256,196],[274,184],[286,166],[298,148],[318,140],[338,146],[330,160],[312,170],[302,188],[296,210],[292,232],[294,254],[280,254],[276,232],[258,226],[232,226],[208,228],[200,246],[196,264],[182,264],[182,244],[172,228],[304,128],[296,112],[284,100],[318,122],[322,104],[332,92]];
const reindeer=svg("The reindeer","A reindeer made of red and white bulbs on a big wheel.",
 `<circle cx="240" cy="178" r="118" fill="none" stroke="#596876" stroke-width="7"/><path d="M240 178 V304" stroke="#596876" stroke-width="10"/>`+L("M196 304 H284","#596876",9)+L("M140 112 A118 118 0 0 1 178 76 M166 74 L180 74 L176 88","#8dbcd4",4)+`<path d="M170 206 L190 198 L256 196 L286 166 L298 146 L318 138 L338 146 L332 160 L312 170 L300 192 L294 254 H280 L276 232 L208 228 L196 264 H182 V244Z" fill="#6b4a34" stroke="#8a6b48" stroke-width="3" stroke-linejoin="round"/>`+L("M306 142 L303 126 L284 98 M296 113 L308 100 M320 138 L320 122 L334 90 M322 106 L312 92","#8a6b48",4)+deer.map(([x,y],i)=>bulb(x,y,i)).join(""),"#0f1a26");

const winch=svg("How the wire pulls her up","The ship from one end, on her side. Behind her is a barge with a winch on it. A wire goes from the winch up to the ridge. The pumps are on the other side of her, down by the sea.",
 `<path d="M0 320 V268 L90 272 L170 280 L236 296 L326 262 L384 304 L480 308 V320Z" fill="${ROCK}"/>`+ship(262,184,57,.92)+sea(222,310,170)+sea(228,0,196)+`<rect x="14" y="214" width="128" height="22" fill="#596876" stroke="${STEEL}" stroke-width="3"/><circle cx="104" cy="196" r="19" fill="#c98a2c" stroke="#6b5426" stroke-width="5"/><circle cx="104" cy="196" r="5" fill="#0b141b"/>`+
 L("M110 178 L262 86",AMB,5)+t(150,112,"The wire",{c:AMB,a:"middle"})+t(86,270,"Winch, on the barge",{a:"middle",z:17})+t(276,76,"The ridge")+t(396,248,"The pumps",{a:"middle"})+[356,386,416].map(x=>`<rect x="${x}" y="208" width="20" height="16" fill="#5fa37a"/>`).join("")+
 L("M60 60 A150 150 0 0 1 108 34","#7fd0a0",4)+L("M74 60 L58 62 L62 46","#7fd0a0",4)+t(120,40,"she turns this way",{c:"#7fd0a0",z:17})+
 g(10,`<rect x="66" y="166" width="9" height="50" fill="${CREAM}"/>`+`<circle cx="50" cy="192" r="8" fill="#e8c9a0"/>`+t(12,156,"The wall",{z:17})));

const bryony=svg("The Bryony","A red tug with a white wheelhouse and a tall funnel. A wire comes off the back of her.",
 sea(212)+tug(258,212,3.1)+L("M116 172 Q60 186 0 236",AMB,5)+t(14,170,"The wire",{c:AMB,z:17})+t(392,80,"Wheelhouse",{a:"middle"})+L("M366 90 L342 110",CREAM,2)+t(258,206,"BRYONY",{a:"middle",z:22}));

const tow=svg("The tow, from the side","The Bryony on the right, pulling. Four hundred yards of wire hang down under the water between her and the Halcyon, on the left, with her lights on.",
 sea(140)+`<g transform="translate(92 140)"><path d="M-80 -20 H64 L82 -26 L70 22 H-72Z" fill="${HULL}" stroke="${STEEL}" stroke-width="3"/><rect x="-74" y="-62" width="38" height="42" fill="${CREAM}"/><path d="M52 -22 v-34 M-54 -62 v-18" stroke="${CREAM}" stroke-width="3"/><circle cx="52" cy="-58" r="5" fill="#f6d48a"/><circle cx="-54" cy="-82" r="5" fill="#f6d48a"/></g>`+tug(404,140,1.05)+L("M170 126 Q262 280 358 128",AMB,4)+t(92,38,"The Halcyon",{a:"middle"})+t(404,72,"The Bryony",{a:"middle"})+t(264,232,"400 yards of wire",{a:"middle",c:AMB})+t(264,254,"you can't see it",{a:"middle",z:17,c:PALE}));

const beach=svg("The big beach, cut away","The ship sitting on a slope of sand. One line shows where the sea is at low water and a higher one shows where it comes back to.",
 `<path d="M0 320 V286 L480 176 V320Z" fill="#d8cfa8"/>`+`<path d="M0 150 H480 V176 L0 286Z" fill="${SEA}" opacity=".45"/>`+L("M0 150 H480","#8dbcd4",3,'stroke-dasharray="9 7"')+`<path d="M0 262 H104 L0 286Z" fill="${SEA}"/>`+L("M0 262 H104","#8dbcd4",3)+
 `<g transform="translate(262 196) rotate(-13)"><path d="M-112 -24 H100 L124 -34 L104 26 H-100Z" fill="${HULL}" stroke="${STEEL}" stroke-width="3"/><rect x="-104" y="-78" width="46" height="54" fill="${CREAM}"/><path d="M78 -28 v-40" stroke="${CREAM}" stroke-width="4"/></g>`+t(12,96,"Where the sea comes back to",{c:PALE,z:17})+t(8,308,"Low water",{c:"#1c2b33",z:17})+t(470,166,"The road",{a:"end"})+t(300,296,"One corner on sand",{a:"middle",c:"#1c2b33",z:17}));

const AI="Illustration generated with AI",E=(id,title,kicker,aliases,pic,what,levels,more)=>Object.assign({id,title,kicker,bg:"#16303f",aliases,svg:pic,what,levels:levels.map(([from,text])=>({from,text}))},more||{});
window.HALCYON_GUIDE=window.HALCYON_GUIDE||{};
window.HALCYON_GUIDE.salvage=[
// met in chapter 1
E("halcyon","The Halcyon","The ship",["the Halcyon"],halcyon,
 "She's a cargo ship, twenty six hundred tons with what's in her. There's one big hold in the middle with a steel lid on it, and the bridge and the cabins are all at the back. Think of a house with one side of the roof in the sea. The ridge is the rail along her high side, and that's where we live. The roof's her deck, and it goes straight down into the water. In real life there are hundreds like her going around the coast of Europe, with timber and grain and steel in them, and you'd never look twice.",
 [[1,"She's at sixty degrees, in a hollow in a rock, with the Atlantic at the bottom of the roof. Twelve saved, they told us. Two drowned. Nobody aboard. When the big waves hit her she hums."],
  [2,"There's a rope ladder now, from the ridge down the wet part to the water. Her cabins go on past that, underneath."],
  [4,"There's a deckhouse up on the ridge. It's only a steel box, bolted on, with a stove in it, and it's the one place you can get warm."],
  [8,"She came up four degrees on Sunday, so she's at fifty six. The pumps are down the front of her and the barge is around the back. You can only see them both from the ridge."],
  [9,"She slid back to fifty eight on Tuesday night."],
  [11,"She's up. You can stand on her deck with your hands in your pockets. She's got a bench. I never knew she had a bench."],
  [12,"She's off the rock and she's back in the sea, and her front end's going under. My brother's in the front end."]],
 {scene:{from:1,src:"/courses/salvage/art/cover.jpg",w:1440,h:600,alt:"Painting of a cargo ship lying on her side in the sea, her deck facing us like a steep roof. Two people sit on the rail along the top.",caption:"That's her on the first morning, and that's us on the ridge. It's a painting, not a photo.",credit:AI,overlay:halcyonLabels}}),

E("anvil","The Anvil","The rock she's on",["the Anvil","the lip"],anvil,
 "It's a rock out in the open sea, with a hollow in its back like a bath. There's always water in the hollow. Around the edge there's a lip, and that's the only way in or out for anything that floats. In real life you'd call a rock like that a skerry, and there are plenty of them off the west of Scotland. You won't find this one on a chart. You'll find Haskeir, though, out past North Uist, and there's nobody on that but seals and birds.",
 [[1,"It's four miles north of Skarra. She went in over the lip on one of the biggest tides of the month, and she'll not come out on a small one."],
  [2,"A small boat can get in over the lip for a while, either side of high water. After that nothing with a keel can, so there are hours when it's only us."],
  [11,"The rock belongs to Skarra, and they've let us have it for a pound. Jory's the only person who's ever read the lease. Seals have right of way. It's clause nine."],
  [12,"We came off it at seven thirty on Saturday night, October 30. She went up on the lip like a boat up a beach, and she stuck, and we had to stand there and wait for a wave."]]),

E("skarra","Skarra","The island",["Skarra"],skarra,
 "It's a small island with one harbor, one shop and one road, and there's a radio going in every kitchen. The north pier sticks out past the harbor, with a light on the end. In real life the Outer Hebrides are a string of islands about a hundred and thirty miles long, and a lot of the people on them speak Gaelic. You can get a ferry to Uist or Barra or Stornoway. You can't get one to Skarra. It's only on our chart.",
 [[1,"Una MacAulay's the harbormaster. She reads the notices out on the radio. The light's out on the north pier, there's a wreck on the Anvil, there are rockets coming, and the lamb's in at the shop."],
  [3,"They heard on the radio that somebody was alive in there, and forty boats came out in the dark. Nobody had told them to come. Nobody had told them anything."],
  [4,"Inês has to live here for twenty eight days. She can go to the shop. She can't go within sight of the ship, and you can see the ship from everywhere."],
  [6,"There's a radar at the far end, on the headland, with a hut under it. I put Una's van in a ditch going to look."],
  [8,"There's a bank of sand across the way out of the harbor, and they call it the bar. At low water the swell stands up on it and falls over. It took the sisters' crab boat."],
  [10,"There's a chain that goes across the harbor for bad weather, and Una's got the only key. She put it down on the hatch, and she didn't say who it was for."]],
 {scene:{from:1,src:"/courses/salvage/art/scenes/f1s2.jpg",w:1408,h:484,alt:"Painting of a small stone harbor with fishing boats, white houses, sheep, and a pier with a lamp on the end.",caption:"Skarra harbor on a nice day. It's a painting, and we didn't get many of those.",credit:AI}}),

E("tides","The tides","What we count in",["tides","high water","low water"],tides,
 "The sea comes up and goes down twice a day, and it's a bit later every time. It's about twelve hours and twenty five minutes from one high tide to the next. Some weeks it comes up a long way, and some weeks it hardly bothers. In real life that's the moon. The big ones are called springs, and you get them just after a full moon and just after a new one. The small ones in between are called neaps. At Stornoway a big tide goes up and down about thirteen feet.",
 [[1,"We've got fifty four of them, from noon on October 3 to noon on October 31. Only the last few are big enough to float her out."],
  [2,"We plan two at a time, and then we have another look at her."],
  [5,"There are forty one left."],
  [8,"You can use a small one as well. You let the water come up under her and do some of the lifting, and then you take in a little more wire."],
  [11,"This is the one we've been waiting for. It's twenty past seven at night, on Saturday, October 30."],
  [12,"Now it's going the other way. We've got till it turns."]]),

E("sets","The sets","How the big waves come",["bunches","in a bunch","in sets","between the sets","a set every nine minutes"],sets,
 "The big waves don't come one at a time. They come in a bunch, and then it goes quiet, and then there's another bunch. A bunch is called a set. In real life it's because there's more than one lot of swell on the move, from storms a long way off. When they line up you get the big ones, and when they don't, you get a rest. Nobody can tell you how many or how often. You have to stand there with a watch and count.",
 [[1,"It's nine minutes here, and they come in fours. So you've got nine minutes to do something, and then you've got to be holding on to something else. Jory does it on his watch."],
  [2,"It's Dad's watch. I'd have known it anywhere."],
  [5,"On the night of the gale it went down to six minutes, with five in a bunch. Murdo counted it twice. He didn't like it."],
  [12,"It was a set that picked her up off the lip. Jory had the watch, and he'd got to eight and a half."]]),

E("contract","The salvage contract","No cure, no pay",["no cure, no pay"],contract,
 "If I save the ship, I get a share of what she's worth. If I don't, I get nothing, and I still owe everybody who helped me. There's a box in it for a safety net, so that somebody pays your costs if it all goes wrong. Ours says No. In real life people have been doing it like this for more than a hundred years. The usual one's called Lloyd's Open Form, and it's got no cure, no pay across the top. Nobody haggles over a price with a ship going down. You save her first, and somebody works out what that was worth later on.",
 [[1,"It came out to me on the hull, with water going past my boots. It only says what I get paid."],
  [2,"I signed it, and I got a page off Selby as well, to say I'm in charge. The contract doesn't say that."],
  [4,"It's all other people's money till she's safe. The lenders have come in, so everybody's had their wages, and I owe some people in London more than my dad ever earned."],
  [8,"If there's no real chance left, either of us can end it. Selby tried that on Sunday. She came up four degrees, and he had three minutes to go, and he put the letter away."],
  [11,"You get paid out of what you save. There weren't any satellites, and the ship's scrap. So I've saved a box."],
  [12,"We said we'd bring her to Stornoway. There's nothing in there about a beach."]]),

E("hold","The hold","What she's carrying",["the hold"],hold,
 "It's the big space in the middle of her where the cargo goes. With the ship on her side it's like looking down an elevator shaft. The lid's flat steel, about the size of a bus, and it's just under the ridge, so we write on it. In real life the lids are called hatch covers. Whatever's under them gets chained down, because a ship never keeps still, and a few tons of something sliding about can finish her off.",
 [[1,"There's a white box in there with three satellites in it. That's what the list says. It says they're worth a hundred and thirty eight million pounds. There are some drums as well, with a skull on them, so nobody goes in."],
  [8,"Dov got a phone down there on a stick. The box is hanging off its chains, and there ought to be nine tons on the top one, and it's slack. There's nothing hanging on it."],
  [11,"It was empty. There wasn't even a piece of string in there. The drums had water in them."]]),

E("range","The rocket range","Why there's a date",["the rocket range","clear of the range"],range,
 "They fire rockets out over the sea from South Uist, and before they do it they tell the boats to get out of the way. You can ask them to wait. They'll send you the same notice back. In real life there really is a range on South Uist. It's been there since the 1950s, it shuts a great big piece of the Atlantic when it's firing, and it's had a radar on St Kilda for most of that time. The one on Skarra's ours.",
 [[1,"They start on the first of November, and everybody's got to be clear by noon on the thirty first of October. It's the one date on this job that nobody can move."],
  [6,"There's a man called Fraser who minds the radar at night. He can't tell me what's on it. He can't tell me if there's anything on it. He found me the form, and he found me the pen."],
  [10,"There's something on there that would clear Inês. Fraser's known for three weeks, and he isn't allowed to say so."],
  [12,"We've got the track now. The ship stopped for forty minutes, out in the open sea, before she ever hit the rock. A little boat went out to her, and it came away again."]]),

E("fiftytwo","Fifty two degrees","Where she changes her mind",["fifty two"],fiftytwo,
 "When a ship's gone over far enough, her own weight holds her down. You've got to pull her up till the weight changes sides. After that she wants to stand up by herself, and your trouble's stopping her from going straight over the other way. In real life it's called parbuckling, and I don't know who thought of that. The big one was the Costa Concordia, in Italy, in 2013. It took them nineteen hours.",
 [[1,"She's at sixty. Zadie says it changes sides at fifty two. About. So that's eight degrees of pulling, and then fifty two of trying to hold her back."],
  [8,"Fifty six. She did all four of them in one shot."],
  [9,"We got her to fifty three on the Tuesday night. She's at fifty eight."],
  [11,"Four. Zadie says she's about upright."]]),

E("tagboard","The tag board","Who's aboard",["tag board","brass tags"],tagboard,
 "It's a board with brass tags on it, and everybody's got one with their name scratched in. You turn yours when you come aboard, and you turn it back when you go home. Then if she goes, we know who we're looking for. In real life they do it down mines, and at big fires, with tags or cards or something you hand in. It's about the simplest safety gear there is, and it only works if you never skip it.",
 [[1,"Jory hangs his backward. He's left handed, and he's done it since we had coat hooks at school."],
  [4,"The night we got Inês out, eleven went in, and ten of the tags said out. I counted heads twice. The last one was mine. I'd forgotten to turn it."],
  [5,"That's how I knew where Jory was. There were eleven of us in that passage and twelve on the board, and one of them was on backward."],
  [9,"There's one that still says on. Nobody's said anything about it, and nobody's turned it."],
  [12,"All the tags said off, bar the one that always says on, and they were all hanging the same way. That was how I knew. Jory's was straight."]]),

E("shackle","Shackles and pins","What holds it all together",["shackle","shackles"],shackle,
 "It's a steel U with a pin through the ends, and it joins one thing to another. The pin screws in. Then you put a piece of wire through it, so it can't shake itself undone. In real life that bit of wire's called mousing. It takes half a minute, and there's always somebody who'll tell you it's fine without.",
 [[1,"Dov's lot will stop a whole job for one they don't like the look of. It costs you forty seconds, and nobody's allowed to laugh."],
  [5,"Number three let go on Friday night, with six people out on the barge. The pin hadn't snapped. The wire was gone, and somebody had undone it. So Peg goes around every one on the ship now, twice a day, with a lamp."],
  [10,"We bought some off a woman in Mallaig. Robbie broke two of them on purpose, and they went just where she said they would."]]),

E("marigold","The Marigold","The tug I lost",["Marigold"],marigold,
 "She was a tug. A tug pulls things that can't go by themselves, on a wire out of the back, and it might be for days. In real life it's slow and wet, and a lot of it's paper. Somebody ashore writes a plan for the tow, and somebody signs it, and then the ones on the boat go out and do what it says.",
 [[1,"I lost her two years ago, with our dad aboard. People stopped sending the helicopter for me after that."],
  [3,"There were four of them. Dad, and Wilf, and Petroc, and Sim. I post three envelopes on the first of every month."],
  [7,"I signed for that tow at four in the morning, and I'd never read page eleven. Jory told the inquiry. He was on his oath."],
  [8,"Page eleven said that if the barge starts to sink, let go of the line. It was Selby's barge, and it was his office that sent us the plan. Nobody read that page to Dad."],
  [10,"Dad called me that night and asked if I was happy with it. I said yes. I've told Jory now."]]),

E("tidebook","The Tide Book","The one you're reading",["tide book","job log"],tidebook,
 "It's my notebook. It's been wet, so some of it sticks. I rule a line down every page. The front's for what we thought was going to happen, and the back's for what did. In real life nearly every ship has to keep a log. You put the time, and what happened, and you don't go back and make it prettier, because one day somebody might ask to see it.",
 [[1,"I'm writing it out in full for whoever does this next, so you don't have to stand on a ship to learn it."],
  [7,"It used to say JOB LOG on the front. Robbie did the new lettering, the night of the fire."],
  [11,"There's a rule at the front of it, and we all made it. IF IT NEEDS SOMEBODY TO HOLD IT, IT ISN'T READY."],
  [12,"I wrote it down at six minutes past two. The order, and that I hadn't done it, and why, and my name."]]),

// chapter 2
E("cabin","The cabin under the water","Ten feet down",["coat hooks","hooks"],cabin,
 "It's a room about as big as a bathroom, lying on its side with the sea in the bottom of it. The water can't come in any further unless the air gets out, and the air's got nowhere to go. So there's a bit left, up in the last corner. When the tide comes up it squashes that smaller. In real life somebody's lived through it. He was a ship's cook, off Nigeria, in 2013, and his tug went down with him inside. He had two and a half days in the dark before a diver put a hand out and found him.",
 [[2,"There are six coat hooks on the wall, and they come up out of the water like stairs. I count how many are dry. There are four. There's a woman on the end of the top bunk with a flashlight."],
  [3,"She's Inês Duarte, the second officer. There's a hose in through her wall, and it blows air in and keeps the sea down. Somebody cut it on Sunday night. It's got two people sat on it now."],
  [4,"We got her out at five on Tuesday morning, through a hole shaped like a pear. She drew it."]]),

E("slates","The slates","Where the work is",["slates","waiting rope","middle rope","bottom rope"],slates,
 "They're school slates, with wooden frames, and you write on them in chalk. There's one job on each, and they hang on a rope where everybody can see them. In real life people do it with cards on an office wall, or on a screen, and it's the same idea. You can see what's waiting and who's got what, and nobody has to ask.",
 [[2,"There's only the one to start with, and it's Murdo's. He's had it since he was six, and he chalks his lifts on it. It's how I talk to her through the glass."],
  [3,"The school sent over a whole box, with a sticker on it that says PLEASE COUNT THEM BACK IN. There are thirty jobs hung up along the rail."],
  [6,"There are three ropes, one under another. Waiting, in hand and done. If you take a job, you put your name on it and you move it down yourself. There's a 3 on the hatch with a box around it. That's the most jobs we'll have open in the water at once. We had five, and it nearly cost us Dov."],
  [9,"STAND HER UP is Murdo's own slate. It's still on the middle rope, and they all walk around it."],
  [11,"I moved it. It's on the bottom rope now."]]),

// chapter 3
E("wayin","The way in","From the ridge to her wall",["the chute"],wayin,
 "In at the top, by the ridge, and down on your backside. It was a corridor when she was the right way up. We've put a rope down it. You want the big steel door at the bottom, and then it's one foot on the floor and one foot on the wall for forty feet, and you try not to think about which is which. Her cabin's at the end. In real life that's what gets you, on a wreck. You could've worked on that ship for years, and she lies down, and you can't find the toilet.",
 [[3,"Everything that was ever loose on that deck is at the bottom of it. We've had a fridge out so far. Somebody played the guitar."],
  [4,"The captain was next door to her. He knocked, that first night, and she knocked back. She says he stopped at about four."],
  [11,"The bolt was on the outside of the captain's door."]]),

// chapter 4
E("barge","The crane barge","Murdo's",["crane barge","the barge"],barge,
 "Think of a tennis court, only it's steel, and it floats, and Murdo's crane is stood on it next to a hut. There's no engine. It goes up and down with the sea and the ship doesn't, so mind your ankles. In real life somebody tows it out for you and ties it up, and then they go home, and you lie awake all week thinking about the ropes.",
 [[4,"It's in the hollow at the bottom of our deck, on four lines."],
  [5,"Friday's gale had it off its lines with six people aboard. We got all six. We'd forgotten about the barge by then, and it came in through the side of the ship."],
  [6,"Murdo's got it back, on chains this time, with a dent in it."],
  [8,"We've had it moved around the back of her. That's where you've got to pull from."],
  [9,"Greer's taped a notice to it. Nobody's to touch that winch, and nobody wants to."],
  [10,"We've got another one, from Stornoway. It's got a wall on it."]]),

E("genroom","The generator room","Behind the thick door",["generators","switchboard"],genroom,
 "Down at the back of her, low down, there's a steel room with a door as thick as my arm. It's got six handles. Do up all six and the sea can't get past it. In real life a ship's a lot of boxes, and she can lose one or two of them and still get you home, as long as somebody shut the doors. You'd think they'd be shut. People prop them open with a fire extinguisher, because it's a nuisance when you're carrying the tea.",
 [[4,"It's where her own generators used to live. There's a passage outside, with a gray cupboard on the wall, and that's the switchboard."],
  [5,"We'd put our two generators in there, because it was dry. The cables went out through the door to the switchboard, and if that got wet I'd have no pumps. I shut it on Friday night. Jory was on the other side. He had a ladder back there, up the air trunk, right up on to the roof of the bridge, and I told him about it, and I didn't know that the lid bolted down from the outside. Dov's made us a new lid. You can open this one from in there."]]),

// chapter 5
E("slack","Slack water","When you can work",["slack water","when it'd go slack","slack at quarter past three","minutes of slack"],slack,
 "It's the bit in the middle, when the tide's stopped running one way and it hasn't started running the other. You get about forty minutes of it. After that it takes your legs off. It's the only time a diver's any use. In real life it might be an hour, or it might be five minutes, and it depends on where you are. It isn't always at high water, either, and that's caught out a lot of people who thought it was.",
 [[5,"We plan the whole day around it now. Who's in the water, and when it goes slack."],
  [11,"On the calm night we got twelve minutes, and we spent ten of them checking the chains."]]),

E("tilly","The Tilly","Dad's boat",["Tilly"],tilly,
 "She's thirty feet long and she's the color of a bandage. She'll do eleven knots if you're rude to her, and you have to start her with a hammer. In real life that isn't as mad as it sounds. When a starter motor sticks, a tap in the right place can wake it up. It won't say so in the manual.",
 [[5,"She came up from Falmouth on the back of a truck."],
  [8,"I swapped her for a tank of diesel, to a man who does salmon. I gave him the hammer. I showed him where you hit her."]]),

E("oil","The oil and the boom","Two hundred and ten tons",["the oil","the fuel","floating boom"],oil,
 "It's what she burns, and it's as thick as gravy. In real life a lot of ships run on the heavy stuff that's left over when they've made gas, and it goes so stiff in the cold that you've got to warm it before it'll go down a pipe. The boom's a sort of floating fence, with a skirt hanging down under it, to keep in whatever leaks. It's very good on a flat sea. On a rough one the oil just goes over the top.",
 [[5,"There's one skin of steel in between that and every beach on the island."],
  [6,"There's ninety tons out of her. The rest's chalked down the side of the ship, where they can see it from the boats."],
  [7,"There's sixty tons left."],
  [11,"There's thirty left, and it's gone like tar. It'll have to go with her."]]),

E("recorder","The ship's recorder","What was said on the bridge",["recorder","bracket"],recorder,
 "It listens. Anything anybody says on the bridge, it's got it, and it's got where she went and how fast. In real life they brought them in for big ships about twenty five years ago, after the planes had had them for ages. They're painted bright, so you can find them. There's often one up on the roof that'll float off by itself if she goes down, and it shouts for help on the radio till somebody picks it up.",
 [[5,"Ours has gone. Jory had his arm around the bracket, up on that roof, and there was only salt in it. Four bolts, done up by hand. So somebody had it away before they got in the boats, and they were tidy about it."],
  [10,"It was in Kester's bag, Inês says. There's always a second one, inside, and she knows where. It's in the store by the captain's door, and we've got a ship lying on it."],
  [11,"It's in a tin locker, and the locker's as flat as a book. It'll have to be cut out in a dry dock."]]),

// chapter 6
E("reindeer","The reindeer","It goes around",["reindeer"],reindeer,
 "There's a man who does the harbor up at Christmas, and he winds his lights on a drum as tall as he is. It's got a reindeer on it. We've got our hoses on it. In real life you'd rent a hose reel, and it'd be a great ugly iron thing, and it'd do the same job, which is to stop your divers getting tied up in what's lying around on the bottom. It wouldn't light up.",
 [[6,"Ours had broken, and I asked what we had that goes around."],
  [8,"He went home on the Sunday, because I had no money to pay him with. That night we got our four degrees, and I looked over at Skarra, and there it was on the headland, going around."],
  [12,"It's at the top of the big beach. That's what we're steering for."]]),

// chapter 7
E("winch","The winch and the wire","How you pull her up",["from the winch","on the winch","that winch","hear the winch","hold the winch","if the winch","the winch goes","there was the winch"],winch,
 "The winch is a big drum with a motor on it, and it's on the barge, around the back of the ship. A wire goes from the drum up to the ridge. The winch pulls on the ridge and the house sits up. There's a chain at each end of her as well, that you wind in by hand, to keep her level. In real life a wire like that is hundreds of little ones twisted together, and you can't always tell from the outside how tired it is. If it breaks it comes back faster than you can see. So you work out where it would go, and you don't stand there.",
 [[7,"We're going to pull at her tonight, at the top of the tide."],
  [8,"It worked. We got four degrees. There's a gauge on it, and it doesn't tell you tons. It tells you how much you're using of what the wire's good for."],
  [9,"A man had been over every foot of it with his hands, and it was inside the limit. One strand went, on Tuesday night, and it took the controls with it. There's a brake on the drum that somebody can hold. Murdo held it."],
  [10,"This one's new, and the number on the steel's the same as the number on the paper. There's an inch of steel plate in front of the seat. The brake holds itself. You let go of it, and it's on."],
  [11,"At fifty two it went slack and lay down on the deck by itself. Nobody was pulling her any more. She was coming."]]),

// chapter 9
E("bryony","The Bryony","Lorne's tug",["Bryony"],bryony,
 "She's a tug, and she's Lorne's, and he's got a carrier bag of love stories in the wheelhouse. In real life a tug's mostly engine. She can pull a thing that's many times bigger than she is, as long as it's straight behind her. If the wire ever gets around to the side, it can pull her over.",
 [[9,"Lorne's her skipper, and he's always got a book on the go."],
  [10,"Lorne knew Dad for forty years. He tows, and he says when he stands clear, and nobody argues. We chalked it up on two slates, so he could have one on the boat. She's brought the new barge around from Stornoway."],
  [11,"The uncle's wire goes over the back of her. We've got the Halcyon on it."],
  [12,"He asked his crew one at a time, by their names, if they'd break an order. The cook went in the lifeboat. He'd left the soup on low."]]),

// chapter 11
E("tow","The tow","Four hundred yards of wire",["tow wire","the tow"],tow,
 "Lorne's in front, and she's four hundred yards behind him, and you'd swear there was nothing in between. There's a wire. It's under the water. You want it to sag like that, or every wave would snatch at it. So never, ever cut across behind a tug. In real life they show special lights at night to warn you. In bad weather they might go no faster than you'd walk to the shop. There's a lever for letting go. That's called slipping the tow, and you hope you'll never have to find out if it works.",
 [[11,"It's ninety miles to Stornoway, around the top. We've got to be clear of the range by noon on Sunday."],
  [12,"There was a shorter way, through the narrow sound, and that's only fifty. Greer said no. There's nowhere in there to stop. Her front end was filling up, and Jory was in it, with both his feet on a valve. Greer told me to slip the tow. I've turned her around."]]),

// chapter 12
E("beach","The big beach","The only one they've got",["big beach"],beach,
 "Sand, and one road. There's only one big beach on Skarra, and it's this one. In real life people have been putting ships up beaches for as long as there've been ships. If she's going to sink you may as well choose where. It's no good on rock. And you've only got till the tide turns around, because it'll be back for her. The sand's very white, out there. It's mostly broken shells.",
 [[12,"They've parked every car on the island down the sides of it, with the lights on. There's a hundred and forty of them standing there in their boots."]])
];
})();
