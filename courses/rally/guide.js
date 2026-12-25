// Caution Three (AFOQT) World guide (2026-12-25): the places, the cars, the people who aren't on the People tab, and some of the exam's words, in Noa's voice.
// engine.js (renderFieldGuide, fgSheet, fgLink) reads window.HALCYON_GUIDE[course id]; courses/pilot/guide.js is the pattern for this one.
// Load it with guide:"guide.js" on the rally entry. Each picture entry: id, title, kicker, bg, aliases (whole words, case blind), svg, what, levels [{from, text}].
// A word entry is kind:"term" with no svg: what it means, then its level under "On the exam". The vocabulary words have no aliases on purpose. A link on the
// word would answer the question on the page, so they're only in the list, and only from the chapter after the one that asks.
// Spoilers: a level shows as soon as its chapter is OPENED. So a level from chapter N says only what's happened by the end of N-1, or on N's opening page, or
// something with no surprise in it. Chapter 12's own ending is never told here.
// Safety: nothing here may read like a way to find, test or cross dangerous ground. The Table's entry says to stop, stay, shout and call for help, and that's all.
// Canon is full/ch*.js only; never copy bible text here. Erfoud and Zagora are real. The race, the plateau and all of Azalai are made up.
// Pictures: drawn in code, 480 by 320, labels 17 and up. No ids, no <style>, no fonts or images from outside. Copy rules: plain words, contractions, no dashes.
(function(){
const at=from=>from?` data-from="${from}"`:"";
const INK="#2a2420",CREAM="#fbf1dc",SAND="#d9a066",DUNE="#c07a3e",RUST="#8d4a2b",SKY="#8fc1dd",NIGHT="#141d2b",ROCK="#6d5648",STEEL="#c9ccd1",RED="#c9422f",GREEN="#58b27a",YEL="#e9c34a",WHITE="#f7f4ec",TAR="#4a4a4e",WATER="#3f86b5";
const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||18}" font-weight="700" fill="${o.c||INK}" text-anchor="${o.a||"start"}"${at(o.from)}>${s}</text>`;
const L=(d,c=INK,w=3,x="")=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const F=(d,c,x="")=>`<path d="${d}" fill="${c}" ${x}/>`;
const R=(x,y,w,h,c,o="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${o}/>`;
const O=(x,y,r,c,o="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${o}/>`;
const g=(from,s)=>`<g data-from="${from}">${s}</g>`;
const svg=(title,desc,body,bg=CREAM)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img"><title>${title}</title><desc>${desc}</desc><rect width="480" height="320" fill="${bg}"/><g font-family="Arial,Helvetica,sans-serif">${body}</g></svg>`;
const S=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`,mid={a:"middle"};
const ground=(y,c=SAND)=>R(0,y,480,320-y,c);
const dunes=(y,c)=>F(`M0 ${y} Q90 ${y-60} 190 ${y-6} Q290 ${y-70} 480 ${y-20} V320 H0Z`,c);
// a rally car from the side, nose to the right
const car=(x,y,k,c,o={})=>`<g transform="translate(${x} ${y}) rotate(${o.r||0}) scale(${k})">${F("M-112 6 L-108 -22 L-70 -30 L-46 -62 H26 L56 -30 L104 -22 L112 6Z",c,S)}${F("M-58 -32 L-40 -54 H-12 V-32Z M-4 -54 H20 L42 -32 H-4Z",o.glass||"#30404c")}${L("M-8 -56 V4",INK,2)}${R(-60,-72,70,9,TAR)}${O(-66,10,24,INK)}${O(-66,10,11,STEEL)}${O(66,10,24,INK)}${O(66,10,11,STEEL)}${R(100,-18,11,9,YEL)}${o.n?`<text x="-34" y="-10" font-size="20" font-weight="700" fill="${o.nc||WHITE}">${o.n}</text>`:""}</g>`;
const bike=(x,y,k,o="")=>`<g transform="translate(${x} ${y}) scale(${k})">${O(-62,20,32,"none",`stroke="${INK}" stroke-width="9"`)}${O(66,20,32,"none",`stroke="${INK}" stroke-width="9"`)}${L("M-62 20 L-18 -10 L22 -14 L66 20 M22 -14 L44 -58 M34 -58 H62 M-18 -10 L4 20 L22 -14",TAR,8)}${F("M-20 -16 Q4 -46 40 -30 L30 -8 H-14Z",RED,S)}${F("M-76 -18 L-22 -22 L-16 -12 L-66 -8Z",INK)}${o}</g>`;
const heli=(x,y,k,c=WHITE)=>`<g transform="translate(${x} ${y}) scale(${k})">${F("M-128 -14 L-20 -20 V0 L-124 -4Z",c,S)}${O(-122,-10,20,"none",`stroke="${TAR}" stroke-width="4"`)}${F("M-30 -20 Q-8 -38 24 -38 Q64 -32 74 0 Q72 20 44 22 H-14 Q-36 12 -30 -20Z",c,S)}${F("M26 -29 Q55 -24 63 0 H30Z","#30404c")}${R(-10,-10,24,8,GREEN)}${R(-2,-18,8,24,GREEN)}${L("M12 -40 V-56 M-116 -58 H140",TAR,6)}${L("M-8 22 L-14 42 M40 22 L46 42 M-40 44 H72 Q84 42 86 32",TAR,5)}</g>`;
// the dial: r is the lean (minus is to the right), p how far the line has moved (minus is up, nose down)
const dial=(x,y,k,r,p)=>{const c=[];return `<g transform="translate(${x} ${y}) scale(${k})">${O(0,0,96,INK)}<g transform="rotate(${r})">${F(`M-84 ${p} A84 84 0 0 1 84 ${p}Z`,"#bcdcec")}${F(`M-84 ${p} A84 84 0 0 0 84 ${p}Z`,"#6b4a34")}${L(`M-84 ${p} H84`,WHITE,4)}${F("M0 -70 L-9 -54 H9Z","#101010")}</g>${F("M0 -74 L-9 -92 H9Z",WHITE)}${O(-59,-59,4,WHITE)}${O(59,-59,4,WHITE)}${L("M-36 0 H-12 L0 9 L12 0 H36",YEL,6)}</g>`};
const paper=(x,y,w,h,r=0,body="")=>`<g transform="translate(${x} ${y}) rotate(${r})">${R(0,0,w,h,"#fffaf0",S)}${body}</g>`;

const azimuth=svg("The race, more or less","A rough sketch of the route, not to scale. Erfoud and Zagora are on the right, and the sea's on the left.",
 F("M0 0 H70 Q44 80 74 150 Q40 230 82 320 H0Z",WATER)+t(14,164,"The",{c:WHITE})+t(14,186,"sea",{c:WHITE})+
 O(424,74,8,RED)+t(414,54,"Erfoud",{a:"end"})+L("M424 74 Q400 104 356 118",RED,4)+
 g(3,O(356,118,8,RED)+t(366,146,"Zagora"))+g(4,L("M356 118 Q300 60 252 122",TAR,3,'stroke-dasharray="4 9"')+t(296,64,"by plane",mid)+O(252,122,8,RED)+t(264,146,"Azalai"))+
 g(5,L("M252 122 Q236 190 190 206 Q150 214 84 226",RED,4,'stroke-dasharray="12 8"'))+t(462,298,"Not to scale. Nothing is.",{a:"end",z:17}),"#efd9b0");
const page=svg("Three boxes off the page","A strip of paper with three boxes. Each has a distance, a little drawing of the road, a heading or a note, and danger marks.",
 paper(70,22,340,276,0,[0,1,2].map(i=>R(0,i*92,340,92,"none",S)).join("")+L("M96 0 V276 M212 0 V276",INK,2)+
 t(48,54,"8.04",{...mid,z:22})+t(48,146,"8.40",{...mid,z:22})+t(48,238,"8.44",{...mid,z:22})+
 L("M154 80 V50 L120 26",INK,6)+F("M112 20 L132 20 L122 36Z",INK)+L("M154 172 V110",INK,6)+F("M144 118 L164 118 L154 102Z",INK)+L("M154 264 V232 L188 212",INK,6)+F("M196 206 L178 208 L188 224Z",INK)+
 t(226,54,"Left at",{z:17})+t(226,76,"the well",{z:17})+t(226,138,"Straight,",{z:17})+t(226,160,"205",{z:17})+t(226,230,"Right at",{z:17})+t(226,252,"the wall",{z:17})),SAND);
const card=svg("A corner of the card","Part of a square of scattered numbers. X runs across the top and Y runs down the side. Two across and three down is 82.",
 (()=>{const V=[["68","61","35","78","10"],["87","55","70","93","67"],["33","65","48","56","83"],["74","94","82","36","28"],["59","53","67","57","46"]];let s="";V.forEach((r,i)=>r.forEach((n,j)=>{const on=i===3&&j===2;s+=R(110+j*62,74+i*46,58,42,on?YEL:"#fffaf0",`stroke="${INK}" stroke-width="2"`)+t(139+j*62,102+i*46,n,{...mid,z:20})}));
 for(let j=0;j<5;j++)s+=t(139+j*62,58,String(j),{...mid,c:RED});for(let i=0;i<5;i++)s+=t(94,102+i*46,i?`minus ${i}`:"0",{a:"end",c:RED,z:17});return s+t(110,28,"X, across. Say the sign.",{z:17})})(),"#ead9b8");
const marks=svg("One, two and three","Three signs, with one, two and three exclamation points. One is lift, two is brake, three is the bad one.",
 [[90,"!","Lift"],[240,"!!","Brake"],[390,"!!!","The bad one"]].map(([x,m,w],i)=>R(x-58,70,116,116,[YEL,"#e58a3a",RED][i],`rx="10" ${S}`)+t(x,152,m,{...mid,z:72,c:i===2?WHITE:INK})+t(x,226,w,{...mid,z:20})).join(""));
const barbara=svg("Barbara","An old white rally car with 217 on the door, on a sand road.",dunes(190,DUNE)+ground(236)+car(240,226,1.5,"#f1ece0",{n:"217",nc:INK})+t(20,34,"She's had a hard week.",{c:INK}),SKY);
const dials=svg("The dial, level and leaning","Two round dials. In the first the line's flat. In the second the ground has come up on the right, so you're leaning right.",
 dial(124,142,1.05,0,0)+dial(356,142,1.05,-32,0)+t(124,284,"Level",mid)+t(356,284,"Leaning right",mid),"#e8ddc8");
const counter=svg("The counter","A little box on the dash that reads 43.76, next to a page that says 43.40.",R(50,90,190,110,INK,'rx="12"')+t(145,162,"43.76",{...mid,z:44,c:"#ffcf5a"})+t(145,232,"What it says",mid)+paper(290,92,140,106,0,t(70,68,"43.40",{...mid,z:34}))+t(360,232,"Where we are",mid)+t(240,48,"Thirty six hundredths too high",mid),"#ddcdb0");
const tow=svg("The tow truck","A tow truck with a hook on the back and a yellow light on the roof.",ground(232)+dunes(214,DUNE)+ground(244)+F("M70 226 V150 H250 V226Z",TAR,S)+F("M250 226 V130 H322 L360 176 H404 V226Z",YEL,S)+F("M266 144 H314 L344 176 H266Z","#30404c")+R(280,114,26,14,"#ffb400")+L("M96 150 L64 84 M64 84 V120",INK,7)+L("M64 120 Q56 140 72 136",INK,5)+O(126,232,28,INK)+O(126,232,12,STEEL)+O(330,232,28,INK)+O(330,232,12,STEEL)+t(240,44,"It leaves an hour after everybody.",mid),"#e9b98a");
const plate=svg("The wedding plate","A big round white plate.",`<ellipse cx="240" cy="170" rx="170" ry="104" fill="${WHITE}" ${S}/><ellipse cx="240" cy="166" rx="112" ry="64" fill="none" stroke="#b9b2a2" stroke-width="4"/>`+t(240,176,"White, and big",{...mid}),"#b9573a");
const helmet=svg("My helmet","A helmet with a small green light on the side.",F("M110 200 Q100 70 236 62 Q372 66 374 190 L366 236 H150 Q112 236 110 200Z","#f2efe6",S)+F("M236 118 H372 Q380 160 366 186 H246 Q226 150 236 118Z","#30404c",S)+O(174,168,20,TAR)+O(174,168,9,GREEN)+L("M174 192 Q196 232 262 226",TAR,7)+t(42,290,"Green means it's on.",{z:20}),"#c7b28a");
const cards=svg("One of Paz's cards","An index card with a problem in red, a dab of gum, and a little hotel soap in its paper.",paper(60,54,250,160,-5,t(125,72,"2³ × 2² = ?",{...mid,z:34,c:RED})+t(125,118,"NO CALCULATOR WIN",{...mid,z:17})+O(228,20,11,"#f08fb0"))+`<g transform="translate(300 206) rotate(8)">${R(0,0,130,70,WHITE,`rx="10" ${S}`)}${t(65,32,"HOTEL",{...mid,z:17})}${t(65,54,"SPLENDID",{...mid,z:17})}</g>`,"#9fb99a");
const bike61=svg("Number sixty one","A small red motorcycle with a sticker on the gas tank.",dunes(200,DUNE)+ground(248)+bike(240,196,1.35)+R(136,40,208,44,YEL,`rx="8" ${S}`)+t(240,69,"YOUR NAME HERE",{...mid,z:19})+L("M250 88 L252 148",INK,2),SKY);
const erfoud=svg("Erfoud","Flat roofed mud houses, a bicycle against a wall, and dunes behind them.",dunes(170,DUNE)+[[30,150,110],[150,128,96],[256,156,120],[386,138,80]].map(([x,y,w])=>R(x,y,w,250-y,"#c98a5b",S)+R(x+16,y+30,18,22,RUST)+R(x+w-40,y+30,18,22,RUST)).join("")+ground(250)+O(290,250,17,"none",`stroke="${INK}" stroke-width="4"`)+O(338,250,17,"none",`stroke="${INK}" stroke-width="4"`)+L("M290 250 L304 224 H328 L338 250 M304 224 L316 250 L328 224",INK,3)+t(24,40,"Fossils for sale"),SKY);
const plateau=svg("The plateau","A long flat table of rock with a straight drop at the end.",R(0,120,372,200,ROCK)+F("M372 120 L392 150 L380 200 L402 250 L392 320 H360 V120Z","#574438")+R(0,112,372,12,SAND)+t(24,92,"Flat as a table")+t(398,92,"And then",mid)+t(410,114,"it isn't",mid),"#d8b184");
const river=svg("A riverbed","The same channel twice. On the left it's dry sand. On the right it's full of brown water with sticks in it.",R(0,0,480,320,"#dcb98a")+F("M50 0 H190 L176 320 H64Z",SAND,S)+F("M290 0 H430 L416 320 H304Z","#7a5230",S)+L("M320 60 L352 78 M384 130 L402 112 M330 190 L362 180 M372 250 L396 262",CREAM,5)+t(120,166,"Morning",mid)+t(360,166,"Later",{...mid,c:WHITE}));
const camp=svg("The dry lake","A flat white lake bed at night, with a bunch of little tents in the middle and a moon.",O(410,60,24,"#f4edcf")+R(0,190,480,130,"#cfc6b4")+[120,180,240,300,350].map((x,i)=>F(`M${x-30} ${214+i%2*10} L${x} ${178+i%2*10} L${x+30} ${214+i%2*10}Z`,[RED,YEL,"#6d8fb0",GREEN,"#e58a3a"][i],S)).join("")+t(24,290,"One tent for each car")+t(24,44,"Forty miles from a light bulb",{c:CREAM}),NIGHT);
const goat=svg("Refund","A brown and white goat with a piece of paper in its mouth.",ground(250)+`<ellipse cx="220" cy="180" rx="88" ry="46" fill="${WHITE}" ${S}/>`+F("M150 160 Q190 130 240 142 Q230 190 160 196Z","#8a5a3a")+[160,190,254,284].map(x=>R(x,210,12,50,WHITE,S)).join("")+F("M292 164 L318 104 L364 112 L372 136 L330 152 L306 190Z",WHITE,S)+L("M322 104 Q306 70 284 74 M336 104 Q334 72 314 62",TAR,7)+F("M316 112 L286 114 L306 128Z","#8a5a3a",S)+O(340,122,4,INK)+L("M352 150 L348 168",INK,4)+paper(366,122,62,44,14,L("M8 12 H50 M8 24 H44 M8 34 H36",INK,2))+L("M134 164 L116 148",INK,7),SKY);
const clinic=svg("The clinic truck","A truck with a green cross. An old army map hangs inside the back door.",ground(244)+F("M60 230 V110 H290 V230Z",WHITE,S)+F("M290 230 V140 H350 L388 184 V230Z",WHITE,S)+F("M304 152 H344 L368 184 H304Z","#30404c")+R(156,146,16,56,GREEN)+R(136,166,56,16,GREEN)+O(120,236,26,INK)+O(330,236,26,INK)+g(4,paper(394,60,70,92,0,L("M8 70 Q30 40 60 18 M12 30 L30 44",RUST,3))+t(429,44,"The map",mid)),"#e7c08c");
const cargo=svg("The cargo plane","A big fat gray airplane with four propellers and the ramp down at the back.",ground(262)+F("M64 150 Q90 118 180 116 H372 Q430 122 440 158 Q430 196 372 200 H168 L112 182Z",STEEL,S)+F("M110 128 L74 54 H112 L160 116Z",STEEL,S)+L("M112 184 L70 258",INK,9)+F("M180 116 H330 L320 98 H200Z","#aeb3ba",S)+[214,254,294,326].map(x=>`<ellipse cx="${x}" cy="104" rx="6" ry="30" fill="${TAR}" opacity=".75"/>`).join("")+F("M396 132 H424 L436 152 H396Z","#30404c")+O(236,226,16,INK)+O(272,226,16,INK)+O(392,222,13,INK)+t(24,40,"The whole back end lets down"),SKY);
const azalai=svg("Azalai","Long red ridges, one behind another, with a valley between every two of them.",[[120,"#c9774e"],[160,"#b7623e"],[204,"#a35034"],[252,"#8d4129"]].map(([y,c],i)=>F(`M0 ${y} Q${110+i*20} ${y-46} 240 ${y-16} T480 ${y-22} V320 H0Z`,c)).join("")+t(24,40,"Every valley looks like the last one"),"#f3cf8e");
const typewriter=svg("Arnaud's typewriter","An old typewriter with a sheet of paper in it. The 3 it types is crooked.",paper(150,24,180,120,0,`<text x="40" y="72" font-size="44" font-weight="700" fill="${INK}">1</text><g transform="translate(84 74) rotate(-16)">${t(0,0,"3",{z:44})}</g>`+t(124,72,"2",{z:44}))+R(112,136,256,22,INK,'rx="8"')+F("M96 160 H384 L410 280 H70Z",TAR,S)+[0,1,2].map(r=>[0,1,2,3,4,5,6,7].map(i=>O(122+i*33+r*3,194+r*28,11,CREAM)).join("")).join(""),"#d6c2a0");
const medheli=svg("Birgit's helicopter","A white helicopter with a green cross, just off the ground.",ground(262)+heli(236,180,1.5)+t(24,44,"She's eating. You can count on it.",{z:17}),SKY);
const board=svg("The board","A big blackboard with a ladder leaning on it. There's a line of chalk at the top.",R(60,34,330,230,"#2c3b36",`stroke="${RUST}" stroke-width="10"`)+t(225,78,"TODAY",{...mid,c:CREAM,z:24})+L("M90 98 H360",CREAM,2)+g(7,t(90,146,"R. VASSEUR",{c:CREAM,z:26})+t(352,146,"96",{a:"end",c:CREAM,z:26}))+L("M404 300 L386 40 M446 300 L418 40 M392 90 H424 M396 140 H430 M400 190 H436 M402 240 H440",TAR,6),"#e4c596");
const pass=svg("The pass","A steep mountain with a road going back and forth down the side of it.",F("M0 320 L150 60 L246 26 L352 90 L480 240 V320Z",ROCK)+L("M246 40 L330 92 L170 116 L372 148 L132 176 L402 208 L104 238 L420 268 L200 296",CREAM,7)+t(24,40,"Nineteen turns")+t(262,28,"the top",{z:17}),SKY);
const folded=svg("The page from the car","A sheet of paper folded up small, with a brown stain on one corner, tucked behind a sun visor.",R(40,40,400,84,TAR,'rx="16"')+paper(196,92,120,96,4,L("M60 0 V96 M0 48 H120",'#c9bfa8',3)+F("M88 96 Q96 70 120 66 V96Z","#a5713f"))+R(40,40,400,70,"#5c5c62",'rx="16"')+t(240,250,"Folded in eight",mid),"#c8b691");
const cardbox=svg("Paz's card box","A tin recipe box with a rooster on the lid, and index cards sticking up out of it.",[[150,96,-6,"#fffaf0"],[196,84,3,"#fdeec7"],[238,92,-2,"#fffaf0"]].map(([x,y,r,c])=>`<g transform="translate(${x} ${y}) rotate(${r})">${R(0,0,110,90,c,S)}${L("M12 24 H84 M12 42 H70",RED,3)}</g>`).join("")+F("M118 160 H372 L360 280 H130Z","#4f8a8b",S)+F("M220 256 Q196 232 214 208 Q210 194 222 188 L232 196 L244 190 Q254 204 246 214 Q278 206 286 190 Q300 226 268 250 Q256 262 240 260 V270 H232 V260Z",RED)+O(226,202,3,CREAM),"#ecd9b4");
const strip=svg("The strip","One dirt runway with a drop at the far end, a pole with a wind sock, and some oil drums.",F("M150 320 L216 110 H264 L330 320Z","#c69863",S)+R(0,96,480,14,ROCK)+L("M392 268 V150",INK,6)+F("M392 150 L456 162 V178 L392 184Z","#e58a3a",S)+[[60,250],[92,262],[70,228]].map(([x,y])=>R(x,y,26,34,TAR,S)).join("")+t(240,84,"Then a drop",mid)+t(24,40,"A strip, a pole and some drums"),"#e2b178");
const train=svg("The salt train","A very long train of open cars piled with salt, going out of the picture both ways.",ground(238)+L("M0 240 H480",TAR,6)+[-40,90,220,350].map(x=>F(`M${x} 222 V160 H${x+116} V222Z`,RUST,S)+F(`M${x+6} 160 Q${x+58} 112 ${x+110} 160Z`,WHITE,S)+O(x+28,230,13,INK)+O(x+88,230,13,INK)).join("")+t(24,44,"A mile and a half long"),SKY);
const table=svg("The Table","A flat plain under a dusty sky, and a sign that says stop.",R(0,190,480,130,"#caa06a")+L("M0 190 H480",ROCK,4)+R(232,176,16,100,TAR)+F("M206 60 H274 L322 108 V148 L274 188 H206 L158 148 V108Z",RED,`stroke="${WHITE}" stroke-width="8"`)+t(240,137,"STOP",{...mid,z:40,c:WHITE}),"#dcc19a");
const flags=svg("The flags","Little flags on wires, in a bundle with a rope around it.",[150,186,222,258,294,330].map((x,i)=>L(`M${240+(x-240)*.35} 276 L${x} 92`,STEEL,4)+F(`M${x} 92 L${x+34} ${102+i%2*4} L${x} 118Z`,RED,S)).join("")+L("M200 226 H282 M202 236 H280",RUST,7)+t(240,46,"A wire and a piece of plastic",mid),"#e6cda2");
const radio=svg("Uncle Baye's radio","A small radio with an antenna, two knobs and a speaker.",L("M336 104 L396 30",STEEL,6)+R(100,100,280,160,RUST,`rx="18" ${S}`)+O(176,180,48,INK)+[0,1,2,3].map(i=>L(`M140 ${160+i*14} H212`,STEEL,3)).join("")+R(246,124,112,34,CREAM,S)+O(270,214,20,STEEL,S)+O(334,214,20,STEEL,S)+L("M270 214 V198 M334 214 L346 202",INK,4)+t(270,288,"The music",{...mid,z:17}),"#e9c896");
const tate=svg("Tate","A pair of gloves on a car heater.",R(60,190,360,90,TAR,'rx="12"')+[0,1,2,3,4,5,6].map(i=>L(`M${90+i*50} 206 V264`,INK,8)).join("")+[[136,1],[262,-1]].map(([x,s])=>`<g transform="translate(${x+40} 130) scale(${s} 1)">${F("M-34 58 V-8 Q-34 -22 -24 -22 Q-14 -22 -14 -8 V-34 Q-12 -46 -3 -46 Q6 -46 6 -34 V-10 V-30 Q8 -40 16 -40 Q26 -40 26 -28 V4 L42 -8 Q54 -8 50 4 L26 40 V58Z","#a0683c",S)}</g>`).join("")+L("M90 60 q10 -14 0 -28 M240 60 q10 -14 0 -28 M390 60 q10 -14 0 -28",RED,5),"#ecd8b4");
const teacher=svg("The teacher","A school notebook, a piece of chalk and a pair of glasses.",paper(90,60,200,200,-4,L("M20 40 H180 M20 70 H176 M20 100 H180 M20 130 H150 M20 160 H170",WATER,3)+L("M36 0 V200",RED,2))+`<g transform="translate(330 210) rotate(-30)">${R(0,0,84,18,WHITE,`rx="8" ${S}`)}</g>`+O(336,110,30,"none",`stroke="${INK}" stroke-width="6"`)+O(408,110,30,"none",`stroke="${INK}" stroke-width="6"`)+L("M366 108 Q372 100 378 108",INK,6),"#86a58d");
const anouk=svg("Anouk and Luc","A car at the bottom of a cliff, and a lamp.",F("M0 0 H190 L214 90 L186 170 L230 320 H0Z",ROCK)+R(180,262,300,58,SAND)+car(338,238,.9,"#4f7fa5",{r:-78,glass:"#30404c"})+O(262,248,12,YEL)+O(262,248,26,YEL,'opacity=".3"'),"#c49a6c");
const yellow=svg("The yellow car","A yellow rally car in some dust.",dunes(196,DUNE)+ground(240)+car(250,230,1.4,YEL)+[60,92,40].map((x,i)=>O(x,226-i*18,26-i*4,"#e9d2a8",'opacity=".8"')).join(""),SKY);
const deputy=svg("The deputy","An orange vest with two radios clipped on it.",F("M150 56 L206 44 L240 96 L274 44 L330 56 L352 284 H128Z","#e87a2c",S)+L("M240 96 V284",INK,3)+R(132,176,218,18,"#f3ecb4")+R(134,232,214,16,"#f3ecb4")+[[176,104],[276,104]].map(([x,y])=>R(x,y,32,58,INK,'rx="5"')+L(`M${x+8} ${y} V${y-26}`,INK,5)).join(""),"#cfd8d4");

const E=(id,title,kicker,aliases,pic,what,levels,bg)=>({id,title,kicker,bg:bg||CREAM,aliases,svg:pic,what,levels:levels.map(([from,text])=>({from,text}))});
const W=(id,title,kicker,aliases,what,from,text)=>({id,kind:"term",title,kicker,aliases,what,levels:[{from,text}]});
window.HALCYON_GUIDE=window.HALCYON_GUIDE||{};
window.HALCYON_GUIDE.rally=[
E("azimuth","The Azimuth","The race",["this whole race"],azimuth,
 "It's eleven days, across the desert to the sea, on motorcycles and in cars and trucks. An azimuth's just a direction, a number around the circle, starting from north. There isn't any such race. There are real ones a lot like it, and people really do bring somebody along to read.",
 [[1,"Tate and I ran it two years ago. He died two stages short of the sea."],[2,"We came in on Wednesday with one minute left, seventy first out of seventy one."],[5,"About forty people went home from Zagora. The rest of us got on an airplane."],[7,"We won a day. It was Tuesday."],[9,"There's one day's water left, and the rest of it's at the sea, with the ships. That's why they're going on."]],"#efd9b0"),
E("erfoud","Erfoud and Zagora","Where it starts",["Erfoud","Zagora"],erfoud,
 "They're both real towns in Morocco, out where the road runs into the sand. Erfoud's the one with the fossils. People really do sell them by the side of the road, and some of them really are fossils.",
 [[1,"The first day's a loop, so you leave Erfoud in the morning, and you're supposed to be back by supper."],[3,"I never saw Zagora in the daylight that first time. We drove in after dark, all in a line."]],SKY),
E("page","The page","What I read from",["roadbook","tomorrow's pages"],page,
 "It's a stack of boxes, and every box is one thing that's about to happen to you. How far you've come, a little drawing, which way to point, and the danger marks. Real navigators call it a roadbook. You find your distance, you put a finger on that row, and you don't let it wander.",
 [[1,"Arnaud types every box himself, and he puts a number at the bottom so I'll know it came from him."],[2,"I do Paz's the night before, when I do mine. She won't do her own."],[4,"I've got Sunday's, except for the middle. A goat ate the middle."],[5,"They gave us a new one on Sunday morning. It had the wrong words in it, and the wrong number."],[6,"I read every one of them now, before it goes out."]],SAND),
E("card","The card","The square of numbers",["a card, just a big square"],card,
 "It's thirty five across and thirty five down, and they're all mixed up on purpose. The page gives you an X and a Y, and you tell the marshal what's there. X first. Then Y. Say the minus out loud, because it falls off if you don't. This one's two across and three down, and it's eighty two.",
 [[1,"A wrong one's three minutes."],[4,"I read one backward on Friday. I hadn't done that since I was nineteen."]],"#ead9b8"),
E("marks","Danger marks","One, two, three",["danger marks","danger mark"],marks,
 "One mark means lift. Two means brake. Three means somebody's died there, or they're going to. Real rally pages do it with exclamation points, just like these. I put a pencil dot by every one, so I know my eyes have been there.",
 [[1,"I had one with two on it, the first afternoon, and I couldn't say the number."],[3,"I said the next one on time. It was box nine."],[10,"I'd quit talking. Then we came up on a hill with three."]]),
E("barbara","Barbara","Car 217",["Barbara's hood","That's the car"],barbara,
 "She's our car. She's used, and she's named for Rémy's grandmother, who also overheats. There are two doors and two seats, and there are five belts on each of us. I sit on the right, with the page.",
 [[1,"She was on her roof the first afternoon. Paz got her up with a tow strap and a motorcycle."],[2,"It takes three pumps to stop her, and it might be four. I said a word late, and it bent something."],[5,"She got loose on the airplane, and it took forty of us in our socks."],[8,"She came down a mountain with no brakes. There's about half a door on Rémy's side."],[10,"She ran out of gas on a runway, right in front of an airplane."],[11,"Some people we'd never met filled her up."]],SKY),
E("dial","The dial","When you can't see the ground",["one dial","the same dial"],dials,
 "Light's sky and dark's ground, and the line's where they meet. The mark in the middle's you. If the ground's come up on the right, your right side's down. Airplanes have one, and pilots learn to believe it over their own stomachs. If you can't see out, how you feel doesn't count.",
 [[2,"I'd never needed it. Then I licked my thumb and cleaned the glass."],[3,"I read a helicopter right side up with it, more or less."],[8,"It said we were pointed straight down a mountain, and it didn't feel that way at all."]],"#e8ddc8"),
E("counter","The counter","It lies a little",["the counter"],counter,
 "It counts how far we've gone, off the wheels. So if you sit still and spin them in the sand, it thinks you went somewhere. Then you've got to fix every number in your head before you say it, all day, and get it right.",
 [[2,"It's thirty six hundredths of a kilometer too high, because we sat there spinning on Wednesday. Sully pushed the button to zero it, and it came off in his hand."],[3,"He put a new button on, and he came and got me so I could push it."]],"#ddcdb0"),
E("tow","The tow truck","Last in line",["tow truck"],tow,
 "It leaves an hour after everybody else, and it picks up whatever isn't moving. Once you're on the hook you're out. If you're rolling he can't touch you, and the rule doesn't say how.",
 [[1,"He's got an accordion on the radio."],[2,"He followed us the whole first day, and he didn't get us."],[3,"On Thursday he drove around in a circle from two o'clock on, and he never hooked a single car. He looked terrible."]],"#e9b98a"),
E("plate","The wedding plate","It was full of chicken",["wedding plate"],plate,
 "It's just a plate. It's big, and it's white, and I've gotten more use out of it than anything else in that car.",
 [[2,"A woman in green put it in my lap, in the middle of somebody's wedding. That night it held the glass out of my hair."],[3,"I ran out in front of some headlights and held it up."]],"#b9573a"),
E("intercom","The intercom","The little green light",["intercom"],helmet,
 "It's in our helmets, so we can hear each other over the engine, and it reaches Paz's, too. On the road parts we leave it open for her. On the part they time, it has to be off. Out in open country a thing like that's good for a few miles.",
 [[1,"She gets lonely out there."],[2,"She leaves hers on at night. She can't sleep without it."],[8,"I'd thought it was off. It had been on since the top of the mountain."],[10,"Dassine brought me Paz's helmet. The light was on."]],"#c7b28a"),
E("cards","Paz's cards","Miss it and you owe a soap",["Paz's algebra cards","one of her cards"],cards,
 "She's got one class left, and it's algebra, so she put it all on cards and stuck them up in our car with her gum. If you miss one, you owe her a soap. It has to be a hotel soap, in the paper.",
 [[1,"The final's in January."],[3,"I did one in the dust storm, so I'd have something to do besides think about her in it."],[7,"She made me a hard one for Tuesday, and we were up in the air when I needed it."]],"#9fb99a"),
E("bike","Number sixty one","Paz's motorcycle",["YOUR NAME HERE, and she walks","number sixty one"],bike61,
 "She does this whole thing by herself, on two wheels, with no team and no money, and a sticker on the tank where the sponsor goes. She sleeps under our car. It's free, and nobody can steal the bike without stepping on her.",
 [[1,"She pulled Barbara right side up with it."],[4,"There's room on the tank for a goat."],[6,"It's good for a hundred and sixty miles. I had to run out to the start line with six more."],[12,"There's one of her stickers on every machine out there."]],SKY),
E("plateau","The plateau","Twelve kilometers of nothing",["plateau"],plateau,
 "It's flat as a table, and there isn't one thing on it to stop the wind. They give you a sheet with the gusts on it, and if it's over fifty you don't cross. A gust like that'll get in under a car.",
 [[2,"The page goes right across."],[3,"We went around. Then we stopped, and there were about two feet of ground left."]],"#d8b184"),
E("anouk","Anouk and Luc","The car that didn't stop",["Anouk"],anouk,
 "She's the navigator, and he drives. I'd never met them. I'd said good morning to them, maybe.",
 [[3,"The first thing she ever said to me was to get the light out of her eyes. He didn't say anything."],[4,"His name's Luc. He's thirty four, and he can't feel his feet. I had to ask somebody his name."],[12,"She's got a cane now. She told me she'd stop, if she had a car."]],"#c49a6c"),
E("river","A dry river","It says it's dry",["dry riverbed","flooding"],river,
 "Out there a river's mostly just a place where a river goes. Then it rains in the mountains, someplace you can't even see, and it all comes down at once. Real people drown in the desert that way. If the sign says flooding, believe the sign.",
 [[3,"It rained all night, eighty miles off."],[4,"We hit it at fifty. It came over the hood brown, with sticks in it."]],SAND),
E("camp","The dry lake","No mechanics, no doctors",["marathon camp","marathon night"],camp,
 "Once in the race they send the mechanics around another way, and you're on your own for a night. They call it a marathon camp. You sleep out in the middle of nothing, and whatever broke, you fix it with what you've got.",
 [[3,"Two people, one tent."],[4,"I found the right wrench in the dark. Then some men with guns came through, asking for Arnaud."]],NIGHT),
E("goat","Refund","He was two hundred dollars",["Refund"],goat,
 "He's a goat. He'll eat paper, ribbon and whatever you were just holding.",
 [[4,"Paz bought him from Dassine, and he wasn't Dassine's. He'd eaten part of my page, so she figured she ought to."],[7,"He ate the ribbon off our cup."],[10,"He sleeps on Paz's sleeping bag. Nobody could get him to come out."]],SKY),
E("clinic","The clinic truck","And the map on the door",["clinic truck","army map"],clinic,
 "It's the village clinic, and it runs out of the back of a truck. Dassine's got an old army map hung up on the inside of the door. It was drawn from an airplane a long time ago, by somebody who'd never stood there.",
 [[4,"Uncle Baye looked at it for a while. Approximate, he said."],[9,"It was wrong, and people had been trusting it. A map isn't the same as somebody going and checking."]],"#e7c08c"),
E("cargo","The cargo plane","It's all weight",["cargo planes"],cargo,
 "The kind where the whole back end lets down, so you can drive right in. Everything on it gets tied down, in a certain place, and there's a man whose whole job is deciding where. An airplane's a seesaw. If the weight slides to the back, the nose comes up, and the tail can only do so much.",
 [[4,"There were nine cars in ours, and forty people on the floor."],[5,"I've pushed a car uphill inside an airplane. I don't recommend it."]],SKY),
E("azalai","Azalai","It isn't on your map",["Azalai"],azalai,
 "It's red rock, and long ridges, and a valley in between every two of them. You won't find it, so don't go looking. Somebody made it up, and the Table, too. An azalai was a real thing, though. It was a camel caravan that carried salt across the desert.",
 [[4,"There was a war here once, before I was born. Dassine's crew goes ahead and checks the route, and the route's the only part they've checked."],[5,"We went down the wrong valley. We all did, because it's what the page said. Nobody'd checked that one."],[6,"There are eleven villages. The race pays them, and there's a well in every one."]],"#f3cf8e"),
E("typewriter","Arnaud's typewriter","The three sticks",["typewriter"],typewriter,
 "He does the whole race on it, every page, for eighteen years. The three's crooked. He's careful with his words, too. If he types bad, bring a doctor.",
 [[1,"I like that about him."],[5,"Sunday's page came off of it. It had his three, and it didn't have his words."],[6,"There's one light on in camp at midnight, and it's his."]],"#d6c2a0"),
E("heli","Birgit's helicopter","The medical one",["medical helicopter"],medheli,
 "It's a wing that goes in circles. There's a lever for up and down, a stick for which way, and pedals for where you're looking. Hanging still's the hard part. It takes a lot more engine than going someplace.",
 [[3,"She lost the ground in a dust storm, and she was about to be upside down. She hates that."],[6,"She writes everything down, and she puts the time."],[8,"She sleeps in it, on the stretcher."],[12,"She left at first light on Saturday, with Arnaud in the other seat."]],SKY),
E("board","The board","Who's first",["the big board","big blackboard"],board,
 "There's a man with chalk, and a ladder, and he puts up how fast everybody went. They only write the driver, as a rule.",
 [[5,"We were thirty first on Monday morning."],[6,"We were fourteenth. I'd started counting the names on top of ours."],[7,"Ninety six. He wrote my name under Rémy's, a foot high. Nobody asked him to."],[12,"He rubbed mine out. He wasn't mad about it."]],"#e4c596"),
E("tate","Tate","My husband",["That was my husband, Tate"],tate,
 "He was kind, and he was funny, and he was always on the phone with somebody about tires. He had a song about a truck, and he sang it all the time.",
 [[1,"I was reading for him, two years ago. I said two."],[8,"He'd put my gloves on the heater that morning, so they'd be warm. He already knew."],[11,"I said two because it said two."]],"#ecd8b4"),
E("pass","The pass","Nineteen turns",["the pass road","nineteen turns"],pass,
 "There's one way up it and one way down, and it only goes to the one place. Trucks do it in low gear, and so should you. The engine'll hold you back, and it doesn't get hot the way brakes do. If you go twice as fast, it takes four times the road to stop.",
 [[7,"It goes past the place where Tate died."],[8,"The brakes quit on the first turn. We told each other a lot of things on the way down."]],SKY),
E("folded","The page from the car","Behind the visor",[],folded,
 "It's the page with box forty one on it, from two years ago. It was down the front of my suit when they cut it off me.",
 [[8,"Rémy'd had it in his jacket ever since, and he never looked. I put it up behind the visor."],[9,"Paz asked me two times to open it."],[11,"There were two marks, and two pencil dots. There wasn't any number at the bottom."]],"#c8b691"),
E("cardbox","Paz's card box","It has a rooster on it",["card box","recipe box"],cardbox,
 "It's my mom's old recipe box. It's where Paz keeps the cards that aren't stuck to something.",
 [[8,"She'd left it on our hood on Wednesday, and she hadn't told me what I was supposed to do with it."],[10,"It was on the floor between my feet, all the way to the strip."]],"#ecd9b4"),
E("yellow","The woman in the yellow car","She doesn't like to be passed",["yellow car"],yellow,
 "I never did get her name. She drives right in the middle, and she looks at you in her mirror.",
 [[7,"We went by her on three wheels. She's got nice earrings."],[9,"I told her not to take the change, and she asked me how I knew."],[12,"She asked me again on Saturday, and I told her. She's got it written on her arm in lipstick."]],SKY),
E("train","The salt train","A mile and a half of it",["salt train"],train,
 "They dig the salt up out in the middle and send it down to the ships. A train that long can take a mile to stop, so don't ever race one to a crossing.",
 [[10,"There's one crossing in forty miles, and it was parked on it."]],SKY),
E("strip","The strip","One runway, and it's dirt",["the whole strip","end of that strip"],strip,
 "It's eleven hundred and fifty meters long, and then there's a drop. The sock's how you know about the wind. It points where the wind's going, and you take off the other way, into it. When it's hot the air's thin, and you need more runway than you've got.",
 [[10,"That's where the plane was, the one that was taking Paz home."],[11,"There aren't any lights on it. Forty trucks lined up, as far out as Dassine said they could go, and turned on theirs."]],"#e2b178"),
E("teacher","The teacher","She keeps the notebook",["The teacher"],teacher,
 "She runs a school, and she's got everything anybody ever promised her in a notebook.",
 [[4,"She came two days on a bus to read Arnaud what he'd told her last year. A pump, two hundred books and a road."],[11,"She brought her whole village out to sit with somebody they'd never met. Then I told her what I'd done."],[12,"She sent me a bill for the gas. It was added up right."]],"#86a58d"),
E("table","The Table","The last day",["edge of the Table","across the Table"],table,
 "It's a big flat place, left over from the war, and it's mined. Dassine's people cleared the road across it, and only the road. That's the one reason anybody can be on it. Nothing you can see, and nothing anybody remembers, tells you the rest. This one's made up, but there are real places like it, in a lot of countries. If you ever think you're near a mine, stop, stay where you are, shout so the next person stops, and call for help. Then wait for the people whose job it is, however long it takes.",
 [[11,"The race goes across it on Saturday, and nobody's told the drivers."],[12,"I told them. They didn't believe me, or they did, and they went and got in their cars."]],"#dcc19a"),
E("flags","The flags","So nobody cuts the corner",["little flags"],flags,
 "Just little flags on wires. Dassine's crew was up two nights putting them out for Saturday.",
 [[7,"I'd asked one of her guys what they were for. So nobody cuts the corner, he said."],[11,"They don't stay up in the wind. I watched one go. If you can't see the flags, you stop."]],"#e6cda2"),
E("deputy","The deputy","Two radios",["the deputy"],deputy,
 "He's got a new vest, and he's very nice to everybody. He took over on Friday at four o'clock, when Arnaud quit.",
 [[11,"Barcelona told him Arnaud isn't well. That's the office that owns the race."],[12,"Sully called him all night. He turned the phone off, so people could sleep."]],"#cfd8d4"),
E("radio","Uncle Baye's radio","Don't touch the one on the left",["little radio"],radio,
 "He drove a water truck here when he was nineteen, and he'll tell you all about it. He'll also tell you to ask Dassine. It's about as big as a sandwich, and it doesn't carry far.",
 [[12,"He gave it to me through the car window. The knob on the left is the music."]],"#e9c896"),
W("deadreckoning","Dead reckoning","Finding your way",["dead reckoning"],"You've got a heading, a speed and a clock, and you work it out from the last place you were sure of.",11,"They'll describe it and ask you the name. If they're matching the ground to a chart, that's pilotage. If it's a heading, a speed and a clock, it's this."),
W("windshear","Wind shear","Weather",["wind shear"],"The wind changes its mind, all at once. It's a big change in speed or direction in a short distance.",10,"The worst of it's under and around thunderstorms. If you lose a headwind when you're landing, you lose the lift that came with it."),
W("cg","Center of gravity","Weight and balance",["center of gravity"],"It's the one place where the whole weight of the airplane balances.",4,"Too far back's the dangerous one. The nose comes up, and it may not come down out of a stall."),
W("stall","A stall","It isn't the engine",[],"The air quits going smoothly over the top of the wing, because the wing's meeting it at too steep an angle.",6,"It's an angle, not a speed. The fix is nose down first. They'll offer you more power, and they'll offer you pulling up."),
W("portlight","Red, left","Lights on an airplane",[],"There's a red light on the left wing, a green one on the right and a white one on the tail.",7,"Ask which side of it you're looking at. If you see red and green, it's coming at you. If you only see white, it's leaving."),
W("imminent","Imminent","It was on a sign",[],"It's about to happen.",4,"Eminent's the one that means famous. They count on you reading fast."),
W("intermittent","Intermittent","It was on the page",[],"It comes and goes. It stops and it starts.",4,"If it never stops, that's continuous. Inter's between, so there are gaps in between."),
W("perilous","Perilous","Dassine said it",[],"Dangerous.",4,"It's peril, with full of on the end. If you only half know a word, ask if it's a good one or a bad one."),
W("forthright","Forthright","Ilaria said it",[],"Direct. Somebody who tells you the truth without making you dig for it.",4,"Watch the one that looks like forward. They'll have it there."),
W("alleged","Alleged","It was in the typewriter",[],"Somebody says so, and nobody's proved it.",6,"It doesn't mean proven, and it doesn't mean false. It means claimed."),
W("clandestine","Clandestine","I learned that one under a cot",[],"Secret, and on purpose.",6,"It's about hiding it. It might be illegal and it might not."),
W("negligent","Negligent","It was on a rock",[],"Careless about something you were supposed to take care of.",8,"Negligible's the look alike, and it means too small to matter."),
W("sanctioned","Sanctioned","The deputy read it out loud",[],"Approved, officially. Some days it means punished, and that's what makes it a good trap.",12,"If a word's got two meanings, the sentence picks. Go back and read the sentence.")
];
})();
