// No Cure, No Pay (PMP) exam week review (2026-12-24): one on screen page for the last days before the exam. Never narrated.
// engine.js (renderReview, route #salvage/review, the button in the home page's Practice exam card) reads window.HALCYON_REVIEW.salvage.
// Shape: courses/pilot/review.js. sections [[id, title, kind]] with data under each id. Kinds: formulas [{group, note?, items:[{name, f, means,
// ex}]}], terms [{group, items:[{t, d}]}], list [{group, note?, items:[{name, where?, d}]}], rules [{r, why}], contrasts [{topic, pred, agile}]
// or, with its own two labels, [{topic, l:[a, b], a, b}].
// Every item has ch and sec: full/chNN.js lesson.sections, 0 based. If a lesson section is added or moved, recheck every sec here.
// Every item has task, the outline task it serves (P People, R Process, B Business Environment, as in meta.js TASKNAMES). The page doesn't
// show it. It's there so the mix can be counted against the outline's 33, 41 and 26 percent.
// extra:true marks an item that goes past what the linked lesson says. Its text says "New here" and explains itself on the spot.
// Sources: the lessons in full/ch01.js to ch12.js, and the July 2026 PMP Examination Content Outline (read through tools/coverage/salvage.json).
// The ban on cost plus percentage of cost: FAR 16.102(c), 10 U.S.C. 3322(a), 41 U.S.C. 3905(a), checked 2026-12-24.
// Every line is in our own words. PMBOK Guide and outline text are PMI's: never paste them here.
// Every worked example was recomputed by hand on 2026-12-24. Copy rules: plain words, contractions, no dashes, "minus" for subtraction.
window.HALCYON_REVIEW=window.HALCYON_REVIEW||{};
window.HALCYON_REVIEW.salvage={
  intro:[
    "This is the tide book boiled down for exam week. Nearly all of it is in the lessons, and each line has a link back to the page it came from. Where I've gone a bit further than the lesson did, it says New here and explains itself.",
    "The current outline, last revised in August 2026, is 33 percent People, 41 percent Process and 26 percent Business Environment, and this page is cut to about the same shape. Around 40 percent of the questions are predictive and the rest are agile or hybrid. You get 180 questions in 240 minutes.",
    "If you've only got an hour, read What do I do first. Then do the sums with a pencil and cover the examples up.",
    "It's our own summary. PMI's current exam content outline is the last word on what's tested. Halcyon isn't affiliated with or endorsed by PMI."
  ],
  sections:[["first","What do I do first?","rules"],["choose","Predictive, agile or hybrid?","list"],["contrasts","The same job, two ways","contrasts"],["formulas","The formulas","formulas"],["people","People","terms"],["process","Process","terms"],["business","Business Environment","terms"],["pairs","Easy to mix up","contrasts"]],
  first:[
    {task:"B1",r:"Taken over a job? Look before you change anything.",why:"Read what's there and talk to the people closest to the work, then decide. A new plan announced on the first morning is the trap.",ch:1,sec:6},
    {task:"B1",r:"No charter? Get one signed before the work starts.",why:"The sponsor's signature is what lets you use people and money. Start now and sort the paper later is a wrong answer.",ch:1,sec:1},
    {task:"B1",r:"Something's gone past your limit? Take it up, with a recommendation.",why:"Check the threshold first. Under it, you decide. Over it, bring what's happened, what it does to the job, the choices and the one you'd pick.",ch:1,sec:2},
    {task:"P3",r:"Somebody could get hurt? Stop it now.",why:"Make it safe in front of anybody, then have the talk in private. The paper and the schedule come after.",ch:6,sec:4},
    {task:"P2",r:"Two people falling out? Ask each of them what they need.",why:"Find what's behind it before you pick a way to settle it. Taking a side, moving somebody or calling the sponsor is too early.",ch:6,sec:0},
    {task:"P2",r:"Small argument about the work? Let them settle it.",why:"At a low level the people in it do it best, with help if they want it. When they start to say always and never, put somebody in the middle.",ch:6,sec:1},
    {task:"P2",r:"A ground rule's been broken? Talk today, in private.",why:"Say what you saw, ask what happened and agree what'll be different. Saving it for the retrospective is wrong, and so is a scolding in front of the crew.",ch:6,sec:4},
    {task:"P3",r:"A good team's suddenly scrapping? Ask what changed.",why:"New people or a new job can put a team back in storming. Go over the rules and roles again together. Swapping people out is the distractor.",ch:6,sec:5},
    {task:"P3",r:"A steady person's acting out of character? Have a quiet word.",why:"Ask what's happened before you read them the rules. If you're angry yourself, steady yourself first.",ch:6,sec:8},
    {task:"P3",r:"Agile team stuck on a choice? Help them settle it.",why:"Clear the road and ask questions. Don't hand out the tasks or take over because a date's close.",ch:5,sec:9},
    {task:"P4",r:"A new stakeholder's turned up? Add them and go and talk.",why:"Put them in the register, find out what they need and engage them, whatever stage you're at.",ch:2,sec:0},
    {task:"P4",r:"Somebody's against it? Listen before you persuade.",why:"The resistant have usually been told plenty. Ask what it'll cost them and what you got wrong.",ch:2,sec:2},
    {task:"P5",r:"Stakeholders want different things? Go back to the objectives.",why:"Get them together, find the reason under each answer, and agree how you'll judge it. Voting and picking a side come much later, if ever.",ch:2,sec:4},
    {task:"P1",r:"People have the vision wrong? Find out why.",why:"They may not have been told, or it may have changed, or they may not agree. Sending it around again fixes only one of those.",ch:1,sec:3},
    {task:"P6",r:"Customer's unhappy? Find out why before you offer anything.",why:"What they're mad about often isn't the thing they said first. Then put what you learn into the plan or the backlog.",ch:11,sec:7},
    {task:"P6",r:"Delivery's going to be different? Tell them now.",why:"Say what you can still promise and what you can't, and ask what it does to them. Early, it's news. On the day, it's a scandal.",ch:11,sec:6},
    {task:"P8",r:"Bad news to give? Start with whoever can stop it getting worse.",why:"Then the people it's happening to and your sponsor, then everybody else. Give facts, what you don't know, and when they'll hear again.",ch:2,sec:9},
    {task:"P8",r:"Asked to soften a report? Send the true one.",why:"Decline politely and in writing. Rounding, waiting till after the vote and leaving bits out are all wrong.",ch:11,sec:8},
    {task:"P7",r:"An expert's leaving? Put somebody beside them.",why:"Find out what only they know and start early. A big manual catches what can be written down and misses what's in their hands.",ch:12,sec:3},
    {task:"R1",r:"Choosing how to work? Look at the work first.",why:"How clear is it, how sure are you how to do it, and what does it cost to change late? Then recommend and say why.",ch:3,sec:7},
    {task:"R8",r:"Team can't size a job? Send somebody to look.",why:"A spike is one question and a time limit. Splitting the difference between two guesses isn't an estimate.",ch:4,sec:1},
    {task:"R8",r:"Behind schedule? Look at the critical path.",why:"Work out what's late, whether it had float and what it does to the finish. Only then think about crashing or overlapping.",ch:7,sec:5},
    {task:"R9",r:"The report doesn't match the real thing? Go and look.",why:"Go by what's really there, correct the record, and tell the people who were relying on it.",ch:7,sec:7},
    {task:"R7",r:"The same defect keeps coming back? Look at the process.",why:"Catching it each time is control. Finding why it's made is where the cure is.",ch:10,sec:1},
    {task:"R5",r:"Supplier's slipping? Read what was agreed, then talk to them.",why:"It might be waiting on you. Notices, claims and ending the contract come after that, in the order the contract gives.",ch:9,sec:8},
    {task:"R10",r:"Customer says they're happy? Get it in writing.",why:"Have it signed against the agreed criteria before you let the team go or put the files away.",ch:12,sec:1},
    {task:"B3",r:"Somebody wants a change? Find out what it affects.",why:"Write it down, assess it, then take it to whoever can approve it. That goes for the sponsor too. Don't build it and don't turn it down flat.",ch:11,sec:0},
    {task:"B3",r:"Work's started on a change nobody approved? Stop that work.",why:"Go back to what was agreed, make the status plain to everybody, and let the change go through the process.",ch:11,sec:1},
    {task:"B4",r:"Several things blocked at once? Rank them by what they stop.",why:"Critical path first, whoever's shouting. If one thing's stopped the whole team, the team swarms on it.",ch:4,sec:9},
    {task:"B5",r:"A trigger's gone off? Run the plan.",why:"You had the meeting last week, when it was quiet. Another meeting, or one more reading, is the distractor.",ch:8,sec:5},
    {task:"B5",r:"New risk? Put it in the register and look at it.",why:"Give it an owner and rate it before you choose an answer. We did risks in planning is never right.",ch:8,sec:0},
    {task:"B2",r:"A rule's in the way? Ask whoever owns it exactly what it covers.",why:"Don't guess, don't work around it, and don't ask your sponsor to overrule a regulator.",ch:3,sec:9},
    {task:"B2",r:"A regulator says stop? Stop, then object.",why:"Say you don't agree there and then, write it down, and take it up the ladder. Carrying on while you argue isn't an option.",ch:11,sec:9},
    {task:"B8",r:"Something changed outside? Check what it says and when it starts.",why:"Then assess what it does to the scope or the backlog, and take it through change. Ignoring it and ripping up the plan are both wrong.",ch:1,sec:7},
    {task:"B1",r:"Could it look like a conflict of interest? Say so first.",why:"Tell the right people all of it, then keep out of the decision till they've agreed what to do.",ch:1,sec:8},
    {task:"R1",r:"An AI tool's given you an answer? Have a person check it.",why:"Go back to the source and ask somebody who knows the job before anybody acts on it. You still answer for what goes out. Trusting it as it is and banning everything are both distractors.",ch:8,sec:9}
  ],
  choose:[
    {group:"Pick by the work",items:[
      {task:"R1",name:"Predictive",where:"You know what you want, and changing it late costs a lot",d:"Plan it, agree it, and control changes against it. A bridge, a tunnel, anything with one go at it and somebody coming to inspect it.",ch:1,sec:4},
      {task:"R1",name:"Agile",where:"You'll find out what you need by doing it",d:"Work in short cycles, show it often, and let what you learn pick what's next. There's still a plan. It just gets changed on purpose.",ch:1,sec:4},
      {task:"R1",name:"Hybrid",where:"Some of each",d:"Choose for each part of the job, then agree the days when the parts have to meet and put those days in one plan. If the fixed parts have a fixed price and an inspector and the rest needs trying out, it's this one.",ch:1,sec:4},
      {task:"R3",name:"Incremental or iterative",where:"They need some of it soon, or you won't get it right first time",d:"Incremental hands it over in pieces that each work by themselves. Iterative goes around again on the same thing to make it better. Most agile work does both.",ch:3,sec:5},
      {task:"R8",name:"Kanban, or flow",where:"Work turns up all day",d:"No sprints needed. People pull the next job when there's room, and a limit on work in hand keeps it moving. Repairs and help desks suit it.",ch:5,sec:5}
    ]},
    {group:"Making a hybrid hold together",items:[
      {task:"R1",name:"Join the plans",d:"Put the agile team's release dates on the same plan as the fixed milestones, and look across it for clashes and gaps.",ch:4,sec:0},
      {task:"B3",name:"Lock at the right height",d:"Baseline the steady parts in detail and the agile parts at the release. Moving stories around inside the release goal needs no change board. Breaking the date, the money or the goal does.",ch:4,sec:6},
      {task:"P8",name:"Report from one set of facts",d:"The sponsor's monthly page comes off the board the team's using. Keep two versions and one of them will soon be wrong.",ch:2,sec:6},
      {task:"R9",name:"Say which record wins",d:"If the board and the schedule disagree, somebody has to have settled which one you go by.",ch:12,sec:5}
    ]}
  ],
  contrasts:[
    {task:"P3",topic:"Who hands out the work",pred:"The project manager plans it with the team and names who's responsible, often in a RACI.",agile:"The team picks its own, and puts one name on each job.",ch:4,sec:8},
    {task:"P4",topic:"Hearing from stakeholders",pred:"An engagement plan, agreed reports and set reviews.",agile:"They're at the review every cycle, handling the finished thing.",ch:5,sec:2},
    {task:"P8",topic:"Showing where it's got to",pred:"Status reports at the times set in the communications plan.",agile:"A board anybody can read, a short daily standup and a review of finished work.",ch:2,sec:6},
    {task:"P1",topic:"Keeping the vision",pred:"Written into the charter and gone back to at gates and big changes.",agile:"A product vision that each choice about what's next gets held up against.",ch:1,sec:3},
    {task:"R2",topic:"Scope",pred:"A scope statement, a WBS and its dictionary, agreed as a baseline.",agile:"A backlog in order, with detail only for what's near the top.",ch:3,sec:3},
    {task:"R8",topic:"Estimates and the schedule",pred:"Estimates in hours and days, then a network, a critical path and a baseline.",agile:"Story points sized against each other, fixed length cycles, and a release forecast given as a range.",ch:5,sec:4},
    {task:"R6",topic:"Money",pred:"A cost baseline by period, with reserves, checked with earned value.",agile:"A steady team costs about the same each sprint, so what you get for it is the part that moves.",ch:7,sec:8},
    {task:"R7",topic:"Quality",pred:"A quality plan, audits, inspections and hold points.",agile:"Built in: a definition of done, early tests and pairing, every cycle.",ch:10,sec:5},
    {task:"R10",topic:"Acceptance",pred:"Formal sign off against the criteria, by phase and at the end.",agile:"A piece at a time at the reviews, so there aren't many surprises left.",ch:12,sec:1},
    {task:"B3",topic:"Change",pred:"A written request, an impact analysis and a decision by whoever has the authority.",agile:"New ideas go to the product owner, who decides where they sit in the backlog.",ch:11,sec:0},
    {task:"B1",topic:"Governance",pred:"Phase gates, where the sponsor says go on, change it or stop.",agile:"Limits agreed first, then a look at finished work every couple of weeks.",ch:1,sec:2},
    {task:"B5",topic:"Risk",pred:"A risk plan, a register and regular reviews.",agile:"Risk work sits in the same backlog, and the scary part goes early.",ch:8,sec:8},
    {task:"B6",topic:"Learning",pred:"Lessons gathered all the way through, with a session at each phase end.",agile:"A retrospective every sprint, with one or two changes to try next.",ch:5,sec:8}
  ],
  formulas:[
    {group:"Earned value",note:"One wall for all of these. 30 panels at $3,000 each, so the budget (BAC) is $90,000. By tonight 15 should be up. 12 are, and they've cost $48,000. Earned value comes first in every sum.",items:[
      {task:"R6",name:"Planned value (PV)",f:"Budgeted cost of the work due by now",means:"What you meant to have built, in money.",ex:"15 panels x $3,000 = $45,000.",ch:7,sec:5},
      {task:"R6",name:"Earned value (EV)",f:"EV = share of the work finished x BAC",means:"What the finished work was meant to cost. Use work done, never money spent.",ex:"12 / 30 x $90,000 = $36,000.",ch:7,sec:5},
      {task:"R6",name:"Actual cost (AC)",f:"What the work done so far has really cost",means:"A bill can be unpaid and still count. An order for work that hasn't been done is a committed cost: watch it in your forecast, but it isn't in AC yet.",ex:"AC = $48,000.",ch:7,sec:5},
      {task:"R6",name:"Cost variance (CV)",f:"CV = EV minus AC",means:"Below zero is over budget.",ex:"36,000 minus 48,000 = minus $12,000.",ch:7,sec:5},
      {task:"R8",name:"Schedule variance (SV)",f:"SV = EV minus PV",means:"Below zero is behind. It's in money, and it doesn't know which work is critical.",ex:"36,000 minus 45,000 = minus $9,000.",ch:7,sec:5},
      {task:"R6",name:"Cost performance index (CPI)",f:"CPI = EV / AC",means:"What you get for each dollar. Under 1 is over budget.",ex:"36,000 / 48,000 = 0.75, so 75 cents of wall for a dollar.",ch:7,sec:5},
      {task:"R8",name:"Schedule performance index (SPI)",f:"SPI = EV / PV",means:"How fast you're going against the plan. Under 1 is behind, but look at the critical path before you shout.",ex:"36,000 / 45,000 = 0.80.",ch:7,sec:5},
      {task:"R6",name:"EAC, if it carries on like this",f:"EAC = BAC / CPI",means:"The usual one. Look for words like current performance will continue.",ex:"90,000 / 0.75 = $120,000.",ch:7,sec:6},
      {task:"R6",name:"EAC, if it was a one time thing",f:"EAC = AC + (BAC minus EV)",means:"The rest is expected to cost what you planned.",ex:"48,000 + 54,000 = $102,000.",ch:7,sec:6},
      {task:"R6",name:"EAC, if cost and lateness both carry on",f:"EAC = AC + (BAC minus EV) / (CPI x SPI)",means:"Only when the question says both will shape the rest.",ex:"48,000 + 54,000 / 0.60 = $138,000.",ch:7,sec:6},
      {task:"R6",name:"EAC, if the old estimates were wrong",f:"EAC = AC + a new estimate of the work left",means:"Price what's left again from the bottom up and add what's gone.",ex:"48,000 + a new 60,000 = $108,000.",ch:7,sec:6},
      {task:"R6",name:"To go and over: ETC and VAC",f:"ETC = EAC minus AC. VAC = BAC minus EAC.",means:"What's still to spend, and how far off the budget you'll land. VAC below zero is over.",ex:"With the $120,000 EAC: ETC is $72,000 and VAC is minus $30,000.",ch:7,sec:6},
      {task:"R6",name:"To-complete performance index (TCPI)",f:"TCPI = (BAC minus EV) / (BAC minus AC)",means:"How well you'd have to do from here to hit the budget. Well over 1 means it isn't realistic. Once a new EAC's agreed, put EAC in place of BAC on the bottom.",ex:"54,000 / 42,000 = 1.29. Against an agreed $120,000: 54,000 / 72,000 = 0.75.",ch:7,sec:6},
      {task:"R6",name:"Agile earned value",f:"EV = finished points / points in the release x release budget",means:"A story earns when it meets the definition of done, and nothing before that. Then CPI is EV / AC, the same as ever.",ex:"80 of 250 points on a $400,000 release: EV = $128,000. With $160,000 spent, CPI = 0.80.",ch:7,sec:8},
      {extra:true,task:"R8",name:"Agile planned value and SPI",f:"PV = points planned by now / points in the release x release budget",means:"New here: the lesson gives you EV and CPI. PV works the same way, using the points you meant to have finished by this date. SPI is still EV / PV.",ex:"Same release, 90 points planned by now: PV = $144,000 and SPI = 128,000 / 144,000 = 0.89.",ch:7,sec:8}
    ]},
    {group:"Budgets and reserves",items:[
      {extra:true,task:"R6",name:"Cost baseline and budget",f:"Baseline = work estimates + contingency reserve. Budget = baseline + management reserve.",means:"That's the usual way around. New here: some organizations keep contingency outside the cost baseline as well, so if a question sets it out differently, follow the question.",ex:"300,000 + 25,000 = $325,000 baseline. Add 15,000 for a $340,000 budget.",ch:7,sec:0},
      {task:"R6",name:"Rough order of magnitude",f:"About 25 percent under to 75 percent over",means:"An early guess, given as a range. A definitive estimate comes later, from priced pieces, and it's within about 10 percent. These are rules of thumb, so if a question gives its own range, use that.",ex:"A rough $200,000 means $150,000 to $350,000.",ch:7,sec:1},
      {task:"R6",name:"Sprints the money will buy",f:"Money left / burn rate",means:"A steady team costs about the same each sprint.",ex:"$210,000 / $30,000 a sprint = 7 sprints.",ch:7,sec:8}
    ]},
    {group:"Estimates and the schedule",items:[
      {task:"R8",name:"Three point, beta or PERT",f:"(O + 4M + P) / 6",means:"Best, likely and worst, with the likely one counted four times.",ex:"3, 5 and 13 days: (3 + 20 + 13) / 6 = 6 days.",ch:4,sec:2},
      {task:"R8",name:"Three point, triangular",f:"(O + M + P) / 3",means:"The plain average. Check which of the two the question names.",ex:"(3 + 5 + 13) / 3 = 7 days.",ch:4,sec:2},
      {task:"R8",name:"Standard deviation, one activity",f:"(P minus O) / 6",means:"How unsure the estimate is. You'll land within one of these of the beta answer about two times in three.",ex:"(13 minus 3) / 6 = 1.7 days, so roughly 4.3 to 7.7.",ch:4,sec:2},
      {task:"R8",name:"Critical path",f:"The longest path through the network",means:"The soonest you can finish. Write out every path and add it up.",ex:"4 + 6 + 3 = 13 days and 2 + 5 + 3 = 10 days. The 13 day path is critical, and the other has 3 days to spare.",ch:4,sec:3},
      {task:"R8",name:"Total float",f:"Late start minus early start",means:"How long a job can slip before the end date moves.",ex:"Early start 4, late start 9: 5 days.",ch:4,sec:3},
      {task:"R8",name:"Free float",f:"Next job's early start minus this job's early finish",means:"How long it can slip before it bothers the next one. If several jobs follow, use the earliest of their early starts. New here: that's the subtraction for what the lesson told you in words.",ex:"Early finish 6, next early start 8: 2 days.",extra:true,ch:4,sec:3},
      {task:"R8",name:"Leads and lags",f:"Next start = first job's finish + lag, or minus lead",means:"A lag is a wait you've got to leave in, like glue drying. A lead lets the next job start before the first one's done, so only use one where an overlap does no harm.",ex:"The first job finishes 5 days in. With no lag the next starts 5 days in. A 3 day lag makes it 8 days in, and a 2 day lead makes it 3 days in. On a calendar those are the mornings of day 6, day 9 and day 4.",ch:4,sec:3},
      {task:"R8",name:"Crash cost per day",f:"Extra cost / days saved",means:"Buy the cheapest day on the critical path first, then add up the paths again.",ex:"$8,000 for 4 days is $2,000 a day. $2,500 for 1 day costs more, so buy the first.",ch:4,sec:5}
    ]},
    {group:"Agile and flow",items:[
      {task:"R8",name:"Velocity forecast",f:"Points left / velocity, rounded up",means:"Do it with your slow sprint and your good one, and give the range.",ex:"120 points left at 22 to 27 a sprint: 5.5 to 4.4, so 5 to 6 sprints.",ch:5,sec:4},
      {task:"R9",name:"Little's Law",f:"Average cycle time = work in progress / throughput",means:"Fewer jobs open means each one's done sooner, at the same pace of work.",ex:"15 open and 5 finished a week: 3 weeks each.",ch:5,sec:5},
      {task:"R3",name:"Weighted shortest job first (WSJF)",f:"Cost of delay / job size",means:"Highest goes first.",ex:"18 / 3 = 6 beats 28 / 7 = 4.",ch:3,sec:4}
    ]},
    {group:"Is it worth it?",items:[
      {task:"R3",name:"Net present value (NPV) and benefit cost ratio (BCR)",f:"Each year's money / (1 + rate) for every year you wait, added up, minus the cost. BCR = benefits today / costs today.",means:"NPV above zero or BCR over 1 is worth doing. If you can only pick one, the biggest NPV wins, and the years are already counted.",ex:"At 10 percent: 33,000 / 1.1 = 30,000, and 24,200 / 1.21 = 20,000. Less a cost of 40,000, NPV is $10,000. BCR is 50,000 / 40,000 = 1.25.",ch:3,sec:1},
      {task:"R3",name:"Internal rate of return (IRR)",f:"The rate that makes NPV zero",means:"The rate the job earns by itself. Higher's better, and it should beat what your organization needs.",ex:"Pay 50,000 now and get 55,000 in a year: at 10 percent, NPV is zero. So the IRR is 10 percent.",ch:3,sec:1},
      {task:"R3",name:"Payback and return on investment",f:"Payback = time to get your money back. ROI = (money back minus cost) / cost.",means:"Shorter payback is better, but it ignores what comes after. Higher ROI is better.",ex:"Cost 40,000, back 33,000 then 24,200: payback is about 1.3 years, and ROI is 17,200 / 40,000 = 43 percent.",ch:3,sec:1},
      {task:"R7",name:"Life cycle cost",f:"Buy + run + look after + get rid of",means:"The one that's cheap to buy can cost more in the end.",ex:"Five years: 3,000 + 2,000 fuel + 200 to scrap it = $5,200, against 1,500 + 4,500 fuel + 200 to scrap it = $6,200.",ch:10,sec:8},
      {task:"R7",name:"Cost of quality",f:"Conformance (prevention + appraisal) + nonconformance (internal + external failure)",means:"What you spend to get it right, plus what being wrong costs you.",ex:"Training 2,000 + tests 3,000 + rework 4,000 + refunds 6,000 = $15,000.",ch:10,sec:2}
    ]},
    {group:"Contracts",items:[
      {task:"R5",name:"Fixed price incentive fee",f:"Price = target price + buyer's share x (actual cost minus target cost), up to the ceiling",means:"You both feel an overrun and you both gain from a saving. The buyer stops paying at the ceiling.",ex:"Target cost 100,000, fee 10,000, split 70/30, ceiling 124,000. It costs 110,000: price is 110,000 + 7,000 = $117,000, so the seller's fee is $7,000.",ch:9,sec:4},
      {task:"R5",name:"Point of total assumption (PTA)",f:"(Ceiling price minus target price) / buyer's share + target cost",means:"Past this cost, the seller pays for all of the overrun.",ex:"Same deal: 14,000 / 0.7 = 20,000, plus 100,000 = $120,000.",ch:9,sec:4},
      {extra:true,task:"R5",name:"Cost plus incentive fee",f:"Fee = target fee minus seller's share x (actual cost minus target cost)",means:"New here: the buyer pays the allowed costs and only the fee moves. There's often a smallest and a biggest fee, and there's no ceiling price, so there's no PTA.",ex:"Target cost 50,000, fee 5,000, split 80/20, actual cost 60,000: fee is 5,000 minus 2,000 = $3,000, and the buyer pays $63,000.",ch:9,sec:3},
      {extra:true,task:"R5",name:"Make or buy, or buy or rent: breakeven",f:"Extra cost up front / saving for each day of use",means:"New here: the lesson says count the whole cost of each way. Breakeven is the day the two come out the same. Use it for longer than that and paying up front wins.",ex:"Buy for 6,000 and run it for 50 a day, or rent at 200 a day: 6,000 / 150 = 40 days.",ch:9,sec:0}
    ]},
    {group:"Risk",items:[
      {task:"B5",name:"Risk score",f:"Probability mark x impact mark",means:"It gives you an order, not a true number. Look at how soon it could happen too.",ex:"Likely 4, bad 3: a score of 12.",ch:8,sec:2},
      {task:"B5",name:"Expected monetary value (EMV)",f:"Probability x money, with a minus for a loss",means:"Add them up to size the contingency reserve. It's an average, so it isn't what the bad day will cost.",ex:"20 percent of losing 30,000 is minus 6,000. 10 percent of gaining 10,000 is plus 1,000. Together, minus $5,000.",ch:7,sec:3},
      {task:"B5",name:"Decision tree",f:"For each choice: up front cost + each chance x its cost",means:"Cross off what breaks a safety rule first, then compare what's left. Lowest expected cost wins. If the branches bring money in, it's the highest.",ex:"5,000 + 10 percent of 40,000 = 9,000, against 0 + 30 percent of 40,000 = 12,000. Take the first.",ch:8,sec:3}
    ]},
    {group:"People",items:[
      {task:"P8",name:"Communication channels",f:"n x (n minus 1) / 2",means:"If it asks how many were added, work out both totals and take one from the other.",ex:"5 people: 10. 7 people: 21. So two more people added 11.",ch:2,sec:5},
      {task:"P6",name:"Net promoter score",f:"Percent scoring 9 or 10 minus percent scoring 0 to 6",means:"The sevens and eights don't count either way. It won't tell you what to fix.",ex:"50 percent promoters, 20 percent passive, 30 percent detractors: 20.",ch:11,sec:7}
    ]}
  ],
  people:[
    {group:"Vision and conflict",items:[
      {task:"P1",t:"Shared vision",d:"Who it's for and what'll be different, built with the key stakeholders and tied to measures you can check.",ch:1,sec:3},
      {task:"P1",t:"Vision drift",d:"The vision's gone out of date and people are still pulling for the old one. Revisit it with the people who made it, before you touch the plan.",ch:6,sec:8},
      {task:"P2",t:"Where conflict comes from",d:"Mostly scarce resources, clashing priorities, the schedule, unclear roles and different ways of working. Personality comes a long way down.",ch:6,sec:0},
      {task:"P2",t:"Five levels of conflict",d:"A problem to solve, a disagreement, a contest, a crusade, a world war. The higher it goes, the less they can settle it alone, and at the top you separate them.",ch:6,sec:1},
      {task:"P2",t:"Five ways to settle it",d:"Withdraw, smooth, compromise, force, collaborate. With time and a relationship to keep, collaborating is the usual best answer. Danger or a rule calls for forcing.",ch:6,sec:2},
      {task:"P2",t:"Ground rules",d:"The behavior the team's agreed to expect of each other, written by the people who'll keep them.",ch:6,sec:3},
      {task:"P2",t:"Conflict principles",d:"How a disagreement gets raised, how fast it goes up, and to whom. Share them with the team and with suppliers before there's a fight.",ch:6,sec:3}
    ]},
    {group:"Leading the team",items:[
      {task:"P3",t:"Tuckman's stages",d:"Forming, storming, norming, performing, adjourning. A team can go back a stage when the people or the work change.",ch:6,sec:5},
      {task:"P3",t:"Servant leadership",d:"Ask what's in the way, clear it, and leave the how to them.",ch:5,sec:9},
      {task:"P3",t:"Situational leadership",d:"Direct the new, coach the shaky, support the able, delegate to the sure. It goes by the person, the job and the day.",ch:6,sec:8},
      {task:"P3",t:"Names for bosses",d:"Autocratic decides alone. Democratic gives the group a say. Laissez faire leaves them to it. Transactional trades this for that. Transformational gets people to believe in where it's going.",ch:6,sec:8},
      {task:"P3",t:"Emotional intelligence",d:"Notice your own feelings and manage them, read other people's, and act on both.",ch:6,sec:8},
      {task:"P3",t:"Self-managing team",d:"The team sorts out who takes which job and how it's done. You give it the goal, the limits and the right to decide.",ch:1,sec:5},
      {task:"P3",t:"Scrum's three jobs",d:"The product owner decides the order. The developers decide how, how much and who. The Scrum Master looks after how well the team works.",ch:5,sec:1},
      {task:"P3",t:"RACI",d:"Responsible does it, accountable answers for it, consulted is asked before, informed is told after. One accountable name on a line.",ch:4,sec:8},
      {task:"P3",t:"Shielding and speaking up",d:"Keep the noise off the team but not the news, and carry what they need up to whoever can give it, with the reason and the cost of no.",ch:6,sec:7},
      {task:"P3",t:"Psychological safety",d:"People believe they can own up, ask or disagree without being punished or laughed at.",ch:1,sec:6},
      {task:"P3",t:"Diversity and inclusion",d:"Diversity is who you've got. Inclusion is whether you get the good of it, so change how the meeting runs before you ask quiet people to speak up.",ch:6,sec:6},
      {task:"P3",t:"T-shaped",d:"Very good at one thing and handy at a few others, so people can cover for each other.",ch:6,sec:6},
      {task:"P3",t:"Virtual team",d:"Agree shared hours, reply times and one place where decisions are written down. If the hours never overlap, work so nobody has to be there at the same moment.",ch:2,sec:7}
    ]},
    {group:"Stakeholders and customers",items:[
      {task:"P4",t:"Stakeholder register",d:"Everybody with a stake, inside and outside: what they need, what they expect, how much they can help or hurt, and how they feel today.",ch:2,sec:0},
      {task:"P4",t:"Power and interest grid",d:"High on both, manage closely. Power only, keep satisfied. Interest only, keep informed. Low on both, monitor.",ch:2,sec:1},
      {task:"P4",t:"Salience model",d:"Sorts by power, urgency and a fair claim, which it calls legitimacy. Anybody with all three comes first.",ch:2,sec:1},
      {task:"P4",t:"Engagement matrix",d:"Unaware, resistant, neutral, supportive, leading. Mark where each one is and where you need them. The gap's your job.",ch:2,sec:2},
      {task:"P4",t:"Stakeholder engagement plan",d:"Who needs moving, what you'll do about it, who does it and by when. If it isn't working, change it.",ch:2,sec:2},
      {task:"P4",t:"Trust and influence",d:"Small promises kept, facts shared first, the same story to everybody. Then find out what they care about before you say what you want.",ch:2,sec:8},
      {task:"P5",t:"Expectation and requirement",d:"An expectation's what somebody believes will happen. A requirement's been said, written down and agreed. Trouble lives in between.",ch:2,sec:4},
      {task:"P5",t:"Facilitation",d:"Running the talk so the group gets to its own agreement. Fair turns, on the point, written down in front of them.",ch:2,sec:4},
      {task:"P5",t:"Focus group and workshop",d:"A focus group is one kind of person telling you what they think. A workshop gets different groups together to work something out.",ch:2,sec:4},
      {task:"P5",t:"Persona",d:"A made up person who stands for a real group of users. Build it from talking to them, then test it on them.",ch:2,sec:3},
      {task:"P6",t:"Voice of the customer",d:"What customers need, found by asking, watching and listening. Accounts, down the corridor, can be a customer too.",ch:11,sec:6},
      {task:"P6",t:"Acceptance criteria",d:"Conditions one piece of work has to meet before the person who asked for it takes it. Agreed first, and checkable yes or no.",ch:2,sec:4},
      {task:"P6",t:"Product roadmap",d:"One page of what's coming and roughly when, sharp for the near part and soft for the far part.",ch:11,sec:6}
    ]},
    {group:"Knowledge and communication",items:[
      {task:"P7",t:"Critical knowledge",d:"What you can't finish without. If only one person has it, that's a single point of failure and it goes on the risk register.",ch:12,sec:3},
      {task:"P7",t:"Community of practice",d:"People who do the same sort of work in different places, meeting to swap what they've found out.",ch:12,sec:4},
      {task:"P7",t:"Job shadowing and pairing",d:"Shadowing is following somebody and watching. Pairing is doing it together and swapping over.",ch:12,sec:3},
      {task:"P7",t:"Knowledge transfer plan",d:"What's got to move, from whom, to whom, by when and how. Then watch the second person do it alone.",ch:12,sec:4},
      {task:"P8",t:"Noise and the feedback loop",d:"Noise is anything that bends a message on the way: an engine, a bad line, fear. Having it said back is how you know it landed.",ch:2,sec:5},
      {task:"P8",t:"Osmotic communication",d:"Picking up what you need by working near people. It's a good reason to put a team in one room if you can.",ch:2,sec:6},
      {task:"P8",t:"Interactive, push and pull",d:"Interactive is live and both ways, for urgent or touchy things. Push is sent to them. Pull waits where they can fetch it.",ch:2,sec:5},
      {task:"P8",t:"Communications management plan",d:"Who needs what, why, how often, by what route, who sends it, and what happens if it can't wait.",ch:2,sec:5},
      {task:"P8",t:"Red, amber, green",d:"Colors for status. They only work if everybody agreed what each one means before the trouble started.",ch:2,sec:9}
    ]}
  ],
  process:[
    {group:"Plan, scope and value",items:[
      {task:"R1",t:"Integrated project management plan",d:"All the smaller plans and baselines joined into one. You own it, the people doing the work build it, and you read across it for clashes and gaps.",ch:4,sec:0},
      {task:"R2",t:"100 percent rule",d:"The pieces under any box in the WBS add up to all of it, and nothing that isn't in it.",ch:3,sec:3},
      {task:"R2",t:"Requirements traceability matrix",d:"A table from each requirement to the work that does it and the check that proves it. It shows what's been forgotten and what nobody asked for.",ch:3,sec:2},
      {task:"R3",t:"Output, outcome, benefit",d:"The pump, the dry engine room, the ship you can sell. A benefit needs a measure, and an owner who'll still be there after you've gone.",ch:3,sec:0},
      {task:"R3",t:"MoSCoW",d:"Must, should, could, and won't have this time. If you wouldn't stop the whole job over it, it isn't a must.",ch:3,sec:4}
    ]},
    {group:"AI and digital tools",items:[
      {task:"R1",t:"What AI is good for",d:"Going through a lot of data quickly and spotting patterns, or drafting something for a person to work on. Treat what comes out as a place to start looking.",ch:8,sec:9},
      {task:"R1",t:"What AI gets wrong",d:"It can give you a wrong answer in a very confident voice. New here: that's often called a hallucination, and it can also be out of date or lean one way because the data it learned from did.",extra:true,ch:8,sec:9},
      {task:"R1",t:"Human oversight",d:"Somebody who knows the job checks the output against the source before it's used. New here: write down who that is, and match the check to the harm a mistake could do. The person decides and stays accountable. The tool doesn't.",extra:true,ch:8,sec:9},
      {task:"B2",t:"What you can put into it",d:"Nothing that isn't yours to share. New here: check your organization's policy and use approved tools. If private data's already gone in, report it through the incident process right away.",extra:true,ch:8,sec:9},
      {task:"P8",t:"Dashboards and boards",d:"They're only as good as what's been put in. Check them against the real thing often enough that nobody's caught out.",ch:11,sec:8}
    ]},
    {group:"Contracts: who pays if it goes over?",items:[
      {task:"R5",t:"Firm fixed price",d:"One price for work a stranger could price. The seller carries the cost risk.",ch:9,sec:3},
      {task:"R5",t:"Fixed price with economic price adjustment",d:"A fixed price that can move with something neither of you controls, like steel, on a long job.",ch:9,sec:3},
      {task:"R5",t:"Time and materials",d:"So much an hour, plus parts. Good for small, urgent or open ended work. Put a ceiling on it, because nobody's in a hurry.",ch:9,sec:3},
      {task:"R5",t:"Cost plus fixed fee",d:"The buyer pays the allowed costs and a set fee. The fee doesn't grow when the costs do. The buyer carries most of the cost risk.",ch:9,sec:3},
      {task:"R5",t:"Cost plus award fee",d:"The buyer pays the allowed costs, and judges how much of the fee has been earned. An incentive fee follows a formula. An award fee is a judgment.",ch:9,sec:3},
      {extra:true,task:"R5",t:"Cost plus percentage of cost",d:"New here, and it's a trap. The seller gets back all their costs and a fee that's a percentage of them, so the more they spend the more they earn. At 10 percent, $100,000 of cost earns them $10,000 and $150,000 earns them $15,000. The buyer carries all the risk and the seller has no reason to save, and US federal contracts aren't allowed to use it. Pick a fixed, incentive or award fee.",ch:9,sec:3},
      {task:"R5",t:"Master agreement and work orders",d:"One main contract for what doesn't change, and small orders under it for each piece. Good when the scope's going to move.",ch:9,sec:5},
      {task:"R5",t:"BATNA",d:"What you'll do if there's no deal. Work it out first, because it tells you when to walk away.",ch:9,sec:6}
    ]},
    {group:"Schedule, quality and closing",items:[
      {task:"R8",t:"Critical chain",d:"The longest way through once you've allowed for the people and gear you've really got. Spare time goes in shared buffers, and you watch how fast they're used.",ch:4,sec:4},
      {task:"R4",t:"Capacity",d:"Who and what you'll really have, with vacations and meetings taken off. Agile teams fit the work to it and leave some room.",ch:6,sec:10},
      {task:"R7",t:"Rule of seven",d:"Seven points in a row on one side of the mean and the process is out of control, even inside the limits. Find what changed.",ch:10,sec:3},
      {task:"R7",t:"Which chart?",d:"Possible causes, fishbone. The few that matter most, Pareto. Change over time, control chart. Two things moving together, scatter diagram. Where work waits, value stream map.",ch:10,sec:4},
      {task:"R9",t:"Burndown, burnup, cumulative flow",d:"Burndown is what's left, and above the line is behind. Burnup shows if the scope moved. In a cumulative flow diagram, a band getting fatter is the bottleneck.",ch:5,sec:6},
      {task:"R10",t:"The usual closing order",d:"Acceptance, handover, bills and contracts, lessons and the final report, archive, release the team. A cancelled project gets closed right too.",ch:12,sec:9}
    ]}
  ],
  business:[
    {group:"Governance and ethics",items:[
      {task:"B1",t:"What governance means",d:"Who decides what, by what rules, who's told, and where a problem goes next.",ch:1,sec:2},
      {task:"B1",t:"Project charter",d:"The sponsor's signed page. It says the project exists, who's running it, and that they can use the organization's people and money.",ch:1,sec:1},
      {task:"B1",t:"OPAs and EEFs",d:"Process assets are the organization's methods, templates and records for projects. Environmental factors are what's around you, like the law, the market and the culture.",ch:1,sec:2},
      {task:"B1",t:"Kinds of PMO",d:"Supportive hands you templates and advice. Controlling checks that you follow the method. Directive runs the projects itself.",ch:1,sec:0},
      {task:"B1",t:"Success criteria",d:"What has to be true for people to call it a success. Agreed early with the sponsor and the people it's for, each with a measure and a figure.",ch:5,sec:10},
      {task:"B1",t:"PMI's Code of Ethics",d:"Responsibility, respect, fairness, honesty. Mandatory standards are firm rules. Aspirational ones are what you try to live up to.",ch:1,sec:8}
    ]},
    {group:"Compliance and change",items:[
      {task:"B2",t:"Compliance categories",d:"Security, health and safety, sustainability, regulatory. The category tells you who to call.",ch:10,sec:6},
      {task:"B2",t:"Compliance gap and control weakness",d:"A gap is a rule you don't meet or can't prove you do. A weakness is a safeguard you couldn't rely on, like one person always remembering.",ch:10,sec:6},
      {task:"B2",t:"Degree of compliance",d:"A count. 27 of 30 met with proof, two open with names and dates, one not checked yet.",ch:10,sec:7},
      {task:"B2",t:"Consequences of noncompliance",d:"Somebody hurt, a fine, the work stopped, a name nobody trusts. Set them out and take them to whoever owns the rule. You can't waive it.",ch:9,sec:7},
      {task:"B3",t:"Integrated change control",d:"One way in for every change: written down, assessed, decided, passed on. A change control board often takes the big ones.",ch:11,sec:0},
      {task:"B3",t:"Approved isn't done",d:"Update the plans, tell the people affected, carry it out, check it really happened, and put the paper right.",ch:11,sec:2},
      {task:"B3",t:"Configuration management",d:"Knowing which version of the thing and its papers is the real one, and who may change it.",ch:11,sec:2},
      {task:"B3",t:"Rebaseline",d:"Only when something real's been approved: new scope, new money, a new date. Never because the variance looks bad.",ch:11,sec:3}
    ]},
    {group:"Impediments and risk",items:[
      {task:"B4",t:"Impediment list",d:"What's in the way, in order of what it stops, with a name and a day on each, up where everybody can see it. Keep checking after it's called fixed.",ch:7,sec:10},
      {task:"B4",t:"Swarming",d:"The whole team drops what it's doing and works on the one thing that's stopped everybody.",ch:4,sec:9},
      {task:"B4",t:"Workaround",d:"Something temporary to keep going when a problem nobody planned for turns up. Write down that it's temporary.",ch:4,sec:9},
      {task:"B5",t:"Risk management plan",d:"How you'll deal with risk here: roles, timing, scales and thresholds. The risks themselves are in the register, each with an owner.",ch:8,sec:1},
      {task:"B5",t:"Monte Carlo simulation",d:"A computer runs the plan thousands of times with different luck. An 80 percent chance of being under $4 million means that 80 in 100 of those runs came in under it. It isn't a promise, and it's only as good as the ranges you fed it.",ch:7,sec:3},
      {task:"B5",t:"Tornado diagram",d:"Bars for each uncertain thing, longest at the top. The top one moves the answer most, so work on that. It's a picture of sensitivity analysis.",ch:8,sec:3},
      {task:"B5",t:"Answers to a threat",d:"Avoid it, mitigate it, transfer the cost, accept it, or escalate it if it's bigger than your job.",ch:8,sec:4},
      {task:"B5",t:"Answers to an opportunity",d:"Exploit makes it certain. Enhance makes it likelier. Share brings in somebody better placed. Accept and escalate work as they do for threats.",ch:8,sec:4},
      {task:"B5",t:"Security and sustainability risks",d:"They go in the register like any other, with an owner and a response. If bank details change by email, call the number you already had.",ch:8,sec:6}
    ]},
    {group:"Improving, and the world outside",items:[
      {task:"B6",t:"PDCA and Kaizen",d:"Plan a small change, do it, check it, act on what you saw. Kaizen is lots of those, made by the people who do the work.",ch:5,sec:8},
      {task:"B6",t:"Lessons that travel",d:"If a lesson would help other teams, take it to whoever owns the standard. Leaving it in one project's register is only half the job.",ch:10,sec:9},
      {task:"B7",t:"ADKAR",d:"Awareness, desire, knowledge, ability, reinforcement. Find the first one that's missing and work there.",ch:11,sec:5},
      {task:"B7",t:"Kotter's eight steps",d:"For a whole organization: make it urgent, get a group to lead it, set the vision, tell everybody, clear the way, get an early win, keep going, and make it how things are done.",ch:11,sec:5},
      {task:"B7",t:"Resistance to change",d:"It's information. Ask what's behind it before you try to talk anybody around, and try the change small first.",ch:11,sec:5},
      {task:"B7",t:"Reading the culture",d:"How people behave when nobody's told them to. Watch and ask before you plan a change, and look for the gap between what they say and what they do.",ch:1,sec:6},
      {task:"B8",t:"PESTLE",d:"Political, economic, social, technological, legal, environmental. A list to stop you forgetting a corner when you scan outside.",ch:1,sec:7},
      {task:"B8",t:"Horizon scanning",d:"Looking well ahead for what might turn up, with a day to look again. The near end gets a check every week or every sprint.",ch:11,sec:4}
    ]}
  ],
  pairs:[
    {task:"P2",topic:"Splitting it, or solving it",l:["Compromise","Collaborate"],a:"Each side gives something up. Quick, and nobody's delighted.",b:"You find out why each wants it and meet both needs. It takes longest and it lasts.",ch:6,sec:2},
    {task:"P5",topic:"Helping somebody grow",l:["Coaching","Mentoring"],a:"One task or goal, now, mostly by asking questions.",b:"The whole person over a longer time, from somebody who's been there.",ch:6,sec:9},
    {task:"P3",topic:"Two charters",l:["Team charter","Project charter"],a:"The team writes it: how we work, decide and fall out.",b:"The sponsor signs it: this project exists, and you're running it.",ch:6,sec:3},
    {task:"P7",topic:"What people know",l:["Explicit","Tacit"],a:"You can write it down, so write it down.",b:"It's in their hands. Put two people side by side.",ch:12,sec:3},
    {task:"P6",topic:"After the sprint",l:["Review","Retrospective"],a:"The product, with stakeholders. What they say changes the backlog.",b:"The way of working, with the team. It ends with one or two changes to try.",ch:5,sec:2},
    {task:"R8",topic:"Getting it back sooner",l:["Crashing","Fast tracking"],a:"More people or equipment on critical work. It costs money.",b:"Overlapping work you'd planned in order. It adds risk, and you may do some of it twice.",ch:4,sec:5},
    {task:"R4",topic:"Too much on one person",l:["Leveling","Smoothing"],a:"People can't be stretched, so the end date can move.",b:"Work moves only inside its float, so the end date holds.",ch:6,sec:10},
    {task:"R7",topic:"Two sorts of checking",l:["Quality assurance","Quality control"],a:"The way of working. Is it right, and is it being followed?",b:"The thing itself. Does it measure up?",ch:10,sec:1},
    {task:"R7",topic:"Lines on the chart",l:["Control limits","Specification limits"],a:"What the process does, worked out from its own history.",b:"What the customer or the rule will take.",ch:10,sec:3},
    {task:"R2",topic:"Is it right?",l:["Verify","Validate"],a:"The team checks it was built right. This comes first.",b:"The customer says it's what they need and formally accepts it.",ch:3,sec:8},
    {task:"R6",topic:"Two jars",l:["Contingency reserve","Management reserve"],a:"For risks on the register. In the baseline, and yours to use and record.",b:"For what nobody saw coming. Outside the baseline, and you have to ask.",ch:7,sec:2},
    {task:"R5",topic:"Asking sellers",l:["Request for proposal","Request for quotation"],a:"You want to hear how they'd do it, and the price.",b:"You know exactly what you want, and only need the price.",ch:9,sec:1},
    {task:"R9",topic:"How long it takes",l:["Cycle time","Lead time"],a:"From starting the job to finishing it.",b:"From somebody asking for it to getting it, waiting and all.",ch:5,sec:5},
    {task:"R2",topic:"Scope that grew",l:["Scope creep","Gold plating"],a:"It keeps growing and nobody's called it a change.",b:"The team's added something nice that nobody asked for.",ch:3,sec:2},
    {task:"B5",topic:"Has it happened?",l:["Risk","Issue"],a:"It might. It's in the risk register, and you review it.",b:"It has. It's in the issue log with an owner, and you act.",ch:8,sec:10},
    {task:"B5",topic:"After you've answered a risk",l:["Residual risk","Secondary risk"],a:"What's still left of the first one.",b:"A new one that your answer made. It goes in the register too.",ch:8,sec:4},
    {task:"B5",topic:"If it goes",l:["Contingency plan","Fallback plan"],a:"What you do when the trigger's met.",b:"What you do if that doesn't work.",ch:8,sec:5},
    {task:"B2",topic:"Fixing it",l:["Corrective action","Preventive action"],a:"Gets the work back to how it's meant to be going.",b:"Stops something going wrong later. Mending the faulty thing itself is a third sort, defect repair.",ch:10,sec:7},
    {task:"B5",topic:"How much can we stand?",l:["Risk appetite","Risk threshold"],a:"The general feeling: we don't mind a few days.",b:"The number where somebody has to act: past ten days, call me.",ch:8,sec:1}
  ]
};
