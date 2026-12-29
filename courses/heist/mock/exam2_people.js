// Practice exam 2, People. Two Minutes Dead (PMP). Format: mock/README.md and docs/QUESTION_TYPES.md. The questions came from No Cure, No Pay's bank (2026-12-29)
// with ids of their own. They're neutral on purpose: nothing here names this book's people or gives away its story (tests/heist_exams.test.mjs).
(function(){const D=window.HALCYON_DATA=window.HALCYON_DATA||{},C=D.heist=D.heist||{};(C.mock=C.mock||[]).push(
{
  part:`H2P People`,
  form:2,
  formName:`Practice exam 2`,
  questions:[
    {
      q:`In the food bank case, what do the figures since the summer say about the project?`,
      why:`The goal is to feed more people, and that number hasn't moved. Tons of food are easy to count and easy to be proud of. Go back to the goal, and ask where the extra food is going.`,
      task:`P1`,
      domain:`People`,
      approach:`hybrid`,
      case:`h2c5`,
      cq:2,
      opts:[
        `It's meeting its goal, and moving a lot more food than before`,
        `It's moving more food but isn't reaching more people yet`,
        `It's counting the families wrongly, since food went up so much`,
        `It's better off without the app, and should close it down`
      ],
      a:1
    },
    {
      q:`A new app's vision says that it's "for everyone who travels." The agile team has begun to say yes to every idea, from hikers to airline crews. What should the project manager suggest?`,
      why:`A vision that leaves nobody out can't help the team say no. Naming the first group gives them a reason. The backlog should show it too, but it can't settle a question that nobody has answered.`,
      task:`P1`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Keep the vision broad, and let the backlog show who's coming first`,
        `Turn down each idea that would take the team longer than a sprint`,
        `Choose which travelers it's for first, and write that into the vision`,
        `Ask all of the groups to vote on the features that matter most to them`
      ],
      a:2
    },
    {
      q:`A new road is meant to keep trucks away from a school. To save money, the contractor has moved an entrance, and now trucks will pass the school gate. It's allowed by the drawings. What should the project manager do first?`,
      why:`The contractor made a sensible choice with half the story. Once they know the purpose, they'll catch the next one by themselves. Ordering it back would mend this entrance, and leave them guessing about the rest.`,
      task:`P1`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Have the entrance moved back, and ask to be told about any future changes`,
        `Accept the entrance, and ask how much of the saving will come back to you`,
        `Ask the school if it could move its gate to the other side of the building`,
        `Tell the contractor what the road is for, then go over the entrance again`
      ],
      a:3
    },
    {
      q:`An app's vision is to help people sleep better. For six months, the agile team has reported one figure: how many people have downloaded it. What should the project manager suggest?`,
      why:`Downloads show that people were curious. The vision is about how they sleep, so that's what needs watching, even if the first measure is only a question each morning. Stars tell you if they like it.`,
      task:`P1`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Report a rough measure of how people sleep beside the downloads`,
        `Raise the target for downloads each month, and report how close it came`,
        `Ask users to give the app a star rating, and report the average each month`,
        `Report downloads by age group, to see which people the app is appealing to`
      ],
      a:0
    },
    {
      q:`A program is fitting out five offices, one after another. The first has opened with a party, and staff at the other four have started to say that the project's over. What should the project manager do?`,
      why:`People at the next four need to see their own part in it. Talking it through brings out questions, and a note doesn't. Holding back the party would take something from the people who've earned it.`,
      task:`P1`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Send all five a note to say that the program has another two years to run`,
        `Take the other four through what's coming, and what finished means for each`,
        `Hold the next party when all five are open, and explain why it's late`,
        `Ask the first office to tell the others how pleased it is with the result`
      ],
      a:1
    },
    {
      q:`The chair of a museum's board wants one sentence on the purpose of its new wing, to give to the press tomorrow morning. The goals were agreed last month. What should the project manager do?`,
      why:`The hard part, agreeing on the goals, is done. So this is a job for this evening, with one check by the person who owns the project. A week would be right if nobody had agreed anything yet.`,
      task:`P1`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Ask for another week, so that every stakeholder can help to shape it`,
        `Send the chair the full list of goals, and let the chair choose one`,
        `Write something that sounds good, and put it right later if need be`,
        `Draft it from those goals and check it with the sponsor tonight`
      ],
      a:3
    },
    {
      q:`A project manager wants to know if a hybrid team really understands the project's vision. Which two would tell the most?`,
      why:`A vision that's understood shows up in choices. If people would all drop the same thing, they've got it. Opening a file, keeping silent in a meeting and repeating the words can all happen without anybody understanding.`,
      task:`P1`,
      domain:`People`,
      approach:`hybrid`,
      kind:`multi`,
      choose:2,
      opts:[
        `Checking that everybody has opened the vision document`,
        `Asking at the end of a meeting if there are any questions`,
        `Counting how often the vision is named in the reports`,
        `Asking a few people what they'd drop first if time ran short`,
        `Hearing whether the goal comes up when people disagree`
      ],
      a:[3, 4]
    },
    {
      q:`Two testers disagree over whether something odd is a fault or the way it's meant to work. The product owner is back tomorrow. Nothing's held up by it. What should they do?`,
      why:`What it's meant to do is the product owner's to say, and one day costs nothing here. The developer can tell them what was built, and that isn't always what was wanted.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Write down both views with an example, and ask the product owner tomorrow`,
        `Log it as a fault today, and ask for it to be fixed in this sprint`,
        `Go with the tester who's been on the team longer, and move on to other work`,
        `Ask the developer who wrote it, and go by what was meant at the time`
      ],
      a:0
    },
    {
      q:`Two developers on an agile team are arguing over the test lab. Finish the note about what each of them said.`,
      why:`A position is what somebody asks for. An interest is why. There might be only one lab on a Monday, and there are several ways to have results by Tuesday.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`,
      kind:`pull`,
      line:`"I want the lab every Monday" is {1}. "I need results before Tuesday's call" is {2}. An answer that suits them both is more likely to come from the {3} one.`,
      blanks:[
        {opts:[`an interest`, `a position`], a:1},
        {opts:[`a position`, `an interest`], a:1},
        {opts:[`first`, `second`], a:1}
      ]
    },
    {
      q:`An engineer from the supplier and an engineer from the project each say that the other's test results are wrong. Neither will share how they got them. What should the project manager do?`,
      why:`They're arguing about each other, so turn it into a question that a test can answer. Doing it side by side shows where the two methods part. Averaging gives you a number that nobody believes.`,
      task:`P2`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Use the average of the two results, and note that both were given`,
        `Use the project engineer's results, since it's the project's risk`,
        `Have the two of them test the same sample together, step by step`,
        `Ask each of them to write down what's wrong with the other's work`
      ],
      a:2
    },
    {
      q:`Staff and contractors do the same job on a hybrid project. The staff have found out that the contractors are paid a lot more, and they've become cold toward them. What should the project manager do?`,
      why:`Pay probably isn't yours to fix, and being heard still counts for a lot. A promise that you may not be able to keep would make it worse. Telling them it isn't a subject won't stop it being one.`,
      task:`P2`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Promise the staff that their pay will go up before the project's over`,
        `Tell both groups that what people are paid isn't a subject for the project`,
        `Give the contractors the hardest jobs, and tell the staff why you have`,
        `Hear the staff out, and be clear about what can be changed and what can't`
      ],
      a:3
    },
    {
      q:`A senior engineer refuses to work with a certain supplier. On an old project, the supplier blamed him for a fault, and it took a year to clear his name. The supplier is needed for six months. What should the project manager do first?`,
      why:`He's got a real reason, and there may be something that would help, such as agreeing on results in writing. Keeping him away is easier. It also takes a senior engineer off the work that he's there for.`,
      task:`P2`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Give him jobs that will keep him away from all of the supplier's people`,
        `Tell him what the project needs, and that the old job was years ago`,
        `Hear what happened, and ask what he'd need in place to work with them again`,
        `Ask the supplier to say sorry to him before any of the work gets started`
      ],
      a:2
    },
    {
      q:`In the cheese shop case, how should the project manager handle the strain between the two developers?`,
      why:`The trouble is that they only ever meet through a note at the end of a tired shift. A few minutes of talking each day lets them hear each other and settle questions. Friendlier notes would help for a week, and the two still wouldn't have spoken.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Ask the night developer to write notes that are a bit longer and friendlier`,
        `Have them agree how to hand work over, starting with a short call each day`,
        `Move both of them to the same hours until the online shop has been opened`,
        `Tell the day developer not to read too much into a note that's been cut short`
      ],
      a:1,
      case:`h2c6`,
      cq:5
    },
    {
      q:`Two leads on a hybrid project have started to copy both of their managers into every email they send each other. What should the project manager do?`,
      why:`Each of them is gathering witnesses, so something has gone wrong between the two. Talk to them about that. A reminder to the whole team would be noticed by everybody, and the two leads would each think that it meant the other one.`,
      task:`P2`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Call each of them, and agree that they'll try each other first from now on`,
        `Ask both of the managers not to reply to any more of the leads' emails`,
        `Join the emails too, and step in when the tone or the facts go wrong`,
        `Send the whole team a reminder about when managers should be copied in`
      ],
      a:0
    },
    {
      q:`An agile team decided to take turns at running its planning sessions. The first person to try found it hard, and the session ran an hour over. What should the project manager do?`,
      why:`People get good at this by doing it twice. If it's taken away after one bad hour, nobody else will put a hand up. A script might be useful, if she's the one who asks for it.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Run the next one yourself, and have her watch how it's meant to be done`,
        `Go back to one person running them all, since the team's time is precious`,
        `Give her a script to follow, and ask the team to help keep her to time`,
        `Talk through how it went with her, and let her run the next one as well`
      ],
      a:3
    },
    {
      q:`In the online exam system case, what's the best way to ease the load on the accessibility specialist?`,
      why:`Two people want to learn and one can teach. Doing the reviews together clears the pile and means the team won't depend on one person. Easy items first makes the count look better and leaves the hard ones for the week before the pilot.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`,
      case:`h2c3`,
      cq:2,
      opts:[
        `Have the two developers learn the checks by doing them with her`,
        `Have her work through her weekends until the whole pile has gone down`,
        `Have items go live now, and let her check them when she's ready`,
        `Have her take the easy items first, and get more of them through`
      ],
      a:0
    },
    {
      q:`A project manager needs a lead for the testers who work with two agile teams and a hardware supplier. The best person for it lives eight hours ahead of the main office. What should the project manager do?`,
      why:`Leaving somebody out for their own good is still leaving them out. She knows better than you what the hours would mean, and she may have an idea about how to manage them. Ask, and let her choose.`,
      task:`P3`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Give it to somebody in the main office, to spare her the late calls`,
        `Give it to her, and ask her to work the main office's hours from now on`,
        `Ask if she'd like it, before deciding that the hours rule her out`,
        `Split it between her and somebody in the main office, to be on the safe side`
      ],
      a:2
    },
    {
      q:`An agile team takes on more than it can finish in every sprint. In private, three people have said that they knew it was too much, and nobody liked to say so. What should the project manager do?`,
      why:`They already know the right number. What's missing is a way to say it in front of each other, and people copy what they see you do. Cutting the total yourself gives you a better plan and a team that still can't speak up.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Take a fifth off whatever the team takes on, and don't make a fuss about it`,
        `Ask what would make it easier to say no, and go first by turning something down`,
        `Tell the team what the three have said, and ask the rest if they agree`,
        `Ask the product owner to put less in front of the team at each planning`
      ],
      a:1
    },
    {
      q:`Six people share the on call nights. Over the last 30 nights, two of them have covered 9 each, and the other four have covered 3 each. The two are worn out. Finish the project manager's note.`,
      why:`30 nights between six people is 5 each, and 9 is 4 more than that. Thanks and pay are both nice, and neither gives anybody a night's sleep. The team has to live with the schedule, so let the team shape it.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`,
      kind:`pull`,
      line:`An even share would be {1} nights each. The two are doing {2} more than that, so the next step is to {3}.`,
      blanks:[
        {opts:[`6`, `5`, `3`], a:1},
        {opts:[`3`, `6`, `4`], a:2},
        {
          opts:[
            `thank the two for all their effort`,
            `work out a fairer schedule with all six`,
            `give the two some extra pay for it`
          ],
          a:1
        }
      ]
    },
    {
      q:`One volunteer on a community garden project does most of the work, and does it well. The other nine have begun to drift away. What should the project manager do?`,
      why:`Most people drift off when there's nothing left for them to do. Teaching gives him a part that he'll be proud of and gives them a way in. Asking him to do less might only leave you with less done.`,
      task:`P3`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Ask him to teach two of the others something that only he does now`,
        `Thank him in public, and ask the other nine to try to match his effort`,
        `Ask him to do a bit less, and leave some gaps for the other nine to fill`,
        `Leave it as it is, since the garden's looking better than it ever has`
      ],
      a:0
    },
    {
      q:`An agile team's release failed on Thursday night, and had to be taken back. On Friday, everybody's quiet, and some are blaming themselves. What should the project manager do first?`,
      why:`People get over a failure faster when they understand it and can do something about it. Kind words and an early finish are nice, and they'll still be lying awake with the question. Looking for a name would prove that they were right to be quiet.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Remind them how well the last two releases went, and send them home early`,
        `Start on the next release right away, so there's no time to dwell on it`,
        `Find out who approved the release, so that the rest can stop worrying`,
        `Get them talking about what happened, then pick something small to put right`
      ],
      a:3
    },
    {
      q:`An apprentice on a building site tells the project manager that he cut twelve beams too short, and that nobody else has noticed. What should the project manager do?`,
      why:`What you do next decides if the next apprentice speaks up. Thank him, and then look into it, because the drawing or the tape might be part of it. Letting it go is kind, and nobody learns anything from twelve beams.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Tell him not to worry about it, and order twelve more without a word`,
        `Thank him for coming forward, then work out together how it happened`,
        `Take him off cutting until he's been on the measuring course again`,
        `Tell the crew what he did, and ask each of them to check their own work`
      ],
      a:1
    },
    {
      q:`Match each stakeholder to the project manager's best next step.`,
      why:`The step depends on where they are now. The unaware need telling. People who resist have often been told plenty, so they need asking. Somebody keen and trusted can reach people that you can't.`,
      task:`P4`,
      domain:`People`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `A depot that hasn't heard of the project`,
        `A union that knows the plan and is against it`,
        `A director who's keen and well liked by the others`
      ],
      right:[
        `Ask for help in bringing other people along`,
        `Explain what's coming, and what it means for them`,
        `Listen to what it would cost them, and what might help`,
        `Take them off the stakeholder register`
      ],
      a:[1, 2, 0]
    },
    {
      q:`In the cheese shop case, what's the best way to bring the counter staff into the project?`,
      why:`They hear from customers 40 times a day, so go to where they are. Then show them that it counted. An invitation to a meeting that they can't leave the counter for is only polite.`,
      task:`P4`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Email them an invitation to the next review, and see which of them turn up`,
        `Ask the shop manager to speak for the six of them, and save them the time`,
        `Sit in on their calls, then show them what changed because of what you heard`,
        `Send them a copy of the backlog, and ask them to check it for mistakes`
      ],
      a:2,
      case:`h2c6`,
      cq:4
    },
    {
      q:`A water main will be replaced over eight weeks. In week 3, the street outside a small bakery will be shut. The baker hasn't said anything. What should the project manager do?`,
      why:`One week might be a small thing to the project and a large one to a baker. Asking early leaves room for ideas, such as a side entrance or closing at night. Signs help, once you know that they're what's needed.`,
      task:`P4`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Put up signs in week 3, to show which way around people should go`,
        `Give the baker the dates now, and ask what would keep the customers coming`,
        `Wait for the baker to raise it, and point to the notice in the paper`,
        `Offer the baker money for the lost week, and ask for a signed receipt in return`
      ],
      a:1
    },
    {
      q:`The company's internal auditors have turned up in month four of an agile project. They're asking for documents that the team doesn't make. What should the project manager do?`,
      why:`An auditor wants proof, and a document is only one way to give it. The board, the tests and the reviews might cover most of it. Writing extra papers every sprint works, and it costs the team time for something that may already exist.`,
      task:`P4`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Write whichever documents they ask for, at the end of each of the sprints`,
        `Explain why agile teams don't write documents, and offer them a demo`,
        `Ask what they need to be sure of, and show which records already prove it`,
        `Ask the sponsor to have the audit moved until after the last release`
      ],
      a:2
    },
    {
      q:`A walking group and a cycling club both use a path that's being rebuilt. Each is asking for a path that the other wouldn't like, and at the last open evening they shouted at each other. What should the project manager do?`,
      why:`There's nearly always something shared, such as good drainage and a safe crossing. It's easier to find if you've listened to each of them alone. Keeping them apart is calmer, and each will hear about the other's evening.`,
      task:`P4`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Hold two separate evenings from now on, and don't bring the groups together`,
        `Choose the design that suits the larger group, and tell the other one why`,
        `Ask the council to decide, since the groups aren't going to agree`,
        `Meet each group first, then bring them together over what they both want`
      ],
      a:3
    },
    {
      q:`A project's old sponsor moved to another division in March. She still calls the agile team and the building crew with suggestions, and people act on them because they like her. What should the project manager do?`,
      why:`She means well, and the team now has two bosses. The two of them can settle that in one conversation, and she might make a good supporter. Being polite and saying nothing means the calls go on, and so does the confusion.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Tell the new sponsor, and have the two agree who speaks for the project`,
        `Take the calls politely, and act on what the new sponsor says in the end`,
        `Ask the team not to pick up the telephone when the old sponsor calls`,
        `Add her suggestions to the plan, and thank her for all of the help`
      ],
      a:0
    },
    {
      q:`A regional manager loves a new hybrid project, and has started telling other offices about features that nobody has agreed to build. What should the project manager do?`,
      why:`Keen people are worth having, and they need the right facts to pass on. Correcting them in public could cost you the best friend the project's got. Letting it go means the other offices will be let down later.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Take the manager off the list for updates, and let things calm down`,
        `Thank the manager, and agree on the facts that are certain so far`,
        `Tell all of the offices which of the manager's claims aren't true`,
        `Let the manager carry on, since the project needs keen supporters`
      ],
      a:1
    },
    {
      q:`Match each person or group to the kind of help that fits.`,
      why:`Coaching works on one skill, soon. Mentoring is a longer relationship about where somebody's going. Training teaches the same thing to a group of people. Delegating hands over work, and none of these three has asked for that.`,
      task:`P5`,
      domain:`People`,
      approach:`predictive`,
      kind:`match`,
      left:[
        `A lead who wants to run one meeting better this month`,
        `An analyst who hopes to change careers over some years`,
        `Nine people who need to learn a new tool by Monday`
      ],
      right:[`Mentoring`, `Training`, `Delegating`, `Coaching`],
      a:[3, 0, 1]
    },
    {
      q:`A mentor has met five times with a new project manager. They get on well, and mostly chat about the week. Neither could say what's come of it. What should the mentor do?`,
      why:`Getting on well is a good start. A goal that she chooses gives the next five meetings a direction, and a way to tell if they worked. A list from the mentor would give them a direction too. It'd be the mentor's.`,
      task:`P5`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Ask what she wants to be able to do by summer, and work back from it`,
        `Go on just as they are, and see if something comes of it by itself`,
        `Bring a list of what she ought to know, and work through it in order`,
        `End the meetings, since she's clearly able to manage without them`
      ],
      a:0
    },
    {
      q:`A new warehouse system is being built in sprints, for a launch date that's fixed. Staff have come to believe that it'll end the night shift. That was never in the plan. The launch is in two months. What should the project manager do?`,
      why:`They'll be disappointed, and it'd be a lot worse on launch day. Say it yourself, so that they can ask questions, and be honest about what they will get. Passing it through the shift leaders is how the last rumor started.`,
      task:`P5`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Ask the warehouse manager if the night shift could be ended as well`,
        `Say nothing for now, and let them find out what happens at launch`,
        `Tell them plainly that it won't, and what the system will do for them`,
        `Tell the shift leaders, and let the news make its way around from them`
      ],
      a:2
    },
    {
      q:`A client was promised quiet meeting rooms. The specification says 45 decibels. In a meeting, the client describes rooms that are "silent." What should the project manager do?`,
      why:`Hardly anybody knows what 45 decibels sounds like. Hearing it turns a number into something that they can say yes or no to, while the other rooms can still be changed. The line in the specification proves that you're right, and they'll still be unhappy.`,
      task:`P5`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Show the client the line in the specification that gives the 45 decibels`,
        `Add more insulation to the rooms, and hope that it comes close to silent`,
        `Ask the client to put in writing exactly what they mean by the word silent`,
        `Let the client hear 45 decibels in a finished room, and agree if it'll do`
      ],
      a:3
    },
    {
      q:`An agile team is about to give a "beta" of its app to a hospital. The hospital's staff have asked for the support telephone number and the opening hours. What should the project manager do?`,
      why:`They're expecting a finished product with a help desk, and the team's expecting patient testers. Sort that out before anybody relies on it. Giving out the team's numbers is generous, and the hospital will use them at four in the morning.`,
      task:`P5`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Take the word beta off it, and fix whatever they find as fast as possible`,
        `Give them the team's own numbers, and ask them not to call too often`,
        `Agree with the hospital what a beta is and who'll help if it breaks`,
        `Put off the beta, until the app is good enough not to need any support`
      ],
      a:2
    },
    {
      q:`A new team lead is being coached to run planning sessions. Which two signs show that the coaching is working?`,
      why:`Coaching is meant to leave somebody who can do it and keep getting better without you. Copying the coach, or asking first each time, means that she still needs the coach in the room.`,
      task:`P5`,
      domain:`People`,
      approach:`agile`,
      kind:`multi`,
      choose:2,
      opts:[
        `She checks every one of her decisions with the coach beforehand`,
        `She does each of the steps in just the way her coach does them`,
        `She changes something because of how the last session went`,
        `She's read all of the articles that her coach has sent to her`,
        `She runs a session alone, then asks what people thought of it`
      ],
      a:[2, 4]
    },
    {
      q:`A department head is keen to learn about agile working. He's begun to sit in on every meeting that the team has, and he asks a lot of questions in each. What should the project manager do?`,
      why:`Working beside one person on real decisions will teach him more, and it takes the weight off everybody else. A course is a fair idea for later. He's already shown that he likes to learn by watching.`,
      task:`P5`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Send him on a two day course first, to learn how agile teams work`,
        `Ask him to keep his questions to himself until each meeting has finished`,
        `Let him go on as he is, and ask the team to keep its answers short`,
        `Ask what he wants to learn, and pair him with the product owner for a sprint`
      ],
      a:3
    },
    {
      q:`The last project manager told two factories, separately, that each would be the first to get a new machine. There's one machine this year. What should the project manager do?`,
      why:`They'll find out sooner or later, so let them hear it from you. Reasons that both can see, such as need or readiness, are easier to live with than who was told first. Asking in private starts a second round of separate promises.`,
      task:`P5`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Keep the promise that was made first, and say sorry to the other factory`,
        `Tell both about the two promises, and settle the order on agreed reasons`,
        `Give it to the factory that would complain the loudest if it had to wait`,
        `Ask each factory, in private, how it would feel about waiting a year`
      ],
      a:1
    },
    {
      q:`After a leak on an earlier job, a client wants his own inspector to stand over every step of a plumbing contract. It would add three weeks. What should the project manager do?`,
      why:`He's asking for an inspector, and what he wants is not to be flooded again. A pressure test that he watches might do that in an afternoon. Three weeks of standing around would cost him money and still might miss the one joint that matters.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Ask what he'd need to see to feel sure, and plan a few checks around that`,
        `Let him inspect each of the steps, and add three weeks to the schedule`,
        `Show him the firm's record, and explain that the leak was somebody else's`,
        `Turn it down, and point him to what the contract says on inspections`
      ],
      a:0
    },
    {
      q:`A customer used to send an agile team good ideas after every review. Two of them weren't used, and since then there's been nothing. What should the project manager suggest?`,
      why:`People stop talking when it seems that nobody's listening. A straight answer shows that somebody did, even when it's a no. Building an idea to please them puts it ahead of work that's worth more to everybody else.`,
      task:`P6`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Put one of the two ideas in the next sprint, as a way to win them back`,
        `Send the customer a short survey, and ask what new ideas they have`,
        `Take it that the customer's happy now, and turn to the other users`,
        `Go back and say what became of the two ideas, and why they weren't used`
      ],
      a:3
    },
    {
      q:`In the online exam system case, which two steps would best answer the student council?`,
      why:`They said nobody asked, so ask, and then show that the answers made a difference. A standard says what should work. The people who use it every day know what does.`,
      task:`P6`,
      domain:`People`,
      approach:`agile`,
      case:`h2c3`,
      cq:5,
      kind:`multi`,
      choose:2,
      opts:[
        `Invite the council in to see the system after the first exams`,
        `Send the council a copy of the accessibility standard in use`,
        `Have the specialist speak for the students, as she knows most`,
        `Have students who use screen readers try out the next version`,
        `Tell the council what was changed because of what they found`
      ],
      a:[3, 4]
    },
    {
      q:`A client gives a project nine out of ten in every survey. The client's accounts office calls each week about invoices with the wrong reference on them. What should the project manager do?`,
      why:`The survey went to one person, and somebody else has to deal with the project every week. All of it is what the client gets. Passing the calls on might mend one invoice at a time. The cause is in how they're made.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Pass each of the calls on to your finance team, and ask for a reply`,
        `Treat the invoices as part of the service, and fix how they're made out`,
        `Point out to the accounts office that the client has scored it nine`,
        `Ask the client which of the two views is the one that really counts`
      ],
      a:1
    },
    {
      q:`Five shops have tried a new ordering app and love it. The owner wants it in all 30 shops by next week. The team has only tested it for five. What should the project manager say?`,
      why:`Take the good news as good news, then show the way from five to thirty. Going to thirty at once could turn a success into a bad week in every shop. A flat no throws away the best friend that the app has.`,
      task:`P6`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `That it's great news, and what has to be ready before the next few shops`,
        `That it can be done, and that the team will catch up on testing later`,
        `That it can't be done, since the team has only ever promised five shops`,
        `That it's up to the team, and that they'll let the owner know what they think`
      ],
      a:0
    },
    {
      q:`The client's coordinator tells the project manager each week that everybody's happy. The director who pays for the project has never been in a meeting. What should the project manager do?`,
      why:`The coordinator can only speak for the coordinator. If the person who pays wants something else, now's a much better time to hear it than at acceptance. A note from the coordinator still isn't the director.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Keep going, and thank the coordinator for passing on the good news`,
        `Ask the coordinator to write down what the director thinks so far`,
        `Ask to meet the director, and find out what they're expecting`,
        `Put the director's name on the list for the final acceptance`
      ],
      a:2
    },
    {
      q:`A phase finished three weeks late. Almost all of it was time spent waiting for the client to approve drawings. The client has told the sponsor that the team is slow. What should the project manager do?`,
      why:`The facts matter, because the next phase has drawings too. Put them on the table as a shared problem, and you can fix it. Taking the blame feels generous, and it guarantees another three weeks.`,
      task:`P6`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Show the dates without blame, and agree on a faster way to turn drawings around`,
        `Take the blame for it this once, and keep things friendly with the client`,
        `Send the sponsor the emails, to prove who really caused the delay`,
        `Add three weeks to the next phase, and don't say where they came from`
      ],
      a:0
    },
    {
      q:`In the cable car case, how can the town best make sure that its own mechanics can look after the new rope?`,
      why:`There are months of real work still to come, and the people who know how are standing right there. Handling a rope is learned by handling it. A film's a useful reminder for somebody who's already done it.`,
      task:`P7`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Move the supplier's one day course to the week after the car has opened`,
        `Film the supplier's course, and have the mechanics watch it each year`,
        `Ask the supplier to write a longer manual that covers the rope in detail`,
        `Have them work on the build beside the supplier's engineers from now on`
      ],
      a:3,
      case:`h2c7`,
      cq:3
    },
    {
      q:`Match each knowledge problem to the best way of dealing with it.`,
      why:`Skill that people can't describe is picked up by doing the job together. Teams that don't know about each other need a place to meet. A reason that'll matter later has to be written down now.`,
      task:`P7`,
      domain:`People`,
      approach:`agile`,
      kind:`match`,
      left:[
        `An expert can't put a knack into words`,
        `Five teams keep solving the same problem`,
        `People will ask next year why this was decided`
      ],
      right:[
        `A signed list of who came to training`,
        `A dated note in the shared record`,
        `Work side by side for a while`,
        `A community of practice`
      ],
      a:[2, 3, 1]
    },
    {
      q:`A new analyst joins a hybrid project in its busiest month. There are 200 pages of notes for her to read. What would help her the most in the first week?`,
      why:`A real task shows her what she needs to know, and somebody close by fills in the rest. Cutting 200 pages to 20 is a kindness. She'll remember them better once she's got a reason to look something up.`,
      task:`P7`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `The 20 pages that matter the most, chosen by somebody on the team`,
        `A seat at every meeting, and a page of notes on each one afterward`,
        `One small, real task, and somebody she can ask while she's doing it`,
        `A week to read all of the notes, before anybody gives her any work`
      ],
      a:2
    },
    {
      q:`A company is closing five branches, one after another. The first two had the same three delays. Which two steps would help the third go better?`,
      why:`Put what was learned in front of the people who need it, before they need it, and send somebody who was there. A report after the fifth branch helps nobody at the third. Hundreds of pages of logs won't get read.`,
      task:`P7`,
      domain:`People`,
      approach:`predictive`,
      kind:`multi`,
      choose:2,
      opts:[
        `Keep the plan as it is, so that the branches can be compared`,
        `Go through the three delays with the new crew before they begin`,
        `Have the lead from the second branch help to start the third`,
        `Write a full report on all five once the last branch has closed`,
        `Ask the new crew's lead to read every log from the first two`
      ],
      a:[1, 2]
    },
    {
      q:`An agile team uses an AI assistant to answer questions about its product. It's been giving confident answers from pages that are two years old. What should the team do?`,
      why:`The assistant is only as good as what it's been given to read. Clean that up, and test it. A warning passes the job on to everybody who asks a question. Sounding sure is what it's been doing all along.`,
      task:`P7`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Put up a warning that the answers may be wrong, and leave it running`,
        `Fix or remove the old pages, then try it on questions with known answers`,
        `Stop using it for good, and go back to asking each other for the answers`,
        `Ask it to say how sure it is each time, and only trust the very surest ones`
      ],
      a:1
    },
    {
      q:`A foreman has kept a notebook of sketches for 20 years. It's full of ways around problems, and only he can follow it. He moves to another site next month. What should the project manager do?`,
      why:`The sketches only mean something with him talking. Two people asking questions will find what's worth keeping, and they'll remember some of it too. Photographs keep the pages safe and leave them just as hard to read.`,
      task:`P7`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Photograph every one of the pages, and store them on the shared drive`,
        `Ask him to leave the notebook behind, and thank him with a new one`,
        `Have him go through it with two others, and write up what they can use`,
        `Ask him to write the whole of it out again, so that anybody can read it`
      ],
      a:2
    },
    {
      q:`Two offices have run the same kind of project. One office's lessons say to train people early. The other's say to train them late. A third project is about to start. What should its project manager do?`,
      why:`They can both be right. One might have had staff who kept leaving, and the other a launch date that kept moving. A lesson needs the story around it before anybody else can use it.`,
      task:`P7`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Follow the office that's finished more of these projects than the other`,
        `Train people halfway through, and take the best of both of the lessons`,
        `Leave both of the lessons out of it, since they cancel each other out`,
        `Ask both what their projects were like, and note when each way works`
      ],
      a:3
    },
    {
      q:`Fifteen people work on a project, and everybody talks to everybody. The project manager splits them into three groups of five. People talk inside their group, and the three group leads talk to each other. How many fewer lines of communication are there?`,
      why:`Fifteen people make 15 times 14 over 2, which is 105. Each group of five has 10, so three groups have 30, and the three leads add 3 more. That's 33 left, and 72 gone. 75 forgets that the leads talk to each other.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      opts:[`72 fewer`, `75 fewer`, `33 fewer`, `90 fewer`],
      a:0
    },
    {
      q:`An agile team does its daily standup by text, because of the time zones. It works well, apart from days when somebody's stuck, and then the answer can take until the next day. What should the project manager suggest?`,
      why:`It works on most days, so mend the part that doesn't. Being stuck needs a conversation, and the rest doesn't. A daily call would put somebody up at midnight for the sake of the one day in five that needs it.`,
      task:`P8`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Go back to a call each day, and end the texts once people are used to it`,
        `Keep the text, and add a ten minute call on days when somebody's stuck`,
        `Ask everybody to write more, and to guess at the questions they'll get`,
        `Have people post twice a day, so that an answer comes back twice as fast`
      ],
      a:1
    },
    {
      q:`A hybrid project's dashboard has 40 measures on it. After each meeting, at least one of the directors asks the project manager how it's really going. What should the project manager do?`,
      why:`If they have to ask, the dashboard isn't telling them. Start from their decisions and most of the 40 will fall away. A summary underneath would help a bit, but it's still 40 things to look at first.`,
      task:`P8`,
      domain:`People`,
      approach:`hybrid`,
      opts:[
        `Put the 40 in order, and move the most important ones to the top`,
        `Walk the directors through all 40, and explain what each one measures`,
        `Find out what they have to decide, and show the few measures that help`,
        `Add a written summary under the 40, and keep it to less than a page`
      ],
      a:2
    },
    {
      q:`The change board has approved moving a wall by half a meter. On the telephone, the architect gives the project manager the final measurements. Two crews start on it at noon. What should the project manager do?`,
      why:`A change that people build from needs a record that they've all got, and the architect should see it too, in case a number was misheard. Telling the leads in person is a good start. By Friday, there'll be three versions of what was said.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `Confirm it in writing this morning, to everybody who's building from it`,
        `Tell both of the crew leads in person, and check what they've understood`,
        `Put it into the minutes of the site meeting that's held each Thursday`,
        `Mark the change on the drawing in the trailer, where the crews will see it`
      ],
      a:0
    },
    {
      q:`In the museum move case, how should the project manager get the project's news to the night guards?`,
      why:`They don't have a computer, so no change to the email will reach them. Ask what would: a sheet by the coffee pot, or two minutes when the shift changes. A plan that doesn't reach somebody needs a different way in.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      case:`h2c4`,
      cq:4,
      opts:[
        `Send the email twice a week, so there's more chance they see it`,
        `Ask the guards what would work on a night shift, and set it up`,
        `Put more detail in the email, and a line at the top for the guards`,
        `Ask their manager to remind them to read the email each week`
      ],
      a:1
    },
    {
      q:`A stakeholder who's deaf comes to an agile team's reviews. People talk over each other, and she's told a friend that she can't follow them. What should the project manager do?`,
      why:`She's the expert on what helps, and it might be captions, an interpreter or just one voice at a time. Notes afterward mean that she never gets to answer. Guessing, even kindly, can get it wrong in front of everybody.`,
      task:`P8`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Send her full notes of the review, as soon as they've been typed up`,
        `Ask the team to speak slowly, and to face her when they're talking`,
        `Hire an interpreter for the next one, and surprise her when she comes`,
        `Ask her what works best for her, and set it up before the next review`
      ],
      a:3
    },
    {
      q:`An agile team's wall board looks good, and the sponsor stops to read it every day. The team has gotten into the habit of leaving blocked items off it. What should the project manager suggest?`,
      why:`A board that anybody can read only works if it's true. The sponsor's making up their mind from it every day, and might even be able to clear something. A second, private version means that nobody knows which one to trust.`,
      task:`P8`,
      domain:`People`,
      approach:`agile`,
      opts:[
        `Leave the board alone, and tell the sponsor about them in private`,
        `Take the board down until none of the team's work is blocked`,
        `Put blocked items on it, marked, with who's clearing each one`,
        `Add a line to say that the board might not show everything`
      ],
      a:2
    },
    {
      q:`A supplier has heard a rumor that a project's about to be canceled. The board has announced that it'll decide on the 9th. The supplier calls to ask if the rumor's true. What should the project manager say?`,
      why:`Say what's known, what isn't, and when that changes. The date's public already, so there's no secret to keep. Telling them it isn't true would keep them working until the 9th, and they might never believe you again.`,
      task:`P8`,
      domain:`People`,
      approach:`predictive`,
      opts:[
        `That there's no truth in it, and the work should go on as before`,
        `That there's a decision due on the 9th, and what goes on until then`,
        `That they can't discuss it, and that the supplier should ask the board`,
        `That it's very likely, and the supplier should start looking elsewhere`
      ],
      a:1
    }
  ]
}
);})();
