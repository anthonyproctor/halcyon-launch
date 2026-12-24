// Payload (Private Pilot) field guide (2026-12-24): the places, airplanes and things a listener has to picture, in Callum's voice.
// engine.js (renderFieldGuide, fgSheet, fgLink) reads window.HALCYON_GUIDE[course id]; courses/salvage/guide.js is the pattern for this one.
// Each entry: id, title, kicker, bg, aliases (whole words, case blind; each is checked against the chapters so it never links the wrong thing:
// Glenwood Canyon isn't the canyon, and the strip in the desert isn't the one on the plateau), svg, what (what it is, then what's true of it
// in real life), levels [{from, text}].
// Spoilers: a level shows as soon as its chapter is OPENED, not finished. So a level from chapter N says only what's happened by the end of
// N-1, or on N's opening page, or something with no surprise in it that N introduces. What a late scene turns on waits for the next chapter,
// and chapter 12's own ending is never told here. A teacher's name isn't used until the reader has met them.
// Canon is full/ch*.js only; never copy bible text here.
// Real facts (airport numbers, rules, airplanes) were looked up 2026-12-24: AirNav's copy of the FAA airport data, 14 CFR 61 and 91, the AIM,
// NOAA. Airport numbers change. Nobody should fly on this page, and the map says so.
// Bellows, the Hourglass, Elkhorn, Cross Creek, the club, Summit Air, the strips and the ranch meadow are made up. The airports are real.
// Pictures: drawn in code, 480 by 320, labels 17 and up so they read on a phone. No ids, no <style>, no fonts or images from outside.
// Copy rules: plain words, contractions, no dashes.
(function(){
// drawing helpers: t = a label, L = a line, g = a part that waits for a chapter, svg = the frame
const at=from=>from?` data-from="${from}"`:"";
const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||18}" font-weight="700" fill="${o.c||"#fff6dc"}" text-anchor="${o.a||"start"}"${at(o.from)}>${s}</text>`;
const L=(d,c="#8a96a3",w=3,x="")=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const g=(from,s)=>`<g data-from="${from}">${s}</g>`;
const svg=(title,desc,body,bg="#17303f")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img"><title>${title}</title><desc>${desc}</desc><rect width="480" height="320" fill="${bg}"/><g font-family="Arial,Helvetica,sans-serif">${body}</g></svg>`;
const NIGHT="#0c161e",ROCK="#46515a",SNOW="#e8edf0",STEEL="#c9ccd1",AMB="#e0b25c",CREAM="#fff6dc",MUTE="#a9b6c2",PALE="#cfe6f7",RED="#e0604c",GREEN="#7fd0a0",TAR="#5a6670",GRASS="#4c6b4a",WATER="#5aa0d8",DARK="#1c2b33";
const dash=(a=9,b=7)=>`stroke-dasharray="${a} ${b}"`;
const peaks=(y,c,s=1)=>`<path d="M0 ${y} L46 ${y-44*s} L78 ${y-20*s} L128 ${y-78*s} L176 ${y-26*s} L222 ${y-62*s} L268 ${y-18*s} L330 ${y-84*s} L382 ${y-30*s} L430 ${y-66*s} L480 ${y-24*s} V320 H0Z" fill="${c}"/>`;
// a high wing Cessna from the side, nose to the right
const cessna=(x,y,k,c,s,o={})=>`<g transform="translate(${x} ${y}) rotate(${o.r||0}) scale(${k})"><path d="M-84 -10 L-104 -50 L-86 -52 L-58 -16Z" fill="${o.fin||c}" stroke="#22303a" stroke-width="2"/><path d="M-88 -10 L-26 -22 Q-8 -36 14 -36 L30 -34 L48 -16 L72 -12 Q80 -8 80 0 Q78 11 62 13 L-4 15 Q-46 9 -88 0Z" fill="${c}" stroke="#22303a" stroke-width="2"/><path d="M-88 -3 L78 1" stroke="${s}" stroke-width="6"/><path d="M-20 -19 L-4 -30 H8 V-17Z M13 -30 H28 L40 -16 H13Z" fill="#22303a"/><rect x="-22" y="-45" width="62" height="10" rx="5" fill="${c}" stroke="#22303a" stroke-width="2"/><path d="M14 -36 L6 10" stroke="${STEEL}" stroke-width="4"/><rect x="-112" y="-12" width="34" height="6" rx="3" fill="${c}" stroke="#22303a" stroke-width="1.5"/>${o.gear===0?"":`<path d="M52 12 L56 26 M2 14 L8 28" stroke="${STEEL}" stroke-width="4"/><circle cx="56" cy="29" r="8" fill="#22303a" stroke="${STEEL}" stroke-width="3"/><circle cx="8" cy="31" r="9" fill="#22303a" stroke="${STEEL}" stroke-width="3"/>`}<ellipse cx="84" cy="-2" rx="3" ry="28" fill="${STEEL}" opacity=".75"/></g>`;
// a low wing turboprop: one engine in the nose (PC-12) or two on the wings (King Air). A T tail either way
const turbo=(x,y,k,c,s,two)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-104 -16 L-128 -62 H-104 L-74 -18Z" fill="${c}" stroke="#22303a" stroke-width="2"/><rect x="-142" y="-68" width="50" height="8" rx="4" fill="${c}" stroke="#22303a" stroke-width="2"/><path d="M-124 -10 L-70 -22 H58 Q92 -20 ${two?"108 2":"122 0"} Q${two?"92 14":"116 12"} 70 16 H-46 Q-86 10 -124 -10Z" fill="${c}" stroke="#22303a" stroke-width="2"/><path d="M-122 -5 L${two?106:120} 1" stroke="${s}" stroke-width="6"/>${[-56,-36,-16,4,24].map(q=>`<circle cx="${q}" cy="-10" r="5" fill="#22303a"/>`).join("")}<path d="M62 -18 L80 -8 H58Z" fill="#22303a"/>${two?`<path d="M-14 8 H44 Q56 9 56 15 Q54 23 40 23 H-22Z" fill="${c}" stroke="#22303a" stroke-width="2"/><ellipse cx="59" cy="15" rx="3" ry="27" fill="${STEEL}" opacity=".8"/>`:`<path d="M-30 14 H36 L28 21 H-24Z" fill="${c}" stroke="#22303a" stroke-width="2"/><ellipse cx="125" cy="0" rx="3" ry="30" fill="${STEEL}" opacity=".8"/>`}<path d="M88 12 V34 M0 20 V36" stroke="${STEEL}" stroke-width="4"/><circle cx="88" cy="37" r="7" fill="#22303a" stroke="${STEEL}" stroke-width="3"/><circle cx="0" cy="39" r="9" fill="#22303a" stroke="${STEEL}" stroke-width="3"/></g>`;
const heli=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-120 -12 L-20 -20 V-2 L-118 -4Z" fill="${SNOW}" stroke="#22303a" stroke-width="2"/><path d="M-118 -8 L-20 -11" stroke="#3f78b8" stroke-width="7"/><path d="M-126 -34 L-112 -34 L-106 14 L-120 14Z" fill="${SNOW}" stroke="#22303a" stroke-width="2"/><circle cx="-118" cy="-10" r="20" fill="none" stroke="${STEEL}" stroke-width="3"/><path d="M-30 -20 Q-10 -36 24 -36 Q62 -32 72 0 Q72 18 44 20 H-14 Q-34 12 -30 -20Z" fill="${SNOW}" stroke="#22303a" stroke-width="2"/><path d="M26 -28 Q54 -24 62 0 H30Z M-2 -28 H18 V0 H-6Z" fill="#22303a"/><rect x="-6" y="-46" width="34" height="11" rx="4" fill="${STEEL}"/><path d="M12 -46 V-58 M-118 -60 H142" stroke="${STEEL}" stroke-width="5"/><path d="M-8 20 L-14 40 M40 20 L46 40 M-40 42 H72 Q82 40 84 32" stroke="${STEEL}" stroke-width="5" fill="none"/></g>`;
const dot=(x,y,c=AMB,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

const hourglass=svg("The Hourglass, a sketch","A snow bowl between two rock walls. It's wide at the top, tight in the middle, and wide again at the bottom.",
 `<path d="M0 320 V120 L70 60 L120 84 L240 40 L356 80 L414 56 L480 118 V320Z" fill="${ROCK}"/><path d="M112 88 L240 44 L362 84 Q300 150 262 186 Q272 214 372 320 H104 Q204 214 218 186 Q182 150 112 88Z" fill="${SNOW}"/>`+
 L("M118 90 Q240 58 356 86",RED,4,dash(4,8))+t(240,122,"wide",{a:"middle",c:DARK})+t(240,192,"tight",{a:"middle",c:DARK,z:17})+t(240,290,"wide",{a:"middle",c:DARK})+t(18,34,"The rope")+L("M100 38 L132 80",CREAM,2)+t(462,214,"Trees",{a:"end"})+
 `<path d="M392 262 l14 -30 l14 30z M424 280 l14 -32 l14 32z M60 270 l14 -30 l14 30z M28 290 l14 -32 l14 32z" fill="#2f5a45"/>`);

const haines=svg("Above Haines, a sketch","A steep snow face with ribs of snow running down it. One rib is marked the spine. A dashed line drops from the top.",
 `<path d="M0 320 V230 L90 150 L170 170 L262 34 L350 150 L410 130 L480 220 V320Z" fill="${SNOW}"/>`+L("M262 34 Q250 120 210 210 Q190 260 150 320 M262 34 Q282 120 300 190 Q316 250 350 320 M262 34 Q264 150 250 230 L240 320","#9fb4c2",5)+
 `<path d="M90 150 L120 260 L60 320 H0 V230Z" fill="#c3d0d8"/>`+L("M270 62 Q276 140 262 220",RED,4,dash(6,8))+t(330,70,"The top")+L("M326 64 L276 46",CREAM,2)+t(394,250,"The spine",{c:DARK,a:"middle"})+L("M344 244 L264 206",DARK,2)+t(20,40,"Alaska",{z:20})+t(20,62,"last March",{z:17,c:MUTE}),"#24506a");

// not to scale: it only has to say what's west of what
const map=svg("The country, a sketch map","A sketch map, not to scale. The interstate runs from Rifle on the left through Eagle to Vail, with the Gore Range beside Vail. Later chapters add more.",
 L("M52 262 Q98 214 140 196 Q190 208 240 184 Q290 178 322 166 Q380 150 470 128",AMB,4)+
 `<path d="M320 60 l14 -26 l14 26z M340 86 l15 -28 l15 28z M356 118 l15 -28 l15 28z" fill="${STEEL}"/>`+t(474,60,"Gore Range",{z:17,c:MUTE,a:"end"})+
 dot(140,196)+t(140,226,"Rifle",{a:"middle"})+dot(240,184,RED,8)+t(240,214,"Eagle",{a:"middle",z:20})+dot(322,166)+t(326,156,"Vail",{a:"end"})+
 g(3,dot(306,244)+t(296,262,"Leadville",{a:"end"})+`<path d="M330 236 l12 -24 l12 24z M334 264 l12 -24 l12 24z" fill="${STEEL}"/><ellipse cx="392" cy="262" rx="44" ry="20" fill="${GRASS}"/>`+t(392,300,"South Park",{a:"middle",z:17}))+
 g(4,dot(448,134)+t(470,112,"Centennial",{a:"end",z:17})+dot(52,262)+t(16,296,"Grand Junction"))+
 g(7,`<path d="M100 128 L128 104 H232 L262 128 L238 150 H124Z" fill="${GRASS}" stroke="#8fae86" stroke-width="2"/>`+t(180,133,"The plateau",{a:"middle",z:17}))+
 t(16,34,"Not to scale."),"#1c3b45");

const eagle=svg("Eagle from above, a sketch","A long runway running east and west in a narrow valley. Hangar Six is on the north side. Summit Air's big hangar is on the south side. There's rock above and below.",
 `<path d="M0 0 H480 V62 Q400 84 330 58 Q240 40 160 70 Q80 92 0 66Z M0 320 H480 V262 Q380 236 300 268 Q200 288 110 258 Q50 246 0 264Z" fill="${ROCK}"/>`+`<rect x="60" y="154" width="360" height="24" fill="${TAR}"/>`+L("M112 166 H372",CREAM,2,dash(14,12))+t(66,173,"7",{z:20})+t(414,173,"25",{a:"end",z:20})+
 `<rect x="258" y="102" width="34" height="24" fill="#8a4a3c"/>`+t(300,120,"Hangar Six")+`<rect x="150" y="198" width="70" height="34" fill="${STEEL}"/>`+t(228,222,"The big hangar")+t(240,34,"Rock",{a:"middle",c:MUTE})+t(240,304,"Rock",{a:"middle",c:MUTE})+
 L("M52 166 Q14 170 20 214 Q28 240 70 238",AMB,4,dash())+L("M60 230 L72 238 L61 247",AMB,4)+t(24,140,"off 25,",{c:AMB,z:17})+t(94,224,"left",{c:AMB,z:17,a:"middle"}),"#33543f");

const hangarsix=svg("Hangar Six","A plain hangar with a six on it. The door's open a little and there's a small airplane outside with its engine heater plugged in.",
 peaks(170,"#2b4454")+`<rect x="0" y="236" width="480" height="84" fill="${SNOW}"/><path d="M40 236 V122 Q150 72 260 122 V236Z" fill="#8a4a3c" stroke="${STEEL}" stroke-width="3"/><rect x="74" y="146" width="152" height="90" fill="#5b2f27"/><rect x="184" y="146" width="42" height="90" fill="${AMB}"/>`+t(150,132,"6",{a:"middle",z:30})+cessna(376,214,.72,SNOW,"#7a2e3a")+L("M226 230 Q300 262 352 212","#c98a2c",4)+t(240,288,"Her heater's plugged in",{a:"middle",c:DARK}));

const biscuit=svg("Biscuit","A small white airplane with the wing on top and a maroon stripe down her side. She has three wheels and one propeller.",
 peaks(210,"#2b4454",.8)+`<rect x="0" y="246" width="480" height="74" fill="${SNOW}"/>`+cessna(240,204,1.5,"#f3f1ec","#7a2e3a")+t(20,40,"The wing's on top",{})+L("M168 48 L226 136",CREAM,2)+t(462,40,"One propeller",{a:"end"})+L("M396 48 L370 170",CREAM,2)+t(20,290,"N4791E",{c:"#7a2e3a",z:22})+g(7,t(462,290,"this door pops open",{a:"end",c:DARK,z:17})+L("M320 274 L256 206",DARK,2)));

// the six in front of the pilot: two rows of three, in the order the ch1 lesson gives them
const dial=(x,y,n,m)=>`<circle cx="${x}" cy="${y}" r="46" fill="${NIGHT}" stroke="${STEEL}" stroke-width="4"/>${m}`+t(x,y+68,n,{a:"middle",z:17});
const tick=(x,y)=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `M${(x+38*Math.sin(a)).toFixed(1)} ${(y-38*Math.cos(a)).toFixed(1)} L${(x+44*Math.sin(a)).toFixed(1)} ${(y-44*Math.cos(a)).toFixed(1)}`}).join(" ");
const panel=svg("Six round dials","Two rows of three dials. On top are speed, the little airplane, and height. Below are turn, heading, and up and down.",
 dial(86,62,"Speed",L(tick(86,62),CREAM,2)+L("M86 62 L108 34",CREAM,5))+
 dial(240,62,"Little airplane",`<path d="M198 66 A42 42 0 0 1 282 58Z" fill="${WATER}"/><path d="M198 66 A42 42 0 0 0 282 58Z" fill="#8a6b48"/>`+L("M212 62 H232 L240 70 L248 62 H268",AMB,5))+
 dial(394,62,"Height",L(tick(394,62),CREAM,2)+L("M394 62 L394 28",CREAM,3)+L("M394 62 L412 78",CREAM,6))+
 dial(86,216,"Turn",L("M56 212 H76 L86 204 L96 212 H116",CREAM,5)+L("M68 240 Q86 248 104 240",STEEL,6)+dot(86,244,DARK,5))+
 dial(240,216,"Heading",L(tick(240,216),CREAM,2)+L("M240 188 V244 M222 212 H258 M232 238 H248",AMB,5))+
 dial(394,216,"Up and down",L(tick(394,216),CREAM,2)+L("M394 216 L354 216",CREAM,5)),"#2c3a44");

const pattern=svg("The pattern, from above","A rectangle flown around a runway, with left turns. The far long side is downwind, then base, then final onto the runway.",
 `<rect x="150" y="214" width="190" height="26" fill="${TAR}"/>`+L("M176 227 H316",CREAM,2,dash(12,10))+L("M140 227 H68 V86 H424 V227 H352",AMB,4,dash(12,8))+L("M252 78 L240 86 L252 94 M416 162 L424 150 L432 162 M110 219 L122 227 L110 235 M60 148 L68 160 L76 148",AMB,4)+
 t(240,66,"Downwind",{a:"middle",z:20})+t(412,176,"Crosswind",{a:"end"})+t(388,262,"Climb out",{a:"middle"})+t(82,176,"Base")+t(104,262,"Final",{a:"middle"})+t(240,300,"Every turn is a left",{a:"middle",c:MUTE,z:17}),"#33543f");

const carbice=svg("Ice inside a carburetor","A tube with air going up it, narrow in the middle. A small flap sits across the narrow part. Ice is growing on the flap and the walls.",
 `<path d="M150 20 V96 Q150 130 186 150 Q150 172 150 204 V300 H330 V204 Q330 172 294 150 Q330 130 330 96 V20Z" fill="${NIGHT}" stroke="${STEEL}" stroke-width="6"/><path d="M186 150 Q160 132 156 98 Q178 118 204 134 Q196 146 204 158 Q176 172 158 198 Q160 170 186 150Z M294 150 Q320 132 324 98 Q302 118 276 134 Q284 146 276 158 Q304 172 322 198 Q320 170 294 150Z" fill="${PALE}"/>`+L("M210 120 L270 104",AMB,8)+`<path d="M206 112 L240 98 L272 94 L276 106 L212 128Z" fill="${PALE}" opacity=".85"/>`+
 L("M240 286 V226 M228 238 L240 224 L252 238",MUTE,4)+t(20,120,"Throttle",{})+t(20,142,"plate")+L("M94 128 L206 118",CREAM,2)+t(348,152,"Ice",{c:PALE,z:22})+L("M344 146 L304 140",PALE,2)+t(348,250,"Wet air",{})+t(348,272,"coming in"));

const logbook=svg("My logbook","An open logbook with rows of flights and a small square signature at the end of each one.",
 `<path d="M34 60 Q130 40 238 62 V282 Q130 262 34 280Z M446 60 Q350 40 242 62 V282 Q350 262 446 280Z" fill="${CREAM}" stroke="#8a7d66" stroke-width="3"/>`+L("M50 104 Q140 88 226 106 M50 138 Q140 122 226 140 M50 172 Q140 156 226 174 M50 206 Q140 190 226 208 M430 104 Q340 88 254 106 M430 138 Q340 122 254 140 M430 172 Q340 156 254 174 M430 206 Q340 190 254 208","#a9a08c",2)+
 t(54,94,"Dec 11",{c:DARK,z:17})+t(124,90,"N4791E",{c:DARK,z:17})+t(200,96,"0.8",{c:DARK,z:17})+L("M348 88 q8 -12 14 0 t14 0 t14 -2 q10 -8 16 4","#2f7a56",3)+t(150,308,"What I flew",{a:"middle"})+t(340,308,"Who says so",{a:"middle"})+
 g(4,`<g transform="rotate(-4 340 210)"><rect x="262" y="150" width="172" height="104" fill="#23333d" stroke="${STEEL}" stroke-width="3"/>`+t(348,194,"The other",{a:"middle"})+t(348,218,"one",{a:"middle"})+"</g>"));

const kingair=svg("The King Air","A white airplane with a gold stripe, a low wing, two engines and a tall tail with a flat top.",
 `<rect x="0" y="238" width="480" height="82" fill="${TAR}"/>`+turbo(248,186,1.42,SNOW,"#c9a24a",true)+t(20,40,"Two engines")+L("M124 46 L262 196",CREAM,2)+t(462,40,"White and gold",{a:"end"})+g(3,t(462,296,"15,000 pounds",{a:"end",z:20})+t(20,296,"Ice in here",{c:PALE})+L("M88 276 L232 240",PALE,2)),"#2b3d49");

const transponder=svg("A transponder","A narrow box in the panel with four numbers in a window and a knob. The knob points to ALT.",
 `<rect x="60" y="96" width="360" height="104" rx="8" fill="${NIGHT}" stroke="${STEEL}" stroke-width="4"/><rect x="100" y="120" width="136" height="54" fill="#16221a"/>`+t(168,160,"1200",{a:"middle",z:36,c:GREEN})+`<circle cx="340" cy="150" r="26" fill="#2c3a44" stroke="${STEEL}" stroke-width="3"/>`+
 `<g>${L("M340 150 L358 134",CREAM,6)}${t(372,128,"ALT",{z:17,c:GREEN})}</g>`+t(272,128,"STBY",{z:17,c:MUTE})+dot(260,150,GREEN,6)+t(60,58,"Four numbers, so they know which dot I am",{z:18})+t(60,242,"The light blinks when a radar asks",{c:MUTE,z:17})+
 g(8,`<circle cx="340" cy="150" r="24" fill="#2c3a44"/><rect x="98" y="118" width="140" height="58" fill="#16221a"/><rect x="366" y="110" width="46" height="24" fill="${NIGHT}"/><circle cx="260" cy="150" r="8" fill="${NIGHT}"/>`+L("M340 150 L322 134",CREAM,6)+t(168,158,"STBY",{a:"middle",z:30,c:AMB})+t(372,128,"ALT",{z:17,c:MUTE})+t(60,280,"I did that. One click.",{c:AMB,z:20})));

const densityalt=svg("The same airplane on two days","Two climbing lines from one runway at Leadville. The cold morning line climbs well. The warm afternoon line barely clears the trees.",
 `<rect x="0" y="252" width="480" height="68" fill="${GRASS}"/><rect x="20" y="246" width="220" height="12" fill="${TAR}"/>`+L("M100 246 Q220 222 440 70",PALE,5)+L("M190 246 Q300 238 440 186",AMB,5)+`<path d="M380 252 l12 -36 l12 36z M406 252 l13 -40 l13 40z M432 252 l12 -34 l12 34z" fill="#2f5a45"/>`+t(300,92,"A cold morning",{a:"end",c:PALE,z:20})+t(20,192,"A warm afternoon",{c:AMB,z:20})+L("M186 196 L286 226",AMB,2)+t(20,292,"Same airplane, same runway"),"#24465a");

const graycessna=svg("The gray 172","A gray airplane with no stripe, parked in the dark. It has no lights on.",
 peaks(200,"#141f27",.8)+`<rect x="0" y="246" width="480" height="74" fill="#1b262e"/>`+cessna(240,204,1.4,"#6d767d","#6d767d")+t(20,40,"No stripe")+t(462,290,"Not on any schedule",{a:"end",c:MUTE})+g(4,t(462,40,"One switch, by Voss's knee",{a:"end",z:17,c:AMB})+L("M372 52 L298 206",AMB,2)+t(20,64,"No lights")),NIGHT);

// ch2: the first flare, the red one 1,200 feet on, 6,200 feet of ice past it, and the X at the far end
const fl=(x,y,c=AMB,r=6)=>`<circle cx="${x}" cy="${y}" r="${r*2.4}" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const lakes=svg("Elkhorn at night, from above","A long lake of black ice. Two rows of flares run down it. A bright red one is near the start, and there's a red X at the far end.",
 `<path d="M14 170 Q30 92 130 100 Q300 74 420 104 Q474 124 466 172 Q470 226 400 236 Q240 262 110 238 Q20 228 14 170Z" fill="#06090c" stroke="#5c7f94" stroke-width="3"/>`+[60,140,200,260,320,380].map(x=>fl(x,138)+fl(x,204)).join("")+fl(104,171,"#ff3b2f",9)+L("M426 158 L446 184 M446 158 L426 184","#ff3b2f",6)+
 t(20,56,"Wheels down by the red one",{c:"#ff8a7a"})+L("M104 64 V146","#ff8a7a",2)+t(20,280,"or go around",{c:"#ff8a7a"})+t(462,280,"The end",{a:"end"})+L("M436 262 V196",CREAM,2)+t(462,56,"A mile and a half",{a:"end",c:MUTE,z:17}),"#22323d");

const navlights=svg("An airplane's lights, seen from behind","An airplane flying away from you. Red on its left wingtip, green on its right wingtip, white on the tail.",
 `<path d="M70 158 H410 L402 170 H78Z" fill="#6d767d"/><ellipse cx="240" cy="178" rx="26" ry="34" fill="#6d767d"/><path d="M236 144 L240 92 L244 144Z" fill="#6d767d" stroke="#6d767d" stroke-width="5"/><path d="M190 192 H290" stroke="#6d767d" stroke-width="7"/>`+fl(70,162,"#ff3b2f",9)+fl(410,162,"#39d47a",9)+fl(240,92,"#ffffff",8)+t(70,216,"Red",{a:"middle",c:"#ff8a7a",z:20})+t(410,216,"Green",{a:"middle",c:GREEN,z:20})+t(258,80,"White")+t(240,268,"It's flying away from you",{a:"middle"})+t(240,294,"Sunset to sunrise, lit",{a:"middle",c:MUTE,z:17}),NIGHT);

const wave=svg("Mountain wave","Wind blows over a ridge from the left and keeps bouncing up and down past it. Smooth lens clouds sit at the top of the bounces. Under them there's a tumbling roll of air.",
 `<path d="M20 296 L112 150 L150 174 L206 296Z" fill="${ROCK}"/><rect x="0" y="292" width="480" height="28" fill="${GRASS}"/>`+L("M0 132 Q60 128 104 96 Q134 80 164 108 Q200 158 240 120 Q276 76 312 114 Q346 158 384 116 Q420 78 456 112 L480 126",PALE,4)+L("M0 168 Q64 162 108 126 Q140 112 170 142 Q204 188 242 152 Q278 112 314 148 Q348 188 386 150 Q422 114 460 146 L480 156",PALE,3)+
 `<ellipse cx="276" cy="74" rx="52" ry="11" fill="${SNOW}"/><ellipse cx="276" cy="54" rx="40" ry="9" fill="${SNOW}"/><ellipse cx="420" cy="76" rx="46" ry="11" fill="${SNOW}"/>`+L("M262 232 a22 22 0 1 1 22 22 M284 254 l-10 -8 M284 254 l-10 8",RED,5)+t(320,240,"Rotor",{c:"#ff8a7a",z:20})+t(18,60,"Wind")+L("M66 54 H112 M100 44 L114 54 L100 64",CREAM,3)+t(462,36,"They don't move",{a:"end",z:17})+t(112,278,"The ridge",{a:"middle"}));

const horn=svg("Why the horn goes","Two wings cut across. The top one meets the air at a small angle and the air stays on it. The bottom one is tipped up too far and the air tears off the top.",
 `<g transform="translate(150 96) rotate(6)"><path d="M-80 0 Q-60 -26 0 -22 Q60 -12 90 4 Q20 10 -50 10 Q-78 10 -80 0Z" fill="${SNOW}"/></g>`+L("M20 76 Q90 44 160 62 Q220 78 290 98 M20 118 Q120 128 290 122",PALE,3)+t(462,80,"Flying",{a:"end",z:20})+t(462,102,"air stays on",{a:"end",z:17,c:MUTE})+
 `<g transform="translate(150 226) rotate(24)"><path d="M-80 0 Q-60 -26 0 -22 Q60 -12 90 4 Q20 10 -50 10 Q-78 10 -80 0Z" fill="${SNOW}"/></g>`+L("M10 206 Q50 168 96 166 M10 236 Q80 268 240 282",PALE,3)+L("M112 170 q18 -16 30 2 q-4 18 -18 10 M164 186 q18 -16 32 2 q-4 20 -20 10 M216 206 q18 -14 30 4 q-4 18 -18 10",RED,4)+t(462,216,"Stalled",{a:"end",z:20,c:"#ff8a7a"})+t(462,238,"air tears off",{a:"end",z:17,c:MUTE}));

const papi=[["Too low","rrrr"],["Low","rrrw"],["Right","rrww"],["High","rwww"],["Too high","wwww"]].map(([n,c],i)=>t(150,170+i*32,n,{a:"end",z:17})+[...c].map((q,j)=>`<circle cx="${184+j*34}" cy="${164+i*32}" r="10" fill="${q==="r"?"#ff3b2f":"#fff"}"/>`).join("")).join("");
const runwaylights=svg("Lights on the ground","A runway at night with a row of white lights on each side. Seven clicks brings them up.",
 `<path d="M196 214 L228 92 H252 L284 214Z" fill="#1b262e"/>`+[0,1,2,3,4].map(i=>fl(196+i*7.6,206-i*26,"#fff",5-i*.6)+fl(284-i*7.6,206-i*26,"#fff",5-i*.6)).join("")+t(240,46,"Click seven times in five seconds",{a:"middle",z:20})+t(240,250,"They stay up fifteen minutes",{a:"middle",c:MUTE})+t(240,276,"then it's dark again",{a:"middle",c:MUTE})+
 g(6,`<rect x="0" y="64" width="480" height="256" fill="${NIGHT}"/>`+t(20,114,"The PAPI, beside the runway",{z:20,c:AMB})+papi.replace(/x="150"/g,'x="146"')+t(340,234,"Two and two.",{c:GREEN})),NIGHT);

const junction=svg("Sasha's Caravan","A big square airplane with the wing on top, one engine in the nose, and a cargo pod under its belly.",
 `<rect x="0" y="246" width="480" height="74" fill="${TAR}"/><path d="M0 200 H120 L150 176 H480 V246 H0Z" fill="#8a6a50"/>`+`<g transform="translate(240 190) scale(1.5)"><path d="M-100 -14 L-124 -62 L-102 -64 L-70 -22Z" fill="${SNOW}" stroke="#22303a" stroke-width="2"/><path d="M-106 -12 L-40 -26 H40 L58 -12 L96 -8 Q104 0 94 8 L60 12 H-50Z" fill="${SNOW}" stroke="#22303a" stroke-width="2"/><rect x="-46" y="12" width="96" height="12" rx="5" fill="${SNOW}" stroke="#22303a" stroke-width="2"/><rect x="-16" y="-36" width="70" height="10" rx="5" fill="${SNOW}" stroke="#22303a" stroke-width="2"/><path d="M20 -26 L8 10" stroke="${STEEL}" stroke-width="4"/><path d="M40 -23 L54 -11 H36 V-23Z" fill="#22303a"/><path d="M-104 -4 L96 0" stroke="#3a5a80" stroke-width="5"/><rect x="-132" y="-16" width="36" height="6" rx="3" fill="${SNOW}" stroke="#22303a" stroke-width="1.5"/><path d="M76 10 V28 M-4 22 V30" stroke="${STEEL}" stroke-width="4"/><circle cx="76" cy="31" r="7" fill="#22303a" stroke="${STEEL}" stroke-width="3"/><circle cx="-4" cy="33" r="9" fill="#22303a" stroke="${STEEL}" stroke-width="3"/><ellipse cx="103" cy="-1" rx="3" ry="30" fill="${STEEL}" opacity=".8"/></g>`+t(20,40,"Freight, five nights a week",{z:20})+t(462,296,"Boxes ride down here",{a:"end"})+L("M290 278 L246 226",CREAM,2),"#2f4a5c");

const weddingcake=svg("Class B, from the side","An upside down cake of three layers over Denver. The bottom one touches the ground. Centennial's runway sits under the edge of a higher layer whose floor is 8,000 feet.",
 `<path d="M60 60 H420 V104 H60Z" fill="#3f78b8" opacity=".55" stroke="${PALE}" stroke-width="3"/><path d="M100 104 H380 V156 H100Z" fill="#3f78b8" opacity=".55" stroke="${PALE}" stroke-width="3"/><path d="M180 156 H300 V268 H180Z" fill="#3f78b8" opacity=".55" stroke="${PALE}" stroke-width="3"/><rect x="0" y="268" width="480" height="52" fill="${GRASS}"/>`+t(240,88,"Class B",{a:"middle",z:20})+t(240,216,"Denver's",{a:"middle"})+t(240,238,"big one",{a:"middle"})+L("M316 266 H368",CREAM,6)+t(342,296,"Centennial",{a:"middle"})+L("M342 262 V162",AMB,3,dash(6,6))+t(352,190,"Floor here,",{c:AMB,z:17})+t(352,210,"8,000 feet",{c:AMB,z:17})+t(20,38,"A wedding cake, upside down"),"#24465a");

const leadville=svg("Leadville from above, a sketch","One runway in a wide white valley, running a little west of north. The pattern is on the left side. There are big mountains on both sides.",
 `<path d="M0 0 H70 Q104 90 84 170 Q76 250 104 320 H0Z M480 0 H430 Q400 80 404 170 Q384 250 356 320 H480Z" fill="${ROCK}"/>`+`<g transform="rotate(-20 262 170)"><rect x="250" y="70" width="24" height="200" fill="${TAR}"/>`+L("M262 100 V240",CREAM,2,dash(12,10))+L("M250 60 H172 V288 H250",AMB,3,dash(10,8))+L("M164 170 L172 184 L180 170",AMB,3)+"</g>"+t(320,262,"34",{z:20,c:DARK})+t(214,60,"16",{z:20,c:DARK})+t(12,300,"Sawatch",{z:17,c:MUTE})+t(468,300,"Mosquitoes",{z:17,c:MUTE,a:"end"})+t(288,112,"9,934 feet",{c:DARK,z:20})+t(288,134,"The highest",{c:DARK,z:17}),"#c9d6dd");

const lightgun=svg("The light gun","A control tower with a beam of light coming out of it, and a list. Steady green means cleared to land. Steady red means keep circling. Flashing red means don't land here.",
 `<path d="M40 300 L52 150 H96 L108 300Z" fill="${TAR}"/><path d="M28 108 H120 L108 150 H40Z" fill="#8dbcd4" stroke="${STEEL}" stroke-width="3"/><rect x="22" y="96" width="104" height="12" fill="${STEEL}"/><path d="M118 124 L300 40 L300 84Z" fill="#39d47a" opacity=".4"/>`+cessna(384,62,.5,SNOW,"#7a2e3a",{gear:1,r:0}).replace("scale(0.5)","scale(-.5 .5)")+
 dot(166,170,"#39d47a",10)+t(188,176,"Steady green: land")+dot(166,206,"#ff3b2f",10)+t(188,212,"Steady red: keep circling")+dot(166,242,"#ff3b2f",10)+L("M150 242 h-8 M182 242 h8 M166 226 v-6 M166 258 v6","#ff3b2f",3)+t(200,248,"Flashing red: not here")+t(162,294,"That's if you're in the air.",{c:MUTE,z:17}),NIGHT);

const card=svg("My card","An index card taped over a switch. It says wind ten, gusts five over, crosswind six, under six hours of sleep is a factor, and two factors, go home.",
 `<rect width="480" height="320" fill="#2c3a44"/><g transform="rotate(-2 240 160)"><rect x="82" y="44" width="316" height="230" fill="${CREAM}" stroke="#a9a08c" stroke-width="3"/><rect x="200" y="28" width="80" height="30" fill="${STEEL}" opacity=".85"/>`+t(110,96,"WIND 10",{c:DARK,z:22})+t(110,128,"GUSTS 5 OVER",{c:DARK,z:22})+t(110,160,"CROSSWIND 6",{c:DARK,z:22})+t(110,190,"UNDER 6 HOURS SLEEP",{c:DARK,z:20})+t(110,212,"IS A FACTOR",{c:DARK,z:20})+L("M106 224 H374","#a9a08c",2)+t(110,254,"TWO FACTORS, GO HOME",{c:"#a8412f",z:20})+"</g>");

const pc12=svg("The PC-12","A white airplane with a low wing, one engine in the nose and a tall tail with a flat top.",
 `<rect x="0" y="244" width="480" height="76" fill="#8a7d66"/>`+peaks(196,"#2b4454",.7).replace("V320","V244").replace("H0Z","H0Z")+turbo(236,190,1.4,SNOW,"#9fb4c2",false)+t(462,40,"One engine",{a:"end"})+L("M414 50 L410 158",CREAM,2)+t(20,40,"Flat top on the tail")+L("M58 48 L66 92",CREAM,2)+t(240,298,"No lights, no radio call",{a:"middle"}));

const club182=svg("The club's 182","A bigger airplane than Biscuit with the wing on top and a cowl that's longer. A small Biscuit stands behind it for size.",
 peaks(190,"#2b4454",.7)+`<rect x="0" y="240" width="480" height="80" fill="${SNOW}"/>`+cessna(262,194,1.62,"#f3f1ec","#3a5a80")+cessna(72,206,.6,"#f3f1ec","#7a2e3a")+t(20,40,"Seventy more horsepower",{z:20})+t(462,296,"Two Six Four Quebec",{a:"end",c:"#3a5a80",z:20})+t(66,256,"Biscuit",{a:"middle",c:DARK,z:17}));

const astar=svg("The white helicopter","A small white helicopter with a blue stripe down its tail, standing on skids.",
 peaks(200,"#2b4454",.8)+`<rect x="0" y="246" width="480" height="74" fill="${TAR}"/>`+heli(240,184,1.5)+t(20,40,"One engine. Skids, no wheels.",{})+t(20,296,"Blue stripe")+L("M76 276 L132 178",CREAM,2));

const plateau=svg("The plateau, from the side","High flat ground like a table, with a river valley on its left and Eagle's valley on its right. A line shows the rim. A small gravel strip sits on top.",
 `<path d="M0 320 V262 L70 266 L120 150 H320 L372 236 L480 246 V320Z" fill="${GRASS}"/><path d="M120 150 H320 L330 166 H114Z" fill="${SNOW}"/>`+L("M176 148 H216","#8a7d66",7)+t(196,134,"The strip",{a:"middle"})+t(220,206,"Ten and eleven",{a:"middle"})+t(220,228,"thousand feet",{a:"middle"})+t(14,292,"White River")+t(392,276,"Eagle")+L("M120 66 H336",AMB,3,dash())+t(228,52,"Two thousand feet over it",{a:"middle",c:AMB}),"#24465a");

const redbag=svg("The red bag","A red duffel, open. Around it are a sleeping bag, a stove, a shovel, a mirror and a first aid kit.",
 `<rect x="120" y="150" width="240" height="106" rx="26" fill="#a8412f" stroke="${CREAM}" stroke-width="3"/>`+L("M176 150 Q240 92 304 150",CREAM,6)+t(240,214,"38 pounds",{a:"middle",z:24})+`<rect x="24" y="66" width="76" height="34" rx="17" fill="#3a5a80"/>`+t(62,124,"Sleeping bag",{a:"middle",z:17})+`<rect x="196" y="40" width="30" height="34" fill="${STEEL}"/><path d="M190 40 H232" stroke="${AMB}" stroke-width="6"/>`+t(212,26,"Stove",{a:"middle",z:17})+`<circle cx="388" cy="70" r="20" fill="${PALE}" stroke="${CREAM}" stroke-width="3"/>`+t(388,112,"Mirror",{a:"middle",z:17})+L("M56 200 V262",AMB,6)+`<path d="M40 176 h32 v28 l-16 12 l-16 -12z" fill="${STEEL}"/>`+t(56,288,"Shovel",{a:"middle",z:17})+`<rect x="396" y="188" width="54" height="40" rx="4" fill="${CREAM}"/>`+L("M423 196 V220 M411 208 H435",RED,7)+t(424,254,"First aid",{a:"middle",z:17})+t(240,298,"It rides on every flight up there",{a:"middle",c:MUTE,z:17}));

const canyon=svg("The canyon, from above","A narrow canyon with rock on both sides, running north from the plateau. The airplane is near its south end, on a slope. A creek runs north to a river, and a trail goes west.",
 `<rect width="480" height="320" fill="${SNOW}"/><path d="M160 320 Q170 240 206 190 Q220 140 212 96 H258 Q262 150 254 196 Q236 250 232 320Z" fill="#b9c8d2"/>`+L("M160 316 Q170 240 206 190 Q220 140 212 98 M232 316 Q236 250 254 196 Q262 150 258 98","#46515a",12)+L("M200 316 Q206 240 230 192 Q242 140 236 92",WATER,4)+L("M0 78 Q120 60 236 86 Q360 104 480 70",WATER,8)+t(330,68,"South Fork",{c:"#2b6076"})+
 `<g transform="translate(192 272) rotate(-60) scale(.34)"><path d="M-84 -6 H70 V8 H-84Z M-20 -80 H18 V80 H-20Z M-90 -28 H-70 V28 H-90Z" fill="#a8412f"/></g>`+t(146,280,"The 182",{a:"end",c:"#a8412f"})+t(286,240,"Rock",{c:DARK})+t(150,190,"Rock",{c:DARK,a:"end"})+t(462,302,"The plateau",{a:"end",c:DARK})+L("M440 214 V172 M432 182 L440 170 L448 182",DARK,3)+t(434,236,"N",{c:DARK})+
 g(9,L("M230 116 Q150 110 90 122 Q40 128 8 118",AMB,5,dash(4,9))+t(66,146,"How I went",{c:"#8a6414",z:17})));

const elt=svg("The ELT","A cut open airplane tail with an orange box inside it. A wire runs up to a small antenna on top.",
 `<path d="M20 214 L110 130 H330 L372 34 H424 L420 214 Q240 262 20 250Z" fill="${SNOW}" stroke="${STEEL}" stroke-width="4"/><path d="M190 146 H330 V224 H190Z" fill="${NIGHT}" stroke="${STEEL}" stroke-width="3"/><rect x="214" y="172" width="86" height="40" rx="4" fill="#e07a2c"/>`+t(257,199,"ELT",{a:"middle",z:20,c:DARK})+L("M240 172 Q236 140 236 118",STEEL,3)+L("M236 128 V76",STEEL,5)+t(222,86,"Antenna",{a:"end"})+t(20,290,"In the tail, where the least gets crushed")+t(396,112,"Tail",{a:"middle",c:DARK})+
 g(9,L("M216 108 L256 140 M256 108 L216 140",RED,6)+t(462,30,"Hers tore off",{a:"end",c:"#ff8a7a",z:17})));

const dolly=svg("Dolly and her strip","A tired cream airplane with a brown stripe, on a dirt strip in the sage with small lights along both sides. There's a pole barn behind.",
 `<path d="M0 150 L60 120 L150 128 L230 104 L340 124 L480 100 V210 H0Z" fill="#8a5a44"/><rect x="0" y="196" width="480" height="124" fill="#8a8a62"/><path d="M120 320 L214 200 H266 L400 320Z" fill="#b08d62"/><path d="M344 196 V152 L396 132 L448 152 V196Z" fill="#6b5440"/><rect x="364" y="162" width="64" height="34" fill="${NIGHT}"/>`+[0,1,2,3].map(i=>dot(206-i*24,212+i*30,CREAM,4+i)+dot(274+i*36,212+i*30,CREAM,4+i)).join("")+cessna(186,218,.95,"#e8dcb8","#6b4a2c")+t(20,40,"Forty feet wide",{z:20})+t(462,40,"The barn",{a:"end"})+L("M424 48 L400 128",CREAM,2),"#c98a5c");

const virga=svg("Rain that doesn't land","A flat bottomed cloud with gray streaks hanging under it that stop halfway down. Cold air falls out of it, hits the desert and spreads in a ring of dust.",
 `<path d="M110 92 Q90 60 130 52 Q146 18 196 30 Q236 6 276 32 Q322 22 334 56 Q368 64 352 92Z" fill="${SNOW}"/>`+L("M160 98 L148 164 M196 98 L186 180 M232 98 L224 172 M268 98 L260 182 M304 98 L296 160",MUTE,4,dash(14,7))+`<rect x="0" y="262" width="480" height="58" fill="#a8694a"/>`+L("M224 190 V244 M212 232 L224 246 L236 232",RED,6)+t(372,130,"Stops here")+L("M368 126 L300 146",CREAM,2)+t(20,212,"Cold air",{c:"#ffb3a8"})+t(20,232,"keeps falling",{c:"#ffb3a8"})+
 `<ellipse cx="224" cy="264" rx="150" ry="15" fill="none" stroke="#e8c9a0" stroke-width="9" opacity=".9"/>`+t(462,304,"A ring of dust",{a:"end"}),"#3f7392");

const meadow=svg("The ranch meadow, from the side","A long hay meadow that slopes uphill to the right. A creek crosses near the far end. Past the creek the ground climbs into aspen.",
 `<path d="M0 262 L300 226 L326 238 L350 222 L480 120 V320 H0Z" fill="#a99a5c"/><path d="M308 230 L326 240 L344 226Z" fill="${WATER}"/>`+[360,384,408,432,456].map((x,i)=>L(`M${x} ${216-i*19} v-46`,SNOW,4)+`<circle cx="${x}" cy="${164-i*19}" r="17" fill="#6f9a5a"/>`).join("")+L("M24 256 V240 M40 254 V238 M16 246 L48 242",CREAM,3)+t(20,222,"Near fence",{z:17})+t(150,282,"4,500 feet of hay",{a:"middle",c:DARK,z:20})+t(324,292,"Creek",{a:"middle",c:DARK})+L("M326 276 V244",DARK,2)+t(20,40,"8,600 feet up",{z:20})+t(20,64,"You land uphill",{z:17,c:MUTE})+t(330,60,"Aspen")+L("M384 66 L428 92",CREAM,2),"#3a6379");

const E=(id,title,kicker,aliases,pic,what,levels,more={})=>({id,title,kicker,bg:"linear-gradient(135deg,#24465a,#0c161e)",aliases,svg:pic,what,levels:levels.map(([from,text])=>({from,text})),...more});

(window.HALCYON_GUIDE=window.HALCYON_GUIDE||{}).pilot=[
E("hourglass","The Hourglass","Bellows ski area",["Hourglass"],hourglass,
 "A bowl at Bellows, wide at the top, then tight, then wide. I'd been reading it for ten winters. Bellows is made up. Avalanches aren't. In a Swiss study of 422 buried skiers about nine in ten were alive if somebody got to them inside fifteen minutes. By thirty five it was three in ten. That's why we all wear beacons, and why your friend digs, because nobody else is close enough.",
 [[1,"I told them to rope it, and they did. A guest ducked the rope and it went at 11:20. I had her breathing in nine minutes."],
  [2,"Tavo dug me out of the same slope in February 2025. Seven minutes. He's never going to let me beat it quietly."],
  [5,"It ran wall to wall on a Thursday night in February. There'd been a pickup in the lot all day, and a snowshoe track that went up and didn't come out."],
  [6,"It was Nestor. The deputy asked the whole line if anybody knew him, and I didn't say a word."]]),
E("haines","Haines","Where I fell",["Haines"],haines,
 "A town of about sixteen hundred people up in the Alaska Panhandle, with the kind of mountains behind it that skiers save up for. You get to the top by helicopter. The ribs of snow are called spines, and you ski down the side of one like it's the roof of a church. A good run's over in about a minute.",
 [[1,"Last March I tumbled eight hundred feet there. It cost me a knee, and it cost my sister a hundred and ninety six thousand dollars. She pays it fourteen thousand at a time, on the first of the month."]]),
E("map","The map","What's west of what",["Vail Pass","Gore Range","the Gore","Glenwood Springs","Sawatch","Mosquito Range","Mosquitoes","Tenmile","I-70"],map,
 "Follow the interstate and you can't get very lost. Rifle, Glenwood Springs, Eagle, Vail, and then it climbs over the top and drops down to Denver. The mountains run across it like walls. A small airplane can get over most of them on a good day, but it can't get over them in a hurry, so you plan around the low spots. All the towns here are real. My drawing isn't good enough to fly on.",
 [[1,"I live in Vail, in a condo that belongs to my ski sponsor. The airport's down the valley at Eagle."],
  [3,"Over the ridge from Leadville there's South Park. High, flat, windy, and hardly anybody lives there. That's where the lake is."],
  [4,"Denver's on the far side of all of it. Sasha's end of the map is out west, where it goes to desert."],
  [7,"North of the interstate, between Rifle and the White River, there's the plateau."]]),
E("eagle","Eagle","The airport, KEGE",["KEGE","Eagle Tower","Eagle's"],eagle,
 "One runway, nine thousand feet of it, down in a valley with rock on all sides. The field is 6,547 feet up. It has a real control tower, open from seven in the morning to seven at night, and while it's open there's a block of Class D air around the place that you don't fly into until you've talked to them. In real life the airport's own notes ask you to turn left early off runway two five, because of the high ground. They also say that if you don't know the place you're better off not coming at night. A pilot I know calls it a hole with rocks in it.",
 [[1,"The flying club's on the north side. The big new hangar on the south side is Summit Air."],
  [2,"After seven the tower's empty, and anybody with a radio can turn on the runway lights. I've seen who does."]]),
E("hangarsix","Hangar Six","The flying club",["Hangar Six"],hangarsix,
 "The Eagle Valley Flying Club. It's a counter and three chairs, and a whiteboard with the tail numbers on it. A club is how most people can afford to fly, in real life too. A lot of people share a few airplanes, you pay by the hour, and there's a sign out sheet so somebody knows where you went and when to start worrying.",
 [[1,"The three o'clock on a Friday in December is the lesson nobody wants. My sister heard about it from a guy at a premiere, and I took it."],
  [2,"Marisol fixes everything in here and eats almonds while she does it. Abby teaches. Neither one of them lets you skip a line on the checklist."],
  [5,"There's a rate sheet taped to the counter. I don't pay it anymore. Somebody else does."]]),
E("biscuit","Biscuit","N4791E, a Cessna 172",["Biscuit","N4791E"],biscuit,
 "The club's trainer. She's a 1978 Cessna 172 with four seats, a maroon stripe, and silver tape holding the top of the dash together. A hundred and sixty horsepower. She'll do about a hundred and twenty miles an hour if nobody's leaning on her. In real life they've built more than forty four thousand 172s, and chances are your instructor learned in one, and so did theirs.",
 [[1,"There's a second latch at the top of the door. Skip it and the door pops open just when you leave the ground."],
  [2,"The fuel selector sticks. You lift it, then twist it. I say that out loud now."],
  [7,"It popped on my last solo takeoff. Abby had shut it from outside, and nobody'd set the top latch. It's very loud."],
  [8,"She was in the hangar with her cover on the day it happened. We'd taken the other one."]]),
E("panel","The six dials","What I look at",["altimeter","attitude indicator","airspeed indicator","vertical speed"],panel,
 "Speed, a little airplane, and height along the top. Turn, heading, and up and down along the bottom. Every trainer had them in that order for so long that people call it the six pack, and new airplanes put the same six on a screen. Three of them work off plain air pressure. The other three spin.",
 [[1,"On a clear day you look outside and just check them. Nine tenths out the window. I couldn't stop staring at them the first time."],
  [4,"At night there's no outside. The little airplane's the only horizon you've got, and it doesn't care what your stomach says."],
  [9,"I lined us up with a wall that wasn't level. The little airplane said sixty degrees. I was looking at the wall."]]),
E("pattern","The pattern","The way in",["traffic pattern","left downwind","right downwind","my downwind","on downwind"],pattern,
 "It's how everybody gets back down without hitting anybody. A box around the runway about a thousand feet up. You fly past it with the wind behind you, turn twice, and you're lined up. The turns are to the left unless the airport says different. Going around means you didn't like it, so you put the power back in and go fly the box again. It's free.",
 [[1,"From the ground it looks like airplanes being polite. From inside, there's always something you should've done already."],
  [7,"I've flown it at Leadville with nobody in the other seat. I talked the whole way around anyway."]]),
E("carbice","Carb ice","Why there's a knob for it",["carb ice","carb heat","carburetor"],carbice,
 "The carburetor is where air and fuel mix on the way into the engine. The fuel boils off in there, and that makes the inside a lot colder than the day outside. If the air's wet, ice grows on the little flap and the engine chokes. It can happen on a nice day in summer. Carb heat is a knob that sends warm air through instead, and pulling it is one of the first things you do if the engine sags.",
 [[1,"She pulled the knob first, then the power. I figured it was a heater for us."],
  [3,"It gets rougher right after you pull it, because the ice is melting and the engine has to swallow it. You leave it on."]]),
E("logbook","My logbook","Who says I can",["logbook"],logbook,
 "Twelve dollars at the club counter. Every flight goes in it with the date, the airplane, where you went and how long. An instructor signs the lessons, and a student can't fly alone anywhere without their name in it. In real life the examiner reads it at the end, line by line, so you want it to be true.",
 [[1,"First line, December 11. 0.8 hours. A small square signature."],
  [4,"There's another one now. Gage Voss keeps it. It says I flew to Leadville and Buena Vista at night. I didn't land at either one, and it's an hour short."],
  [7,"She found it in my bag. She left her hair tie on the page."],
  [10,"Sasha made me add up every column out loud, with a pencil. Page six was wrong. That one was only tired."]]),
E("kingair","The King Air","Summit Air's",["King Air"],kingair,
 "Two engines, seats for about nine, and this one's got a gold stripe. Big ones like Summit's can weigh fifteen thousand pounds on takeoff. The engines are turbines, so they whistle, and the propellers can turn their blades around and push backward, which is how it stops. In real life they're air ambulances and company airplanes. They'll get into some short, rough places. I don't think anybody at the factory had a frozen lake in mind.",
 [[2,"It came in after the tower closed with its lights off until the last second. Up in the wheel wells there was ice, in layers, like a lake."],
  [3,"I know which lake. I drilled the holes and I told it where to land."],
  [6,"Cross Creek nearly ate it. I was the one who said good to land."]]),
E("transponder","The transponder","The box that says who you are",["transponder","ADS-B"],transponder,
 "Radar only sees a dot. The transponder is a radio that answers when the radar asks, with four numbers and how high you are. 1200 means nobody's given you a number, you're just out flying. ADS-B is its newer cousin, and that one tells everybody where it is about once a second without being asked. You need both to go near a big airport or up high. The rule people get wrong is the other one. If it's in the airplane and it works, it stays on.",
 [[3,"Biscuit's ADS-B quit in the cold. Abby put us down low where it isn't required, and she still left the transponder on."],
  [4,"Gage says nobody needs one below twenty five hundred feet over the lakes. It's nearly true. I liked it a lot better than the whole rule."],
  [8,"I turned ours off over Eagle, with one click, while she was looking at the mountains. It's still on STBY down there."],
  [10,"They print it out for you. A line of dots climbing out of Eagle, and then there aren't any more dots."]]),
E("densityalt","Density altitude","How high the airplane thinks it is",["density altitude"],densityalt,
 "Warm air's thin, and so is high air. An airplane can't read a sign, so it only knows how thick the air is. At Leadville, 9,934 feet up, a seventy degree afternoon feels to the airplane like thirteen thousand feet. The wing makes less lift, the engine makes less power, and the propeller has less to bite. You use more runway and you climb like you're towing something. It's why mountain pilots fly early.",
 [[2,"Abby says this is why July is a different airport."],
  [3,"Cold runs it the other way. In January the ice at Elkhorn is 8,800 feet up, and an airplane thinks it's at about 7,300."],
  [7,"The day I soloed it was five Celsius at Leadville, about forty Fahrenheit, and it still came out near eleven thousand. You could feel Biscuit being lazy about it."],
  [12,"Biscuit's takeoff and landing charts stop at eight thousand feet. After that you're off the page."]]),
E("graycessna","The gray 172","It isn't on the schedule",["gray 172","gray airplane"],graycessna,
 "Same kind of airplane as Biscuit, two years older, with a bigger engine and paint the color of a parking garage. It belongs to Gage Voss. You could stand next to it and not remember it after. That's what the paint's for.",
 [[3,"Behind the seats there's a duffel I haven't asked about, and the hard case with the ice drill."],
  [4,"There's a switch under the panel on Voss's side, by his right knee, and it isn't on any checklist. It turns off every light on the outside, and the transponder with them. I flew it like that, from the left seat."],
  [6,"Marisol found the switch and took it out. She wrote it up in the book, with where it was and what it did. Then she kept it."]]),
E("lakes","The lakes","Elkhorn and Cross Creek",["Elkhorn Reservoir","Elkhorn","Cross Creek"],lakes,
 "Elkhorn's a reservoir in South Park at 8,800 feet, a mile and a half long, and the wind keeps it scraped down to bare black ice. Both lakes are made up. South Park isn't, and it's that windy. In real life people do land on frozen lakes, in the daytime, with the owner's say so and somebody who's measured the ice. Clear black ice is the strong kind. White ice is about half as good. Gray means there's water in it, and you go home.",
 [[3,"My job was the ice. I drilled it and paced it and lit the flares. If they aren't on the ice by the red one they power up and try again."],
  [6,"Cross Creek was the last one. It had snow all over it and water under the snow, and it was nothing like Elkhorn. A duffel split, and blue pills bounced all over it like hail. Dex died of one just like them."]]),
E("navlights","Position lights","Red, green, white",["position lights","position light"],navlights,
 "Red on the left wingtip and green on the right, with a white one on the tail. They have to be on from sunset to sunrise, anywhere. They aren't there to help you see. Another pilot looks at the colors and knows which way you're going. If it's a red and a green with no white, it's coming at you.",
 [[3,"Abby has me knock on every one of them with a knuckle on the walk around. If it flickers, that's the socket."],
  [4,"In the gray airplane we took off from Eagle with none. From the ground there'd have been nothing to see."],
  [10,"Dolly's left one quits when it feels like it. Sasha has a coffee can of bulbs."]]),
E("wave","Mountain wave","Clouds that stand still",["mountain wave","lenticulars"],wave,
 "Wind hits a ridge, goes up and over, and then it keeps on bouncing for miles, like a creek past a rock. At the top of each bounce you can get a smooth cloud shaped like a lens, and it just sits there while the wind blows through it. It's the prettiest thing in the sky. Down under it the air can be tumbling hard enough to break an airplane. If one of those clouds is parked over your ridge, go somewhere else.",
 [[3,"I've looked at those clouds off chairlifts my whole life and thought they were pretty. They are."],
  [4,"You don't have to be under the clouds, either. One came off the Flat Tops with nothing in the sky to show for it, and we dropped like somebody had cut a rope."],
  [8,"There was a smooth white cap on the plateau at 9:22. Abby saw it when I did. We were turned for home in a minute."]]),
E("horn","The horn","A stall, and the noise before it",["stall horn","kazoo"],horn,
 "There's a slot in the left wing that starts to moan when the wing's tipped up too far for the air to stay on it. That's all a stall is. It isn't the engine. It can happen at any speed, and in a steep turn it comes a lot sooner. To fix it you push the nose down, which is the last thing you want to do close to the ground.",
 [[3,"Abby calls it the kazoo. She has me fly along right at the edge of it so I'll know it when I hear it."],
  [8,"I heard it for a long time in the canyon. I pulled. I knew better, and I still pulled."]]),
E("runwaylights","Lights on the ground","Click for a runway",["runway lights","PAPI"],runwaylights,
 "A lot of airports leave the lights off when the tower goes home. You tune the right frequency and click your microphone, seven times inside five seconds for all the way bright, and there's a runway where it was black. In real life they give you fifteen minutes and then they go out on you, so people click again on the way in.",
 [[3,"Anybody can do it. The lights at Eagle don't know who's asking."],
  [6,"The PAPI's the other set, off to the side. White's high and red's low. Most runways have four lamps in a row and Leadville has two. You want half and half."],
  [10,"Sasha's listen on 122.9. You click, and there's two rows of white in the sage."]]),
E("junction","Grand Junction","Sasha's end of the map",["Grand Junction","Caravan"],junction,
 "The big town out west, down at about 4,860 feet where the snow quits and the desert starts. It has a tower, and a main runway a bit over nine thousand feet long. A Caravan's what flies a lot of small freight, in real life too. One turbine engine, a wing on top, and a square body you can fill with boxes. You've probably had a package that rode in one.",
 [[4,"Sasha Lennox flies one out of here five nights a week for Basalt Air Freight. She shared an apartment with Abby once. She has pictures of me I didn't know about."],
  [9,"Abby gave me to her before she died. You start with her May third, she said. She's mean."]]),
E("weddingcake","Under Denver's shelf","Centennial and Class B",["Class B","Centennial"],weddingcake,
 "Around the busiest airports there's air you can't enter until a controller says the word cleared to you. From the side it's an upside down wedding cake, small at the bottom and wide at the top. Centennial's a smaller airport south of Denver, tucked in under one of the layers. The floor of it is 8,000 feet above the sea. The runways are at 5,885, so you've got about twenty one hundred feet to be in and that's all.",
 [[5,"On the chart it's a blue 80 printed right over the airport. Coming down out of the mountains, you're way up above it. I put us in it, for about thirty seconds, with nobody having said the word."]]),
E("leadville","Leadville","KLXV, the highest one",["Leadville"],leadville,
 "9,934 feet. It's the highest airport in North America, and in real life they'll give you a certificate just for landing there. One runway, no tower, and fourteeners on both sides. Biscuit loses about a third of her engine up here before she even starts to roll.",
 [[4,"Tavo and Luz are getting married in town on June nineteenth. I'm supposed to fly them out."],
  [6,"The pattern's on the left for runway three four, at 10,930. I've got it written on my kneeboard."],
  [7,"March 23. Three laps by myself. They cut the back off my shirt at the bar and wrote the date on it, and it's on the wall."]]),
E("lightgun","The light gun","When the radio's dead",["light gun","light guns"],lightgun,
 "Every control tower has one. It's a spotlight they can aim at one airplane, and it'll do green, red or white. If your radio's quit you set the transponder to 7600 and stay outside their airspace, or above it, till you can see which way everybody's going. Then you join the pattern, keep the tower in sight and watch for a light. Steady green in the air means you're cleared to land. In daylight you rock your wings so they know you got it. At night you blink your landing light.",
 [[5,"We got ours at Centennial in the snow, with a dead radio. It was red for a whole lap. I've never watched a window that hard."]]),
E("card","My card","My own rules",["my card","mag switch"],card,
 "The FAA has weather limits, and they're written for everybody. This is mine. I wrote it on the ground, at a table in Hangar Six, so I wouldn't have to be smart on a bad day. A lot of real pilots keep one. You start tight, and you only loosen it on purpose, with some hours behind you, and never on the ramp.",
 [[6,"It's taped over Biscuit's mag switch. You have to move it to start the engine."],
  [7,"The first solo was going to be a Monday. I'd had two hours of sleep, and that was only the first factor. We flew it Tuesday."]]),
E("pc12","The PC-12","The white one",["PC-12"],pc12,
 "Swiss, one turbine engine, nine seats if you want them, and a cargo door in the back you can drive a pallet through. It's fast, and it'll land on dirt. In real life they're air ambulances, and the Royal Flying Doctors in Australia use a lot of them. People buy them because they can go places a jet can't.",
 [[7,"It went across in front of me at Leadville with no beacon and no call. I read the number off the tail and said it twice."],
  [8,"It was on the gravel with a truck and a fuel drum. Abby took eleven pictures. Somebody down there had a phone up, taking ours."]]),
E("club182","The club's 182","Two Six Four Quebec",["182","Two Six Four Quebec"],club182,
 "Biscuit's big sister. It has the same high wing and two hundred and thirty horsepower, and a propeller that changes its bite, so there's a blue knob in here that Biscuit doesn't have. The FAA calls anything over two hundred horsepower a high performance airplane, and you need an extra sign off for it. It climbs like it means it.",
 [[7,"This is what Abby flies when she's flying for herself. It lives at the back of the hangar under a cover."],
  [8,"I asked her to take me. I picked the airplane, she picked the day, and I picked the way home."]]),
E("astar","The white helicopter","Summit Air's AStar",["AStar","white helicopter"],astar,
 "An AStar. Small, one engine, stands on skids. They're the pickup trucks of the mountains, and in real life they do ski guiding and rescues and power lines. In 2005 a test pilot set one down on top of Everest. I've been riding up hills in helicopters for ten years.",
 [[7,"Rourke washes it by hand most mornings. White, with a blue stripe down the tail."],
  [9,"It came looking for us. I ran out waving a mirror before I saw the stripe."]]),
E("plateau","The plateau","The Flat Tops",["White River Plateau","Flat Tops"],plateau,
 "North of the interstate the ground goes up like a table and stays there at ten and eleven thousand feet. The edge is black rock. A lot of it's the Flat Tops Wilderness, which is real, about two hundred and thirty five thousand acres, and you can't land there. Pilots are also asked to stay two thousand feet above it. That part isn't quite a rule. Abby treats it like one.",
 [[7,"The strip on the back side's not on a chart. Three Wednesdays running I watched the white airplane drop off my phone right over it."],
  [8,"The wilderness line runs along the rim, and past the north end the ground falls away. I took it for low ground."],
  [12,"There's a ranch on the north slope with a hay meadow. That's where I said I'd take him."]]),
E("redbag","The red bag","Thirty eight pounds",["survival bag"],redbag,
 "A sleeping bag and a bivy, a stove and fuel, a shovel, water, food, first aid, and a mirror for signaling. It weighs thirty eight pounds and you feel every one of them in the climb. You take it anyway. In real life nobody checks whether you've got one. If you fly over snow, ask yourself how you'd do down there tonight in what you've got on.",
 [[7,"Abby won't cross the plateau without it."],
  [9,"It came through without a scratch. The stove melted the snow we drank. I took the sleeping bag and left her jacket on her."]]),
E("canyon","The canyon","April 14, 9:58",["it was the canyon","the canyon bent","the canyon wall","canyon walls","still the canyon","this canyon","since the canyon","for one breath the canyon","down the canyon"],canyon,
 "It's a side canyon off the north end of the rim, steep on both sides. The creek in the bottom runs north, down to the South Fork of the White River. This one's made up. The reason people get killed in them isn't. Fly up one and the ground can come up faster than you can climb, and then it's too narrow to turn around in. Going in from the high end is better, but it won't save you if the air's sinking. You stay to one side, you keep room to turn around the whole way, and if the wind's blowing over the rim or you can't be sure of the room, you don't go in.",
 [[8,"We went in with the wind behind us and four hands on the controls. She put it into the slope going uphill, as slow as it would fly. That's why we were both still breathing."],
  [9,"Abby died there on Thursday, a little before noon. I followed the water out. It took me till Saturday."]]),
E("elt","The ELT","The box in the tail",["ELT"],elt,
 "Every airplane like ours has one. If you hit hard enough it switches itself on and starts sending. It lives in the tail because that's the end that usually comes through. The mechanic checks it once a year, and the battery gets changed on a date that's written on the outside. If you fly, find out what kind yours is and where they put it. It takes a minute.",
 [[8,"I hung there in my belt and I thought, it'll be talking."],
  [9,"Hers was the old kind. It sends on 121.5, and no satellite's listened to that since 2009. The antenna had torn off too. We rigged a wire. Nobody was close enough to hear."],
  [12,"The club put a new one in every airplane in May. They're the 406 kind, and satellites hear those. Nobody said why they'd done it."]]),
E("dolly","Dolly","Sasha's Cessna and her strip",["Dolly","Dolly's"],dolly,
 "A tired cream colored Cessna with a brown stripe and a cassette deck that won't give the tape back. She lives in a pole barn near Fruita, beside a dirt strip with little solar lights down both sides. A narrow runway plays a trick on you. It looks far away, so you think you're high, and you come in low. In real life that's in the FAA's list of things your eyes get wrong at night, and the fix is to believe the altimeter.",
 [[9,"I met her on a Sunday. There's a canal just short of the runway, with a power line on the far bank. You don't get low over there."],
  [10,"The strip's forty feet wide. Biscuit's is a hundred and fifty."],
  [11,"She's got a star in her windshield now, low on the right. I did that in Utah."]]),
E("virga","Rain that doesn't land","And the ring of dust",["virga","microburst"],virga,
 "In dry country you'll see gray streaks hanging under a cloud that stop halfway down. That's virga. It's rain that dried up before it got to you. It cools the air when it does that, and cold air's heavy, so it drops. When it hits it spreads out in every direction. If nothing wet reaches the ground, a ring of blowing dust might be all you ever see of it. It gives you a headwind first, and that feels great. Then it takes it all back.",
 [[11,"I was out over the San Rafael Swell in Utah, by myself, in May. I turned away the second I saw the ring and it still got me. The horn quit at eleven hundred feet over the rocks."]]),
E("meadow","The ranch meadow","Forty five hundred feet of hay",["the meadow","ranch meadow"],meadow,
 "8,600 feet up on the north side of the plateau. Somebody's cut the hay. It tilts, so you land going uphill and leave going down, unless there's too much wind to do it that way. At the top end there's a creek, and then aspen that keep climbing with the hill. In real life mountain pilots do the math on a place like that before they go, getting in and getting out, and if either one doesn't work they don't go.",
 [[12,"I don't land on numbers I haven't run. I asked him for the length, and he told me. Where it was, he wrote on a sticky note."]])
];
})();
