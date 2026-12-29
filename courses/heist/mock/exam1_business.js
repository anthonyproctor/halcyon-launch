// Practice exam 1, Business Environment. Two Minutes Dead (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. The questions came from No Cure, No Pay's bank (2026-12-29)
// with ids of their own. They're neutral on purpose: nothing here names this book's people or gives away its story (tests/heist_exams.test.mjs).
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.heist=D.heist||{};(C.mock=C.mock||[]).push(
{
  part:`H1B Business Environment`,
  form:1,
  formName:`Practice exam 1`,
  questions:[
    {
      q:`A newly formed hybrid project has three executives who each send direct instructions to team members. Priorities shift weekly and nobody knows who approves scope changes. What should the project manager do first?`,
      opts:[
        `Ask the sponsor to settle who holds decision rights`,
        `Ask the three executives to send every request through the PM`,
        `Set up a weekly meeting where the executives rank requests together`,
        `Put every executive request on the backlog for the team to size`
      ],
      a:0,
      why:`The root problem is that nobody knows who has authority, and the sponsor is the one who can settle that. Once decision rights are set, the rest follows. A joint ranking meeting is the strongest pull, but it only sorts priorities. It still leaves scope approval unowned and the executives directing the team. Funneling everything through the PM claims authority the PM hasn't been given.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`An agile team at a regulated bank is told that every release must be approved by a monthly change board. The team releases every two weeks. What is the best way for the project manager to handle this?`,
      opts:[
        `Batch two sprints of work into each monthly release to the board`,
        `Propose a standard change path with the board for low risk releases`,
        `Ask the sponsor to exempt the team from the change board this year`,
        `Keep the sprints but deploy only to staging between board dates`
      ],
      a:1,
      why:`Governance gets tailored with the people who own it. A pre-approved path for low risk releases keeps the board's oversight and lets the team ship often. Batching or parking work in staging both respect the board, but they hold back value every month and never fix the mismatch. An exemption goes around governance instead of working with it.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`On a large predictive project, the charter has been signed and planning is under way. The sponsor asks where the team will find its working rules for spending: the limits at each level, and who a request goes to when it's over one. What should define this?`,
      opts:[
        `The project charter the sponsor signed at initiation`,
        `The team charter the team writes in its first week`,
        `The project management plan's governance framework`,
        `The business case that justifies the investment`
      ],
      a:2,
      why:`The governance framework, documented in the project management plan, sets decision rights, spending thresholds and escalation paths for execution. The charter is the tempting answer. It authorizes the project and the PM and can list high level approval needs, but the working thresholds and escalation steps live in the governance framework. The team charter covers team norms, and the business case covers why the project is worth doing.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A project manager joins a program with two agile teams and a fixed price building contract. Its steering committee meetings keep getting canceled. Decisions that need executive input sit for weeks. What should the project manager do?`,
      opts:[
        `Email the open decisions to each executive for a quick reply`,
        `Ask the PMO to reschedule the committee meetings for next month`,
        `Decide the open items yourself and brief the committee later`,
        `Show the sponsor the cost of the delays and agree on a faster path`
      ],
      a:3,
      why:`This is a governance problem, so the PM takes it to the sponsor with the impact of the delays and agrees on a fix, such as a delegated decision path or a standing decision window. Rescheduling through the PMO sounds orderly, but it just moves the same bottleneck to next month. Email approvals skip the forum the decisions belong in, and deciding alone goes past the PM's authority.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A team wants to try an AI assistant that suggests code as developers type. The organization has no policy on AI tools yet. What should the project manager do?`,
      opts:[
        `Propose a small pilot with governance approval`,
        `Let the team start now under current rules`,
        `Wait until the organization issues a full AI policy`,
        `Let each developer decide whether to use it`
      ],
      a:0,
      why:`With no policy yet, take it to governance as a pilot with clear limits: what code and data the tool may see, how its output gets reviewed, and how results will be judged. Waiting for a full policy is the near miss. It's safe, but the team loses a chance to learn, and the organization loses a test case that would help write the policy. Starting with no rules, or leaving it to each developer, exposes code and data with no oversight.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`In the wind farm road case, the site foreman suggests writing the move around the old wall as two orders of $20,000, so that the project manager can sign both today. What should the project manager do?`,
      why:`It's one piece of work, so it's one decision, and it's over the limit. Splitting it gets around the rule that the limit is there for. The chair can decide by phone, so doing it right doesn't cost much time.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`h1c4`,
      cq:4,
      opts:[
        `Sign both of the orders, since each one of them is under the limit`,
        `Treat it as one $40,000 decision, and phone the chair about it today`,
        `Sign one of the orders today, and send the other one to the chair`,
        `Sign both of the orders, and tell the steering group next month`
      ],
      a:1
    },
    {
      q:`In the clinic case, how should the team get the test data it needs for the links?`,
      opts:[
        `Load the real records into the internal test system`,
        `Ask the vendor to supply its own sample patient data`,
        `Use masked records the privacy office has approved`,
        `Load real records but limit who on the team sees them`
      ],
      a:2,
      why:`Patient records carry privacy obligations wherever they're copied, test systems included. Use masked or synthetic data the privacy office has approved, built to the same formats as the real records. Limiting who sees real records is the near miss. It cuts exposure, but real data still sits in a less protected system without approval. Loading it as is ignores the obligation, and the vendor's sample data won't match the network's own records.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`agile`,
      case:`h1c1`,
      cq:5
    },
    {
      q:`A hospital extension has to meet 40 safety requirements before it opens. 34 are met. Four are open with an owner and a date. Two are overdue, and nobody owns them. Finish the report line.`,
      why:`34 out of 40 is 85 percent. The four open ones are being looked after. The two with no owner won't fix themselves, and they're already late.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`pull`,
      line:`The project has met {1} of its requirements. The first thing to sort out is {2}.`,
      blanks:[
        {opts:[`90 percent`, `85 percent`, `95 percent`], a:1},
        {
          opts:[`a new date for the four open ones`, `a check of the 34 that are met`, `who owns the two overdue ones`],
          a:2
        }
      ]
    },
    {
      q:`A project is fitting out shops to a fixed plan and building their payment app in sprints. The app will store customers' card data. Midway through design, a team member points out that the industry's card security standard applies, and nobody has planned for it. What should the project manager do next?`,
      opts:[
        `Confirm what the standard requires of the design`,
        `Add a security test in the final week before launch`,
        `Ask the vendor to confirm its product complies`,
        `Drop card storage from scope to avoid the standard`
      ],
      a:0,
      why:`Start by confirming the compliance requirement and what it demands, then assess the gap and the consequences of missing it before choosing the approach. Dropping card storage is the near miss. It may turn out to be the best design, but deciding it before the analysis may cut a feature the business needs. A test in the final week finds problems too late to fix cheaply, and a vendor's claim doesn't cover how the project uses the product.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A project manager is asked by a senior executive to mark a compliance test as passed so a product can ship on time. The test actually failed. What should the project manager do?`,
      opts:[
        `Ask the test lead to recheck the setup and rerun the test`,
        `Record the failure accurately and brief the sponsor on options`,
        `Report the failure only to the executive who asked`,
        `Mark it passed with a note that a retest is planned`
      ],
      a:1,
      why:`PMI's Code of Ethics (2025 edition, 5.3.1) doesn't allow misleading statements, so the PM declines, records the real result and helps the sponsor weigh real options such as a fix, a delay or a waiver through proper channels. A recheck of the setup is the near miss. It can be fair if the setup is in doubt, but here it dodges the request to falsify and delays an honest report. Telling only the executive keeps the sponsor in the dark, and marking it passed is a false record.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A developer pastes customer records into a public AI chatbot to get help writing test data. Company policy forbids sharing customer data with outside tools. What should the project manager do first?`,
      opts:[
        `Ban AI tools for the whole team until further notice`,
        `Ask the developer to delete the chat history at once`,
        `Report it under the data policy to contain it`,
        `Add a reminder about the policy to the retrospective`
      ],
      a:2,
      why:`Customer data in an outside AI tool may be a privacy breach. Follow the organization's incident process: report it to the data owner or privacy office so they can assess and contain it, then fix the cause, such as approved tools and masked test data. Deleting the history is the near miss, but it doesn't undo what the tool already received, and it skips the people who must assess it. A blanket ban punishes everyone, and a retrospective reminder is too slow for a possible breach.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A regulator orders a project to stop digging a tunnel until it has looked into a crack in the wall. The project manager has survey data that shows the crack is old and harmless. What should the project manager do?`,
      opts:[
        `Carry on with the digging, and send the regulator the survey data`,
        `Carry on in the other half of the tunnel until the review is over`,
        `Stop, and take it that the order is final until the regulator calls`,
        `Stop, give the regulator the survey data, and ask it to look again`
      ],
      a:3,
      why:`An order from an authority gets followed, even when you think it's wrong. Then you use the way that's there for arguing with it: in writing, with the evidence, and up to an appeal if it comes to that. Stopping and saying nothing keeps to the order, but the regulator never sees what you know.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`On a predictive project, a key stakeholder asks a developer directly to add a new report. The developer starts the work. What should the project manager do?`,
      opts:[
        `Pause the work until the request goes through change control`,
        `Let the developer finish and raise a change request afterward`,
        `Add the report to the baseline and tell the sponsor afterward`,
        `Ask the stakeholder to send future requests through the PM`
      ],
      a:0,
      why:`On a predictive project, scope changes go through the change control process before the work happens: document, assess, decide, then update baselines. Raising a change request afterward is the near miss. It uses the right tool in the wrong order, and the work is already done without approval. Redirecting future requests is fine, but it doesn't deal with the work underway now.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`In the theater tour case, what should the project manager do about the narrower set?`,
      why:`The project manager has the authority for this one, and it still needs a real look. A narrower set moves the lights, and nobody has asked that team. Approving on the set builder's word alone misses half of the effect.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`h1c3`,
      cq:3,
      opts:[
        `Approve it now, since it's under $5,000 and there's no delay`,
        `Check what it does to the lighting, then approve it and log it`,
        `Send it to the producers, since the drawing was agreed by them`,
        `Keep the set as it's drawn, and look for a different hall`
      ],
      a:1
    },
    {
      q:`On an agile project, the product owner decides the order of the backlog. Which two changes need somebody else's approval as well?`,
      why:`The backlog belongs to the product owner, and the contract date and the budget don't. Those were agreed with other people, so those people decide. Ordering, splitting and dropping stories is the product owner's daily work.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `Splitting one large story into three that are much smaller`,
        `Moving the release past the date that's written in the contract`,
        `Dropping a story that nobody has asked about since spring`,
        `Adding a paid service that goes over the approved budget`,
        `Moving a small story above another one of the same size`
      ],
      a:[1, 3]
    },
    {
      q:`A hybrid project has a fixed scope hardware component and an agile software component. The customer requests a change that affects both. How should the project manager handle it?`,
      opts:[
        `Add the whole change to the software backlog for the PO to rank`,
        `Send the whole change through formal change control for both parts`,
        `Let each team lead handle their part using their own process`,
        `Assess the combined impact before routing each part to its process`
      ],
      a:3,
      why:`In a hybrid setup, the PM looks at the impact across both parts, then uses formal change control for the baselined hardware and backlog ranking for the software, kept in step. Splitting it between the team leads is the close call, but nobody then owns the combined impact. Forcing one process on both parts fits one side and fights the other.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`An agile team is building features inside a scope that a change board has approved. A team member finds a defect fix that would also change how a feature works for users. The fix is small. What should the project manager do?`,
      opts:[
        `Route the fix through change control as a change`,
        `Approve the fix yourself as a routine defect repair`,
        `Let the developer ship it with a note in the release notes`,
        `Hold the fix for the next planned release and notify users`
      ],
      a:0,
      why:`A fix that changes how users work with a feature is a change, so it goes through the agreed change process no matter how small it is. Approving it as a routine repair is the tempting one, but it treats a change in behavior as if it weren't one. Release notes tell users after the fact, and holding the fix leaves a known defect in place without a decision.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`On a hybrid project, a customer asked for a second loading bay. The change board turned it down. The customer found out a month later, from one of the drivers, and is angry. What should change from now on?`,
      opts:[
        `The board should meet each week, and give every request a faster answer`,
        `Whoever asks should be told the decision and the reason on the same day`,
        `The board's minutes should be put out to all customers every quarter`,
        `The agile team should pass on the board's decisions at its reviews`
      ],
      a:1,
      why:`Change control isn't finished when the board decides. The people who asked, and the people it touches, need to hear the answer and the reason. The project manager sees that they do. A faster board is the near miss. This decision wasn't slow. Nobody passed it on.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`In the community garden app case, which two things should the project manager do about the city's test system?`,
      why:`Eight days of "next week" is long enough, so take it to somebody who can fix the date. In the meantime there's other work of value to do. Code that hasn't been tested isn't done.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`,
      case:`h1c5`,
      cq:5,
      kind:`multi`,
      choose:2,
      opts:[
        `Raise the next sprint's goal, to make up for the time that's been lost`,
        `Ask the head of the city's IT desk today for a date they'll stand by`,
        `Mark the payment stories as done, since the code has been written`,
        `Keep the developers free, so that they can start as soon as it's back`,
        `Help the team pick up stories that don't need the payment link`
      ],
      a:[1, 4]
    },
    {
      q:`In the bridge case, what should the project manager do first about the transmission line?`,
      opts:[
        `Log it as an issue that threatens month 11`,
        `Ask the contractor to set the girders around the line`,
        `File a claim against the power company for the delay`,
        `Wait one more week to see whether the work starts`
      ],
      a:0,
      why:`The move was due and hasn't started, so it's an issue now, not a risk. Log it with an owner, work out how much float there is before the girders in month 11, then take it up with the power company and, if needed, the sponsor. Working around the line is the near miss. It may become the workaround, but it's a safety and engineering call that needs the analysis first. The power company isn't under contract, so a claim has no basis, and waiting burns float.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`h1c2`,
      cq:2
    },
    {
      q:`An agile team's velocity has dropped for three sprints. In the retrospective, team members say constant interruptions from other departments are the cause. What should the project manager do?`,
      opts:[
        `Work with the department heads to send requests through the PO`,
        `Ask the team to log every interruption for one sprint`,
        `Report the drop in velocity to the sponsor as a delivery risk`,
        `Tell the team to decline requests from outside the project`
      ],
      a:0,
      why:`The retrospective already found the cause, so the PM protects the team by working with the other departments to channel requests through the product owner, who can rank them. Logging interruptions is the near miss. It's good evidence, but it delays a fix for a cause the team has already named. Declining everything hurts relationships, and reporting velocity doesn't remove anything.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`Three crews on a building program are waiting for a security sign off. The officer who gives it is on leave for two weeks. What should the project manager do first?`,
      why:`Somebody normally covers for a person on leave, so find them. Moving the opening is a last step, and it hasn't been earned yet. The crews can't sign off their own security.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Move the opening back by two weeks, until the officer is at work`,
        `Find out who holds the officer's authority this week, and ask them`,
        `Let the three crews sign it off among themselves in the meantime`,
        `Send the officer an urgent message, and start on some other work`
      ],
      a:1
    },
    {
      q:`The project manager keeps an issue log, but the same issues stay open for weeks with no progress. What is the most likely fix?`,
      opts:[
        `Escalate every issue older than two weeks to the sponsor`,
        `Add a priority rating to each issue in the log`,
        `Assign each issue to a named owner with a due date`,
        `Review the full issue log at every weekly status meeting`
      ],
      a:2,
      why:`Issues get resolved when each one has an owner, a due date and follow up. Reviewing the log weekly is the near miss. It adds attention, but a review with no owner still has nobody to act. A priority rating helps with order but not accountability, and escalating everything overloads the sponsor.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`On a hybrid project, the link between the new control software and the pumps stopped working this morning. Nobody on the agile team can finish a story without it, and the installers can't start Thursday's test. Two developers are on it. The others have begun new stories. What should the project manager suggest?`,
      opts:[
        `Let the others carry on, so that nobody's time goes to waste`,
        `Move Thursday's test back a week, and let the installers know`,
        `Ask the sponsor to pay for an outside expert to repair the link`,
        `Get the whole team working on the link until it's running again`
      ],
      a:3,
      why:`One thing has stopped everybody, so it's worth everybody's time. Agile teams call that swarming. Letting the others carry on is the near miss. They'd look busy, and each new story would end up waiting for the same link. Moving the test or paying for an expert may come later, if the team can't fix it.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A construction project plans to save two weeks by clearing a site during a protected bird's nesting season. The permit allows it with conditions, and local groups oppose it. What should the project manager do first?`,
      opts:[
        `Analyze the clearing plan as a project risk`,
        `Clear the site under the permit's conditions`,
        `Wait out the season without telling the sponsor`,
        `Ask the local groups to back the plan in writing`
      ],
      a:0,
      why:`This is a sustainability risk: harm to wildlife, a breach of the permit's conditions, and opposition that could stop the work. Analyze it, with options such as moving other work into the nesting season, and take the tradeoffs to the sponsor. Clearing under the permit's conditions is the near miss, but the permit is conditional and the risk to the project and the habitat remains. Waiting without telling anyone changes the schedule on the PM's own say, and asking opponents to sign on skips the analysis.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A team identifies a risk that a new regulation may require a redesign. The organization cannot change the regulation and the project cannot avoid it. The team decides to set aside time in case it happens. What response is this?`,
      opts:[
        `Passive acceptance with no reserve set`,
        `Active acceptance using a contingency reserve`,
        `Mitigation to reduce the probability of the risk`,
        `Transfer of the risk to an outside party`
      ],
      a:1,
      why:`Setting aside contingency time or money for a risk you choose to live with is active acceptance. Passive acceptance sets nothing aside. Mitigation would reduce probability or impact, and transfer would move it to a third party.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A contractor's account still has administrator access to the project's systems two months after the contractor's work ended. The risk register has no entry for it. What should the project manager do?`,
      opts:[
        `Add it to the register and review it next month`,
        `Ask the contractor to confirm nobody uses it`,
        `Have the access removed now and log the gap`,
        `Tell the security team to decide if it matters`
      ],
      a:2,
      why:`Leftover privileged access is a live security exposure, so have it removed now, then record the gap and a response that stops it recurring, such as an access review whenever a contract ends. Logging it for next month is the near miss. The register is right, but the door stays open in the meantime. A contractor's word isn't a control, and the security team should hear about it, but the project owns removing access to its own systems.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`An agile team wants to manage risk without a heavy risk register. Which practice best fits the agile approach?`,
      opts:[
        `Keep a short risk list and review it at the end of each release`,
        `Hold one risk workshop at kickoff and update it as needed`,
        `Have the scrum master keep the risk list for sprint reviews`,
        `Review risks at each planning session and add spikes to the backlog`
      ],
      a:3,
      why:`Agile teams handle risk continuously. They review risks at planning and retrospectives and use spikes or backlog items to cut uncertainty early. A short list reviewed at each release is the near miss. It's light, but a release is too long a gap for short iterations. A kickoff workshop leans on what the team knew on day one, and a single owner keeps risk away from the team.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`In the wind farm road case, a new survey says that stone only might be less likely to sink than the tree shows. How low would that chance have to be before stone only became the cheaper plan?`,
      why:`Matting has an expected cost of $60,000 plus 10 percent of $200,000, which is $80,000. Stone only costs $20,000 up front, so its expected loss has to stay under $60,000. That's 30 percent of $200,000.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`h1c4`,
      cq:2,
      opts:[`Below 10 percent`, `Below 20 percent`, `Below 38 percent`, `Below 30 percent`],
      a:3
    },
    {
      q:`A hybrid project's risk plan says that any risk with an impact of 4 or more goes to the sponsor, whatever it scores. Which marked risk has to go to the sponsor?`,
      why:`The rule goes by impact, and that's the only one with an impact of 4. The risk at probability 4, impact 3 has the highest score, 12 against 8, and it still stays with the team. Read what the plan says before you rank anything.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`,
      kind:`point`,
      chart:`<prop type="chart" kind="heat" title="Four risks, probability and impact from 1 to 5" names="no" items="A:4,3;B:2,4;C:3,2;D:5,1" say="A five by five risk grid. Probability runs up and impact runs to the right. One risk is at probability 4, impact 3. One is at probability 2, impact 4. One is at probability 3, impact 2. One is at probability 5, impact 1."></prop>`,
      spots:[
        {x:54.5, y:27, say:`Probability 4, impact 3`},
        {x:71.8, y:60.7, say:`Probability 2, impact 4`},
        {x:37.2, y:43.9, say:`Probability 3, impact 2`},
        {x:19.9, y:10.2, say:`Probability 5, impact 1`}
      ],
      a:1
    },
    {
      q:`A project manager notices that the team only lists threats in the risk register. What should the project manager encourage the team to do?`,
      opts:[
        `Keep the register focused on threats for this phase`,
        `Track opportunities in a separate log owned by the sponsor`,
        `Ask the team to identify opportunities as well`,
        `Add opportunities once the top threats have responses`
      ],
      a:2,
      why:`Risk covers threats and opportunities. The team should identify positive risks in the same process and plan responses such as exploit, share, enhance or accept. Adding them once threats are handled is the near miss, but it means value gets missed while the team waits. A separate sponsor log splits risk management in two.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A penetration test finds a high severity flaw two weeks before launch. Fixing it would delay launch by a week. The sponsor wants to launch on time and fix it afterward. What should the project manager do?`,
      opts:[
        `Launch on time and put the fix in the next release`,
        `Delay the launch on the PM's own authority`,
        `Ask the testers to rerun it at a lower setting`,
        `Take the risk and options to whoever owns it`
      ],
      a:3,
      why:`A security risk this size needs an informed decision at the level that can accept it, such as the sponsor with the security owner, judged against the risk thresholds in the plan. Lay out the exposure and the response options, like a fix, a temporary control, or a delay, with their costs. Launching as asked is the near miss, but it accepts a high severity risk before the people who own it have weighed it. Delaying on the PM's own authority oversteps, and rerunning the test at a lower setting hides the finding.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`In the community garden app case, what should the team work on first?`,
      why:`Twin records are behind 120 of the 200 failures, so that's where the most good is. Count again afterward to see if it worked. The diagram shows what might matter, and the count shows what does.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`agile`,
      case:`h1c5`,
      cq:1,
      opts:[
        `The twin records, then count the failed bookings again next month`,
        `The slow maps, since that's what every gardener sees each time`,
        `Every cause on the diagram, so that nothing on it gets left out`,
        `The training for new clerks, since that's the quickest to set up`
      ],
      a:0
    },
    {
      q:`A project manager finishes a phase and wants the organization to benefit from what the team learned. What is the best action?`,
      opts:[
        `Keep the lessons in your notes for the next similar project`,
        `Add the lessons to the register the organization can search`,
        `Collect the lessons at final project closure`,
        `Email a summary to the team members who were involved`
      ],
      a:1,
      why:`Lessons are captured throughout the project and shared through the lessons learned register and organizational process assets so other projects benefit. Waiting for closure is the near miss. Closure does gather lessons, but details fade and the next phase loses the benefit. Personal notes and a team email keep the learning in a small circle.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A team's defect rate has risen for three releases. What should the team do first?`,
      opts:[
        `Add testers to catch defects before each release`,
        `Add a peer review step for every code change`,
        `Run a root cause analysis on recent defects`,
        `Track the defect rate weekly on a control chart`
      ],
      a:2,
      why:`Lasting improvement starts with understanding what's producing the defects. Root cause analysis, such as five whys or a fishbone diagram, points the team at the process to fix. Peer review is the near miss. It may help, but adding it first is a guess about the cause. More testers and a control chart both watch the symptom without changing it.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`An organization wants its project teams to improve their delivery process steadily over time. Which approach best supports this?`,
      opts:[
        `A full process review led by a consultant every few years`,
        `A standard process manual that every team follows`,
        `A process review at the end of each project`,
        `Frequent small changes that the team measures`
      ],
      a:3,
      why:`Continuous improvement, as in kaizen or plan, do, check, act, relies on small, frequent, measured changes. A review at the end of each project is the near miss, but it learns too slowly and too late to help the project it came from. A consultant overhaul and a fixed manual don't allow steady learning.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A predictive project's design team is trying out an extra review for one month. Which two facts would best show whether to keep it?`,
      why:`You want to know what it gave you and what it cost. Being popular, being common and being neat don't say if it worked here.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `How neatly the checklist for the review has been filled in`,
        `How many defects each drawing had before and during the trial`,
        `Whether other companies in the same field do the same review`,
        `How many of the team said that they liked the idea at the start`,
        `How many hours a week the extra review takes from the team`
      ],
      a:[1, 4]
    },
    {
      q:`In the clinic case, how should the project manager respond to the wave 2 nurse manager?`,
      opts:[
        `Ask the clinic director to order the manager's support`,
        `Meet the nurse manager to hear what the concerns are`,
        `Tell staff that paper backups aren't allowed at all`,
        `Move that clinic to the last wave to avoid the conflict`
      ],
      a:1,
      why:`Resistance usually has a reason, and here it's a concrete claim that the system adds work. Hear it out, check it against the clinic's workflow, and involve the nurse manager in fixing what's real, which can turn a critic into a change leader. Moving the clinic to the last wave is the near miss. It buys time but leaves the concern and the paper backups in place. An order from the director forces compliance without support, and banning backups answers a symptom.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`h1c1`,
      cq:4
    },
    {
      q:`A project will change daily work for 300 people. Which action most helps them adopt the change?`,
      opts:[
        `Train everyone in one large session after go-live`,
        `Announce the change once it is deployed and stable`,
        `Recruit early champions from each affected group`,
        `Build a detailed training manual for each role`
      ],
      a:2,
      why:`Champions from inside the affected groups build trust, help shape the rollout and support their peers. A training manual for each role is the near miss. It's useful, but documents don't build the buy in that champions do. Training after go-live and announcing after deployment both leave people unprepared.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A new system was built in sprints and went live on the date in a fixed plan. Six weeks later, usage data shows many staff have gone back to the old process. What should the project manager do?`,
      opts:[
        `Hand the adoption problem to operations at closure`,
        `Turn off the old process to force the switch`,
        `Run refresher training for every staff member`,
        `Interview staff to learn why they've reverted`
      ],
      a:3,
      why:`Sustaining change takes reinforcement, and that starts with the reasons. The cause may be training, design or workflow gaps. Refresher training is the near miss, but it guesses the cause before anyone has asked. Turning off the old process can backfire, and handing it to operations leaves the benefits undelivered.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`An organization is moving from predictive to agile delivery. Several middle managers are worried about losing authority. What should the project manager do?`,
      opts:[
        `Involve the managers in defining their new roles`,
        `Ask senior leaders to brief the managers on the change`,
        `Tell the managers their roles will be phased out`,
        `Keep the transition quiet until the structure is set`
      ],
      a:0,
      why:`Supporting change means involving the people affected and helping them see their place in the future state. Agile changes the manager role, it doesn't remove leadership. A briefing from senior leaders is the near miss. It informs, but it doesn't give the managers a hand in shaping their roles, which is what eases the fear of losing authority. Threats and secrecy raise resistance.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A hospital has moved its wards to tablets for patient notes. Day staff use them well. Night staff have gone back to paper. All of them had the same training, and the night staff say they like the tablets. There's one charger on the ward at night for eight tablets. What should the project manager do?`,
      why:`They know how and they want to. What they don't have is a tablet that works at three in the morning. In ADKAR, that's ability, so fix what's in the way. More training or more reasons would answer a question nobody asked.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Send the whole night shift on the tablet training a second time`,
        `Explain once more to the night shift why the tablets matter`,
        `Get the night shift enough chargers, then look at the use again`,
        `Report the night shift's low figures to the head of nursing`
      ],
      a:2
    },
    {
      q:`A new import tax of 12 percent starts next month. A predictive project still has to buy $200,000 of imported parts, and it has $15,000 of contingency left. Finish the note to the sponsor.`,
      why:`12 percent of $200,000 is $24,000, and that's $9,000 past what's left. The project can't cover it alone, so somebody with the authority has to choose between the options, such as buying early or buying at home.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`pull`,
      line:`The tax adds {1} to the parts. That's {2} more than the contingency left, so next we should {3}.`,
      blanks:[
        {opts:[`$20,000`, `$24,000`, `$12,000`], a:1},
        {opts:[`$15,000`, `$9,000`, `$3,000`], a:1},
        {
          opts:[
            `take the options to whoever approves more money`,
            `cut the testing to cover the difference`,
            `pay it and explain at the next review`
          ],
          a:0
        }
      ]
    },
    {
      q:`A project manager is planning a five-year infrastructure program and wants a structured scan of the outside forces that could change its business case over time. Which tool fits best?`,
      opts:[
        `A RACI matrix covering the program's team roles`,
        `A SWOT analysis of the team's strengths and weaknesses`,
        `A fishbone diagram of last year's project defects`,
        `A PESTLE analysis of the program's business context`
      ],
      a:3,
      why:`PESTLE gives a structured scan of political, economic, social, technological, legal and environmental forces, which is what can shift a long program's business case. SWOT is the near miss. Its opportunities and threats look outward, but it mixes in internal strengths and weaknesses and isn't built for a systematic outside scan. A RACI defines roles, and a fishbone looks for causes of problems.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A new accessibility law is being debated. It might pass next year, or not at all. It would affect a product that an agile team is building now. What should the project manager suggest?`,
      why:`Keep an eye on it at a cost that fits the doubt. Rebuilding now spends real money on a maybe. Leaving it off the list means finding out the hard way.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Give it an owner, and set dates to check on how it's going`,
        `Rebuild the product now, so that it's ready if the law passes`,
        `Leave it off the list until the law has been passed and dated`,
        `Have the team vote on how likely it is that the law will pass`
      ],
      a:0
    },
    {
      q:`Rising interest rates have pushed the organization's discount rate up to 10 percent. Project A costs $100,000 today and returns $60,000 at the end of each of the next two years. Project B costs $100,000 and returns $125,000 at the end of year two only. At the new rate, which is better by NPV?`,
      opts:[
        `Project B, with an NPV of about $3,306`,
        `Project A, with an NPV of about $4,132`,
        `Project A, with an NPV of about $20,000`,
        `Project B, with an NPV of about $25,000`
      ],
      a:1,
      why:`Project A: 60,000/1.1 = 54,545 plus 60,000/1.21 = 49,587, total 104,132, minus 100,000 = 4,132. Project B: 125,000/1.21 = 103,306, minus 100,000 = 3,306. Project A has the higher NPV.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`Midway through an agile project, a major supplier announces it will stop supporting a platform the product relies on. What is the best response from the project manager?`,
      opts:[
        `Continue as planned under the approved scope`,
        `Ask the team to move to a new platform this sprint`,
        `Raise it with the PO to reprioritize the backlog`,
        `Ask the supplier how long support will last`
      ],
      a:2,
      why:`Agile delivery responds to change. The PM takes the news to the product owner, who reprioritizes the backlog, perhaps with a spike to weigh options. Asking the supplier for dates is the near miss. It's useful information, but it doesn't start the adaptation, and it can go into the spike. Rebuilding now skips analysis, and carrying on adds risk.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`agile`
    }
  ]
}
);})();
