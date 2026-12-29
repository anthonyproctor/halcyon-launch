// Practice exam 2, Business Environment. Two Minutes Dead (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. The questions came from No Cure, No Pay's bank (2026-12-29)
// with ids of their own. They're neutral on purpose: nothing here names this book's people or gives away its story (tests/heist_exams.test.mjs).
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.heist=D.heist||{};(C.mock=C.mock||[]).push(
{
  part:`H2B Business Environment`,
  form:2,
  formName:`Practice exam 2`,
  questions:[
    {
      q:`A sponsor wants work on a warehouse to begin on Monday, and asks the project manager to order $80,000 of steel. The charter's been written. It hasn't been signed. What should the project manager do?`,
      why:`Until it's signed, the project manager has no right to spend the company's money, and $80,000 is a lot to be wrong about. It's a five minute job for the person who's in a hurry. The rest of the plan can follow on behind it.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Order the steel, since the sponsor's request counts as an approval`,
        `Order half of the steel, and get the charter signed while it's coming`,
        `Put off the start of the work until the whole plan has been approved`,
        `Ask the sponsor to sign it now, and hold the order until that's done`
      ],
      a:3
    },
    {
      q:`A steering committee wants to look at every story in an agile team's backlog before work starts on it. The team begins about 30 stories a month. What should the project manager do?`,
      why:`It'll have something in mind, such as cost, risk or the company's name. A few clear limits look after that, and leave the team free inside them. Weekly meetings would speed up the checking. They'd still have directors reading stories about buttons.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Find out what worries the committee, and agree on limits that will trigger a call`,
        `Send the committee the 30 stories each month, and carry on in the meantime`,
        `Tell the committee who owns the backlog, and that it isn't theirs to check`,
        `Ask the committee to meet each week, and look at the stories in batches`
      ],
      a:0
    },
    {
      q:`In the food bank case, what should the project manager do about the treasurer's message to the app team?`,
      why:`The rules say who can stop the work, and one member of the board can't do it alone. There may be a good reason behind the message, so the chair needs to hear it today. Carrying on in silence sets up a fight at the next meeting.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`h2c5`,
      cq:5,
      opts:[
        `Stop the work, and wait until the treasurer says that it can go on`,
        `Carry on with the work, and leave the message out of the next report`,
        `Take it to the chair today, since one member can't stop the work`,
        `Move the app team to the warehouse until the treasurer is happy`
      ],
      a:2
    },
    {
      q:`A gate review is due on Friday. The project's on time and under budget, and the sponsor suggests skipping it to save half a day. What should the project manager do?`,
      why:`A gate asks if the project's still worth doing, and being on time doesn't answer that. An hour may be plenty when things are going well. Joining it to the next one means that the next phase's money has gone before anybody has looked.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Skip it, and send everybody the figures that a gate would look at`,
        `Hold it, and keep it short, since it's also about whether to go on`,
        `Put it together with the next one, and cover both of them in one shot`,
        `Ask the sponsor to sign the gate off alone, and tell the others by email`
      ],
      a:1
    },
    {
      q:`A sponsor is setting up governance for a new predictive project. Which two things should it settle?`,
      why:`Governance is about who decides what, and when something has to go higher. Daily tasks, tools and notes belong to the team and its project manager.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `Which tasks each member of the team will do on which day`,
        `How far costs can move before the sponsor has to be told`,
        `Who decides when two groups can't agree about the scope`,
        `Which software the team is going to use for its drawings`,
        `Which of the team members will take the notes in meetings`
      ],
      a:[1, 2]
    },
    {
      q:`A project office scores every project by how much of its original plan it delivered. An agile team has changed its plan three times because of what users told it, and it's scored badly. What should the project manager do?`,
      why:`The office wants to know if the money's being well spent, and that's a fair question. Its measure can't see the answer here. Work out one that can. Rewriting the plan would fix the score, and it'd make the score worth nothing.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Take the results to the project office, and agree on measures that suit both`,
        `Stick to the original plan from now on, and wait for the score to improve`,
        `Tell the team to pay no attention to the score, since the users are happy`,
        `Rewrite the original plan after each change, and score it against that`
      ],
      a:0
    },
    {
      q:`In the cable car case, what should the project manager do about the certificate for the cabins?`,
      why:`The rule asks for proof on each cabin, and this one is for a cabin that's somewhere else. The same model is a good sign, and it isn't what the rule asks for. A test of your own doesn't count unless the inspector accepts who did it and how.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Send the inspector the one that came, and explain that it's the same model`,
        `Ask the inspector if the rule could be relaxed, as the cabins are nearly new`,
        `Fill a cabin with sandbags, test it on site, and write up what was found`,
        `Ask the supplier to test the cabins it sent, and keep them out of use until then`
      ],
      a:3,
      case:`h2c7`,
      cq:5
    },
    {
      q:`Customers' details have to be kept inside the country by law. A project manager learns that a vendor's backups are held in another one. What should the project manager do first?`,
      why:`It may already be a breach, and there may be a time limit on reporting it. The person who knows the rules has to hear now. Asking the vendor to move the backups will be part of the answer. It doesn't deal with what's already happened.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Ask the vendor to move the backups, and check on it in a month`,
        `Take the facts to whoever's in charge of data protection, today`,
        `Read the contract again, to see if it says where backups are kept`,
        `Raise it at the next steering meeting, along with a list of options`
      ],
      a:1
    },
    {
      q:`A street permit says that trucks can't unload between 7:00 and 9:00 in the morning. Lifting a crane part off its truck takes three hours, and it can't be stopped once it's begun. The part's due at 6:00. What should the project manager do?`,
      why:`The permit is what lets you unload there at all, so plan to fit it or ask to change it. Paying the fine treats a rule as a price. It also puts the whole permit at risk.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Go ahead with it, and say sorry to the shops with a letter the next day`,
        `Begin at 6:00, and have the crew work as fast as they safely can`,
        `Have it come early enough to be done by 7:00, or get the council's consent`,
        `Go ahead with it, and pay for any fine out of the contingency money`
      ],
      a:2
    },
    {
      q:`In the museum move case, which two steps should the project manager take about the missing temperature log?`,
      why:`The agreement's been broken, so be open about it and find out if there's any harm. Filling in readings that nobody took is making up a record. It turns a gap into something much worse.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`h2c4`,
      cq:3,
      kind:`multi`,
      choose:2,
      opts:[
        `Have a conservator look at the forty paintings that are on loan`,
        `Wait to see if anybody at the lender asks to look at the log`,
        `Fill in the two days from the readings on either side of them`,
        `Send the paintings back early, so that the question goes away`,
        `Tell the lender about the two days, and what's being checked`
      ],
      a:[0, 4]
    },
    {
      q:`An agile team was given six months' permission to skip a password rule on its test system. The permission ran out last month, and the team is still skipping the rule. What should the project manager do?`,
      why:`Permission with an end date stops at the end date, so for a month they've been breaking the rule. Close the gap and say so. A backdated permission is a false record, even when the reason's good.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Carry on as before, and ask for a new permission at the next audit`,
        `Follow the rule now, report the gap, and ask again if it's needed`,
        `Ask for a new permission, dated from last month to cover the gap`,
        `Plan the fix for the next release, and mention it to nobody yet`
      ],
      a:1
    },
    {
      q:`The pictures in an agile team's app came from a free library. The day before the release, a developer sees that the license may not cover anything that's sold. What should the project manager do?`,
      why:`Once it's sold, the company may already have broken the terms. Taking the pictures out keeps the date and the promise. The developer's view is a good start, but this one needs somebody who reads licenses for a living.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Release it as planned, and ask the legal team about the license next week`,
        `Ask the developer to read the license again, and go by what they think`,
        `Release it with the company's own pictures, and have lawyers read the license`,
        `Put a note of thanks to the artists in the app, and release it as planned`
      ],
      a:2
    },
    {
      q:`At night, a pipe burst on a building site. The foreman spent $2,000 on a different fitting to stop it, and it isn't in the approved design. What should the project manager do now?`,
      why:`Stopping the water was right. The site is now different from its drawings, and somebody has to decide if the fitting can stay. A review afterward does that. Taking it straight out might swap a good repair for another leak.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Leave it as it is, and ask the foreman to keep the receipt for it`,
        `Have the fitting taken out, since it wasn't part of the design`,
        `Tell the foreman to call for an approval before spending any more money`,
        `Write it up as a change, and send it to be reviewed in the usual way`
      ],
      a:3
    },
    {
      q:`On a hybrid project, the change board approves a change to the fixed hardware. It adds $30,000 and two weeks. The software work isn't affected. Finish the project manager's note.`,
      why:`An approved change gets built into the baselines it touches, and here that's cost and schedule. The log records what was decided. Tell the software team anyway, because they share a project, and they'll plan around the new date.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`,
      kind:`pull`,
      line:`I'll update {1}, and show the decision in {2}. The software team {3}.`,
      blanks:[
        {opts:[`the cost baseline only`, `the project charter`, `the cost and schedule baselines`], a:2},
        {opts:[`the risk register`, `the lessons learned register`, `the change log`], a:2},
        {
          opts:[
            `will stop until the hardware is done`,
            `will be told, and carries on as planned`,
            `won't need to hear about this one`
          ],
          a:1
        }
      ]
    },
    {
      q:`A change board turned down a request for a second warehouse door. A month later it turns up as a story in the software team's backlog, called "loading improvements." What should the project manager do?`,
      why:`A product owner decides on the software, and a door in a wall belongs to the board. Something may have changed since, or somebody may not have known. Asking finds that out. Just taking it out leaves you to wonder where it'll turn up next.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Ask the product owner how it got there, and take it back to the board`,
        `Take the story out of the backlog, and remind everybody who decides`,
        `Let the team go ahead, and ask the product owner to tell the board`,
        `Let the team design it, and ask the board again once there's a drawing`
      ],
      a:0
    },
    {
      q:`Moving a drain would cost $4,000 while its trench is open, and about $30,000 later on. The trench will be filled in on Friday. The change board meets in three weeks. What should the project manager do?`,
      why:`Most change plans have a way to decide something urgent, and this is what it's for. The board gets to choose while the choice is cheap. Moving it now would save the same money, and it takes the decision away from the people who own it.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Have the drain moved now, and explain it when the board has its meeting`,
        `Keep the trench open until the board meets, and let the crew work around it`,
        `Ask the board for a quick decision, with both costs, before Friday`,
        `Fill in the trench, and put the request to the board with the later cost`
      ],
      a:2
    },
    {
      q:`An agile software team wants to change the form of the messages it sends to a packing machine. It's a one day job in the next sprint. The machine's maker is building to the old form, on a fixed price contract. What should the project manager do?`,
      why:`The message is where the two halves meet, so neither one owns it alone. A day for one could be a month for the other. Saying no straight off might be the right end to it, but nobody has asked the maker yet.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Treat it as a change to both sides, and work out its effect on the maker`,
        `Let the team go ahead, and check that the new messages come through`,
        `Ask the team to leave the messages alone until the machine's been built`,
        `Have the team make the change, and send the maker the details afterward`
      ],
      a:0
    },
    {
      q:`A change board on a predictive project keeps sending requests back because it can't decide. Which two facts would help it the most?`,
      why:`A decision needs both sides of the scale: what it costs to do, and what it costs not to. Who thought of it and who'll vote for it are about people, and the board has to judge the change.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `What will probably happen if the board turns the change down`,
        `Which member of the team was the first to have the idea`,
        `What the change does to the date, the cost and the other work`,
        `Which of the board's members are most likely to vote for it`,
        `How many hours it took somebody to write the request up`
      ],
      a:[0, 2]
    },
    {
      q:`Three agile teams keep losing time to the same slow login system. Each of them has found its own way around it. What should the project manager do?`,
      why:`Looked at one team at a time, it's a nuisance. Added up, it might be somebody's salary, and that gets a system fixed. Sharing the best way around is a kind thing to do this week, and it helps the slow system to live on.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Find out which way around it works best, and have all three teams use it`,
        `Ask each of the teams to report it, and leave the owner to add it up`,
        `Leave it alone, since every one of the teams has already found an answer`,
        `Add up the cost to all three, and take it to its owner as one issue`
      ],
      a:3
    },
    {
      q:`On a hybrid project's issue log, one line says, "The supplier might go out of business." What should the project manager do with it?`,
      why:`It hasn't happened, so it's a risk, and what it needs is a plan and a sign to watch for. An issue is something to fix today. Keeping it on both means that two people will each think the other one has it.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Leave it on the issue log, and mark it as the most urgent one of them all`,
        `Move it to the risk register, and give it an owner and a planned response`,
        `Take it off, and put it back on if the rumor turns out to be true`,
        `Keep it on both of the lists, and have two people look after it`
      ],
      a:1
    },
    {
      q:`An architect takes about ten days to answer each question from a building site. Six are waiting. What should the project manager do first?`,
      why:`They won't all matter by Friday. One may be stopping a crew, and another may be about a door handle. Help the architect to start in the right place, then sort out the ten days. Sending all of them again just makes the pile taller.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Send all six again, with a note to say that the work is being held up by them`,
        `Let the site's own engineers answer them, and tell the architect afterward`,
        `Ask the sponsor to find another architect, who'd have more time for the job`,
        `Rank the six by what each one holds up, and agree on dates for the urgent ones`
      ],
      a:3
    },
    {
      q:`In the online exam system case, what should the project manager do first about the network in the exam halls?`,
      why:`It blocks the first real exams, and only the network team can fix it. A list for next year was made without knowing about an exam in ten weeks, so give the person who sets the list the facts and the date. Smaller groups might be a fallback, and it's too soon to settle for one.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`,
      case:`h2c3`,
      cq:4,
      opts:[
        `Wait for next year's list, and ask for the halls to be at the top`,
        `Ask the professors to put fewer than 60 students into each hall`,
        `Show the head of the network team what will fail, and on which day`,
        `Mention it in the release notes, and go ahead with the first exams`
      ],
      a:2
    },
    {
      q:`The nurse who was testing a hospital's new system for her ward has left her job. She'd tried out the work from every sprint. Testing is half done, and the plan has it ending in two weeks. What should the project manager do?`,
      why:`The tests need somebody who knows the work on a ward, and the ward's the place to find one. Some of them may not need that. The testers know the steps by now. What they don't know is when a step's wrong.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Have the testers finish it, and use what they've picked up from the nurse`,
        `Ask the ward for somebody new now, and see which tests can go on meanwhile`,
        `Count the half that's been done, and finish the rest after the launch`,
        `Move the end of testing by a month, to give the ward time to hire a new nurse`
      ],
      a:1
    },
    {
      q:`A design team is stuck without a $400 software license. Purchasing takes three weeks. The project manager has a company card for buys of up to $500, and the policy lets them use it for software. What should they do?`,
      why:`It's inside the project manager's authority, so use it. Clearing a small thing quickly is a good part of the job. A trial that's past its date breaks the license, and a developer shouldn't have to lend the company money.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Buy it on the card today, and record it the way the policy says`,
        `Wait the three weeks, and find the team something else to do`,
        `Ask one of the developers to buy it, and to claim the money back`,
        `Have the team keep on using a free trial after its end date`
      ],
      a:0
    },
    {
      q:`In the cable car case, how should the project manager plan for damage to the rope on its journey?`,
      why:`Insurance passes on the cost and leaves the wait. A town that's without its cable car for five months needs something else, such as a bus or a place in the maker's line. Covering the fares is a fair idea, and people would still be walking up the hill.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Close the risk, and rely on the insurance to pay for a new rope`,
        `Order a spare rope now, and sell it on once the first one has been fitted`,
        `Raise the insurance, until it would cover the fares that the town would lose`,
        `Plan for the five months as well, since the insurance only brings back money`
      ],
      a:3,
      case:`h2c7`,
      cq:4
    },
    {
      q:`Four lines from a risk register are shown. Which one most needs work?`,
      why:`A risk needs a person, a plan and a sign that it's time to use the plan. The paint has none of them. "Watch it" isn't a plan, and when a whole team owns something, nobody does. The other three could each be argued with, and each of them would work.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      fig:`<prop type="doc" title="Risk register, four lines"><table><tr><th>Risk</th><th>Response</th><th>Trigger</th><th>Owner</th></tr><tr><td>The crane is late</td><td>A second firm is on call</td><td>No date given by May 1</td><td>Site lead</td></tr><tr><td>Rain floods the trench</td><td>Pumps are kept on site</td><td>Heavy rain in the forecast</td><td>Foreman</td></tr><tr><td>The paint is late</td><td>Watch it</td><td>None</td><td>The team</td></tr><tr><td>The permit is refused</td><td>A second design is ready</td><td>The council's letter</td><td>Project manager</td></tr></table></prop>`,
      opts:[
        `The paint, since nobody owns it and nothing says when to act on it`,
        `The permit, since there's nothing that the project can do to stop it`,
        `The crane, and the extra that the second firm would charge for coming`,
        `The rain, and how little the pumps can do once the trench is full`
      ],
      a:0
    },
    {
      q:`In the food bank case, which two steps does the risk plan call for on R1?`,
      why:`R1 scores 3 times 5, which is 15, so it needs an owner and a planned response this week. A truck on standby is a response you can use the day the news comes. A promise lowers the worry, and it doesn't lower the risk.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`h2c5`,
      cq:1,
      kind:`multi`,
      choose:2,
      opts:[
        `Spend all of the reserve on it, since it has the top score`,
        `Name one person to own it, and to watch for early signs`,
        `Take it off the list, since the supplier has made a promise`,
        `Look at it again when the board has its next yearly review`,
        `Arrange now for a rented cold truck, to use if it's late`
      ],
      a:[1, 4]
    },
    {
      q:`A payments firm offers an agile team early use of a new service. It could save the team three weeks of work. The service might change before it's finished, and the team would have to help test it. What should the project manager suggest?`,
      why:`A good chance is a risk too, just a welcome one, and it's worth spending a little to find out. A small trial tells you if the three weeks are real. Moving everything now could win them all, and it leaves no way back if the service changes.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Turn it down, and look at it again when the service has been finished`,
        `Try it on one small part, and keep the old way ready to go back to`,
        `Move everything over to it now, so that all three of the weeks are saved`,
        `Ask the firm to promise that the service won't change, then move over to it`
      ],
      a:1
    },
    {
      q:`To cover for power cuts, a project has brought in a generator. It'll need 1,000 liters of fuel to be kept beside a school. What should the project manager do?`,
      why:`Fixing one risk has made another, so it needs an owner and a plan of its own. A smaller tank or a safer place might be enough. Sending it back may turn out to be right, once somebody has looked at both risks side by side.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Close the power risk, and leave the fuel to whoever looks after the site`,
        `Send the generator back, since the fuel is worse than a power cut`,
        `Treat the fuel as a new risk, and plan for it before any is delivered`,
        `Accept the fuel, and tell the school that it's part of an approved plan`
      ],
      a:2
    },
    {
      q:`There's a 5 percent chance of a fault that would cost a small company $200,000. It's told the project manager that a loss of more than $50,000 could close it down. Insurance against the fault costs $12,000. What's the best advice?`,
      why:`On average the loss is $10,000, so the insurance looks like a poor deal by $2,000. The company won't see the average, though. It'd see nothing or $200,000, and it's said which of those it can't take. What an owner can bear counts as much as the sum.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Buy the insurance, since the company couldn't live through the loss`,
        `Accept the risk, since the expected loss is less than the insurance costs`,
        `Accept the risk, and count on the 95 percent chance that it won't happen`,
        `Set aside $10,000 for it, and add to that if the chance goes up`
      ],
      a:0
    },
    {
      q:`A late delivery has a probability of 4 and an impact of 4. The team signs up a second supplier. That cuts the probability to 2, and a late delivery would hurt just as much as before. Which mark shows the residual risk?`,
      why:`Residual risk is what's left after the response. The second supplier makes it less likely and leaves the impact where it was. The score drops from 16 to 8, and somebody still has to watch it.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`,
      kind:`point`,
      chart:`<prop type="chart" kind="heat" title="One risk, probability and impact from 1 to 5" names="no" items="Now:4,4" say="A five by five risk grid. Probability runs up and impact runs to the right. One risk, marked Now, is at probability 4, impact 4."></prop>`,
      spots:[
        {x:37.2, y:27, say:`Probability 4, impact 2`},
        {x:71.8, y:60.7, say:`Probability 2, impact 4`},
        {x:37.2, y:60.7, say:`Probability 2, impact 2`},
        {x:89.1, y:77.5, say:`Probability 1, impact 5`}
      ],
      a:1
    },
    {
      q:`An agile team is improving how it hands work to testers. Match each step to its part of plan, do, check, act.`,
      why:`Planning picks the change and what you expect from it. Doing is the small trial. Checking compares what happened with what you expected. Acting comes next: keep it, change it or drop it.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`agile`,
      kind:`match`,
      left:[
        `The team picks one change, and says what it should improve`,
        `Two pairs work the new way for a sprint`,
        `The team sets the results beside last month's`
      ],
      right:[`Do`, `Plan`, `Act`, `Check`],
      a:[1, 0, 3]
    },
    {
      q:`In an agile team's retrospective, nearly all of the ideas need somebody outside the team to act. People leave feeling that there's no point. What should the facilitator do next time?`,
      why:`One change that the team makes by itself shows that the meeting's worth having. The rest still matters, so it goes to somebody who can act on it. A list that's written again and again only proves that nobody's reading it.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Stop holding retrospectives until other teams have done their part`,
        `Have the team write out the same list, and send it higher up`,
        `Pick one thing the team can change, and pass the rest to the right people`,
        `Put all of the ideas into the sprint, so that none of them get lost`
      ],
      a:2
    },
    {
      q:`The first phase of a hybrid project went better than any in the company's history. The team wants to skip the review, since there's nothing to put right. What should the project manager do?`,
      why:`It might've been skill, a new way of working or just good weather. If nobody asks, nobody can repeat it. By the end of the project, people will have forgotten the small things that made the difference.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Skip it, and give the team the afternoon off as a reward for its work`,
        `Hold it, and find out which parts of the success could be repeated`,
        `Hold it at the end of the project, when there may be more to talk about`,
        `Write the review alone, and ask the team what it thinks of it`
      ],
      a:1
    },
    {
      q:`Every purchase on a building program needs five signatures, and takes 12 days. In a year, two of the five have only ever signed what the other three had agreed. What should the project manager suggest?`,
      why:`The records say that two of them don't change anything, and a month's trial can check that safely. One signature would be the fastest of all, and it throws out the other checks along with the empty ones.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Cut it down to one signature, and take nearly all of the 12 days away`,
        `Ask all five to sign faster, and report on how long each of them takes`,
        `Leave it as it is, and ask the two to look harder at what they sign`,
        `Try three signatures for a month, and see if anything goes wrong`
      ],
      a:3
    },
    {
      q:`After a bad sprint, an agile team changed four things at once. The next sprint was much better. Nobody can say which of the four helped, and two of them are a lot of trouble. What should the team do?`,
      why:`Take away one thing and watch, and you'll learn what it was worth. Going back to the start would be the tidiest test, and the team would have to live through the bad sprint again. A vote only tells you what people like.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Keep all of the four, since something in there is clearly working`,
        `Go back to the old way, and then bring each of the four in again one by one`,
        `Drop one of the two troublesome ones, and see if the good results last`,
        `Ask everybody to vote on which one of the four they think has helped`
      ],
      a:2
    },
    {
      q:`In the cable car case, what should come first for the four drivers?`,
      why:`They've heard "it runs by itself," and they're asking if there's a place for them. Answer that, and give them something real to do in it. Saying that their jobs are safe is kind, and it doesn't say what the jobs are.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Tell them that the new car's automatic, and that their jobs are quite safe`,
        `Give them the manual for the new system, and tell them which parts to learn`,
        `Wait until the car's running, when it'll be clearer what there is to do`,
        `Settle what their work will be, and have them take part in the test runs`
      ],
      a:3,
      case:`h2c7`,
      cq:2
    },
    {
      q:`A new system is changing every sprint, and it goes live on a fixed date. To help bring it in, each department was asked to name somebody whom staff could go to. All ten names that came back are managers. Few people have gone to them. What should the project manager do?`,
      why:`Every office has somebody that people turn to, and it's rarely the one with the title. Those are the ones that a change spreads through. Asking managers to make time is a fair try, but few people like to look lost in front of their boss.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Ask staff who they go to now when they're stuck, and invite those people`,
        `Ask the ten managers to set aside an hour a day for questions from staff`,
        `Remind the staff who the ten are, and put their pictures on the walls`,
        `Set up a help desk instead, and let the ten managers go back to their work`
      ],
      a:0
    },
    {
      q:`A company has moved its people into agile teams. At the end of the year, it still gives a large bonus to the best person in each team. People have begun to keep what they know to themselves. What should the project manager do?`,
      why:`People do what they're paid to do. If the reward pulls one way and the change pulls the other, the reward will win. A workshop says all the right things, and nobody's going to give up a bonus because of a slide.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Ask the teams to share the bonus out among themselves when it's been paid`,
        `Show the sponsor what the bonus is doing, and ask for it to be looked at`,
        `Run a workshop for the teams, on why it helps everybody to share knowledge`,
        `Ask each team to choose its own best person, and count the votes openly`
      ],
      a:1
    },
    {
      q:`A chain of shops has moved to new cash registers. The first month's figures are good, and the sponsor wants to send the support team home. In busy hours, some shops still call for help every day. What should the project manager recommend?`,
      why:`Early results are a good start, and the new way hasn't settled yet. People go back to what they know when it's busy, so that's when you find out if it's stuck. Taking away the old registers doesn't teach anybody to use the new ones.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Send the team home now, and bring it back if the figures drop`,
        `Cut the support by half in each of the shops, starting tomorrow`,
        `Keep the support until the shops get through busy days without it`,
        `Take the old registers away, so that nobody's tempted to go back`
      ],
      a:2
    },
    {
      q:`A new teller system has been built in sprints, and a fixed plan has it going into a bank's branches in May. Two other projects have picked May as well, for new uniforms and new opening hours. What should the project manager do?`,
      why:`Each project sees one change, and a branch sees three in the same week. They've got to be planned as one. Moving yours out of the way might be how it ends, and nobody will know that until the three have talked.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Get the three projects together, and spread out what lands on the branches`,
        `Go ahead in May, and leave the other two projects to work around you`,
        `Ask the branches which one of the three they'd rather have in the month`,
        `Put it back to the fall, so that the branches only have two to deal with`
      ],
      a:0
    },
    {
      q:`A year ago, a warehouse moved to a safer way of loading. It went well. A third of the staff have joined since then, and many of those load in the old way. What should be done?`,
      why:`The change was taught once, and people keep arriving. If it isn't in the first week's training, it'll fade a little more every year. Running the launch again would work until the next ten people start.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Run the launch training again, for everybody who works in the warehouse`,
        `Make it part of how new people are trained, with somebody to own that`,
        `Put up posters by the loading doors, to remind people of the safer way`,
        `Ask the older staff to keep an eye out, and correct the new ones`
      ],
      a:1
    },
    {
      q:`In the food bank case, what should the project manager do about the supermarket's announcement?`,
      why:`Twice the food changes what the warehouse and the app have to do, and there's time to plan for it. It might be the best news of the year. Food with nowhere cold to go is a problem, so look before you answer.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`h2c5`,
      cq:4,
      opts:[
        `Say no to the offer, and keep to the plan for the warehouse`,
        `Say yes to it now, and find room for the food once it arrives`,
        `Wait until March, to see if the chain really does what it says`,
        `Work out what it does to space, vans and the app before March`
      ],
      a:3
    },
    {
      q:`A year ago, one in four people used an online shop on a phone. Now it's three in four. The agile team's next four months are all about the version for desktop computers. What should the project manager do?`,
      why:`The people have moved, and the backlog hasn't. The product owner can put it in a new order, as long as they know. Asking why is worth doing too. It shouldn't hold up something that the figures already make plain.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Finish the four months as they're planned, and then turn to the phones`,
        `Split the team in two, and move both of the versions ahead at once`,
        `Put the figures in front of the product owner now, before the next planning`,
        `Ask the customers why they've changed, and report on it at the next review`
      ],
      a:2
    },
    {
      q:`It's been announced that a company is being bought by its largest competitor. The sale will take about six months. A hybrid project there is halfway through. What should the project manager do?`,
      why:`Nobody knows yet, and there's still a sensible way to go on. Some of the work will be worth having whoever owns the company. Carrying on as if nothing had happened could spend six months on the part that's going to be thrown away.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Carry on as planned, and wait to hear from the new owner in six months' time`,
        `Ask the sponsor what it may mean, then do the work that's useful anyway`,
        `Stop the work, since the new owner's likely to have a system of its own`,
        `Hurry to finish it all, so that it's too late for anybody to cancel it`
      ],
      a:1
    },
    {
      q:`A company is one year into building a solar farm that'll take three. Which two changes outside the project should make it look at the business case again?`,
      why:`Both of those change what the farm will earn, or when. Late testing and moving engineers are real problems inside the project, and the plan deals with them. $50 a month won't change whether it's worth building.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `The rent on the site office has gone up by $50 every month`,
        `Two of the site's engineers have moved to a different project`,
        `The new power line to the area has been put off for two years`,
        `The price that's paid for solar power has fallen by a third`,
        `The testing of the panels is running three days behind its plan`
      ],
      a:[2, 3]
    },
    {
      q:`A new school is being built for 600 children. Its foundations start next month. The city has just canceled most of the houses that were planned nearby, and now expects about 350 children. What should the project manager do?`,
      why:`The reason for 600 has gone, and next month the choice gets set in concrete. It might still be right to build for later growth. That's for the sponsor to weigh. Leaving two blocks out makes the decision for them.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Build it as it's designed, and let the spare rooms out to local clubs`,
        `Leave two of the classroom blocks out, and offer the saving to the sponsor`,
        `Start the foundations, and look at the size again when the walls go up`,
        `Take it to the sponsor before the foundations, and look at the size again`
      ],
      a:3
    }
  ]
}
);})();
