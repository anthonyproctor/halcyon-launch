// Practice exam 1, Process. Two Minutes Dead (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. The questions came from No Cure, No Pay's bank (2026-12-29)
// with ids of their own. They're neutral on purpose: nothing here names this book's people or gives away its story (tests/heist_exams.test.mjs).
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.heist=D.heist||{};(C.mock=C.mock||[]).push(
{
  part:`H1R Process`,
  form:1,
  formName:`Practice exam 1`,
  cases:[
    {
      id:`h1c1`,
      title:`Case: the clinic scheduling rollout`,
      text:[
        `A regional health network is replacing the scheduling system in its 12 clinics. A vendor supplies the scheduling platform under a fixed price contract. An internal team builds the links to the network's records system in two week sprints. The clinics go live in three waves, on dates set in the network's plan.`,
        `It's the end of sprint 6. The integration backlog has 150 points left, and the team's velocity over the last four sprints was 28, 31, 30, and 31. Wave 1, three clinics, goes live in six weeks.`,
        `The vendor's latest release failed 4 of its 20 acceptance tests. The contract says the vendor fixes failed tests within 10 business days at its own cost.`,
        `The managers of the wave 1 clinics found out their go live date from a network wide email, and one of them has asked for a meeting. In a wave 2 clinic, the nurse manager has told staff the new system will add work and is urging them to keep paper backups.`,
        `To test the links, the team wants a copy of real patient records loaded into its test environment next sprint.`
      ]
    },
    {
      id:`h1c2`,
      title:`Case: the county bridge replacement`,
      text:[
        `A county is replacing a two lane bridge under a predictive plan. The budget at completion is $12 million over 18 months. A steel supplier works under a fixed price contract, and a general contractor does the site work.`,
        `At the end of month 8, planned value is $6.0 million, earned value is $5.4 million, and actual cost is $6.0 million. The overrun comes from labor rates that are expected to stay where they are.`,
        `The power company must move a transmission line before the girders can be set in month 11. The move was due to finish last week and hasn't started. The power company isn't a party to any of the project's contracts.`,
        `Last week an inspector found two welds out of specification. The contractor ground them out and rewelded them, and they passed reinspection.`,
        `The downtown business association has asked for a temporary footbridge so shoppers can cross during construction. The sponsor wants the monthly report to the county board to show green, because the board votes on next year's budget soon.`
      ]
    },
    {
      id:`h1c3`,
      title:`Case: the theater tour`,
      text:[
        `A theater company is taking a show to six towns. A workshop is building the set from a fixed drawing. The lighting and sound program is being built in two week sprints by a team of five. Opening night comes straight after sprint 8.`,
        `<prop type="chart" kind="burnup" title="Lighting and sound program, story points" per="Sprint" days="8" done="0,20,40,60,80" scope="140,140,140,170,170" say="A burnup chart over eight sprints, in story points. The team has finished 20 points in each of the first four sprints, so 80 are done. The total scope was 140 points until sprint 2, and 170 points from sprint 3."></prop>`,
        `The lighting lead and the set builder both want the rehearsal stage on the same four evenings, and each has said that the other can wait. They're due to meet about it tomorrow.`,
        `The hall in the third town is a meter narrower than the drawing. The set builder says a narrower set would cost $3,200 and wouldn't delay anything. The project manager can approve changes up to $5,000 that don't move opening night.`,
        `The only sound engineer is also booked on another show, and half of her hours on this one have been lost. Nobody told the managers of the six halls the tour dates. They read them in a newspaper.`
      ]
    },
    {
      id:`h1c4`,
      title:`Case: the wind farm road`,
      text:[
        `An energy company is building a nine kilometer road to a wind farm site, under a predictive plan. A contractor is doing the work for a firm fixed price. The project manager can approve spending up to $25,000. Anything above that goes to the steering group, whose chair can decide by phone when it's urgent.`,
        `<prop type="chart" kind="grid" title="Who has a say in the road" names="no" items="Council:8.5,2.5;Village:2.5,8.5;Landowner:8.5,8.5" say="A power and interest grid with four boxes. The council has high power and low interest. The village has low power and high interest. The landowner has high power and high interest."></prop>`,
        `Part of the road crosses soft ground. The team can lay matting, or use stone only.`,
        `<prop type="chart" kind="tree" title="Crossing the soft ground" scale="k" tree="Matting:-60|It sinks,0.1,-200|It holds,0.9,0;Stone only:-20|It sinks,0.4,-200|It holds,0.6,0" say="A decision tree with two choices, in thousands of dollars. Matting costs 60 up front, with a 10 percent chance of sinking and losing 200, and a 90 percent chance of holding. Stone only costs 20 up front, with a 40 percent chance of sinking and losing 200, and a 60 percent chance of holding."></prop>`,
        `The nearest quarry has closed, so stone now comes from farther away. The contractor has sent a bill for $18,000 of extra hauling. The contract says that the contractor finds the stone and pays to bring it in.`,
        `Last week the crew uncovered an old stone wall. Moving the road around it will cost $40,000. The communications plan names one press officer as the only person who speaks to newspapers.`
      ]
    },
    {
      id:`h1c5`,
      title:`Case: the community garden app`,
      text:[
        `A city's parks office is building an app that lets people book plots in its community gardens. An agile team of six works in two week sprints. The first version is live in two gardens. The planting season starts in six weeks, and the backlog holds about ten weeks of work.`,
        `Last month 200 bookings failed. The team drew this diagram of what might be causing it, then traced every failure. Twin records caused 120 of them, slow maps caused 45, and the other causes shared the last 35.`,
        `<prop type="chart" kind="fishbone" title="Why bookings fail" effect="Failed bookings" causes="Rules:Mixed prices,Old plot map;App:Slow maps,Odd time outs;People:New clerks;Data:Twin records" say="A fishbone diagram. The problem is failed bookings. The causes are grouped in four: rules, with mixed prices and an old plot map; app, with slow maps and odd time outs; people, with new clerks; and data, with twin records."></prop>`,
        `In its last four sprints the team finished 24, 10, 26 and 25 points. Four people had flu in the sprint that finished 10. The backlog holds 100 points.`,
        `One developer built the link to the city's payment system, and she goes on leave for two months in three weeks. She's written a guide to it. The city's test version of the payment system has been down for eight days, and each week the city's IT desk says it'll be back next week.`
      ]
    }
  ],
  questions:[
    {
      q:`A company has publicly committed to cut its carbon emissions by 30 percent. A new warehouse is being built to a fixed plan, and an agile team is writing its control software. The plan covers scope, cost, and schedule but doesn't mention emissions. What should the project manager do?`,
      opts:[
        `Leave emissions to the facilities team after handover`,
        `Report the building's emissions once it's running`,
        `Write emissions targets into the project plan`,
        `Ask the sponsor whether the pledge applies here`
      ],
      a:2,
      why:`Sustainability goals belong in the plan from the start as critical information requirements: what's measured, the targets, who reports, and when. Asking the sponsor is the near miss. Checking scope with the sponsor is reasonable, but a public company commitment already applies, and the question only delays building it in. Leaving it to facilities or reporting after the fact means the design choices that drive emissions get made without the data.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`An agile team has a product roadmap, a prioritized backlog, and a release plan. A new sponsor asks where the project management plan is. What is the best response?`,
      opts:[
        `Write a full predictive plan with a detailed schedule for the sponsor`,
        `Walk the sponsor through the roadmap and backlog at a review`,
        `Ask the PMO to excuse the project from its planning requirements`,
        `Give the sponsor a short plan that references the existing artifacts`
      ],
      a:3,
      why:`Agile projects still plan, just differently. A light plan that points to the roadmap, backlog and release plan meets governance without duplicating anything. A walkthrough is the near miss. It helps the sponsor understand, but it leaves no plan of record. A detailed predictive schedule fights the approach, and an exemption dodges governance.`,
      task:`R1`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`During planning, the project manager finds that the quality management plan requires a two-week inspection that the draft schedule does not include. What should the project manager do next?`,
      opts:[
        `Work with the plan owners to resolve the conflict before baselining`,
        `Schedule the inspection in parallel with the next activities`,
        `Let the team resolve the conflict during execution`,
        `Baseline the schedule now and add the inspection by change request`
      ],
      a:0,
      why:`Integrating plans means making the subsidiary plans agree before the baseline is set, so the PM resolves it with the plan owners now. A change request later is the near miss. Change control is a real process, but using it for a conflict you already know about bakes a wrong baseline in on purpose. Running the inspection in parallel may break its logic, and leaving it for execution leaves the conflict open.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`On a hybrid project, a team member asks how a proposed change to the fixed hardware scope should be submitted and who decides on it. Where should the project manager direct the team member?`,
      opts:[
        `To the risk register, which lists the changes the team expects`,
        `To the change management plan, part of the project plan`,
        `To the project charter, which names the sponsor as approver`,
        `To the change log, which records each change request raised`
      ],
      a:1,
      why:`The change management plan, part of the project management plan, defines how changes are submitted, analyzed and approved, including the change control board. The change log is the near miss. It records each request and its status, but it doesn't define the process or who decides. The charter authorizes the project, not the change process.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`The PMO requires a 40-page plan template for every project. The project manager is leading a six-week internal project with four team members, with a booked office move and a small app built in sprints. What should the project manager do first?`,
      opts:[
        `Fill in every section of the PMO template`,
        `Skip the template for a short, low risk project`,
        `Propose a tailored version of the template to the PMO`,
        `Ask the sponsor to overrule the PMO for this project`
      ],
      a:2,
      why:`Tailoring is expected, but within governance, so the PM proposes a right sized version to the PMO that keeps the controls that matter. Filling in every section is the near miss. It follows the rule, but it wastes effort the PMO would likely agree to cut if asked. Skipping it or going around the PMO undermines governance.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A sponsor asks a team of four to keep the planning light on a ten week hybrid project. Which two things does the plan still need?`,
      why:`Light planning means keeping what people will use. Everybody needs to know what they're making, by when, and who can change it. The rest gets sized to a team of four.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `What finished looks like, and when each piece is due`,
        `Who can approve a change, and how somebody asks for one`,
        `An hour by hour list of tasks for the whole of the ten weeks`,
        `Each page of the company's planning template, filled in`,
        `A separate full plan for each area of project management`
      ],
      a:[0, 1]
    },
    {
      q:`An agile team is asked by stakeholders when a set of features will be available. The backlog is estimated in story points and the team has a stable velocity. What should the project manager do?`,
      opts:[
        `Commit to the requested date and ask the team to adjust its pace`,
        `Tell stakeholders that features will arrive when they're ready`,
        `Ask each developer for a completion date and use the latest`,
        `Forecast a date range from the backlog estimates and velocity`
      ],
      a:3,
      why:`Release planning uses the estimated backlog and the team's proven velocity to forecast a range of dates, then reviews it with stakeholders. Asking each developer is the near miss. It sounds careful, but personal dates ignore the team's measured pace. Committing to the requested date ignores the data, and agile teams can and should forecast.`,
      task:`R1`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`Match each question to the scope document that answers it.`,
      why:`The scope statement holds the boundaries. The WBS dictionary describes each package in enough detail to do it. The traceability matrix follows a requirement from the person who asked to the test that proves it.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `What have we agreed to leave out, and why?`,
        `Who does this work package, and what's in it?`,
        `Which test proves that this need was met?`
      ],
      right:[`WBS dictionary`, `Requirements traceability matrix`, `Lessons learned register`, `Scope statement`],
      a:[3, 0, 1]
    },
    {
      q:`A deliverable was built exactly to the approved specification, but the customer refuses to accept it because they now expect an additional capability. What should the project manager do first?`,
      opts:[
        `Add the capability at no cost to close the deliverable`,
        `Ask the sponsor to get the customer to sign acceptance`,
        `Review the acceptance criteria with the customer`,
        `Log a change request for the new capability`
      ],
      a:2,
      why:`Start by comparing the deliverable with the scope baseline and acceptance criteria together with the customer. A change request is the near miss. It's likely the right path if the capability is out of scope, but it comes after you and the customer agree on what was in scope. Adding it free is gold plating at a loss, and pressing for a signature damages the relationship.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`The team says it cannot estimate the cost or duration of a deliverable in the work breakdown structure because it is too large and vague. What should the project manager do?`,
      opts:[
        `Decompose the deliverable until each part can be estimated`,
        `Use an analogous estimate from a past project with a buffer`,
        `Remove the deliverable from the WBS until requirements arrive`,
        `Ask the sponsor to approve a fixed amount for the deliverable`
      ],
      a:0,
      why:`The work package is the lowest WBS level where work can be estimated, scheduled and assigned, so a deliverable that can't be estimated gets decomposed further. An analogous estimate is the near miss. It's a real technique, but here it covers a vague deliverable with a guess instead of breaking it down. Removing scope or fixing an amount doesn't solve the problem.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`On a hybrid contract, the customer reviews each completed increment at the end of a milestone and signs off before the next payment is released. Which process is this?`,
      opts:[
        `Quality control, checking deliverables against requirements`,
        `Monitor and control scope, managing changes to the baseline`,
        `Monitor and control project performance against the plan`,
        `Validate scope, the customer's formal acceptance of deliverables`
      ],
      a:3,
      why:`Validate scope is the customer's or sponsor's formal acceptance of completed deliverables. Quality control is the near miss. It also checks deliverables, but it's the team checking correctness before the customer sees them, and PMBOK 8 places it inside monitor and control scope. Monitor and control scope also manages changes to the baseline, and monitor and control project performance compares results to the plan.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A developer added animated dashboards that were not in the requirements because they thought the customer would love them. The extra work delayed testing by two days. What should the project manager do?`,
      opts:[
        `Thank the developer and add the dashboards to the baseline`,
        `Remove the dashboards and log the behavior in the issue log`,
        `Talk with the developer and send the dashboards to change control`,
        `Keep the dashboards and shorten testing to recover the time`
      ],
      a:2,
      why:`Gold plating, adding features nobody asked for, adds risk, cost and untested scope. The PM talks it through with the developer and lets change control decide on the feature. Removing the dashboards is the near miss. It undoes the gold plating, but it skips the decision and turns a coaching moment into a record against the developer. Adding them to the baseline or cutting testing rewards the problem.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`During backlog refinement, the team says several user stories at the top of the backlog are too large to finish within one sprint. What should happen next?`,
      opts:[
        `Extend the next sprint to four weeks to fit the large stories`,
        `Split the stories with the product owner into smaller slices`,
        `Start the large stories and carry the rest into the next sprint`,
        `Ask the team to estimate the stories in more detail first`
      ],
      a:1,
      why:`Refinement is where large items are split into smaller, valuable, testable slices with the product owner. More detailed estimates are the near miss, but a precise estimate of a story that's too big still leaves it too big. Stretching sprints breaks the cadence, and carrying work over hides real progress.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A story in the backlog says, "As a user, I want reports." The team is about to refine it. What does it need most?`,
      why:`Nobody can size it, build it or test it until they know who it's for and what it helps them do. Points come after that. "A shop manager wants last week's returns by item, to spot a bad batch" is a story.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Which user needs what report, and what they'd do with it`,
        `How many points the developers think that it's worth`,
        `Which developer will build it, and in which of the sprints`,
        `Which software library will be used to draw the charts`
      ],
      a:0
    },
    {
      q:`At a sprint review, the product owner says a story is not done, but the developers say it meets their standard. The team has never written down what done means. What should the project manager do?`,
      opts:[
        `Back the product owner, who speaks for the customer`,
        `Back the developers, who know the technical work`,
        `Mark the story done and revisit the standard later`,
        `Help the team and PO write a definition of done`
      ],
      a:3,
      why:`A shared, explicit definition of done prevents this exact disagreement, so the PM facilitates the team and product owner to agree on it and then applies it. Backing the product owner is the near miss. They do accept the work, but without a written standard the same argument returns next sprint. Marking it done ducks the issue.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In the community garden app case, there isn't time for the whole backlog before planting starts. Which two pieces would give gardeners something they can use by then?`,
      why:`Each of those lets a person do one whole thing. A database or a set of screens is a layer, and nobody can plant a tomato with a layer.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`,
      case:`h1c5`,
      cq:2,
      kind:`multi`,
      choose:2,
      opts:[
        `The design for the whole season, agreed and signed by the city`,
        `Swapping a plot with another gardener, from start to finish`,
        `Joining the waiting list for a full garden, and hearing back`,
        `The database for all of the features, with no screens yet`,
        `The screens for all of the features, with nothing behind them`
      ],
      a:[1, 2]
    },
    {
      q:`A clinic's new booking app has been live for two months. Which two facts show that the release has brought value?`,
      why:`Value is something that got better for the people the project's for. Stories finished, velocity and a pleased sponsor are about the work. They can all look good while nothing changes for a patient.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `Fewer patients miss their visit than before the release`,
        `All forty of the stories in the release were done on time`,
        `The team's velocity went up in each of its last three sprints`,
        `The sponsor came to all of the reviews, and liked each one`,
        `Staff now spend an hour less each day on booking forms`
      ],
      a:[0, 4]
    },
    {
      q:`One team can build two features, one after the other. Feature A takes 2 weeks and is worth $4,000 a week once it's live. Feature B takes 6 weeks and is worth $6,000 a week. Which should come first?`,
      why:`If B goes first, A waits 6 extra weeks at $4,000, which is $24,000. If A goes first, B waits 2 extra weeks at $6,000, which is $12,000. A small job with a decent value often beats a big one with a better value.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `A, since that order loses $12,000 less while people wait`,
        `B, since it brings in $2,000 more in each week that it's live`,
        `Either one, since the two of them take eight weeks in all`,
        `B, since the longer piece of work carries the greater risk`
      ],
      a:0
    },
    {
      q:`Usage data shows that customers rarely use most of the features released over the last three sprints. What should the project manager do?`,
      opts:[
        `Keep delivering the approved roadmap as planned`,
        `Ask the team to speed up to ship more features`,
        `Ask marketing to promote the features already released`,
        `Help the PO find out from users why usage is low`
      ],
      a:3,
      why:`Value based delivery means checking that what you ship is actually valuable, and low usage is feedback. The PM supports the product owner in learning from users and reprioritizing. Promotion is the near miss. It might lift usage, but it assumes users just don't know about the features, before anyone has asked them. Shipping more, or more of the same, repeats the problem.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A traditional organization plans one large release at the end of an 18-month project. Stakeholders worry about the risk of discovering problems late. What should the project manager propose?`,
      opts:[
        `Add detailed status reports to show the risk as it builds`,
        `Deliver the product in increments people can use`,
        `Raise the contingency reserve to cover late problems`,
        `Extend the final testing phase to find problems earlier`
      ],
      a:1,
      why:`Incremental delivery surfaces problems early, delivers value sooner and reduces the risk of one big release. A longer test phase is the near miss. It catches more, but it still finds problems at the end, when they're most expensive. More reporting or reserve treats the symptoms.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A team notices that features take 30 days to reach customers, but only 4 of those days involve actual work. What technique best helps the team find and remove the waste?`,
      opts:[
        `Earned value analysis of the cost of each feature`,
        `Value stream mapping from first request to delivery`,
        `Monte Carlo simulation of the next release date`,
        `A cumulative flow diagram of the team's board`
      ],
      a:1,
      why:`Value stream mapping shows every step and the waits between them, so the team can see where the 26 idle days go and remove them. The cumulative flow diagram is the near miss. It shows work piling up on the board, but it doesn't cover the steps before and after the board, where much of the waiting often sits. Earned value and Monte Carlo answer cost and date questions.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`At the end of a sprint, the team plans to show stakeholders a slide summary instead of the working increment because the demo environment is unstable. What should the project manager advise?`,
      opts:[
        `Present the slides and demo the increment next sprint`,
        `Stabilize the environment to demo the real increment`,
        `Cancel the review and email the slides to stakeholders`,
        `Hold the review with the team only this sprint`
      ],
      a:1,
      why:`The sprint review exists to inspect the real increment with stakeholders and adapt the backlog from their feedback. Slides now and a demo later is the near miss. It keeps the meeting, but stakeholders can't judge a product they can't see working, and a sprint of feedback is lost. Canceling or holding it without stakeholders loses it entirely.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`Halfway through a project, a competitor releases a similar product, and the original business case may no longer hold. What should the project manager do first?`,
      opts:[
        `Keep delivering to the plan the sponsor approved`,
        `Speed up delivery to beat other competitors to market`,
        `Review the business case with the sponsor`,
        `Ask the product owner to reprioritize the backlog`
      ],
      a:2,
      why:`When conditions change, the PM reviews the business case with the sponsor, who decides whether to continue, change or stop. Reprioritizing the backlog is the near miss. It may follow, but whether the project still makes sense is the sponsor's decision, and it comes first. Rushing or carrying on assumes an answer nobody has given.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`The plan for a substation upgrade needs six electricians in June, and two of them have to be certified for high voltage. The maintenance department has offered six good electricians. Only one is certified. It's early April. What should the project manager do first?`,
      opts:[
        `Accept the six, since the number is what the plan asked for`,
        `Look now for a second certified electrician, or time to certify one`,
        `Give all of the high voltage work to the one who's certified`,
        `Move the high voltage work to the last week of the project`
      ],
      a:1,
      why:`Resources are planned by skill as well as by number, and in April there's still time to borrow, hire or certify somebody. Giving it all to one person is the near miss. The work was planned for two, so it'd take longer, and nobody could cover for them. Moving the work doesn't find the missing skill.`,
      task:`R4`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`In the theater tour case, which two steps would do the most about the sound engineer's lost hours?`,
      why:`She has two managers and nobody has settled whose day it is. Make the effect plain to the person who can help, then write the split down. Evenings only hide the problem, and booking all of her time starts a fight.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`,
      case:`h1c3`,
      cq:4,
      kind:`multi`,
      choose:2,
      opts:[
        `Ask her to do the missing hours in the evenings until the tour opens`,
        `Take the sound work out of the plan until she's got more time free`,
        `Agree in writing which days she works for each of the two shows`,
        `Show the other show's manager what the lost hours do to opening night`,
        `Book all of her time, and let the other show's manager find out later`
      ],
      a:[2, 3]
    },
    {
      q:`An agile team has one test rig for the sensors it builds. In the last two days of every sprint, everybody needs it at once, and some stories miss the review. For the first week, it's hardly used. What should the team try first?`,
      opts:[
        `Buy a second rig, so that nobody has to stand in line for it`,
        `Add two days to each sprint, so that all of the tests can be done`,
        `Skip the rig for stories that look simple, and test those by hand`,
        `Plan the work so that stories reach the rig all through the sprint`
      ],
      a:3,
      why:`There's enough rig for the work. The trouble is that all of the work gets there at the same time. Starting and finishing stories one after another spreads the load and costs nothing. A second rig is the near miss. It'd help for two days, and then both of them would stand idle. Longer sprints would only move the rush.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`An agile team works in two week sprints and uses 30 circuit boards in each one. It has 70 left. The supplier takes eight weeks to deliver, and nothing has been ordered. What should the project manager do?`,
      opts:[
        `Order now, and help the team plan for a sprint or two with no boards`,
        `Order in two sprints' time, when the team knows how many it needs`,
        `Order now, and tell the team that the boards will arrive before it runs out`,
        `Order when the last 30 are started, so that no money is tied up early`
      ],
      a:0,
      why:`70 boards last two sprints, with 10 to spare, and a delivery takes four. So the team runs short in the third sprint, even if the order goes in today. Order, then find work that doesn't need boards for the gap. Saying that they'll arrive in time is the near miss. Eight weeks sounds close until you count the sprints.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A project rents test servers for $4,000 a month. They run all day and night, and the team uses them for about six hours a week. What should the project manager do?`,
      why:`They're needed, and not all week. Turn them on when there's something to test, then see if it worked. Having the money doesn't make it well spent, and testing on the live system puts real customers at risk.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Run them only for the tests, and check that the bill comes down`,
        `Keep them as they are, since the budget has the money for them`,
        `Buy the same servers, so that there isn't a bill every month`,
        `Give them up, and run the tests on the live system from now on`
      ],
      a:0
    },
    {
      q:`A task requires 120 hours of effort. Two engineers are assigned, and each has 6 productive hours per day available for it. How many working days will the task take?`,
      opts:[
        `10 working days for the task`,
        `20 working days for the task`,
        `15 working days for the task`,
        `12 working days for the task`
      ],
      a:0,
      why:`Daily capacity is 2 engineers times 6 hours, or 12 hours per day. Duration is 120 hours divided by 12 hours per day, which equals 10 working days.`,
      task:`R4`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A new team member lacks experience with a tool that the project depends on. The work starts in three weeks. What should the project manager do?`,
      opts:[
        `Replace the member with someone who knows the tool`,
        `Plan targeted training for the member now`,
        `Give the tool work to the most experienced person`,
        `Ask the member to learn the tool on their own time`
      ],
      a:1,
      why:`Developing team skills is part of managing resources, and targeted training with pairing builds capability and spreads knowledge in the three weeks available. Routing the work to the expert is the near miss. It's safe this month, but it creates a bottleneck and leaves the new member behind. Replacing them or leaving it to their own time skips the PM's role.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A buyer needs a vendor to start a small piece of work immediately, but the scope cannot be defined in detail yet. Which contract type best fits?`,
      opts:[
        `Firm fixed price, setting the total cost up front`,
        `Fixed price with economic price adjustment, tied to an index`,
        `Cost plus fixed fee, with costs reimbursed as they occur`,
        `Time and materials, with a not-to-exceed limit`
      ],
      a:3,
      why:`When scope is unclear and work must start right away, time and materials fits, ideally with a not-to-exceed cap to protect the buyer. Cost plus fixed fee is the near miss. It also handles unclear scope, but it's built for larger, high risk work like research, where the buyer reimburses audited seller costs. Fixed price contracts need well defined scope.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`In the wind farm road case, what should the project manager do about the bill for extra hauling?`,
      why:`Under a firm fixed price the seller carries this cost, and the contract says so in words. Being allowed to spend $25,000 doesn't make the bill owed. Answer it now, because an unanswered bill turns into a claim.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      case:`h1c4`,
      cq:3,
      opts:[
        `Pay it, since it's under the $25,000 that the project manager can sign`,
        `Offer to pay half of it, so that the contractor doesn't slow the work`,
        `Turn it down in writing, and point to the clause on bringing in stone`,
        `Hold on to it until the contractor's last invoice comes in for payment`
      ],
      a:2
    },
    {
      q:`A hybrid project has several things to buy. Match each situation to the document that fits it.`,
      why:`Ask for information while you're still learning about the market. Ask for a quotation when price is all that's left to settle. Ask for a proposal when the method matters too. A purchase order comes after you've chosen.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`match`,
      left:[
        `Nobody knows yet which firms could do the work`,
        `The item is fully specified, and only the price is open`,
        `Each seller must say how they'd do it, and for how much`
      ],
      right:[`Request for quotation`, `Request for information`, `Purchase order`, `Request for proposal`],
      a:[1, 0, 3]
    },
    {
      q:`Your vendor works under cost plus incentive fee terms: target cost $300,000, target fee $24,000, share ratio 80/20 (buyer/seller). The vendor ends up spending $340,000. What does the buyer pay in total?`,
      opts:[`$364,000`, `$348,000`, `$356,000`, `$332,000`],
      a:2,
      why:`The vendor went $40,000 over its $300,000 target. The seller eats 20 percent of that, $8,000, so its $24,000 fee shrinks to $16,000. Costs get reimbursed in full, so it's $340,000 plus $16,000: $356,000.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`In the clinic case, how should the project manager handle the vendor's failed release?`,
      opts:[
        `Accept the release and log the four failures as defects`,
        `Reject it in writing and invoke the 10 day fix clause`,
        `Have the internal team fix the four failures this sprint`,
        `Withhold the next payment until the release is fixed`
      ],
      a:1,
      why:`The release didn't meet its acceptance criteria, so it isn't accepted. Tell the vendor in writing which tests failed and hold them to the contract's remedy, a fix within 10 business days at their cost. Withholding payment is the near miss. It may be allowed, but only if the contract provides for it, and it comes after the agreed remedy fails. Accepting it with defects gives up the buyer's leverage, and fixing it in house pays twice for the same work.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      case:`h1c1`,
      cq:2
    },
    {
      q:`A team can lease a machine for $1,200 per day, or buy it for $24,000 and pay $400 per day to operate it. After how many days does buying become the cheaper option?`,
      opts:[`After 20 days of use`, `After 15 days of use`, `After 60 days of use`, `After 30 days of use`],
      a:3,
      why:`Buying saves $1,200 minus $400, or $800 per day. Breakeven is $24,000 divided by $800 per day, which is 30 days. Beyond 30 days of use, buying costs less than leasing.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A buyer is hiring a vendor to build an app in sprints. The buyer wants to be able to stop early if the app isn't worth finishing. Which two terms would help the most?`,
      why:`To stop early and still have something, the buyer needs a way out and something to keep. Holding back all the pay would put most vendors off, and a fixed list leaves nothing to decide.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `Each sprint hands over working code, and the buyer owns it`,
        `The full list of features is fixed before the first sprint starts`,
        `All of the payment is held back until the whole app is delivered`,
        `The vendor owns the code until the very last invoice is paid`,
        `The buyer may end it after any sprint, for a fee that's agreed now`
      ],
      a:[0, 4]
    },
    {
      q:`The chart shows planned value, earned value, and actual cost through month 5 of an 8 month project. What is the project's status at month 5?`,
      fig:`<prop type="chart" kind="evm" title="Earned value, $ thousands, months 1 to 8 (status date: end of month 5)" pv="50,120,210,300,380,450,510,560" ev="45,100,170,240,300" ac="50,115,200,290,370">At month 5: PV 380, EV 300, AC 370.</prop>`,
      opts:[
        `Ahead of schedule and under budget`,
        `Behind schedule and over budget`,
        `Behind schedule and under budget`,
        `Ahead of schedule and over budget`
      ],
      a:1,
      why:`At month 5 earned value ($300,000) sits below both planned value ($380,000) and actual cost ($370,000). EV below PV means behind schedule, SPI = 300 / 380 = 0.79. EV below AC means over budget, CPI = 300 / 370 = 0.81. Behind and under budget is the near miss: it comes from comparing AC with PV instead of with EV. The two ahead answers read the curves the wrong way around.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`In the bridge case, what is the estimate at completion if cost performance continues as it has?`,
      opts:[`$12.0 million`, `$12.6 million`, `$13.3 million`, `$10.8 million`],
      a:2,
      why:`CPI = EV / AC = 5.4 / 6.0 = 0.90. When current performance is expected to continue, EAC = BAC / CPI = 12.0 / 0.90 = $13.3 million. $12.6 million is the near miss: it's AC + (BAC minus EV), which assumes the rest of the work goes to plan, and the labor rates will stay high. $12.0 million ignores the variance, and $10.8 million multiplies by the CPI instead of dividing.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      case:`h1c2`,
      cq:1
    },
    {
      q:`A project has a budget at completion of $500,000, an earned value of $200,000 and an actual cost of $250,000. The overrun came from a one-time vendor error, and future work should go as planned. What is the estimate at completion?`,
      opts:[
        `$625,000 estimate at completion`,
        `$500,000 estimate at completion`,
        `$600,000 estimate at completion`,
        `$550,000 estimate at completion`
      ],
      a:3,
      why:`When the variance is atypical, remaining work is expected at budget: EAC = AC + (BAC minus EV) = 250,000 + (500,000 minus 200,000) = $550,000.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A hybrid project has a budget at completion of $600,000. Its earned value is $240,000 and its actual cost is $300,000. The team expects costs to go on in the same way. Finish the note to the sponsor.`,
      why:`The CPI is 240 over 300, or 0.80, and $600,000 divided by 0.80 is $750,000. Take off the $300,000 already spent and $450,000 is left. $660,000 would be right if the overrun were a one time event.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`pull`,
      line:`We expect the whole project to cost {1}. That leaves {2} still to spend, and we'll finish {3}.`,
      blanks:[
        {opts:[`$480,000`, `$660,000`, `$750,000`], a:2},
        {opts:[`$300,000`, `$360,000`, `$450,000`], a:2},
        {opts:[`over budget`, `on budget`, `under budget`], a:0}
      ]
    },
    {
      q:`An agile release has a budget of $200,000 and 240 points of work. Each sprint costs $25,000. After four sprints, 90 points are done. At this pace, and counting whole sprints, what will the release cost?`,
      why:`The team does 22.5 points a sprint and has 150 left. That's 6.7, so 7 more sprints, at $175,000. Add the $100,000 already spent. $175,000 is only what's still to come.`,
      task:`R6`,
      domain:`Process`,
      approach:`agile`,
      opts:[`About $275,000`, `About $200,000`, `About $175,000`, `About $375,000`],
      a:0
    },
    {
      q:`Work package estimates total $800,000. The contingency reserve is $80,000 and the management reserve is $50,000. What are the cost baseline and the total project budget?`,
      opts:[
        `Baseline $800,000 and budget $930,000`,
        `Baseline $930,000 and budget $930,000`,
        `Baseline $850,000 and budget $930,000`,
        `Baseline $880,000 and budget $930,000`
      ],
      a:3,
      why:`The cost baseline includes work package estimates plus contingency: 800,000 + 80,000 = $880,000. The project budget adds the management reserve: 880,000 + 50,000 = $930,000.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`An agile team costs $40,000 per two-week sprint, including all members and tools. The product owner estimates six more sprints to reach the release goal. What is the forecast cost to complete?`,
      opts:[`$200,000 to complete`, `$240,000 to complete`, `$280,000 to complete`, `$120,000 to complete`],
      a:1,
      why:`Agile teams are often funded by burn rate. Forecast cost equals cost per sprint times remaining sprints: $40,000 times 6 = $240,000.`,
      task:`R6`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A project has a fixed building plan and an agile software team, and tracks one budget for both. Its cost performance index has dropped from 0.98 to 0.86 over three reporting periods. What should the project manager do next?`,
      opts:[
        `Wait one more period to confirm the trend`,
        `Ask the sponsor for funding to cover the overrun`,
        `Reduce testing scope to bring spending back in line`,
        `Analyze the variance to find the cause of the drop`
      ],
      a:3,
      why:`Three periods of decline is a trend, so the PM analyzes the cause, updates the forecast and reports with options. Asking for funding is the near miss. It may be one of the options, but it comes after the cause is known, since the fix might be elsewhere. Waiting hides the problem, and cutting testing trades cost for quality without a decision.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`In the bridge case, the same welder is due to do eight more welds. What should happen first?`,
      why:`The two welds are mended, and whatever made them fail is still there. It might be the welder, the rods, the cold or the drawing. More inspection would find the next bad weld without preventing it.`,
      task:`R7`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Go ahead, since both of the welds have now passed inspection`,
        `Have each of the eight welds inspected twice as they're done`,
        `Find out why the two welds failed, and fix the cause of it`,
        `Replace the contractor, since the work was out of tolerance`
      ],
      a:2,
      case:`h1c2`,
      cq:4
    },
    {
      q:`A support team is trying to improve its replies. Match each question to the chart that answers it best.`,
      why:`A scatter diagram shows if two things move together. A histogram shows how results are spread. A control chart follows one measure over time against its limits. A fishbone holds ideas about causes, with no measurements in it.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`,
      kind:`match`,
      left:[
        `Do replies get slower as more chats are open?`,
        `How are 500 reply times spread, from fast to slow?`,
        `Has the daily error rate left its normal range?`
      ],
      right:[`Histogram`, `Fishbone diagram`, `Control chart`, `Scatter diagram`],
      a:[3, 0, 2]
    },
    {
      q:`The control chart shows coating thickness for the last 20 samples. What should the project manager do?`,
      fig:`<prop type="chart" kind="control" title="Coating thickness, microns, last 20 samples" mean="50" ucl="56" lcl="44" values="49,51,50,48,52,50,49,51,53,50,48,51,58,50,49,52,50,51,48,50"></prop>`,
      opts:[
        `Have the team look for an assignable cause for sample 13`,
        `Treat sample 13 as normal variation in the process`,
        `Recalculate the control limits to include sample 13`,
        `Reject every batch coated after the chart started`
      ],
      a:0,
      why:`Sample 13 sits above the upper control limit while the rest vary randomly around the mean, a sign that something specific changed. Look for the assignable cause and act on it. Treating it as normal variation is the near miss. Variation inside the limits is normal, but a point outside them is the signal the chart exists to catch. Moving the limits hides it, and rejecting everything comes before anyone knows the cause.`,
      task:`R7`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`An agile team keeps finding many defects in a testing phase at the end of each release. What should the team do?`,
      opts:[
        `Add a longer hardening phase before each release`,
        `Have a separate test team inspect each finished story`,
        `Build testing into each sprint's definition of done`,
        `Accept minor defects to protect the release date`
      ],
      a:2,
      why:`Quality is built in, not inspected in. Testing inside each sprint, backed by the definition of done, catches defects when they're cheapest to fix. A separate test team is the near miss. It tests sooner, but it keeps testing as a handoff after the work instead of part of it. A longer hardening phase keeps the late feedback loop.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A project has hundreds of defect reports from many causes. The team has limited time and wants to fix the causes that matter most. Which tool should the project manager use?`,
      opts:[
        `A Pareto chart, ranking causes by how many defects each one produces`,
        `A scatter diagram, comparing two variables to find a correlation`,
        `A flowchart, mapping the steps of the process from start to end`,
        `A histogram, showing the distribution of a single measured variable`
      ],
      a:0,
      why:`A Pareto chart ranks causes by frequency so the team can attack the vital few that cause most defects, the 80/20 principle.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`An agile team building a mobile app learns the company has set energy use targets for software running on its servers. The team's definition of done covers tests and code review only. What should the team do?`,
      opts:[
        `Measure energy use once a year in a separate audit`,
        `Leave energy to the operations team that runs servers`,
        `Add an energy story to the backlog for a later release`,
        `Add an energy check to the definition of done`
      ],
      a:3,
      why:`Build sustainability into quality the same way as any other quality criterion: an agreed energy check in the definition of done applies to every increment. A later backlog story is the near miss. It gets the work planned, but every increment until then ships unchecked. A yearly audit finds problems long after they're built in, and operations can't fix code it didn't write.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A supplier offers a cheaper packaging material that passes every test, but it can't be recycled and the customer pays to dispose of it. The quality plan includes the customer's sustainability criteria. What should the project manager do?`,
      opts:[
        `Choose the cheaper material that passes the tests`,
        `Ask the customer to accept the cost of disposal`,
        `Compare the life cycle cost of both materials`,
        `Have the supplier certify the material as recyclable`
      ],
      a:2,
      why:`Cost of quality and sustainability look past the purchase price to the life cycle cost, including disposal, and to the criteria the customer set. Compare both materials on that basis before deciding. Passing the tests is the near miss. It covers performance, but not the sustainability criteria in the plan. Asking the customer to absorb the cost only moves it, and no certificate makes the material recyclable.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`In the community garden app case, the parks director asks how many sprints the backlog will take. What's the best answer?`,
      why:`At about 25 points a sprint it's four. With the flu sprint in, the average is 21, and that's nearly five. Give the range and say what's behind it. One exact number hides the doubt, and ten assumes that everybody's ill until spring.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`,
      case:`h1c5`,
      cq:3,
      opts:[
        `Four exactly, since three of the four sprints were normal ones`,
        `Ten at the most, since the team has dropped to 10 points before`,
        `Four to five, and explain why one sprint was so much lower`,
        `None yet, since a forecast needs at least six normal sprints`
      ],
      a:2
    },
    {
      q:`Using the network diagram, what is the critical path and its duration?`,
      fig:`<prop type="chart" kind="network" title="Network diagram, durations in days" nodes="A:3,B:5,C:4,D:2,E:6,F:3" edges="A>B,A>C,B>D,C>E,D>F,E>F"></prop>`,
      opts:[`A, B, D, F at 13 days`, `A, C, E at 13 days`, `A, B, D, F at 16 days`, `A, C, E, F at 16 days`],
      a:3,
      why:`Add each path. A, B, D, F is 3 + 5 + 2 + 3 = 13 days, and A, C, E, F is 3 + 4 + 6 + 3 = 16 days. The longest path is the critical path, so A, C, E, F at 16 days, and B and D have 3 days of float. A, B, D, F at 16 days is the near miss: the right duration on the wrong path. A, C, E leaves out F, which both paths end on.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A project is three weeks behind schedule. The sponsor will not approve any additional cost but accepts more risk. Which compression technique should the project manager use?`,
      opts:[
        `Crashing, adding resources to critical path work`,
        `Resource leveling, moving work to fit the people`,
        `Fast tracking, overlapping critical path activities`,
        `A deadline extension, approved through change control`
      ],
      a:2,
      why:`Fast tracking overlaps activities that would normally run in sequence. It adds risk and rework, not direct cost. Crashing is the near miss, since it also shortens the critical path, but adding resources costs money the sponsor won't approve. Leveling usually lengthens the schedule, and an extension doesn't recover the three weeks.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`In the clinic case, what should the project manager do about the integration forecast?`,
      opts:[
        `Agree with the product owner what fits before wave 1`,
        `Ask the team to raise its velocity to 50 a sprint`,
        `Move wave 1 back four weeks to fit all 150 points`,
        `Keep the date and report any gap after sprint 9`
      ],
      a:0,
      why:`At about 30 points a sprint, 150 points takes five sprints, or ten weeks, and wave 1 is six weeks away, so about 90 points fit. The product owner and sponsor decide what wave 1 needs most, or whether the date moves, with that forecast in front of them. Moving wave 1 is the near miss. It may be the answer, but it isn't the PM's call alone, and it may not be needed if wave 1 needs less. Asking for a higher velocity overcommits the team, and waiting until sprint 9 hides a gap the data already shows.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`,
      case:`h1c1`,
      cq:1
    },
    {
      q:`Four activities on this network are marked. Which one could slip the furthest without moving the finish?`,
      why:`The longest path is A, B, E, F at 14 days. The path through C is 11 days, so C has 3 days to spare. The path through G is 12, so G has 2. B and F are on the longest path and have none.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`,
      kind:`point`,
      chart:`<prop type="chart" kind="network" title="Fitting out a dental clinic, durations in days" nodes="A:3,B:5,C:2,D:4,E:4,G:3,F:2" edges="A>B,A>C,A>D,B>E,C>E,D>G,E>F,G>F" say="A network of seven activities, in days. A is 3 and comes first. B is 5, C is 2 and D is 4, and all three follow A. E is 4 and follows B and C. G is 3 and follows D. F is 2, comes last, and waits for E and G."></prop>`,
      spots:[
        {x:40.7, y:10, say:`Activity B, 5 days`},
        {x:40.7, y:42, say:`Activity C, 2 days`},
        {x:67.3, y:58, say:`Activity G, 3 days`},
        {x:94, y:42, say:`Activity F, 2 days`}
      ],
      a:1
    },
    {
      q:`A museum's new gallery, and a visitor guide app that's being built in sprints, are ten days late on the critical path. The opening date can't move, and there's no more money. Which two steps could win back the time?`,
      why:`Fast tracking costs risk and no money, and trimming scope cuts critical work. A night crew needs money that isn't there. Speeding up a job with float changes nothing, and the fire inspection isn't theirs to drop.`,
      task:`R8`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Move the guide's least used features to after the opening`,
        `Speed up a job that has another ten days of float in it`,
        `Overlap two critical jobs that don't need each other's results`,
        `Take the fire inspection out of the end of the schedule`,
        `Pay for a night crew on the longest of the critical jobs`
      ],
      a:[0, 2]
    },
    {
      q:`An agile team has missed its sprint commitment four sprints in a row. Management wants the team to commit to more points to catch up. What should the project manager do?`,
      opts:[
        `Agree with management and ask for extra hours next sprint`,
        `Plan the next sprint on the team's actual velocity`,
        `Lengthen the sprints to meet the original commitments`,
        `Re-estimate the backlog with the team before the next sprint`
      ],
      a:1,
      why:`Plan to proven velocity, not hope, and look for the cause of the spillover, such as large stories or interruptions. Re-estimating is the near miss. Estimates may be off, but new estimates without a change in how much the team plans to take on lead to the same misses. Committing to more or working overtime makes it worse.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A hybrid project has a fixed regulatory submission date and several agile software teams. How should the project manager manage the schedule?`,
      opts:[
        `Track only the regulatory date in a detailed Gantt chart`,
        `Let teams sprint independently and check readiness near the date`,
        `Convert the software work into fixed tasks on a detailed schedule`,
        `Map the team sprint cadences to a milestone schedule`
      ],
      a:3,
      why:`A milestone schedule anchored on the fixed date, with team sprints mapped to the milestones, gives one integrated view while the teams work iteratively. Independent sprints with a late check is the near miss. It respects agile, but a readiness check close to the date leaves no time to react. Converting everything to fixed tasks fights the approach.`,
      task:`R8`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`The chart shows a team's sprint burndown through day 7 of a 10 day sprint. What should the project manager do?`,
      fig:`<prop type="chart" title="Sprint burndown, points remaining (10 day sprint, 40 points planned)" labels="Day 1,Day 2,Day 3,Day 4,Day 5,Day 6,Day 7" values="40,37,34,34,34,34,33"></prop>`,
      opts:[
        `Report to the sponsor that the sprint has failed`,
        `Raise the stall with the team at the next standup`,
        `Ask each developer to log hours on every task`,
        `Wait for the sprint review to discuss the trend`
      ],
      a:1,
      why:`The burndown has been flat since day 3, with 33 of 40 points left and three days to go, so something is blocking the work. Raise it with the team at the daily standup to find the impediment, then work with the product owner on what can still meet the sprint goal. Waiting for the review is the near miss. The review will show it, but by then the sprint is over. Declaring failure to the sponsor skips the team, and logging hours measures effort instead of finding the block.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`An AI tool turns the team's sprint data into a status summary for stakeholders. It says the release is on track, but the burnup shows scope growing faster than completed work. What should the project manager do?`,
      opts:[
        `Send the summary built from the team's own data`,
        `Send both and let stakeholders decide which is right`,
        `Check the summary against the data before sending`,
        `Stop using the tool and write every report by hand`
      ],
      a:2,
      why:`AI output is a draft, and the project manager is accountable for what goes out. Check it against the source data and correct it before stakeholders see it. Here the burnup contradicts the summary. Sending both is the near miss. It's transparent, but it hands stakeholders a contradiction the PM should have resolved. Sending the summary as is reports a status that isn't true, and dropping the tool throws away its help instead of reviewing it.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`On a hybrid program, the executive steering committee asks for a monthly status report. What should the report emphasize?`,
      opts:[
        `A short summary of forecasts and the decisions needed`,
        `A full list of every task the team finished this month`,
        `Detailed technical notes on the engineering work`,
        `Velocity charts and story counts for each team`
      ],
      a:0,
      why:`Executives need status in context: variances, trends, forecasts and the decisions they have to make. Velocity charts are the near miss. They're real delivery data, but they're team level detail that doesn't tell executives what to decide. Task lists and technical notes miss the audience.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`In the theater tour case, what does the burnup chart say about opening night?`,
      why:`There are 90 points left and the team finishes 20 a sprint, so it needs four and a half more. That runs into sprint 9. A steady pace feels safe, but the scope grew by 30 points and the pace didn't.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`,
      case:`h1c3`,
      cq:1,
      opts:[
        `At this pace, the work will be finished about a sprint too late`,
        `At this pace, the work will be finished with one sprint to spare`,
        `The work is on time, since the team's pace hasn't dropped at all`,
        `Nobody can tell until the extra 30 points have been taken out`
      ],
      a:0
    },
    {
      q:`The burndown chart shows a sprint after 7 of its 10 days. At which marked point was the team furthest behind its plan?`,
      why:`Compare the work left with the plan for the same day. On day 3 the plan was 42 and 52 were left, so the team was 10 behind. Day 1 had the most work left and was only 3 behind. By day 7 it was 3 behind again.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`,
      kind:`point`,
      chart:`<prop type="chart" kind="burndown" title="Sprint burndown, story points left" left="60,57,54,52,41,34,26,21" days="10" say="A burndown chart over ten days, in story points left. The plan falls in a straight line from 60 to 0, which is 6 a day. The work left was 57 on day 1, 54 on day 2, 52 on day 3, 41 on day 4, 34 on day 5, 26 on day 6 and 21 on day 7."></prop>`,
      spots:[
        {x:19.7, y:9.4, say:`Day 1, 57 points left`},
        {x:36.6, y:15.6, say:`Day 3, 52 points left`},
        {x:53.5, y:37.7, say:`Day 5, 34 points left`},
        {x:70.5, y:53.8, say:`Day 7, 21 points left`}
      ],
      a:1
    },
    {
      q:`A project has two agile teams and a construction crew. Every team lead reports green status, but the project manager's data shows key milestones slipping and defects rising. What should the project manager do?`,
      opts:[
        `Report green, trusting the leads who are closest to the work`,
        `Report red to the sponsor before talking to the leads`,
        `Ask the leads to report amber as a middle ground`,
        `Review the data with the leads to agree on the real status`
      ],
      a:3,
      why:`This is a watermelon project, green outside and red inside. The PM reconciles the reports with the objective data alongside the leads, then reports the true status. Reporting red right away is the near miss. It's honest, but it skips the leads, who may know something the data doesn't, and it costs their trust. Green or amber misreports the facts.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`The project management plan says any cost performance index below 0.90 must be escalated to the steering committee. The current CPI is 0.88. What should the project manager do?`,
      opts:[
        `Escalate to the steering committee with options`,
        `Wait a period to see whether the CPI recovers`,
        `Escalate only if the CPI falls further below 0.90`,
        `Propose a lower threshold through change control`
      ],
      a:0,
      why:`Variance thresholds exist to get decisions to the right level on time. The PM follows the plan and escalates with analysis and recommended options. Waiting a period is the near miss. It seems prudent, but the plan already set the line, and 0.88 is past it. Lowering the threshold to avoid escalating defeats its purpose.`,
      task:`R9`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`On a release burnup chart, the completed work line rises steadily, but the total scope line has risen in each of the last four sprints. What does this show?`,
      opts:[
        `The team's velocity is falling sprint over sprint`,
        `Added scope is pushing out the completion forecast`,
        `The team is ahead of plan and will finish early`,
        `The chart is set up wrong for a burnup`
      ],
      a:1,
      why:`A burnup shows completed work and total scope as separate lines. A rising scope line means work is being added, which moves the forecast completion date. That's a conversation for the product owner and stakeholders. Falling velocity is the near miss, but the completed line is rising steadily, so the pace is fine.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A hybrid project is closing, and the project manager is writing the final report. Which two things belong in it?`,
      why:`The report says how it came out and who carries on watching the results, because benefits often show up after everybody has gone. Naming people for mistakes teaches the next team to hide them.`,
      task:`R10`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Who'll measure the benefits, and when they'll report on them`,
        `A plan for the next piece of work that the sponsor has in mind`,
        `Which team members made the most mistakes along the way`,
        `What was delivered, set against what was promised at the start`,
        `Every early draft of each document that was later replaced`
      ],
      a:[0, 3]
    },
    {
      q:`A company is retiring an app that an agile team built and has looked after for years. About 300 people still use it each week. What's the best way to close it down?`,
      why:`Closing down is work, and the users are part of it. Give them notice and a way to keep what's theirs. An app that nobody looks after turns into a security risk with 300 people inside it.`,
      task:`R10`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Tell users the end date, help them move their data, then stop it`,
        `Stop it this week, and deal with any complaints as they come in`,
        `Leave it running, with nobody looking after it, just in case`,
        `Pass it to the support desk, without an end date or a budget`
      ],
      a:0
    },
    {
      q:`An agile product is moving to a support team after its final release. The team says it already ran retrospectives every sprint, so a closing lessons learned review is a waste of time. What should the project manager do?`,
      opts:[
        `Skip the review and rely on the sprint retrospectives`,
        `Hold a short closing review that rolls up the retro themes`,
        `Ask each member to email their top lessons before leaving`,
        `Leave lessons learned to the support team later`
      ],
      a:1,
      why:`Retrospectives improve the team's own process sprint to sprint. Closure is where the project rolls those themes up into the organization's process assets so other teams benefit. Emailed lessons are the near miss. They collect something, but scattered emails don't get pulled together or shared. Skipping it or leaving it to support loses it.`,
      task:`R10`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`During procurement closure, the vendor has an open claim for additional payment that the buyer disputes. What should happen before the contract is closed?`,
      opts:[
        `Close the contract and pass the claim to the legal team`,
        `Pay the claim in full to close the contract on time`,
        `Hold the final payment until the vendor drops the claim`,
        `Settle the claim through negotiation or the dispute process`
      ],
      a:3,
      why:`Claims are settled before the contract closes, preferably by negotiation, otherwise through the dispute process the contract defines. Passing it to legal is the near miss. Legal may well be involved, but closing first leaves an open obligation on a closed contract. Paying in full just to close skips the process, and withholding payment to force the issue is bad faith.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A hybrid project goes live on Saturday. Nine of the ten readiness checks have passed. The tenth, a test that the old system can be switched back on, failed. What should the project manager recommend?`,
      why:`The way back only matters if Saturday goes wrong, and then it's the one thing that matters. Nine out of ten sounds good, but the checks aren't equal. The final call belongs to whoever signs off the go live.`,
      task:`R10`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Go ahead on Saturday, since nine checks out of ten have passed`,
        `Go ahead on Saturday, and test the switch back a week later`,
        `Hold the go live until the switch back has been shown to work`,
        `Take that check off the list, since the switch is rarely needed`
      ],
      a:2
    },
    {
      q:`A project is in closing, and the team members are returning to their functional managers. What should the project manager do as part of releasing them?`,
      opts:[
        `Release everyone on the same day once the work ends`,
        `Give each functional manager input on their people`,
        `Keep the team on the budget until the portfolio review`,
        `Ask each member to draft their own performance review`
      ],
      a:1,
      why:`Releasing resources is part of closure. Functional managers usually own the performance review, so specific input on each person's contributions makes sure the project work counts. Releasing everyone at once is the near miss. People do go back, but a single day ignores handoffs and leaves no input for their managers. Holding people on the budget wastes money, and a self review isn't feedback.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`
    }
  ]
}
);})();
