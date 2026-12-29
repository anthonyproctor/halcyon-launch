// Practice exam 2, Process. Two Minutes Dead (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. The questions came from No Cure, No Pay's bank (2026-12-29)
// with ids of their own. They're neutral on purpose: nothing here names this book's people or gives away its story (tests/heist_exams.test.mjs).
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.heist=D.heist||{};(C.mock=C.mock||[]).push(
{
  part:`H2R Process`,
  form:2,
  formName:`Practice exam 2`,
  cases:[
    {
      id:`h2c6`,
      title:`Case: the cheese shop`,
      text:[
        `A cheese shop is opening an online shop. An agile team is building the website. A builder is putting in a chilled packing room, under a fixed plan. It's the end of week 5.`,
        `The packing room is due at the end of week 8. The courier then needs a two week trial, sending real boxes out and checking that they arrive cold. The shop has told everybody that it'll open online at the end of week 11. Its old cold store has room for 20 boxes.`,
        `The courier's price for each box is the best on offer. The contract has a minimum charge of 100 boxes a day. The shop expects about 30 a day until the spring.`,
        `Each order needs a printed label. The website team thinks that the builder is supplying the label printer. The builder thinks that the website team is.`,
        `Six people work at the counter, and take about 40 calls a day from customers. Nobody on the project has spoken to them. On the website team, one developer works days and another works nights. The night developer's handover notes are short, and the day developer has started to read them as rude. They've never talked.`
      ]
    },
    {
      id:`h2c7`,
      title:`Case: the cable car`,
      text:[
        `A hill town is renewing its old cable car over ten months, under a predictive plan. This is the end of month 6. The supplier's engineers are on site until the end.`,
        `The work so far, in three parts. The drive and rope: $300,000 of work done, for $290,000. The stations: $120,000 of work done, for $170,000. The cabins: $100,000 of work done, for $80,000.`,
        `The new rope comes by road next month, from the only firm that makes it. The journey is insured for the full price of the rope. A replacement would take five months.`,
        `Two new cabins have arrived. The safety rules ask for a load test certificate for each cabin. The supplier has sent one, for a cabin of the same model that it built last year.`,
        `The town's own mechanics will look after the car once it's open. The supplier's contract gives them a one day course in the last week. The four drivers have worked the old car by hand for years. They've heard that the new one runs by itself, and one of them has asked if they should look for other jobs.`
      ]
    },
    {
      id:`h2c3`,
      title:`Case: the online exam system`,
      text:[
        `A university is building a system for taking exams on a laptop. An agile team of seven works in two week sprints. A pilot with the law school starts in three weeks, and the first real exams are in ten.`,
        `<prop type="chart" kind="cfd" title="The exam system, items by state, weeks 1 to 6" labels="W1,W2,W3,W4,W5,W6" done="2,5,8,10,12,13" review="2,3,5,8,11,14" building="6,6,6,6,6,6" waiting="30,26,21,16,11,7" say="A cumulative flow diagram over six weeks, 40 items in all. Done grows from 2 to 13, and grows more slowly each week or two. Review grows from 2 to 14. Building stays at 6. Waiting falls from 30 to 7."></prop>`,
        `Every item has to pass an accessibility review, and one specialist does all of them. Two developers have said they'd like to learn how.`,
        `Professors have asked for 22 types of question. Last year, four types covered nine exams out of ten.`,
        `In the exam halls, the Wi-Fi network drops people when more than 60 connect. The network team says the halls are on next year's list. The student council says that nobody has asked students who use screen readers what they need.`
      ]
    },
    {
      id:`h2c4`,
      title:`Case: the museum move`,
      text:[
        `A museum is moving 4,000 objects to a new building over eight months, under a predictive plan with a budget at completion of $800,000. This is the end of month 4.`,
        `<prop type="chart" kind="evm" title="The museum move, $ thousands, months 1 to 8" pv="60,160,280,400,520,640,730,800" ev="50,150,250,320" ac="60,170,310,400" say="An S curve in thousands of dollars. Planned value climbs from 60 in month 1, through 400 in month 4, to 800 in month 8. Earned value stops at month 4, at 320. Actual cost stops at month 4, at 400."></prop>`,
        `At the end of month 4, planned value is $400,000, earned value is $320,000 and actual cost is $400,000.`,
        `The whole overspend comes from one flooded store, which has been cleared and paid for. The rest of the work is expected to cost what was planned.`,
        `The moving firm has handed the next forty loads to a smaller firm, which starts on Monday. Its contract says it needs the museum's written agreement before it does that. Nobody asked.`,
        `Forty of the paintings are on loan. The loan agreement says that the temperature must be logged every hour, and two days of the log are missing. Project news goes out in a weekly email. The night guards work without a computer and never see it.`,
        `The owner of the new building wants the museum to sign for it on Friday. Six items are unfinished. Five are small. The sixth is the loading door, which doesn't open.`
      ]
    },
    {
      id:`h2c5`,
      title:`Case: the food bank`,
      text:[
        `A food bank is rebuilding its warehouse from a fixed plan, and building an app in sprints that matches gifts of food to families. The goal its board agreed is to feed more people. Only the full board, or its chair between meetings, can stop any part of the work.`,
        `<prop type="chart" kind="heat" title="The food bank, risks by probability and impact" names="no" items="R1:3,5;R2:4,3;R3:3,2;R4:2,4" say="A five by five risk grid. Probability runs up and impact runs to the right. R1, the cold room arrives late, is at probability 3, impact 5. R2, volunteers struggle with the app, is at probability 4, impact 3. R3, a van breaks down, is at probability 3, impact 2. R4, food dating rules change, is at probability 2, impact 4."></prop>`,
        `R1 is the cold room arriving late, R2 is volunteers struggling with the app, R3 is a van breaking down and R4 is a change to the rules on food dates. The risk plan says that anything scoring 15 or more, probability times impact, needs an owner and a planned response this week.`,
        `Since the summer the warehouse has moved 30 percent more food. The number of families helped hasn't changed.`,
        `Three volunteers come on Tuesdays, when there are twelve jobs to do. Thirty come on Saturdays, for the same number of jobs. Yesterday a supermarket chain said that from March it'll give the food bank twice as much. This morning the board's treasurer told the app team to stop work.`
      ]
    }
  ],
  questions:[
    {
      q:`Match each question to the part of the project management plan that answers it.`,
      why:`Each part of the plan says how one area will be run. Who can approve changes, the limits on cost drift, and who hears what are three different parts. Nothing here is being bought. Older books call the financial management plan the cost management plan.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `Who's allowed to approve a new scope item?`,
        `How far can spending drift before we report it?`,
        `Who gets which news, and how often?`
      ],
      right:[
        `Financial management plan`,
        `Procurement management plan`,
        `Communications management plan`,
        `Change management plan`
      ],
      a:[3, 0, 2]
    },
    {
      q:`On a hybrid project, the software team swears by its daily standup. The sponsor wants the building crew to hold one too, so that everybody works the same way. What should the project manager do?`,
      why:`What the sponsor needs is for both halves to stay in step. The crew may already do that over coffee at seven. Fit the method to the work. A shared meeting would have the foreman listening to talk about code.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Start the standup with the crew, and see how they feel in a month`,
        `Have the crew's foreman come along to the software team's standup`,
        `Turn it down, since standups are only meant for people who write code`,
        `Ask the crew how it plans its day now, and only add what's missing`
      ],
      a:3
    },
    {
      q:`A hybrid project's plan assumes that an old system will stay on until September. The IT department now says that it'll be switched off in July. What should the project manager do first?`,
      why:`One wrong assumption can sit under several plans, such as training, testing and cost. Find out how far it reaches, and then you'll know whether to ask IT for more time. Changing one plan leaves the others standing on a date that's gone.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Update the assumption, and trace its effect on each of the plans`,
        `Make a note of it for later, and raise it at the next plan review`,
        `Ask IT to wait until September, and show them why the plan needs it`,
        `Change the software plan only, since it's the one that uses it`
      ],
      a:0
    },
    {
      q:`A project manager takes over a hybrid project halfway through. The plan says one thing, and the teams have been doing another for two months. What should the project manager do first?`,
      why:`Either one could be right. The teams might have found something better, or they might have drifted. You can't tell until you've asked. Rewriting the plan right away approves two months of changes that nobody has looked at.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Ask the teams to go back to the plan, and hold them to it from now on`,
        `Rewrite the plan to match what the teams are doing, and have it signed`,
        `Find out why the work moved away from the plan, then put the two back in line`,
        `Leave the plan alone, and run the project from the teams' boards instead`
      ],
      a:2
    },
    {
      q:`A project plan needs six people from the maintenance department for all of May. The sponsor is ready to approve the plan. The head of maintenance hasn't seen it. What should the project manager do?`,
      why:`A plan's only as good as the promises that hold it up, and nobody has made this one yet. The sponsor's signature might win the argument in May. It won't help if all six are already on another job.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Take the approval now, and use it to show maintenance what's expected`,
        `Settle May with the head of maintenance, and then ask for the approval`,
        `Leave the six people out of it, and add them once they've been agreed`,
        `Plan to hire six people instead, and spare maintenance the trouble`
      ],
      a:1
    },
    {
      q:`A project manager gives an AI tool the goals of a hybrid project. An hour later, it's written a full plan that looks very good. What should happen next?`,
      why:`It's a fast first draft, and it doesn't know about the narrow gate or the tester who leaves in June. The people doing the work do. They're also far more likely to keep to a plan that they've had a hand in.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `The sponsor approves it, and the team is told that it's now the one to follow`,
        `A second AI tool checks it, and any differences are settled by a vote`,
        `The project manager tidies up the wording, and then shares it with the team`,
        `The people doing the work check it against their own knowledge`
      ],
      a:3
    },
    {
      q:`An agile team will show its product at a trade fair in five months. Marketing wants to know what'll be there. How much should the team plan now?`,
      why:`Marketing needs to know the main things, and the team needs room to learn on the way. So plan the near work closely and the far work loosely. Planning every sprint now looks reliable, and most of it would be wrong by the second month.`,
      task:`R1`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `All of the sprints up to the fair in detail, and the exact day for each`,
        `The fair's must haves in outline, and the next couple of sprints in detail`,
        `The next sprint only, since anything that's further off is likely to change`,
        `The dates of all the sprints, and leave what goes into them until later on`
      ],
      a:1
    },
    {
      q:`In the cheese shop case, how should the label printer be dealt with?`,
      why:`Work that sits between two groups gets lost there. It needs one owner. It also needs a test where a label comes off the website and out of the printer. Giving it to the builder is a fair choice, and on its own it still leaves nobody checking that the two connect.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Buy one out of the contingency, and sort out who should have had it later`,
        `Ask the builder to supply it, and have it put up in the packing room`,
        `Put it in one of the two scopes, with a test that needs both sides to pass`,
        `Add it to both of the scopes, and cancel one if two of them turn up`
      ],
      a:2,
      case:`h2c6`,
      cq:2
    },
    {
      q:`A requirement says, "The training room must be comfortable." Which two versions could somebody check?`,
      why:`A thermometer settles the temperature, and sitting in all twenty seats settles the view. Pleasant, as good as and fresh enough all depend on who you ask, so they'll be argued over at acceptance.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Each of the 20 seats has a clear view of the whole screen`,
        `The room is modern and pleasant, with a sensible layout`,
        `The room feels as good as the best one that the company has`,
        `The room stays between 19 and 22 degrees with 20 people in it`,
        `The air in the room is fresh enough for long sessions in it`
      ],
      a:[0, 3]
    },
    {
      q:`An agile team has cut a big story into three: the database, the screen and the link between them. None can be shown to anybody until all three are done. What should the team do?`,
      why:`A slice through all of the layers can be used and judged by itself, such as looking up one order. Doing all three at once would give you something to show. You'd still wait until the end to find out if it's what people want.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Cut it again, so that each piece lets a user do one small thing`,
        `Do all three in one sprint, so there's something to show at the end`,
        `Give one piece to each of three developers, to get them done faster`,
        `Show the database at the review, and explain what's coming after it`
      ],
      a:0
    },
    {
      q:`A furniture maker has finished 40 desks for a school. The order says that each must hold 50 kilograms. What should happen next?`,
      why:`Controlling quality comes first: does the work meet the standard? Validating scope comes after: will the customer accept it? Asking a school to sign for desks that nobody has tested spends its trust.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `The team tests the desks, and then asks the school to accept them`,
        `The school accepts the desks, and then the team tests a few of them`,
        `The desks are delivered, and any weak ones are swapped when found`,
        `The school tests the desks, since it's the one that's paying for them`
      ],
      a:0
    },
    {
      q:`A search page passed every test and went over well at the review, using 50 records. The live system has two million, and nobody has said how fast it has to be. What should happen next?`,
      why:`Speed's a requirement that nobody wrote down. Once there's a figure, the team knows when to stop. As fast as they can has no end, and it could take weeks that the users wouldn't notice.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Release it, and tune it up if the users say that it's too slow for them`,
        `Agree on a speed with the product owner, and test it on a full sized set`,
        `Ask the developers to make it as fast as they can before it's released`,
        `Buy a more powerful server, and release it once that's been set up`
      ],
      a:1
    },
    {
      q:`A 14 month project has 900 packages in its work breakdown structure. Some are three hours long. Team leads spend a day a week on updates. What should the project manager do?`,
      why:`Break work down until it can be estimated, given to somebody and tracked, then stop. Three hours is past that point on a job this long. A planner would free up the leads, and you'd be paying for detail that nobody uses.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Keep all of the 900, and ask for the updates in a much shorter form`,
        `Update it once a month, so that the leads lose less of their time to it`,
        `Join up the small ones to a size that somebody can estimate and control`,
        `Hire a planner to do the updates, and leave the packages as they are`
      ],
      a:2
    },
    {
      q:`An agile team is delivering modules under a fixed price contract, and the client has had a finished one for three weeks. The contract gives them ten days to accept it or list its faults. It doesn't say what happens if they don't answer. They haven't. What should the project manager do?`,
      why:`Silence isn't acceptance, unless the contract says that it is. The call may turn up something ordinary, such as a tester who's been ill. If you wait for the end, every module will be up for argument at once.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Treat it as accepted, and send the client a note to say that you have`,
        `Stop work on the next module until the client has answered on this one`,
        `Start the next module, and bring this one up when the whole job's done`,
        `Call the client, and get either a yes or a list of the faults in writing`
      ],
      a:3
    },
    {
      q:`A requirement for a new office says, "Keep the old telephone line." It'll cost $6,000. Nobody on the project knows who asked for it, or why. What should the project manager do?`,
      why:`It might be left over from ten years ago, or it might be the line for the elevator alarm. A look through the old notes and a call or two will settle it. A new signature gives it an owner who doesn't know what it's for either.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Trace it back to where it came from, and then decide if it's still needed`,
        `Take it out, and put it back if anybody notices that it's gone`,
        `Keep it, and pay for it out of the money that's been set aside`,
        `Ask the sponsor to approve it again, to be sure that somebody owns it`
      ],
      a:0
    },
    {
      q:`A team thinks that people will pay to have their bicycles picked up, fixed and brought back. It wants to find out before it builds an app. What's the best test?`,
      why:`The question is whether people will pay, so let them. A telephone and a van can answer that in a week. Surveys are quick too, but it's easy to say yes when it's free to say it.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Ask 500 cyclists if they'd be likely to pay for a service of exactly that kind`,
        `Build a simple version of the app, and see how many people download it`,
        `Offer it for real in one neighborhood, and take the bookings by telephone`,
        `Show some drawings of the app to cyclists, and ask what they'd improve`
      ],
      a:2
    },
    {
      q:`New package lockers, with an app that's being built in sprints, are meant to cut the time that people wait at a post office. They open in three weeks. Nobody has ever measured how long people wait. What should the project manager do?`,
      why:`In three weeks the chance is gone. Without a figure from before, nobody can say if the waiting got shorter. A count of lockers in use is worth having, and it says nothing about the line at the counter.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Measure it a month after opening, once people have gotten used to them`,
        `Measure the waiting time now, before the lockers have been opened`,
        `Count how many of the lockers are used, and report that in its place`,
        `Ask people after the opening if they think they're waiting for less time`
      ],
      a:1
    },
    {
      q:`In the online exam system case, what should the law school's pilot include?`,
      why:`Four types cover nine exams out of ten, so a small set that really works helps nearly everybody. An exam that can't be marked isn't an exam, however many types it has.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`,
      case:`h2c3`,
      cq:3,
      opts:[
        `All 22 of the question types, with the marking added in later`,
        `One question type for each of the departments that sent a request`,
        `The hardest question types, since those are the biggest worry`,
        `The four most used question types, working from start to finish`
      ],
      a:3
    },
    {
      q:`New ovens for a bakery will cost $126,000. Once they're in, they'll save $9,000 a month on gas, and they'll cost $2,000 a month to look after. How long after they start will they have paid for themselves?`,
      why:`What they really save is $9,000 less $2,000, or $7,000 a month. $126,000 over $7,000 is 18 months. 14 months is what you'd get if you left out the cost of looking after them.`,
      task:`R3`,
      domain:`Process`,
      approach:`predictive`,
      opts:[`18 months`, `14 months`, `11 months`, `63 months`],
      a:0
    },
    {
      q:`A new system will save a company money in four branches. North will bring 40 percent of the saving, and can't start until fall. East will bring 30 percent, South 20 and West 10, and all three are ready now. Only one can be done at a time, and each takes a month. Which should go first?`,
      why:`Every month of waiting for North is a month with no saving at all. East starts to pay right away, and the team will have learned a lot by the fall. Learning on the smallest is a good habit when there's real doubt, and nothing here says that there is.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `North, and spend the time until the fall on getting the branch ready`,
        `West, where there's the least to lose if the team gets something wrong`,
        `South, since it's in the middle and carries less risk than the others`,
        `East, since it brings in the most of the branches that can start now`
      ],
      a:3
    },
    {
      q:`A project costs $50,000 today and brings in $60,000, all of it two years from now. The company uses a discount rate of 8 percent. What is the net present value, to the nearest ten dollars?`,
      why:`Divide $60,000 by 1.08 twice, and it's worth about $51,440 today. Take off the $50,000 and $1,440 is left. $10,000 forgets that money in two years is worth less than money now.`,
      task:`R3`,
      domain:`Process`,
      approach:`predictive`,
      opts:[`$10,000`, `$1,440`, `$51,440`, `$5,560`],
      a:1
    },
    {
      q:`Two projects in one company each claim, in their business cases, that they'll save the same $200,000 of postage. What should the project manager of one of them do?`,
      why:`The company can only save it once, and somebody may be counting on $400,000. It takes both projects to say who's doing what. If one gives it all up without asking, the figures might be just as wrong the other way.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Leave it, and let finance sort it out when the year's figures are done`,
        `Take the postage out of their own case, to be on the safe side with it`,
        `Agree with the other project on a share for each, and correct both cases`,
        `Ask finance to split it down the middle, and put half in each case`
      ],
      a:2
    },
    {
      q:`On a hotel job, about one floor tile in ten is broken by the time that it's laid. The supplier says that they leave the warehouse whole. What should the project manager do first?`,
      why:`They could be breaking in the truck, on the stairs or in the store. Once you know, the cure may cost nothing. Ordering more keeps the job moving, and you'd be paying to break them.`,
      task:`R4`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Follow a load from the truck to the floor, and see where they break`,
        `Order 10 percent more tiles each time, and keep the work moving`,
        `Ask the supplier for a better price, to make up for the broken ones`,
        `Change to a tougher tile, since these clearly aren't up to the job`
      ],
      a:0
    },
    {
      q:`Scaffolding costs $900 a day to rent. Between one crew leaving and the next arriving, it'll stand empty for six days. Taking it down and putting it back would cost $3,500, and both can be done in that time. What's the best choice?`,
      why:`Six days of rent is $5,400. Taking it down and putting it back is $3,500, so you're $1,900 better off. The rent saved is $5,400, and that isn't the whole story, because the crew that moves it has to be paid.`,
      task:`R4`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Leave it up, which saves $3,500 on the extra work`,
        `Take it down, which saves $1,900 over leaving it up`,
        `Take it down, which saves the $5,400 of the rent`,
        `Leave it up, which comes to the same in the end`
      ],
      a:1
    },
    {
      q:`Nine people look after three products. Everybody works on all three, so that nobody's left idle. Each product has become slow to change. What should the project manager suggest?`,
      why:`People lose time whenever they switch, and no product has anybody's full attention. A small team for each fixes both. A month at a time cuts the switching too, and leaves two products waiting for eight weeks.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Keep all nine on everything, and plan each person's week by the hour`,
        `Do the three products in turn, a month at a time, with all of the nine`,
        `Give each product its own few people, and let them see things through`,
        `Hire three more people, and put one of them on each of the products`
      ],
      a:2
    },
    {
      q:`In the food bank case, what should the project manager do about Tuesdays?`,
      why:`There are enough people over the week, and they're on the wrong day. Shift some people and some jobs before spending money. Leaning on the three who do turn up is a good way to have none.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`,
      case:`h2c5`,
      cq:3,
      opts:[
        `Call off the Tuesday deliveries, and wait to see who else signs up`,
        `Ask the three on Tuesdays to stay until all twelve jobs are done`,
        `Hire nine paid staff for Tuesdays, out of the project's reserve`,
        `Ask who could swap from Saturday, and move the jobs that can wait`
      ],
      a:3
    },
    {
      q:`An agile team of seven has two testers. Finished code waits days for them, and stories run over into the next sprint. Which two steps would help with the people it has?`,
      why:`The whole team owns getting work finished, so spread the testing and stop feeding the pile. More stories for the developers would make the pile bigger. Late nights work for a week, and then you've got no testers.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `Start fewer stories at a time, so that the testing can keep up`,
        `Let stories through untested when a sprint is about to end`,
        `Have developers test each other's stories before taking new ones`,
        `Give each of the developers more stories, to keep them all busy`,
        `Have the two testers stay late until the release has gone out`
      ],
      a:[0, 2]
    },
    {
      q:`Two developers on an agile team often work together on one screen. A director says that the company is paying two people for one person's work. What should the project manager do?`,
      why:`It's a fair question, so answer it with facts. If the code comes back less often, two people may be the cheaper way. If it doesn't, the team ought to know that as well. Saying that it's normal tells the director nothing.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Ask them to work apart for now, and to pair up again when nobody's watching`,
        `Show how that work compares, on faults, rework and time from start to finish`,
        `Tell the director that it's normal, and that the team decides how it works`,
        `Offer to have them pair up for half as long, and see if that's enough`
      ],
      a:1
    },
    {
      q:`The software side of a hybrid project has five people, and a sprint is ten working days. In the next one, somebody's away for five days. One day in five of everybody's time goes on support. How many working days can the team plan for?`,
      why:`Five people for ten days is 50, and 5 away leaves 45. Take a fifth of that off for support, which is 9, and 36 are left. 40 is what's left if you forget about the time off.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[`40 days`, `45 days`, `35 days`, `36 days`],
      a:3
    },
    {
      q:`Eight developers each wait 40 minutes for the build to run, three times a day. A machine that would do it in five minutes costs $9,000. They say they can't really start on anything else while they wait. What should the project manager do?`,
      why:`Eight people, three times, 35 minutes saved each is 14 hours a day. At any normal rate, $9,000 comes back within a few weeks. Running it once a day saves the waiting, and faults would then sit unseen until evening.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Ask the developers to run the build once a day, and save the $9,000`,
        `Buy it if there's any money left over when the release has been finished`,
        `Set the hours that are lost against the price, and make the case for it`,
        `Ask the developers to find some smaller jobs to do while they wait`
      ],
      a:2
    },
    {
      q:`In the cheese shop case, what should the project manager do before the contract with the courier is signed?`,
      why:`The shop would be paying for 100 boxes a day and sending about 30. It's the minimum that hurts, so that's the part to talk about. A lower price for each box would still leave it paying for 70 that don't exist.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Ask for a minimum that starts low, and goes up as the orders do`,
        `Ask for a lower price on every box, in return for signing this week`,
        `Sign it as it is, and look for a better deal when it comes to an end`,
        `Wait until the shop has seen how many orders come in by the spring`
      ],
      a:0,
      case:`h2c6`,
      cq:3
    },
    {
      q:`In the museum move case, what should the project manager do about the smaller firm?`,
      why:`The museum's contract is with the moving firm, so that's who answers for it. The clause is there so the museum can check who handles its objects. Giving orders to the smaller firm muddles who's responsible if something breaks.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      case:`h2c4`,
      cq:2,
      opts:[
        `Tell the smaller firm how the museum wants its loads packed`,
        `Hold those loads, and raise it in writing with the moving firm`,
        `Let it go, and check that the price to the museum hasn't changed`,
        `Sign a new contract with the smaller firm for the forty loads`
      ],
      a:1
    },
    {
      q:`Two firms bid to supply and install a kitchen. One bids $90,000, and its small print leaves out delivery at $8,000 and installation at $7,000. The other bids $100,000 with everything in it. They score the same on all the rest. Which should win?`,
      why:`Put the two on the same footing. $90,000 with $8,000 and $7,000 on top is $105,000. Free delivery would bring that to $97,000, and asking just one bidder to improve its offer isn't fair to the other.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `The one at $100,000, since it's the cheaper of the two for the whole job`,
        `The one at $90,000, and argue about the extras once the work's begun`,
        `Neither of them, and both should be asked to bid again from the start`,
        `The one at $90,000, once it's agreed to throw in the delivery for free`
      ],
      a:0
    },
    {
      q:`A design firm works for $120 an hour under a time and materials contract, with a not to exceed limit of $30,000. It's worked 220 hours, and it says the job needs 40 more. Finish the note to the buyer.`,
      why:`220 hours at $120 is $26,400. That leaves $3,600, or 30 hours, and the job needs 40. Sort out the gap while there are still hours left, by trimming the work or raising the limit in writing.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`pull`,
      line:`The firm has earned {1} so far. The limit leaves room for {2} more hours, so we should {3}.`,
      blanks:[
        {opts:[`$24,000`, `$30,000`, `$26,400`], a:2},
        {opts:[`36`, `30`, `40`], a:1},
        {
          opts:[
            `let the firm finish and pay what it asks`,
            `agree now what to do about the last 10`,
            `stop the firm and find another today`
          ],
          a:1
        }
      ]
    },
    {
      q:`A small firm has won a contract to make 60 steel gates. It asks for 60 percent of the price up front, to buy the steel. What's the best answer?`,
      why:`The firm's problem is real, and so's yours if it goes under. Tying the money to steel that you own looks after both. Paying half as much up front only halves what you could lose.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Pay the 60 percent, and ask to see the receipts for the steel later`,
        `Refuse, since the firm knew about the terms of payment when it bid`,
        `Pay for the steel once it's been bought, checked and marked as yours`,
        `Pay 30 percent up front, which is a fair way to split the difference`
      ],
      a:2
    },
    {
      q:`A buyer gets five bids for a roof. Four are within 5 percent of each other. The fifth is 35 percent lower. What should the buyer's project manager do?`,
      why:`It might be a clever firm, or somebody who's missed half of the job. Ask, and you'll know. Accepting a price that leaves something out usually comes back as claims. The clarification has to follow the procurement rules, so that it's fair to all five.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Accept that bid today, before the bidder can change its mind`,
        `Turn that bid down, and choose from the four that are close`,
        `Ask the other four to match it before the bids are compared`,
        `Ask that bidder to show how its price covers all of the work`
      ],
      a:3
    },
    {
      q:`A vendor is paid by the story point. Its team's points have doubled in three months, and there's no more working software than before. What should the project manager do?`,
      why:`Points are a team's guess at size, and a price on each will make the guesses grow. It's the deal that's wrong, and the vendor may well be glad to change it. Checking every estimate is a full time job, and you'd be arguing for good.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Tell the vendor that points will be checked by your own team from now on`,
        `Set a limit on the number of points that can be paid for in a sprint`,
        `Talk to the vendor about paying in a way that rewards finished work`,
        `Congratulate the vendor, and ask how it managed to double its speed`
      ],
      a:2
    },
    {
      q:`Only one firm in the country can service a laboratory's main machine. It's raised its price by 30 percent. The hybrid project needs it for two years. What should the project manager do?`,
      why:`You can't go anywhere else, and they know it. You may still have things that they want, such as steady work or visits when it's quiet. Splitting the difference is only haggling, and it leaves next year's rise wide open.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Refuse the rise, and tell the firm that you'll have to look for someone else`,
        `Pay it, and find the money by trimming something else in the project`,
        `Ask the firm why it's gone up so far, and offer to pay half of the rise`,
        `Find out what the firm would value, such as a longer deal or flexible dates`
      ],
      a:3
    },
    {
      q:`In the cable car case, where should the project manager look first?`,
      why:`The drive and rope is $10,000 better than planned and the cabins are $20,000 better. That covers up most of what's happening at the stations, where $120,000 of work has cost $170,000. The total is only the start of the search.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `At the stations, where $50,000 of overspend is hidden in the total`,
        `At the whole job, which is $20,000 over, and leave the parts for later`,
        `At the drive and rope, since it's by far the largest of the three`,
        `At the cabins, where the work has cost much less than anybody planned`
      ],
      a:0,
      case:`h2c7`,
      cq:1
    },
    {
      q:`The chart shows a job to put a new roof on a market hall. The sponsor sees that $90,000 less has been spent than planned by the end of month 4. What's really going on?`,
      why:`Earned value is $200,000 against a plan of $260,000, so the work is $60,000 behind. It's cost $170,000, which is $30,000 less than it's worth. So $60,000 of the $90,000 is work that hasn't been done.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      fig:`<prop type="chart" kind="evm" title="A new market hall roof, $ thousands, months 1 to 6" pv="50,110,180,260,340,400" ev="45,90,140,200" ac="40,80,120,170" say="An S curve in thousands of dollars. Planned value climbs from 50 in month 1, through 260 in month 4, to 400 in month 6. Earned value is 45, 90, 140 and 200 at months 1 to 4. Actual cost is 40, 80, 120 and 170 at months 1 to 4.">At month 4: PV 260, EV 200, AC 170.</prop>`,
      opts:[
        `The work is ahead, and what's been done has cost less than it should`,
        `The work is behind, and what's been done has cost less than it should`,
        `The work is behind, and what's been done has cost more than it should`,
        `The work is on time, and the job's going to finish a long way under budget`
      ],
      a:1
    },
    {
      q:`In the museum move case, how much more than its budget should the museum expect the whole move to cost?`,
      why:`The overspend was a one time event, so add the work that's left at its planned cost: $400,000 plus $480,000 is $880,000. That's $80,000 over. $200,000 would be right if the first half's cost performance were going to carry on.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      case:`h2c4`,
      cq:1,
      opts:[`$200,000 more`, `$160,000 more`, `$80,000 more`, `$400,000 more`],
      a:2
    },
    {
      q:`The two biggest risks on a project have passed, and 90 percent of its contingency is still there. The sponsor asks if any of it can be handed back. What should the project manager do?`,
      why:`Contingency is there for the risks you know about. When those have passed, some of it isn't needed any more, and only the sum tells you how much. Half is a guess. Extras that nobody asked for aren't what it was set aside for.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Price the risks that are left, and offer to give back any surplus`,
        `Hand back half of it now, and keep the other half until the end of the job`,
        `Keep all of it to the end, because it was approved for this project`,
        `Spend some on extras that the client would like, and hand back the rest`
      ],
      a:0
    },
    {
      q:`The figures on this chart run up to the end of month 4. At which marked point had the project first spent more than its finished work was worth?`,
      why:`Spending is over when actual cost is above earned value. In months 1 and 2 the work was worth more than it cost. In month 3 it cost 170 and was worth 140. Month 4 has the widest gap, but it came later.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      kind:`point`,
      chart:`<prop type="chart" kind="evm" title="Refitting a train station, $ thousands, months 1 to 6" pv="45,100,155,220,300,380" ev="60,115,140,190" ac="40,90,170,240" say="An S curve in thousands of dollars. Planned value climbs from 45 in month 1 to 380 in month 6. Earned value is 60, 115, 140 and 190 at months 1 to 4. Actual cost is 40, 90, 170 and 240 at months 1 to 4."></prop>`,
      spots:[
        {x:6.7, y:79.6, say:`Month 1, on the actual cost line`},
        {x:24, y:69.7, say:`Month 2, on the actual cost line`},
        {x:41.3, y:53.9, say:`Month 3, on the actual cost line`},
        {x:58.7, y:40.1, say:`Month 4, on the actual cost line`}
      ],
      a:2
    },
    {
      q:`An agile product pays $2 a month for each user to the company that hosts it. There are 5,000 users, and the budget is $25,000 a month. After a deal, there'll be 20,000 by next quarter. What should the project manager do?`,
      why:`20,000 at $2 is $40,000 a month, which is $15,000 over. You know that today. There's still time to find the money or a better rate. More users might pay for themselves, but somebody has to show that and get it agreed.`,
      task:`R6`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Wait for the first of the larger bills, and then explain the increase`,
        `Hold the number of users at 12,500, which is what the budget will bear`,
        `Leave the budget as it is, since more users are bound to bring in money`,
        `Raise the forecast now, and look at cheaper ways to host that many`
      ],
      a:3
    },
    {
      q:`A hybrid project has a budget of $380,000. Its report shows $300,000 spent. Another $90,000 of equipment has been ordered, and the invoices haven't come in yet. What should the sponsor be told?`,
      why:`The money for the orders has been promised, even if it hasn't left the bank. $300,000 and $90,000 is $390,000. Saying that $80,000 is left is true to the report, and somebody will spend it.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `That there's $80,000 left, and more invoices are expected before long`,
        `That the project will be at least $10,000 over, once the orders are paid`,
        `That $300,000 has been spent, and that orders count once they're paid`,
        `That there's $90,000 still to go, and the project's a little under budget`
      ],
      a:1
    },
    {
      q:`A sponsor asks what a new visitor center would cost, before anybody has drawn it. The project manager says about $200,000. The sponsor writes $200,000 into next year's budget. What should the project manager do?`,
      why:`An early guess can be a long way out in either direction, and in a year's time nobody will remember that it was one. A range says so on the page. Adding a third makes a safer number that's every bit as made up.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Add a third to the figure, and ask the sponsor to use that one instead`,
        `Leave it, and tell the sponsor later on if the figure turns out wrong`,
        `Ask for it to be taken out until the center has been fully designed`,
        `Ask for it to go in as a range, with a date for when it'll be firmer`
      ],
      a:3
    },
    {
      q:`This chart shows the thickness of a coating on 12 panels. The power was cut for a moment during panel 6. What should be done?`,
      why:`Panel 6 had a cause of its own, so that's what to deal with, and the panel itself needs checking. The rest of the run is steady. Turning the machine down would move all of the good panels to fix something that it didn't do.`,
      task:`R7`,
      domain:`Process`,
      approach:`predictive`,
      fig:`<prop type="chart" kind="control" title="Coating thickness, 12 panels" values="80,81,79,80,82,91,80,79,81,80,78,80" mean="80" ucl="86" lcl="74" say="A control chart of 12 panels. The mean is 80, the upper control limit is 86 and the lower is 74. In order, the panels are 80, 81, 79, 80, 82, 91, 80, 79, 81, 80, 78 and 80."></prop>`,
      opts:[
        `Turn the machine down a little, and check the next peak against it`,
        `Widen the limits a little, so that one like panel 6 won't raise an alarm`,
        `Guard against another power cut, and leave the machine's settings alone`,
        `Do nothing at all, and wait to see if there's a second one like it`
      ],
      a:2
    },
    {
      q:`The chart shows the temperature of an oven at 15 checks. No check is outside the limits. By which marked check should the team look for a cause anyway?`,
      why:`Checks 7 to 13 are all above the mean, and that's seven in a row. A run like that means something has changed, even inside the limits. Check 10 is the hottest one, but one warm check on its own is ordinary.`,
      task:`R7`,
      domain:`Process`,
      approach:`predictive`,
      kind:`point`,
      chart:`<prop type="chart" kind="control" title="Oven temperature, degrees above 200, 15 checks" values="21,19,22,16,21,18,21,22,21,24,22,21,22,19,18" mean="20" ucl="26" lcl="14" say="A control chart of 15 oven checks, in degrees above 200. The mean is 20, the upper control limit is 26 and the lower is 14. In order, the checks are 21, 19, 22, 16, 21, 18, 21, 22, 21, 24, 22, 21, 22, 19 and 18."></prop>`,
      spots:[
        {x:22.4, y:65.1, say:`Check 4, 16 degrees`},
        {x:38.1, y:39.7, say:`Check 7, 21 degrees`},
        {x:53.8, y:24.5, say:`Check 10, 24 degrees`},
        {x:69.5, y:34.6, say:`Check 13, 22 degrees`}
      ],
      a:3
    },
    {
      q:`About one time in five, an agile team's automatic tests fail for no reason. People run them again until they pass. What should the team do?`,
      why:`Once people expect a false alarm, they'll run straight past a real one. Get the set back to where a failure means something. Counting two out of three hides the noise, and it would also hide a fault that only shows up now and then.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Find the tests that can't be trusted, and fix or remove them first`,
        `Set the tests to run three times, and only count it if two have failed`,
        `Go back to testing by hand, until there's time to write some new ones`,
        `Keep running them again, and only look into one that fails five times`
      ],
      a:0
    },
    {
      q:`A supplier makes 500 chairs for a hybrid project. Ten are tested, and one breaks. The other 490 are ready to go out. What should the project manager do?`,
      why:`One in ten might mean 50 bad chairs, or it might be one bad weld. More testing will show which. Sending all of them back could be right in the end, and it's a lot to do on the strength of one chair.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Send them out, and see how they stand up to the first month of use`,
        `Hold them, find out why it broke, and test more from the same batch`,
        `Send them all back, and ask for 500 new ones from a different supplier`,
        `Swap the broken one, and send the 490 out with a note to be careful`
      ],
      a:1
    },
    {
      q:`A company makes hospital beds to a fixed design, and builds the app that controls them in sprints. Which two activities are quality assurance, and not quality control?`,
      why:`Quality assurance looks at how the work is being done, so that the results can be trusted. Quality control looks at the results. Measuring beds, trying the alarm and rejecting the loose rails are all checks on the thing itself.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Trying the app's alarm before it's used on a hospital ward`,
        `Watching whether the testers follow the agreed test steps`,
        `Sending back three beds because each has a loose side rail`,
        `Measuring twenty of the finished beds against the drawing`,
        `Reviewing whether the test plan covers the right dangers`
      ],
      a:[1, 4]
    },
    {
      q:`A new app passes every test. The testers use this year's phones. Records show that half of the people who'll use it have phones that are five years old. What should the project manager do?`,
      why:`A pass only counts for the conditions that it was tested in. Half of the users aren't in there. Telling them which phones will work is honest, and it leaves out half of the people it was made for.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Tell the users which phones it works on, so they know what to expect`,
        `Add phones like the users' own to the tests, before it's released`,
        `Release it, and send out a fix if anybody with an older phone complains`,
        `Ask the testers to take more care with how fast each of the pages loads`
      ],
      a:1
    },
    {
      q:`New water pipes in a school will be covered by plaster on Thursday. The quality plan has one inspection, at the very end. What should the project manager do?`,
      why:`Some work can only be checked before the next job hides it. A test on Wednesday costs an hour. Photographs are a good thing to have on file as well, but a picture can't hold pressure.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Take photographs of the pipes, and show them at the final inspection`,
        `Cut two small openings later on, and have the inspector look in`,
        `Rely on the final inspection, since a leak would show up by then`,
        `Have the pipes tested and signed off before the plaster goes on`
      ],
      a:3
    },
    {
      q:`In the cheese shop case, the packing room will now be two weeks late. What's the best way to hold the opening date?`,
      why:`One of the two weeks is spare, so there's one to find. The old store can hold 20 boxes, and that's plenty to try out the route. A shorter trial wins a week too. It takes it from the only part that shows if the cheese gets there cold.`,
      task:`R8`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Cut the trial to one week, and start it on the day that the room's ready`,
        `Ask the builder to put more people on the room, whatever it might cost`,
        `Start the courier's trial from the old cold store while the room's finished`,
        `Ask the developers to finish the website a week or two ahead of plan`
      ],
      a:2,
      case:`h2c6`,
      cq:1
    },
    {
      q:`The chart shows eight sprints. After sprint 4, two people left the team for good. There are 96 points left in the release. About how many more sprints will it take?`,
      why:`The team that's left does about 12 points a sprint, and 96 over 12 is 8. The average of all eight sprints is 18, which gives 6 sprints. That counts work by two people who aren't there any more.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`,
      fig:`<prop type="chart" title="Velocity, points per sprint, sprints 1 to 8" labels="S1,S2,S3,S4,S5,S6,S7,S8" values="24,25,23,24,12,11,13,12" say="A bar chart of points finished in each of eight sprints. They are 24, 25, 23 and 24 in sprints 1 to 4, then 12, 11, 13 and 12 in sprints 5 to 8."></prop>`,
      opts:[`8 sprints`, `6 sprints`, `4 sprints`, `5 sprints`],
      a:0
    },
    {
      q:`For extra money, a second crew could finish activity B on this network three days sooner. How much sooner would the whole job be done?`,
      why:`A, B, D and F take 14 days, and A, C, E and F take 12. With B at 4 days, its path drops to 11, and the other one is now the longest at 12. So you'd pay for three days and get two.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`,
      fig:`<prop type="chart" kind="network" title="Fitting out a workshop, durations in days" nodes="A:3,B:7,C:4,D:2,E:3,F:2" edges="A>B,A>C,B>D,C>E,D>F,E>F" say="A network of six activities, in days. A is 3 and comes first. B is 7 and C is 4, and both follow A. D is 2 and follows B. E is 3 and follows C. F is 2, comes last, and waits for D and E."></prop>`,
      opts:[`3 days`, `2 days`, `1 day`, `0 days`],
      a:1
    },
    {
      q:`A floor is poured on Monday the 3rd, and it takes all day. Then the concrete needs seven full days to harden, and that goes on over the weekend. The crew works Monday to Friday. When's the earliest that they can start on the floor?`,
      why:`The seven days run from Tuesday the 4th to the end of Monday the 10th, so work can start on the 11th. Thursday the 13th is what you'd get if the schedule counted the seven as working days. Concrete doesn't take the weekend off.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`,
      opts:[`Tuesday the 11th`, `Monday the 10th`, `Thursday the 13th`, `Wednesday the 12th`],
      a:0
    },
    {
      q:`An agile team works in four week sprints. The customer's needs change about once a week, and half of what's planned is out of date by the review. What should the team try?`,
      why:`If the world moves every week, four weeks is too long to hold a plan still. Shorter sprints let the team change direction often, and still finish what it starts. Letting everything in halfway through means that nothing gets finished.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Longer planning sessions, and a list of the changes that might come`,
        `Letting changes into the sprint each week, as soon as they've come up`,
        `Asking the customer to save up all of the changes until each review`,
        `Shorter sprints, so that plans don't have to stand still for so long`
      ],
      a:3
    },
    {
      q:`A game has to be out for a fair in five sprints. The team finishes about 20 points a sprint. The backlog holds 140 points, and 90 of those are must haves. What should the project manager tell the sponsor?`,
      why:`Five sprints at 20 is about 100 points. That covers the 90, and leaves around 10. The date's fixed, so it's the scope that has to give. 28 points a sprint is just what the sum needs, and nothing says that the team can do it.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `That all of it can be done, if the team works at 28 points a sprint`,
        `That the fair will have to be missed, and the next one aimed for instead`,
        `That the must haves should fit, with a little room for some of the rest`,
        `That everything will be there, though some of it might not be tested`
      ],
      a:2
    },
    {
      q:`Match each way of handling the schedule to what it does.`,
      why:`Crashing spends money and fast tracking takes on risk. Leveling fits the work to the people, even if the date moves. The one left over is resource smoothing, which leaves the date alone.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`,
      kind:`match`,
      left:[`Crashing`, `Fast tracking`, `Resource leveling`],
      right:[
        `Overlaps critical work that was going to run in order`,
        `Moves work inside its float, so the finish stays put`,
        `Lets the finish move so that nobody is overbooked`,
        `Adds people or money to critical work to save time`
      ],
      a:[3, 0, 2]
    },
    {
      q:`A sponsor asks why they should believe the finish date on a predictive project's schedule. Which two answers would mean the most?`,
      why:`Good dates come from the people who know the work, and say how sure they are. A date that matches the wish might only be the wish. Padding that nobody mentions gets used up, and an hourly plan looks more certain than it is.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `The date comes with a range, and what could push it out`,
        `Each of the tasks has some private padding built into it`,
        `The people who'll do the work gave the estimates themselves`,
        `The schedule breaks the work down to an hour at a time`,
        `The date is the same one that the sponsor asked for at first`
      ],
      a:[0, 2]
    },
    {
      q:`An agile team moves its work to "done" on its board. After that, every item still has to be checked by the legal department, and that takes about a week. What should the team do?`,
      why:`A board should show the work as it really flows, all the way to the user. Then people can see a line building up at legal, and do something about it. Holding items in testing would make testing look slow for no good reason.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Leave the board as it is, and keep a separate list of what's with legal`,
        `Ask the legal department to keep a board, and share what's on it weekly`,
        `Hold the items back in testing until the legal department has seen them`,
        `Add a column for the legal check, so that everybody can see what's waiting`
      ],
      a:3
    },
    {
      q:`A crew is building a wall from revision C of a drawing. The project's folder has revision E in it. What should the project manager do first?`,
      why:`The change might not touch the wall, or it might mean pulling it down. Stopping costs an hour until you know. Clearing the old copies off the site comes straight after, so that nobody else does the same thing.`,
      task:`R9`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Have the crew stop on that wall, and see what's changed since C`,
        `Take every old copy off the site, and hand out revision E to the crews`,
        `Let them finish the wall, and compare it with revision E afterward`,
        `Find out who should have given the crew the new one, and talk to them`
      ],
      a:0
    },
    {
      q:`A project with agile teams and building contractors has one weekly status meeting. It has 22 people in it and lasts for 90 minutes. Each lead reads out a report that everybody has already been sent. What should the project manager do?`,
      why:`22 people for 90 minutes is 33 hours a week, and most of it is spent hearing what they could read. Bring them together for what needs a room, with those who are part of it. Canceling it saves the time, and loses the one place where they can settle things.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Hold it every two weeks, and cut the time that it takes in half`,
        `Ask each lead to keep it to two minutes, and keep an eye on the clock`,
        `Take the reports as read, and meet only over what needs deciding`,
        `Cancel it, and ask people to read what they've already been sent`
      ],
      a:2
    },
    {
      q:`The gate log says that 140 truckloads of soil have left a building site. The hauling firm's own count says 165. The weekly report is due tomorrow, and it has to give the number. What should the project manager do?`,
      why:`Those 25 loads are something: a gate that nobody was watching, or trips that were counted twice. Most of it can be found in a day. The hauling firm's count may turn out to be right, and today you'd be reporting a number that you couldn't explain.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Report the hauling firm's count, and leave the gate log out of it`,
        `Look for the missing 25 loads, and report any that are still unexplained`,
        `Report the gate log's count, and tell the hauling firm that it's wrong`,
        `Report the number that's in the middle, and note that it's an estimate`
      ],
      a:1
    },
    {
      q:`A support team's records show that 85 percent of requests are done within six days, and a few take up to 20. A customer asks when hers will be ready. What's the best answer?`,
      why:`That's what the records support: a likely time, and what happens if hers is one of the slow ones. A flat six days sounds helpful, and it'll be wrong for about one customer in seven. Twenty days is safe, and it tells nearly everybody a date that's two weeks too late.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `It'll be six days, and she should call again if it hasn't come by then`,
        `It'll be 20 days at the most, and she may be pleased when it's sooner`,
        `It'll be ready when it's ready, since each request is different from the last`,
        `Most are done within six days, and you'll tell her if hers will be longer`
      ],
      a:3
    },
    {
      q:`In the online exam system case, which two things does the cumulative flow diagram show?`,
      why:`Review has gone from 2 items to 14. Three items a week were finished at the start, and one in the last week. Building has stayed at 6, and the total hasn't moved from 40.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`,
      case:`h2c3`,
      cq:1,
      kind:`multi`,
      choose:2,
      opts:[
        `Fewer items are being finished each week than at the start`,
        `All forty of the items will be finished by about week 8`,
        `The team is taking on more building work with each week`,
        `Work is piling up at review, and the pile is still growing`,
        `New items are being added faster than the team starts them`
      ],
      a:[0, 3]
    },
    {
      q:`An agile team has agreed to hold no more than 6 items in testing at a time. At which marked point had it first gone over that limit?`,
      why:`The height of a band is how many items are in that state. Testing held 5 in week 3 and jumped to 10 in week 4. Week 5 was the worst, at 12, but by then the limit had been broken for a week.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`,
      kind:`point`,
      chart:`<prop type="chart" kind="cfd" title="Ticket app, items by state, weeks 1 to 6" labels="W1,W2,W3,W4,W5,W6" done="2,6,11,15,19,27" testing="3,4,5,10,12,6" building="6,6,6,5,4,4" waiting="29,24,18,10,5,3" say="A cumulative flow diagram over six weeks, 40 items in all. The testing band holds 3, 4, 5, 10, 12 and 6 items in weeks 1 to 6. Done grows from 2 to 27. Building stays between 4 and 6. Waiting falls from 29 to 3."></prop>`,
      spots:[
        {x:27.3, y:70.5, say:`The testing band, week 2`},
        {x:44.7, y:60.2, say:`The testing band, week 3`},
        {x:62, y:47.9, say:`The testing band, week 4`},
        {x:79.3, y:38.5, say:`The testing band, week 5`}
      ],
      a:2
    },
    {
      q:`A project is about to close its accounts. There's one order left open: $4,000 of signs that were never delivered. Nobody needs them any more. What should the project manager do?`,
      why:`An open order is a promise to buy. If it isn't canceled, the signs and the bill could both turn up in March, when there's no project to pay for them. Leaving the money there covers the bill, and the project can't properly close.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Agree with the supplier, in writing, to cancel it, and then close the accounts`,
        `Close the accounts now, and deal with the signs if they ever turn up`,
        `Take the signs anyway, and ask if anybody in the building can use them`,
        `Leave the $4,000 in the accounts, in case the supplier sends them after all`
      ],
      a:0
    },
    {
      q:`A hybrid project is ready to hand a new energy system to a factory. The factory's manager says that it'll cost $30,000 a year to run, and that nobody has given him the money. What should the project manager do?`,
      why:`A system that nobody can afford to run won't bring any benefit. The people who can fix that are still in touch with the project today. A year's money from the project's budget is generous, and moves the same talk to next year.`,
      task:`R10`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Hand it over, and leave the manager to ask for the money next year`,
        `Pay for the first year out of the project's budget, and then hand it over`,
        `Settle who pays to run it with him and the sponsor, before it's handed over`,
        `Hand it over, with a note on what was in the scope and what wasn't`
      ],
      a:2
    },
    {
      q:`An agile team was asked to cut the errors in customers' orders by half. It's done that, with three sprints of money left. There are still 40 items in the backlog. What should the project manager do?`,
      why:`The backlog was a way to reach the goal, and the goal has been reached. Whether another three sprints are worth it is a new question, for the person who's paying. They may say yes to some of it.`,
      task:`R10`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Carry on with the backlog, and stop when the approved money runs out`,
        `Show the sponsor that the goal's been met, and ask if more is worth doing`,
        `Pick the smallest of the items, so that as many as possible can be finished`,
        `Give the team a rest, and use the three sprints to tidy up its older code`
      ],
      a:1
    },
    {
      q:`In the museum move case, what should the museum do about signing for the new building on Friday?`,
      why:`Small items can be finished after signing, as long as they're written down with dates. The door's different, because 4,000 objects have to come in through it. Holding out for all six would delay the move over a light switch.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`,
      case:`h2c4`,
      cq:5,
      opts:[
        `Sign for it, and get the six unfinished items done after the move`,
        `Wait for the loading door, and put dates on the five small items`,
        `Refuse to sign until all six of the items have been finished off`,
        `Sign for it, and ask for a lower rent until all of it is working`
      ],
      a:1
    },
    {
      q:`An agile team finishes next Friday, and its members start new jobs the Monday after. What should the project manager protect time for this week?`,
      why:`After Friday the people are gone, and so is whatever they didn't pass on. New stories would be half done when they leave. A full history takes the whole week, and hardly anybody would read it.`,
      task:`R10`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Starting two more stories, to make good use of the last few days`,
        `Writing a full history of every sprint since the project started`,
        `Handing over the open work, and a last talk about what was learned`,
        `Planning the next release for whoever takes on the product now`
      ],
      a:2
    },
    {
      q:`A hybrid project closed last week. Two laptops from its testing still hold copies of real customers' details. What should the project manager do?`,
      why:`The reason for having the data ended with the project, so it shouldn't be kept. It has to be done right, and shown to have been done. A cabinet's better than a desk, and it still leaves customers' details lying around.`,
      task:`R10`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Lock the laptops in a cabinet, and keep them in case of any more tests`,
        `Pass both of the laptops on to the support team, who may find the data useful`,
        `Ask the testers to delete the files when they next have a few minutes free`,
        `Have the copies wiped as the company's rules say, and keep a record of it`
      ],
      a:3
    }
  ]
}
);})();
