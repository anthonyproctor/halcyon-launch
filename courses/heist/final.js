// Final assessment, 100 questions. Two Minutes Dead (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. The questions came from No Cure, No Pay's bank (2026-12-29)
// with ids of their own. They're neutral on purpose: nothing here names this book's people or gives away its story (tests/heist_exams.test.mjs).
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.heist=D.heist||{};(C.final=C.final||[]).push(
{
  part:`HFP People`,
  questions:[
    {
      q:`The vision for a hybrid delivery project says it'll be "the fastest and the cheapest in the city." Every week the team argues about which of the two to protect. What should the project manager do?`,
      why:`The team can't settle a choice that the vision leaves open. Once they know which one gives way, they can decide small things by themselves. Two measures would only show, every week, that the two are still fighting.`,
      task:`P1`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Keep both in the vision, and report on a measure for each of them`,
        `Let each of the workstreams choose the one that suits its own work`,
        `Take both of them out, and write a vision that nobody will argue with`,
        `Ask the sponsor which one wins when the project can't have both`
      ],
      a:3
    },
    {
      q:`An agile team can recite its product vision. Each sprint goal, though, is a list of ticket numbers, and the last three reviews have left the stakeholders puzzled. What should the project manager suggest?`,
      why:`A sprint goal is the link between the vision and this sprint's work, and a list of tickets doesn't link to anything. Voting on tickets sorts the list and leaves the puzzle where it was.`,
      task:`P1`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Have the team vote on which tickets in the list matter most each time`,
        `Read the vision out at the start of every review, before the demo starts`,
        `Write each goal as something that a user will notice or be able to do`,
        `Send the stakeholders the ticket list a day before each of the reviews`
      ],
      a:2
    },
    {
      q:`A town hall is being rebuilt so that wheelchair users can reach every floor. The sponsor has started telling the team that the point of it is to win a design award. What should the project manager do first?`,
      why:`A new purpose changes what gets protected when money's short, so find out if it's real. The charter does still stand today. But if the team hears one thing from you and another from the sponsor, it'll follow the sponsor.`,
      task:`P1`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Tell the team to work to the charter, and pay the talk of awards no notice`,
        `Ask the sponsor if the purpose has changed, and show what that would alter`,
        `Add the award to the list of goals, and rank it with all of the others`,
        `Ask the architect what the building would need in order to win the award`
      ],
      a:1
    },
    {
      q:`An agile team is about to write a vision for a new product. Which two things does it need to settle first?`,
      why:`A vision is about people and the change they'll see. Tools, hard features and the number of sprints all come after it, and each of them is easier to decide once the vision's clear.`,
      task:`P1`,
      domain:`People`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `What will be different for those people if the product works`,
        `How many sprints the sponsor is willing to pay for this year`,
        `Who the product is meant to help, and what's hard for them now`,
        `Which tool the team is going to use for its product backlog`,
        `Which of the features will be the hardest ones to build`
      ],
      a:[0, 2]
    },
    {
      q:`A site engineer says that the project manager always takes the other crew's side. The project manager doesn't think so. What should they do?`,
      why:`The project manager's one of the two sides here, so they can't also be the referee. Listen to examples before explaining anything. Good reasons, given too early, sound like proof that nobody's listening.`,
      task:`P2`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Ask for examples, and have somebody neutral join the talk about it`,
        `Explain the reason for each of the decisions that upset the engineer`,
        `Give the engineer's crew the next few choices, and even things up`,
        `Ask the other crew if they've noticed any favorites on the site`
      ],
      a:0
    },
    {
      q:`Two developers settle their design arguments quickly. The project manager notices that the same one has given way in each of the last five. What should the project manager do?`,
      why:`Quick peace isn't always agreement. If one person has stopped pushing, the team's losing half of its ideas, and it may lose the person too. Leaving it looks respectful, and it teaches the quiet one that nobody saw.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Raise the pattern with the two of them, and ask what got lost`,
        `Leave it alone, and step in if one of them asks you for help`,
        `Take the quiet one's side the next time that they disagree`,
        `Have the rest of the team decide on all of their designs`
      ],
      a:0
    },
    {
      q:`Match each conflict to what would do the most to settle it.`,
      why:`Look for the cause before you pick the cure. A requirement read two ways is unclear scope, a shared crane is a scarce resource, and feeling talked down to is about behavior. More money wouldn't touch any of them.`,
      task:`P2`,
      domain:`People`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `Two leads read the same requirement in different ways`,
        `Two crews keep turning up to use the same crane`,
        `A designer feels talked down to in every meeting`
      ],
      right:[
        `One booking calendar that both can see`,
        `A clear definition that both have agreed`,
        `A private talk about how people are spoken to`,
        `A bigger budget for the next phase`
      ],
      a:[1, 0, 2]
    },
    {
      q:`On a hybrid project, the client's lead signs off a fixed building plan, and the designer works in sprints. In a chat channel with 40 people in it, the two of them are trading sharper and sharper messages about a layout. What should the project manager do first?`,
      why:`Get it out of the crowd and into a conversation, where people hear each other's voices. A fair summary would help on another day. In front of 38 other people, it's one more thing to be right about.`,
      task:`P2`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Post a summary in the channel of what each side has said until now`,
        `Delete the sharpest messages, and remind everybody to be polite`,
        `Wait for them to finish, then thank them both for being so open`,
        `Ask the two of them onto a call now, and join it to keep it on track`
      ],
      a:3
    },
    {
      q:`Two architects on an agile team argue hard about every design, enjoy it, and go to lunch together afterward. The designs get better each time. A manager who sat in once asks for it to be stopped. What should the project manager do?`,
      why:`Disagreeing about the work can be healthy, and this has all the signs of it. Agreeing in private would please the manager, and the rest of the team would lose the part that they learn from.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Have the two agree in private, and bring one design to the meeting`,
        `Put a limit of five minutes on every design debate from now on`,
        `Let the debates go on, and show the manager the designs they lead to`,
        `Split the two up, and have each of them design alone for a while`
      ],
      a:2
    },
    {
      q:`Which two signs best show that an agile team is learning to manage itself?`,
      why:`A team that manages itself takes work, makes choices and changes how it works. Waiting for the lead, asking each time and following a handed out list all mean that somebody else is still doing the managing.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `The team changes one of its own rules after a look back at it`,
        `The team brings each of its choices to the manager to approve`,
        `Members finish their tasks in the order they were handed out`,
        `Members wait for the lead to speak first in every meeting`,
        `Members pick up the next piece of work without being told to`
      ],
      a:[0, 4]
    },
    {
      q:`A project manager hands a site survey over to a capable surveyor. The first draft has one small mistake in it. What should the project manager do?`,
      why:`If you've handed the work over, hand over the fixing as well. Correcting it for him is quicker today, and he'll learn that somebody else will catch things. Checking every page takes the job back again.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Correct it this once, and tell him afterward what was changed`,
        `Point the mistake out to him, and let him put it right himself`,
        `Ask to see every page of the next survey before he sends it out`,
        `Have a second surveyor go over all of his work from now on`
      ],
      a:1
    },
    {
      q:`A director wants to give a large bonus to one analyst for a launch that six people worked on together, three of them in an agile team and three on the building contract. The analyst looks uncomfortable. What should the project manager do?`,
      why:`The director is acting on half a picture, so fill in the rest. Rewarding one person for shared work tells five others what their part was worth. Thanks in a meeting won't cover that.`,
      task:`P3`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Accept it on the analyst's behalf, and thank the other five in a meeting`,
        `Ask the analyst to split the money with the rest of the team in private`,
        `Tell the director how the work was shared, and suggest rewarding all six`,
        `Say nothing, since the choice of who gets a bonus is up to the director`
      ],
      a:2
    },
    {
      q:`A key planner on a predictive project tells the project manager that her father is seriously ill. She's worried about letting the team down. What should the project manager do?`,
      why:`Start with the person, and ask, because people need different things. Then make the plan fit. Telling the team shares news that belongs to her. Checking her work without saying why will feel like a lack of trust.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Ask her which she'd choose, a long break or staying full time`,
        `Ask what would help her most, and move her work around it`,
        `Tell the team about her father, and ask them all to be kind`,
        `Say nothing more, and check her work closely for a few weeks`
      ],
      a:1
    },
    {
      q:`A project manager takes over a building site. A list of 20 team rules hangs in the site trailer, and nobody follows them or knows who wrote them. What should the project manager do?`,
      why:`People keep to rules that they had a hand in. Some of the 20 are probably good, and the crew will know which. A shorter list that somebody else wrote is still somebody else's list.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Go through them with the crew, and keep the ones they'll stand by`,
        `Read them out on Monday, and say that they'll be applied from now on`,
        `Take the list down, and see if anybody notices that it's gone`,
        `Write a shorter list, and ask each member of the crew to sign it`
      ],
      a:0
    },
    {
      q:`A group of parents can't change the plan for a new school wing, but they come to every open meeting and ask good questions. Which mark shows where they belong?`,
      why:`They've got a lot of interest and no power over the plan. That box is keep informed: regular news, and somewhere to ask. Look again now and then, because a group that gets organized can gain power quickly.`,
      task:`P4`,
      domain:`People`,
      approach:`predictive`,
      kind:`point`,
      chart:`<prop type="chart" kind="grid" title="Power and interest" names="no" say="An empty grid of four boxes. Power runs up from low to high, and interest runs to the right from low to high."></prop>`,
      spots:[
        {x:31, y:25, say:`High power, low interest`},
        {x:75, y:25, say:`High power, high interest`},
        {x:31, y:69, say:`Low power, low interest`},
        {x:75, y:69, say:`Low power, high interest`}
      ],
      a:3
    },
    {
      q:`The engagement matrix marks a department head as supportive. He agrees with everything in meetings, and his staff miss every sprint review and every stage gate. What should the project manager do?`,
      why:`What people do tells you more than what they say in a meeting. There may be a simple reason, such as too few staff, so ask. Reminders treat it as forgetting. Going to his boss first would cost you the support that you do have.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Leave him as supportive, and send his staff earlier reminders`,
        `Mark him as resistant, and tell his boss which of the reviews were late`,
        `Stop asking his department for reviews, and work around them`,
        `Go by what his department does, and ask him what's in the way`
      ],
      a:3
    },
    {
      q:`Twelve users of an agile product write in every week with requests. Another 900 use it every day, and nobody hears from them. What should the project manager suggest to the product owner?`,
      why:`The people who write in are helpful, and they might not be typical. You need to see what the rest do before you rank anything. A vote on somebody else's ideas won't tell you what the 900 would have asked for.`,
      task:`P4`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Put the twelve's requests first, and thank them for taking the trouble`,
        `Send the 900 a list of the twelve's requests, and ask them to vote on it`,
        `Limit each of the users to one request a month, and rank what comes in`,
        `Watch some of the 900 at work before any of the requests are ranked`
      ],
      a:3
    },
    {
      q:`A project promised its neighbors no noise after 6:00 in the evening. On Thursday, a concrete pour that can't be stopped will run until 10:00. What should the project manager do?`,
      why:`They were given a promise, so they should hear about the break before it happens. Asking who it hurts gives you time to help, with a hotel room for a night worker, say. An apology on Friday is polite, and it's too late to be any use.`,
      task:`P4`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Tell them today, and ask which of them would find it the hardest`,
        `Go ahead, and put an apology through each door on Friday`,
        `Move the pour to a Saturday, without saying anything about it`,
        `Tell the council, and let it decide what the neighbors hear`
      ],
      a:0
    },
    {
      q:`Four people on a hybrid project each send the sponsor's deputy their own updates. The deputy has begun to reply to none of them. What should the project manager do?`,
      why:`Silence can mean too much, as well as too little. Ask the deputy what's useful, and give them one person to hear it from. Checking with each other would tidy it from your side and still guess at what the deputy wants.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Ask the four to check with each other before any of them writes again`,
        `Send the deputy a fifth message, which pulls the other four together`,
        `Agree with the deputy who'll be the one contact, and what they'll send`,
        `Assume that the deputy is happy, and wait for a complaint to come back`
      ],
      a:2
    },
    {
      q:`An agile team's new checkout goes to one shop on Tuesday. The shop's manager thinks it's a quiet trial. Head office thinks it's the launch, and has invited the press. What should the project manager do first?`,
      why:`They're expecting two different days, so put them in the same conversation. Keeping the press away might be how it ends up. If you decide that by yourself, head office still thinks it's been promised a launch.`,
      task:`P5`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Ask head office to keep the press away until the shop says it's ready`,
        `Get the two of them to agree what Tuesday is for and who'll be there`,
        `Warn the shop's manager about the press, and ask what help would be useful`,
        `Ask the team to get the checkout to launch quality before Tuesday`
      ],
      a:1
    },
    {
      q:`A new project manager brings her mentor a problem every Friday, and goes away with an answer. It's the same kind of problem each time. What should the mentor do this Friday?`,
      why:`Mentoring is meant to leave her able to do it. Questions make her do the thinking while there's still somebody there to catch her. Showing her again gives a fifth good answer, and she'll be back next Friday.`,
      task:`P5`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Show her how it's done, and have her copy it the next time`,
        `Give her a book on the subject, and set a date to discuss it`,
        `Tell her that it's time she worked these things out alone`,
        `Ask her what she's thought of so far, and which she'd try`
      ],
      a:3
    },
    {
      q:`Operations expects all 200 of its staff to be trained on a new system that's being built in sprints. The approved budget pays for 40. The first course is in a month. What should the project manager do?`,
      why:`Somebody has to choose, and they can't until they see the same facts. Having 40 people teach the rest might turn out to be the answer. If operations hears about it from the training schedule, it'll look like a broken promise.`,
      task:`P5`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Train the 40, and count on them to pass on what they learn to all the others`,
        `Show both sides the gap, with what each number of people would cost`,
        `Tell operations that the plan has been approved, so it'll have to be 40`,
        `Book rooms for all 200, and ask the sponsor for the money after the first one`
      ],
      a:1
    },
    {
      q:`Two people at a client keep giving a hybrid project team opposite instructions. Which two steps should the project manager take?`,
      why:`The client has to settle who decides, since the team can't. Written notes mean that a clash shows up the same day. Choosing between the two people yourself puts the project in the middle of the client's argument.`,
      task:`P6`,
      domain:`People`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Send a short note after each talk, saying what was agreed`,
        `Go with whichever of the two people gave the last instruction`,
        `Work with the one who's easier to reach, and leave the other`,
        `Ask the client to name the one person who speaks for it`,
        `Do what suits the team best, and explain the choice later on`
      ],
      a:[0, 3]
    },
    {
      q:`A building project is two weeks ahead of its plan. The client complains, for the third time, that the site looks a mess. What should the project manager do?`,
      why:`Being ahead matters to the plan, and tidy matters to this client. Turn the complaint into something you can both see, then keep to it. Clearing up only for visits works until the day the client drops in.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Agree with the client what tidy means, and check it every Friday`,
        `Point out how far ahead the work is, and what that's worth to them`,
        `Tell the client that a building site is bound to look untidy`,
        `Have the crew clear up on the days when the client is coming`
      ],
      a:0
    },
    {
      q:`A project manager has now missed the same small promise to a client twice. The work can be done by the 14th if nothing goes wrong. What should they tell the client?`,
      why:`Trust comes back when the client can see why the third time will be different, and gets news on the way. A date that's far away is safe for you. To the client, it says that you don't believe it yourself.`,
      task:`P6`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Give a date in the next month, and make sure that it isn't missed again`,
        `Promise the 14th, and say that the team is going to try harder this time`,
        `Own both misses, say what's been changed, and set a check before the 14th`,
        `Send a gift by way of an apology, and give the date when it's certain`
      ],
      a:2
    },
    {
      q:`A client is very pleased with a new kitchen. As the crew packs up, she asks the project manager to have them paint the hallway as well, "since you're all here." It isn't in the contract. What should the project manager do?`,
      why:`She's happy, and she's asked for something new. Keep the goodwill and use the process: price it, get it agreed, then paint. Doing it for nothing spends money that somebody else approved for something else.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Say you'd be glad to look at it, and price it as a change`,
        `Do it for nothing, and put it down to keeping a good client`,
        `Say no, and point to the page where the scope was signed`,
        `Ask the crew to do it in their own time over the weekend`
      ],
      a:0
    },
    {
      q:`An expert is leaving a hybrid project, and there's time to write a guide. Which two of the things she knows are the least likely to come across in writing?`,
      why:`Those two are tacit knowledge, and people pick them up by being there. Settings, lists and steps are explicit, so a guide holds them well. Spend her last weeks working beside somebody.`,
      task:`P7`,
      domain:`People`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Sensing that a customer is about to change their mind`,
        `The order of the steps for shutting the whole plant down`,
        `Telling from the sound that a pump is about to fail`,
        `The settings for the first time the pump is switched on`,
        `The names of the customers, with their phone numbers`
      ],
      a:[0, 2]
    },
    {
      q:`Two agile teams have each spent a month talking to the same group of customers. Neither knew about the other. What should the project manager do?`,
      why:`What's been learned should be easy to find and shared by people who used it. One talk brings out what isn't in the notes. Sending it all to the project manager makes one more place where nobody will look.`,
      task:`P7`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Let each team keep its own findings, and compare them at the end`,
        `Stop one team's work until the other one has finished talking`,
        `Put the findings where both teams look, and talk them over once`,
        `Have both teams send all of their notes to the project manager`
      ],
      a:2
    },
    {
      q:`On a hybrid project, the only database expert has answered the same question for six different people this month. What should the project manager do?`,
      why:`If six people have asked, a seventh will. Write it once, in the place where people go when they're stuck. An hour a day is kind, and it keeps all of the knowledge in one head, with a line outside.`,
      task:`P7`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Have the expert set aside an hour every day for people's questions`,
        `Ask the six people to write down the answers that they were given`,
        `Hire a second expert, and give each one half of the questions`,
        `Have the answer put where the next person will look, and tell them all`
      ],
      a:3
    },
    {
      q:`A weekly meeting on an agile project has 14 people in it, to make decisions that involve three of them. People have started doing email under the table. What should the project manager do?`,
      why:`The three need to talk and the eleven need to know, and those are two different jobs. A short note looks after the eleven. Keeping everybody in takes eleven people away from their work each week, and teaches them not to listen.`,
      task:`P8`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Keep all fourteen in it, and ask them to put their phones away`,
        `Meet with the three, and send the other eleven the decisions`,
        `Drop the meeting, and make those decisions without the three`,
        `Hold it twice a week instead, with seven people at each one`
      ],
      a:1
    },
    {
      q:`A stakeholder looks at an agile team's burndown chart, sees that it's flat for the first three days, and tells the sponsor that the team is slow to start. The team was working on five stories at once. What should the project manager do?`,
      why:`The line only drops when a story's finished. Explain that, and be honest about it: five stories at once is why it's flat, and that's worth fixing. A chart of hours would defend the team and teach the stakeholder to count the wrong thing.`,
      task:`P8`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Send them a chart of the hours the team worked, and what each day went on`,
        `Show them what the chart counts, and what the flat days say about the work`,
        `Ask the team to split its stories up, so the line comes down every day`,
        `Stop showing the chart outside the team, and send a short note in its place`
      ],
      a:1
    },
    {
      q:`A status report is about to go to 60 people on a hybrid project. The project manager notices that it includes a supplier's private price. What should they do?`,
      why:`Not everybody on a list needs everything. The 60 people need the status, and two or three need the price. A line about privacy still puts it in 60 inboxes. Holding the report back means nobody learns anything.`,
      task:`P8`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Send it as it is, and ask people to keep what's in it private`,
        `Ask the supplier how it would feel about 60 people seeing the price`,
        `Hold the whole report back until the contract has been completed`,
        `Take the price out, and share it only with those who need to have it`
      ],
      a:3
    },
    {
      q:`A list of the five plants that will close goes out to all staff at noon. One of the five managers has worked beside the project team for a year, and doesn't know yet. What should the project manager do?`,
      why:`Some news needs a person in the room, because there'll be questions and it'll hurt. An early email is better than noon. It still leaves him alone with it. It isn't your news to give out early, so agree with the sponsor on who tells him, and give him the reasons.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Send him the list an hour early, with a kind note at the top`,
        `Let it reach him with everybody else, and call him in the afternoon`,
        `Agree with the sponsor that he's told in person before noon`,
        `Ask one of his friends on the team to have a word with him`
      ],
      a:2
    }
  ]
},
{
  part:`HFR Process`,
  questions:[
    {
      q:`A hybrid project has a detailed plan for a building and a release plan for its software. Which two facts show that the plans need to be brought together?`,
      why:`Look for places where one plan breaks the other. A clash of dates and a person booked twice are both that. Planning at different speeds, changing the backlog and having two owners are all normal on a hybrid project.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Two different people look after the two plans from day to day`,
        `The order of the software backlog has changed since the last review`,
        `The building's test date comes before the software will be ready`,
        `The building is planned by the month, and the software by sprint`,
        `Both of the plans count on the same electrician in the same week`
      ],
      a:[2, 4]
    },
    {
      q:`A sponsor wants the plan for a new depot signed this week. The ground survey, which could change the foundations, is due in three weeks. What should the project manager do?`,
      why:`Most of the plan can be settled today. Mark the part that can't, say what it's waiting for, and set the day that it'll be firm. Waiting gives you a neater plan and costs three weeks. Assuming ordinary ground hides the doubt from the person who's signing.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Ask to sign in three weeks, when each of the figures will be known`,
        `Plan the ground work as a range, with a date for making it firm`,
        `Plan for ordinary ground, and raise a change if it turns out badly`,
        `Plan for the very worst ground, and give back whatever isn't used`
      ],
      a:1
    },
    {
      q:`An agile team's release plan lists every feature. It doesn't mention that 80 clerks have to be trained and new scanners have to be bought before anybody can use them. What should the project manager do?`,
      why:`A release is ready when people can use it, so its plan has to hold everything that takes. The other departments may well do the work. But if nobody can see it beside the features, nobody will notice when it's late.`,
      task:`R1`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Leave both to the departments that do them, and ask for news each week`,
        `Write a second plan for them, and keep it apart from the team's own one`,
        `Add the training and the scanners to the plan, with owners and dates`,
        `Bring them up at the review, once the features have all been finished`
      ],
      a:2
    },
    {
      q:`While planning a shopping street, a project manager reads the lessons from three past projects. In all three, the city's permits took six weeks longer than planned. What should the project manager do?`,
      why:`Three out of three is good evidence, so put it in the plan with its source. Padding every task hides the one delay that's likely. Telling the team and leaving the date alone means you knew and did nothing.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Keep the shorter time in the plan, and ask the city to hurry up`,
        `Add six weeks to every task, so that any delay will be covered`,
        `Tell the team about it, and see how long the permits take this time`,
        `Plan for the longer permit time, and say where the figure's from`
      ],
      a:3
    },
    {
      q:`On a hybrid project, the builder reports progress in percent and the software team reports it in story points. The sponsor can't tell how the whole project is doing. What should the project manager do?`,
      why:`Finished pieces mean the same thing to everybody, and milestones are where the two kinds of work meet. Turning points into percent looks tidy. It adds up two numbers that were never measuring the same thing.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Report both against shared milestones, by which pieces are really finished`,
        `Turn the story points into percent, and put them in the builder's table`,
        `Ask the software team to stop using points and report its hours worked`,
        `Send the sponsor both of the reports, with a page on how to read each one`
      ],
      a:0
    },
    {
      q:`A work breakdown structure for a new clinic is laid out by department. Fitting the X-ray room shows up under three of them. What should the project manager do?`,
      why:`If work's in three places it'll be paid for three times, or everybody will think that somebody else has it. Laying it out by deliverable means each piece has one home. A note would patch this room and leave the next one waiting to be found.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Keep it, and add a note about which of the departments will do it`,
        `Lay it out again by what gets delivered, with each piece in once`,
        `Keep the copy that has the lowest estimate, and delete the others`,
        `Split the cost of the room between the three departments evenly`
      ],
      a:1
    },
    {
      q:`A project manager is finding out what a shop needs from a new stock system. Which two questions are the most likely to bring out the real need?`,
      why:`Those two get people talking about their work and what hurts. The others already assume a light, an app or a report. The shop will pick one, and nobody will find out if it was needed.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `"What goes wrong if you hear about it a day too late?"`,
        `"Should we build this as an app or as a web page for you?"`,
        `"Do you want the stock report every day or every week?"`,
        `"What do you do at the moment when something runs out?"`,
        `"Would you like the warning light to be red or orange?"`
      ],
      a:[0, 3]
    },
    {
      q:`In March, an approved change took a second elevator out of a hotel's scope. In June, the drawings still show its shaft. What should the project manager do?`,
      why:`If the drawings were missed, other things probably were too: the wiring, the order, the test plan. Follow the requirement through to all of them. Fixing the drawing puts right the one that you happened to see.`,
      task:`R2`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Trace everything that came from that requirement, and update it all`,
        `Ask the architect to take the elevator shaft out of the drawings`,
        `Leave the shaft in, and use it if the hotel changes its mind later on`,
        `Raise a new change request to take the elevator out a second time`
      ],
      a:0
    },
    {
      q:`An agile team has built the app for a new line of machines, on a fixed price contract. The app has to work without a signal, and that's written in its acceptance criteria. It doesn't. The customer's sponsor says, "Every one of our plants has a signal now, so we don't need that part. I'll sign." What should the project manager do?`,
      why:`The need has gone, so finishing that part would spend money on something nobody wants. The agreed list still says it's required, though, and six months from now somebody will read that line and find it wasn't met. Change the list first, and then the signature matches it. Taking the signature today is quick, and it leaves two records that don't agree. If the customer did still want it, it'd be agreed work, and you'd finish it.`,
      task:`R2`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Take the signature now, and thank the customer for being so relaxed`,
        `Refuse the signature, and finish the part that works with no signal`,
        `Have that line taken out through a formal change, and then get it signed`,
        `Take the signature, and fix the missing part without mentioning it`
      ],
      a:2
    },
    {
      q:`A project is fitting out a warehouse to a fixed plan and building its software in sprints. It'll save $20,000 a month once it's live at month 12. For an extra $30,000, the part that brings in half of the saving could go live at month 6. Is that worth doing?`,
      why:`Half of the saving is $10,000 a month, and six months of that is $60,000. Take off the extra $30,000 and it's $30,000 better off. $60,000 leaves out what it cost to get there early.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Yes, since by month 12 it's $60,000 better off`,
        `No, since it adds $30,000 to the project's cost`,
        `No, since only half of the saving comes early`,
        `Yes, since by month 12 it's $30,000 better off`
      ],
      a:3
    },
    {
      q:`A predictive project will cut a factory's water bill. Which two things does its benefits management plan need?`,
      why:`A benefit needs somebody to own it, and a starting point to measure from. Without the old figure, nobody can prove that anything was saved. Prices and meetings are about doing the project.`,
      task:`R3`,
      domain:`Process`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `What the project team thought of the project when it finished`,
        `How often the project team will meet while the work's going on`,
        `Which of the contractors gave the lowest price for the work`,
        `Who'll measure the saving after the project has closed`,
        `How much water the factory used before anything changed`
      ],
      a:[3, 4]
    },
    {
      q:`A product owner can fit one of two features into the next release. One would please most of the users. The other would only be used by a few, but those few bring in most of the money. What should the project manager suggest?`,
      why:`Either could be right, and it depends on whether this release is there to grow the user base or the income. Settle that first and the choice is easy to explain. Half of each is two things that nobody can use.`,
      task:`R3`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Build the first one now, with the second held for a later release`,
        `Build the second one, and tell the other users when theirs will come`,
        `Build half of each one, so that both groups will get something`,
        `Settle the aim of the release first, then rank both features against that`
      ],
      a:3
    },
    {
      q:`A hotel is adding a wing to a fixed plan, with a booking app that's being built in sprints. Its managers have marked all 30 of the app's features as must haves for opening day. The team can finish about 18 by then. What should the project manager do?`,
      opts:[
        `Build the 18 that are quickest, and tell the managers about it afterward`,
        `Lengthen the sprints, so that all 30 of them can be ready for the opening`,
        `Go back over the list, and ask which ones they'd put off the opening for`,
        `Have the managers score each feature out of ten, and add up the scores`
      ],
      a:2,
      why:`If everything's a must have, nothing has been put in order. Asking if they'd really put off the opening for it sorts the musts from the things that can come later. Scores are the near miss. People who marked all 30 as must haves are likely to give all 30 a nine. The quickest 18 might leave out the one that guests can't do without.`,
      task:`R3`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A project manager looks through next quarter's resource calendar for a hybrid project. Which two entries need action now?`,
      why:`Each of those is one person who's needed and won't be there, and there's still time to train, hire or move the work. The others are spare or steady, and nothing's waiting on them.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `The one trained crane driver is on leave in the month of the lifts`,
        `One of the crews is due to finish its first job two days early`,
        `There are four more laptops on the list than there are people`,
        `The test room is booked by the same team on every Friday in May`,
        `The only welder is booked on two jobs in the second week of May`
      ],
      a:[0, 4]
    },
    {
      q:`Three hired testers are booked to a fixed plan, and start in week 5. An agile team's app is ready, but the machine it runs on, which is the part they're meant to test, has slipped to week 8. What should the project manager do?`,
      why:`People are booked to match the work, so when the work moves, try to move the booking. If some of the days can't move, writing test scripts is worth paying for. "Helping out" for three weeks mostly means three people looking for a chair.`,
      task:`R4`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Ask the agency to move them, and plan real work for any days that can't move`,
        `Bring them in as booked, and let them help out wherever they can`,
        `Cancel the three of them, and hire again once the part is ready`,
        `Have them test the part in week 5, in whatever state it's in by then`
      ],
      a:0
    },
    {
      q:`A new developer joins an agile team of six at the start of a sprint. A manager says that the team can now take on a sixth more work. What should the project manager say?`,
      why:`Somebody has to show the new person around, and that comes out of the team's own time. It pays back later. Giving them small stories to start with is a good idea, and somebody still has to help with those.`,
      task:`R4`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Plan the extra sixth, and see at the review if the team has managed it`,
        `Plan a little less for a sprint or two, while the team brings them up to speed`,
        `Keep to the same plan, and have the new developer watch until it's over`,
        `Give the new developer the small stories, and leave the others as they are`
      ],
      a:1
    },
    {
      q:`A project needs 400 handmade tiles for a hotel lobby. They take twelve weeks to arrive, and the maker is about to stop making them. What should the project manager do?`,
      why:`After this order there won't be another chance, so count breakages in the laying and repairs in the years after. Keeping the mold sounds clever. A mold's no help once nobody is making tiles with it. Changing the tile changes what the hotel agreed to, and there's no need for that while these can still be bought.`,
      task:`R4`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Count the likely breakages, now and later, and order them all together`,
        `Order the 400, and ask the maker to keep the mold for a year just in case`,
        `Order the 400 now, and a few more if any of them crack while they're laid`,
        `Change to a tile that will still be on sale in a few years' time`
      ],
      a:0
    },
    {
      q:`A buyer needs a well drilled. Nobody can say how deep it'll have to go, and the buyer wants the driller to have a reason to keep the cost down. Which agreement fits best?`,
      why:`The depth's a real unknown, so a fixed price would be a guess with a lot of padding. An incentive fee gives the driller a share of what's saved. A fixed fee pays the same whether the money's spent well or badly, and a percentage pays more for spending more.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Cost plus fixed fee, with the driller's profit agreed before the start`,
        `Firm fixed price, with the whole of the cost agreed before the start`,
        `Cost plus incentive fee, with a target cost that both sides believe`,
        `Cost plus a percentage of the costs, so that the driller's fee is fair`
      ],
      a:2
    },
    {
      q:`A vendor builds an app in sprints. The contract says that the code is handed over at the end of each one. The demos have all been good, and after five sprints no code has arrived. What should the buyer's project manager do?`,
      why:`A demo shows that the app runs on the vendor's machine. The buyer paid for code it can hold, so ask for it now, under the clause that promises it. Stopping all payment without going through the contract could put the buyer in the wrong.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Wait until the final sprint, and ask for all of the code together`,
        `Point to the clause in writing, and ask for all five sprints' code`,
        `Hold back all payment until the vendor becomes easier to work with`,
        `Have the team copy the screens, and build its own code behind them`
      ],
      a:1
    },
    {
      q:`A supplier turns up three weeks early with a load of windows. They're the right ones. The site has nowhere dry to put them, and the driver wants a signature. What should the project manager do first?`,
      why:`Signing could make the windows yours to look after, and start the clock on paying for them. The contract might allow early delivery, or might not. Taking money off a bill for storage, when nobody's agreed to it, starts a dispute that you didn't need.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Sign for them, and find somewhere on the site to cover them over`,
        `Send them all away, and ask the supplier to pay for the second trip`,
        `Sign for them, and add the cost of storage to the next bill you pay`,
        `Check what the contract says about early delivery before signing`
      ],
      a:3
    },
    {
      q:`A vendor's contract names the two senior developers who'll do the work. After three good sprints, the vendor replaces both with people whom nobody has met. What should the buyer's project manager do?`,
      why:`The buyer chose those people and has a clause to prove it, so use it now. Someone may have left for a good reason, and then what matters is that the new pair are as good. Waiting for the velocity to drop accepts the swap without saying so.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Raise the clause that names them, and agree on how to judge the new pair`,
        `Give the new pair a sprint or two, and see what happens to the velocity`,
        `Refuse to work with the new pair until the first two have been put back`,
        `Interview the new pair, and tell the vendor which one of them can stay`
      ],
      a:0
    },
    {
      q:`A bus depot is four months into a build that's planned to take six. Which marked point shows the budget at completion?`,
      why:`When all of the work has been planned in, planned value has reached the whole budget, and here that's $420,000 at month 6. Actual cost at month 4 is what's been spent so far. It says nothing about the total.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      kind:`point`,
      chart:`<prop type="chart" kind="evm" title="A new bus depot, $ thousands, months 1 to 6" pv="50,120,200,290,370,420" ev="45,100,170,240" ac="55,130,225,330" say="An S curve in thousands of dollars. Planned value climbs from 50 in month 1, through 290 in month 4, to 420 in month 6. Earned value stops at month 4, at 240. Actual cost stops at month 4, at 330."></prop>`,
      spots:[
        {x:41.3, y:57.1, say:`Earned value at month 3`},
        {x:58.7, y:28.6, say:`Actual cost at month 4`},
        {x:76, y:21.4, say:`Planned value at month 5`},
        {x:93.3, y:12.5, say:`Planned value at month 6`}
      ],
      a:3
    },
    {
      q:`A project has a budget of $300,000. It's spent $120,000 so far, and its earned value is $100,000. The team has gone back over all of the work that's left and now estimates it at $230,000. What is the estimate at completion?`,
      why:`When there's a new estimate for the rest, add it to what's been spent: $120,000 plus $230,000. $360,000 comes from dividing the budget by the CPI, and $320,000 from assuming that the rest goes to the old plan. The team's just told you that it won't.`,
      task:`R6`,
      domain:`Process`,
      approach:`predictive`,
      opts:[`$320,000`, `$350,000`, `$360,000`, `$330,000`],
      a:1
    },
    {
      q:`A hybrid project kept $40,000 of contingency for a risk that a supplier might fail. The supplier has now delivered everything. What should happen to the money?`,
      why:`That money was kept for one risk, and the risk is over. Release it openly, so whoever controls the budget can decide where it does the most good. Another risk may deserve some of it, and that needs its own estimate.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Spend it on extra features, and tell the sponsor what it bought`,
        `Keep it where it is, and mention it if somebody asks`,
        `Move it to another risk that the team is worried about`,
        `Release it, by the route in the financial management plan`
      ],
      a:3
    },
    {
      q:`Halfway through the year, a hybrid project has spent $60,000 less than it planned. The sponsor is delighted. What should the project manager do first?`,
      why:`Spending less can mean a saving, a late bill, or two unfilled jobs and work that nobody's doing. You need to know which before you do anything. Giving the money back too soon means asking for it again in the fall.`,
      task:`R6`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Offer the money back, and let another project make use of it`,
        `Report the saving, and thank the team for being so careful with it`,
        `Find out if the work that the money was meant for has been done`,
        `Move the money into the second half, in case costs go up later on`
      ],
      a:2
    },
    {
      q:`Every part from one workshop has passed its inspection for six weeks. The project manager learns that the person who makes the parts is the one who inspects them. What should happen first?`,
      why:`Six clean weeks might mean good work. They might mean that nobody's really looked, and you can't tell which from the forms. An independent check of a sample answers it cheaply. Asking is fair, and it isn't evidence.`,
      task:`R7`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Cut the inspections back to one a week until a part has failed`,
        `Have somebody else check a sample of the parts that passed`,
        `Throw the six weeks of parts away, and have them made again`,
        `Ask the person who makes them if any of the parts were doubtful`
      ],
      a:1
    },
    {
      q:`An agile team has 90 small bugs on its list, and it grows each month. The product owner says that the users want features. What should the project manager do?`,
      why:`Both of them matter, and the product owner can only weigh them up if the cost of the bugs is in view. A steady share stops the list growing without stopping the product. Ending all new work would swap one unhappy group for another.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Stop all of the new features until every one of the 90 bugs is fixed`,
        `Fix the bugs in the evenings, and keep the days free for new features`,
        `Show the cost of the bugs, and help agree on a share of each sprint for them`,
        `Delete the bugs that are over a year old, and start on the ones left over`
      ],
      a:2
    },
    {
      q:`A client says that the paint in a new office "looks cheap." It's the paint in the agreed specification, and it's been put on perfectly. What should the project manager do?`,
      why:`The quality's fine: it does what was asked, without faults. What the client doesn't like is the grade, and a better grade is a choice they can make and pay for. Saying that it passed is true, and it leaves them with an office they don't like.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Repaint the office in a finer grade, to keep the client's goodwill`,
        `Tell the client that nothing's wrong with the paint or the painting`,
        `Ask the painters to add another coat, and see if the client likes it`,
        `Show that it meets the specification, and offer to price a finer grade`
      ],
      a:3
    },
    {
      q:`A bakery's customer won't take a loaf that's more than 51 grams over its label weight. The chart shows the last 12 loaves. What does it tell the project manager?`,
      why:`Every point's inside the control limits, with no runs, so the process is steady. It just isn't good enough for this customer, because some loaves are at 52 in the normal way of things. The process itself has to change. Watching it more closely won't help.`,
      task:`R7`,
      domain:`Process`,
      approach:`hybrid`,
      fig:`<prop type="chart" kind="control" title="Grams over the label weight, 12 loaves" values="49,51,50,52,48,50,52,49,51,50,52,48" mean="50" ucl="54" lcl="46" say="A control chart of 12 loaves, in grams over the label weight. The mean is 50, the upper control limit is 54 and the lower is 46. In order, the loaves are 49, 51, 50, 52, 48, 50, 52, 49, 51, 50, 52 and 48."></prop>`,
      opts:[
        `The process is steady, but as it stands it can't meet that limit`,
        `The process is out of control, and some loaves are above 51`,
        `The process is good enough, since every loaf is inside its limits`,
        `The process can't be judged until there are at least 20 loaves`
      ],
      a:0
    },
    {
      q:`Activity A takes 6 days. Activity B takes 5 days, and can begin 2 days after A begins. Activity C can't start until A and B have both finished. How long after A begins can C start?`,
      why:`B starts on the back of A with a lag of 2 days, so it's finished after 2 plus 5, which is 7. A is finished after 6. C waits for the later one. 13 days would be right if B had to wait for all of A, and then 2 more days.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`,
      opts:[`6 days`, `7 days`, `11 days`, `13 days`],
      a:1
    },
    {
      q:`The team gives three figures for moving a lab: 6 days at best, 9 days most likely and 18 days at worst. Finish the note, using the beta (PERT) estimate.`,
      why:`6 plus four times 9 plus 18 is 60, and a sixth of that is 10. The standard deviation is 18 less 6, over 6, which is 2. Two days either side of 10 is 8 to 12. 11 days is the plain average of the three figures.`,
      task:`R8`,
      domain:`Process`,
      approach:`hybrid`,
      kind:`pull`,
      line:`We expect it to take {1}, with a standard deviation of {2}. One standard deviation either way is {3}.`,
      blanks:[
        {opts:[`11 days`, `10 days`, `9 days`], a:1},
        {opts:[`3 days`, `12 days`, `2 days`], a:2},
        {opts:[`6 to 14 days`, `6 to 18 days`, `8 to 12 days`], a:2}
      ]
    },
    {
      q:`Activity D on this network used to take 4 days. It's now going to take 8, as the chart shows. Which marked activity had float before, and has none now?`,
      why:`Before, A, B, E, F was the longest path at 13 days, and the path through C and D was 11. Now the path through C and D is 15, so C can't slip at all. B has gone the other way: it used to be critical, and now it has 2 days.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`,
      kind:`point`,
      chart:`<prop type="chart" kind="network" title="Setting up a print shop, durations in days" nodes="A:2,B:6,C:3,E:3,D:8,F:2" edges="A>B,A>C,B>E,C>D,E>F,D>F" say="A network of six activities, in days. A is 2 and comes first. B is 6 and C is 3, and both follow A. E is 3 and follows B. D is 8 and follows C. F is 2, comes last, and waits for E and D."></prop>`,
      spots:[
        {x:14, y:38.2, say:`Activity A, 2 days`},
        {x:40.7, y:14.7, say:`Activity B, 6 days`},
        {x:40.7, y:61.8, say:`Activity C, 3 days`},
        {x:94, y:38.2, say:`Activity F, 2 days`}
      ],
      a:2
    },
    {
      q:`A support team doesn't use points. It's finished between 4 and 8 requests a week for months, and usually 6. There are 48 requests waiting. How long should the project manager say they'll take?`,
      why:`At 8 a week it's six weeks, at 4 it's twelve, and at 6 it's eight. The number of items finished is enough for a forecast, as long as the requests are much alike. One exact number hides what the team knows about its own weeks.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Exactly eight weeks, at the usual six requests a week`,
        `Twelve weeks, since that's the only safe answer`,
        `Six to twelve weeks, and most likely about eight`,
        `No answer yet, and not until the work has been pointed`
      ],
      a:2
    },
    {
      q:`A hybrid project's critical path is 60 days. A second path is 59 days long, and it's full of work that the team hasn't done before. What should the project manager do?`,
      why:`One day of float on unfamiliar work is hardly any, so it could be the one that decides the finish. Looking after the critical path is right as far as it goes. Taking the best people off the risky work might be how the other path gets longer.`,
      task:`R8`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Put the best people on the critical path until the second one is late`,
        `Leave the second path until it's late, and use up the float that it has`,
        `Add a day to the critical path, so that there's a bigger gap to watch`,
        `Watch both closely, since a small slip could make the second critical`
      ],
      a:3
    },
    {
      q:`The chart shows six weeks of an agile team's work. What does it say?`,
      why:`Done grows by 3 every week and doing stays at 4, so the team is steady. The waiting band grows by 4 a week, because about 7 new items come in. At this pace it never catches up, so somebody has to choose what not to do.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`,
      fig:`<prop type="chart" kind="cfd" title="Website requests, items by state, weeks 1 to 6" labels="W1,W2,W3,W4,W5,W6" done="2,5,8,11,14,17" doing="4,4,4,4,4,4" waiting="4,8,12,16,20,24" say="A cumulative flow diagram over six weeks. Done grows by 3 a week, from 2 to 17. Doing stays at 4. Waiting grows by 4 a week, from 4 to 24."></prop>`,
      opts:[
        `New work is arriving faster than the team can finish it`,
        `The team is finishing less work with each week that passes`,
        `Work is getting stuck in the middle of the team's process`,
        `The team will have caught up with the work by about week 9`
      ],
      a:0
    },
    {
      q:`Three supervisors on a building site each keep the daily site record in their own way. Last week nobody could find out who'd been on site on the Tuesday. What should the project manager do?`,
      why:`A record's only useful if somebody can find what they need in it. Work out the form with the people who'll fill it in, and they'll use it. Sorting it out at the end is too late for the question that came up last Tuesday.`,
      task:`R9`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Collect all of the records at the end, and have them typed up`,
        `Leave the records as they are until somebody has trouble with one`,
        `Ask the sponsor to choose which one of the three is the best`,
        `Agree on one short form with the three, and keep it in one place`
      ],
      a:3
    },
    {
      q:`A project's crews work to a fixed plan, and its app team works in sprints. One dashboard covers them both, and it's brought up to date on Mondays. Every Friday a group uses it to decide where crews will go that weekend, and lately crews have gone to jobs that were already finished. What should the project manager do?`,
      why:`People trust a screen, so it should say how old it is, and a weekly choice needs data that's ready when they choose. The crews go out on the weekend, so a choice made on Monday would be just as out of date by then. More detail on old figures is still old.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`,
      opts:[
        `Move the group's meeting to Monday, when the figures are at their best`,
        `Tell the group to call each of the crews before it decides anything`,
        `Put the date of the data on it, and get fresh figures for Friday`,
        `Add more detail to the dashboard, and a guide on how to read each part`
      ],
      a:2
    },
    {
      q:`A project must report any cost overrun of more than 5 percent. Over the last four months, it's been 0.5, 1.2, 2.1 and 3.4 percent over. What should this month's report say?`,
      why:`The limit tells you when you must speak. It doesn't stop you speaking sooner. Three rises in a row, each bigger than the last, is news, and there's still time to do something about it. Saying that it's over already isn't true.`,
      task:`R9`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `It's within the limit, so there's nothing that needs a decision now`,
        `It's within the limit, and growing. Here's when it would cross it`,
        `It's over the limit, and it needs a decision from the board this month`,
        `It's too early to say, since four months of figures isn't enough`
      ],
      a:1
    },
    {
      q:`A client has begun moving desks into two floors of a new building. Nobody's signed for any of it, and there are still faults to fix on the third floor. What should the project manager do?`,
      why:`Once people are using it, nobody will know who scratched what. A signature for the two floors, and a list for the third, protects both sides. A desk isn't acceptance, and waiting for one signature leaves weeks when it isn't clear whose building it is.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`,
      opts:[
        `Get the two floors signed for now, with the open faults written down`,
        `Treat the desks as acceptance, and start to close the project down`,
        `Ask the client to move out again until all three floors are finished`,
        `Say nothing, and ask for one signature when the third floor is done`
      ],
      a:0
    },
    {
      q:`A predictive project is trying to close. Match each situation to what should happen next.`,
      why:`An agreed item that doesn't work is still the project's job. Tiny jobs can be done after the signature, as long as they're written down. Acceptance by the client doesn't close the contracts with your suppliers.`,
      task:`R10`,
      domain:`Process`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `The client says one agreed item doesn't work`,
        `The client's happy to sign, with two tiny jobs still open`,
        `The client has signed, and a supplier hasn't been paid`
      ],
      right:[
        `List them with dates, and take the signature`,
        `Fix it, and ask the client to check it again`,
        `Take the item out of the scope statement`,
        `Pay what's owed, then close that contract`
      ],
      a:[1, 0, 3]
    },
    {
      q:`An agile team hands a finished booking product to a support desk on Friday. The desk's manager asks who fixes faults after that. What should the project manager do?`,
      why:`A handover needs a date and a clear line, so that nothing falls between two groups. Calling the developers sounds helpful, but they'll be on other work with nobody paying for their time. A project that waits for perfect never closes.`,
      task:`R10`,
      domain:`Process`,
      approach:`agile`,
      opts:[
        `Agree on the date when it becomes the desk's, and who fixes what until then`,
        `Tell the desk to call the developers whenever it finds something wrong`,
        `Keep the project open until nobody has found a fault for three months`,
        `Leave it with the desk, and see how it gets on as the faults come in`
      ],
      a:0
    }
  ]
},
{
  part:`HFB Business Environment`,
  questions:[
    {
      q:`A hybrid project passed its last gate on four conditions. Two months later, nobody can say if any of them has been met. What should the project manager do?`,
      why:`The project was let through because of those four things, so they're promises. Find out where each one is and say so now. Leaving it for the next gate is how a project gets stopped by something that it agreed to in the spring.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Bring them all up at the next gate, and have the answers ready by then`,
        `Give each one an owner, and tell the gate group where it stands today`,
        `Take it that they've been met, and wait to see if the gate asks about them`,
        `Ask the gate group to drop them now that the work has gone on without them`
      ],
      a:1
    },
    {
      q:`An agile project is about to choose a cloud supplier. One of the bidders employs the project manager's sister. She works in a different city, and she has nothing to do with the bid. What should the project manager do first?`,
      opts:[
        `Score all the bids as fairly as possible, and put a note in the file`,
        `Ask the bidder to withdraw, so that nobody can doubt the result`,
        `Tell the sponsor now, and stay out of the scoring until it's settled`,
        `Say nothing for now, since she has no part in what's being offered`
      ],
      a:2,
      why:`It may turn out not to matter, and it isn't the project manager who gets to decide that. Something that only looks like a conflict of interest still has to be told, before the choice is made. Scoring fairly is the near miss. It might be perfectly fair, and nobody else could be sure of it. The bidder hasn't done anything wrong, so there's no reason to push it out.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      q:`A finance department only releases money once a year, against a full specification. An agile project can't write one, because its scope will change with what it learns. What should the project manager do?`,
      why:`Finance wants to know that its money is under control, and checks at each release can give it more control than a yearly document does. A specification that you already know is wrong gets the money and costs you the trust.`,
      task:`B1`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Write a full specification, and change it whenever the scope moves on`,
        `Ask to be let off the finance rules, and send in a copy of the backlog`,
        `Run the project as predictive, so that it matches the finance rules`,
        `Offer a funding check at each release, with what was built and learned`
      ],
      a:3
    },
    {
      q:`A city's fire code says that an exit must be at least 90 centimeters wide. The company's own policy says 100. The drawings show 90. What should the project manager do?`,
      why:`Both rules apply, and the wider exit meets the two of them. The law does outrank a policy when they clash, but these don't clash: 100 is allowed by the code. If 100 can't be done, the policy's owner has to agree to less.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Have it drawn at 100, since that meets both of the rules`,
        `Leave it at 90, and ask the policy's owner to change it one day`,
        `Leave it at 90, and note the difference in the final report`,
        `Ask the city if it would accept the company's rule instead`
      ],
      a:0
    },
    {
      q:`A site has a rule that nobody works on the roof alone. Which two would best show that people really follow it?`,
      why:`You want evidence of what people do. Seeing it, and finding that jobs have been stopped for it, are both that. Signatures, posters and letters show that people have been told.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `A record of the times that a job was stopped because of it`,
        `Signatures on the attendance sheet from the training day`,
        `Posters about the rule on the wall of every trailer on site`,
        `A letter from the contractor that promises to follow it`,
        `A walk around the site on a day when nobody's expecting it`
      ],
      a:[0, 4]
    },
    {
      q:`An electrical firm's license ran out last Friday. It's done good work for a year, and says that the renewal form is in the mail. Its crew is on site today. What should the project manager do?`,
      why:`A license is what makes the work legal, and probably what makes it insured. A form in the mail isn't one. It's a good firm, so there's no need to lose it. The work done since Friday needs a look as well.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Let it carry on, as long as it can show that the form has been sent off`,
        `Let it finish today's job, and keep it off the site from tomorrow morning`,
        `Stop its licensed work until it's renewed, and check the work since Friday`,
        `Swap it for another firm at once, and don't use it on any job again`
      ],
      a:2
    },
    {
      q:`A hybrid project has clear decision rights. Match each decision to who should make it.`,
      why:`What gets built next is the product owner's call. The approved budget belongs to whoever approved it. How to build something is for the people building it. Sending all three to the board would slow down two of them for nothing.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`,
      kind:`match`,
      left:[
        `Pick which customer problem the next release will tackle`,
        `Add $60,000 to the approved budget`,
        `Choose how to write one piece of the software`
      ],
      right:[`The supplier`, `The product owner`, `The sponsor or the change board`, `The developers`],
      a:[1, 2, 3]
    },
    {
      q:`A change board approved a new floor at a cost of $12,000. Two days into the work, it's clear that it'll cost $25,000. What should the project manager do?`,
      why:`The board said yes to a $12,000 floor, and this is a different deal. Maybe they still want it at $25,000. Maybe they'd rather have carpet. You won't know until you ask, and cutting the testing to pay for a floor is a second change that nobody's agreed to.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Carry on, and tell the board about the cost at its next meeting`,
        `Stop, and take the new figure back to the board that approved it`,
        `Carry on, and take the difference out of the money for testing`,
        `Finish the floor, and report the full cost once it's known`
      ],
      a:1
    },
    {
      q:`In one month, a product owner has said yes to six small extras. None took longer than a day. The release date is now slipping. What should the project manager do?`,
      why:`The product owner's allowed to add things, and needs to see the total to do it well. Something has to come out, or the date moves, and that's the choice to put in front of them. Moving the date by yourself makes it for them.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Go on taking each of the extras on its merits, and keep a list of them`,
        `Tell the product owner that there'll be no more changes in this release`,
        `Move the date by six days, and tell everybody why it's moved`,
        `Show the product owner what the six add up to, and ask what comes out`
      ],
      a:3
    },
    {
      q:`In May, a hybrid project's change board approved a heavier door for a server room. In June, after a sprint review, it approved moving the servers to another building. Nobody has linked the two. What should the project manager do?`,
      why:`Each decision made sense by itself, and the second may have made the first pointless. The board needs to see them side by side. You may well be right that the door isn't needed. It was approved by the board, so the board takes it back.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Take both back to the board together, and ask if the door's still wanted`,
        `Fit the door now and move the servers in line with both of the approvals`,
        `Cancel the order for the door, and let the board know that it's been done`,
        `Fit the door first, then ask about the servers when it's been finished`
      ],
      a:0
    },
    {
      q:`An agile team's project manager has been trying to clear a blocker. Which two facts would show that it's time to take it higher?`,
      why:`Escalate when you've run out of authority and it matters. A blocker that's an hour old hasn't been worked on yet. One at the bottom of the backlog can wait its turn.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `It puts the sprint goal at risk, and the team can't get around it`,
        `One of the developers finds it annoying, and has said so twice`,
        `It's on a story that's close to the bottom of the backlog`,
        `The person who's holding it up has been asked twice and said no`,
        `It was first brought up at the standup earlier this morning`
      ],
      a:[0, 3]
    },
    {
      q:`A link between two systems keeps failing. For a week, somebody has restarted it by hand at 2:00 each morning, and it's held. What should the project manager do?`,
      why:`It only works for as long as somebody gets out of bed. That's a workaround, and a good one for a week. Close the issue, or put it on the night shift's list, and in a year they'll still be getting up at 2:00. Stopping it would hurt the people who use the link.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Keep the issue open, with an owner and a date for a lasting fix`,
        `Close the issue, and open it again if the restart stops working`,
        `Stop the restarts, so that people take the real problem seriously`,
        `Make the restart part of the night shift's normal list of jobs`
      ],
      a:0
    },
    {
      q:`An agile team can't finish its release until a building contractor and the client agree on a cable route. The issue's costing $2,000 a day, and it was sent up to the sponsor ten days ago with three options. There's been no reply. What should the project manager do?`,
      why:`Sending it up isn't the end of your part. "$20,000 so far, and we need to know by Thursday" is easier to answer than three options and no date. Silence isn't a yes, and going over the sponsor's head comes after you've tried the sponsor again.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Start on the cheapest option, and let the sponsor know that you have`,
        `Go back with the cost so far and the day a choice has to be made by`,
        `Give the sponsor another ten days before raising it a second time`,
        `Send the issue to the sponsor's manager, and copy the sponsor in`
      ],
      a:1
    },
    {
      q:`A simulation of a project's schedule gives a 50 percent chance of finishing by March 10, 80 percent by March 28 and 95 percent by April 20. The sponsor can live with a one in five chance of being late. Which date should the project commit to?`,
      why:`A one in five chance of being late is an 80 percent chance of being on time. March 10 is a coin toss. April 20 is safer than the sponsor needs, and three more weeks of caution usually cost something.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[`March 10`, `April 20`, `March 28`, `April 1`],
      a:2
    },
    {
      q:`Two risks have the same score. A river might flood the site within the next two weeks. A new tax might raise costs next year. There's time to plan for only one of them this week. Which should it be?`,
      why:`Score is chance and harm. It doesn't say how soon, and how soon matters when you can only do one thing. The tax will still be there next week. If the river comes first, the week you spent on the tax won't help.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `The tax, and use the longer time to prepare a really good response`,
        `Either one, since the same score means that they matter equally`,
        `Neither, until something happens to make one score higher than the other`,
        `The flood, since there's far less time left to do something about it`
      ],
      a:3
    },
    {
      q:`There's a 25 percent chance that a storm will damage a stage, at a cost of $80,000. Moving the show indoors would cost $15,000, and no storm could touch it there. Finish the project manager's note.`,
      why:`25 percent of $80,000 is $20,000, and going indoors costs $5,000 less than that. It takes the danger away altogether, and that's avoidance. Tying the stage down better would be mitigation, because some of the risk would still be there.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`predictive`,
      kind:`pull`,
      line:`The expected loss is {1}. On cost alone, going indoors comes out {2}, and it would be an example of {3}.`,
      blanks:[
        {opts:[`$80,000`, `$20,000`, `$32,000`], a:1},
        {opts:[`$5,000 worse`, `$65,000 better`, `$5,000 better`], a:2},
        {opts:[`mitigation`, `transfer`, `avoidance`], a:2}
      ]
    },
    {
      q:`On a hybrid project, an AI tool ranks the change requests that come from the sprint teams and the building crews. It put a small site's drain last, and a week later the site flooded. Who's accountable for the ranking?`,
      why:`A tool can do the sorting, and it can't be accountable for it. A named person checks what it says before anybody acts, and answers for the result. The site may well have had something to say, and it still wasn't the one who chose the order.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `The maker of the tool, since it was the tool that put the drain last`,
        `The person on the project who approved the list and acted on it`,
        `The small site, since it could have argued with its place on the list`,
        `Nobody, since all that a tool like that can do is make a suggestion`
      ],
      a:1
    },
    {
      q:`On Friday night, a developer's laptop is stolen from a train. It holds a copy of an agile project's code and some passwords. What should happen first?`,
      why:`Every hour that those passwords work is an hour that somebody can use them. A full list will be needed, and it can follow in the morning. The police should hear too, and they can't change a password.`,
      task:`B5`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `The developer lists what was on it, and sends in a complete report`,
        `The team is told at Monday's standup, and changes the passwords then`,
        `The police are given the serial number, so that it can be found again`,
        `The security team is told tonight, so that it can cut off the access`
      ],
      a:3
    },
    {
      q:`One agile team cut its cycle time in half by limiting itself to three items in progress. A second team copied the limit, and its work got slower. What should the project manager suggest?`,
      why:`Three was right for the first team's work. The second team might need five, or two, and it'll only find out by trying a few and timing them. So share how they did it, and leave the number behind.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Keep the second team's limit at three until it has gotten used to it`,
        `Take the limits away from both, and have the teams work the same`,
        `Have the second team try other limits, and measure each of them`,
        `Have the first team show the second one what it's doing wrong`
      ],
      a:2
    },
    {
      q:`A ladder slips on a building site. Nobody's hurt, and nothing's broken. The supervisor says that there's nothing to report. What should the project manager do?`,
      why:`A near miss is a lesson that didn't cost anything. Whatever made the ladder slip is still there. A reminder puts it down to people being careless, when it might be a worn foot or a wet board.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Have it written up, and find out why it slipped before it's used again`,
        `Remind the crew to take care on ladders, and make a note that you did`,
        `Agree with the supervisor, and see if the same thing happens a second time`,
        `Replace all of the ladders on the site, and not say why it's being done`
      ],
      a:0
    },
    {
      q:`A factory counts its faults for a month. It finds 60 wrong labels, 32 scratched panels and 8 cracked frames. A label costs $5 to put right, a panel costs $20 and a frame costs $900. Which should the improvement team look into first?`,
      why:`The frames cost $7,200, the panels $640 and the labels $300. If you only counted, you'd start with the labels and save $300. It's the same table, sorted by the wrong column.`,
      task:`B6`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `The wrong labels, since they make up 60 of the 100 faults found`,
        `The cracked frames, since they cost more than the rest combined`,
        `The scratched panels, which come second for number as well as for cost`,
        `All three together, since each one of them costs the factory money`
      ],
      a:1
    },
    {
      q:`A new stock system is being built in sprints, and it'll open in five depots on fixed dates. Staff at one depot are against it. Three years ago they learned another one, and the company dropped it after a year. What should the project manager do?`,
      why:`They've got a good reason, so it's worth hearing before you try to change their minds. If you leave out the last system, they'll bring it up without you. Being told that it's here to stay is what they heard three years ago.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Ask what went wrong that time, and show them what's different now`,
        `Tell them what the new system can do, and leave the old one in the past`,
        `Start with the other depots, and let this one come around by itself`,
        `Have the depot's manager tell them that this one is here to stay`
      ],
      a:0
    },
    {
      q:`After a reorganization, an agile team has a new manager who's used to handing out tasks. In the first week, the manager assigns stories to people by name. What should the project manager do?`,
      why:`The manager's doing what's worked before, and probably wants to know that things are under control. Give them another way to see that. A trial sprint sounds open minded, and it takes away the thing that makes the team work.`,
      task:`B7`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Let the manager assign the stories for a sprint, to see how it goes`,
        `Tell the team to accept the names, and swap the stories back later`,
        `Ask the sponsor to keep the new manager away from the sprint work`,
        `Show the manager how the team plans, and ask what they need to see`
      ],
      a:3
    },
    {
      q:`Steel prices are expected to rise by about 20 percent this year. A project needs $500,000 of steel in ten months. It could buy now and pay $30,000 to store it. What should the project manager do first?`,
      why:`Buying early may well be right, and there's more to it than one sum: is the design settled, is the money available this year, and what if prices fall? Spending half a million early changes the plan, so whoever approved the plan should decide.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`predictive`,
      opts:[
        `Buy all of it today, since $100,000 is a lot more than $30,000`,
        `Keep to the plan, and look at the price again when the steel's needed`,
        `Set out both choices, with the storage and the doubt, for a decision`,
        `Buy half of it now, since that cuts the storage and the risk in two`
      ],
      a:2
    },
    {
      q:`A large company starts to give away, for free, a tool that does half of what an agile team's product does. What should the product owner do first?`,
      why:`Half of the product has lost its value, and the backlog was ranked before that happened. The users can tell you what the other half is worth. Going faster on the old plan might mean racing to build what's now free.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`agile`,
      opts:[
        `Speed up the features that are planned, to get ahead of the free tool`,
        `Find out what users would still come to the product for, and rank by that`,
        `Cut the price of the product, and advertise it beside the free one`,
        `Wait for a quarter, and see how many of the users go over to the free tool`
      ],
      a:1
    },
    {
      q:`A hybrid project will need 20 electricians next spring. A new factory nearby has just announced that it'll hire 300 at the same time. What should the project manager do?`,
      why:`The news is outside the project, and it lands right on the plan. There are several ways to deal with it, such as a contract with a firm this year, and they're all cheaper before the rush. More money for wages might be one of them. Decide that after you've looked.`,
      task:`B8`,
      domain:`Business Environment`,
      approach:`hybrid`,
      opts:[
        `Add a fifth to the budget for wages, so that the project can pay more`,
        `Wait until spring, and see how many people the factory really hires`,
        `Look at the hiring plan now, and find ways to have people signed up early`,
        `Move the electrical work to the fall, once the factory has its people`
      ],
      a:2
    }
  ]
}
);})();
