// Practice exam 2, Process. No Cure, No Pay (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. Written by ship.py.
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.salvage=D.salvage||{};(C.mock=C.mock||[]).push(
{
  part:`Pr2 Process`,
  form:2,
  formName:`Practice exam 2`,
  cases:[
    {
      id:`s2c1`,
      title:`Case: the water utility's billing app`,
      text:[
        `A city water utility is replacing paper bills with a customer app and web portal. An outside firm supplies five developers under a time and materials contract, and they work in two week sprints beside two of the utility's own developers. The product owner is the customer service manager, who also runs the call center.`,
        `A new state rule takes effect in 14 weeks. From that date, every bill, paper or digital, must show the customer's water use next to the same month last year. About 60 points of the backlog relate to the rule. The whole backlog is 210 points, and velocity over the last five sprints was 24, 27, 25, 26, and 23.`,
        `The firm's invoices for the last two sprints billed about 10 percent more hours than the agreed team plan, and two stories the firm reported as done failed the utility's acceptance tests.`,
        `The state agency that wrote the rule has offered to review draft bill layouts before the start date. Two weeks later, nobody on the project has answered.`,
        `In a code review last week, a utility developer and a firm developer argued. Since then, each has been merging code without asking the other for a review.`
      ]
    },
    {
      id:`s2c2`,
      title:`Case: the bottling line move`,
      text:[
        `A beverage company is moving a bottling line from an old plant to a new building 40 miles away, under a predictive plan. The budget at completion is $4.0 million over 10 months. A rigging firm moves the equipment under a fixed price contract, and the company's own engineers will recommission it.`,
        `At the end of month 4, planned value is $1.6 million, earned value is $1.2 million, and actual cost is $1.5 million.`,
        `About 200 staff work on the line. Their union has asked how shift patterns will change at the new building, and the company hasn't answered yet. Several senior operators have said they'll retire rather than make the commute.`,
        `The risk register shows a 30 percent chance that the rigging firm's heavy crane won't be available in month 7. If it isn't, the move slips two weeks at a cost of $90,000. Booking a second crane on standby would cost $20,000 and remove the risk.`,
        `The old plant's wastewater treatment unit can't be moved, and the plan says it will be scrapped. The company leases the old site, and nobody on the project has read what the lease requires when the company leaves.`
      ]
    },
    {
      id:`s2c3`,
      title:`Case: the online exam system`,
      text:[
        `A university is building a system for taking exams on a laptop. An agile team of seven works in two week sprints. A pilot with the law faculty starts in three weeks, and the first real exams are in ten.`,
        `<prop type="chart" kind="cfd" title="The exam system, items by state, weeks 1 to 6" labels="W1,W2,W3,W4,W5,W6" done="2,5,8,10,12,13" review="2,3,5,8,11,14" building="6,6,6,6,6,6" waiting="30,26,21,16,11,7" say="A cumulative flow diagram over six weeks, 40 items in all. Done grows from 2 to 13, and grows more slowly each week or two. Review grows from 2 to 14. Building stays at 6. Waiting falls from 30 to 7."></prop>`,
        `Every item has to pass an accessibility review, and one specialist does all of them. Two developers have said they'd like to learn how.`,
        `Lecturers have asked for 22 types of question. Last year, four types covered nine exams out of ten.`,
        `In the exam halls, the wireless network drops people when more than 60 connect. The network team says the halls are on next year's list. The students' union says that nobody has asked students who use screen readers what they need.`
      ]
    },
    {
      id:`s2c4`,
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
      id:`s2c5`,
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
      why:`Each part of the plan says how one area will be run. Who can approve changes, the limits on cost drift, and who hears what are three different parts. Nothing here is being bought.`,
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
        `Cost management plan`,
        `Procurement management plan`,
        `Communications management plan`,
        `Change management plan`
      ],
      a:[3, 0, 2]
    },
    {
      q:`An agile team's release plan puts a major feature in sprint 9. The predictive hardware plan books the only integration lab for weeks 12 to 14, which fall in sprints 6 and 7. The two plans were built separately. What should the project manager do?`,
      opts:[
        `Ask the agile team to finish the feature by sprint 6`,
        `Bring both plan owners together to align the dates`,
        `Book a second integration lab for the later sprints`,
        `Let the integration test go ahead without the feature`
      ],
      a:1,
      why:`An integrated plan means its parts agree. The project manager gets both plan owners together to find a fix that holds for both, perhaps moving the lab booking, splitting the feature or reordering the backlog. A second lab is the near miss. It might be one outcome, but it adds cost before anyone has looked at cheaper fixes. Forcing the agile team's date, or testing without the feature, solves one plan's problem by breaking the other.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A hybrid project's plan assumes that an old system will stay on until September. The IT department now says that it'll be switched off in July. What should the project manager do first?`,
      why:`One wrong assumption can sit under several plans, such as training, testing and cost. Find out how far it reaches, and then you'll know whether to ask IT for more time. Changing one plan leaves the others standing on a date that's gone.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Make a note of it for later, since the plan is already approved`,
        `Ask IT to wait until September, since that date is in the plan`,
        `Update the assumption, and see what it moves in each of the plans`,
        `Change the software plan only, since it's the one that uses it`
      ],
      a:2
    },
    {
      q:`An AI assistant drafts a full project management plan from the organization's template in a few minutes. The sponsor wants to approve it the same day. What should the project manager do?`,
      opts:[
        `Review the draft with the plan owners before approval`,
        `Send the draft for approval and correct it during execution`,
        `Write the plan again by hand without using the AI draft`,
        `Ask the AI assistant to check its own draft for errors`
      ],
      a:0,
      why:`AI output is a starting point, and someone accountable has to check that it fits this project: its scope, constraints, risks and people. Reviewing it with the plan owners does that before it becomes the baseline. Rewriting by hand is the near miss. It's careful, but it throws away a useful draft instead of checking it. Approving now and fixing later bakes errors into the baseline, and asking the tool to check itself isn't human oversight.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A change to a pump's design has been approved. The project manager updates the scope baseline but nothing else. What has the project manager missed?`,
      opts:[
        `Getting a new sponsor signature on the scope baseline`,
        `Logging the change in the lessons learned register`,
        `Telling the team that the scope has changed`,
        `Updating every plan part the change affects`
      ],
      a:3,
      why:`An approved change can ripple into the schedule, the cost baseline, risks, quality and procurement. Integrated change control means updating every affected part of the plan and the project documents, then telling the people affected. Telling the team is the near miss. It's needed, but the team would then work from a plan whose schedule and budget don't match the new scope. A fresh sponsor signature isn't usually needed for an approved change, and lessons learned come later.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`On a hybrid project, a hardware subcontractor and two agile software teams each submit their own plan. When the plans are merged, every one of them assumes someone else is arranging access to the customer's site. What should the project manager do?`,
      opts:[
        `Ask the customer to arrange access for everyone`,
        `Give site access an owner in the integrated plan`,
        `Let each plan owner arrange its own site access`,
        `Note the gap in the risk register for next month`
      ],
      a:1,
      why:`Consolidating plans is how gaps like this come to light, and the fix is to put the missing work into the integrated plan with an owner and dates, linked to the work that needs it. Asking the customer is the near miss. The customer may grant access, but someone on the project still has to plan and request it. Separate arrangements risk three conflicting requests, and a risk entry records the gap without closing it.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`Two agile teams' release plans both assume the shared platform team will build their features in sprint 5. The platform team has capacity for only one of them. What should the project manager do?`,
      opts:[
        `Let the platform team pick which request it takes`,
        `Plan it jointly with all three teams`,
        `Ask both teams to plan their features for sprint 6`,
        `Escalate the conflict to the steering committee now`
      ],
      a:1,
      why:`Dependencies between teams are best worked out together, with the teams and their product owners agreeing on order, value and options in one room. Letting the platform team pick is the near miss. They know their capacity, but they don't own the business priority between the two features. Moving both to sprint 6 just moves the clash, and escalating skips a step the teams can likely handle.`,
      task:`R1`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In the utility app case, how should the team make sure the bills will meet the new rule?`,
      opts:[
        `Have the utility's lawyers review the app after release`,
        `Write the rule into the acceptance criteria of its stories`,
        `Add a single story to the backlog called "meet the rule"`,
        `Test the rule's requirements in the last sprint before the date`
      ],
      a:1,
      why:`Turning the rule into acceptance criteria on the stories it touches makes it part of what done means, and it traces each requirement to work the team can test every sprint. Testing in the last sprint is the near miss. It checks the rule, but too late to fix problems before the date. A single vague story can't be estimated or tested, and a legal review after release is too late.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`,
      case:`s2c1`,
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
      q:`During backlog refinement, stakeholders label nearly every requirement a "must have." The release can't hold them all. What should the project manager do?`,
      opts:[
        `Help the product owner and stakeholders rank items by value`,
        `Ask the team to estimate every item before ranking`,
        `Accept all the must haves and extend the release date`,
        `Let the team choose the items that are easiest to build`
      ],
      a:0,
      why:`When everything is a must have, the label stops meaning anything. The project manager helps the product owner and stakeholders weigh items by value, often with a rule that only part of a release can be must haves. Estimating first is the near miss. Size matters to ordering, but estimates won't settle a disagreement about value. Extending the date avoids the choices, and building the easiest items ignores value entirely.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A joinery has finished 40 desks for a school. The order says that each must hold 50 kilograms. What should happen next?`,
      why:`Controlling quality comes first: does the work meet the standard? Validating scope comes after: will the customer accept it? Asking a school to sign for desks that nobody has tested spends its trust.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `The school accepts the desks, and then the team tests a few of them`,
        `The desks are delivered, and any weak ones are swapped when found`,
        `The school tests the desks, since it's the one that's paying for them`,
        `The team tests the desks, and then asks the school to accept them`
      ],
      a:3
    },
    {
      q:`A product backlog has grown to 600 items. Many are two years old, and nobody remembers why some were added. What should happen?`,
      opts:[
        `The product owner prunes and refines it with the team`,
        `The team estimates all 600 items in story points`,
        `The project manager archives every item over a year old`,
        `The stakeholders vote on which of the items to keep`
      ],
      a:0,
      why:`A backlog is a living, ordered list owned by the product owner, so stale items come out and the rest get refined with the team. Removing what nobody needs keeps the backlog useful. Archiving by age is the near miss. It shrinks the list fast, but some old items may still carry value, and the decision belongs to the product owner, not the project manager. Estimating all 600 wastes effort on items that may go, and a vote isn't how a backlog gets ordered.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`Workers on a packing line describe their process in interviews, but the steps they list don't match the line's error reports. The project is collecting requirements for a new packing system. Which technique should the project manager add?`,
      opts:[
        `Observing the workers on the line as they do the job`,
        `A questionnaire sent to every worker on the line`,
        `A second round of interviews with the line supervisors`,
        `A review of the old system's user manual`
      ],
      a:0,
      why:`People often leave out steps they do by habit, so watching the work as it happens shows what they actually do, including the workarounds behind the errors. Observation fills the gaps interviews leave. More interviews with supervisors are the near miss. Supervisors know the process as designed, but they don't do the job every day, so they're likely to miss the same habits. A questionnaire asks the same people the same kind of question, and an old manual shows how the line was meant to run, not how it runs.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`On a hybrid project, the users of a new dispatch screen can't describe what they need, but they say they'll know it when they see it. What should the project manager suggest?`,
      opts:[
        `Build a quick prototype and gather their feedback`,
        `Write detailed requirements from the old screen`,
        `Ask the users to fill in a requirements template`,
        `Let the developers design the screen on their own`
      ],
      a:0,
      why:`When users can't describe what they want, a prototype gives them something to react to, and their feedback turns into requirements. It's an elicitation technique made for this case. Copying the old screen is the near miss. It's a reasonable starting point, but it carries over the old screen's problems and ignores what users need now. A template asks for exactly what they can't give, and leaving it to the developers removes the users.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A team building a work breakdown structure leaves out project management work, saying it isn't part of the product. What should the project manager tell them?`,
      opts:[
        `The WBS covers all of the work, including managing it`,
        `Project management work belongs only in the schedule`,
        `Leaving it out is fine on a small project like this`,
        `Project management work goes in the risk register instead`
      ],
      a:0,
      why:`The 100 percent rule says the WBS includes all the work of the project, product and project work alike, and nothing outside it. Project management takes effort, cost and time, so it belongs in the WBS. Saying it can be left out on a small project is the near miss. Small projects need less management work, not none. Putting it only in the schedule or the risk register leaves it unplanned and unbudgeted.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`An agile team isn't sure whether a new checkout design will raise sales. It could release the design to every user at once, or to a share of users first. What should the team do?`,
      opts:[
        `Release it to every user and watch total sales`,
        `Release it to some users and compare with the rest`,
        `Ask a focus group which design they prefer`,
        `Hold it until the full redesign is finished`
      ],
      a:1,
      why:`Releasing a change to part of the users and comparing their results with everyone else's shows whether the change itself made the difference. It's a delivery option built to demonstrate value. Releasing to everyone is the near miss. It delivers to all sooner, but sales move for many reasons, so a before and after total can't show what the design did. A focus group reports preference, not behavior, and holding the release delays both value and learning.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`An agile team finishes features every two weeks, but operations releases software only once a quarter. Finished work waits up to three months before customers can use it. What should the project manager do?`,
      opts:[
        `Ask the team to slow down to match the quarterly window`,
        `Bundle more features into each quarterly release`,
        `Work with operations on more frequent releases`,
        `Let the team release directly without operations`
      ],
      a:2,
      why:`Value isn't delivered until customers can use it. Working with operations on a safe, more frequent release path gets finished increments to customers sooner. Bundling more features is the near miss. It makes each release look bigger, but it adds risk and leaves value waiting just as long. Slowing the team wastes capacity, and releasing around operations ignores the controls they're there to keep.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`In the online exam system case, what should the law faculty's pilot include?`,
      why:`Four types cover nine exams out of ten, so a small set that really works helps nearly everybody. An exam that can't be marked isn't an exam, however many types it has.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`,
      case:`s2c3`,
      cq:3,
      opts:[
        `All 22 of the question types, with the marking added in later`,
        `One question type for each of the faculties that sent a request`,
        `The hardest question types, since those are the biggest worry`,
        `The four most used question types, working from start to finish`
      ],
      a:3
    },
    {
      q:`A project will cost $240,000 and is expected to save $8,000 a month once it's running. What is its payback period?`,
      opts:[`24 months`, `20 months`, `30 months`, `36 months`],
      a:2,
      why:`Payback period is the initial cost divided by the savings per period: 240,000 divided by 8,000 is 30 months. 24 months is the near miss. It's what dividing by 10,000 a month gives, not 8,000. 20 and 36 months come from other wrong rates. Payback is simple, but it ignores the time value of money and anything after the payback point, so it's best used beside measures like net present value.`,
      task:`R3`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A hybrid project will replace a hospital's paper forms. Clinicians, finance and compliance each see its value differently: time saved, lower cost and fewer audit findings. What should the project manager do early on?`,
      opts:[
        `Agree with them which parts of value matter and how to show each`,
        `Track the cost savings, since they're the easiest to measure`,
        `Let the sponsor choose one measure of value for everyone`,
        `Leave value questions until the first release is live`
      ],
      a:0,
      why:`Value usually has several parts, and each stakeholder group sees a different one. Agreeing which parts matter, and how each will be shown, gives the project targets that everyone recognizes. Letting the sponsor choose is the near miss. The sponsor has the final say on the business case, but one measure picked alone can leave clinicians and compliance unconvinced. Tracking only the easiest measure ignores the rest of the value, and waiting for the release leaves the team building without targets.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A project costs $50,000 today and brings in $60,000, all of it two years from now. The company uses a discount rate of 8 percent. What is the net present value, to the nearest ten dollars?`,
      why:`Divide $60,000 by 1.08 twice, and it's worth about $51,440 today. Take off the $50,000 and $1,440 is left. $10,000 forgets that money in two years is worth less than money now.`,
      task:`R3`,
      domain:`Process`,
      approach:`predictive`,
      opts:[`$10,000`, `$51,440`, `$1,440`, `$5,560`],
      a:2
    },
    {
      q:`A hybrid project delivers a new warehouse conveyor, a fixed 12 month hardware build, and its control software, built in sprints. Staff could use parts of the software, such as the inventory screens, on the old conveyor right away. What should the project manager do?`,
      opts:[
        `Hold the software until the new conveyor is installed`,
        `Release the usable parts to staff as they're ready`,
        `Build the software for the new conveyor only`,
        `Release the software once all of it is finished`
      ],
      a:1,
      why:`Incremental delivery gets value to people as soon as it's usable. Releasing the inventory screens now gives staff the benefit, and the team gets feedback months earlier. Releasing once everything is finished is the near miss. It avoids managing two versions, but it gives up months of value and learning. Holding the software for the conveyor, or building it for the new conveyor only, wastes the same chance.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`While building the schedule, the project manager assigns a welding specialist to a critical activity in August. The specialist has three weeks of leave booked that month. What should the project manager have checked?`,
      opts:[
        `The resource breakdown structure`,
        `The responsibility assignment matrix`,
        `The resource calendar`,
        `The team charter`
      ],
      a:2,
      why:`Resource calendars show when each person or resource is available, including leave and holidays, and they're checked whenever activities are scheduled. The responsibility assignment matrix is the near miss. It shows who does what, but not when they're available. The resource breakdown structure groups resources by type, and the team charter sets norms.`,
      task:`R4`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`Steel for a building arrives six weeks before it's needed, and the site has no secure place to store it. Some of it has already been damaged by weather. What should the project manager do for future deliveries?`,
      opts:[
        `Rent extra storage for future steel deliveries`,
        `Time deliveries to the schedule with the supplier`,
        `Ask the supplier to cover the cost of the damage`,
        `Order extra steel to allow for weather damage`
      ],
      a:1,
      why:`Physical resources should arrive when the work needs them. Coordinating delivery dates with the supplier against the schedule, often called just in time, cuts storage cost and damage. Renting storage is the near miss. It protects the steel, but it pays to fix a timing problem that can be fixed for free. Asking the supplier to pay for weather damage on the buyer's site is unlikely to work, and ordering extra wastes money.`,
      task:`R4`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`An agile team has worked together for a year and delivers at a steady pace. To spread skills, a department manager plans to swap two of its members with another team's every quarter. What should the project manager recommend?`,
      opts:[
        `Keep the team stable and spread skills in other ways`,
        `Swap two members every quarter as the manager plans`,
        `Swap only the newest members, who know the least`,
        `Replace the swaps with contractors who move between teams`
      ],
      a:0,
      why:`Stable teams keep the trust and working habits that make their pace predictable, and each reshuffle sends a team back through forming and storming. Keeping the team together, and spreading skills through pairing across teams or a community of practice, meets the manager's goal without that cost. Swapping only the newest members is the near miss. It disturbs less, but it still breaks the team up every quarter and moves the people who are still learning. The full swap resets both teams four times a year, and rotating contractors makes every team temporary.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In the food bank case, what should the project manager do about Tuesdays?`,
      why:`There are enough people over the week, and they're on the wrong day. Shift some people and some jobs before spending money. Leaning on the three who do turn up is a good way to have none.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`,
      case:`s2c5`,
      cq:3,
      opts:[
        `Call off the Tuesday deliveries until more people have signed up`,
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
      q:`A developer on an agile team is split across three projects. Their stories often sit half done, and the team's cycle time is rising. What should the project manager do?`,
      opts:[
        `Ask the developer to track time on each project`,
        `Work with the managers to cut the developer's assignments`,
        `Give the developer only small stories from now on`,
        `Ask the team to finish the developer's stories for them`
      ],
      a:1,
      why:`Splitting a person across projects costs time every time they switch, and it leaves work waiting. The fix is to reduce the split, working with the managers who set the assignments. Small stories are the near miss. They help work flow, but they don't remove the switching that's causing the delay. Tracking time measures the problem without fixing it, and having others finish the stories hides it.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A vendor's specialist and the internal test team both need the project's only test rig in the same week. The vendor's work is on the critical path, and the internal tests have two weeks of float. What should the project manager do?`,
      opts:[
        `Give the vendor the rig and move the internal tests`,
        `Split the rig's week evenly between the two groups that need it`,
        `Let whoever booked the rig first keep the week`,
        `Rent a second test rig for that one week`
      ],
      a:0,
      why:`When two activities compete for one resource, the critical path and float guide the call. The vendor's work can't slip without moving the end date, while the internal tests have room to move. Splitting the week is the near miss. It feels fair, but it delays the critical activity for no gain. First come, first served ignores the schedule, and a second rig costs money that the float already saves.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`An agile team decides it needs a user experience designer for two sprints to rework its onboarding screens. No one on the team has those skills. What should the project manager do?`,
      opts:[
        `Ask a developer to learn the design work in those sprints`,
        `Tell the team to postpone the onboarding work`,
        `Help the team bring in a designer from the design group`,
        `Have the product owner design the screens`
      ],
      a:2,
      why:`A servant leader helps the team get what it needs, including skills it doesn't have. Working with the functional manager or resource owner to bring in a designer supports the team's decision. Having a developer learn it is the near miss. Building skills across the team is good, but learning design from scratch in two sprints risks poor screens. Postponing delays value, and the product owner owns what to build, not the design work.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In the utility app case, what should the project manager do about the firm's invoices and the failed stories?`,
      opts:[
        `Withhold all payment until the hours are explained`,
        `Approve the invoices and track hours more closely`,
        `Ask the firm to replace the developers on the team`,
        `Verify the hours and raise both issues with the firm`
      ],
      a:3,
      why:`Under time and materials the buyer pays for verified hours, and the vendor's performance is judged by accepted work, not hours billed. The project manager verifies the hours and raises both issues with the firm under the contract's terms. Withholding all payment is the near miss. Holding back disputed hours may be allowed, but holding everything before checking anything breaks the contract's terms and the relationship. Approving skips the check, and asking for new developers jumps past a conversation.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`,
      case:`s2c1`,
      cq:3
    },
    {
      q:`In the museum move case, what should the project manager do about the smaller firm?`,
      why:`The museum's contract is with the moving firm, so that's who answers for it. The clause is there so the museum can check who handles its objects. Giving orders to the smaller firm muddles who's responsible if something breaks.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      case:`s2c4`,
      cq:2,
      opts:[
        `Tell the smaller firm how the museum wants its loads packed`,
        `Let it go, since the price to the museum hasn't changed at all`,
        `Hold those loads, and raise it in writing with the moving firm`,
        `Sign a new contract with the smaller firm for the forty loads`
      ],
      a:2
    },
    {
      q:`A buyer is signing a four-year contract for steel deliveries. Steel prices have swung widely, and the seller won't commit to one price for four years. Which contract type fits best?`,
      opts:[
        `Firm fixed price for the whole four year term`,
        `Fixed price with economic price adjustment`,
        `Cost plus award fee`,
        `Time and materials`
      ],
      a:1,
      why:`A fixed price with economic price adjustment lets the price move with an agreed index, such as a published steel price, which protects both sides over a long term. Firm fixed price is the near miss. It gives the buyer certainty, but the seller won't take the price risk, or will price it in heavily. Cost plus award fee and time and materials suit work whose scope is uncertain, not a defined product with a volatile price.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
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
      q:`The seller's project manager asks the buyer's project manager to approve a change to the delivery schedule by email. The contract says changes must be signed by the buyer's contracting officer. What should the buyer's project manager do?`,
      opts:[
        `Approve it by email to keep the work moving`,
        `Ask the seller to put the request in a letter`,
        `Show the new dates in the project schedule now`,
        `Send the request to the contracting officer`
      ],
      a:3,
      why:`Only someone with contract authority can change a contract, and this contract names the contracting officer. The project manager routes the request there, through the contract's change process. Asking for a letter is the near miss. A formal request helps, but it still doesn't give the project manager authority to approve it. Approving by email or updating the schedule acts as if a change exists before it legally does.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A buyer gets five bids for a roof. Four are within 5 percent of each other. The fifth is 35 percent lower. What should the buyer's project manager do?`,
      why:`It might be a clever firm, or somebody who's missed half of the job. Ask, and you'll know. Accepting a price that leaves something out usually comes back as claims. The clarification has to follow the procurement rules, so that it's fair to all five.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Accept that bid today, before the bidder can change its mind`,
        `Ask that bidder to show how its price covers all of the work`,
        `Turn that bid down, since a price so low has to be a mistake`,
        `Ask the other four to match it before the bids are compared`
      ],
      a:1
    },
    {
      q:`A buyer is choosing between two shortlisted vendors to build a product with an agile approach. Both proposals look strong on paper. What's a good way to choose?`,
      opts:[
        `Pick the vendor that quotes the lower hourly rate`,
        `Ask each vendor for a detailed fixed scope plan`,
        `Pay each vendor for a short trial sprint`,
        `Choose the vendor with the most agile certifications`
      ],
      a:2,
      why:`For agile work, seeing how a vendor actually works with the team tells the buyer more than any proposal. A short paid trial gives real evidence of delivery, collaboration and quality. A detailed plan is the near miss. It shows the vendor's thinking, but a fixed scope plan doesn't fit an agile approach, and it's still words on paper. The lowest rate ignores value, and certifications don't show how a vendor delivers.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A company has committed to cutting its supply chain emissions. Its project is about to request proposals for electric delivery vans and a charging service. What should the project manager do?`,
      opts:[
        `Include sustainability criteria in how proposals are scored`,
        `Choose the lowest price and ask about emissions afterward`,
        `Mention the emissions goal in the request's cover letter only`,
        `Leave emissions to the fleet team after the vans arrive`
      ],
      a:0,
      why:`Source selection criteria shape what sellers offer. Putting sustainability measures into the published evaluation criteria, with weights, means bids compete on them and the choice can be defended. Mentioning the goal in the cover letter is the near miss. It signals intent, but without scoring it doesn't affect which bid wins. Price first with questions later, and leaving it to the fleet team, both miss the point when it can still shape the contract.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`In the bottling line case, what cost performance would the remaining work need to finish within the budget, and what does that suggest?`,
      opts:[
        `About 0.89, close to the 0.80 achieved to date`,
        `About 0.80, the same as performance so far`,
        `About 1.25, which no recovery plan could reach`,
        `About 1.12, far above the 0.80 achieved to date`
      ],
      a:3,
      why:`The to complete performance index is the work left divided by the money left: (4.0 minus 1.2) divided by (4.0 minus 1.5), or 2.8 divided by 2.5, which is 1.12. The CPI so far is 0.80 (1.2 divided by 1.5), so needing 1.12 from here puts the budget out of reach without a real change, and the project manager should raise a new forecast. 0.89 is the near miss. It's the same ratio turned upside down. 0.80 is the CPI itself, and 1.25 is 1 divided by the CPI.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      case:`s2c2`,
      cq:1
    },
    {
      q:`Using the figure, what are the schedule and cost performance indexes at the status date?`,
      fig:`<prop type="chart" kind="evm" title="Earned value, $ thousands, months 1 to 10 (status date: end of month 6)" pv="40,90,150,220,290,360,420,470,500,520" ev="45,100,165,240,320,390" ac="50,115,190,275,365,445">At month 6: PV 360, EV 390, AC 445.</prop>`,
      opts:[
        `SPI about 0.92 and CPI about 1.14`,
        `SPI about 1.08 and CPI about 0.81`,
        `SPI about 0.81 and CPI about 1.08`,
        `SPI about 1.08 and CPI about 0.88`
      ],
      a:3,
      why:`SPI is EV divided by PV: 390 divided by 360, or about 1.08, so the work is ahead of plan. CPI is EV divided by AC: 390 divided by 445, or about 0.88, so each dollar spent has earned about 88 cents of planned value. SPI 1.08 with CPI 0.81 is the near miss. The SPI is right, but 0.81 divides PV by AC, and cost performance compares the value earned with what it cost. The other two turn the ratios upside down or swap them.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`In the museum move case, how much more than its budget should the museum expect the whole move to cost?`,
      why:`The overspend was a one time event, so add the work that's left at its planned cost: $400,000 plus $480,000 is $880,000. That's $80,000 over. $200,000 would be right if the first half's cost performance were going to carry on.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      case:`s2c4`,
      cq:1,
      opts:[`$200,000 more`, `$160,000 more`, `$80,000 more`, `$400,000 more`],
      a:2
    },
    {
      q:`A project has a BAC of $800,000, PV of $400,000, EV of $300,000 and AC of $350,000. The original end date can't move, so both cost and schedule performance are expected to weigh on the remaining work. Which estimate at completion fits?`,
      opts:[`About $933,000`, `About $850,000`, `About $1.07 million`, `About $1.13 million`],
      a:3,
      why:`When both indexes are expected to drive the rest of the work, EAC is AC plus (BAC minus EV) divided by (CPI times SPI). CPI is 300 divided by 350, or about 0.857, and SPI is 300 divided by 400, or 0.75. Their product is about 0.643, and 500,000 divided by 0.643 is about 778,000, so EAC is about 350,000 plus 778,000, or $1.13 million. $933,000 is the near miss. It's BAC divided by CPI, which assumes only cost performance carries on. $850,000 assumes the rest goes to budget, and $1.07 million is BAC divided by SPI.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`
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
      q:`An agile product has a fixed budget for the year. Halfway through, the remaining funds will cover about eight more sprints, but the backlog would take twelve. What should happen?`,
      opts:[
        `The team speeds up to fit twelve sprints of work into eight`,
        `The product owner orders the backlog to fit the eight sprints`,
        `The project manager asks the sponsor for four more sprints of funding`,
        `The team cuts testing to finish more stories per sprint`
      ],
      a:1,
      why:`With a fixed budget and flexible scope, the product owner orders the backlog by value so the most valuable work fits the funded sprints, and stakeholders see what won't make it. Asking for more funding is the near miss. It may be worth doing if the remaining items are valuable enough, but that's a business case for the product owner and sponsor, not a first step. Speeding up and cutting testing both ignore the team's real pace and quality.`,
      task:`R6`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A hybrid project is 40 percent complete and has used 70 percent of its contingency reserve. Most of the biggest identified risks are still ahead. What should the project manager do?`,
      opts:[
        `Stop drawing on contingency until the project is half done`,
        `Reassess the remaining risks against what's left`,
        `Move management reserve into contingency to top it up`,
        `Keep going and report the reserve at closeout`
      ],
      a:1,
      why:`A reserve burning faster than the work is a warning sign. The project manager reassesses the remaining risks against what's left, forecasts whether it will be enough, and reports the trend to the sponsor while there's still time to act. Moving management reserve is the near miss. It may end up being needed, but management reserve belongs to the sponsor or management and needs their approval, not a transfer by the project manager. Freezing contingency ignores risks that occur, and waiting until closeout is too late.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A hybrid project pays a key supplier in euros. Since the budget was set, the exchange rate has moved 8 percent against the project. What should the project manager do?`,
      opts:[
        `Update the forecast and apply the plan's currency rules`,
        `Ask the supplier to absorb the change in the exchange rate`,
        `Wait for the rate to move back before reporting it`,
        `Cut scope in other areas to cover the difference`
      ],
      a:0,
      why:`Currency movements are a known source of cost variance, and the financial management plan should say how they're handled, for example through contingency or a defined approval step. The project manager updates the forecast and follows those rules. Cutting scope elsewhere is the near miss. It might end up as one option, but deciding it alone skips the plan and the people who own scope. Pushing it onto the supplier ignores the contract, and waiting hides a real variance.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`The control chart shows fill weights for the last 20 samples. After sample 19, a supervisor wants to adjust the filling machine because it came close to the upper limit. What should the project manager advise?`,
      fig:`<prop type="chart" kind="control" title="Fill weight, grams, last 20 samples" mean="500" ucl="506" lcl="494" values="501,499,502,498,500,503,497,501,499,504,500,498,502,499,501,497,500,502,505,499"></prop>`,
      opts:[
        `Adjust the machine down. Sample 19 was near the limit.`,
        `Stop the line. The process is out of control.`,
        `Widen the limits. The samples vary too much.`,
        `Leave the machine alone. The process is in control.`
      ],
      a:3,
      why:`Every point is inside the control limits, with no runs or trends, so the variation is common cause, the normal noise of the process. Adjusting a stable process in response to noise, sometimes called tampering, usually makes the variation worse. Adjusting down is the near miss. It feels proactive, but sample 19 is still inside the limits, and nothing points to an assignable cause. The process isn't out of control, and control limits come from the data, not from preference.`,
      task:`R7`,
      domain:`Process`,
      approach:`predictive`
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
      q:`An agile team's stories all pass their acceptance tests, but users say the new app is too slow at busy times. Nothing in the team's quality standards mentions speed. What should the team do?`,
      opts:[
        `Write a single story to make the whole app faster`,
        `Ask users to avoid the app at peak times`,
        `Add performance standards to the definition of done`,
        `Test the app's performance once before the final release`
      ],
      a:2,
      why:`Non-functional needs like speed apply to every increment, so they belong in the definition of done, with a measurable standard that every story is checked against. A single story to fix speed is the near miss. It may fix today's problem, but without a standard each new story can make the app slow again. Testing once before release finds problems too late, and asking users to work around the app isn't quality.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`Inspectors on a hybrid project need a quick way to tally the types of defects they find during inspections, so the team can see which types are most common. Which tool fits?`,
      opts:[`A fishbone diagram`, `A check sheet`, `A control chart`, `A flowchart`],
      a:1,
      why:`A check sheet is a simple form for tallying defects by type as they're found, and its data can feed a Pareto chart later. A fishbone diagram is the near miss. It's a quality tool too, but it explores possible causes of a problem instead of counting what's found. A control chart tracks a process over time, and a flowchart maps the steps of a process.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A company makes hospital beds, with an app that controls them. Which two activities are managing quality, and not controlling it?`,
      why:`Managing quality looks at how the work is being done, so that the results can be trusted. Controlling quality looks at the results. Measuring beds, trying the alarm and rejecting the loose rails are all checks on the thing itself.`,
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
      q:`Testing an airbag inflator destroys it. The team needs to know whether a batch of 10,000 meets the standard. What should the quality plan use?`,
      opts:[
        `Testing of every inflator in the batch`,
        `A visual inspection of every inflator`,
        `Statistical sampling of the batch`,
        `The supplier's quality certificate alone`
      ],
      a:2,
      why:`When testing destroys the item, or testing everything costs too much, statistical sampling tests a planned number of items and uses the results to judge the batch. Relying on the supplier's certificate is the near miss. It's useful evidence, but on its own it isn't the project's own check of a safety part. Testing every item would leave nothing to ship, and a visual look can't find what the test checks.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`The client's quality requirements for a new office building include a minimum share of recycled content in its concrete. A supplier offers a cheaper mix that meets every strength test but has no recycled content. What should the project manager do?`,
      opts:[
        `Accept the mix that passes every strength test`,
        `Hold to the requirement unless the client changes it`,
        `Use the cheaper mix and report the shortfall at handover`,
        `Ask the supplier to certify the mix as recycled`
      ],
      a:1,
      why:`Sustainability requirements written into the client's quality criteria are part of quality, just like strength. The cheaper mix doesn't meet them, so it's out unless the client changes the requirement through change control. Accepting it because it's strong is the near miss. Passing strength tests is necessary, but quality means meeting all the requirements, not just some. Reporting the shortfall later hides a known gap, and a false certificate is fraud.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`In the utility app case, what should the project manager do about the release plan for the rule's start date?`,
      opts:[
        `Commit to all 210 points by the date and plan overtime`,
        `Ask the team to raise its velocity to 30 points`,
        `Ask the state for more time to meet the new rule`,
        `Put the rule's stories first and forecast 175 points`
      ],
      a:3,
      why:`Seven sprints at the team's average of 25 points gives about 175 points. All 210 won't fit, but the 60 points the rule needs will, if they come first. The product owner moves the rule's stories to the top, and the project manager shares the forecast range with stakeholders. Asking the state for more time is the near miss. It's an option if the rule work itself couldn't fit, but here it does. Committing all 210 with overtime and demanding a higher velocity both ignore the team's measured pace.`,
      task:`R8`,
      domain:`Process`,
      approach:`hybrid`,
      case:`s2c1`,
      cq:1
    },
    {
      q:`The chart shows a team's velocity for its first eight sprints. The release has 150 points left. Which forecast should the project manager give stakeholders?`,
      fig:`<prop type="chart" title="Velocity, points per sprint, sprints 1 to 8" labels="S1,S2,S3,S4,S5,S6,S7,S8" values="12,30,19,27,25,24,26,25"></prop>`,
      opts:[
        `About five sprints, based on the best sprint`,
        `Exactly six sprints, as a firm commitment`,
        `About 13 sprints, based on the first sprint`,
        `Six to seven sprints, based on the last five`
      ],
      a:3,
      why:`Early sprints are often unsteady while a team settles, and this team has held steady at 24 to 27 points for the last five sprints. Their average, about 25, gives six sprints, and the slowest of them gives seven, so six to seven is the honest range. A firm six is the near miss. Six is the likeliest result, but a single committed number hides the real spread. Using the best sprint or the first sprint picks an outlier.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`Using the network diagram, activity C will start 4 days late. What happens to the project's end date?`,
      fig:`<prop type="chart" kind="network" title="Network diagram, durations in days" nodes="A:4,B:6,C:3,D:5,E:2,F:4" edges="A>B,A>C,B>D,C>E,D>F,E>F"></prop>`,
      opts:[
        `The end date moves 4 days later`,
        `The end date doesn't change`,
        `The end date moves 2 days later`,
        `The critical path shifts to run through C`
      ],
      a:1,
      why:`The critical path is A, B, D, F at 4 plus 6 plus 5 plus 4, or 19 days. The other path, A, C, E, F, takes 13 days, so C has 6 days of total float. A 4 day delay uses 4 of them, and the end date holds. Moving 4 days is the near miss. That would be true if C were on the critical path, but it isn't. Moving 2 days comes from miscounting the float, and the A, C, E, F path would still be 2 days shorter than the critical path. C now has only 2 days of float left, so it's worth watching.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`The schedule shows equipment ordering waiting for the design review to finish. The team admits this is how they like to work, not a requirement, and the project needs to recover two weeks. What kind of dependency is it, and what does that allow?`,
      opts:[
        `Mandatory, meaning the order has to wait for the review`,
        `External, meaning the vendor controls the timing`,
        `Discretionary, meaning ordering could start earlier`,
        `Internal, meaning only the sponsor can change it`
      ],
      a:2,
      why:`A discretionary dependency is preferred logic, chosen from best practice or habit, not required by the nature of the work. It's the first place to look when fast tracking, accepting the added risk that the design changes after ordering. Mandatory is the near miss. Some ordering does depend on design, but the team has said this one is a preference. External dependencies involve outside parties, and internal describes who controls a dependency, not whether it's required.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A new agile team must size 200 backlog items before release planning next week. Planning poker on each item would take days. What should the team use?`,
      opts:[
        `Hours estimates for every item from the lead developer`,
        `Planning poker on only the first 20 items`,
        `Affinity estimating to group items by relative size`,
        `The same size for every item until work starts`
      ],
      a:2,
      why:`Affinity estimating lets a team sort many items quickly by relative size, often into buckets such as T-shirt sizes or point ranges, and that's enough for release planning. Planning poker on the first 20 is the near miss. It's accurate for those items, but it leaves 180 unsized, and release planning needs the whole picture. One person's hours estimate isn't a team estimate, and giving everything the same size tells nobody anything.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`An agile team's forecast shows the release landing three sprints after the date marketing wants. The sponsor offers to add four developers to the six person team next sprint. What should the project manager tell the sponsor?`,
      opts:[
        `New people will slow the team before they speed it up`,
        `Velocity will rise in step with the size of the team`,
        `The date will hold if the four start next sprint`,
        `The team must re-estimate its backlog for the new size`
      ],
      a:0,
      why:`Adding people late rarely brings a date in. New members need time to learn the product, and the team spends its own time helping them, so velocity usually drops for a few sprints before it rises, and a bigger team has more to coordinate. The project manager explains this and works with the product owner on what can fit by the date. Re-estimating is the near miss. The team will need to watch its new velocity, but story points measure relative size, so the backlog doesn't need resizing. Expecting velocity to rise in step, or the date to hold, overstates what four new people can do in three sprints.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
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
      q:`At the end of a sprint, a team reports that 10 of its 12 stories are "almost done." None of them meet the definition of done. How should the sprint's progress be reported?`,
      opts:[
        `As zero stories done this sprint`,
        `As about 80 percent of the work done`,
        `As 10 of the 12 stories done`,
        `As on track, pending final testing`
      ],
      a:0,
      why:`Agile teams count only work that meets the definition of done. Partly finished stories earn no credit, which keeps progress honest and brings problems out early. About 80 percent is the near miss. It reflects real effort, but it estimates partial work, which is exactly what the definition of done is meant to avoid. Counting 10 as done is false, and "on track" hides that nothing is finished.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A predictive project was due to finish two months ago and still has some work left. Its SPI has crept up from 0.80 to 0.98. The sponsor says the schedule must be nearly back on track. What should the project manager explain?`,
      opts:[
        `The project has made up most of its delay`,
        `The baseline must have been moved to the right`,
        `The team has been ahead of plan for two months`,
        `SPI heads toward 1.0 as a late project ends`
      ],
      a:3,
      why:`SPI compares earned value with planned value, and once the planned finish date passes, planned value is fixed at the full budget. Every bit of work done after that raises earned value toward the same total, so SPI climbs toward 1.0 even while the project stays late. The project manager should report the forecast finish date, not lean on the index. A moved baseline is the near miss. Rebaselining can lift SPI too, but nothing here says the baseline changed, and the late finish explains the rise on its own. Neither a recovered delay nor two months ahead of plan fits a project that's still unfinished after its due date.`,
      task:`R9`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`Before a status meeting, the project manager sees that the finance system's actual cost for the project is $60,000 higher than the project's own cost report. What should the project manager do first?`,
      opts:[
        `Find out why the two figures differ before reporting`,
        `Report the finance system's figure as the true one`,
        `Report the project's own figure as it stands`,
        `Report both figures and let the meeting decide`
      ],
      a:0,
      why:`Status has to be accurate, and two sources that disagree by $60,000 mean one is wrong or they count different things, such as accruals or overhead. Reconciling them first is what makes the report trustworthy. Reporting both figures is the near miss. It's transparent, but it hands the meeting a puzzle the project manager should solve. Picking either figure without knowing why they differ may report the wrong number.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`An AI tool forecasts a release date from the team's past velocity. The team points out that the next six weeks include holidays when half of them will be away. What should the project manager do?`,
      opts:[
        `Use the AI tool's forecast as it is`,
        `Ask the AI tool to run the forecast again`,
        `Stop forecasting until after the holidays`,
        `Adjust the forecast for the holidays`
      ],
      a:3,
      why:`An AI forecast is only as good as the data behind it, and this one can't know about the holidays. The team's knowledge should adjust the forecast, with the adjustment explained so stakeholders see why it differs from the tool's. Running the tool again is the near miss. It may give a slightly different number, but from the same data, still missing the holidays. Using the forecast as is ignores known facts, and dropping forecasting leaves stakeholders guessing.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`Customers complain that their requests take too long. The team measures from when work starts to when it's done, and that number looks fine. Which measure reflects what customers experience?`,
      opts:[
        `Cycle time, from start of work to done`,
        `Velocity, in points per sprint`,
        `Lead time, from request to delivery`,
        `Throughput, in items per week`
      ],
      a:2,
      why:`Lead time runs from when the customer asks to when they get it, including time waiting in the backlog, so it's what customers feel. Cycle time is the near miss. It's what the team has been measuring, from start of work to done, and it leaves out the waiting. Velocity and throughput measure how much the team completes, not how long one request takes.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In the online exam system case, which two things does the cumulative flow diagram show?`,
      why:`Review has gone from 2 items to 14. Three items a week were finished at the start, and one in the last week. Building has stayed at 6, and the total hasn't moved from 40.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`,
      case:`s2c3`,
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
      q:`At closeout, the project manager is archiving project records. A team member asks how long the records must be kept. What decides this?`,
      opts:[
        `The project manager's sense of what's useful`,
        `The sponsor's preference at the closeout meeting`,
        `The team's vote at the final retrospective`,
        `The organization's records retention policy`
      ],
      a:3,
      why:`How long records are kept is set by organizational policy, often driven by legal, contract or regulatory requirements, and the project manager follows it when archiving. The sponsor's preference is the near miss. The sponsor has authority on many project matters, but retention rules come from the organization and the law, not from one person's preference. The project manager's own judgment and a team vote don't override policy either.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A hybrid project's last deliverable has been accepted. Two purchase orders are still open, and a test environment the project rented is still billing monthly. What should the project manager do before closing?`,
      opts:[
        `Close the open orders and shut down the unused environment`,
        `Leave them for the finance team to sort out after closure`,
        `Keep the environment running in case the product needs it`,
        `Note them in the final report and then close the project`
      ],
      a:0,
      why:`Closing a project includes closing its financials. Open commitments are closed or settled, and resources that still cost money are released, with operations agreeing to anything they'll keep. Noting them in the final report is the near miss. It's honest, but the orders stay open and the environment keeps billing. Leaving them to finance shifts the project's work onto others, and keeping the environment just in case spends money nobody approved.`,
      task:`R10`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`An agile project's funded scope is done and the project will close, but the product will keep evolving under a product team. The backlog still has 80 items. What should happen to it?`,
      opts:[
        `Delete the remaining items at project close`,
        `Keep the project open until the backlog is empty`,
        `Hand the backlog to the product team's owner`,
        `Archive the backlog with the project records`
      ],
      a:2,
      why:`Projects end, and products carry on. The remaining backlog passes to whoever owns the product from here, so its value isn't lost. Archiving it with the project records is the near miss. The project's records do get archived, but a live backlog filed away stops being used. Deleting it throws away known needs, and keeping the project open until the backlog is empty means it never closes.`,
      task:`R10`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In the museum move case, what should the museum do about signing for the new building on Friday?`,
      why:`Small items can be finished after signing, as long as they're written down with dates. The door's different, because 4,000 objects have to come in through it. Holding out for all six would delay the move over a light switch.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`,
      case:`s2c4`,
      cq:5,
      opts:[
        `Wait for the loading door, and put dates on the five small items`,
        `Sign for it, since five of the six unfinished items are small ones`,
        `Refuse to sign until all six of the items have been finished off`,
        `Sign for it, and ask for a lower rent until all of it is working`
      ],
      a:0
    },
    {
      q:`An agile team finishes next Friday, and its members start new jobs the Monday after. What should the project manager protect time for this week?`,
      why:`After Friday the people are gone, and so is whatever they didn't pass on. New stories would be half done when they leave. A full history takes the whole week, and hardly anybody would read it.`,
      task:`R10`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Starting two more stories, to make good use of the last few days`,
        `Handing over the open work, and a last talk about what was learned`,
        `Writing a full history of every sprint since the project started`,
        `Planning the next release for whoever takes on the product now`
      ],
      a:1
    },
    {
      q:`A hybrid project's final software release goes live next week. The support desk has seen the software only once, in a demo. What should the project manager plan?`,
      opts:[
        `A support manual sent to the desk on launch day`,
        `Asking the desk to send tickets to the vendor`,
        `A short period where the team backs up the support desk`,
        `Delaying the release until the support desk is fully trained`
      ],
      a:2,
      why:`A transition period where project team members work beside the support desk after go live, often called hypercare, catches early problems and passes on knowledge while it's fresh. Delaying the release is the near miss. More training helps, but holding the release delays value when a support period can cover the gap. A manual on launch day comes too late to absorb, and sending tickets to the vendor bypasses the team that knows the system.`,
      task:`R10`,
      domain:`Process`,
      approach:`hybrid`
    }
  ]
}
);})();
