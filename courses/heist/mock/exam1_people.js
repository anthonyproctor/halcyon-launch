// Practice exam 1, People. Two Minutes Dead (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. The questions came from No Cure, No Pay's bank (2026-12-29)
// with ids of their own. They're neutral on purpose: nothing here names this book's people or gives away its story (tests/heist_exams.test.mjs).
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.heist=D.heist||{};(C.mock=C.mock||[]).push(
{
  part:`H1P People`,
  form:1,
  formName:`Practice exam 1`,
  questions:[
    {
      q:`A city is opening a new library. Match each statement to what it is.`,
      why:`The vision says what the world looks like when it's worked. A measure tells you if you got there, with a number and a date. A constraint is a limit that the project has to work inside.`,
      task:`P1`,
      domain:`People`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `Every child in the city can borrow a book close to home`,
        `Loans rise by 15 percent in the first year`,
        `The doors open by the first of May, whatever else moves`
      ],
      right:[`A measure of success`, `The project's vision`, `A risk response`, `A constraint`],
      a:[1, 0, 3]
    },
    {
      q:`Midway through a hybrid project, two workstream leads are optimizing for different outcomes. One is chasing schedule, the other is chasing feature completeness. What is the best action for the project manager?`,
      opts:[
        `Let each lead keep their focus until the next phase gate`,
        `Make schedule the top priority for both leads from now on`,
        `Take both leads back to the project's agreed success criteria`,
        `Ask the sponsor to rank schedule against scope for the leads`
      ],
      a:2,
      why:`Leads pulling in different directions usually means the shared target has faded. Going back to the agreed objectives and success criteria lines them up without the PM imposing a choice. Asking the sponsor to rank them is the near miss. It may be needed if the criteria don't settle it, but it pushes the decision up before the PM has tried. Letting it ride lets the gap grow.`,
      task:`P1`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`A sponsor gives a project manager a one-line goal: "modernize the warehouse." Team members are already debating solutions. What should the project manager do next?`,
      opts:[
        `Have the team prototype the most popular solution this month`,
        `Work with the sponsor to define what success looks like`,
        `Gather detailed requirements from the warehouse staff`,
        `Run a team vote on the solution and record it in the charter`
      ],
      a:1,
      why:`Before solutions, the PM needs a clear picture of the outcome the sponsor wants and how success will be measured. Gathering requirements is the near miss. Staff input matters, but without an agreed outcome there's nothing to judge the requirements against. A prototype or a vote jumps straight to solutions.`,
      task:`P1`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`An agile team has delivered every sprint goal for three months, but stakeholders say the product isn't moving the business forward. What is the most likely root cause the project manager should address?`,
      opts:[
        `The team's velocity is too low to deliver meaningful value`,
        `Stakeholders aren't attending the sprint reviews`,
        `The definition of done lacks quality criteria stakeholders expect`,
        `The sprint goals aren't linked to the product vision`
      ],
      a:3,
      why:`Hitting sprint goals that don't connect to the vision produces output without outcomes. The PM helps the product owner tie each sprint goal to the vision and the value it should create. Missed sprint reviews are the near miss, since feedback matters, but the team could get feedback on the wrong goals all the same. Velocity and quality criteria don't explain work that lands well and still doesn't matter.`,
      task:`P1`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`An agile team wrote a good vision six months ago. It's on the wall, and nobody mentions it. Which two habits would bring it back into use?`,
      why:`A vision gets used when decisions are held up against it. Bigger print and signatures prove that people have seen it. Rewriting it every two weeks means there's nothing steady to steer by.`,
      task:`P1`,
      domain:`People`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `Print the vision in larger type, and hang it up in every room`,
        `Ask of each new story how it helps the people the vision names`,
        `Rewrite the wording of it before the start of each new sprint`,
        `Open each review by saying which part of the vision the work served`,
        `Have each new member of the team sign it in their first week`
      ],
      a:[1, 3]
    },
    {
      q:`During release planning, the product owner and the development team disagree about what the minimum viable product must include. What should the project manager do?`,
      opts:[
        `Back the product owner's view of the MVP scope`,
        `Back the team's view based on the technical effort`,
        `Facilitate a talk on the vision and target customer`,
        `Defer the decision until the first sprint review`
      ],
      a:2,
      why:`The target customer and the product vision are the shared reference that settles MVP debates, so the PM facilitates from there. Backing the product owner is the near miss. The product owner does make the final priority call, but jumping to it skips the conversation that gets both sides reasoning from the same goal. Backing the team or waiting both skip it too.`,
      task:`P1`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A large program has three agile teams and two hardware teams on fixed plans, all working toward a single release. Each team has its own goals, and integration keeps failing. What is the best way for the project manager to build a common vision?`,
      opts:[
        `Create a shared program roadmap that every team plans against`,
        `Assign one team to own integration across the program`,
        `Add a weekly integration status meeting for all five teams`,
        `Have each team lead share their goals with the other leads`
      ],
      a:0,
      why:`A shared roadmap with common outcome goals gives every team the same target, which fixes failures caused by each team optimizing for itself. One integration team is the near miss. It may help the mechanics, but the other teams keep their own goals and keep building parts that don't fit. Sharing goals and adding status meetings both report the gap without closing it.`,
      task:`P1`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`Two senior developers on an agile team disagree loudly during a daily standup about an architecture choice. What should the project manager do first?`,
      opts:[
        `Make the architecture call yourself to end the debate`,
        `Ask them to pick it up right after the standup`,
        `Talk to each developer privately about their behavior later`,
        `Let the team hear both sides before moving on`
      ],
      a:1,
      why:`The standup is a short sync, not a design debate, so the discussion moves to a follow-up right after, which the PM can facilitate. Private talks about behavior are the near miss, but this is a disagreement on the work, and the architecture question still needs an answer. Deciding for them takes over a technical call, and letting it run derails the standup.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`In the theater tour case, which two things should the project manager find out before the lighting lead and the set builder meet?`,
      why:`Those two facts open up answers that suit them both. Who asked first and who has friends higher up only help somebody win, and the loser still needs a stage.`,
      task:`P2`,
      domain:`People`,
      approach:`hybrid`,
      case:`h1c3`,
      cq:2,
      kind:`multi`,
      choose:2,
      opts:[
        `Which of them the show's producers would side with`,
        `How many hours each of them really needs on that stage`,
        `Which of them was the first to ask for the evenings`,
        `How long each of them has worked for the company`,
        `Which parts of the work could be done somewhere else`
      ],
      a:[1, 4]
    },
    {
      q:`A team member tells the project manager privately that a colleague keeps taking credit for their work in sprint reviews. What should the project manager do next?`,
      opts:[
        `Raise the issue at the next retrospective for the team to discuss`,
        `Talk with the colleague privately to hear their side`,
        `Have each person present their own work at sprint reviews`,
        `Tell the team member to confront the colleague and report back`
      ],
      a:1,
      why:`Hear the other side privately before acting, since the PMI Code warns against judging someone without the facts. Changing how reviews work is the near miss. It may help later, but it changes the process for everyone before the PM knows what happened. A retrospective can embarrass people over a personal complaint. Coaching the team member to raise it calmly can be part of the fix, but sending them to confront the colleague and report back makes the PM a go-between instead of a leader.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A project manager has an urgent safety issue and two team leads still disagree about the fix after a full day of discussion. Which approach is most appropriate here?`,
      opts:[
        `Keep collaborating until both leads agree on the fix`,
        `Let the leads settle it between themselves`,
        `Direct the leads to use the fix you choose`,
        `Combine parts of each lead's fix as a compromise`
      ],
      a:2,
      why:`Forcing, or directing, is the right tool when the situation is urgent and safety is at stake. More collaboration is the near miss. It's usually preferred, but a full day has passed and further delay creates real harm. A half and half fix could be unsafe, and withdrawing leaves the issue open.`,
      task:`P2`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`Ten minutes before a client demo, two team members start a heated argument about who booked the only meeting room. What should the project manager do?`,
      why:`It's a small matter at a bad moment, so take the heat out of it now and deal with it later. Making a ruling in front of a client embarrasses somebody. Smoothing it over is only a start, so do come back to it.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Calm things down for now, and come back to it after the demo`,
        `Hold the demo back until the two of them have sorted it out`,
        `Decide who's right, and tell them both in front of the client`,
        `Leave them to it, since meeting rooms are an office matter`
      ],
      a:0
    },
    {
      q:`A team has been quiet in meetings for weeks. The project manager learns that people who disagree tend to get talked over, and it's a different colleague doing it each time. What is the best long-term action?`,
      opts:[
        `Build team agreements on how to disagree respectfully`,
        `Coach the most outspoken engineer privately on how they react`,
        `Collect ideas through anonymous surveys before each meeting`,
        `Hold separate meetings for junior and senior staff`
      ],
      a:0,
      why:`Productive conflict needs psychological safety, which comes from shared agreements that the leader models. Coaching one engineer is the near miss. It may be worth doing, but the habit belongs to the whole team, and team norms protect everyone over the long term. Anonymous surveys and separate meetings work around the problem.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A functional manager pulls a key resource from the project without notice, causing friction with the project manager. What should the project manager do first?`,
      opts:[
        `Escalate to the sponsor and ask for the resource back`,
        `Meet with the functional manager to understand their reason`,
        `Find a replacement for the resource from another team`,
        `Update the schedule to show the delay for stakeholders`
      ],
      a:1,
      why:`Talk to the person first. The functional manager's reason often points to a fix both sides can accept. Escalating is the near miss, but it comes after a direct talk fails. Updating the schedule assumes the loss is final, and quietly finding a replacement skips the conversation.`,
      task:`P2`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`During a retrospective, the team's conversation turns into personal criticism of one member. What should the project manager do?`,
      opts:[
        `End the retrospective and reschedule it for next week`,
        `Let the feedback continue without stepping in`,
        `Speak with that team member privately after the session`,
        `Redirect the discussion to process rather than people`
      ],
      a:3,
      why:`Retrospectives look at how the team works, not who to blame, so the PM redirects in the moment. Checking in privately is the near miss, and it's kind, but the harm is happening in the room now. Ending early loses the learning, and letting it run damages trust.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`An agile team keeps waiting for the project manager to assign tasks at the start of each sprint. What should the project manager do to improve this?`,
      opts:[
        `Keep assigning tasks while the team gets used to agile`,
        `Coach the team to pull its own work in planning`,
        `Ask the product owner to assign the sprint tasks`,
        `Build a detailed daily task schedule for the team`
      ],
      a:1,
      why:`Agile teams self-organize, and a servant leader coaches them to pull and own work. Assigning for a while longer is the near miss. It feels gentle, but it keeps the dependency in place. Moving assignment to the product owner keeps the same problem, and a daily schedule makes it worse.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A high-performing team member's work quality has dropped sharply over the last month. What should the project manager do first?`,
      opts:[
        `Start a formal performance improvement plan`,
        `Move their critical tasks to another team member for now`,
        `Meet with them privately to ask what has changed`,
        `Remind the team about quality at the next team meeting`
      ],
      a:2,
      why:`A sudden drop in a strong performer usually has a cause, and a private conversation shows respect and finds it. Moving their tasks is the near miss. It may protect the work, but doing it first sends a message before you know anything. A formal plan or a public reminder comes too early and damages trust.`,
      task:`P3`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`A team is in the storming stage, with frequent disagreements about how work should be done. What is the most effective leadership style for the project manager at this point?`,
      opts:[
        `Delegating, by stepping back and letting the team sort it out alone`,
        `Coaching, by guiding the team to agree on roles and ways of working`,
        `Directing, by setting every process rule for the team going forward`,
        `Supporting, by focusing only on morale until the arguments fade out`
      ],
      a:1,
      why:`In storming, teams need guidance to settle roles and norms while building ownership. Coaching fits best. Delegating is premature, and directing everything can stall the team's growth toward norming.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A project team includes members from three countries. Some members rarely speak in meetings held in the late evening for them. What should the project manager do?`,
      opts:[
        `Rotate meeting times and add ways to contribute asynchronously`,
        `Keep the meeting time and record it for those who can't attend`,
        `Ask quieter members to email their updates before each meeting`,
        `Move the meeting to suit the most senior stakeholders`
      ],
      a:0,
      why:`Leading a virtual team means sharing the time zone burden and giving people more than one way to take part. Recording the meeting is the near miss. It helps people catch up, but the same members still can't speak up live. Emailing updates ahead keeps them out of the discussion, and a time set for seniors tells the others their input matters less.`,
      task:`P3`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`Match each team to what it needs most from its project manager.`,
      why:`How closely you lead depends on what the team can do and how settled it is. New people need direction. A team that's arguing needs coaching. A strong, settled team needs you to get out of the way.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `Keen people who've never done this work, with a week to go`,
        `People who know the work, and argue about who does what`,
        `People with a long record of doing this work well together`
      ],
      right:[
        `Help to settle their roles and how they'll decide things`,
        `Somebody to take over the hardest tasks`,
        `Clear steps to follow, and a check on them each day`,
        `Agreement on the goal, and room to choose the method`
      ],
      a:[2, 0, 3]
    },
    {
      q:`A road project's team has people from two companies. After two months, everybody still takes problems to their own company's manager first. Which two steps would help them work as one team?`,
      why:`Shared rules and shared work are how two groups turn into one. Separate parts, separate meetings and a score between the companies would all make the line between them thicker.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `Have people from the two companies pair up on the same work`,
        `Write one set of working rules, with people from both companies`,
        `Keep a public score of which company closes the most tasks`,
        `Give each company's people a separate part to finish by themselves`,
        `Have each company hold its own meeting before the shared one`
      ],
      a:[0, 1]
    },
    {
      q:`The project manager notices the team celebrating only when the project manager praises them, and morale dips otherwise. What would build lasting motivation?`,
      opts:[
        `Praise the team more often after each completed task`,
        `Offer a team bonus for an on time next milestone`,
        `Start a monthly award for the top team performer`,
        `Help the team see the impact of its work on users`
      ],
      a:3,
      why:`Intrinsic motivation grows when people see the purpose and impact of their work. A monthly award is the near miss. Recognition helps, but a single winner chosen from above is still an outside reward. More praise and bonuses are short term outside motivators too.`,
      task:`P3`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`A team member repeatedly misses agreed deadlines, and peers are now covering for them. After a private conversation, the behavior continues. What should the project manager do next?`,
      opts:[
        `Ask peers to keep covering while you monitor the work`,
        `Ask the functional manager to remove them from the project`,
        `Set written expectations, support and a follow-up date`,
        `Raise the missed deadlines at the team meeting`
      ],
      a:2,
      why:`After a first conversation, the next step is clear expectations, support and follow up, and then the functional manager if it continues. Going to the functional manager is the near miss. It's the right move later, but asking for removal skips the step of setting expectations. Public pressure and silent covering both make things worse.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`In the wind farm road case, which two actions fit where the council and the village sit on the grid?`,
      why:`The council has power and little interest, so keep it satisfied without burying it. The village has interest and little power, so keep it informed. Weekly site meetings would wear the council out, and a vote hands over a decision that isn't the village's.`,
      task:`P4`,
      domain:`People`,
      approach:`predictive`,
      case:`h1c4`,
      cq:1,
      kind:`multi`,
      choose:2,
      opts:[
        `Let the village vote on each change that's made to the route`,
        `Check on the village now and then, since it can't stop the work`,
        `Bring the council into the site meeting at the start of each week`,
        `Give the council a short note before it needs to decide anything`,
        `Give the village regular news, and an easy way to ask questions`
      ],
      a:[3, 4]
    },
    {
      q:`A key business stakeholder hasn't attended the last four sprint reviews and is now unhappy with the product direction. What should the project manager have done?`,
      opts:[
        `Recorded the reviews for the stakeholder to watch later`,
        `Asked the stakeholder early why they stopped coming to reviews`,
        `Had the product owner send release notes after each sprint`,
        `Escalated the missed reviews to the project sponsor`
      ],
      a:1,
      why:`Disengagement is a signal to act on early. Finding out why and adjusting how the stakeholder takes part prevents late surprises. Escalating the missed reviews is the near miss, but it skips asking the person directly. Recordings and release notes don't create real engagement or feedback.`,
      task:`P4`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A bank is moving a branch into a shared building. The landlord can refuse the lease, and shows little interest as long as the rent is paid. Which mark shows where the landlord belongs?`,
      why:`Being able to refuse the lease is power. Not taking much notice is low interest. That box is keep satisfied: a little attention at the right times, so the landlord isn't surprised into saying no.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`,
      kind:`point`,
      chart:`<prop type="chart" kind="grid" title="Power and interest" names="no" say="An empty grid of four boxes. Power runs up from low to high, and interest runs to the right from low to high."></prop>`,
      spots:[
        {x:31, y:25, say:`High power, low interest`},
        {x:75, y:25, say:`High power, high interest`},
        {x:31, y:69, say:`Low power, low interest`},
        {x:75, y:69, say:`Low power, high interest`}
      ],
      a:0
    },
    {
      q:`In the clinic case, what should the project manager do about the wave 1 clinic managers?`,
      opts:[
        `Send them a detailed plan for the wave 1 go live`,
        `Meet with them to plan their part in the go live`,
        `Ask the sponsor to explain the date to each of them`,
        `Add them to the distribution list for weekly status`
      ],
      a:1,
      why:`The people who'll carry out the change learned about it from a mass email, so the gap is engagement, not information. Meet with them, hear their concerns, and plan their part in the go live, from staff schedules to training dates. A detailed plan is the near miss. They'll need it, but sending it first repeats the one way message that caused the problem. The sponsor's explanation and a status list are one way too.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`,
      case:`h1c1`,
      cq:3
    },
    {
      q:`A product owner on a large agile program can't attend most backlog refinement sessions because of other duties. What is the best response from the project manager?`,
      opts:[
        `Have the team refine the backlog and send it for approval`,
        `Step in as product owner until they're available`,
        `Pause refinement until the product owner can attend`,
        `Work with the PO and sponsor on time or a delegated proxy`
      ],
      a:3,
      why:`Active product ownership is critical in agile, so the PM resolves the availability problem with the product owner and sponsor, for example by freeing time or naming an empowered proxy. Refining without them is the near miss. It keeps work moving, but decisions without the product owner tend to be undone later. Taking over the role confuses accountability.`,
      task:`P4`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A project manager takes over a predictive project. The stakeholder register is on a shared drive, and next to one director's name it says "difficult, hates change." What should the project manager do first?`,
      why:`Notes about people are sensitive, so control who sees them, and write down what happened instead of an opinion. "Asked for more notice in March" helps the next person. Deleting it loses everything the project knows.`,
      task:`P4`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Limit who can open it, and reword the notes as plain facts`,
        `Delete the register, and keep what's in it from memory`,
        `Leave it as it is, since hiding it now would look worse`,
        `Send it to the director, and ask for a fairer description`
      ],
      a:0
    },
    {
      q:`Early in a hybrid project, the project manager wants stakeholders to stay engaged throughout. Which approach is most effective?`,
      opts:[
        `Send a detailed monthly report to every stakeholder`,
        `Hold a large kickoff and then contact them by exception`,
        `Invite stakeholders to regular demos where they shape the work`,
        `Ask the sponsor to represent all stakeholders in decisions`
      ],
      a:2,
      why:`Ongoing, interactive involvement such as demos and reviews keeps stakeholders engaged and lets their feedback shape the product. A monthly report is the near miss. It's regular, but it's one way and invites no input. A single kickoff fades, and the sponsor can't speak for everyone.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`Two executives sponsoring a project expect different primary outcomes, one cost savings and one customer growth. What should the project manager do first?`,
      opts:[
        `Plan to deliver both outcomes and update the charter`,
        `Ask the executives' manager to decide which outcome leads`,
        `Bring both executives together to agree on priorities`,
        `Follow the executive who funds the larger share`
      ],
      a:2,
      why:`Conflicting expectations are reconciled by the stakeholders themselves, with the PM facilitating, and agreeing on priorities and success criteria early prevents later conflict. Going to their manager is the near miss. It may be needed, but only after the two have tried to agree. Delivering both equally avoids the choice, and following the money picks a winner the PM has no right to pick.`,
      task:`P5`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`A sales team expects the first release of a new ordering app to do everything that the old one did. The agile team has planned a much smaller first release. Which two steps would help close that gap?`,
      why:`Seeing it is better than hearing about it, and knowing what would stop a sale tells the product owner what to move up. A promise you can't keep just moves the argument to release two.`,
      task:`P5`,
      domain:`People`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `List what's missing in the release notes, and wait for questions`,
        `Promise that all of the missing features will be in release two`,
        `Ask the sales manager to tell the team to expect less from it`,
        `Show the sales team a working version of what's in it so far`,
        `Find out which missing features would really stop a sale`
      ],
      a:[3, 4]
    },
    {
      q:`At the start of a hybrid project to build a visitor center and its app, the sponsor says it must hit its date, stay within budget, and deliver every requested feature, with no flexibility on any of them. Early estimates show all three can't be met together. What should the project manager do?`,
      opts:[
        `Show the sponsor the estimates and agree on what flexes`,
        `Accept all three targets and plan to recover during execution`,
        `Add a buffer to the estimates to protect all three targets`,
        `Let the team choose which target gives once work starts`
      ],
      a:0,
      why:`Expectations line up when the sponsor sees the facts and makes the tradeoff up front. A buffer is the near miss. Reserves are normal, but no buffer makes estimates that don't fit suddenly fit, and it hides the real decision. Accepting all three only delays the disappointment, and choosing the constraint is the sponsor's call, not the team's.`,
      task:`P5`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`A junior scheduler on the team wants to become a project manager someday. Their work is solid, and the organization runs a mentoring program. What should the project manager do?`,
      opts:[
        `Give them more scheduling work to build their skills`,
        `Tell them to apply for the program after the project`,
        `Help them get a mentor through the program now`,
        `Have them shadow the PM in every meeting for a month`
      ],
      a:2,
      why:`Acting on mentoring opportunities means connecting people with a mentor while the chance is there, so help them join now and agree on goals with the mentor. Shadowing the PM is the near miss. It gives exposure, but a month in every meeting costs their own work and isn't a mentoring relationship with goals. More of the same work doesn't build new skills, and waiting until the project ends loses a year.`,
      task:`P5`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`On a scaled agile program, business units each expect their features in the next increment, which has limited capacity. What is the best way to align expectations?`,
      opts:[
        `Split capacity equally across the business units`,
        `Let the unit with the most revenue go first`,
        `Ask the teams to raise their planned velocity`,
        `Run joint planning that ranks work by value`
      ],
      a:3,
      why:`Joint, value based ranking with every unit in the room lines up expectations openly. An equal split is the near miss. It feels fair, but it ignores value and still leaves each unit short. Revenue order skips the conversation, and raising velocity overcommits the teams.`,
      task:`P5`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`Two new team members have only ever worked on agile teams. They're struggling with a hybrid project's change control process, and an experienced lead offers to help them. What should the project manager do?`,
      opts:[
        `Send the two members to a formal training course`,
        `Set up regular sessions with the lead, with goals`,
        `Have the lead review and fix all their change requests`,
        `Let the members learn the process by trial and error`
      ],
      a:1,
      why:`Organize the mentoring: agree with the lead and the two members what they'll learn, how often they'll meet, and how they'll know it's working, and give the lead time for it. A formal course is the near miss. It may help, but it teaches the generic process, not how this organization runs it, and the lead's offer goes unused. Having the lead fix their work makes the lead a checker, not a mentor, and trial and error is slow and risky.`,
      task:`P5`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`A sponsor and the end users have different ideas of what "easy to use" means for a new system. What should the project manager do?`,
      opts:[
        `Adopt the sponsor's definition of usability`,
        `Adopt the end users' definition of usability`,
        `Set testable usability criteria with both groups`,
        `Have the vendor apply industry usability standards`
      ],
      a:2,
      why:`Shared, testable criteria built with both groups close the gap, and testing with real users confirms they're met. Taking the users' definition is the near miss. Users know the daily work, but the sponsor's view is left out and the criteria still aren't testable. The vendor's standards don't reflect either group.`,
      task:`P5`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`In the bridge case, how should the project manager respond to the business association's request?`,
      opts:[
        `Tell them the footbridge is out of scope and close it`,
        `Analyze it and take it through change control with them`,
        `Promise the footbridge to keep the businesses on side`,
        `Have the contractor quote it and build it if it's cheap`
      ],
      a:1,
      why:`A stakeholder's new expectation gets a real answer: understand the need, analyze the cost, schedule, and safety effects, and take it through change control, keeping the association informed of the decision and the reasons. Getting a quote is the near miss. Cost is part of the analysis, but building it if it's cheap skips the decision makers. Refusing outright ignores a fair need, and promising it commits the project before anyone has looked.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      case:`h1c2`,
      cq:3
    },
    {
      q:`In the theater tour case, how should the project manager answer the hall managers, who are annoyed about the dates?`,
      why:`They needed to hear it from the project, so say so, then put it right with the facts and a question. Blaming another team doesn't help a manager who has a hall to staff.`,
      task:`P6`,
      domain:`People`,
      approach:`hybrid`,
      case:`h1c3`,
      cq:5,
      opts:[
        `Own the slip, give them the full plan, and ask what they need`,
        `Send them all the newspaper story, with a short covering note`,
        `Explain that it was the publicity team that let the dates out`,
        `Invite them all to opening night, and say no more about it`
      ],
      a:0
    },
    {
      q:`A team asked 200 users how likely they'd be to recommend its app. 110 gave a 9 or 10, 40 gave a 7 or 8, and 50 gave 6 or less. Last quarter's net promoter score was 42. Finish the note to the product owner.`,
      why:`Promoters are 55 percent and detractors are 25 percent, so the score is 30. It's gone down by 12. The number says how many people are unhappy, and only they can say why.`,
      task:`P6`,
      domain:`People`,
      approach:`agile`,
      kind:`pull`,
      line:`The score is now {1}, which is {2} than last quarter. The next step is to {3}.`,
      blanks:[
        {opts:[`25`, `60`, `30`, `55`], a:2},
        {opts:[`higher`, `lower`], a:1},
        {
          opts:[`send the survey out again`, `ask the unhappy users what went wrong`, `wait for next quarter's score`],
          a:1
        }
      ]
    },
    {
      q:`A client accepted the first phase of a records project two weeks late, and said only that it was "fine, I suppose." Phase two is due to start on Monday. What should the project manager do?`,
      why:`Acceptance means that the work met the terms. It doesn't mean that the client's happy, and this one isn't. Find out while there's still a phase left to change. A survey at the end would come too late to help.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Start phase two, since the first phase was formally accepted`,
        `Offer a lower price for phase two, to win back the goodwill`,
        `Send a survey to the client's staff at the end of phase two`,
        `Ask the client what fell short, and plan phase two around that`
      ],
      a:3
    },
    {
      q:`After a release, users complain that a feature works differently than they expected, though it meets the acceptance criteria. What should the project manager do?`,
      opts:[
        `Close the feedback with a note that the criteria were met`,
        `Review the user feedback with the product owner`,
        `Ask the team to rework the feature to match user expectations`,
        `Explain to users how the acceptance criteria were approved`
      ],
      a:1,
      why:`Meeting the criteria doesn't mean users are satisfied. Capturing the feedback and having the product owner rank any changes manages expectations and improves value. Reworking the feature is the near miss, but it skips the product owner's call on whether the change is worth it. Closing the feedback or defending the criteria misses the point.`,
      task:`P6`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A stakeholder's expectations keep shifting each week, and the team is frustrated. What should the project manager do?`,
      opts:[
        `Accept each change as it comes to keep them satisfied`,
        `Freeze the requirements for the rest of the project`,
        `Channel the changes through short feedback cycles`,
        `Ask the sponsor to limit the stakeholder's role in decisions`
      ],
      a:2,
      why:`Shifting expectations are common. Short feedback loops and a visible, ranked backlog give the stakeholder a structured way to change direction without whipsawing the team. Accepting every change is the near miss. It keeps the stakeholder happy, but it's what's frustrating the team. A freeze or cutting them out stops learning.`,
      task:`P6`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A project manager learns that a status report sent last week contained an error that made progress look better than it was. What should the project manager do?`,
      opts:[
        `Correct it in the next scheduled status report`,
        `Leave it to even out over the next few weeks`,
        `Have the team member who prepared it send a correction`,
        `Send stakeholders a correction with the impact today`
      ],
      a:3,
      why:`PMI's Code of Ethics (2025 edition, 2.2.5) expects a mistake to be fixed quickly, whoever made it. Correcting the record promptly and explaining the impact protects trust. A correction from the preparer is the near miss. It's prompt, but the PM sent the report and owns the fix. A quiet fix next time and leaving it both fall short.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`In the community garden app case, how can the team best find out if the payment guide is good enough?`,
      why:`A guide works if somebody can do the job from it. Try it while she can still answer questions, and the gaps show up in time. She can't see what she left out, because she already knows it.`,
      task:`P7`,
      domain:`People`,
      approach:`agile`,
      case:`h1c5`,
      cq:4,
      opts:[
        `Have someone else use it to make a change while she's still here`,
        `Have her read it through again, and sign to say that it's complete`,
        `Have the product owner read it, and say whether it's clear enough`,
        `Have it compared with the guides for other parts of the product`
      ],
      a:0
    },
    {
      q:`On a scaled agile program, three teams have each solved the same test automation problem in different ways, and none of them knew the others were working on it. What should the project manager encourage?`,
      opts:[
        `Have the most experienced team write the standard for all`,
        `Set up a community of practice for test automation`,
        `Move all test automation work to a single team`,
        `Leave each team's solution in place for its own context`
      ],
      a:1,
      why:`A community of practice connects people doing similar work across teams, so knowledge flows both ways and duplicate effort shows up early. A standard from the most experienced team is the near miss. It ends the duplication, but it cuts off what the other teams learned. One owning team does the same, and leaving things alone lets the waste continue.`,
      task:`P7`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A contractor is about to leave a plant upgrade, and the company's own staff will run the new system. Which two facts are the best evidence that the knowledge has really moved across?`,
      why:`Look for people doing the work without help. Videos, signatures and a contractor's word all show what was offered. None of them shows what anybody learned.`,
      task:`P7`,
      domain:`People`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `All twelve of the training videos are on the shared drive`,
        `Staff signed the attendance sheet for each training session`,
        `A new hire followed the guide and got the right result`,
        `The contractor has said that everything has now been covered`,
        `Staff fixed a fault on their own while the contractor watched`
      ],
      a:[2, 4]
    },
    {
      q:`A project built its software in sprints and installed its hardware to a fixed plan. It's handing the new system over to an operations team that wasn't involved in building it. What is the best way to ensure knowledge transfer?`,
      opts:[
        `Deliver the full documentation set on go-live day`,
        `Keep the project team on call for a month after go-live`,
        `Have operations learn by handling support tickets`,
        `Set up shadowing and runbook training before cutover`
      ],
      a:3,
      why:`Transition goes smoothly when the receiving team learns through shadowing, training and shared runbooks before it takes over. Keeping the project team on call is the near miss. It's a useful safety net, but operations still starts cold. A documentation dump on go-live day or learning from tickets leaves them unprepared.`,
      task:`P7`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`An organization keeps repeating the same mistakes across projects. Lessons learned are recorded but rarely used. What should the project manager recommend?`,
      opts:[
        `Build a review of past lessons into project planning`,
        `Record more detail in each lessons learned entry`,
        `Require every project to submit lessons before closing`,
        `Hold a yearly review of all the recorded lessons`
      ],
      a:0,
      why:`Knowledge only helps when it's applied, so reviewing relevant lessons during planning puts past learning to use. Requiring submissions is the near miss, but the lessons are already being recorded. The problem is that nobody uses them. More detail and a yearly read through don't reach the next project.`,
      task:`P7`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`In week 3 of a cable laying project, one crew finds a safe method that saves half a day on every street. Nine more crews start in week 6. What should the project manager do?`,
      why:`A lesson is worth the most while there's still work left to use it on, and here that's nine crews. Logging it for the end means nine crews do every street the slow way.`,
      task:`P7`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Log it, and present it at the review when the project closes`,
        `Let each of the crews find its own best method, then compare`,
        `Send it to the office that sets standards for next year's work`,
        `Share it now, and have that crew show the others before week 6`
      ],
      a:3
    },
    {
      q:`A project manager wants to make sure a vendor's specialist knowledge stays with the organization after the contract ends. When is the best time to address this?`,
      opts:[
        `At contract closeout, through final documentation`,
        `When the vendor's specialist announces they're leaving`,
        `During procurement planning, through contract terms`,
        `After go-live, through hiring the specialist`
      ],
      a:2,
      why:`Knowledge transfer from a vendor is most reliable when it's a contract requirement planned from the start. Closeout is the near miss. Final documentation is part of closing, but by then the leverage and time are mostly gone. Waiting for a resignation or hiring the specialist leaves it to chance.`,
      task:`P7`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`A project team has 8 members including the project manager. Four more people join. How many additional communication channels are created?`,
      opts:[`28 additional channels`, `38 additional channels`, `66 additional channels`, `32 additional channels`],
      a:1,
      why:`Channels equal n(n-1)/2. With 8 people: 8 x 7 / 2 = 28. With 12 people: 12 x 11 / 2 = 66. The increase is 66 minus 28, which is 38. 32 counts only the new people's links to the original 8 and forgets the 6 among the new four.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`In the wind farm road case, a reporter calls the site foreman to ask about the old wall. What should the foreman do?`,
      why:`The plan says who speaks to newspapers. The foreman's part is to get the question to that person quickly. Saying nothing was found would be untrue, and that's a far worse story.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      case:`h1c4`,
      cq:5,
      opts:[
        `Take the reporter's number, and pass it to the press officer now`,
        `Say what the crew found, since it'll all come out sooner or later`,
        `Say that nothing has been found until the survey has been done`,
        `Hang up, and tell the crew not to answer any calls this week`
      ],
      a:0
    },
    {
      q:`Match each message to the best way to send it.`,
      why:`Urgent news gets pushed out, with proof that it landed. Large reference material is there to be pulled when it's needed. A misunderstanding needs a conversation, because both sides have to answer.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `Work has to stop at four sites within the hour`,
        `A few engineers look up old test reports now and then`,
        `Two groups read the same design in different ways`
      ],
      right:[
        `Talk it through live, so that both sides can answer`,
        `Send it to each site lead, and get a reply from each`,
        `Keep them in one place that people can search`,
        `Put it in the newsletter at the end of the quarter`
      ],
      a:[1, 2, 0]
    },
    {
      q:`In the bridge case, how should the project manager answer the sponsor's request about the board report?`,
      opts:[
        `Report green and put the CPI in an appendix at the back`,
        `Report amber as a middle ground the board can accept`,
        `Leave the cost section out until after the budget vote`,
        `Report the status as measured, with a recovery plan`
      ],
      a:3,
      why:`Status goes to the board as measured: a CPI of 0.90, an EAC near $13.3 million, the open transmission line issue, and the plan to recover. Tell the sponsor before the report goes out so there are no surprises. Amber is the near miss. It sounds like a compromise, but it's still a color chosen to suit the vote, not the data. Green with the numbers in an appendix, and leaving the section out, both mislead the board.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      case:`h1c2`,
      cq:5
    },
    {
      q:`A distributed team keeps missing decisions made in chat threads during other members' night hours. What should the project manager do?`,
      opts:[
        `Ask everyone to read the full chat history each morning`,
        `Agree on one place where decisions get recorded`,
        `Move all decisions to a single weekly team meeting`,
        `Let only the project manager post decisions in chat`
      ],
      a:1,
      why:`Virtual teams need clear working agreements on where decisions live and how everyone hears about them. Reading the history each morning is the near miss, but long threads bury the decisions and the habit doesn't scale. Batching decisions weekly slows the team, and limiting posts to the PM creates a bottleneck.`,
      task:`P8`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`A hybrid program has 40 stakeholders who each want different details at different times. Most only need to check status now and then, and the team is buried in one-off update requests. What should the project manager set up?`,
      opts:[
        `A shared project site with current status people can check`,
        `A weekly email to each stakeholder with their requested updates`,
        `A weekly status call that's open to all stakeholders`,
        `A rule limiting update requests to the monthly steering call`
      ],
      a:0,
      why:`Pull communication puts information where people can get it when they need it, which suits a large group with occasional needs. Tailored weekly emails are the near miss. They give people what they asked for, but they're exactly what's burying the team. A weekly call for everyone doesn't scale, and limiting requests hides the need.`,
      task:`P8`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`Midway through a project, a new regulatory stakeholder joins with formal reporting needs. What should the project manager do first?`,
      opts:[
        `Add them to the status report distribution list`,
        `Ask the regulator to send requests as they come up`,
        `Update the communications plan for the regulator`,
        `Assign one team member as the regulator's contact`
      ],
      a:2,
      why:`The communications management plan is updated as stakeholders change, so the regulator's formal needs, format and timing are defined and met every time. A single contact is the near miss. It helps, but without defined requirements the answers stay ad hoc. Adding them to the status list or waiting for requests doesn't meet formal reporting needs.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`A sprint review is running long because stakeholders keep debating priorities in detail. What should the project manager do to improve future reviews?`,
      opts:[
        `Limit the review to the team and product owner`,
        `Move priority debates to backlog refinement`,
        `Replace the next review with a written summary`,
        `Book a longer slot for the next sprint review`
      ],
      a:1,
      why:`Each event has a purpose. The sprint review inspects the increment and gathers feedback, while detailed ranking belongs in backlog refinement with the product owner. A longer slot is the near miss. It ends the overruns, but it makes the wrong conversation longer. Removing stakeholders or sending a summary loses the feedback the review is for.`,
      task:`P8`,
      domain:`People`,
      approach:`agile`
    }
  ]
}
);})();
