// No Cure, No Pay (PMP) labs: optional hands-on work, registered by chapter number. Engine: lab.js. Tamsin's voice, talking to "you".
// The Labs page comes right after a chapter's exercise, which sits in the middle of the chapter, so each lab uses only what the reader has
// met by then: ch2 after f2s7 (nobody's cut the hose yet), ch4 after f4s9 (the seven minutes, before the door), ch7 after f7s10 (before
// the lender's answer). lab.after is the decision a lab waits for (labLocked in engine.js). tests/labs.test.mjs works every answer out again and checks the chapters still say these numbers.
//
// Ch 2, power and interest grid: the lesson's four boxes. People and what they can do are from ch1 and ch2: Greer can stop the job with a
// word (f2s2), the range fires from November 1 (f1s2), the forty boats can't stop anything (f2s2), Inês's family (f2s1), the coastguard
// sends the helicopter (f2s5), Selby's page put Tamsin in charge (f1s1), the newsreader got the name wrong (f2s2). The passing ships are
// new, for the fourth box. Una is left out of the sort on purpose: f2s2 says she won't be in the low power box for long, so she's question 2.
//
// Ch 4, critical path: Zadie's five jobs and their minutes, exactly as f4s9 gives them: swap the pumps 2, cables 2, shut the generators
// down 1, count 1, door 1, which is 7 end to end. Waits: the generators can't stop till the pumps are off them; the count waits till
// everybody's done; the door waits for the count. The big cable comes out last, inside the same two minutes, as the scene has it.
//   Forward: P 0 to 2, C 0 to 2, S 2 to 3, N 3 to 4, D 4 to 5. Backward: D 4, N 3, S 2, C 1, P 0. Critical P S N D, 5 minutes. Float: C 1.
//   Without S: P 0 to 2, C 0 to 2, N 2 to 3, D 3 to 4. Both ways through are 4 minutes, so C has no float. (f4s9: "Four. Nothing over.")
//
// Ch 7, earned value: Zadie's sheet at noon on Sunday, October 17 (f7s4, f7s5 and the drill): BAC 3.0 million, PV 1.5, EV 1.2, AC 1.8. The
// second preset is the lesson's wall of panels: 90, 45, 36, 48 thousand. Formulas as the lesson gives them: CV = EV minus AC, SV = EV minus
// PV, CPI = EV / AC, SPI = EV / PV, EAC = BAC / CPI, or AC + (BAC minus EV) for a one time problem, or AC + (BAC minus EV) / (CPI x SPI)
// when both carry on, ETC = EAC minus AC, VAC = BAC minus EAC, TCPI = (BAC minus EV) / (BAC minus AC), with the agreed total on the bottom.
(function(){
const f2=n=>n.toFixed(2),mentor="Tamsin Pascoe";
const cash=n=>(n<0?"minus ":"")+Math.round(Math.abs(n)*1000).toLocaleString("en-US"); // the inputs are in thousands
// an answer in millions: 1.5, £1.5, 1.5 million, 1.5m or the whole number, with or without a minus
const mil=(a,tol)=>v=>{const n=HalcyonLab.num(String(v).replace(/£/g,"").replace(/\s*(million|m)\.?\s*$/i,"").replace(/^\s*minus\s*/i,"-"));if(n===null)return false;const x=Math.abs(n);return Math.abs((x>=1000?x/1e6:x)-a)<=tol+1e-9};

const grid={id:"svgrid",kind:"sort",mentor,title:"Who goes in which box",
  hook:[`I'd been ten hours on that rock, and I'd told nobody anything. Then forty boats turned up. So this is the sort I should've done at breakfast.`,
    `Power's what they could change. Interest is how much they cared. Read each card for both, because the loud ones aren't always the strong ones, and the strong ones don't always look up.`],
  sort:{mode:"buckets",grid:{x:"Interest",y:"Power"},buckets:[{id:"ks",label:"Keep satisfied (high power, low interest)"},{id:"mc",label:"Manage closely (high power, high interest)"},{id:"mo",label:"Monitor (low power, low interest)"},{id:"ki",label:"Keep informed (low power, high interest)"}],
    items:[{id:"greer",label:"Greer, the government's salvage officer",note:"Could stop the whole job with a word. Was sat on the wreck eating a biscuit."},
      {id:"boats",label:"The people in the forty boats",note:"So angry they were shaking. Not one of them could stop the job."},
      {id:"selby",label:"Bastian Selby, who owns the ship",note:"It was his page that put me in charge. He sounded as if he'd been up all night."},
      {id:"news",label:"The man reading the news",note:"Got Inês's name wrong, said it again, and went on to the football. Had no say in any of it."},
      {id:"range",label:"The rocket range on South Uist",note:"They'd fire from the first of November, and we'd have to be gone. We were one line in a notice."},
      {id:"family",label:"Inês's family",note:"Nobody on earth wanted news more. There was nothing they could do from where they were."},
      {id:"coast",label:"The coastguard in Stornoway",note:"The helicopter came or didn't come on her word. She wanted to hear everything, as it happened."},
      {id:"ships",label:"Ships going by to the north",note:"They'd been told to keep clear of the rock, so they kept clear. That's all they wanted to know."}],
    answer:{greer:"ks",range:"ks",selby:"mc",coast:"mc",boats:"ki",family:"ki",news:"mo",ships:"mo"}},
  source:`People from chapters 1 and 2, and the passing ships, who are only here for practice. Each card says what they could change and how much they cared, and that's all the grid needs.`,
  questions:[
   {id:"sort",type:"sort",q:`Put all eight where they go, then check.`,
    hints:[`Go through them twice. First time, only ask: could they stop it, or change it? Second time: how much do they care?`,`There are two in each box.`],
    sol:[`Manage closely: Selby and the coastguard. Keep satisfied: Greer and the range. Keep informed: the forty boats and Inês's family. Monitor: the newsreader and the ships going by.`,`Greer's the easy one to get wrong, because Greer was right there and wasn't worried. That's what the box is for. Two minutes, on the hour, and no surprises.`]},
   {id:"una",type:"choice",q:`I'd got Una down with the boats, low power and very interested. Then she told me she could shut the harbor to me. Where does she go?`,
    opts:[`She stays in keep informed`,`She moves to keep satisfied`,`She moves to manage closely`,`She drops to monitor`],a:2,
    hints:[`She didn't start caring any less. What's changed is what I knew about the other thing.`],
    sol:[`Lots of power and lots of interest is manage closely. She'd had the harbor all along. I hadn't looked. So don't draw the grid once. Do it again at every review, and ask who's moved.`]},
   {id:"sal",type:"choice",q:`Try the other way of sorting. Inês's family have got a fair claim, and it can't wait, and they've no power of their own. In the salience model, what are they?`,
    opts:[`Definitive`,`Dependent`,`Dominant`,`Dangerous`],a:1,
    hints:[`Three things: power, urgency, legitimacy. They've got two of them.`,`Definitive is all three. Dominant is power and a fair claim. Dangerous is power and hurry.`],
    sol:[`Legitimacy and urgency without power is dependent. They need somebody to speak up for them, and it could be you.`]}
  ]};

const path={id:"svcp",kind:"sort",mentor,after:"f4s9",title:"Seven into four",
  hook:[`Zadie had five jobs on her fingers, and end to end they came to seven minutes. We'd got four. This is the same sum with a pencil, for when you've got a dry table.`,
    `The pumps and the cables can go side by side. One's the engineer up a ladder, and the other's only backs. The big cable's live till he's finished, so that one comes out last, in the same two minutes. Everything else waits for something. Leave all five jobs in for now, and find the longest way through.`],
  sort:{mode:"buckets",buckets:[{id:"crit",label:"On the critical path (no float)"},{id:"float",label:"Has float"}],
    items:[{id:"C",label:"Get the cables out of the door",note:"2 minutes"},{id:"P",label:"Swap the pumps over",note:"2 minutes"},{id:"N",label:"Count everybody",note:"1 minute"},{id:"S",label:"Shut the generators down properly",note:"1 minute"},{id:"D",label:"Shut the door",note:"1 minute"}],
    answer:{P:"crit",S:"crit",N:"crit",D:"crit",C:"float"},
    table:[["Job","Minutes","Waits for"],["Swap the pumps over","2","nothing"],["Get the cables out of the door","2","nothing"],["Shut the generators down properly","1","the pumps, because they're running off them"],["Count everybody","1","the cables and the generators, so nobody's still off doing something"],["Shut the door","1","the count"]]},
  source:`The five jobs and their minutes are Zadie's, from chapter 4. The waits are in the table.`,
  questions:[
   {id:"sort",type:"sort",q:`Put each job in a box, then check.`,
    hints:[`There are two ways through. Write both of them out and add them up.`,`Pumps, generators, count, door. Cables, count, door.`],
    sol:[`Pumps, generators, count, door is 2 and 1 and 1 and 1, which is 5. Cables, count, door is 2 and 1 and 1, which is 4. The longest one's critical, so only the cables have got any float.`]},
   {id:"dur",type:"number",q:`So with the pumps and the cables side by side, and all five jobs still in, how many minutes is it?`,a:5,tol:0,unit:"minutes",
    hints:[`It takes as long as the longest way through.`],
    sol:[`Five. Overlapping two jobs got us from seven to five. That's fast tracking. Five into four still doesn't go.`]},
   {id:"flt",type:"number",q:`How much total float have the cables got?`,a:1,tol:0,unit:"minutes",
    hints:[`Late start less early start. The count can't begin until minute 3, so when's the latest the cables could begin?`],
    sol:[`They can start at 0 and they take 2. The count doesn't start until 3, so they could start as late as 1. 1 less 0 is 1 minute. Or take the longest way through them from the critical path: 5 less 4 is 1.`]},
   {id:"hands",type:"choice",q:`Somebody offers two more pairs of hands, and the cables would come out in one minute. All five jobs are still in. What does that get you?`,
    opts:[`A minute off the end`,`Nothing off the end`,`Two minutes off the end`],a:1,
    hints:[`Are the cables on the critical path?`],
    sol:[`Nothing. The cables had a spare minute already, and now they've got two. The door's still waiting for the count, and the count's still waiting for the generators. If you're going to spend anything, spend it on the critical path.`]},
   {id:"drop",type:"number",q:`Now leave the generators running, and let them drown. Take that job out. How many minutes is it?`,a:4,tol:0,unit:"minutes",
    hints:[`Now the count's only waiting for the pumps and the cables. Add up both ways through again.`],
    sol:[`Pumps, count, door is 2 and 1 and 1, which is 4. Cables, count, door is 4 as well. It worked because that job was on the critical path. It cost me two generators, and I hadn't finished paying for one of them.`]},
   {id:"flt2",type:"number",q:`And how much float have the cables got now?`,a:0,tol:0,unit:"minutes",
    hints:[`Both ways through take the same time.`],
    sol:[`None. There are two critical paths now, and everything's on one or the other. That's what you pay for squeezing it. One bad cable, and the door's late. So whenever you change something, add up the paths again.`]}
  ]};

const wall={id:"svev",kind:"calc",mentor,after:"f7s10",title:"The rest of Zadie's sum",
  hook:[`This is Zadie's sheet at noon that Sunday, hanging off the back of the ship. Three million was all we'd got. We'd planned to have done 1.5 million of it by then. We'd done 1.2, and it had cost us 1.8.`,
    `You've done the first half of the sum already. This is the half people leave out: what's still to spend, what it'd take to pull it back, and which forecast you're allowed to use. Do them on paper first, if you can stand it. Then move the numbers about and see what happens. The boxes are in thousands, so three million is 3000.`],
  inputs:[{id:"bac",label:"Budget at completion (BAC)",min:10,max:6000,step:1,value:3000,unit:"k"},{id:"pv",label:"Planned value (PV)",min:1,max:6000,step:1,value:1500,unit:"k"},{id:"ev",label:"Earned value (EV)",min:1,max:6000,step:1,value:1200,unit:"k"},{id:"ac",label:"Actual cost (AC)",min:1,max:6000,step:1,value:1800,unit:"k"},{id:"aim",label:"Total you're aiming at, for TCPI",min:10,max:9000,step:1,value:3000,unit:"k"}],
  presets:[{label:"Sunday at noon",v:{bac:3000,pv:1500,ev:1200,ac:1800,aim:3000}},{label:"The wall of panels",v:{bac:90,pv:45,ev:36,ac:48,aim:90}}],
  compute:v=>{const {bac,pv,ev,ac,aim}=v;if(ev>bac)return {rows:[["EV","more than the BAC"]],note:"You can't earn more than the whole budget. Bring EV down, or put BAC up.",noteCls:"bad"};
    const cpi=ev/ac,spi=ev/pv,eac=bac/cpi,left=bac-ev,tcpi=left/(aim-ac),c=x=>x>=1?"good":x>=0.9?"mid":"bad";
    return {rows:[["CV",cash(ev-ac),ev<ac?"bad":"good"],["SV",cash(ev-pv),ev<pv?"bad":"good"],["CPI",f2(cpi),c(cpi)],["SPI",f2(spi),c(spi)],["EAC if it carries on (BAC ÷ CPI)",cash(eac)],["ETC, from that EAC",cash(eac-ac)],["VAC, from that EAC",cash(bac-eac),eac>bac?"bad":"good"],["EAC if it was a one time thing",cash(ac+left)],["EAC if cost and schedule both carry on",cash(ac+left/(cpi*spi))],["TCPI to your total",!left?"all done":aim>ac?f2(tcpi):"already spent",!left?"good":aim<=ac?"bad":tcpi<=cpi+1e-9?"good":tcpi>1.1?"bad":"mid"]],
      note:`${cpi<1?"Over budget":cpi>1?"Under budget":"On budget"}, and ${spi<1?"behind schedule":spi>1?"ahead of schedule":"on schedule"}. You've been getting ${f2(cpi)} of work for every 1 you spend.`,noteCls:cpi<1||spi<1?"bad":"good"}},
  source:`The ship's figures are Zadie's, from chapter 7, in pounds. The wall of panels is the lesson's, in dollars. Formulas as the chapter gives them.`,
  questions:[
   {id:"vac",type:"number",q:`If it carries on like this, how far over the three million do we finish? Answer in millions.`,a:1.5,tol:0.03,check:mil(1.5,0.03),unit:"million",
    hints:[`You need the EAC first. That's BAC divided by CPI.`,`Then it's the gap between the budget and the EAC.`],
    sol:[`CPI is 1.2 ÷ 1.8, which is 0.67. EAC is 3.0 ÷ (1.2 ÷ 1.8), which is 4.5 million. VAC is BAC less EAC: 3.0 less 4.5 is minus 1.5 million. Minus means over.`]},
   {id:"etc",type:"number",q:`And how much of that is still to be spent? In millions.`,a:2.7,tol:0.03,check:mil(2.7,0.03),unit:"million",
    hints:[`That's the ETC. It's the whole forecast, less what's gone already.`],
    sol:[`ETC is EAC less AC: 4.5 less 1.8 is 2.7 million.`]},
   {id:"tcpi",type:"number",q:`Somebody says we can still do it for the three million. How well would we have to work from here? TCPI, two decimals.`,a:1.5,tol:0.01,
    hints:[`The work that's left, over the money that's left.`,`(BAC less EV) ÷ (BAC less AC).`],
    sol:[`(3.0 less 1.2) ÷ (3.0 less 1.8) is 1.8 ÷ 1.2, which is 1.50. So a pound fifty of work for every pound, starting tomorrow, off people who've been getting sixty seven pence. You can say you'll try.`]},
   {id:"one",type:"number",q:`Say it had all been the one bad night, and from now on everything costs what we'd planned. What's the EAC then? In millions.`,a:3.6,tol:0.01,check:mil(3.6,0.01),unit:"million",
    hints:[`Then you don't use the CPI at all.`,`What you've spent, plus the work that's left at the price you planned.`],
    sol:[`AC plus (BAC less EV): 1.8 plus 1.8 is 3.6 million. It's a much nicer number.`]},
   {id:"which",type:"choice",q:`So which forecast goes on the wall? The two chalk lines had been leaning apart by about the same bit, all the way up.`,
    opts:[`3.0 million, because that's the budget`,`3.6 million, because the fire was a one time thing`,`4.5 million, because that's what it's been costing`],a:2,
    hints:[`Could you find the bad night, looking at the lines?`],
    sol:[`4.5 million. If it had been one bad night there'd be a step in the line, and then they'd run side by side. They didn't. That's just what the job costs. If you'd used 3.6 you'd be picking the formula because you liked the answer.`]},
   {id:"aim",type:"number",q:`Say everybody agreed to aim at 4.5 million instead. What's the TCPI now? Two decimals.`,a:0.6667,tol:0.01,
    hints:[`It's the same work left. Only the bottom of the sum changes.`,`Put 4500 in the last box.`],
    sol:[`1.8 ÷ (4.5 less 1.8) is 1.8 ÷ 2.7, which is 0.67. That's the CPI again. It means keep going as you are. It isn't good news, but it's true.`]}
  ]};

(window.HALCYON_LABS=window.HALCYON_LABS||{}).salvage={2:[grid],4:[path],7:[wall]};
})();
