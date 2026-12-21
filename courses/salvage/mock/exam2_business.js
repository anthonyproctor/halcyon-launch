// Practice exam 2, Business Environment. No Cure, No Pay (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. Written by ship.py.
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.salvage=D.salvage||{};(C.mock=C.mock||[]).push(
{
  part:`Bu2 Business Environment`,
  form:2,
  formName:`Practice exam 2`,
  questions:[
    {
      q:`At a phase gate, a project has met every exit criterion except one: a safety analysis that's two weeks from done. The team wants to start the next phase anyway. What should the project manager do?`,
      opts:[
        `Start the next phase and finish the analysis later`,
        `Hold the project until the safety analysis is complete`,
        `Mark the criterion as met and note the two week delay`,
        `Present the gap to the gate reviewers for their decision`
      ],
      a:3,
      why:`Gate decisions belong to the governance body that owns the gate. The project manager presents the facts, the gap, its risk and options such as a conditional pass, and the reviewers decide. Holding the project is the near miss. It's cautious, but holding is also the gate's call, and a conditional approval might be acceptable. Starting anyway bypasses governance, and marking the criterion met is false.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`To save time, an agile team proposes letting an AI tool approve its own low-risk code changes with no human reviewer. The organization's policy requires a human review of every change. What should the project manager do?`,
      opts:[
        `Let the team try it for one sprint and see`,
        `Keep human review and take the idea to the policy owner`,
        `Approve the AI reviews for low-risk changes only`,
        `Reject the idea and ask the team not to raise it again`
      ],
      a:1,
      why:`Governance sets the rules, and a project can't waive a policy for itself. The project manager keeps the required human review in place and takes the proposal to whoever owns the policy, who can weigh it. Approving it for low-risk changes is the near miss. It sounds measured, but the project manager has no authority to change the policy, even in part. Trying it anyway breaks the policy, and shutting the idea down discourages improvement.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`In the food bank case, what should the project manager do about the treasurer's message to the app team?`,
      why:`The rules say who can stop the work, and one member of the board can't do it alone. There may be a good reason behind the message, so the chair needs to hear it today. Carrying on in silence sets up a fight at the next meeting.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`s2c5`,
      cq:5,
      opts:[
        `Stop the work, since the treasurer is the one who holds the money`,
        `Carry on with the work, and leave the message out of the next report`,
        `Take it to the chair today, since the treasurer can't stop the work alone`,
        `Move the app team to the warehouse until the treasurer is happy`
      ],
      a:2
    },
    {
      q:`During bid evaluation, the project manager receives an anonymous email containing one bidder's confidential pricing. What should the project manager do?`,
      opts:[
        `Use the pricing to negotiate better terms with the others`,
        `Share the email with the evaluation team for context`,
        `Delete the email quietly and carry on with the evaluation`,
        `Keep it out of the evaluation and report it as required`
      ],
      a:3,
      why:`Using another bidder's confidential pricing would make the evaluation unfair and breaks the duty to protect proprietary information. The project manager keeps it out of the evaluation and reports it through the organization's procurement or ethics process so the leak can be dealt with. Deleting it quietly is the near miss. It avoids using the data, but nobody learns there was a leak, and the process may already be compromised. Using it or sharing it with evaluators taints the selection.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`predictive`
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
      q:`Two department heads tell an agile team's product owner that every backlog change needs their sign-off. The team now waits days for decisions. What should the project manager do?`,
      opts:[
        `Ask the department heads to sign off faster`,
        `Let the team reorder the backlog by itself for now`,
        `Clarify the product owner's authority with leadership`,
        `Add both department heads as joint product owners`
      ],
      a:2,
      why:`The product owner role works only with real authority over the backlog. Clarifying those decision rights with leadership, and where the department heads give input, fixes the governance gap. Asking for faster sign-off is the near miss. It shortens the wait, but it accepts a structure that undercuts the product owner. Letting the team reorder skips the product owner too, and joint product owners mean nobody decides.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`In the bottling line case, what should the project manager do first about the old site?`,
      opts:[
        `Find out what the lease requires and plan for it`,
        `Scrap the treatment unit as the plan already says`,
        `Leave the old site's condition to the facilities team`,
        `Ask the landlord to accept the site as it is`
      ],
      a:0,
      why:`A lease is a binding obligation, and it may require removal, cleanup or restoring the land, with environmental rules on top. The first step is to confirm what's required and bring those requirements into the project's scope and plan. Asking the landlord to accept the site as it is is the near miss. Negotiating may come later, but asking before anyone knows the terms is negotiating blind. Scrapping the unit per the plan may break the lease, and handing it to facilities moves an obligation outside the project's control.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`s2c2`,
      cq:5
    },
    {
      q:`A hybrid project plans to use a cloud vendor whose data centers are in another country. A regulation the organization follows requires certain customer data to stay in the country. What should the project manager do first?`,
      opts:[
        `Confirm with compliance which data the rule covers`,
        `Sign with the vendor and move the data later if needed`,
        `Ask the vendor whether its customers have had problems`,
        `Drop the cloud vendor and build on premises instead`
      ],
      a:0,
      why:`Before choosing a fix, the project needs to know exactly what the regulation requires and which data it applies to. Confirming that with the compliance or legal team comes first. Dropping the vendor is the near miss. It might be the answer, but it's a costly decision made before knowing whether the rule even applies, or whether the vendor offers storage in the country. Signing first, or asking the vendor about other customers, doesn't establish what the rule requires.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A construction project's stormwater permit expires in four months, and renewal usually takes six. Nobody has applied yet. What should the project manager do?`,
      opts:[
        `Apply once the current permit is close to expiring`,
        `Keep working and apply after the permit expires`,
        `Apply now and plan for what happens if it lapses`,
        `Ask the regulator to extend the current permit`
      ],
      a:2,
      why:`Losing a permit can mean a stop work order or fines, so the project manager starts the renewal now and plans a response in case it isn't granted in time, which means analyzing what noncompliance would cost. Asking for an extension is the near miss. It may be possible, but it's no substitute for applying, and it depends on the regulator's goodwill. Waiting until the permit is close to expiring, or working after it expires, knowingly risks noncompliance.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`In the museum move case, which two steps should the project manager take about the missing temperature log?`,
      why:`The agreement's been broken, so be open about it and find out if there's any harm. Filling in readings that nobody took is making up a record. It turns a gap into something much worse.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`s2c4`,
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
        `Carry on as before, since the permission was given once already`,
        `Follow the rule now, report the gap, and ask again if it's needed`,
        `Ask for a new permission, dated from last month to cover the gap`,
        `Plan the fix for the next release, and mention it to nobody yet`
      ],
      a:1
    },
    {
      q:`Shortly before release, a developer notices that a library the team used has a license requiring the company to publish its own source code if it ships. The company didn't plan to publish. What should the project manager do?`,
      opts:[
        `Ship as planned and deal with it if anyone notices`,
        `Remove the license file from the library`,
        `Ask the developer to rewrite that code quietly later`,
        `Raise it with legal before the release goes out`
      ],
      a:3,
      why:`A license is a legal obligation, and shipping in breach of it is a compliance failure. The project manager brings it to legal before release to decide the response, such as replacing the library. Rewriting it later is the near miss. Replacing the code may well be the fix, but doing it quietly after release still ships the breach. Shipping and hoping, or deleting the license file, are dishonest and don't change the obligation.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A client submitted a change request three weeks ago to switch the flooring in a new office building. It's still waiting for the change control board, and the client has emailed twice asking what's happening. What should the project manager do?`,
      opts:[
        `Approve the change to end the client's long wait`,
        `Wait until the board decides, then tell the client`,
        `Tell the client where the request stands and when it's due`,
        `Ask the flooring contractor to start on the new material`
      ],
      a:2,
      why:`Communicating the status of proposed changes is part of change control. The client should hear where the request is, what's still being assessed and when the board will decide, and the change log should show the same. Waiting for the decision is the near miss. The decision does come next, but three weeks of silence costs trust, and the client may be holding other choices on it. Approving it alone skips the board, and starting work before approval is uncontrolled change.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`On a hybrid project, the change board approves a change to the fixed hardware. It adds $30,000 and two weeks. The software work isn't affected. Finish the project manager's note.`,
      why:`An approved change gets built into the baselines it touches, and here that's cost and schedule. The log records what was decided. Tell the software team anyway, because they share a project, and they'll plan round the new date.`,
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
      q:`The change control board rejects a stakeholder's request for an extra report. The stakeholder then asks a developer to build it anyway, "off the books." What should the project manager do?`,
      opts:[
        `Let the developer build it if there's spare time`,
        `Talk with the stakeholder about the board's decision`,
        `Resubmit the request to the board on the stakeholder's behalf`,
        `Report the stakeholder to the sponsor right away`
      ],
      a:1,
      why:`A rejected change stays rejected unless it comes back through the process. The project manager talks with the stakeholder about the board's decision, and about bringing new information back to the board if there is any, and makes sure the developer doesn't start. Resubmitting is the near miss. That might be the right path if something has changed, but doing it for them before hearing what's new just repeats the request. Building it off the books is uncontrolled change, and going straight to the sponsor escalates a conversation that hasn't happened.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`Two versions of the same drawing are in use on site, and a crew has built to the outdated one. What process should have prevented this?`,
      opts:[
        `Regular quality audits of the crew's work`,
        `Scope validation with the client`,
        `Closer risk monitoring on the site`,
        `Configuration management of the drawings`
      ],
      a:3,
      why:`Configuration management controls versions of the project's documents and products, so everyone works from the current approved drawing and old versions are withdrawn. Quality audits are the near miss. An audit might find the problem, but only after the fact, and it doesn't control which version is issued. Scope validation is the client's acceptance of deliverables, and risk monitoring tracks risks, not document versions.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`A hybrid project's newly released payment system goes down on a Friday night. The fix is known and small. The change process has an emergency path that allows a fix first, with the review after. What should the project manager do?`,
      opts:[
        `Wait for the regular change board on Tuesday`,
        `Apply the fix and skip the review this time`,
        `Use the emergency path and complete the review after`,
        `Ask the sponsor for a one-time exception to the process`
      ],
      a:2,
      why:`A good change process includes an emergency path for exactly this case, so the fix goes in now and the documentation and review follow. Asking the sponsor for an exception is the near miss. It sounds careful, but the process already covers this, and an exception adds delay while payments are down. Waiting for Tuesday leaves the system down, and skipping the review loses control of the change.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`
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
      q:`In the daily standup, a developer mentions a flaky test that fails about one run in ten. The team says it could fix it in an hour but assumes the project manager will handle it. What should the project manager do?`,
      opts:[
        `Log it and take it to the test tool's vendor`,
        `Encourage the team to fix it, since it can`,
        `Add it to the backlog for a later sprint`,
        `Fix the test yourself after the standup`
      ],
      a:1,
      why:`A servant leader removes the impediments the team can't, and helps the team take on the ones it can. An hour's fix the team can make itself is best done by the team now, which also builds its habit of self-management. Fixing it yourself is the near miss. It clears the blocker, but it teaches the team to hand small problems up and pulls the project manager into the work. Going to the vendor and parking it in the backlog both let a one in ten failure keep wasting time.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`An issue needs a decision from the head of another division, whom the project manager has never met. Emails to the division head's office have gone unanswered for a week. What should the project manager do?`,
      opts:[
        `Keep emailing the office every day until someone replies`,
        `Ask the sponsor to help reach the division head`,
        `Make the decision without the division head`,
        `Log the issue as blocked and wait for a reply`
      ],
      a:1,
      why:`Removing impediments often means using the network, and the sponsor is there to help with blockers beyond the project manager's reach, for example with an introduction or a direct word. Daily emails are the near miss. Persistence has its place, but a week of silence suggests this channel isn't working. Deciding without the division head oversteps, and marking it blocked and waiting leaves the issue stuck.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A fire at a supplier's warehouse destroys parts the project needed next week. The risk register has no entry for this. What should the project manager do first?`,
      opts:[
        `Put a workaround in place for the missing parts`,
        `Add the risk to the register and analyze it`,
        `Wait for the supplier to propose a new delivery date`,
        `Ask the team why the risk was never identified`
      ],
      a:0,
      why:`The event has already happened, so it's an issue, and an unplanned issue needs a workaround now, such as another source or resequencing the work. Updating the risk register comes after. Adding it to the register is the near miss. Recording it and checking for similar risks matters, but analysis doesn't get the project its parts. Waiting on the supplier gives up control, and asking why it was missed belongs in lessons learned.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`In the online exam system case, what should the project manager do first about the network in the exam halls?`,
      why:`It blocks the first real exams, and only the network team can fix it. A list for next year was made without knowing about an exam in ten weeks, so give the person who sets the list the facts and the date. Smaller groups might be a fallback, and it's too soon to settle for one.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`,
      case:`s2c3`,
      cq:4,
      opts:[
        `Wait for next year's list, since the halls aren't the project's job`,
        `Ask the lecturers to put fewer than 60 students into each hall`,
        `Mention it in the release notes, and go ahead with the first exams`,
        `Show the head of the network team what will fail, and on which day`
      ],
      a:3
    },
    {
      q:`An issue marked resolved three weeks ago, intermittent data loss between two systems, has come back. What should the project manager do?`,
      opts:[
        `Reopen it and look for the underlying cause`,
        `Log it as a new issue with a new owner`,
        `Apply the same fix that worked last time`,
        `Note it in the risk register as a possible problem`
      ],
      a:0,
      why:`An issue that comes back wasn't really resolved, so the project manager reopens it and looks for the root cause, not just the symptom. Applying the same fix is the near miss. It might hold for a while again, but it treats a symptom that has already returned. A new entry loses the history, and the risk register is for what might happen, not what is happening.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A design team is stuck without a $400 software license. Purchasing takes three weeks. The project manager has a company card for buys of up to $500, and the policy lets them use it for software. What should they do?`,
      why:`It's inside the project manager's authority, so use it. Clearing a small thing quickly is a good part of the job. A trial that's past its date breaks the license, and a developer shouldn't have to lend the company money.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Wait the three weeks, since purchasing usually buys software`,
        `Buy it on the card today, and record it the way the policy says`,
        `Ask one of the developers to buy it, and to claim the money back`,
        `Have the team keep on using a free trial after its end date`
      ],
      a:1
    },
    {
      q:`In the bottling line case, based on expected monetary value, what should the project do about the crane risk?`,
      opts:[
        `Hold a $27,000 contingency reserve for it`,
        `Hold a $90,000 contingency reserve for it`,
        `Accept the risk with no reserve set aside`,
        `Book the standby crane for $20,000`
      ],
      a:3,
      why:`The risk's EMV is 30 percent of $90,000, or $27,000. Removing it for $20,000 costs less than the expected loss, so booking the standby crane saves about $7,000 in expected terms and protects the date. A $27,000 reserve is the near miss. Active acceptance with a reserve is a valid response, but here it costs more in expected terms than removing the risk, and a reserve doesn't stop the two week slip. A $90,000 reserve treats the impact as certain, and no reserve ignores a known risk.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`s2c2`,
      cq:4
    },
    {
      q:`The risk management plan says any risk scoring 0.18 or more, probability times impact, needs a response plan and an owner this week. Using the excerpt, which risk qualifies?`,
      fig:`<prop type="doc" title="Risk register excerpt (probability and impact scored 0 to 1)"><table><tr><th>Risk</th><th>Probability</th><th>Impact</th></tr><tr><td>R1 Key supplier misses its delivery date</td><td>0.3</td><td>0.4</td></tr><tr><td>R2 Test lab is double-booked</td><td>0.5</td><td>0.2</td></tr><tr><td>R3 Design flaw found in final testing</td><td>0.2</td><td>0.8</td></tr><tr><td>R4 New hires arrive late</td><td>0.4</td><td>0.5</td></tr></table></prop>`,
      opts:[
        `R3, a design flaw found in final testing`,
        `R2, the test lab being double-booked`,
        `R4, the new hires arriving late`,
        `R1, the supplier missing its date`
      ],
      a:2,
      why:`Probability times impact gives R1 0.12, R2 0.10, R3 0.16 and R4 0.20. Only R4 reaches the 0.18 threshold the plan sets. R3 is the near miss. Its impact is the highest on the list, but its low probability brings its score to 0.16, under the threshold, though it's still worth watching. R2 has the highest probability and R1 sits in the middle, but neither scores high enough.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`In the food bank case, which two steps does the risk plan call for on R1?`,
      why:`R1 scores 3 times 5, which is 15, so it needs an owner and a planned response this week. A truck on standby is a response you can use the day the news comes. A promise lowers the worry, and it doesn't lower the risk.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`s2c5`,
      cq:1,
      kind:`multi`,
      choose:2,
      opts:[
        `Spend all of the reserve on it, since it has the top score`,
        `Name one person to own it, and to watch for early signs`,
        `Take it off the list, since the supplier has made a promise`,
        `Look at it again when the board has its next yearly review`,
        `Arrange now for a hired cold truck, to use if it's late`
      ],
      a:[1, 4]
    },
    {
      q:`A developer finds that an access key to the production database was committed to a public code repository two days ago. What should happen first?`,
      opts:[
        `Revoke the key and replace it right away`,
        `Delete the commit from the repository history`,
        `Add a risk about leaked keys to the register`,
        `Check the access logs before deciding anything`
      ],
      a:0,
      why:`A leaked credential is a security problem happening now. Revoking and replacing the key stops anyone from using it, and checking the logs, recording it and fixing how it leaked follow. Deleting the commit is the near miss. It's needed, but the key has been public for two days and may already be copied, so removing it from history doesn't make it safe. A register entry and a log review come after the key is dead.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A key supplier's only plant is in a region with growing water shortages, and local authorities have started limiting industrial water use in dry months. What should the project manager do?`,
      opts:[
        `Add it to the register and plan a response`,
        `Wait until the authorities limit the supplier's water`,
        `Switch to a different supplier right away`,
        `Ask the supplier to promise there won't be delays`
      ],
      a:0,
      why:`A climate-driven supply risk is a sustainability risk like any other. It goes in the register, gets analyzed, and gets a response with an owner, such as a second source or buffer stock. Switching suppliers now is the near miss. It may be one response, but doing it before analysis may cost more than the risk is worth. Waiting for limits turns a risk into an issue, and a promise doesn't change the water supply.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A new machine could let the project finish a month early, which would earn a large bonus from the client. The project manager assigns the best operators and books the machine to make the early finish certain. Which opportunity response is this?`,
      opts:[`Enhance`, `Share`, `Exploit`, `Accept`],
      a:2,
      why:`Exploiting an opportunity means acting to make sure it happens, here by committing the best people and the machine. Enhance is the near miss. Enhancing raises the probability or impact of an opportunity, but it doesn't make it certain. Sharing gives part of the opportunity to a third party who can help capture it, and accepting takes it if it comes, without acting.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`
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
        `Have the team write out the same list, so that managers notice it`,
        `Pick one thing the team can change, and take the rest to who can`,
        `Put all of the ideas into the sprint, so that none of them get lost`
      ],
      a:2
    },
    {
      q:`A project's lessons learned register is full of entries like "communication was bad" and "plan better next time." Other project managers say they can't use them. What should the project manager do?`,
      opts:[
        `Delete the vague entries and start over`,
        `Rewrite each entry as what happened and what to do`,
        `Add more entries in the same style`,
        `Ask the PMO to summarize the register for others`
      ],
      a:1,
      why:`A lesson is useful only if someone else can act on it: what happened, what it caused, and what to do differently. Rewriting the entries that way turns the register into a real organizational asset. A PMO summary is the near miss. Summaries help people find lessons, but summarizing vague entries gives a vague summary. Starting over loses what was learned, and more of the same adds noise.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A team changed its inspection method, and the defect rate fell by half over two months. Using plan, do, check, act, what should happen next?`,
      opts:[
        `Go back to the old method to confirm the result`,
        `Look for a new problem and start a new cycle`,
        `Keep checking for six more months before deciding`,
        `Make the new method the standard way of working`
      ],
      a:3,
      why:`In plan, do, check, act, the act step makes a change that worked into the new standard, and then the cycle turns to the next improvement. Starting a new cycle is the near miss. That comes next, but skipping the act step leaves the gain unsecured, and teams may drift back. Going back to the old method throws away a proven gain, and six more months of checking delays the benefit.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`An agile team's retrospectives use the same format every sprint. Attendance is falling, and most people say little. What should the facilitator do?`,
      opts:[
        `Vary the format and how the session is run`,
        `Make the retrospectives optional for the team`,
        `Ask the team lead to report improvement ideas`,
        `Hold retrospectives once a quarter instead`
      ],
      a:0,
      why:`Retrospectives lose energy when they become routine. Changing the format and the facilitation, and following through on the actions they produce, brings people back in. Quarterly retrospectives are the near miss. Fewer sessions might feel fresher, but improvement slows when a team reflects only four times a year. Making them optional loses voices, and a lead's report replaces the team's own reflection.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`In the bottling line case, what should the project manager do about the union's question on shift patterns?`,
      opts:[
        `Work with HR and plant leaders on a prompt answer`,
        `Wait to answer the union until the move date is certain`,
        `Let the union negotiate shifts after the move`,
        `Send staff a letter saying nothing will change`
      ],
      a:0,
      why:`Changes to how people work are part of the project's impact on the organization, and unanswered questions feed resistance and rumor. The project manager works with the people who can decide, HR and plant leadership, to give the union a timely answer. Waiting for a certain date is the near miss. Some details may not be settled yet, but months of silence do more damage than a partial answer with dates. Leaving it until after the move ignores the impact, and promising no change may not be true.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`predictive`,
      case:`s2c2`,
      cq:2
    },
    {
      q:`Sales staff will have to log every customer contact in a new CRM system. Their bonuses still reward closing deals quickly, and logging takes time. Early adoption is low. What should the project manager do?`,
      opts:[
        `Add more training sessions on the new CRM system`,
        `Make the CRM fields optional to save staff time`,
        `Work with leaders to align incentives with the process`,
        `Report the low adoption numbers to sales managers each week`
      ],
      a:2,
      why:`People follow what they're rewarded for. When incentives push against a new way of working, the project manager raises it with the leaders who own the incentives, because that's what's blocking adoption. More training is the near miss. It helps if people can't use the system, but here they can, and the reward structure is the problem. Optional fields defeat the purpose, and weekly reports add pressure without changing the cause.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A reorganization will move an agile project's product owner to a different division in a month, and the new division head wants them full time. What should the project manager do?`,
      opts:[
        `Ask the product owner to keep the role part time`,
        `Let the team share the product owner's duties`,
        `Wait to see who the new division assigns`,
        `Plan with the sponsor how the role continues`
      ],
      a:3,
      why:`An organizational change that removes a key role affects the project directly, so the project manager evaluates the impact and works with the sponsor on continuity, such as a successor and a handover period. Asking the product owner to stay on part time is the near miss. It may be part of the handover, but it depends on a division head who wants them full time, and it doesn't solve the long term gap. Sharing the role across the team removes single ownership, and waiting wastes the month.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A chain of shops has moved to new tills. The first month's figures are good, and the sponsor wants to send the support team home. In busy hours, some shops still call for help every day. What should the project manager recommend?`,
      why:`Early results are a good start, and the new way hasn't settled yet. People go back to what they know when it's busy, so that's when you find out if it's stuck. Taking away the old tills doesn't teach anybody to use the new ones.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Send the team home now, since the first month's figures are good`,
        `Cut the support by half in each of the shops, starting tomorrow`,
        `Take the old tills away, so that nobody's tempted to go back`,
        `Keep the support until the shops get through busy days without it`
      ],
      a:3
    },
    {
      q:`A new process is rolling out to 15 sites. The central team can't be at every site, and staff trust their local colleagues more than headquarters. What should the project manager do?`,
      opts:[
        `Send a weekly email from headquarters to all staff`,
        `Set up a network of local change champions`,
        `Visit each site once at the start of the rollout`,
        `Ask each site manager to enforce the new process`
      ],
      a:1,
      why:`People adopt change faster when trusted local colleagues help them through it. A network of champions, prepared and supported by the central team, brings that help to every site. One visit per site is the near miss. It shows commitment, but a single visit can't support people through the weeks when adoption actually happens. Weekly emails come from the source staff trust least, and enforcement gets compliance, not commitment.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A project trained all users on a new system six months before go live, and the go live date has since slipped. Users say they've forgotten most of it. What should the project manager do?`,
      opts:[
        `Repeat the full training now`,
        `Send users the training slides to review`,
        `Rely on the help desk after go live`,
        `Run short refreshers just before go live`
      ],
      a:3,
      why:`Training sticks best close to when people use it. Short refreshers just before go live, with support afterward, rebuild the skills when they'll be used. Repeating the full training now is the near miss. It covers everything, but if go live slips again, people forget it again. Slides alone rarely rebuild skills, and leaning on the help desk floods it on day one.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`In the food bank case, what should the project manager do about the supermarket's announcement?`,
      why:`Twice the food changes what the warehouse and the app have to do, and there's time to plan for it. It might be the best news of the year. Food with nowhere cold to go is a problem, so look before you answer.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`hybrid`,
      case:`s2c5`,
      cq:4,
      opts:[
        `Say no to the offer, since the plan for the warehouse is fixed`,
        `Say yes to it now, and find room for the food once it arrives`,
        `Work out what it does to space, vans and the app before March`,
        `Wait until March, to see if the chain really does what it says`
      ],
      a:2
    },
    {
      q:`Usage data shows that customers of an online banking product are moving to phones much faster than expected, while the backlog is mostly desktop features. What should the project manager do?`,
      opts:[
        `Finish the desktop features as planned first`,
        `Help the product owner reorder the backlog`,
        `Start a separate mobile project next year`,
        `Ask customers to keep using the desktop site`
      ],
      a:1,
      why:`Outside changes in customer behavior should flow into backlog priorities. Helping the product owner act on the data puts the team's effort where customers are going. A separate mobile project next year is the near miss. It may be part of a long term answer, but it ignores what the team can do now. Finishing desktop features first keeps building for a shrinking audience, and asking customers to change isn't an answer.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A government announces sanctions on the country where one of the project's component suppliers is based. Payments to companies there may soon be barred. What should the project manager do first?`,
      opts:[
        `Assess the impact with legal and procurement`,
        `Pay the supplier in full before the sanctions start`,
        `Keep ordering until the supplier stops shipping`,
        `Ask the supplier to ship through another country`
      ],
      a:0,
      why:`Geopolitical changes like sanctions can make a supplier legally unusable. The first step is to understand what the sanctions cover and how they affect the project, with legal and procurement, and then recommend options such as another source. Paying in full now is the near miss. It may look like protecting the supply, but the payment itself may be barred, or wasted if the parts can't be delivered. Carrying on ignores the risk, and routing through another country may break the law.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`hybrid`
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
      q:`Over the past five years, a region has seen more days of flooding each year. A two-year road project's schedule assumes the historical average of six flood days a year. What should the project manager do?`,
      opts:[
        `Update the schedule and risk assumptions to the trend`,
        `Keep the historical average from the records`,
        `Add a few days of float without telling anyone`,
        `Plan for floods only after the first one happens`
      ],
      a:0,
      why:`The external environment is changing, and the project's assumptions should reflect the recent trend, not an older average, through the risk register and the schedule. Keeping the historical average is the near miss. It's documented, but it's out of date when recent data clearly shows more flood days. Hidden float isn't transparent, and waiting for the first flood turns a risk into an issue.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`predictive`
    }
  ]
}
);})();
