// Payload labs: optional hands-on work, registered by chapter number. Engine: lab.js. Every number below comes from the chapter it sits
// in or from the primary source named next to it. Copy rules: plain words, no dashes. Voices: Abby talks to "you" in ch4, Sasha in ch9 and
// ch10, Callum alone in ch12. lab.mentor is the name over the hook; a lab without one shows the book's mentor, Abby. lab.after is the
// decision a lab waits for, so its teacher and its text can't show before the story gets there (labLocked in engine.js). The ch12 copy names
// nobody but Biscuit, so it can't give anything away either.
// tests/labs.test.mjs works every answer out again and checks the chapters still say these numbers.
//
// Ch 4 METAR: decoded per the FAA Aviation Weather Handbook, FAA-H-8083-28B, ch 24 (wind dddff(Gfmfm)KT in degrees true and knots,
// VRB, 00000KT calm; visibility in statute miles with whole numbers and fractions, P6SM; sky cover FEW SCT BKN OVC and VV with heights
// in hundreds of feet AGL; ceiling = lowest BKN, OVC, or vertical visibility; altimeter A followed by inches of mercury times 100):
// https://www.faa.gov/sites/faa.gov/files/FAA-H-8083-28B.pdf . Live data: https://aviationweather.gov/data/api/ through /api/metar.
// Centennial, because every report in ch4 is Centennial's. The offline sample is the one Abby hands over in f4s2, just before the Labs
// page: 330 true at 8, 10 miles, SCT120 (no ceiling), 30.18. Centennial's field elevation is 5,885 feet, as in ch4.
//
// Ch 4 chart: FAA Denver VFR Sectional, GeoTIFF from https://aeronav.faa.gov/visual/09-03-2026/sectional-files/Denver.zip (metadata:
// publication 2026-07-09, current through 2026-10-28; Lambert conformal conic, NAD83). Expired: the credit line labels it a historical training
// exhibit, not for navigation (Codex audit 2026-11-07); since 2026-11-08 the alt text and Abby's hook say so too. Cropped to pixels x 14100 to 15850, y 380 to
// 1940 of the full chart and scaled to 1150 x 1025. Points were placed by projecting coordinates into the chart's own georeference, then
// checked by eye against the image and against the Denver Class B legal description, Federal Register 2026-06762 (effective
// 2026-07-09): https://www.federalregister.gov/documents/full_text/text/2026/04/08/2026-06762.txt . Point of Origin 39-48-45N
// 104-39-39W, radials treated as magnetic. Distances below are from the Point of Origin.
//   A  KAPA 39-34-12N 104-50-57W, 17.0 NM at 211 true. Class D "-80" box on the chart (FR 2024-30530: surface to but not including
//      8,000 MSL). Above it Area E, 8,000 to 12,000 (the FAA's Centennial pilot page: "The base of the KDEN Class B airspace over KAPA is 8,000").
//   B  39.396N 104.680W near Franktown, 25.0 NM at 182 true: Area L, 9,000 to 12,000. Chart label 120 over 90 right next to it.
//   C  39.644N 104.190W, 24.0 NM at 115 true: Area M, 10,000 to 12,000. Chart label 120 over 100 in the same piece.
//   D  39.573N 104.560W, 15.1 NM at 162 true: Area E (10 to 20 miles, south of the 090 radial, east of I-25), 8,000 to 12,000.
//      13 NM from Centennial, well outside its Class D. No line of the Class B separates D from Centennial.
//   E  39.869N 104.402W, 12.4 NM at 074 true: Area F (10 to 15 miles between the 025 and 090 radials), 7,000 to 12,000. Label 120 over 70.
//   F  39.891N 104.718W, 5.4 NM at 331 true, on Denver International: Area A, surface to 12,000. Label 120 over SFC.
//   Bennett and Cherry Creek Reservoir were left out on purpose: both sit on a Class D boundary line on this chart.
//
// Ch 9 course to heading (rebuilt 2026-12-24; it was a wind triangle on the old book's route): scene f9s3, Voss's pencil line from near
// Fruita toward Green River. True course 260, wind correction 6 right, variation 10 east, 69 miles: 266 true, 256 magnetic. Miles off
// use ch7's 60 to 1 rule turned around, miles off = degrees off x miles flown / 60, which gives the chapter's own "about 23" (20 degrees)
// and "about 7" (6 degrees). The way home is the reciprocal course, 080, with the same wind and airspeed: the wind angle changes by 180
// degrees, its sine only changes sign, so the correction is the same size the other way. The radial is Red Table's, 103 magnetic with the
// rose turned 12 east (lesson and f9s6). The wind triangle itself, wind speed, airspeed and groundspeed, is the ch10 lab.
//
// Ch 10 wind triangle: the drill's leg after f10s3, Green River to Price. True course 328, 46.1 NM, 105 knots true, wind 230 at 20,
// variation 10 east. Wind angle = wind direction minus course = minus 98. WCA = asin(20 x sin(minus 98) / 105) = minus 10.87, so 11 left.
// 317 true, 307 magnetic. GS = 105 x cos(10.87) minus 20 x cos(minus 98) = 103.12 + 2.78 = 105.90. 46.1 / 105.90 x 60 = 26.1 minutes.
// Back the other way, 148: wind angle 82, WCA 10.87 right, GS = 103.12 minus 2.78 = 100.33. Formulas are the lesson's.
//
// Ch 12 weight and balance: Biscuit's numbers exactly as ch12.js uses them (May 20 sheet: basic empty 1,442 lb at +39.37, moment 56,772;
// front seats +37, rear +73, baggage +95 max 120 lb, fuel +48, 40 gal usable at 6 lb/gal, max 2,300 lb; CG +35.0 to +47.3 at 1,950 lb or
// less, +38.5 to +47.3 at 2,300 lb, straight line between, which is TCDS 3A12's normal category range for the 172N). The meadow load and
// the bag in the lap are scenes f12s5 and f12s6. The third load, three people and full tanks, is made up, and the lab says so.
(function(){
const LABS=(window.HALCYON_LABS=window.HALCYON_LABS||{});
const f0=n=>Math.round(n).toLocaleString("en-US"),f1=n=>n.toFixed(1),f2=n=>n.toFixed(2);
const pad3=n=>String(((Math.round(n)%360)+360)%360||360).padStart(3,"0");

/* ---------- METAR ---------- */
function metar(raw){
  const body=String(raw).replace(/\s+RMK\s[\s\S]*$/,"").trim().split(/\s+/);const o={raw,wind:null,vis:null,visP:false,visM:false,clouds:[],alt:null};
  for(let i=0;i<body.length;i++){const t=body[i];let m;
    if(!o.wind&&(m=t.match(/^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT$/)))o.wind={dir:m[1]==="VRB"?"VRB":+m[1],spd:+m[2],gust:m[3]?+m[3]:null};
    else if(o.vis===null&&/^\d$/.test(t)&&/^\d\/\dSM$/.test(body[i+1]||"")){const [a,b]=body[i+1].replace("SM","").split("/");o.vis=+t+a/b;i++}
    else if(o.vis===null&&(m=t.match(/^([PM])?(\d+)(?:\/(\d+))?SM$/))){o.vis=m[3]?m[2]/m[3]:+m[2];o.visP=m[1]==="P";o.visM=m[1]==="M"}
    else if((m=t.match(/^(FEW|SCT|BKN|OVC|VV)(\d{3})/)))o.clouds.push({c:m[1],h:+m[2]*100});
    else if((m=t.match(/^A(\d{4})$/)))o.alt=+m[1]/100}
  if(!o.wind||o.vis===null||o.alt===null)throw new Error("unreadable");
  const ceil=o.clouds.filter(c=>/BKN|OVC|VV/.test(c.c)).map(c=>c.h);o.ceil=ceil.length?Math.min(...ceil):null;
  const calm=o.wind.dir===0&&o.wind.spd===0;o.calm=calm;return o}
const metarSample="METAR KAPA 101953Z 33008KT 10SM SCT120 04/M06 A3018 RMK AO2 PK WND 32027/1922 SLP243 T00391061"; // ch4, f4s2
const APA=5885; // Centennial's field elevation, feet MSL
const fmtVis=c=>c.visP?"more than 6 statute miles (P6SM)":c.visM?`less than ${c.vis} statute mile`:`${c.vis} statute mile${c.vis===1?"":"s"}`;

LABS.pilot={
4:[{id:"p4chart",kind:"chart",title:"What's over each circle",img:"labs/denver-sectional-kapa.jpg",w:1150,h:1025,
  alt:"A crop of the FAA Denver sectional chart around Centennial Airport, with six lettered points. A historical training exhibit from the edition current through October 28, 2026, not for navigation",
  credit:`<strong>Historical training exhibit. Not for navigation.</strong> FAA Denver Sectional, edition effective July 9, 2026, current only through October 28, 2026, cropped around Centennial. Public domain.`,
  hook:[`That's the real chart, the summer 2026 edition, cut down to the corner around Centennial. It was current only through October 28, 2026, so treat it as a training exhibit, never something to plan a flight with. Six circles. Tell me what's over each one.`,`Floors and ceilings in the blue fractions are MSL, in hundreds of feet. Tap a letter to jump to its question, and zoom in if you need to. If you can do this at the kitchen table, you can do it at 7,500 with the sun in your eyes.`],
  points:[{id:"A",x:179,y:660},{id:"B",x:414,y:954,tag:"l"},{id:"C",x:1055,y:507,tag:"l"},{id:"D",x:565,y:644},{id:"E",x:759,y:128},{id:"F",x:338,y:102}],
  source:`Answers checked against the chart itself and the Denver Class B legal description in Federal Register 2026-06762, effective July 9, 2026.`,
  questions:[
   {id:"a1",pt:"A",type:"choice",q:`Point A is Centennial. What airspace starts at the surface there, and where does it stop?`,
    opts:[`Class D, up to but not including 8,000 MSL`,`Class B, from the surface to 12,000 MSL`,`Class C, from the surface to 8,000 MSL`,`Class D, from the surface to 2,500 AGL`],a:0,
    hints:[`Look for the dashed blue line around the field and the little box next to it.`,`A minus sign in the box means up to but not including.`],
    sol:[`The dashed blue line is Class D. The box says minus 80: up to but not including 8,000 MSL, which is exactly where the Class B starts. Stacked like Legos.`]},
   {id:"a2",pt:"A",type:"number",q:`What's the floor of the Class B over Centennial, in feet MSL?`,a:8000,unit:"feet MSL",
    hints:[`It's the altitude the Class D stops just short of.`],
    sol:[`8,000 MSL, up to 12,000. Field elevation is 5,885, so you have about 2,100 feet between the runway and the shelf. My rule keeps you at 7,700 or lower.`]},
   {id:"b",pt:"B",type:"number",q:`What's the floor of the Class B over point B, in feet MSL?`,a:9000,unit:"feet MSL",
    hints:[`Find the blue fraction in the same piece as B. It's close.`,`Bottom number is the floor, in hundreds of feet.`],
    sol:[`120 over 90: floor 9,000 MSL, ceiling 12,000. B is between the 20 and 30 mile rings south of Denver, where the shelf steps up.`]},
   {id:"c",pt:"C",type:"number",q:`And over point C, out east? Floor in feet MSL.`,a:10000,unit:"feet MSL",
    hints:[`The fraction for C's piece is a little southwest of it.`,`Three digits on the bottom still means hundreds of feet.`],
    sol:[`120 over 100: floor 10,000 MSL. Under that you're out of the Class B, but you're still inside the 30 mile Mode C veil, so the transponder and ADS-B stay on.`]},
   {id:"d",pt:"D",type:"choice",q:`You're over point D at 7,500 MSL. Where are you?`,
    opts:[`Under the Class B. The floor here is 8,000.`,`Inside the Class B, so you need a clearance.`,`Inside Centennial's Class D.`],a:0,
    hints:[`D is between the 10 and 20 mile rings south of Denver. Is there a solid blue line between D and Centennial?`,`There isn't. Same piece as Centennial, same floor.`],
    sol:[`D is in the same piece of the Class B as Centennial, floor 8,000. At 7,500 you're 500 feet under it, which is legal and a little closer than I like. It's also miles from the dashed Class D line.`]},
   {id:"e",pt:"E",type:"choice",q:`Same altitude, 7,500 MSL, over point E. Where are you now?`,
    opts:[`Under the Class B. The floor here is 8,000.`,`Inside the Class B. The floor here is 7,000, so you need a clearance.`,`Above the Class B.`],a:1,
    hints:[`Find the fraction right next to E.`],
    sol:[`120 over 70: floor 7,000. At 7,500 you're 500 feet inside it without a clearance. Same altitude as D, different answer. Check the floor of every piece you'll cross, not just the one over the airport.`]},
   {id:"f",pt:"F",type:"choice",q:`Point F is on Denver International. Where does the Class B start there?`,
    opts:[`At the surface`,`7,000 MSL`,`8,000 MSL`,`12,000 MSL`],a:0,
    hints:[`Look for the fraction with letters on the bottom instead of numbers.`],
    sol:[`120 over SFC: the surface area around the big airport goes from the ground to 12,000. That's the bottom tier of the upside down wedding cake.`]}
  ]},
 {id:"p4metar",kind:"live",title:"Decode Centennial, right now",
  hook:[`This one's real. It's Centennial, as of the last hour or so, and it doesn't care whether you've had coffee.`,`Take it apart a group at a time. Wind, visibility, ceiling, altimeter. Those four are what I'd ask you for before we walk to the airplane.`],
  live:{url:"/api/metar?ids=KAPA",sample:metarSample,parse:metar,sampleNote:"The live feed didn't answer, so here's the 12:53 report from this chapter. The lab works the same way.",
    show:c=>`Everything after RMK is remarks. You can skip them for this.`,
    tests:[["METAR KAPA 111753Z 21017G22KT 10SM FEW070 SCT130 SCT200 25/04 A2987 RMK AO2 PK WND 23029/1716",c=>c.wind.dir===210&&c.wind.spd===17&&c.wind.gust===22&&c.vis===10&&c.ceil===null&&c.alt===29.87],
      ["METAR KDEN 010000Z VRB03KT P6SM BKN012 OVC030 10/05 A3001",c=>c.wind.dir==="VRB"&&c.visP&&c.vis===6&&c.ceil===1200],
      ["METAR KAPA 010000Z 00000KT 1 1/2SM BR VV002 05/05 A2990",c=>c.calm&&c.vis===1.5&&c.ceil===200&&c.alt===29.9],
      ["SPECI KAPA 010000Z 36010KT M1/4SM FG OVC001 02/02 A3010",c=>c.wind.dir===360&&c.vis===0.25&&c.ceil===100],
      ["METAR KAPA 010000Z AUTO 18005KT 10SM CLR 20/M02 A3012 RMK AO2 SLP100",c=>c.ceil===null&&c.clouds.length===0&&c.alt===30.12]]},
  source:`Live METAR from aviationweather.gov, the NWS Aviation Weather Center. Decoding follows the FAA Aviation Weather Handbook, FAA-H-8083-28B, chapter 24.`,
  questions:[
   {id:"wdir",type:"number",kb:"text",q:`Which way is the wind coming from, in degrees? Type <b>calm</b> or <b>VRB</b> if that's what it says.`,unit:"degrees true",
    check:(v,c)=>{const s=String(v).trim().toLowerCase();if(c.wind.dir==="VRB")return /^(vrb|variable)/.test(s);if(c.calm)return /^(calm|0+)$/.test(s);const n=HalcyonLab.num(v);return n!==null&&n===c.wind.dir},
    show:c=>c.wind.dir==="VRB"?"Variable (VRB)":c.calm?"Calm":`${String(c.wind.dir).padStart(3,"0")} degrees true`,
    hints:[`It's the first group after the date and time, the one ending in KT.`,`The first three digits are the direction the wind blows from, in degrees true. METAR winds are true, not magnetic.`],
    sol:c=>[`The wind group is <b>${c.raw.match(/\b(\d{3}|VRB)\d{2,3}(G\d{2,3})?KT\b/)[0]}</b>. ${c.wind.dir==="VRB"?"VRB means the direction is variable.":c.calm?"Five zeros means calm.":`The first three digits, ${String(c.wind.dir).padStart(3,"0")}, are where it's coming from, in degrees true.`} The ATIS and the tower give you magnetic. The METAR doesn't.`]},
   {id:"wspd",type:"number",q:`How fast is the steady wind, in knots? Leave the gust out.`,unit:"knots",a:c=>c.wind.spd,tol:0,
    hints:[`Same group. The two digits after the direction are the speed.`,`A G and more digits would be the gust. The question wants the number before the G.`],
    sol:c=>[`Steady wind ${c.wind.spd} knots${c.wind.gust?`, gusting ${c.wind.gust}. Plan your crosswind on the gust, not the steady number`:". No gust reported"}.`]},
   {id:"vis",type:"number",kb:"text",q:`What's the visibility, in statute miles? Fractions are fine, like 1 1/2.`,unit:"SM",
    check:(v,c)=>{const s=String(v).trim().toLowerCase();if(c.visP&&/^(p6|6\+|>\s*6|more than 6|greater than 6)/.test(s))return true;const n=HalcyonLab.num(v);return n!==null&&Math.abs(n-c.vis)<0.01},
    show:fmtVis,
    hints:[`Look for the group ending in SM.`,`P6SM means more than six. A number and a fraction can be split across two groups, like 1 1/2SM.`],
    sol:c=>[`Visibility is ${fmtVis(c)}. ${c.vis<3?"Under 3 miles is under basic VFR in controlled airspace near the surface. We'd be staying on the ground.":"That's at least the 3 miles basic VFR wants here."}`]},
   {id:"ceil",type:"number",kb:"text",q:`What's the ceiling, in feet above the ground? If there isn't one, type <b>none</b>.`,unit:"feet AGL",
    check:(v,c)=>{const s=String(v).trim().toLowerCase();if(c.ceil===null)return /^(none|no( ceiling)?|nil|n\/?a|unlimited|clear)$/.test(s);const n=HalcyonLab.num(v);return n!==null&&n===c.ceil},
    show:c=>c.ceil===null?"None":`${f0(c.ceil)} feet AGL`,
    hints:[`A ceiling is the lowest layer that's broken (BKN) or overcast (OVC), or a vertical visibility (VV). FEW and SCT don't count.`,`Cloud heights are three digits in hundreds of feet above the ground. 004 is 400 feet. 120 is 12,000.`],
    sol:c=>[c.clouds.length?`Layers: ${c.clouds.map(x=>`${x.c} at ${f0(x.h)}`).join(", ")}. `+(c.ceil===null?`None of them are broken or overcast, so there's no ceiling.`:`The lowest broken, overcast, or vertical visibility layer is at ${f0(c.ceil)} feet AGL. That's the ceiling.`):`No cloud layers reported, so there's no ceiling.`,`Heights in a METAR are above the ground. Add Centennial's field elevation, 5,885, to get MSL${c.ceil===null?"":`: ${f0(c.ceil)} + 5,885 = ${f0(c.ceil+APA)}`}.`]},
   {id:"alt",type:"number",q:`What's the altimeter setting, in inches of mercury?`,unit:"inHg",a:c=>c.alt,tol:0.005,
    hints:[`It's the group that starts with A.`,`A3021 means 30.21. Put the decimal point after the first two digits.`],
    sol:c=>[`A${String(Math.round(c.alt*100))} is ${c.alt.toFixed(2)} inches. That's what goes in the Kollsman window, and what you'd use for pressure altitude: 29.92 minus the setting, times 1,000, added to field elevation. For this report that's about ${f0(APA+Math.round((29.92-c.alt)*1000))} feet.`]}
  ]}
],

9:[{id:"p9hdg",kind:"calc",mentor:"Sasha Lennox",after:"f9s6",title:"From a pencil line to a heading",
  hook:[`A pencil line isn't a heading. The line's drawn from true north. The wind's pushing on you. And your compass points at a different north altogether.`,`Here's one, out of Fruita toward Green River. 260 true, 69 miles, six right for the wind, ten east. Work it. Then get it wrong on purpose and look at how far off you end up.`],
  inputs:[{id:"tc",label:"True course",min:1,max:360,step:1,value:260,unit:"°"},{id:"wca",label:"Wind correction (right is plus, left is minus)",min:-30,max:30,step:1,value:6,unit:"°"},{id:"vr",label:"Variation (east is plus, west is minus)",min:-20,max:20,step:1,value:10,unit:"°"},{id:"fly",label:"Heading you actually fly, magnetic",min:1,max:360,step:1,value:256,unit:"°"},{id:"nm",label:"Leg length",min:5,max:200,step:1,value:69,unit:"NM"}],
  presets:[{label:"Fruita toward Green River",v:{tc:260,wca:6,vr:10,fly:256,nm:69}}],
  compute:v=>{const th=v.tc+v.wca,mh=th-v.vr,err=((v.fly-mh)%360+540)%360-180,far=Math.abs(err)>30,off=Math.abs(err)*v.nm/60;
    // drawing: a rose with true north up. The magnetic north line sits east of it by the variation.
    const r=Math.PI/180,X=(d,R)=>(125+R*Math.sin(d*r)).toFixed(1),Y=(d,R)=>(125-R*Math.cos(d*r)).toFixed(1);
    const ln=(d,R,col,w,dash)=>`<line x1="125" y1="125" x2="${X(d,R)}" y2="${Y(d,R)}" stroke="${col}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:""}/>`;
    const tip=(d,R,col)=>`<polygon points="${X(d,R)},${Y(d,R)} ${X(d-5,R-13)},${Y(d-5,R-13)} ${X(d+5,R-13)},${Y(d+5,R-13)}" fill="${col}"/>`;
    const key=(y,col,t,dash)=>`<line x1="258" y1="${y-4}" x2="284" y2="${y-4}" stroke="${col}" stroke-width="3"${dash?` stroke-dasharray="${dash}"`:""}/><text x="292" y="${y}" font-size="13" fill="currentColor">${t}</text>`;
    const svg=`<svg viewBox="0 0 500 250" role="img" aria-label="Compass rose. True course ${pad3(v.tc)}, true heading ${pad3(th)}, magnetic heading ${pad3(mh)}, heading flown ${pad3(v.fly)} magnetic"><circle cx="125" cy="125" r="100" fill="none" stroke="currentColor" opacity=".35"/>${ln(0,100,"currentColor",1.5)}${ln(v.vr,100,"#c9952f",2,"3 4")}${ln(v.tc,96,"currentColor",2,"8 5")}${ln(th,96,"#3b8da1",3)}${tip(th,100,"#3b8da1")}${err?ln(v.fly+v.vr,80,"#c0473b",3)+tip(v.fly+v.vr,84,"#c0473b"):""}<text x="125" y="17" font-size="12" text-anchor="middle" fill="currentColor">True north</text>${key(60,"#c9952f","Magnetic north","3 4")}${key(90,"currentColor",`Course ${pad3(v.tc)} true`,"8 5")}${key(120,"#3b8da1",`Hold ${pad3(mh)} magnetic`)}${err?key(150,"#c0473b",`You're flying ${pad3(v.fly)}`):""}</svg>`;
    return {rows:[["True heading",pad3(th)],["Magnetic heading",pad3(mh)],["Flying off by",err?`${Math.abs(err)}° ${err>0?"right":"left"}`:"0°",err?"bad":"good"],["Miles off at the end",far?"too far to use the rule":err?`about ${f1(off)}`:"0",err?"bad":"good"]],svg,
      note:err?`The miles use the 60 to 1 rule: degrees off × miles flown ÷ 60. It's a rule of thumb for small angles.`:`Right on it. Deviation, off the compass card, still comes last.`}},
  source:`Course, wind correction, variation and distance from chapter 9. Miles off by the 60 to 1 rule from chapter 7. Practice only, not for navigation.`,
  questions:[
   {id:"add",type:"number",q:`Somebody adds the ten east instead of taking it off, and holds 276. After 69 miles, about how many miles off the line are they?`,a:23,tol:0.7,unit:"miles",
    hints:[`Set the heading you actually fly to 276 and read the last box.`,`By hand: degrees off, times miles flown, divided by 60.`],
    sol:[`260 + 6 = 266 true. East comes off: 266 minus 10 = 256. So 276 is 20 degrees wrong. 20 × 69 ÷ 60 = 23 miles. That's a different valley.`]},
   {id:"wind",type:"number",q:`Somebody else takes the ten off and leaves the wind for later. They hold 250. About how many miles off?`,a:6.9,tol:0.35,unit:"miles",
    hints:[`250 against 256. How many degrees is that?`],
    sol:[`6 degrees. 6 × 69 ÷ 60 = 6.9, about 7 miles. Smaller mistake. You'd still be looking for an airport that isn't under you.`]},
   {id:"hometh",type:"number",kb:"text",q:`Now come home on the same line, 080 true. Same wind, same airspeed. What's your true heading?`,a:74,tol:0,unit:"degrees",
    hints:[`Going out, the wind was on your right, so you corrected right. Turn around. Which side is it on now?`,`Same six degrees, other way. Left is minus.`],
    sol:[`The wind that was on your right is on your left now. Same airspeed, so it's the same six degrees, only to the left. 080 minus 6 = 074 true.`]},
   {id:"homemh",type:"number",kb:"text",q:`And the magnetic heading home?`,a:64,tol:0,unit:"degrees",
    hints:[`Variation didn't turn around with you. It's still ten east.`],
    sol:[`074 minus 10 = 064. The wind correction changes sides when you turn around. East variation comes off either way.`]},
   {id:"radial",type:"number",q:`Now go the other way, magnetic to true. Red Table's rose is turned 12 degrees east. You want to draw its 103 radial with a plotter, off true north. What true direction do you draw it at?`,a:115,tol:0,unit:"degrees true",
    hints:[`True to magnetic, you take east off. You're going from magnetic back to true.`],
    sol:[`103 + 12 = 115 true. Same arithmetic, run backward. Or lay it on the station's own rose, which is already turned, and draw 103.`]}
  ]}],

10:[{id:"p10wind",kind:"calc",mentor:"Sasha Lennox",after:"f10s3",title:"The wind triangle",
  hook:[`Three arrows, tip to tail. Your heading and airspeed. The wind. What's left is your track and your groundspeed.`,`Green River to Price. Course 328 true, 46.1 miles, 105 knots, wind from 230 at 20, ten east. Do it on paper with the sine and the cosine. Then look at the picture. If your answer turns you away from the wind, it's wrong.`],
  inputs:[{id:"tc",label:"True course",min:1,max:360,step:1,value:328,unit:"°"},{id:"tas",label:"True airspeed",min:60,max:180,step:1,value:105,unit:"kt"},{id:"wd",label:"Wind from, true",min:1,max:360,step:1,value:230,unit:"°"},{id:"ws",label:"Wind speed",min:0,max:50,step:1,value:20,unit:"kt"},{id:"vr",label:"Variation (east is plus, west is minus)",min:-20,max:20,step:1,value:10,unit:"°"},{id:"nm",label:"Leg length",min:5,max:200,step:0.1,value:46.1,unit:"NM"}],
  presets:[{label:"Green River to Price",v:{tc:328,tas:105,wd:230,ws:20,vr:10,nm:46.1}}],
  compute:v=>{const r=Math.PI/180,wa=(v.wd-v.tc)*r,wca=Math.asin(v.ws*Math.sin(wa)/v.tas)/r,gs=v.tas*Math.cos(wca*r)-v.ws*Math.cos(wa),w=Math.round(wca),th=v.tc+w;
    // drawing: north up. Heading and airspeed from the start, the wind from the end of that, and the track closes it. Scaled to fit.
    const pt=(d,n,o=[0,0])=>[o[0]+n*Math.sin(d*r),o[1]-n*Math.cos(d*r)],A=pt(v.tc+wca,v.tas),B=pt(v.wd+180,v.ws,A),P=[[0,0],A,B],lo=k=>Math.min(...P.map(p=>p[k])),hi=k=>Math.max(...P.map(p=>p[k]));
    const sc=200/Math.max(hi(0)-lo(0),hi(1)-lo(1)),Z=p=>[125+(p[0]-(lo(0)+hi(0))/2)*sc,125+(p[1]-(lo(1)+hi(1))/2)*sc],n1=x=>x.toFixed(1);
    const arrow=(a,b,col,dash)=>{const [x1,y1]=Z(a),[x2,y2]=Z(b),len=Math.hypot(x2-x1,y2-y1);if(len<1)return "";const ux=(x2-x1)/len,uy=(y2-y1)/len,h=Math.min(12,len),bx=x2-ux*h,by=y2-uy*h;return `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(bx)}" y2="${n1(by)}" stroke="${col}" stroke-width="3"${dash?` stroke-dasharray="${dash}"`:""}/><polygon points="${n1(x2)},${n1(y2)} ${n1(bx-uy*5)},${n1(by+ux*5)} ${n1(bx+uy*5)},${n1(by-ux*5)}" fill="${col}"/>`};
    const key=(y,col,t,dash)=>`<line x1="258" y1="${y-4}" x2="284" y2="${y-4}" stroke="${col}" stroke-width="3"${dash?` stroke-dasharray="${dash}"`:""}/><text x="292" y="${y}" font-size="13" fill="currentColor">${t}</text>`;
    const side=w?`${Math.abs(w)}° ${w>0?"right":"left"}`:"0°",svg=`<svg viewBox="0 0 500 250" role="img" aria-label="Wind triangle, north up. Heading ${pad3(th)} true at ${v.tas} knots, wind from ${pad3(v.wd)} at ${v.ws}, track ${pad3(v.tc)} at ${f1(gs)} knots">${arrow([0,0],B,"currentColor","8 5")}${arrow([0,0],A,"#3b8da1")}${arrow(A,B,"#c9952f")}${key(60,"#3b8da1",`Heading ${pad3(th)} true, ${v.tas} kt`)}${key(90,"#c9952f",`Wind from ${pad3(v.wd)}, ${v.ws} kt`)}${key(120,"currentColor",`Track ${pad3(v.tc)}, ${f1(gs)} kt`,"8 5")}<text x="258" y="160" font-size="12" fill="currentColor">True north is up.</text></svg>`;
    return {rows:[["Wind correction, exactly",`${f2(Math.abs(wca))}°${w?wca>0?" right":" left":""}`],["To the nearest degree",side],["True heading",pad3(th)],["Magnetic heading",pad3(th-v.vr)],["Groundspeed",`${f1(gs)} kt`],["Time",`${f1(v.nm/gs*60)} min`]],svg,
      note:gs>v.tas+0.05?`The wind's helping. Groundspeed is ${f1(gs-v.tas)} knots over your airspeed.`:gs<v.tas-0.05?`The wind's costing you ${f1(v.tas-gs)} knots.`:`Groundspeed and airspeed come out the same.`}},
  source:`The leg and the formulas are chapter 10's. Practice only, not for navigation.`,
  questions:[
   {id:"wca",type:"number",kb:"text",q:`What's the wind correction angle? Left is minus.`,a:-10.87,tol:0.15,unit:"degrees",
    check:v=>{const t=String(v).trim().toLowerCase().replace(/^minus\s*/,"-"),m=t.match(/^(-?[\d.]+)\s*(?:°|degrees?|deg)?\s*(l|left|r|right)?$/);if(!m)return false;const n=m[2]?(m[2][0]==="l"?-1:1)*Math.abs(+m[1]):+m[1];return Math.abs(n+10.87)<=0.15+1e-9},
    hints:[`Wind angle first: wind direction minus true course. 230 minus 328.`,`Then the inverse sine of 20 × sin(wind angle) ÷ 105.`],
    sol:[`Wind angle: 230 minus 328 = minus 98 degrees. sin(minus 98°) = minus 0.9903. 20 × minus 0.9903 = minus 19.81. ÷ 105 = minus 0.1886. The inverse sine is minus 10.87, so 11 degrees left. The wind's on your left, and you turn into it.`]},
   {id:"mh",type:"number",q:`Round that to a whole degree. What's the magnetic heading?`,a:307,tol:0.2,unit:"degrees",
    hints:[`Course and correction give you true heading. Then the variation.`,`East is least.`],
    sol:[`328 minus 11 = 317 true. 317 minus 10 = 307 magnetic. The compass card still comes after that.`]},
   {id:"gs",type:"number",q:`What's the groundspeed, to the nearest knot?`,a:105.9,tol:0.5,unit:"knots",
    hints:[`105 × cos(correction), minus 20 × cos(wind angle).`,`The cosine of minus 98 degrees is negative. Minus a minus adds.`],
    sol:[`105 × cos(10.87°) = 103.12. 20 × cos(minus 98°) = minus 2.78. 103.12 minus minus 2.78 = 105.90, so 106 knots. Measured from your course, the wind's 98 degrees off, a little past square, so it pushes you along a bit. That's the extra.`]},
   {id:"time",type:"number",q:`46.1 miles. How many minutes?`,a:26.1,tol:0.2,unit:"minutes",
    hints:[`Distance divided by groundspeed is hours. Times 60.`],
    sol:[`46.1 ÷ 105.90 = 0.4353 hours. × 60 = 26.1 minutes.`]},
   {id:"back",type:"number",q:`Turn it around on paper. Price to Green River, 148 true, same wind, same airspeed. What's the groundspeed now?`,a:100.33,tol:0.5,unit:"knots",
    hints:[`Set the true course to 148, or do it again by hand. The wind angle is 230 minus 148.`,`82 degrees. The cosine's positive this time, so it comes off.`],
    sol:[`Wind angle 82. The correction's the same size, 10.87, only right. 105 × cos(10.87°) = 103.12. 20 × cos(82°) = 2.78. 103.12 minus 2.78 = 100.33, so 100 knots. Same wind, almost six knots slower. Don't use the trip out to time the trip back.`]}
  ]}],

12:[{id:"p5wb",kind:"calc",mentor:"Callum Brody",after:"f12s12",title:"Load Biscuit",
  hook:[`Biscuit's weight and balance sheet, as a calculator. Her empty weight, the arms and the envelope.`,`Start with two up front, a bag in back and thirty four gallons, because I've worked that one by hand and I know how it comes out. Then put the bag in somebody's lap. Then three people and full tanks. I made that last one up, for practice. Don't trust the dot more than your own arithmetic.`],
  inputs:[{id:"front",label:"Front seats",min:0,max:400,step:1,value:353,unit:"lb"},{id:"rear",label:"Rear seats",min:0,max:400,step:1,value:0,unit:"lb"},{id:"bag",label:"Baggage",min:0,max:120,step:1,value:31,unit:"lb"},{id:"fuel",label:"Fuel",min:0,max:40,step:0.5,value:34,unit:"gal"}],
  presets:[{label:"Two and a bag",v:{front:353,rear:0,bag:31,fuel:34}},{label:"The bag in a lap",v:{front:384,rear:0,bag:0,fuel:34}},{label:"Three and full tanks",v:{front:308,rear:185,bag:40,fuel:40}}],
  compute:v=>{const it=[[1442,39.37],[v.front,37],[v.rear,73],[v.bag,95],[v.fuel*6,48]];const W=it.reduce((a,x)=>a+x[0],0);const M=56772+it.slice(1).reduce((a,x)=>a+x[0]*x[1],0);const cg=M/W;
    const fwd=W<=1950?35:35+(W-1950)*0.01;const zW=W-v.fuel*6,zcg=(M-v.fuel*6*48)/zW;const over=W>2300,fwdOut=cg<fwd-1e-9,aftOut=cg>47.3+1e-9;
    const ok=!over&&!fwdOut&&!aftOut;
    const X=c=>40+(c-34)/(48.5-34)*440,Y=w=>210-(w-1400)/(2400-1400)*190;
    const env=[[35,1400],[35,1950],[38.5,2300],[47.3,2300],[47.3,1400]].map(([c,w])=>`${X(c).toFixed(1)},${Y(w).toFixed(1)}`).join(" ");
    const svg=`<svg viewBox="0 0 500 240" role="img" aria-label="CG envelope with the current load at ${f2(cg)} inches and ${f0(W)} pounds"><polygon points="${env}" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="2"/><g font-size="11" fill="currentColor" opacity=".7">${[35,38,41,44,47].map(c=>`<text x="${X(c)}" y="230" text-anchor="middle">${c}</text>`).join("")}${[1500,1800,2100,2300].map(w=>`<text x="34" y="${Y(w)+4}" text-anchor="end">${w}</text>`).join("")}<text x="260" y="15" text-anchor="middle">Weight (lb) up, CG (inches aft of datum) across</text></g><line x1="${X(zcg)}" y1="${Y(zW)}" x2="${X(cg)}" y2="${Y(W)}" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/><circle cx="${X(zcg)}" cy="${Y(zW)}" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${X(Math.min(48.5,Math.max(34,cg)))}" cy="${Y(Math.min(2400,W))}" r="7" fill="${ok?"#2e7350":"#c0392b"}" stroke="#fff" stroke-width="2"/></svg>`;
    return {rows:[["Total weight",f0(W)+" lb",over?"bad":""],["Total moment",f0(M)+" lb-in"],["CG",f2(cg)+" in",fwdOut||aftOut?"bad":"good"],["Forward limit here",f2(fwd)+" in"],["Aft limit","47.30 in"],["Room to max gross",f0(2300-W)+" lb",over?"bad":""]],svg,
      note:over?`Over 2,300 lb by ${f0(W-2300)} lb. Not legal to fly.`:aftOut?`CG is aft of 47.3. Not legal, and the dangerous side to be on.`:fwdOut?`CG is forward of the limit at this weight.`:`Inside the envelope. The hollow dot is the same load with the fuel burned off.`,noteCls:ok?"good":"bad"}},
  source:`Biscuit's numbers are chapter 12's: 1,442 lb empty, moment 56,772, and the arms on her sheet. The CG range is the normal category range for the 172N in FAA Type Certificate Data Sheet 3A12. Practice only. Use the airplane's own paperwork to fly.`,
  questions:[
   {id:"two",type:"number",q:`Two up front, 178 and 175 pounds. A 31 pound bag in the baggage area. 34 gallons usable. What's the CG, in inches aft of the datum?`,a:40.67,tol:0.05,unit:"inches",
    hints:[`Tap "Two and a bag" and read the CG, then check it by hand.`,`Moments: 56,772 empty, 353 × 37, 31 × 95, 204 × 48.`],
    sol:[`56,772 + 13,061 + 2,945 + 9,792 = 82,570 pound inches. 1,442 + 353 + 31 + 204 = 2,030 pounds. 82,570 ÷ 2,030 = 40.67 inches. The forward limit at 2,030 is 35.80 and the aft is 47.3, so it's inside, 270 pounds under gross.`]},
   {id:"lap",type:"number",q:`Now somebody wants that bag in their lap. Move the 31 pounds from the baggage area at 95 to the front seat at 37. What's the new CG?`,a:39.79,tol:0.05,unit:"inches",
    hints:[`Tap "The bag in a lap", or use the weight shift: CG change = weight moved × distance ÷ total weight.`,`31 pounds moving 58 inches forward.`],
    sol:[`31 × 58 = 1,798. ÷ 2,030 = 0.886 inches forward. 40.675 minus 0.886 = 39.79, or by moments 82,570 minus 1,798 = 80,772, ÷ 2,030 = 39.79. Still inside, and still wrong: thirty one pounds loose in a lap, a foot from the yoke.`]},
   {id:"three",type:"choice",q:`Three people this time: 308 pounds up front, 185 in back, 40 pounds of bags, full tanks. Legal, on paper?`,
    opts:[`No. It's over 2,300 pounds.`,`Yes. Under gross, and the CG is inside the envelope.`,`No. The CG is aft of 47.3.`],a:1,
    hints:[`Tap "Three and full tanks" and look at the weight and the CG.`,`Check the weight against 2,300, then the CG against both limits at that weight.`],
    sol:[`1,442 + 308 + 185 + 40 + 240 = 2,215 pounds. Moments: 56,772 + 11,396 + 13,505 + 3,800 + 11,520 = 96,993. 96,993 ÷ 2,215 = 43.79 inches, inside 35.0 + 2.65 = 37.65 forward and 47.3 aft. Legal on paper. Whether she'd climb well off a high field on a hot day, 85 pounds under gross, is a performance question. The sheet doesn't answer it.`]}
  ]}]
};
})();
