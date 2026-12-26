// Chapter 4, "The Door." No Cure, No Pay (PMP). Tamsin Pascoe narrates, first person, past tense.
(((window.HALCYON_DATA=window.HALCYON_DATA||{}).salvage=window.HALCYON_DATA.salvage||{}).full=window.HALCYON_DATA.salvage.full||[]).push({
  num: 4, part: `Part One: The Rock`, title: `The Door`, weeks: `One night`,
  tasks: [`R1`,`R8`,`P3`,`B4`],
  cast: [
    [`Jory Pascoe`,`Tamsin's twin. He keeps the log, and the coat.`],
    [`Zadie`,`Naval architect. She does her sums on her hand.`],
    [`Murdo MacAulay`,`Runs the only crane.`],
    [`Dov`,`Runs the divers. He's sitting on a hole.`],
    [`Bastian Selby`,`He owns the ship. He's come out to say thank you.`],
    [`Peg and Robbie`,`Tamsin's two riggers.`],
    [`Greer`,`The government's salvage officer. They made the supper.`]
  ],
  opening: [
        `They gave Inês twenty eight days.`,
        `That was the constable, in the hospital in Stornoway, reading it off a card. I'd told him about the captain and the lock, and he'd written it all down, and he had twelve other people who said it was her watch. So she could live on Skarra and go to the shop, and she couldn't come within sight of the ship. You can see the ship from everywhere on Skarra. She'd had to turn her chair around. She was drawing it instead, on Una's kitchen wall, every deck and every pipe. There was one locker she'd gone around twice, by the captain's cabin. She'd told the inspector about it, she said, and the inspector couldn't get to it either.`,
        `I had twenty three days left on mine.`,
        `It was Friday, about four in the afternoon, and it was lovely. There wasn't a breath. The rock was warm. The lenders had come in, so everybody'd had their wages, and I owed some people in London more than my dad ever earned. There'd been twenty new hands since Wednesday, from the yard in Stornoway, all in the same orange jackets, and I kept thanking the wrong one. A crane barge had come with them. It's a flat steel raft the size of a tennis court, with Murdo's crane on it, and it lay in the hollow at the bottom of our deck, tied to us by four lines.`,
        `Murdo was teaching me to say good morning in Gaelic. There was an old man on the pier at Skarra I wanted to be polite to. I'd said it to him every day since Tuesday, and he always took his hat off.`,
        `I was polite to everybody that week, except one. There's a man up at the rocket range, and he'd called Una three nights running about our lamps. He couldn't see Saturn. I'd told her to tell him he could come over here and look at it through my boot.`],
  lesson: {
    split: { before: "f4s6", two: [4,5,6,7,9] }, // two halves with story between (order.js lessonSplit)
    title:`Tamsin's Tide Book: what waits for what`,
    after:`f4s2`,
    storyAt:2,
    sections:[
      {
        h:`Five plans on one wall`,
        body:[
          `<!--story-->Front of the page: five plans, pinned up in a row, all of them good. Back of the page: two of them had the same crane at the same time. Nobody'd done anything wrong. They'd each just looked at their own piece of paper.`,
          `That's what an integrated plan's for. PMI calls it the integrated project management plan. It takes all the smaller plans, for scope, schedule, cost, quality, people, communication, risk, buying things and stakeholders, and it makes them into one. The smaller ones are called subsidiary plans. The people who'll do the work should write those, because they know it and because nobody keeps a promise somebody else made for them. You own the whole wall, and mostly you own the gaps between the pieces of paper.`,
          `So read across it. Don't read down. Reading down tells you if the diving plan's any good. Reading across tells you the diving plan and the crane plan both want Tuesday. You're after three things. Dependencies, where one plan needs something another one makes. Gaps, where everybody thinks somebody else has it. And whether the whole thing's still worth doing, because you can add five sensible plans together and get a daft one.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-wall.svg" title="Diagram: Read across, not down" alt="Four plans pinned side by side on one wall, with the days of the week down the side. Diving wants the crane on Tuesday. Buying wants the crane on Tuesday too. If you read down any one plan it looks fine. Read across and you see the clash. A gap shows on Thursday, where everybody thinks somebody else has ordered the paint. Reading across finds dependencies, gaps, and whether it's all still worth doing. The project manager owns the wall, and the people doing the work write the plans." w="640" h="820" say=""></prop>`,
          `Then say how you'll carry it out. That's the execution strategy. Will you do it in phases, with a stop to look between each? Will you hand it over in pieces? Will some of it be on a calendar and some of it on a board? On a hybrid job the agile team's release dates go on the same wall as everything else. A board covered in notes is a real plan for part of a job. The wall shows what the rest of the job's waiting for.`,
          `You don't write it once and frame it. You fill in detail as you learn it, and that's called progressive elaboration. When something changes, the plan changes too, and there's a number on it so people know which one they're holding. If two people are working off different copies you don't have a plan. You've got two rumors.`
        ],
        terms:[
          [
            `Integrated project management plan`,
            `One plan that joins all the smaller plans and baselines, owned by the project manager and built with the team.`
          ],
          [
            `Subsidiary plans`,
            `The separate plans for scope, schedule, cost, quality, resources, communication, risk, procurement and stakeholders.`
          ],
          [
            `Execution strategy`,
            `How the project will be carried out: in phases, in pieces, on a calendar, on a board, or a mix.`
          ],
          [`Progressive elaboration`,`Adding detail to the plan as more becomes known.`]
        ],
        exam:`If plans exist separately and nobody's checked how they fit, join them and look for clashes and gaps before work starts. After several changes, do it again. The project manager owns the joined up plan, and the people doing the work build it.`
      },
      {
        h:`What don't we know yet?`,
        body:[
          `Before you plan, write down what you'd need to know to plan it right. Then look at how much of that you've made up.`,
          `PMI's words are critical information requirements. They're the things you can't make a sensible choice without. How deep is it? Who's allowed to say yes? What does the law want? What does the company need reported, and how often? Sustainability's one of those now, and it's named in the exam outline. What'll this job burn, what'll it spill, what'll it leave behind, and who's going to ask us about it? If you've got to report your fuel every quarter, you want that in the plan on the first day. It's miserable trying to work it out backwards from receipts.`,
          `Some of what you don't know, somebody can tell you. Some of it nobody knows, and then you've got to go and find out. Agile teams have a word for that, a spike. It's a short bit of work with a fixed time on it, and the only thing it makes is an answer. You're not building anything. You're not fixing anything while you're there, either. You go, you look, you come back and you say.`,
          `You use a spike when the team can't size a job because there's something about it they've never done. If one person says two days and another says twenty, don't split the difference. They're guessing at the same hole. Send somebody to look down it. Give them a question, and give them a limit, an afternoon or a couple of days. Say nobody's ever joined the new till to the old stockroom system. One person gets till Thursday to see if the two will talk to each other. That's all they're doing.`,
          `It goes wrong when there's no limit on it. Somebody clever goes off to find out one thing and they're gone a week. It goes wrong when nobody wrote down the question too, because then they come back with an answer to a different one. So, one question, one person or two, and a clock. Then back to the list, and the real job gets sized right.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-spike.svg" title="Diagram: One question and a clock" alt="One person says two days, another says twenty. Don't split the difference: they're guessing at the same hole. Send somebody to look down it. That's a spike. It has one question, one person or two, and a time limit. Out of it comes an answer, not a product. Then it's back to the list, and the real job gets sized right." w="640" h="723" say=""></prop>`,
          `It's no good for everything. If you know how to do a thing and it's only dull, that's not a spike. That's putting it off.`
        ],
        terms:[
          [
            `Critical information requirements`,
            `What the project has to know to make its decisions, including what it must report, such as fuel use or emissions.`
          ],
          [
            `Spike`,
            `A short piece of work with a fixed time limit, done to answer a question or lower uncertainty, not to build the product.`
          ]
        ],
        exam:`When a team can't estimate because of something unknown, pick a short, time limited look at that one thing. Guessing, averaging the guesses or building it to see are the distractors. New reporting needs, such as sustainability, go into the plan's information requirements.`
      },
      {
        h:`How long will it take?`,
        body:[
          `Dov's sitting on a hole and you want a number. He'll give you one if you push. It'll be the one he thinks you want.`,
          `Ask whoever's doing it. They know, and they'll have to live with it. Then check what they've said against the last time anybody did one. Old logs are historical data, and somebody else's figures for the same sort of job are benchmarks. Use both, because memory's kind to people. There are four ways of getting to a number, and you'll need the names.`,
          `Analogous estimating is, it's like that one we did in March, and that took nine days, so nine, give or take. It's quick and it's rough, and it's the best you'll do early on. Parametric estimating uses a rate. We cut two meters an hour, there's fifty meters, so twenty five hours. It's as good as the rate is. Bottom up is where you break the job into all its small pieces, get a number for each, and add them up. It takes ages, and it's the closest.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-four.svg" title="Diagram: Four ways to a number" alt="Analogous: like that one in March, nine days, so nine, give or take. Quick and rough, for early on. Parametric: a rate times an amount. 50 meters at 2 meters an hour is 25 hours. It's as good as the rate is. Bottom up: add up all the small pieces. Slow, and the closest. Three point: best, likely and worst. It counts the bad day too." w="640" h="692" say=""></prop>`,
          `Then there's three point. You ask for three numbers. If it all goes well, what? Most likely, what? If it goes badly, what? Dov said two hours, four, and once it took ten. The beta formula, also called PERT, counts the middle one four times. Two, plus four fours, plus ten, is twenty eight. Divide by six and it's 4.7 hours. The other formula's called triangular and it's the plain average. Two and four and ten is sixteen, over three, so 5.3.`,
          `See what happened there. He'd have told you four. The bad day pulls it up to nearly five, because the bad day's a lot worse than the good day's good. When the high number's miles from the other two, there's something in the job that bites. Ask what it was, that time it took ten.`,
          `You can say how unsure you are, too. Take the low from the high and divide by six. Ten less two is eight, over six, so 1.3 hours. That's the standard deviation. Go that far each side of 4.7 and you've got roughly 3.4 to 6. You'll be inside that about two times in three. So what do you tell people? "About five hours, and it could be six." Don't tell them four. They'll write it down, and at four hours and one minute you're late.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-three.svg" title="Diagram: Two, four, and once it took ten" alt="A line from 0 to 12 hours. Three marks: best 2, likely 4, worst 10. Beta, which is also called PERT: 2 plus 4 times 4 plus 10 is 28, over 6 is 4.7 hours. Triangular: 2 plus 4 plus 10 is 16, over 3 is 5.3 hours. The standard deviation is 10 less 2, over 6, which is 1.3. A band from about 3.4 to 6 hours shows one of those each side of 4.7, and you'll land in it about two times in three. The bad day pulls the answer up past the likely one." w="640" h="721" say=""></prop>`
        ],
        terms:[
          [`Analogous estimating`,`Uses how long a similar past job took. Quick and rough.`],
          [`Parametric estimating`,`Multiplies a known rate by the amount of work.`],
          [`Bottom up estimating`,`Adds up estimates for every small piece. Slow and more accurate.`],
          [
            `Three point estimating`,
            `Uses a low, a likely and a high number. Beta or PERT: (O + 4M + P) / 6. Triangular: (O + M + P) / 3.`
          ],
          [`Standard deviation`,`For one activity, (P minus O) / 6. It shows how uncertain the estimate is.`]
        ],
        exam:`Look for which formula it names. Beta or PERT is the one with the 4 in it, divided by 6. Triangular is a plain average. The people doing the work give the estimate, and history checks it.`
      },
      {
        h:`What has to wait`,
        body:[
          `You can't put paint on a door you haven't hung. That's a dependency, and once you've written all of them down the order mostly sorts itself out.`,
          `The common sort is finish to start: this has to finish before that can start. There are three more. Start to start, they begin together. Finish to finish, they end together. Start to finish's so rare that you'll only see it on the exam. A lag's a wait you've got to leave in, like glue drying. A lead's a head start, where the next job can begin a bit before the last one's done. Some of these you can't argue with, because physics says so, and they're called mandatory. Some are only how you like to do it, and they're discretionary. Some depend on somebody outside, and those are external. Ask which sort it is before you try to move one.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-links.svg" title="Diagram: What has to wait for what" alt="Six small pictures of two bars, with a red line where one holds the other. Finish to start: the first has to finish before the second starts. It's the usual one. Start to start: the second can't start till the first has. Finish to finish: the second can't finish till the first has. Start to finish: the second can't finish till the first has started, and it's rare. A lag is a wait, like glue drying. A lead is a head start, where the second begins a bit before the first is done. Below: mandatory means physics or the law says so, discretionary means it's how you like to do it, external means it's waiting on somebody outside." w="640" h="769" say=""></prop>`,
          `Draw a box for each job and an arrow for each wait, and that's a network diagram.`,
          `<prop type="chart" kind="network" title="Laying a hall floor, in hours" nodes="Survey:1,Cut:3,Heat:2,Fit:2,Test:1" edges="Survey>Cut,Survey>Heat,Cut>Fit,Heat>Fit,Fit>Test" say="A network of five jobs. The survey takes 1 hour. After it, two jobs run side by side: cutting the boards, 3 hours, and warming the room, 2 hours. Fitting takes 2 hours and has to wait for both. The test takes 1 hour at the end."></prop>`,
          `Now add up every way through it. Survey, cut, fit, test is 1 and 3 and 2 and 1, which is 7 hours. Survey, heat, fit, test is 6. The longest way through is the critical path, and it's as soon as you can be finished. If anything on it's late, you're late. The heat isn't on it. It could take an hour longer and nobody'd notice, and that spare hour's called float, or slack.`,
          `To do it right you go through twice. Left to right first, and you write the earliest each one can start and finish. If two arrows go into a box, take the bigger number, because you've got to wait for the slow one. Then right to left from the end, and you write the latest each could finish and start without moving the end. If two arrows come out, take the smaller. Late start less early start is the total float. On the critical path it's nothing.`,
          `Free float's a bit different. It's how long a job can slip before it bothers the very next one. A job can have total float and no free float, because the slack belongs to the whole line, and if you use it up the person after you doesn't have any.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-float.svg" title="Diagram: Through it twice" alt="A network of five jobs for a shop sign. Strip takes 2 hours. Then two lines run side by side. The top line is Paint, 4 hours. The bottom line is Measure, 1 hour, then Cut, 1 hour. Both lines meet at Hang, 3 hours. Each box has early start and early finish on top, late start and late finish underneath. Strip 0 to 2, both ways. Paint 2 to 6, both ways. Hang 6 to 9, both ways. Those three are the critical path, 9 hours, with no float. Measure is early 2 to 3, late 4 to 5. Cut is early 3 to 4, late 5 to 6. Both have 2 hours of total float, but it's the same 2 hours. Measure has no free float, because if it slips Cut slips. Cut has 2 hours of free float, because Hang waits for Paint anyway." w="640" h="839" say=""></prop>`,
          `Tell people which line they're on. Somebody on the critical path who doesn't know it will go for a cup of tea. And look again after anything changes, because the longest line can move. A line with an hour to spare is one bad hour from being the one that matters.`
        ],
        terms:[
          [
            `Dependency`,
            `A link that says one activity waits for another. Finish to start is the most common. Can be mandatory, discretionary or external.`
          ],
          [`Lead and lag`,`A lead lets the next job start early. A lag makes it wait.`],
          [`Network diagram`,`A picture of the activities and the order they depend on.`],
          [
            `Critical path`,
            `The longest path through the network. It sets the earliest finish, and normally has no float.`
          ],
          [`Total float`,`How long an activity can slip without moving the end date. Late start minus early start.`],
          [`Free float`,`How long an activity can slip without delaying the next one.`]
        ],
        exam:`Write out every path and add it up. The longest is critical, even if it's got the smallest looking jobs in it. For float on one activity, use the longest path that goes through it and take that from the critical path.`
      },
      {
        h:`There's only the one crane`,
        body:[
          `The critical path thinks you've got as many cranes as you like. It only looks at what waits for what. It never asks who's holding the hook.`,
          `So you can have two jobs that don't depend on each other at all, and they still can't happen together, because they both want the crane. Or both want Murdo. Put that in and the plan gets longer, and a different line turns out to be the one that matters. The critical chain is that line: the longest way through once you've allowed for the people and the gear you've really got.`,
          `It treats spare time differently too. Everybody hides a bit in their own number. You say five days and you mean three, because you've been shouted at before. Then what happens? The work spreads out to fill the five, or you start late because there's plenty of time, and the spare's gone and nobody got any good out of it. With critical chain you ask for the honest number, and you take all those hidden bits and put them together where people can see them. That's a buffer.`,
          `There's one big one at the end, the project buffer, and it protects the date. Smaller ones, called feeding buffers, go wherever a side line joins the main one, so a late side job doesn't stop the important one. Then you don't nag people about every single task. You watch the buffer. If we're a third of the way through and we've used a third of it, that's fine. If we're a third of the way through and it's nearly all gone, it's time to do something.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-chain.svg" title="Diagram: Put the spare time where you can see it" alt="Two schedules. In the first, three jobs each have a faded end, which is spare time hidden inside. It gets used up and nobody gets any good from it. In the second, the same three jobs are cut to the honest number and run one after another, with one project buffer at the end that protects the date. It's about two thirds as long as the three hidden bits put together, so the whole line's shorter. A side job joins the main line through a smaller feeding buffer. Below, watch the buffer: a third of the way through and a third of it used is fine. A third of the way through and nearly all of it gone, do something." w="640" h="797" say=""></prop>`,
          `You've got to be decent about it or it won't work. If you ask for the honest number and then tell somebody off for missing it, you'll never get another one.`,
          `The practical bit's simple. Find the thing you've only got one of. Get everything ready for it before it's free, so it never stands there waiting on you. Then don't ask it to do two jobs at once. A crane that's shared between two crews by the hour isn't doing half of each. It's spending all day being moved.`
        ],
        terms:[
          [
            `Critical chain`,
            `The longest path once limited people and equipment are allowed for. It uses shared buffers instead of padding in each task.`
          ],
          [`Project buffer`,`Shared spare time at the end of the chain that protects the finish date.`],
          [`Feeding buffer`,`Spare time where a side path joins the critical chain.`]
        ],
        exam:`Critical path comes from the logic of the work. Critical chain adds limited resources and puts buffers in the schedule. If the question talks about hidden padding in each task, or one scarce specialist, think critical chain and watch how fast the buffer's being used.`
      },
      {
        h:`Getting it back sooner`,
        body:[
          `Somebody'll come in with wet hair and say can we have it a day earlier. There are two honest ways to do that without dropping any of the work.`,
          `Crashing means you pay for it. More people, a second shift, a faster boat. You only do it to jobs on the critical path, because speeding up anything else buys you nothing but a longer tea break. Start with the one that costs least for each day you save. That's the extra cost, divided by the days you get. Say one job costs $6,000 more and saves two days. That's $3,000 a day. Another costs $2,000 more and saves one day. Buy that one first. Then add up the paths again before you buy the next day, because another line may be the long one now.`,
          `Not everything can be crashed. Nine people can't dig one small hole, and glue doesn't dry faster because you've hired somebody to watch it.`,
          `Fast tracking means doing two things side by side that you'd planned one after the other. It doesn't cost much on the day. What it costs you is risk. You're starting the second job before you know the first came out right, and if it didn't, you'll be doing the second one twice. So it's good for getting ready for things, and laying things out, and ordering. It's a terrible idea for a test. If the first job's whole point is to find out if you've got it wrong, let it finish.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-crash.svg" title="Diagram: Pay for it, or risk it" alt="Two ways to finish sooner. Crashing: more people on a job on the critical path, so the bar gets shorter. It costs money. Pick the cheapest day first: $6,000 for two days is $3,000 a day, and $2,000 for one day is $2,000 a day, so buy that one. Then add up the paths again. Fast tracking: two jobs you'd planned one after the other, overlapping. It costs risk, because you may do the second one twice. Never overlap a test that tells you if you've got it wrong. If neither will do, ask whoever owns the scope what could go. That's a change." w="640" h="901" say=""></prop>`,
          `When there isn't time for either, you've got one more. Take something out. That isn't squeezing the schedule. It's changing the scope, so it isn't yours to do quietly. Go to whoever owns it with what'd go and what you'd gain, and ask.`,
          `On an agile team you hardly ever do any of this. The end of the sprint doesn't move, so if there's too much, some of it waits. It's the same choice, only it comes around every two weeks and it's got no drama in it.`
        ],
        terms:[
          [
            `Crashing`,
            `Adding resources to critical path activities to shorten them, cheapest day first. It costs money.`
          ],
          [
            `Fast tracking`,
            `Running activities side by side that were planned one after another. It adds risk and rework.`
          ],
          [`Crash cost per day`,`Extra cost divided by days saved.`]
        ],
        exam:`Crash the critical activity with the lowest cost for each day saved. Never one with float. Fast track when there's no money and the overlap's low risk. "More money available" points to crashing, and "no extra budget" points to fast tracking.`
      },
      {
        h:`Lock it, then ask`,
        body:[
          `There's no use measuring yourself against a plan that was different last week. At some point you stop drawing and you say, right, this is it.`,
          `That's a baseline. It's the agreed version, and it's what you measure yourself against. There's a scope baseline, a schedule baseline and a cost baseline, and PMI often bundles the three together and calls it the performance measurement baseline. You get there in order. The people doing the work give you their numbers, you put the order together, the people it touches look at it, and then somebody with the authority agrees it. Before that it's a draft, and you shouldn't be judged on a draft.`,
          `Without a baseline you can't say you're late. Late compared to what? You also can't see it move a day at a time, which is how it always goes.`,
          `After it's locked, a change has to be asked for. That's change control, and it's got pages of its own later. This'll do for now. Somebody asks. It gets written down as a change request. You find out what it'd do to the time, the money, the work, the risks and the people. Whoever's got the authority says yes or no. If it's yes, you change the plan and the baseline, and then you do the thing. In that order. The person who asked gets told either way.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-baseline.svg" title="Diagram: Ask before you move it" alt="A box with a padlock is the performance measurement baseline: scope, schedule and cost, agreed. Under it are five steps for a change, in order. One, write it down as a change request. Two, find out what it does to time, money, work, risks and people. Three, get a yes or a no from whoever has the authority. Four, if it's yes, change the plan and the baseline. Five, do it. Tell the person who asked either way. Being behind isn't a reason for a new baseline. Moving things around in a backlog, inside the release goal, doesn't need any of this." w="640" h="1013" say=""></prop>`,
          `It's the same for everybody. If the sponsor asks, it's a change request with a nicer coat on. And you don't fix a bad week by moving the baseline to where you've ended up. That's erasing the evidence. You only draw a new one when something real's been agreed: new scope, new money, a new date.`,
          `Agile works at a different height. The product owner can shuffle the backlog all day and nobody has to fill in a form, because shuffling it's the job. What's locked is the bigger stuff, the release date, the money and the goal. If a change stays inside that, get on with it. If it breaks it, ask. So on a hybrid job, lock the steady parts in detail and lock the agile parts at the level of the release. If you baseline every small story you'll spend your life explaining changes that don't matter.`
        ],
        terms:[
          [
            `Baseline`,
            `The plan everybody signed up to, for scope, schedule or cost. You compare the real thing to it, and nobody moves it without asking.`
          ],
          [`Schedule baseline`,`The agreed schedule, after the team's estimates and stakeholders' review.`],
          [`Change request`,`A written ask to change something that's been agreed.`]
        ],
        exam:`The order is: write the request down, assess the impact, get the decision, update the plan and baseline, then do it. Being behind isn't a reason for a new baseline. Moving items around in a backlog, inside the release goal, doesn't need a change board.`
      },
      {
        h:`Everybody else's boats`,
        body:[
          `You're never the only thing going on. The road crew's got its own job, and so has the electric company, and none of them have read your plan.`,
          `So you find out early what you're sharing. Which bits of my schedule are waiting on somebody who doesn't work for me? Those are external dependencies. Each one goes on your plan as a milestone, which is a marker with a date and no length, and it's got a name on it from their side as well as yours. Then you go and check on it. You don't wait for the day to find out. Talk to operations too, the people keeping the ordinary place running, because they've got a shutdown in August that they think everybody knows about.`,
          `When the projects belong to one program, their schedules get rolled into one master schedule, so if one slips the others can see it the same day.`,
          `Agile's got its own version, for when there are too many people for one team. A team works best at about ten or fewer. If you've got thirty you make three or four teams, and they share one product, one goal and one backlog. That's scaling. There are frameworks with names, like SAFe, LeSS and Nexus. You don't have to be able to run one. You need to know what they're all for. They keep several teams pulling at the same thing without tripping over each other.`,
          `The simplest piece of any of them's the scrum of scrums. One person from each team, standing up, a few times a week, or every day if things are moving fast. What's my team done? What's it doing next? And the question that matters most, what are we about to put in your way, or what have you got that we're waiting for? They don't report upwards. They sort it out between themselves and go back.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-scrums.svg" title="Diagram: One from each team" alt="Three teams in a row, each with its own colour. One person from each steps out to stand in a ring in the middle. That's the scrum of scrums. They say what my team's done, what's next, and the one that matters most: what are we about to put in your way, or what are we waiting for? They sort it out between themselves and go back. All three teams share one product, one goal and one backlog." w="640" h="775" say=""></prop>`,
          `It works for a mixed job as well. One team can be on a calendar and another on a board, and they can still send one person each to the same short meeting.`
        ],
        terms:[
          [`External dependency`,`Work that waits on somebody outside the project.`],
          [`Milestone`,`A marker on the schedule for an important point. It has no length.`],
          [
            `Integrated master schedule`,
            `One calendar that every project in a program feeds, so a slip in one shows up for the rest.`
          ],
          [
            `Scaling agile`,
            `Ways for several agile teams to build one product together, sharing one goal and one backlog.`
          ],
          [
            `Scrum of scrums`,
            `A short, regular meeting with one person from each team, about what each is doing and what's in the way between them.`
          ]
        ],
        exam:`If several agile teams keep blocking each other, pick the regular short meeting of one person from each team. If another project or a shutdown touches your work, find which activities depend on it first, then plan around them.`
      },
      {
        h:`A name on every line`,
        body:[
          `Two people each think the other one's ordered the paint. So there's no paint.`,
          `The plan isn't finished till there's a name on every line. For the bigger jobs there's a table, the responsibility assignment matrix, and the usual kind's called a RACI. Jobs down the side and people across the top. R is responsible, who does it. A is accountable, who answers for it. C is consulted, you ask them before. I is informed, you tell them after. There can be plenty of R's on a line. There's only ever one A. If you've got two, you've got none, and it'll come out at the worst moment. If a line's got no A, stop and find one.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-raci.svg" title="Diagram: One A on every line" alt="A small RACI for painting a shop front. Three jobs down the side and four people across the top: Ann, Bo, Cal and Di. Order the paint: Ann is accountable, Bo is responsible, Cal is consulted, Di is informed. Paint it: Ann is accountable, Bo and Cal are both responsible, Di is informed. Close the road: Ann and Di are both marked A, and the line's ringed in red, because if you've got two you've got none. Get them together, agree which one, and write it down." w="640" h="727" say=""></prop>`,
          `So what do you do if two people both think they're the A? You get them together, agree which one it is, and write it down where they can both see.`,
          `On an agile team you don't hand the jobs out. You put the jobs up and ask who wants which. People take their own, and there's one name on each. It's quicker than it sounds, and it finds things out. If nobody takes one, there's something wrong with it. It's too big, or it's dangerous, or nobody knows how. You'd never have learned that by giving it to somebody. The whole team still answers for the result together. The name only says who's got hold of it now.`,
          `You can use both on one job. Use a RACI for the parts that are fixed and cross between companies, and let people pull their own work inside each team.`
        ],
        terms:[
          [
            `RACI`,
            `A table of who's Responsible, Accountable, Consulted and Informed for each piece of work. One accountable person per line.`
          ],
          [`Responsibility assignment matrix`,`Any table that links work to the people doing it. A RACI is one kind.`]
        ],
        exam:`Two accountable people on one line is the mistake to spot. Settle it with them and write it down. In an agile team, members choose their own tasks, so an answer that has the project manager assigning each one is usually wrong.`
      },
      {
        h:`Something in the way`,
        body:[
          `Things get in the way. Mostly they're small and boring. A key, a signature, a part that's in the wrong town.`,
          `An impediment's anything stopping or slowing the team, and a blocker's one that's stopped it dead. A risk might happen. When it does, it's an issue, and you treat it differently from that minute. A risk you review. An issue you call somebody about. It goes in the issue log with a name on it, a date, and what's being done.`,
          `Before you do anything, work out what it hits. Not how annoying it is. What's waiting on it, what's waiting on that, and how long have we got? A thing that's stopped a job with three days of float can sit there till after lunch. A thing that's stopped the critical path can't sit there at all. So you rank them by what they're costing, and you go to the worst one first, even if somebody's shouting louder about another.`,
          `Then choose how to go at it. Can we take it away? Can we go around it? Can somebody else shift it, somebody with more pull than us? If all you can do is something temporary that keeps you moving, that's a workaround, and you write down that it's temporary, because they've got a way of staying.`,
          `Every so often there's one that stops everything. Then the whole team drops what it's got and goes at that one thing together, whatever their real jobs are. It's called swarming. Agile teams do it for a stuck item near the end of a sprint, or when something's broken that everybody needs. Say the shop's website goes down on the Saturday before Christmas. The people doing the new logo stop doing the new logo. It looks wasteful, eight people on one job, but the other seven jobs weren't going anywhere. The hard part's getting people to let go. Nobody likes leaving a thing half done, so tell them they can go back to it after.`,
          `<prop type="img" src="courses/salvage/figs/dia-c4-blocker.svg" title="Diagram: What's it stopping?" alt="Something's in the way. First, a note: a risk might happen, but this has, so it's an issue and it goes in the issue log with a name and a date. Then ask what it's stopping. If the job has three days of float, it can wait till after lunch. If it's on the critical path, go now. Then choose how to go at it: take it away, go around it with a workaround and write down that it's temporary, or ask somebody with more pull. If it's stopped the whole team, everybody swarms on that one thing. Then ask again tomorrow to check it's really gone." w="640" h="916" say=""></prop>`,
          `Then check it's really gone. Ask again tomorrow. A lot of things get called fixed because somebody's sent an email.`
        ],
        terms:[
          [`Impediment and blocker`,`An impediment slows the team. A blocker stops it.`],
          [`Issue log`,`The list of problems that have happened, with an owner, a date and what's being done.`],
          [`Swarming`,`The whole team working together on one item or problem until it's clear.`],
          [`Workaround`,`A temporary way to keep going when an unplanned problem hits.`]
        ],
        exam:`First work out the impact. Then act on the one that hurts the project most, which is often the one on the critical path. When one problem stops the whole team, the team swarms on it. Carrying on with separate tasks to look busy is the distractor.`
      }
    ],
    video:[]
  },
  scenes: [
    { id:`f4s1`, storyQuiet:true, domain:`Process`, task:`R1`, code:`R1.5`, title:`One hook`, q:`I've got five good plans, and two of them want the same crane at the same minute. What now?`,
      text:(s,all,G)=>[
        `<!--sfx:crane-hoist-->`,
        `I was underneath a pump. It was on Murdo's hook, about twenty feet up, going slowly around, and it weighed what a small car weighs.`,
        `Zadie was up at the front end of the ship with both her hands in the air, bringing it in. Right down at the other end there was a man in an orange jacket, and he wanted the hook as well, for a steel plate. Crane, four o'clock, it said on his plan. It said so on Zadie's too.`,
        `<span class="said" data-who="Murdo" data-tone="Raised, cheerful, harassed.">"I've only the one!"</span> Murdo shouted. The strap creaked.`,
        `We had five plans, pinned up in a row in the deckhouse. That's a steel box we'd bolted on along the ridge, with a stove in it. They were good, all of them. I'd read them on five different days.`,
        `Zadie waved it left. The man in the orange jacket waved it right. Murdo did a bit of each, and the pump came back over the top of my head.`],
      opts:[
        {t:`Let whoever asked for the crane first have it, so that nobody's standing around waiting.`, s:0, d:{trust:0,conf:-2,health:-4},
          after:`They'd both asked on Wednesday. We had quite a long talk about who'd asked first on Wednesday.`,
          why:`That settles one lift. There are four more plans on that wall that have never been looked at next to each other, and the next clash could be with somebody under it.`},
        {t:`Give the pump the crane now, and have the patch wait until that's been landed.`, s:1, d:{trust:1,conf:1,health:1},
          after:`The pump went down, and the plate went after it. At six we found out that the same crane was meant to be moving the barge.`,
          why:`You had to land that pump, and somebody had to go second. But you've fixed the clash you could see. The ones you can't see are still up on the wall.`},
        {t:`Land it, then put all five plans on one sheet and go looking for where they collide.`, s:3, best:true, d:{trust:4,conf:5,health:5},
          after:`I put my hand on my helmet, and Murdo set the pump down on the barge, where it wasn't over anybody. Then I had all five of those plans off the wall, and Zadie copied the lot on to the back of a chart, one line each, with the same clock along the top, and went down it with a ruler.<br><br> At nine that night we had Murdo down for a lift, and for standing watch, and for being asleep.<br><br> <span class="said" data-who="Murdo">"I could do two of those,"</span> Murdo said.<br><br> <span class="said" data-who="Zadie" data-tone="Dry, level, teasing.">"Which two?"</span> Zadie said. She still had the ruler in her hand. He went as red as his hair.<br><br> The patch went first, because it couldn't wait, and Zadie wrote a number one in the corner. If you had a piece of paper without a one on it, you were reading an old story.`,
          why:`Five good plans aren't one plan. Put them side by side against the same clock, and look for two jobs that want the same thing, and for one that's waiting on another. Somebody has to own the whole of it, and that's you. It's called an integrated plan.`},
        {t:`Leave the five as they are, since each of them was checked by whoever wrote it.`, s:0, d:{trust:0,conf:-3,health:-5},
          after:`They had been, and very carefully. Then somebody moved the hook, and somebody else had been about to lean on it.`,
          why:`Each plan's right about its own job. None of them says a word about the others, and that's where people get hurt. Checking them one by one won't ever show you that.`}
      ]},
    { id:`f4s2`, storyQuiet:true, domain:`Process`, task:`R1`, code:`R1.6`, title:`Two, four, ten`, q:`Dov says two hours, or probably four, and one of them took ten. What do I tell the boat?`,
      text:(s,all,G)=>[
        `Dov was sitting on the hole.`,
        `It was down at the back end, in the bottom of the pump space, where a seam had opened up. It was the size of a dinner tray, with the sea coming up through it, and he'd sat on it to see if he could slow it down. He could, too. Then he'd found out that he couldn't get off again. The water was on its way out, underneath, and it wanted to take him along.`,
        `<span class="said" data-who="Dov">"Is that my plate?"</span> Dov said. He was up to his chest.`,
        `<span class="said" data-who="Tamsin">"How long's it going to take?"</span> I said.`,
        `<span class="said" data-who="Dov">"Two hours, if it fits,"</span> Dov said. <span class="said" data-who="Dov">"Four, probably."</span> He shifted about a bit, and the hole made a noise. <span class="said" data-who="Dov">"One took ten."</span>`,
        `I needed to know, because it was quarter to five. By five there wouldn't be enough water over the lip, and the last boat was hooting at us. I had a skipper with his engine in gear, and twenty people looking at me with their bags on.`],
      opts:[
        {t:`Wait until he's made a start on it, because any number I give out now is a guess.`, s:0, d:{trust:-1,conf:-3,health:-2},
          after:`The boat didn't wait. It went, with everybody on it, and at nine thirty there were three of us trying to hold up a steel plate.`,
          why:`Of course it's a guess. He's given you three of them, off real jobs, and that's plenty to work with. People still have to choose, and they'll do it with no number at all if you don't give them one.`},
        {t:`Use all three. Tell them nearly five hours, and tell them about the ten as well.`, s:3, best:true, d:{trust:5,conf:6,health:4},
          after:`Zadie did it on the back of her hand. The two, and the ten, and the four counted four times over, because four was the likely one. <span class="said" data-who="Zadie">"Four point seven,"</span> Zadie said.<br><br> So I went up and told them nine thirty, near enough, and I told them it might be three in the morning. Twelve of them went home. Eight took their bags off again, and they knew what they'd said yes to.<br><br> Selby had only come out to thank Dov for getting Inês back. He'd got talking to a welder about a horse, so he missed the boat.<br><br> Then we went and got Dov. It took four of us.`,
          why:`One number hides what he told you. Take the good day, the bad day and the likely one, count the likely one four times, and divide by six. That's a three point estimate. Then say how wide it is. People can plan for a bad night if you tell them there might be one.`},
        {t:`Tell them four hours, as that's his likely one, and say it might run over a bit.`, s:1, d:{trust:2,conf:1,health:2},
          after:`They heard four. Nobody ever hears the bit that comes after it. By nine they'd all started looking at their watches.`,
          why:`It's his most likely number, so it's not a bad one. But the bad day's a lot further off than the good day is, and that ought to pull it up. "A bit" isn't what ten hours is.`},
        {t:`Tell them two hours, since people get on with it if the number's a little tight.`, s:0, d:{trust:-4,conf:-4,health:-3},
          after:`He heard me. He was sitting in the sea, and he looked at me as if I'd sat on him.`,
          why:`Two's what happens if everything goes right. You'd be telling people something you know isn't so, and the next time he gives you a number he'll make it a big one, to be safe.`}
      ]},
    { id:`f4s3`, storyQuiet:true, domain:`Process`, task:`R1`, code:`R1.3`, title:`Twenty minutes`, q:`The gale's six hours early, and there are three things we don't know. What do I do with twenty minutes?`,
      text:(s,all,G)=>[
        `The first gust took the deckhouse door off, and Jory was holding the handle.`,
        `It didn't take him far. It dropped him on the hatch with the door on top of him, and he got out from underneath and looked at his sleeve. That coat had been in the sea on Sunday. It had dried on Tuesday, as stiff as a board, and he still had it on.`,
        `<span class="said" data-who="Jory">"It's a good coat,"</span> Jory said.`,
        `<!--sfx:radio-squelch-->`,
        `It was ten to six. Una came on the radio, and she didn't do the lamb. <span class="said" data-who="Una" data-tone="Level, quick, plain.">"That gale's not at midnight, Miss Pascoe,"</span> Una said. <span class="said" data-who="Una">"It's past Barra now. You'll have it by eight."</span>`,
        `We had one hour of daylight. We had a new plan with a one in the corner, and everything on it began with the words, at midnight.`,
        `Which way was the wind going to go? How big was the sea going to get in here? And what would the barge's lines stand? They were all shouting at once, and the rope around my waist was standing straight out sideways.`],
      opts:[
        {t:`Send three people to look at those, and work out the plan once they've all come back.`, s:1, d:{trust:2,conf:1,health:1},
          after:`Two of them were quick. The third one kept on finding things. By the time I had all three it was dark, and I'd still not planned anything.`,
          why:`It's right to go and look. But you didn't say how long they had, or that they were only finding out, so one of them's stopped to fix something. Give it a hard stop.`},
        {t:`Get all hands on to the barge's lines now, as they'll want doubling up whatever happens.`, s:0, d:{trust:1,conf:0,health:-3},
          after:`Forty minutes, that took. They'd doubled up the two at the front, and the wind was going to come from behind.`,
          why:`It feels better to be doing something. You've used up the daylight on a guess, though, when somebody could've told you in twenty minutes which two lines mattered.`},
        {t:`Plan for the worst of all three, so that nothing can happen that's worse than that.`, s:0, d:{trust:-1,conf:-2,health:-3},
          after:`The worst of all three was getting off the ship. So we'd have got off, and there'd have been nobody there to hold on to it.`,
          why:`If you plan for the worst of everything, you'll run out of people before you run out of plan. Twenty minutes of looking tells you which one to be frightened of.`},
        {t:`Send one person to each for twenty minutes, only to find out and not to fix anything.`, s:3, best:true, d:{trust:4,conf:5,health:6},
          after:`Peg took the wind. Murdo wanted the sea, and I still had his slate from Sunday in my jacket, so I gave it to him to count on. He turned it over. It said LATER on the back of it, very faint, and he looked at me, and he didn't ask.<br><br> I took the lines. I went around that barge on my stomach with a lamp in my teeth. Four lines and four shackles, and each shackle's got a steel pin through it, and each pin's got a piece of wire through it, so that it can't undo itself. I put my hand on every one. They were all right.<br><br> At ten past six we were all back. North by nine, Peg said. That'd put it right behind the barge.<br><br> <span class="said" data-who="Murdo">"And there's six minutes between the sets, not nine,"</span> Murdo said. <span class="said" data-who="Murdo">"And five in a bunch. I counted it twice. I didn't like it."</span>`,
          why:`When you don't know enough to plan, buy a small bit of knowing. One question each and a hard stop, and nobody's to fix anything while they're out there. On an agile team it's called a spike. Then you plan again, with what they've brought back.`}
      ]},
    { id:`f4s4`, storyQuiet:true, domain:`Process`, task:`R8`, code:`R8.5`, title:`Peaches`, q:`Barge, pumps, patch, power, people. The light's going. What order do they go in?`,
      text:(s,all,G)=>[
        `The generator went off next to my head. It sat out on the deck, under a tarp, and a wave had got in under there with it. There was a bang, and a lot of blue, and then there was Robbie, sitting down, with no eyebrows.`,
        `He said he was fine. He said it a little loud.`,
        `So we had the spare one running, on about half of what we needed, and all the lamps had gone the color of tea. Greer had made supper. That was out of cans, in a pan, on a stove that was trying to leave through the doorway. We ate it standing up, holding on. Selby had a can of rice pudding, and he had his feet braced against the bench, and he was having a lovely time.`,
        `There was a draft down my neck, where the door used to be. He reached across, with his mouth full, and he turned my collar up and tucked it in, as if he'd been doing it for years. He had big warm hands. It was a long time since anybody had looked after my neck.`,
        `He didn't take the hand away. His thumb had stopped under my ear, where your pulse is, and he looked as surprised about it as I was. I could have moved. My whole neck had gone warm, and with his thumb there he must have felt it.`,
        `<span class="said" data-who="Selby" data-tone="Low, warm, private.">"I got your letter,"</span> Selby said.`,
        `Jory looked up from his can. <span class="said" data-who="Jory" data-tone="Mild, curious.">"What letter?"</span> Jory said.`,
        `<span class="said" data-who="Tamsin" data-tone="Too quick, too light.">"An invoice,"</span> I said, and I took a great interest in my spoon.`,
        `I'd sent Selby his note, a little late. He'd asked me for one on the Tuesday, just a line every evening, what I'd done and what I was going to do next. On the Tuesday I'd put that there was one thing I couldn't tell him yet, and he'd written back, thank you for saying. There wasn't any harm in it. But that was the first lie I'd told my brother since he picked up my rope, and I could still feel where the hand had been.`,
        `<span class="said" data-who="Zadie">"There are five jobs,"</span> Zadie said. <span class="said" data-who="Zadie">"The barge, the pumps, the patch, the power. And people. What's first?"</span>`,
        `Well, the patch was, Dov said. The pumps were, the engineer said, and the lamp went out over his head.`],
      opts:[
        {t:`Line them up by which one's waiting for which, with people waiting for nothing.`, s:3, best:true, d:{trust:4,conf:5,health:5},
          after:`There were five cans left, so I put them in a row along the bench and held on to them. Peaches, that was the patch. What was the patch waiting for? Power, Dov said, he couldn't weld in the dark. The pumps were waiting for power as well.<br><br> And what was power waiting for? It was waiting to be somewhere dry. There's a room low down at the back of the ship where her own generators used to live, all steel, with a real door on it, and we had two sets that would go through the door. So it was power first, then pumps, then peaches. The barge was only waiting for daylight, and we had half an hour of that.<br><br> <span class="said" data-who="Jory">"Who's the soup?"</span> Jory said.<br><br> <span class="said" data-who="Tamsin">"That's people,"</span> I said. I took that one out of the row and put it in my pocket. <span class="said" data-who="Tamsin">"If she breaks loose it's people off, then a line on, then power. Nobody stops to think."</span><br><br> They all said it back to me with their mouths full. Zadie crossed out the one in the corner of the chart and put a two. When I looked around again there was a gap, and it turned out Robbie had eaten the pumps.`,
          why:`Ask of each job, what's it waiting for? That's a dependency, and once you've got them all the order nearly writes itself. What can't start yet drops back, and what holds up the most comes forward. Getting people out of danger never waits behind a job.`},
        {t:`Start with the quickest one, so that we've got something finished before it's dark.`, s:0, d:{trust:1,conf:-1,health:-3},
          after:`The quickest was the pumps. We moved them, and we plugged them in, and there was nothing coming out of the plug.`,
          why:`A quick win's a nice thing on a quiet day. It doesn't help if the job can't work until a slower one's been done. Look for what's holding up the others.`},
        {t:`Put the power first, get that going, and see what the other four need after that.`, s:1, d:{trust:1,conf:2,health:2},
          after:`We got the power in. By then it was pitch dark, and nobody'd been near the barge.`,
          why:`Power was the right one to start on, because two others hang off it. But what about the barge? That didn't need power, it needed daylight. You'd have seen that if you'd laid out all five.`},
        {t:`Start all five at once, as there are enough of us here to put four people on each.`, s:0, d:{trust:-1,conf:-2,health:-5},
          after:`Four people stood around the patch in the dark, holding a welding torch, and waited for the other four.`,
          why:`More hands won't help a job that's waiting for another one. You've got people standing around in the places where they could get hurt, and the thing they all need has only four on it.`}
      ]},
    { id:`f4s5`, storyQuiet:true, domain:`People`, task:`P3`, code:`P3.7`, title:`Mine`, q:`Two people each thought the other one had the barge's lines. How do I sort out who's got them?`,
      text:(s,all,G)=>[
        `<span class="said" data-who="Tamsin">"Who's got the barge?"</span> I said.`,
        `<span class="said" data-who="Rigger">"Me,"</span> Peg said, and a man in an orange jacket said it too, in the same breath. He'd seen her down there at seven, so he'd gone and had his soup. She'd seen his jacket.`,
        `So for an hour there hadn't been anybody on it at all, and there went Murdo and five of them, over the rail and on to the barge, to put a second anchor down. I'd said ten minutes.`,
        `Eight o'clock, this was, and black. We went down the deck on a rope, the three of us, to the bottom rail, where the lines came in, and when the barge lifted they went slack and lay down in the water. When it dropped they came up out of there as straight as a ruler, with the spray jumping off them. You don't stand near that. If it breaks, it doesn't fall down, it comes back.`,
        `I was telling the man that. I had my left boot in a loop of the spare. I hadn't looked. The barge dropped.`,
        `Peg hit me in the chest with her whole arm. I went down on my back, and the loop went shut where my foot had been. It had the heel off my boot, as neat as you like.`],
      opts:[
        {t:`Put Peg on all four of them, as she's been doing this for longer than any of us.`, s:0, d:{trust:1,conf:-1,health:-3},
          after:`She'd have done it, too. She got to the third one, and the first one was around a corner, and there was nobody there to tell her about it.`,
          why:`She's the best you've got, and there's one of her. Four lines need four pairs of eyes. You've swapped nobody having it for one person having too much.`},
        {t:`Ask who wants which one, then have each of them say theirs back out loud.`, s:3, best:true, d:{trust:6,conf:3,health:5},
          after:`I was still on my back. <span class="said" data-who="Tamsin">"There's four of them,"</span> I said. <span class="said" data-who="Tamsin">"Who wants which?"</span> Peg had one, because it was the worst, and because she was mad. The orange jacket put his lamp on two, and he said it, and then he said it again louder. <span class="said" data-who="Lad">"Three's mine,"</span> Robbie said. He'd come down with no eyebrows and another coil on his shoulder. I hadn't asked him to. He bent down and he put his lamp on the shackle. <span class="said" data-who="Lad">"It's got its wire in,"</span> he said. That left four. <span class="said" data-who="Selby">"Will I do?"</span> Selby said. I'd forgotten all about him. He had the rail in his bad arm, and he was in his good shoes, wet to the knee. I said did he know what he was doing? <span class="said" data-who="Selby">"Four,"</span> Selby said. He got down behind the rail post and put his lamp on it, and he didn't take his eyes off it. If it went slack and stayed slack they were to shout. They weren't to go and look. So I had four names now, and I could have told you all four in the dark.`,
          why:`When a job belongs to two people it belongs to nobody. Let them pick, because you look after a thing better if you've chosen it, and then get it said out loud, so that everybody knows whose it is. On an agile team the people doing the work are the ones who take it.`},
        {t:`Pick four people for it myself, one to a line, and go back around to check on them.`, s:1, d:{trust:2,conf:2,health:3},
          after:`It worked. I'd put the orange jacket on number one, though, and he told me later on that he can't see a thing out of his left eye.`,
          why:`One name to one line is what you needed, so that's most of it. But they know things that you don't, about their eyes and their knees and the job. Ask, and they'll tell you while they're choosing.`},
        {t:`Tell everyone to keep an eye on all four, so that there's always somebody looking.`, s:0, d:{trust:-1,conf:-2,health:-5},
          after:`Everybody said they would, and I expect every one of them thought about it.`,
          why:`That's how you got here. If it's everybody's, each of them thinks somebody else has just looked. Put a name on each one, and make sure that they've heard it come out of their own mouth.`}
      ]},
    { id:`f4s6`, storyQuiet:true, domain:`Process`, task:`R8`, code:`R8.7`, title:`Three tries`, q:`The shackle's gone, and there are six people on that barge. Do we stick to what we said at supper?`,
      text:(s,all,G)=>[
        `<span class="said" data-who="Lad" data-tone="Raised, urgent.">"Three!"</span> Robbie shouted. <span class="said" data-who="Lad" data-tone="Raised, breathless.">"Three's slack! Three's slack!"</span>`,
        `It was twenty to nine. I looked up, and something the size of my fist went past my ear and hit the deck behind me hard enough to ring it. That was the shackle.`,
        `The barge had been hanging on four lines, and now it had three, and it swung. It put the whole of itself on number one. Peg threw herself flat, and one went over the top of her with a crack that I felt in my teeth. Then two went.`,
        `That left Selby's. The barge came around on the end of it like a gate. It hit us, and it went off again to have another try. There were six people on there. It had been ten minutes for half an hour. I could see Murdo, up in the crane, with his arm through the seat.`,
        `Zadie was in my ear, saying if it caught us further along it'd have the generators. The engineer wanted to go and get a line on it first. The man in the orange jacket had started down the rope by himself.`,
        `People off, a line on, then power. That's what I'd got everybody to say, with their mouths full.`],
      opts:[
        {t:`Get a new line on it first, as they're safer on a barge that's been tied up.`, s:0, d:{trust:-3,conf:-1,health:-5},
          after:`It would've taken nine minutes to get a line on that. Selby's line had about six left in it.`,
          why:`You settled this in the warm, when you could think. Nothing's happened that makes a line better than getting people off, and changing it now means half of them are doing the old order.`},
        {t:`Do it as it comes, since nobody could have known at supper that it'd go like this.`, s:0, d:{trust:-2,conf:-4,health:-4},
          after:`Three people threw it a rope, all from different places. One of the ropes was tied to one of the others.`,
          why:`It has gone faster than you thought, and the order still holds. If everybody makes up their own, you've got no way of telling who's late or what to do about it.`},
        {t:`Stick to it. Put a time on each step, and shout out as soon as one of them slips.`, s:3, best:true, d:{trust:4,conf:4,health:6},
          after:`<span class="said" data-who="Tamsin" data-tone="Shouted, sharp.">"People off!"</span> I said. <span class="said" data-who="Tamsin">"Six minutes, one a minute. Peg, you've got the clock."</span> The barge came in and rode up the bottom of the deck. It stopped there for about as long as it takes to say so, and a woman in an orange jacket stepped off it as if it had stopped for her. Then it dropped ten feet. The next one wouldn't come, he had both arms around a post. So the next time it was up I jumped, and I landed on my hands, and I took his fingers off that post one at a time and I threw him at Peg. <span class="said" data-who="Rigger" data-tone="Raised, level, clear.">"Two off, two minutes,"</span> Peg shouted. Murdo was still up there, with a big wrench. He wasn't leaving that crane loose to swing around over people. How long? Two minutes, he said. I yelled it across. <span class="said" data-who="Tamsin" data-tone="Shouted, clear.">"Slip! Two minutes, on the crane!"</span> <span class="said" data-who="Rigger" data-tone="Raised, level, clear.">"Eight, then,"</span> Peg shouted, and I heard it go up the deck, from one to the next. Eight. Eight. The one with the new line stopped where he was, and he waited for eight.`,
          why:`You made the order when you could think, so run it. Put a time on every step, watch the real thing against it, and the moment one's late say so, and say how late. Then everybody who's waiting on that step can move theirs. Being late's all right. Being late in secret isn't.`},
        {t:`Stick to it, get them moving, and tell the rest of them how it's gone when it's over.`, s:1, d:{trust:2,conf:2,health:1},
          after:`We had five of them off. Then somebody up the deck threw the new line, two minutes early, and it landed on the sixth.`,
          why:`It's the right order. But the people further along are waiting on you, and they were counting. If a step's going to be late they need to hear it now, not afterward.`}
      ]},
    { id:`f4s7`, storyQuiet:true, domain:`Process`, task:`R8`, code:`R8.2`, title:`Good shoes`, q:`There are two men in the water, and three crews who all want to be on top of them. Who goes when?`,
      text:(s,all,G)=>[
        `The fifth one was a deckhand. He was about twenty, and he had a cold. I said go, and he went, only the barge went the other way. He was standing on nothing at all, looking at me. Down he went between the two hulls. I was still looking at the place when it shut.`,
        `Somebody ran past me. He was running down a sixty degree deck in the dark. He'd sat Robbie down behind number four as he went by, and patted him on the helmet, and he held his nose and he jumped in feet first, in his good shoes.`,
        `<span class="said" data-who="Rigger">"That's the owner,"</span> Peg said.`,
        `The barge swung off again. There wasn't anybody there. I'd got back across to our side by then, and I don't remember doing it.`,
        `And that's when they all turned up. We'd been shouting for help since twenty to nine, and it all arrived together. There was a helicopter with a big white light, and a lifeboat came in over the lip on the back of a sea, where there shouldn't have been the water for it, and there was the tug I'd called myself. They'd all seen the same hole. The helicopter was blowing the lifeboat on to the barge. The tug had a man up at the front with a line in his hand, and the lifeboat was where he wanted to throw it. I had three captains in one ear, being very polite, and nobody could hear a word.`],
      opts:[
        {t:`Fixed turns run by the coastguard, with one voice from each on who's in whose way.`, s:3, best:true, d:{trust:4,conf:5,health:6},
          after:`I had the coastguard on my other radio, and I asked her to be horrible to them.<br><br> <span class="said" data-who="Coastguard">"One at a time, my loves,"</span> the woman in Stornoway said. <span class="said" data-who="Coastguard">"Helicopter, go up high and hold your light still. Lifeboat, you've got ten minutes. Tug, you're after that. Then I want one voice off each of you. Done, doing, and who's in your way."</span><br><br> So the light went up, and the wind went with it, and it all lay down a bit, and there he was. He wasn't where any of us had been looking. If you fall in you swim for the ship, anybody would, and it kills you. Selby had gone the other way. He was fifty yards out in the open, on his back, with that lad's head on his chest, kicking.<br><br> At ten minutes the lifeboat had two aboard, and nothing in its way. The helicopter wanted Murdo next, and the tug said it'd wait. That was the only turn anybody moved. They had him off the top of the crane by his collar, and hung him up on our ridge to dry.<br><br> The tug threw its line last. It broke, and the barge went up on the lip and stuck there, and I've never been so glad to see something run aground.`,
          why:`They don't work for you and they've each got their own way of doing things, so you can't write one plan for all three. Fix the turns, and then have one person from each say what's done, what's next and who's in their way. That last one's the only reason to move a turn. It's called a scrum of scrums.`},
        {t:`Give the lifeboat the whole of it, as they're lower down and they'll see them first.`, s:0, d:{trust:0,conf:-1,health:-4},
          after:`The light went away with the helicopter. It's very hard to see anybody, from a lifeboat, in the dark.`,
          why:`They should have the first go. But they needed that light, and the barge still had a man on it and nobody holding it. You need all three of them, they just can't all be there at once.`},
        {t:`Give each of them a turn, and have them call me whenever they'd like it changed.`, s:1, d:{trust:2,conf:2,health:2},
          after:`They did call me. I had my arm around a post at the time. I got two of them, and I never heard the tug.`,
          why:`Taking turns is right. You've made yourself the only road through, though, and you've got a barge to get people off. Let the coastguard hold it, and get them to talk to each other.`},
        {t:`Bring all three of them in together, because there's no time left to take turns.`, s:0, d:{trust:-1,conf:-3,health:-7},
          after:`The helicopter pushed the lifeboat into the side of the barge. There was a crunch, and then there were three crews looking for a way out of there.`,
          why:`It looks quicker, and they're all stopping each other. Two men can't be picked up by three crews. One clear go each gets there sooner than everybody pushing.`}
      ]},
    { id:`f4s8`, storyQuiet:true, domain:`Business Environment`, task:`B4`, code:`B4.1`, title:`Has anybody seen a shoe?`, q:`The barge has come through the side, and everybody's gone back to the job they were on. What do I do?`,
      text:(s,all,G)=>[
        `<span class="said" data-who="Selby" data-tone="Mild, polite, tired.">"Has anybody seen a shoe?"</span> Selby said. <span class="said" data-who="Selby">"It's brown. It's a left."</span>`,
        `The lifeboat had kept the lad, with a broken collarbone. They'd put Selby back with us, because he'd asked them to, and people do what he asks. He was sitting on the bench in Greer's blanket with one bare foot. He might have been asking in a shop. Somebody went, and then we'd all gone. Jory had missed it. He'd slipped out for something. Greer had to sit down, they were laughing so hard. Murdo was crying into the peaches.`,
        `<span class="said" data-who="Tamsin">"Where did you learn to do that?"</span> I said.`,
        `<span class="said" data-who="Selby">"Do what?"</span> Selby said, and he did the blanket up like a coat, and he got it wrong and had to start again.`,
        `It was twenty to twelve. Robbie wasn't laughing. Three had been his. Dov had been down the deck on a rope with a lamp, and he came in and he opened his hand, and it was the shackle pin. It hadn't snapped, or bent.`,
        `<span class="said" data-who="Dov" data-tone="Low, level, slow.">"No wire,"</span> Dov said. <span class="said" data-who="Dov">"It's been undone."</span>`,
        `I'd had my hand on that wire, and so had Robbie, with his lamp on it. I looked along the bench. There were nineteen people on it, all still with their spoons, and most of them I'd known since Wednesday.`,
        `<span class="said" data-who="Rigger">"Where's the barge?"</span> Peg said.`,
        `We'd left it stuck on the lip. All that time the tide had been coming up under it, and we'd been looking for a shoe.`,
        `It came in at the back end. The bench went one way and I went the other, and there was a long, slow, tearing noise, and then I could hear the sea, and it was indoors. And they ran. The patch crew ran to the patch. The pump crew ran to the pumps. They all had a job, and they went and did it.`],
      opts:[
        {t:`Let each crew finish off its own job, since they're all so nearly there with them.`, s:0, d:{trust:0,conf:-2,health:-7},
          after:`They finished the patch. It was a lovely tight patch, in a room with one wall gone.`,
          why:`Those jobs made sense ten minutes ago. Everything on the ship has just changed, and nobody's told them. When one thing can sink the rest of it, the rest of it can wait.`},
        {t:`Take half of them off for the flood, and leave the other half on what they're doing.`, s:1, d:{trust:1,conf:1,health:0},
          after:`Half of them weren't enough. The other half had the pumps going beautifully, right up until the pumps stopped.`,
          why:`You've seen that the flood comes first, and you've only half believed it. If the power goes, there's no pumping and no patching. Put everybody on it and pick the others up afterward.`},
        {t:`Send all of them to the hole, as it'll only go on filling until that's been shut.`, s:0, d:{trust:1,conf:-1,health:-6},
          after:`You could've parked a van in it. Twenty people stood and looked at it, one of them with a mop, bless him, and the water went past them and on down the passage.`,
          why:`Everybody on one job is right. It's the wrong one. You can't shut that hole tonight, so find out where the water's going next, and get there before it does.`},
        {t:`Everybody drops everything. Then we find the next thing it'll hit, and all go there.`, s:3, best:true, d:{trust:4,conf:4,health:6},
          after:`<span class="said" data-who="Tamsin" data-tone="Shouted, firm.">"Put it down!"</span> I shouted. <span class="said" data-who="Tamsin">"All of it! Whatever you're holding!"</span> You could hear it all going down, wrenches, and somebody's bucket. <span class="said" data-who="Tamsin">"Zadie, where's it going?"</span> She was down there already. She'd gone toward it, she's an architect, they're not well. She was in the passage outside the generators, and I could hear it around her knees. <span class="said" data-who="Zadie">"The switchboard,"</span> Zadie said. It's a gray steel cupboard, next door, and it had all the lights plugged into it and every pump on the ship. <span class="said" data-who="Zadie">"If that goes, they all go. She'll fill right up, with us in her."</span> I said how long? I heard her breathe in. <span class="said" data-who="Zadie" data-tone="Quiet, level.">"Four minutes,"</span> Zadie said. She didn't say about. <span class="said" data-who="Tamsin">"Can I get everybody out in that?"</span> I said. <span class="said" data-who="Zadie" data-tone="Quiet, level.">"Half of them,"</span> Zadie said. The switchboard, then.`,
          why:`When something changes that could stop all of it, everybody comes off what they're doing and goes on to that, even if they're nearly done, and they'll always be nearly done. On an agile team it's called swarming. Look past the thing that's just happened, too. Ask what it's going to hit next, because that's the one you can still do something about.`}
      ]},
    { id:`f4s9`, storyQuiet:true, domain:`Process`, task:`R1`, code:`R1.7`, title:`Seven into four`, q:`It's five jobs and seven minutes, and we've got four. Where do I find the other three?`,
      text:(s,all,G)=>[
        `A long steel passage, picture that, on its side, with the sea running down it. The generators were in the room at the end. There's a watertight door on that room, as thick as my arm, and on this side of it was the gray cupboard with a red light on. So shut the door, you'd think. There were nine cables going through it, and a hose.`,
        `There were eleven of us down there by then. Lamps all over the place. It was over my knees, and that cold it bit. I had my good socks on, as well.`,
        `<span class="said" data-who="Zadie">"There's the old generator up on deck,"</span> Zadie said. She had her hand up in my lamp, she was doing it on her fingers. <span class="said" data-who="Zadie">"Swap the pumps over to that, two minutes. Get the cables out of the door, two. Shut these ones down properly, one. Count everybody. One. Then the door. One."</span>`,
        `She'd run out of hand.`,
        `<span class="said" data-who="Zadie">"That's seven,"</span> Zadie said.`,
        `At the far end a piece of the wall folded in, quite slowly, and through came a stove. The man next to me said something. It was to his mother.`],
      opts:[
        {t:`Get going and do it as fast as we can, since it takes time just to stand and count.`, s:0, d:{trust:1,conf:-2,health:-6},
          after:`We were quick. We did the best four minutes of my life, and at the end of it we still had three minutes to go.`,
          why:`Seven minutes done fast is still about six. Try it with a boiled egg. Ten seconds of looking at the order gets you more than running does. Find what can happen side by side, and what doesn't need to happen at all.`},
        {t:`Leave out the count, as we can all see who's down here and it'd save us a minute.`, s:0, d:{trust:-5,conf:-1,health:-5},
          after:`We could all see who was there. That's the thing about counting. It's for the ones you can't see.`,
          why:`You do need to drop something. That's the only one of the five that's about people. If you're about to shut a door that won't open again, it's the last thing you'd leave out.`},
        {t:`Run the pumps with the cables, side by side, then leave the generators to the sea.`, s:3, best:true, d:{trust:3,conf:5,health:7},
          after:`<span class="said" data-who="Tamsin">"Do the pumps want the same hands as the cables?"</span> I said. They didn't. One was the engineer, up the ladder. The other one was only backs. <span class="said" data-who="Zadie">"All but the big one,"</span> Zadie said. <span class="said" data-who="Zadie">"That's live till he's done."</span> Right, so the big one last. <span class="said" data-who="Tamsin">"Then that's two minutes for the both of them. What happens if we don't shut the generators down?"</span> <span class="said" data-who="Zadie" data-tone="Level, plain.">"They'll drown,"</span> Zadie said. <span class="said" data-who="Zadie" data-tone="Level, plain.">"They'll be scrap."</span> <span class="said" data-who="Tamsin">"Do they take us with them?"</span> <span class="said" data-who="Zadie">"No."</span> <span class="said" data-who="Tamsin">"And their oil?"</span> <span class="said" data-who="Zadie">"It stays in the room,"</span> Zadie said, <span class="said" data-who="Zadie">"if the door's shut."</span> They'd come on Wednesday, those two. I hadn't finished paying for one of them. <span class="said" data-who="Tamsin">"Leave them,"</span> I said. So it was two, and one for the count, and one for the door. She folded her fingers down, and she looked at what was left. Four. Nothing over. I'd have liked there to be something over.`,
          why:`Add it up before you start, and find the gap while you can still do something about it. Then look for jobs you'd planned one after the other that could overlap. That's called fast tracking. It saves time and it adds risk, so ask what the second job still needs from the first. And look for something you can leave out, and say what that's going to cost you.`},
        {t:`Do the pumps and the cables side by side, and make the rest of it up as we go.`, s:1, d:{trust:1,conf:3,health:2},
          after:`That got us to five. We were going to find the other one on the way, and we looked for it all the way to the end.`,
          why:`Two jobs at once was a good find, and it got you two of your three minutes. But there's still one missing. Five into four doesn't go. Better to choose what you'll lose now than to find out at the end.`}
      ]},
    { id:`f4s10`, storyQuiet:true, domain:`Process`, task:`R8`, code:`R8.6`, title:`Everybody's helping`, q:`It's dark, and they keep on swapping the order around to help. How do I get it to stand still?`,
      text:(s,all,G)=>[
        `The first thing that happened was that somebody helped.`,
        `He had his cable out early, had this lad, so he thought he'd do the big one. It was a good thought, only the pumps hadn't been swapped over yet, and the big one was live. It went blue, all down the wall. When I could see again he was sitting in the water, looking at his hand as if somebody had passed it to him, and it wasn't moving. Then it was. He held it up to show me. I said well done. I don't know why I said that.`,
        `And the lights went.`,
        `So now it was black. Ten of us, in a steel pipe, with the sea coming in, and all of them being so good about it. I could hear them. <span class="said" data-who="Rigger">"I'll start on the door,"</span> Peg said. <span class="said" data-who="Dov">"Not with this hose in it,"</span> Dov said. Somebody was going to go and help the engineer, who hadn't asked. Somebody else had undone the hose, so that he could get past.`,
        `<span class="said" data-who="Zadie">"Two and a half,"</span> Zadie said.`,
        `I had no idea what had been done. I don't think anybody had. A cable went past my legs in the dark. Coming or going, I couldn't tell you. I think I said sorry to it.`],
      opts:[
        {t:`Call it once more and freeze it. And if anybody wants it changed, they ask me first.`, s:3, best:true, d:{trust:3,conf:5,health:6},
          after:`<span class="said" data-who="Tamsin" data-tone="Shouted, sharp.">"Stop!"</span> I said, and they did, I'll give them that. It went quiet, except for the sea. <span class="said" data-who="Tamsin" data-tone="Level, slow, firm.">"Cables. Then the hose. Then we count. Then the door. That's it, that's the order, and it doesn't move. If you want to change it you ask me."</span> Something floated into me and I pushed it off. <span class="said" data-who="Rigger">"Can I cut the hose?"</span> Peg said. I said how long would that save, and she said twenty seconds. <span class="said" data-who="Tamsin">"Then yes. Everybody, the hose is cut, that's twenty seconds back."</span> Somebody asked if he should go up and help with the pumps. I said no. Somebody else asked me if we could do the door first, and I said no, and I could hear that he was crying, and I said it again a little nicer. The cables came out one after another. I counted them past my hand. Seven. Eight. Then over our heads the old generator coughed. It coughed again and it caught, and there was the red light, back on, along the wall. And out came the big one. Nine.`,
          why:`Once you're running, the order you agreed is your baseline. It's what you measure against, so if people change it on the quiet you can't tell if you're late. You can still change it. But somebody asks, one person says yes or no, and everybody hears.`},
        {t:`Call out the order again, as loud as I can, and ask them all to keep to it now.`, s:1, d:{trust:1,conf:2,health:2},
          after:`They did keep to it, for about twenty seconds. Then somebody had another good idea.`,
          why:`Saying it again was right, because it had got lost. But it was good ideas that moved it, and you haven't told them where to take the next one. Give them somebody to ask.`},
        {t:`Let them use their own judgment, as they can feel what's right in front of them.`, s:0, d:{trust:2,conf:-4,health:-6},
          after:`Each of them did what was right in front of him, so the hose got undone at one end and done up again at the other.`,
          why:`On most days you'd be right to trust them. Tonight every job's waiting on the one before it, and it's dark, so nobody can see what the others have done. Somebody has to hold the order.`},
        {t:`Swap it around to fit what's been done, so that we don't lose any of that work.`, s:0, d:{trust:0,conf:-3,health:-5},
          after:`What had been done? I asked. I got four answers, and two of them were about the same cable.`,
          why:`You'd be building a new order on what people think has happened, in the dark. The one you've got still works. Keep it still. Find out where you are on it, and go on from there.`}
      ]},
    { id:`f4s11`, storyQuiet:true, domain:`Business Environment`, task:`B4`, code:`B4.3`, title:`One on backward`, q:`The door's got to shut in ninety seconds. Jory's forty feet past it, with a ladder on his side.`,
      text:(s,all,G)=>[
        `Zadie counted us with her hand. She did it on our helmets, in the dark, one at a time, and she got ten. <span class="said" data-who="Zadie">"And the engineer, up the ladder,"</span> Zadie said. <span class="said" data-who="Zadie">"Eleven."</span>`,
        `Robbie was up on the ridge, by the tag board, with a radio. I asked him how many said in.`,
        `<span class="said" data-who="Lad">"Twelve,"</span> Robbie said. And then he said, <span class="said" data-who="Lad">"One of them's on backward."</span>`,
        `I didn't have to ask whose that was.`,
        `<span class="said" data-who="Tamsin" data-tone="Low, tight, controlled.">"Jory,"</span> I said, into the radio. <span class="said" data-who="Tamsin">"Where are you?"</span>`,
        `<span class="said" data-who="Jory" data-tone="Level, easy, ordinary.">"I'm in the control room,"</span> Jory said. <span class="said" data-who="Jory">"I'd left the job log in here."</span> He sounded quite ordinary. <span class="said" data-who="Jory" data-tone="Low, level, careful.">"Tam, there's a lot of water in here."</span>`,
        `That's right through the generators and out the other side. I got my lamp around the edge of the door. The hole was in between us, with the sea coming in at it as thick as a tree, and a long way behind that there was a little light, bobbing up and down. It was up to his waist, and he still had his good coat on. He took two steps toward me and it knocked him over. I saw the light go under. I counted, I can't help it, and I'd got to three when it came up again, further off.`,
        `He hasn't called me Tam since the funeral.`,
        `<span class="said" data-who="Zadie">"Ninety seconds,"</span> Zadie said. It was coming in over the bottom of the gray cupboard.`],
      opts:[
        {t:`Hold the door open for him, as it's only forty feet and he's a strong swimmer.`, s:0, d:{trust:-2,conf:-3,health:-8},
          after:`It'd have been four people on that door, holding it, and then it wouldn't have been up to them. All the lights went out at once.`,
          why:`He can't get through that. You've just seen him try. Every second it's open, you're spending eleven people, and everybody else in the ship, on something that isn't going to happen. He's got a way out on his side.`},
        {t:`Send him up the ladder and have him say it back to me before I shut the door.`, s:3, best:true, d:{trust:4,conf:5,health:6},
          after:`<span class="said" data-who="Tamsin" data-tone="Level, slow, steady.">"You can't come this way,"</span> I said. <span class="said" data-who="Tamsin">"There's a ladder behind you. It's in the corner, in a trunk, it's for the air. It goes all the way up, and it comes out on top of the bridge. Say it back."</span> <span class="said" data-who="Jory">"Ladder,"</span> Jory said. <span class="said" data-who="Jory">"Behind me, in the corner. It goes up. It comes out on the bridge."</span> I could hear his teeth. <span class="said" data-who="Jory" data-tone="Low, unsteady, wry.">"Is it a good one?"</span> he said. I'd only ever seen it on a drawing. <span class="said" data-who="Tamsin" data-tone="Quiet, level.">"I don't know,"</span> I said. <span class="said" data-who="Zadie">"Thirty,"</span> Zadie said. The little light hadn't moved. <span class="said" data-who="Tamsin" data-tone="Quiet, steady.">"Left foot,"</span> I said. There was just the radio, hissing. <span class="said" data-who="Jory" data-tone="Quiet, unsteady, wry.">"I know which foot,"</span> Jory said. And the light turned around. So I shut it. It's a heavy door, and I put my back on it, and the sea was glad to help. There are six handles that go around the edge. I watched my hands do them. One, two, three, four. My hands were very good. Peg did the fifth one with me, because it was stiff, and she didn't look at me, and I did six.`,
          why:`There were eleven people on this side, and more further up, and he had a way out that you knew about. So you give him that, clearly, and you make sure he's got it. Then you do it on time. It's the right answer. It doesn't feel like one, and nobody's going to tell you that it did.`},
        {t:`Shut the door right away, and get on the radio to him about the ladder after that.`, s:1, d:{trust:-1,conf:2,health:3},
          after:`It shut. I got on the radio. There was a lot of steel in the way by then, and it only hissed.`,
          why:`You've saved the ship and everybody on this side, and that part's right. He needed ten seconds from you first, though. You had ninety. Use a few of them to be sure he knows the way.`},
        {t:`Go in after him with a line around me, since two would have a better chance than one.`, s:0, d:{trust:1,conf:-5,health:-8},
          after:`Peg wouldn't pay the line out. She had it around her fist. She said she'd be shutting that door on one Pascoe, and not two.`,
          why:`You'd be putting a second person where the first one can't be reached, and you'd leave eleven people with nobody to say when. It's love, and it isn't a plan. The ladder's nearer to him than you are.`}
      ]},
    { id:`f4s12`, storyQuiet:true, domain:`Process`, task:`R8`, code:`R8.4`, title:`The shorter one`, q:`How long can he last in there? They're all guessing, and I need something I can use.`,
      text:(s,all,G)=>[
        `He knocked.`,
        `<!--sfx:knock-three-->`,
        `It was three, and a gap, and three. We used to do that on the wall between our bedrooms, when we were six, after we'd been told to go to sleep. It only ever meant, are you there? If you didn't knock back he'd come around in his pajamas and look. When Inês told me how the captain knocked, I'd thought, that's ours. I hadn't said it to anybody. It'd have been like wishing it on him.`,
        `I knocked it back. I had my hand flat on the door, and it was cold, and I could feel the sea leaning on the other side of it. Inês had done this. She'd knocked back all the first night, and she could tell you what time he'd stopped.`,
        `Behind me all the pumps were going. That was every one of them. That's what it had been for.`,
        `I tried him on the radio. It only hissed, there was too much steel in the way. So I waited for him to do it again. The soup was still in my pocket. I could feel it against my leg.`,
        `<!--sfx:radio-squelch-->`,
        `<span class="said" data-who="Murdo">"He'll be up that ladder by now,"</span> Murdo said. He'd come down to find us. He said it as if it was a thing that he'd seen. An orange jacket knew of a man who'd lasted two and a half days, upside down in a tug. Somebody else said an hour, in this cold. Somebody said it depends, doesn't it?`,
        `There was water coming around the edge of the door, as thin as paper, all the way up. Selby had come down as well, in one shoe. He wasn't saying anything. He'd put his hand on the wall.`,
        `<span class="said" data-who="Greer">"I can have a team with cutters here at first light,"</span> Greer said. <span class="said" data-who="Greer">"Has he got till first light?"</span>`],
      opts:[
        {t:`Go by the man in the tug, since that's one time when it's really been known to happen.`, s:0, d:{trust:1,conf:-2,health:-5},
          after:`Two and a half days. Everybody breathed out. Somebody went to put the kettle on.`,
          why:`It did happen, once, in another ship, with another hole in it. You don't know that his room was filling up. One story isn't a number for this room. Use what you've measured here.`},
        {t:`Use the air sum from Sunday night, and set the clock by that, as it's the same ship.`, s:1, d:{trust:1,conf:2,health:1},
          after:`It gave him until Sunday. Zadie had started to smile, and then she looked down at the bottom of the door.`,
          why:`It's a real sum, off a real night, so it's a good place to begin. But Inês's room wasn't filling up. There are two things that could run out for him, and you've only timed one of them.`},
        {t:`Tell them an hour, so that everybody goes flat out and nobody stops to argue it.`, s:0, d:{trust:-3,conf:-3,health:-2},
          after:`They did go flat out. They went at the door. I'd made the number up, and it had sent them to the wrong place.`,
          why:`You'd get speed, and you wouldn't know what for. If the real time's longer, you've made people take risks for nothing, and if it's shorter you've lied to them. Get the number first.`},
        {t:`Time his air, then time the water, both from our own numbers. Go by the shorter.`, s:3, best:true, d:{trust:4,conf:6,health:5},
          after:`Zadie had Sunday's sum, how much one person breathes, and it was a much bigger room. On air he'd be all right till Sunday. So it was the water. Dov had filled that end of her and pumped it out again on Thursday, to test the door, and he'd written it all down, he writes everything down. He held the book under my lamp. It was so many minutes to every rung of the ladder, and there was a bigger hole in it now, so Zadie did it again with the bigger hole. She did it twice. <span class="said" data-who="Zadie">"The water gets to the top of the ladder at ten to two,"</span> Zadie said. It was seven minutes past midnight. So it wasn't first light, and it wasn't Sunday. We had an hour and forty three minutes. And he was all right, wasn't he, he had a ladder. He only had to climb it. Dov had turned over the page. He'd gone very still. <span class="said" data-who="Dov">"The trunk,"</span> Dov said. <span class="said" data-who="Dov">"There's a lid on it. It bolts down."</span> I said that's all right, he can undo it. <span class="said" data-who="Dov" data-tone="Low, slow, level.">"From the outside,"</span> Dov said.`,
          why:`Don't guess a duration if you've got a record of one. Take your own real numbers, and change them for what's different this time. If there are two clocks running, go by the one that runs out first. Then look at what's sitting at the end of it.`}
      ]}
  ],
  drills: [
    {
      after:`f4s3`,
      task:`R8`,
      title:`Three numbers for the pump`,
      setup:[
        `The engineer gives you three numbers for changing a pump. If it goes well, 3 hours. Most likely, 5 hours. If it goes badly, 13 hours.`,
        `The beta formula is low, plus 4 times likely, plus high, divided by 6. The triangular formula is the three added up and divided by 3. Standard deviation is high minus low, divided by 6.`
      ],
      fields:[
        {label:`Beta (PERT) estimate, hours`, answer:6, tol:0.01},
        {label:`Triangular estimate, hours`, answer:7, tol:0.01},
        {label:`Standard deviation, two decimals`, answer:1.67, tol:0.01}
      ],
      solution:[
        `Beta: 3 plus 20 plus 13 is 36. Divided by 6, that's 6 hours.`,
        `Triangular: 3 plus 5 plus 13 is 21. Divided by 3, that's 7 hours.`,
        `Standard deviation: 13 less 3 is 10. Divided by 6, that's 1.67 hours.`,
        `Both come out higher than the 5 the engineer would've told you. The bad day's doing that.`
      ]
    },
    {
      after:`f4s4`,
      task:`R8`,
      title:`There and back through the network`,
      setup:[
        `Six jobs, in hours. A takes 2. B takes 5 and C takes 3, and both wait for A. D takes 4 and waits for B. E takes 2 and waits for C. F takes 1 and waits for D and E.`,
        `Go left to right for the earliest times, then right to left for the latest. Start at hour 0.`
      ],
      fields:[
        {label:`Earliest finish for the whole job`, answer:12, tol:0},
        {label:`Early start of F`, answer:11, tol:0},
        {label:`Late start of C`, answer:6, tol:0},
        {label:`Total float of C`, answer:4, tol:0},
        {label:`Free float of C`, answer:0, tol:0}
      ],
      solution:[
        `A, B, D, F is 2 plus 5 plus 4 plus 1, which is 12. A, C, E, F is 2 plus 3 plus 2 plus 1, which is 8. So 12 hours, and the critical path is A, B, D, F.`,
        `F waits for the later of D at hour 11 and E at hour 7, so it starts at 11.`,
        `Going back, F starts at 11 at the latest, so E has to finish by 11 and start by 9. C has to finish by 9, so it starts by 6 at the latest.`,
        `C can start at 2 and could start as late as 6, so it has 4 hours of total float.`,
        `C finishes at 5 and E can start at 5, so C has no free float. The 4 hours belong to C and E together.`
      ]
    }
  ],
  exercise: {
    after:`f4s9`,
    title:`Crash it, fast track it, or leave it alone?`,
    intro:`Each of these is somebody wanting it sooner, or something in the way. Pick what fits.`,
    items:[
      {
        prompt:`There's spare money, and the job on the critical path could take a second shift.`,
        choices:[`Crash it`,`Fast track it`,`Leave it alone`,`Move the baseline`],
        answer:0,
        why:`Money for more people on a critical job is crashing.`
      },
      {
        prompt:`There's no more money. The signs could be painted while the walls are still going up, with little risk.`,
        choices:[`Crash it`,`Fast track it`,`Swarm on it`,`Run a spike`],
        answer:1,
        why:`Two jobs overlap that were planned one after the other. It's cheap and here the risk's low.`
      },
      {
        prompt:`Somebody offers to speed up a job that has six days of float.`,
        choices:[`Crash it`,`Fast track it`,`Leave it alone`,`Move the baseline`],
        answer:2,
        why:`It isn't on the critical path. Speeding it up doesn't bring the end any closer.`
      },
      {
        prompt:`Half the team says the login job's two days and half says fifteen. Nobody's used this system before.`,
        choices:[`Average the two`,`Crash it`,`Move the baseline`,`Run a spike`],
        answer:3,
        why:`They're guessing about something unknown. Take a short, timed look at it, then size the job.`
      },
      {
        prompt:`The server every developer needs has gone down, and the sprint ends tomorrow.`,
        choices:[`Swarm on it`,`Run a spike`,`Fast track it`,`Leave it alone`],
        answer:0,
        why:`One problem has stopped everybody. The team goes at it together.`
      },
      {
        prompt:`"We cut two meters an hour and there are sixty meters."`,
        choices:[`Analogous`,`Parametric`,`Bottom up`,`Three point`],
        answer:1,
        why:`It's a rate times an amount, so it's parametric. Thirty hours.`
      },
      {
        prompt:`"The last bridge like this took eleven weeks, so call it eleven."`,
        choices:[`Bottom up`,`Parametric`,`Analogous`,`Three point`],
        answer:2,
        why:`It's based on one similar job from the past. That's analogous.`
      },
      {
        prompt:`Every task owner has added a few secret days, and one specialist is wanted everywhere.`,
        choices:[`Fast tracking`,`Bottom up`,`Swarming`,`Critical chain`],
        answer:3,
        why:`It plans around the scarce person and swaps hidden padding for shared buffers.`
      }
    ]
  },
  cases: [
    {
      id:`f4c1`,
      title:`Case: the cold store`,
      text:[
        `A blood bank's main freezer fails at 2:00 PM. The stock inside is safe until 6:00 PM, so there are 240 minutes to move it. The staff write down five jobs.`,
        `Job A, get a portable freezer to the site, takes 90 minutes. Job B, clear the loading bay, takes 30 minutes. Job C, connect the portable freezer and cool it down, takes 60 minutes and can't start until A and B are both finished. Job D, sort the stock by blood type, takes 50 minutes. Job E, move the stock across, takes 120 minutes with one crew and can't start until C and D are both finished. A second crew is on call and would cut job E to 70 minutes.`,
        `A, B and D can all start right away, with different people doing each.`
      ]
    }
  ],
  quiz: [
    {
      q:`A sponsor asks the project manager for "the plan." The project has a detailed schedule, but its risk, quality, and procurement approaches live in separate documents owned by different leads, and nobody has checked how they fit together. What should the project manager produce?`,
      opts:[
        `The detailed schedule, since it holds every planned activity`,
        `A consolidated plan joining the subsidiary plans and baselines`,
        `A new plan written by an outside firm to replace the leads' work`,
        `A summary deck of each lead's document, presented in sequence`
      ],
      a:1,
      why:`The integrated project management plan joins the subsidiary plans and the baselines, and the PM owns the seams between them. A schedule is one component, and a plan written by outsiders isn't an agreement among the people doing the work.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`Task A comes first and takes 4 days. Task B takes 6 days, and can't start until 3 days after A has finished. Task C takes 8 days, and can start 2 days before A finishes. The work's done when B and C are both done. How long will it take?`,
      opts:[
        `10 days`,
        `12 days`,
        `13 days`,
        `14 days`
      ],
      a:2,
      why:`A lag is added and a lead is taken away. B starts at 4 + 3 = 7 and ends at 7 + 6 = 13. C starts at 4 minus 2, so 2, and ends at 2 + 8 = 10. The later one is 13. Ten days leaves out B's lag, and 12 leaves out both the lag and the lead.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      kind:`pull`,
      q:`A technician gives three numbers for replacing a boiler: 4 days if all goes well, 6 days most likely, and 20 days if it goes badly. Finish the note.`,
      line:`The beta (PERT) estimate is {1}, the triangular estimate is {2}, and both are longer than the likely figure because {3}.`,
      blanks:[
        {opts:[`6 days`,`8 days`,`10 days`], a:1},
        {opts:[`8 days`,`10 days`,`12 days`], a:1},
        {
          opts:[
            `the bad case is far from the others`,
            `the good case is counted four times`,
            `the formulas add a safety margin`
          ],
          a:0
        }
      ],
      why:`Beta: (4 + 24 + 20) / 6 = 8. Triangular: (4 + 6 + 20) / 3 = 10. The bad case pulls both up, and it pulls the triangular one harder because the likely number isn't weighted.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`A project includes hardware with long lead times and costly changes, and software whose requirements will evolve with user feedback. Which approach should the project manager recommend?`,
      opts:[
        `Hybrid, with the integration points fixed in one integrated plan`,
        `Predictive for all work, freezing the software requirements now`,
        `Agile for all work, running the hardware in two week sprints too`,
        `A different approach for each team, reconciled in monthly reports`
      ],
      a:0,
      why:`Fit the approach to each deliverable: predictive for hardware, adaptive for software, joined at defined integration points in one integrated plan.`,
      task:`R1`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      kind:`point`,
      q:`Four activities on this network are marked. The project has to finish on time. Which one would move the finish date if it ran one day late?`,
      chart:`<prop type="chart" kind="network" title="Stage build, durations in days" nodes="A:2,B:4,G:9,C:6,D:7,E:3,F:2" edges="A>B,A>C,A>G,B>D,C>E,D>F,E>F,G>F" say="A network of seven activities, in days. A is 2 and comes first. B is 4, C is 6 and G is 9, and all three follow A. D is 7 and follows B. E is 3 and follows C. F is 2, comes last, and waits for D, E and G."></prop>`,
      spots:[
        {x:46, y:18, say:`Activity B, 4 days`},
        {x:46, y:82, say:`Activity C, 6 days`},
        {x:46, y:50, say:`Activity G, 9 days`},
        {x:72.5, y:66, say:`Activity E, 3 days`}
      ],
      a:0,
      why:`A, B, D, F is 15 days, the longest path, so B is critical. The paths through C and G are each 13 days, so C, E and G can each slip 2 days. G is the longest single activity and still isn't critical.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`The network shows a kitchen refit in days. How many days can activity C slip without moving the finish?`,
      fig:`<prop type="chart" kind="network" title="Kitchen refit, durations in days" nodes="A:3,B:6,C:2,E:5,D:4,F:3" edges="A>B,A>C,B>E,C>E,C>D,E>F,D>F" say="A network of six activities, in days. A is 3 and comes first. B is 6 and C is 2, and both follow A. E is 5 and waits for B and C. D is 4 and follows C. F is 3, comes last, and waits for E and D."></prop>`,
      opts:[
        `None, because it feeds two others`,
        `2 days, the same as its length`,
        `5 days, the gap on its shorter path`,
        `4 days, the gap on its longer path`
      ],
      a:3,
      why:`A, B, E, F is 17 days and critical. The longest path through C is A, C, E, F at 13 days, so C has 4 days of total float. The path through D is 12 days, but the longer path sets the limit.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`The sponsor asks for the project end date to be pulled in by one week, and the team agrees crashing is acceptable. Which activity should the project manager crash first?`,
      opts:[
        `The noncritical activity with the lowest cost slope`,
        `The critical activity with the highest cost slope`,
        `The activity with the most total float available`,
        `The critical activity with the lowest cost slope`
      ],
      a:3,
      why:`Only critical path activities shorten the project, and the cheapest week to buy is the one with the lowest cost slope. Crashing an activity with float spends money and saves nothing.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`The team has built a schedule from estimates provided by the people who'll do the work. What should happen before it becomes the schedule baseline?`,
      opts:[
        `Key stakeholders review it and it's approved through governance`,
        `The PM adds two weeks of padding to every critical path activity`,
        `The PM publishes it to the team and starts tracking against it`,
        `The CEO adjusts it to match the date promised to the investors`
      ],
      a:0,
      why:`The estimates came from the right people, so what's left is agreement. Operations and the stakeholders it touches look it over, and whoever has the authority signs it off. From then on it moves only when a change is agreed.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      kind:`multi`,
      choose:2,
      q:`Two weeks after a hybrid project's schedule was baselined, a department head asks for the testing date to move up a week. The project manager is allowed to approve changes that don't affect the release date. What should the project manager do before deciding?`,
      opts:[
        `Move the date and tell the team, since the ask is small`,
        `Write the ask down as a change request`,
        `Turn it down, because the schedule is baselined`,
        `Work out what it does to the release and the other work`,
        `Set a new baseline that matches the department head's date`
      ],
      a:[1,3],
      why:`A locked schedule can change, but only on purpose. Record the ask and find its impact. Then it's clear whether it's inside the project manager's authority or has to go higher.`,
      task:`B3`,
      domain:`Business Environment`,
      approach:`hybrid`
    },
    {
      q:`A team is asked to estimate a story that uses a payment service nobody has worked with. Estimates run from 2 points to 20. What should the team do?`,
      opts:[
        `Record 11 points, which is the middle of the range`,
        `Run a short, time limited look at the service first`,
        `Start building it and estimate again halfway through`,
        `Ask the most senior developer to give the estimate`
      ],
      a:1,
      why:`The spread comes from something nobody knows. A spike answers that one question inside a set time, and then the team can size the story on facts.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A risk in the register, failure of a key test fixture, has just occurred. What should the project manager do first?`,
      opts:[
        `Treat it as an issue and assess its schedule impact`,
        `Raise its probability score at the next risk review`,
        `Ask the fixture's supplier for a written root cause`,
        `Escalate to the sponsor and request a new fixture`
      ],
      a:0,
      why:`A risk that has occurred is an issue. Evaluate its impact, then choose an intervention with the people who can help. Reviews and root cause come later; escalation comes with analysis and options.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      q:`Every task on a project has padding hidden in it, and work still finishes late. One laser technician is needed on nearly every task. Which approach fits best?`,
      opts:[
        `Add another week of padding to each of the tasks`,
        `Put the technician on several tasks at the same time`,
        `Plan around the technician and pool the padding as buffers`,
        `Fast track the tasks so they overlap wherever possible`
      ],
      a:2,
      why:`Critical chain plans around the scarce resource and moves the hidden padding into shared buffers that people can watch. Spreading the technician across tasks makes each one slower.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`Early in planning, the sponsor wants a rough duration for integrating a new module. Details are thin, but the organization integrated a similar module two years ago. Which estimating method fits best?`,
      opts:[
        `Bottom up, from each task in a detailed WBS`,
        `Three point, from the team's best and worst cases`,
        `Parametric, from a rate per unit of the new design`,
        `Analogous, from the earlier integration's actuals`
      ],
      a:3,
      why:`With little detail this early, an analogous estimate scales the actual duration of a similar past project, adjusted for the known differences. It's quick and rough, and it gets refined later. Bottom up needs a detailed WBS that doesn't exist yet. Parametric needs a reliable rate per unit from history, and three point estimates still need the work broken down far enough to estimate.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`Four agile teams are building one product. Each team's work goes well by itself, but teams keep finding out too late that they're waiting for each other. What should the project manager set up?`,
      opts:[
        `A short, regular meeting of one member from each team`,
        `A single daily standup for everybody on all four teams`,
        `A weekly written report from each team to the sponsor`,
        `A separate product backlog and goal for each of the teams`
      ],
      a:0,
      why:`A scrum of scrums brings out what each team needs from the others while there's time to act. One huge standup is slow, and separate backlogs pull the teams further apart.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A distributed team keeps discovering, weeks later, that answers to its questions were misunderstood. What should the project manager add to the communication approach?`,
      opts:[
        `More frequent status reports sent out to every team member`,
        `A rule that every question goes through the project manager`,
        `A weekly live meeting held at a different time each week`,
        `A read-back step confirming how each answer was understood`
      ],
      a:3,
      why:`A feedback loop that confirms understanding is part of the communication strategy. Without it you've sent information, but you haven't confirmed anyone received it as meant.`,
      task:`P8`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A draft responsibility assignment matrix shows two people as accountable for the same deliverable. What should the project manager do?`,
      opts:[
        `Keep both, since shared accountability adds oversight`,
        `Mark both of them responsible and leave accountable blank`,
        `Agree with them which one is accountable, and record it`,
        `Escalate to the sponsor to remove one of them from the work`
      ],
      a:2,
      why:`A RACI has one accountable person per task. Two As means each can assume the other decided. Settle it with the people involved and record it.`,
      task:`P3`,
      domain:`People`,
      approach:`predictive`
    },
    {
      q:`Midway through planning, the agency adds a requirement to report the project's fuel use and emissions every quarter. Where should the project manager build this in first?`,
      opts:[
        `The lessons learned register, for the next project`,
        `The plan's information and reporting requirements`,
        `A spreadsheet kept by the environmental lead alone`,
        `The closing report, as a summary at the end`
      ],
      a:1,
      why:`Sustainability data is a critical information requirement. Decide in the integrated plan what gets measured, who collects it, how often, and who receives it, then carry it into the communications and quality plans. A side spreadsheet leaves it out of the plan, a closing summary misses the quarterly duty, and lessons learned help the next project but not this one.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      case:`f4c1`,
      q:`In the cold store case, using one crew for job E, how long will the work take, and is that in time?`,
      opts:[
        `230 minutes, 10 minutes to spare`,
        `270 minutes, 30 minutes too long`,
        `240 minutes, exactly in time`,
        `350 minutes, 110 minutes too long`
      ],
      a:1,
      why:`The longest path is A, C, E: 90 + 60 + 120 = 270 minutes. B, C, E is 210 and D, E is 170. The stock is safe for 240, so the plan's 30 minutes too long. Adding up every job gives 350, but some of them run side by side.`,
      task:`R8`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      case:`f4c1`,
      q:`In the cold store case, which change makes the plan fit inside 240 minutes?`,
      opts:[
        `Put a second person on sorting the stock`,
        `Clear the loading bay in half the time`,
        `Bring in the second crew to move the stock`,
        `Start moving stock before the freezer is cold`
      ],
      a:2,
      why:`The second crew cuts job E to 70 minutes, and A, C, E becomes 220. Sorting and the loading bay both have float, so speeding them up changes nothing. Moving blood into a warm freezer would ruin it.`,
      task:`R1`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      case:`f4c1`,
      q:`In the cold store case, the portable freezer arrives, but its plug doesn't fit the building's socket. Without power, nothing else can finish. The staff are still sorting stock and sweeping the bay. What should happen?`,
      opts:[
        `Everyone stops and works on getting the freezer powered`,
        `Each person finishes their own job, then helps with the power`,
        `The team records it and raises it at the next standup`,
        `The manager orders a different freezer and waits for it`
      ],
      a:0,
      why:`One blocker has stopped the critical path, and it matters more than anything else on the list. The team swarms on it: one finds an adapter, one calls the supplier, one looks for another circuit.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`
    }
  ],
  closing:(s,all,G)=>[
        `You can't stand up on the roof of a bridge in a gale, when the ship's on her side. It isn't a roof any more. It's a wall. The three of us hung off it on ropes, me and Peg and Robbie, and Murdo held the light, and there were eight bolts in that lid, and every one had been painted over.`,
        `The first one took us eleven minutes. By the third one I'd lost the skin off two fingers, and I was going at the paint with Dad's knife. <span class="said" data-who="Rigger">"He's a very annoying man,"</span> Peg said, with her whole weight on the wrench. <span class="said" data-who="Rigger">"I'd like to tell him so."</span> On the fifth one I heard something down there. I put my ear on the lid, and it was only the water, knocking to come up.`,
        `At one thirty we got the lid off, and it went away into the dark like a playing card. I put my head in the hole. It smelled of diesel. I could hear the water in there, coming up. I shouted. I did three, and a gap, and three, on the side, with Robbie's wrench.`,
        `Nothing did it back.`,
        `Twenty to two. Peg had hold of the back of my harness. She thought I didn't know.`,
        `Ten to.`,
        `And there was a hand. It came up out of the black, over the edge, and it had the job log in it. It put that down on the outside, quite carefully, where it wouldn't get wet. Then it came back with the rest of him. He had blood all down one side of his face, and he had his glasses on.`,
        `<span class="said" data-who="Jory" data-tone="Hoarse, flat, tired.">"There's a lid,"</span> Jory said. <span class="said" data-who="Jory">"I sat under it for an hour. Then I went back down for something to hit it with."</span>`,
        `I had him by the coat. I had both my hands in it, and I couldn't make them let go, and I was calling him everything I could think of. He wasn't listening. He had one arm around a bracket on that roof, and he was looking at it, and I thought he was only holding on. I thought, what's he doing with his fingers?`,
        `By three in the morning they'd sat us on the harbor wall on Skarra, with a blanket each, and somebody had given us a tea to share. The place was empty. The wind was dropping. My hands had just started to hurt.`,
        `We didn't say anything till the tea had gone.`,
        `<span class="said" data-who="Jory" data-tone="Quiet, level.">"You shut it,"</span> Jory said.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, level.">"Yeah,"</span> I said.`,
        `He turned the mug around a few times.`,
        `<span class="said" data-who="Jory" data-tone="Quiet, level, tired.">"I'd have shut it,"</span> Jory said.`,
        `And then he started to shake. It wasn't the cold, he'd been all right with the cold. It began in his knees. I got my blanket around the outside of his, and I held on to the ends, and it took a long time, and neither of us looked at the other one. I could feel Dad's watch going against my arm.`,
        `When he could use his hands again he went in his pocket. He put something down on the wall, in between us, and then he put down another one next to it. They were bolts. There were four of them, and he lined them up.`,
        `<span class="said" data-who="Tamsin">"What are those?"</span> I said.`,
        `<span class="said" data-who="Jory">"They were in that bracket,"</span> Jory said.`,
        `<span class="said" data-who="Tamsin">"You weren't to touch anything up there,"</span> I said.`,
        `<span class="said" data-who="Jory">"I know,"</span> Jory said. <span class="said" data-who="Jory">"I'll take them to the inspector at breakfast, she can tell me off then. They'd only been done up by hand. There's meant to be a box in it. It writes down everything that gets said on the bridge, and where she went, and who was steering. If she sinks it floats off and somebody finds it."</span>`,
        `<span class="said" data-who="Tamsin">"Then it's floated off,"</span> I said.`,
        `<span class="said" data-who="Jory">"It doesn't do its own bolts up after it,"</span> Jory said. <span class="said" data-who="Jory">"And it was all salt inside, where the box goes. That's a week of salt. Somebody took that, Tam. They took it before they got off."</span>`],
  episode:{src:`audio/full-ch04.mp3`, len:`length to come`},
  next:`Slack Water`
});
