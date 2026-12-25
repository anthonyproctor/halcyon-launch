// Caution Three (AFOQT, course id rally) labs: optional hands-on work, registered by chapter number. Engine: lab.js. Noa's voice, one
// person listening. The drills, cards and practice sets do speed. These do one thing slowly, a step at a time. Every answer is worked out
// again, a second way, in labs.test.mjs beside this file. lab.after is the decision a lab waits for (labLocked in engine.js).
//
// Ch 1, one page of the roadbook: how to read a page is the lesson's first section, and the back page table is scene f1s6. The page itself is
// made up for practice, and the lab says so. No caution three on it: that belongs to the story.
// Ch 4, load the airplane: the lesson's seesaw (weight times distance has to match). Barbara's 2.5 tons, forty people and the thirty feet are
// scenes f4s1 to f4s3. The distances from the wing and the 175 pounds a person are made up, and the lab says so. Tons are 2,000 pounds.
// Ch 5, plan one stage: 268 kilometers, 45 liters a hundred and 125 in the tank are scenes f5s1 and f5s2. The soft stretch is made up.
// Average speed is all the distance over all the time, as the lesson has it.
// Ch 7, read the report: the commission's words from scene f7s1, whole, cut into numbered lines. It asks only what the page says and doesn't
// say. It must never hint at why the books were collected, because Noa hasn't got there yet.
// Ch 11, rate all five: the test's Situational Judgment part, by the ch5 lesson's method (read all five, find the two ends, put the rest in
// between). Both situations are made up. Nobody publishes how that part is scored, and the lab says so.
(function(){
const f1=n=>n.toFixed(1),mentor="Noa Winslow",neg=(n,d)=>(n<0?"minus ":"")+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const hm=h=>{const m=Math.round(h*60);return `${Math.floor(m/60)} h ${m%60} min`};

const page={id:"rlpage",kind:"evidence",mentor,title:"One page, by yourself",
  hook:[`Here's a page. I made it up, so nobody's driving it, and you can take as long as you want.`,`Find your box first. Match the number on the dash, every digit. Then put your finger on that row and go straight across. One mark means lift, and two means brake.`],
  files:[{name:"The page.csv",text:`Box,Total km,Since last,Heading,What,Marks
61,71.30,0.85,190,Straight on past the dead tree,
62,72.05,0.75,205,Fork. Keep right,
63,72.50,0.45,205,Dip in the road,!
64,72.95,0.45,295,Right at the white stones,
65,74.15,1.20,295,Top of a hill. The road gets narrow,!!
66,74.51,0.36,250,Left before the well,
67,75.41,0.90,250,Two ruts. Stay in the left one,!
68,75.91,(orange juice),270,Dry riverbed. Step in the middle,!!
69,77.51,1.60,270,Tent. Checkpoint,`},
    {name:"The back page.csv",text:`Started,Bikes,Cars,Trucks
1 to 50,2:50,3:12,3:40
51 to 100,2:58,3:20,3:48
101 to 150,3:06,3:28,3:56`}],
  source:`A practice page, laid out like the ones in chapter 1. The back page table is the one from the first afternoon.`,
  questions:[
   {id:"box",type:"choice",q:`The dash says 74.15. What do you say?`,opts:[`"Left before the well."`,`"Right at the white stones."`,`"Top of a hill, it gets narrow, caution two."`,`"Riverbed, step in the middle, caution two."`],a:2,
    hints:[`Go down the Total km column till every digit matches.`,`74.51 isn't 74.15.`],
    sol:[`74.15 is box 65. Straight across, it's the top of a hill, and it gets narrow, and there are two marks. If you said left before the well, you read 74.51. It's got all the same numbers in it, and that's how it gets you.`]},
   {id:"juice",type:"number",q:`Somebody got orange juice on box 68. How far is it from the box before?`,a:0.5,tol:0.001,unit:"km",
    hints:[`You've still got the totals.`,`This box's total, take away the last box's total.`],
    sol:[`75.91 take away 75.41 is 0.50. So it's half a kilometer. The totals only go up, so you can always get the other column back.`]},
   {id:"left",type:"number",q:`You're at the white stones. How far to the tent?`,a:4.56,tol:0.001,unit:"km",
    hints:[`It's the end, take away where you are.`,`Box 69 and box 64.`],
    sol:[`77.51 take away 72.95 is 4.56 kilometers. Check it the long way, if you want. 1.20 and 0.36 and 0.90 and 0.50 and 1.60 come to the same thing.`]},
   {id:"turn",type:"number",q:`At box 66 you go left. How many degrees is it, off the heading you were on?`,a:45,tol:0,unit:"degrees",
    hints:[`You want the heading on box 66 and the one on the box before it.`],
    sol:[`You were on 295, and now you're on 250. That's 45, and the number went down, so it's to the left. That's half of a square corner.`]},
   {id:"brake",type:"number",q:`How many times on this page do you tell him to brake?`,a:2,tol:0,unit:"times",
    hints:[`One mark's only a lift.`,`Go down the Marks column and count the ones with two.`],
    sol:[`Twice. The hill, in box 65, and the riverbed, in box 68. The dip and the ruts have one mark each, and that's a lift.`]},
   {id:"out",type:"text",q:`Say you're a car, you started 63rd, and you left at 3:10. What time are you out of the race?`,a:"6:30",alt:["6.30","6:30 pm","630"],
    hints:[`It's on the back page. Find your row first, and then find your column.`,`51 to 100, and cars. Then add it to 3:10.`],
    sol:[`The row's 51 to 100 and the column's cars, so you get 3 hours and 20 minutes. From 3:10, that's 6:30. If you got 6:08, you're a bike. If you got 6:22, you're in the row above.`]}
  ]};

const load={id:"rlload",kind:"calc",mentor,after:"f4s4",title:"Where everybody sits",
  hook:[`It's a seesaw, so it's weight times distance. Do each thing by itself, and then add them up. Behind the wing is plus. In front of it is minus.`,`Barbara's two and a half tons. I figured a hundred and seventy five pounds for each of us. Nobody ever told me how far back we were, so I made up the feet.`],
  inputs:[{id:"car",label:"Car",min:0,max:5,step:0.1,value:2.5,unit:"tons"},{id:"cd",label:"Car, feet behind the wing (in front is minus)",min:-40,max:50,step:1,value:40,unit:"ft"},{id:"n",label:"People",min:0,max:60,step:1,value:40,unit:""},{id:"pd",label:"People, feet behind the wing (in front is minus)",min:-40,max:50,step:1,value:36,unit:"ft"}],
  presets:[{label:"Everybody in the back",v:{car:2.5,cd:40,n:40,pd:36}},{label:"Just the car",v:{car:2.5,cd:40,n:0,pd:0}}],
  compute:v=>{const pw=v.n*175/2000,cm=v.car*v.cd,pm=pw*v.pd,m=cm+pm,even=Math.abs(m)<0.05,t=Math.max(-12,Math.min(12,m/18)),r=t*Math.PI/180;
    // drawing: nose on the left, tail on the right. The plank tips toward the heavy end; 1 foot is 4 units.
    const at=(d,up)=>[250+d*4*Math.cos(r)+up*Math.sin(r),112+d*4*Math.sin(r)-up*Math.cos(r)].map(x=>x.toFixed(1)),A=at(-52,0),B=at(52,0);
    const blob=(d,w,lab,col,up,under)=>{if(!w)return "";const [x,y]=at(d,up),s=8+w*2.2,[lx,ly]=under?at(d,-27):[x,(+y-s-5).toFixed(1)];return `<circle cx="${x}" cy="${y}" r="${s.toFixed(1)}" fill="${col}"/><text x="${lx}" y="${ly}" font-size="22" text-anchor="middle" fill="currentColor">${lab}</text>`};
    const svg=`<svg viewBox="0 0 500 210" role="img" aria-label="A seesaw with the nose on the left and the tail on the right. ${even?"It's level.":m>0?"The tail end is down.":"The nose end is down."}"><line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><polygon points="250,115 234,155 266,155" fill="currentColor" opacity=".55"/><text x="250" y="178" font-size="22" text-anchor="middle" fill="currentColor">the wing</text><text x="20" y="202" font-size="22" fill="currentColor">nose</text><text x="480" y="202" font-size="22" text-anchor="end" fill="currentColor">tail</text>${blob(v.cd,v.car,"car","#3b8da1",16,Math.abs(v.cd)>8)}${blob(v.pd,pw,"people","#c9952f",v.car&&Math.abs(v.cd-v.pd)<14?50:16)}</svg>`;
    return {rows:[["People weigh",`${pw.toFixed(2)} tons`],["Car, weight times distance",neg(cm,1)],["People, weight times distance",neg(pm,1)],["All of it, in ton feet",neg(m,1),even?"":m>0?"bad":"mid"]],svg,
      note:even?`It's even.`:m>0?`Tail heavy. The nose wants to come up.`:`Nose heavy. A little of that is how you want it.`,noteCls:m>0.05?"bad":""}},
  source:`The seesaw is chapter 4's lesson. The car, the forty people and the thirty feet are from the story. The other distances and the weight of a person are made up. A ton here is 2,000 pounds.`,
  questions:[
   {id:"car",type:"number",q:`Do the car first. She's 2.5 tons, and she's 40 feet behind the wing. What's her weight times her distance?`,a:100,tol:0,unit:"ton feet",
    hints:[`Just multiply.`],
    sol:[`2.5 times 40 is 100. It's behind the wing, so it's plus.`]},
   {id:"ppl",type:"number",q:`Forty of us, at 175 pounds. How many tons is that?`,a:3.5,tol:0.01,unit:"tons",
    hints:[`Get the pounds first.`,`There are 2,000 pounds in a ton.`],
    sol:[`40 times 175 is 7,000 pounds. 7,000 over 2,000 is 3.5 tons. We weighed more than the car did, and we'd all run to the back of it to help.`]},
   {id:"both",type:"number",q:`We were 36 feet back. Put us in with the car. What's the whole thing come to?`,a:226,tol:0.1,unit:"ton feet",
    hints:[`Do the people by themselves, 3.5 times 36.`,`Then add the car's.`],
    sol:[`3.5 times 36 is 126. The car's 100. That's 226, and more than half of it was us.`]},
   {id:"even",type:"number",q:`Say the car's stuck where she is, and we all go up front. How many feet in front of the wing do we have to stand to even her out? To the nearest foot.`,a:29,tol:0.5,unit:"feet",
    hints:[`Our weight times our distance has to match her 100.`,`100 divided by 3.5.`],
    sol:[`100 divided by 3.5 is 28.6, so about 29 feet. Put it back in to check. 3.5 times 29 is 101.5, and that's close.`]},
   {id:"last",type:"number",q:`Now push her 30 feet forward, so she's 10 behind. Put all of us 10 in front. What does it come to? Watch your minus.`,a:-10,tol:0.01,unit:"ton feet",
    hints:[`She's 2.5 times 10, and that's plus.`,`We're in front, so we're 3.5 times minus 10.`],
    sol:[`She's 25. We're minus 35. 25 and minus 35 is minus 10. If you got 60, you lost our minus.`]},
   {id:"sign",type:"choice",q:`So it came out minus. What's the airplane want to do?`,opts:[`Bring the nose up`,`Drop the nose a little`,`Lean over to one side`,`Swing the tail around`],a:1,
    hints:[`Minus is in front. Which end of the seesaw's heavier?`],
    sol:[`The weight's in front of the wing, so the nose would like to drop, just a little. That's how you want it. The tail pushes down some, and it stays level.`]}
  ]};

const plan={id:"rlplan",kind:"calc",mentor,after:"f5s2",title:"Plan one stage",
  hook:[`Forty five liters for every hundred is on a good road. It's never all good road. So you cut it up, and you do each piece by itself, and then you put it back together.`,`Say 200 of the 268 is good hard ground, and you can do 80 on it. The last 68 is soft. She drinks 70 in that, for every hundred, and she won't go any faster than 34. I made up the soft part. Do it on paper, and then move things around and see what hurts.`],
  inputs:[{id:"h",label:"Hard road",min:0,max:400,step:1,value:200,unit:"km"},{id:"hb",label:"Liters for every 100, hard",min:20,max:100,step:1,value:45,unit:"L"},{id:"hs",label:"Speed on the hard part",min:20,max:140,step:1,value:80,unit:"km/h"},{id:"s",label:"Soft sand, at the end",min:0,max:400,step:1,value:68,unit:"km"},{id:"sb",label:"Liters for every 100, soft",min:20,max:100,step:1,value:70,unit:"L"},{id:"ss",label:"Speed in the soft part",min:10,max:140,step:1,value:34,unit:"km/h"},{id:"gas",label:"Gas in the tank",min:10,max:400,step:1,value:125,unit:"L"}],
  presets:[{label:"200 hard, 68 soft",v:{h:200,hb:45,hs:80,s:68,sb:70,ss:34,gas:125}},{label:"All good road",v:{h:268,hb:45,hs:80,s:0,sb:70,ss:34,gas:125}}],
  compute:v=>{const km=v.h+v.s;if(!km)return {rows:[["Distance","0 km"]],note:"You haven't gone anywhere yet."};
    const hg=v.h*v.hb/100,sg=v.s*v.sb/100,need=hg+sg,left=v.gas-need,t=v.h/v.hs+v.s/v.ss,stop=left>=-1e-9?km:v.gas<=hg?v.gas/v.hb*100:v.h+(v.gas-hg)/v.sb*100;
    // drawing: the stage as one bar, hard then soft, with a mark where the tank quits
    const X=k=>30+k/km*440,svg=`<svg viewBox="0 0 500 110" role="img" aria-label="The stage, ${v.h} kilometers hard and then ${v.s} soft. ${left<-1e-9?`The tank is empty at ${f1(stop)}.`:"The gas lasts."}"><rect x="30" y="45" width="${(X(v.h)-30).toFixed(1)}" height="22" fill="#3b8da1"/><rect x="${X(v.h).toFixed(1)}" y="45" width="${(470-X(v.h)).toFixed(1)}" height="22" fill="#c9952f"/><text x="30" y="97" font-size="22" fill="currentColor">start</text><text x="470" y="97" font-size="22" text-anchor="end" fill="currentColor">${km} km</text>${left<-1e-9?`<line x1="${X(stop).toFixed(1)}" y1="34" x2="${X(stop).toFixed(1)}" y2="73" stroke="#c0473b" stroke-width="4"/><text x="${Math.max(100,Math.min(400,X(stop))).toFixed(1)}" y="26" font-size="22" text-anchor="middle" fill="currentColor">empty at ${f1(stop)} km</text>`:""}</svg>`;
    return {rows:[["Gas, hard part",`${f1(hg)} L`],["Gas, soft part",`${f1(sg)} L`],["Gas, all of it",`${f1(need)} L`],["Left at the finish",`${neg(Math.abs(left)<1e-9?0:left,1)} L`,left<-1e-9?"bad":"good"],["Time",hm(t)],["Average speed",`${f1(km/t)} km/h`]],svg,
      note:left<-1e-9?`You're walking the last ${f1(km-stop)} kilometers.`:`You get there.`,noteCls:left<-1e-9?"bad":"good"}},
  source:`The 268 kilometers, the 45 liters and the 125 in the tank are from chapter 5. The soft sand and the speeds are made up.`,
  questions:[
   {id:"hard",type:"number",q:`The hard part first. 200 kilometers, 45 liters for every hundred. How much gas?`,a:90,tol:0.01,unit:"liters",
    hints:[`How many hundreds are there in 200?`],
    sol:[`Two hundreds. Two 45s is 90.`]},
   {id:"soft",type:"number",q:`Now the soft part. 68 kilometers, 70 for every hundred.`,a:47.6,tol:0.05,unit:"liters",
    hints:[`68 is less than one hundred, so it had better come out less than 70.`,`0.68 times 70.`],
    sol:[`0.68 times 70 is 47.6. It's a quarter of the road, and it's a third of the gas.`]},
   {id:"spare",type:"number",q:`He put in 125. What's left when you get there? If you come up short, make it a minus.`,a:-12.6,tol:0.1,unit:"liters",
    hints:[`Add up the two pieces.`,`125 take away that.`],
    sol:[`90 and 47.6 is 137.6. 125 take away 137.6 is minus 12.6. So you don't get there.`]},
   {id:"quit",type:"number",q:`So how many kilometers from the finish does she quit?`,a:18,tol:0.15,unit:"km",
    hints:[`The soft part's at the end, so that's what she's in when she runs dry.`,`You're 12.6 liters short, and she drinks 70 for every hundred.`],
    sol:[`12.6 over 70 is 0.18, and that's 0.18 of a hundred, so 18 kilometers. If you got 28, you used 45, and she isn't on the good road anymore.`]},
   {id:"time",type:"number",q:`Say you found the gas. How many hours does the whole thing take?`,a:4.5,tol:0.01,unit:"hours",
    check:v=>{const n=HalcyonLab.num(String(v).replace(/\s*(hours?|hrs?|h)\.?\s*$/i,""));return /^\s*4:30\s*$/.test(String(v))||n!==null&&Math.abs(n-4.5)<=0.01+1e-9},
    hints:[`Each piece by itself. Distance over speed.`,`200 over 80, and 68 over 34.`],
    sol:[`200 over 80 is two and a half hours. 68 over 34 is two. So it's four and a half.`]},
   {id:"avg",type:"number",q:`What did you average, to the nearest whole number?`,a:60,tol:0.5,unit:"km/h",
    hints:[`Don't average the two speeds.`,`All the kilometers over all the hours.`],
    sol:[`268 over 4.5 is 59.6, so about 60. If you got 57, you went halfway between 80 and 34. That only works if you spent the same amount of time at each one.`]}
  ]};

const L=[["Line","What it says"],
  ["1","The commission considered the crash of car 204 on Stage 7 of the Azimuth on November 12, 2025, in which the driver, Mr. T. Winslow, died."],
  ["2","The car left the course at box 41, where the track passes above a ledge."],
  ["3","The roadbook marks box 41 as a caution of the third degree."],
  ["4","The recording from the car shows that the navigator, Mrs. N. Winslow, called a caution of the second degree, and that the car's speed was reduced by about a third."],
  ["5","A reduction of that order would have been suitable for a caution two."],
  ["6","It was not enough for the ledge."],
  ["7","The car was examined and no fault was found."],
  ["8","Mrs. Winslow told the commission that she had slept poorly and that she did not remember the page."],
  ["9","Her evidence was therefore of limited assistance."],
  ["10","The crews' books were collected on the afternoon of the accident as a courtesy, and returned two days later."],
  ["11","The commission is grateful to the race director for his help."],
  ["12","The navigator did not dispute the finding."],
  ["13","The commission makes no recommendation."]];
const report={id:"rlreport",kind:"sort",mentor,after:"f7s7",title:"What it doesn't say",
  hook:[`This is all of it. I put numbers on the lines. The navigator in it is me, but I'm going to say she, because the page does.`,`On the test you only get what's on the page. It doesn't matter what you know, and it doesn't matter what you'd bet on. So take each of these and go find the line. If there's a line that says so, it says so. If there's a line that says the opposite, that's a no. If you can't find a line, then it doesn't say. That's the one everybody gets wrong, because it's usually something that sounds right.`],
  sort:{mode:"buckets",buckets:[{id:"yes",label:"It says so"},{id:"no",label:"It says the opposite"},{id:"not",label:"It doesn't say"}],
    items:[{id:"who",label:"The race director collected the books himself"},{id:"lower",label:"She called a lower number than the roadbook had"},{id:"slow",label:"The car never slowed down"},{id:"agree",label:"She agreed that it was her fault"},{id:"two",label:"Slowing by about a third would have been right for a caution two"},{id:"fault",label:"They found something wrong with the car"},{id:"back",label:"The crews got their books back"},{id:"ninety",label:"The car was doing ninety when it got to box 41"},{id:"own",label:"The commission asked to see her own page"}],
    answer:{lower:"yes",two:"yes",back:"yes",slow:"no",fault:"no",who:"not",agree:"not",ninety:"not",own:"not"},table:L},
  source:`The commission's report, word for word, from chapter 7.`,
  questions:[
   {id:"sort",type:"sort",q:`Put all nine where they go, then check.`,
    hints:[`For each one, what's the line number? If you haven't got a number, it doesn't say.`,`Three of them it says. Two of them it says the opposite.`],
    sol:[`It says she called it lower, in lines 3 and 4. It says a third was right for a two, in line 5. It says the books went back, in line 10.`,`It says the opposite about slowing down, in line 4, and about the car, in line 7.`,`The other four aren't in there. Line 10 says the books were collected, and it doesn't say who by. Line 12 says I didn't dispute it, and that isn't the same as agreeing. There isn't a speed anywhere. They did ask me for my page, and I told Rémy that, but they didn't put it in the report.`]},
   {id:"how",type:"choice",q:`How do they know what she called?`,opts:[`She told them`,`It's on the recording from the car`,`Another crew heard it on the radio`,`It was written on her page`],a:1,
    hints:[`Find the line with the call in it, and look at how it starts.`],
    sol:[`Line 4. The recording from the car shows it. She told them she'd slept badly and she didn't remember the page, and that's line 8. That's all it has her saying.`]},
   {id:"because",type:"choice",q:`One word in line 9 makes line 8 into a reason. Which one?`,opts:[`evidence`,`limited`,`therefore`,`assistance`],a:2,
    hints:[`Which one could you trade for "so"?`],
    sol:[`Therefore. She didn't remember, so what she told them wasn't much use. With therefore, or so, the reason's right in front of it. With because, or since, it comes right after.`]},
   {id:"step",type:"choice",q:`Which of these can you fairly get from line 7, all by itself?`,opts:[`The car was in perfect shape`,`They looked at the car and didn't find anything wrong`,`The crash wasn't caused by the car`,`The car was new`],a:1,
    hints:[`You get one small step. Which one's the smallest?`],
    sol:[`They looked, and they didn't find anything. That's all line 7 gives you. Perfect is a big word. And that it wasn't the cause is probably what they think, but that's a step past what the line says.`]},
   {id:"line",type:"number",q:`Which line tells you if they're asking for anything to be changed?`,a:13,tol:0,unit:"",
    hints:[`It's short.`],
    sol:[`Line 13. They aren't asking for anything. It doesn't say why not.`]}
  ]};

const rate={id:"rlrate",kind:"sort",mentor,after:"f11s12",title:"Rate all five",
  hook:[`This is the part of the test with people in it. Read all five before you touch one. Find the one you'd be proud of, and find the one you'd hate for anybody to hear about. Then do the rest.`,`Here's one. You're running a gas stop. There's a kid on the hose, and he's good, and he's trying hard. At noon you see that he's been reading the wrong dial since nine. Sixty cars have gone out into the desert with less gas than it says on their sheet.`],
  sort:{mode:"buckets",buckets:[{id:"hi",label:"Likely, or very likely"},{id:"mid",label:"Somewhere in the middle"},{id:"lo",label:"Unlikely, or very unlikely"}],
    items:[{id:"meet",label:"Bring it up at the meeting tonight, when everybody's there"},{id:"add",label:"Go back over all sixty sheets yourself, and work out how short each car is"},{id:"radio",label:"Get on the radio now and tell the cars they've got less than it says"},{id:"fix",label:"Fix the dial, and don't mention it, so that he doesn't feel bad"},{id:"show",label:"Once the cars know, take him aside, show him the dial, and watch him do the next one"}],
    answer:{radio:"hi",show:"hi",add:"mid",meet:"lo",fix:"lo"}},
  source:`Two made up situations. Nobody publishes how this part of the test is scored. These are how an experienced leader would probably see them. On the test you'd use five ratings, from very unlikely to very likely, and this uses three.`,
  questions:[
   {id:"sort",type:"sort",q:`Put all five where you think a good boss would, then check.`,
    hints:[`Is somebody going to get hurt? That one goes on top.`,`One of them's a good thing to do, and it takes an hour that the cars haven't got.`],
    sol:[`The radio's first. There are people out there trusting a number that's wrong, so you don't wait your turn. Then there's the kid. You do it soon, and you do it alone, and you make sure he's got it. Those are both likely, and you can use the same rating twice.`,`Going over the sheets is in the middle. It's careful, and you'll want to do it. It just can't come first.`,`Tonight's too late. And if you fix it and keep quiet, there are still sixty cars out there, and the kid never finds out.`]},
   {id:"best",type:"choice",q:`Here's another one. You gave your boss the time the trucks come in. Now you see that you read the wrong row. He's walking up to the microphone with it. Which one would you rate the highest?`,
    opts:[`Go over the whole table again, so you're sure of every row`,`Stop him, tell him you read it wrong, and give him the right time`,`Let him read it, and fix the sheet afterward`,`Tell him that whoever made the table did a bad job of it`],a:1,
    hints:[`Something that isn't true is about to get used.`],
    sol:[`You stop him. You say it was you, and you give him the right one. It takes about four seconds, and it's embarrassing, and nobody drives anywhere on the wrong time.`]},
   {id:"mid",type:"choice",q:`Same four. Which one's a decent idea at the wrong time?`,
    opts:[`Go over the whole table again, so you're sure of every row`,`Stop him, tell him you read it wrong, and give him the right time`,`Let him read it, and fix the sheet afterward`,`Tell him that whoever made the table did a bad job of it`],a:0,
    hints:[`You'd be glad if somebody did it. When, though?`],
    sol:[`Checking the rest of the table. If you missed one row, you might've missed another. You do it right after you stop him. So that one probably goes in the middle.`]},
   {id:"why",type:"choice",q:`Look at the ones at the bottom, in both stories. What have they got in common?`,
    opts:[`They all take too long`,`Somebody who needs to know doesn't get told the truth in time`,`They all break a rule`,`The boss would be mad about them`],a:1,
    hints:[`Who's still walking around with the wrong idea when you're done?`],
    sol:[`Somebody needed to know, and you didn't tell them, or you told them something else. They don't have to be mean. The one with the dial is trying to be nice. When you can't decide where one goes, ask who still doesn't know.`]}
  ]};

(window.HALCYON_LABS=window.HALCYON_LABS||{}).rally={1:[page],4:[load],5:[plan],7:[report],11:[rate]};
})();
