// Chapter 5, "Slack Water." No Cure, No Pay (PMP). Tamsin Pascoe narrates, first person, past tense.
(((window.HALCYON_DATA=window.HALCYON_DATA||{}).salvage=window.HALCYON_DATA.salvage||{}).full=window.HALCYON_DATA.salvage.full||[]).push({
  num: 5, part: `Part One: The Rock`, title: `Slack Water`, weeks: `Three days`,
  tasks: [`R1`,`R7`,`R8`,`R9`,`P3`,`B4`],
  cast: [
    [`Murdo MacAulay`,`Runs the crane, and the singing.`],
    [`Zadie`,`Naval architect. She keeps the rope in order.`],
    [`Dov`,`Runs the divers. He says things once.`],
    [`Jory Pascoe`,`Tamsin's twin. Seven stitches.`],
    [`Kester`,`First officer of the <i>Halcyon</i>. He's brought pastries.`],
    [`Peg and Robbie`,`Tamsin's two riggers.`],
    [`Greer`,`The government's salvage officer. They want one number.`],
    [`Fraser`,`He minds a radar at the rocket range.`]
  ],
  opening: [
    `I woke up with Jory's sock in my ear, and I could hear engines, and they were getting quieter.`,
    `It was Sunday, five in the morning. We'd spent all of Saturday putting steel over the hole. Dov had put a new lid on the air trunk, and this one opens from the inside. Peg went around every shackle pin on that ship now, twice a day, with a lamp. And Greer had put seven stitches in my brother's head and told him to lie still, and he'd lain still all over me.`,
    `We had two tugs. They'd come around on the Saturday, big ones, to bring us a tank barge and hold it steady while we sucked the fuel out of her. Two hundred and ten tons of it, as thick as gravy, with one skin of steel in between that and every beach on the island.`,
    `I got the door open, the one we'd hung back on. There were two sets of lights, going away around the headland.`,
    `I didn't stop for my boots. We had Dad's boat tied on at the bottom of the deck. She'd come up from Falmouth on the back of a truck on Thursday, and she's called the Tilly. She's thirty feet long and the color of a bandage, and you have to start her with a hammer. I started her with a hammer.`
  ],
  lesson: {
    split: { before: "f5s7", at: 6 }, // two halves with story between (order.js lessonSplit)
    title:`Tamsin's Tide Book: three ropes`,
    after:`f5s3`,
    storyAt:3,
    sections:[
      {
        h:`Why we do it in short turns`,
        body:[
          `<!--story-->Front of the page: thirty slates and three ropes. Back of the page: a month ago I'd have laughed at anybody who ran a wreck like this. I'd have had a chart. It'd have been a lovely chart and it'd have been wrong by Tuesday.`,
          `In 2001 some software people who were sick of big plans that didn't work got together and wrote a page about it. It's called the Agile Manifesto, and it's short enough to read standing up. It says there are four things they'd rather have. People who talk to each other, over a process that does the talking for them. A thing that works, over a thick file about it. A customer who's in it with you, over a fight about the contract. And being able to turn when the world turns, over sticking to the plan. The second half of each of those still counts. People forget that. It's a matter of which one you'd let go of last.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-four.svg" title="Diagram: Which would you let go of last?" alt="Four pairs from the Agile Manifesto, each drawn as a seesaw tipped towards the left. People who talk to each other, over process and tools. A thing that works, over a thick file about it. A customer who's in it with you, over a fight about the contract. Turning when the world turns, over sticking to the plan. The things on the right still count. It's a matter of which one you'd let go of last." w="640" h="684" say=""></prop>`,
          `There are twelve principles behind it, and you don't need them by heart. You need the drift. Give people something useful early, and keep giving it to them. Let the requirements change, even late on. Have the people who want it and the people making it talk every day. Trust the ones doing the work, and face to face if you can. Measure yourself by what works. Go at a pace you could keep up for a year. Keep it simple, and stop every so often to ask how you could do it better.`,
          `You'll notice there isn't a board in there, or a standup, or a sprint. Those are ways of doing it. Agile's the idea and Scrum's one method, and Kanban's another. A team that has all the meetings and never changes its mind about anything isn't agile. It's got a lot of meetings.`
        ],
        terms:[
          [
            `Agile Manifesto`,
            `A one page statement from 2001 with four values and twelve principles. It favors people, working results, customers and change, without throwing out process, documents, contracts and plans.`
          ],
          [
            `Agile`,
            `A way of thinking about work in short steps with constant feedback. Scrum and Kanban are methods that follow it.`
          ]
        ],
        exam:`An answer that gets something working in front of the customer early, and lets them change their mind, is usually the agile one. "Agile teams don't plan" and "agile teams don't write anything down" are both wrong.`
      },
      {
        h:`Who does what`,
        body:[
          `Scrum's the method you'll get asked about most. It has three jobs in it, and none of the three is called boss.`,
          `The product owner's one person. They answer for the thing being worth having, and they do it by deciding what order the work goes in. Everybody can ask them for something. Nobody can go around them. If three important people are all shoving things to the top of the list, you don't have a product owner, you've got a line at a bar. Here it's Zadie. The rope's hers. If I want a slate moved I've got to talk her into it, and she's not easy.`,
          `The developers are whoever makes the thing. It doesn't mean software. They decide how it's done, how much they can take on, and who does which bit. That's what's meant by a self-managing team. Between them they've got to have all the skills it needs, and that's called cross-functional.`,
          `The Scrum Master looks after how the team works. They teach people the method, they see that the meetings happen and stay short, and they get rid of what's in the way or make sure somebody does. They don't hand out jobs. They don't report on people. I'd never heard the name, and it turns out it's what I've been trying to be, badly.`,
          `All three together are the Scrum Team, and it's small, about ten or fewer. Everybody else who cares is a stakeholder. The sponsor, the users, the government. They come and look at what's finished and they say what they think, and it matters. But they say it to the product owner, or at the review. They don't lean over the rail and shout it at whoever's holding the hose.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-roles.svg" title="Diagram: Who says what goes on the slate?" alt="Inside one line is the Scrum Team, about ten people or fewer. The product owner decides the order of the work. The developers decide how it's done, how much they can take on, and who does which bit. The Scrum Master looks after how well the team's working and gets rid of what's in the way. They don't hand out jobs. Outside the line are the stakeholders: the sponsor, the users, the government. Their arrow goes to the product owner, or to the review. It doesn't go to whoever's holding the hose." w="640" h="789" say=""></prop>`,
          `So where's the project manager? There isn't one in Scrum. On a real job, though, there often is, and they look after the money, the contracts, the suppliers and the parts that aren't agile, and they keep other people from pulling the team about.`
        ],
        terms:[
          [`Product owner`,`One person who answers for the value of the product and decides the order of its backlog.`],
          [
            `Scrum Master`,
            `Helps the team and the organization use Scrum well, and sees that obstacles get cleared. Doesn't assign work.`
          ],
          [
            `Developers`,
            `In Scrum, the people who make the product, whatever their trade. They decide how the work's done.`
          ],
          [`Cross-functional team`,`A team that can do the whole job itself, because somebody in it knows each part.`]
        ],
        exam:`Order of the work: product owner. How the work gets done and who does it: the team. How well the team's working, and what's in its way: Scrum Master. If an option has the project manager assigning tasks or reordering the backlog, look for a better one.`
      },
      {
        h:`Once around`,
        body:[
          `A sprint's a box of time, a month at the longest and usually two weeks. Ours is two tides. It's always the same length and it always ends when it ends.`,
          `It starts with sprint planning, and there are three questions. Why's this one worth doing? That gives you the sprint goal, one sentence. What can we get finished toward it? The team picks from the top of the list and only the team says how much. How will we do it? They break it up into bits of about a day. Then the goal, the things they picked and the plan for doing them are written down together, and that's the sprint backlog. For a month's sprint you get eight hours at most to plan it, and less if it's shorter. We do ours in the time it takes to drink a tea.`,
          `Every day there's the daily standup. Scrum calls it the Daily Scrum. Fifteen minutes, same place, and it's the team working out if they're still heading for the goal, and what they'll do today if they aren't. Anything knotty gets sorted out straight after.`,
          `At the end there's the sprint review, where you show people what's finished. You don't show slides about it. You let them work the thing, and you ask what they'd do next, and the list changes because of what they say. Then the retrospective, when everybody else has gone and it's only the team, asking how they worked. Then you go again. There's no gap between them. I looked.`,
          `In the middle, leave it alone. If somebody turns up with a new idea on day four it goes to the product owner, and mostly it goes on the backlog for another time. You can talk about the detail and you can swap things with the product owner if you've learned something. What you can't do is let anything in that breaks the goal. If the goal itself stops making any sense, the product owner can cancel the sprint, and nobody else can. It hardly ever happens.`,
          `Whatever's finished at the end is the increment, and it's got to be usable. That doesn't mean you've got to hand it over. It means you could.`
        ],
        terms:[
          [`Sprint planning`,`The start of a sprint. Sets the goal, picks the work and plans how to do it.`],
          [`Sprint goal`,`One sentence saying why this sprint matters. It doesn't get broken by late requests.`],
          [`Sprint backlog`,`The sprint goal, the items chosen for it and the plan for finishing them.`],
          [`Increment`,`Finished, usable work added to everything finished before it.`]
        ],
        exam:`Review: the product, with stakeholders. Retrospective: the way of working, with the team. A new request in the middle of a sprint goes to the product owner. The sprint isn't made longer to fit it.`
      },
      {
        h:`What goes on a slate`,
        body:[
          `A slate's got to be small enough to hold in one hand, and the job on it's the same.`,
          `You had user stories back in the scope chapter. Somebody wants something for a reason. What makes a good one's a list called INVEST. Independent, so you can do it without waiting on another one. Negotiable, so there's still room to talk about how. Valuable to somebody who isn't you. Estimable, because if nobody can guess at the size they don't understand it. Small, so it fits in one shot with room to spare. Testable, because how else would you know? A big one that fails on small is called an epic, and you split it. You don't split it by trade, with one slate for the pump man and another for the hose man. You split it so each piece gives somebody something.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-invest.svg" title="Diagram: What's on a good slate" alt="A slate with a user story on it: as a diver, I want a light on the ladder, so I can find it at night. Around it are six tests that spell INVEST. Independent: it isn't waiting on another one. Negotiable: there's room to talk about how. Valuable: to somebody who isn't you. Estimable: somebody can guess the size. Small: fits in one shot with room to spare. Testable: you could tell if it was done. Too big is an epic, so split it. Split it so each piece gives somebody something, not one slate for each trade." w="640" h="768" say=""></prop>`,
          `Breaking a big job into smaller ones is called decomposing it, and you're never done with it. Zadie had MEND THE PUMPS on one slate, and by the time Peg had asked which pump, and what was up with it, there were five. So you go over the ones that are still waiting, a few at a time, before anybody needs them. Is it still worth doing? Is it too big? Do we know enough to start? You split it, or size it, or send it to the back, or rub it out. That's backlog refinement. The team does it with the product owner, all the way through, and it means nobody's working out what a slate means while the tide's coming in.`,
          `If you've got a lot of them, make a story map. Put the big steps a user goes through along the top, in order, and hang the stories for each step underneath with the ones you can't do without nearest the top. Then draw a line across. Everything above the line's your first release, and it works from one end to the other, even if it's a little bare. A plain list won't show you that you've done four lovely things at the start and nothing at the end.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-storymap.svg" title="Diagram: Draw a line across" alt="A story map for borrowing a book. Along the top, in order, are the steps a reader goes through: find it, borrow it, take it home, bring it back. Under each step hang the stories, with the ones you can't do without nearest the top. A line goes across under the first row. Above it is the first release: a paper list, a card and pen, a bag, a box by the door. It's bare, but it works from one end to the other. Below the line are the later ones: search on your phone, scan it yourself, delivered, a text to remind you, and so on." w="640" h="622" say=""></prop>`,
          `Then you want two short lists on the wall. The definition of ready says what a job's got to have before anybody picks it up. For a kitchen it might be ingredients in, oven free, a name on it. The definition of done says what's got to be true before anybody calls it finished. Cooked through, tasted, plated, pan washed. One's the gate in and the other's the gate out.`,
          `Done's the strict one. It's on or it's off. A dish that tastes right and hasn't been plated isn't nearly done. It isn't done, so you don't show it at the review and you don't count it. Ready's more of a kindness. Don't let it grow into a form that nobody can ever fill in, or work stops at the door.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-ready.svg" title="Diagram: The gate in and the gate out" alt="Two gates with the work between them. The gate in is the definition of ready: ingredients in, oven free, a name on it. The gate out is the definition of done: cooked, tasted, plated, pan washed. A dish that misses one line of done goes back on the backlog. It isn't nearly done, and you don't count it. Ready's more of a kindness, so don't let it grow into a form nobody can fill in. The team owns both lists, and they have to cover the company's own standard." w="640" h="725" say=""></prop>`,
          `Both lists belong to the team. If the company has its own standard for done, yours has to cover that as well. When two people keep having an argument because they mean different things by finished, don't work out who was right. That's a conflict you settle by collaborating, which means you find out what each of them's afraid of and write one list that covers both. It's problem solving. It isn't compromising, where they'd each give up half and you'd have a list nobody believes in. There'll be more on that once we've had a real argument of our own.`
        ],
        terms:[
          [`Decompose`,`Break a big piece of work into smaller pieces you can size, do and check.`],
          [
            `Backlog refinement`,
            `Going over waiting items a few at a time to split, size, reorder or drop them, so the top ones are ready.`
          ],
          [`INVEST`,`A good user story is independent, negotiable, valuable, estimable, small and testable.`],
          [`Epic`,`A story too big for one sprint, waiting to be split.`],
          [`Story map`,`Stories laid out under the steps a user goes through, so you can see a whole first release.`],
          [`Definition of ready`,`The team's list of what an item needs before work on it starts.`],
          [`Definition of done`,`The team's list of what must be true before any item counts as finished.`]
        ],
        exam:`Work started with half the facts missing points to the definition of ready. Work called finished that wasn't points to the definition of done. There's no part credit. An item that misses one line of the definition of done goes back on the backlog.`
      },
      {
        h:`How big is it?`,
        body:[
          `Ask me how heavy a dog is and I'll be miles out. Show me two dogs and I'll tell you which one's heavier, straight off, and I'll be right.`,
          `People are bad at hours and good at comparing. So agile teams size things against each other, and that's relative sizing. You take a job everybody remembers and call it, say, 3. Is this one about the same? Twice that? The numbers are called story points. They're for the amount of work, how awkward it is and how much you don't know, all rolled up. They've got nothing to do with how much it's worth. They aren't hours in a funny hat either. One team's 5 isn't another team's 5, so you can't use them to see which team's better, though somebody always tries.`,
          `Planning poker's how you get everybody's honest number. Everybody thinks of one, and they all turn a card over at the same time. All at once matters. If the skipper goes first, everybody else has just had the same thought as the skipper. If they mostly match, write it down and get on. If somebody's miles off, the highest and the lowest say why, and you all go again. Never average it. The odd one out has often seen the thing that'll bite you. If there are two hundred stories to size, don't vote on each one. Put them in piles by size, small to large, and move any that look wrong. That's affinity estimating.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-poker.svg" title="Diagram: All at once, then talk" alt="Four people each hold up a card at the same moment. Three say 3, 3 and 5. One says 13. They don't average it. The highest and the lowest say why, and then everybody goes again. The odd one out has often seen the thing that'll bite you. Below: story points are for how much work, how awkward and how much you don't know, all rolled up. They aren't hours, they aren't value, and one team's 5 isn't another team's 5." w="640" h="773" say=""></prop>`,
          `After a few sprints you know how many points you really finish. That's your velocity. Finish 21, then 17, then 22, and it's about 20. If there are 90 points left on the list then it's 90 over 20, four and a half, so say five or six sprints. Give it as a range, because the slow one was 17 and the good one was 22. That's release planning, and it's a sum anybody can follow. You do it again every time you've got a new number.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-velocity.svg" title="Diagram: How many more sprints?" alt="Three bars for the last three sprints: 21, 17 and 22 points finished. The average is 60 over 3, which is 20. That's the velocity. There are 90 points left, so 90 over 20 is 4.5, rounded up to 5 sprints. At the best pace, 22, it's 4.1, so 5. At the slowest, 17, it's 5.3, so 6. Say five or six. Below: velocity is what you usually finish. Capacity is who's here next week. Never make velocity a target." w="640" h="784" say=""></prop>`,
          `Capacity's the other half of it. Velocity's what you usually do. Capacity's who's here. If two people are away next week you take on less, whatever the average says. And don't ever make velocity a target. Tell a crew you want a bigger number and you'll have one by Friday. The work'll be the same. They'll have started calling a 3 a 5.`
        ],
        terms:[
          [`Relative sizing`,`Judging a job by comparing it with others instead of guessing hours.`],
          [
            `Story points`,
            `A team's own units for effort, difficulty and doubt together. They can't be compared between teams.`
          ],
          [
            `Planning poker`,
            `Everybody shows an estimate at the same moment, the highest and lowest explain, and the team goes again.`
          ],
          [`Affinity estimating`,`Sizing a long list quickly by sorting the items into piles, small to large.`],
          [`Velocity`,`How many points a team really finishes in a sprint, averaged over a few.`],
          [`Capacity`,`How much time the team really has in the coming sprint.`],
          [`Release planning`,`Working out from velocity roughly which sprint a set of work will be ready in.`]
        ],
        exam:`Work left divided by average velocity, rounded up, gives the number of sprints. If the estimates are far apart, the high and low explain and everybody votes again. Turning points into hours, or comparing two teams' velocity, is always the wrong answer.`
      },
      {
        h:`Pull, don't push`,
        body:[
          `Three ropes. Waiting, in hand, done. You can see the whole job from the crane, and nobody has to ask Zadie what's next while I've got a hose in mine.`,
          `That's a Kanban board. Each column's a step, and a card moves across as the work does. Whoever's doing the job moves it. If the person who moves the cards isn't the person doing the work, you've got a drawing of a board. Kanban doesn't need sprints. The work comes when it comes and goes when it's ready, which is called continuous flow, and it suits anything that turns up all day, like repairs or a help desk. Some teams have sprints and a board with limits as well, and people call it Scrumban.`,
          `The rule that makes it work is a limit on how much you've got in hand. PMI says WIP limit, for work in progress. You write a number over the column, and when it's full nobody starts another. They help finish one. It feels wrong the first time you do it. There's a man standing there with nothing to do and a rope full of jobs. But a job that's half done is no use to anybody, and it's in the way, and somebody's got to remember where it'd got to. So you don't push work at people because they look idle. They pull the next one when there's a space for it.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-kanban.svg" title="Diagram: When it's full, help finish one" alt="A board with three columns: waiting, in hand, and done. A number over the middle column says 3, and there are three cards in it, so it's full. A person with nothing to do is standing next to it. An arrow marked no goes from the waiting column, because they don't start another. An arrow marked yes goes to a card in the middle: help finish that one. When there's a space, they pull the next one. One card in the middle has a red tag on it. It's stuck, and it's got a name on it, Bo." w="640" h="740" say=""></prop>`,
          `There are three numbers to watch. Throughput's how many you finish in a week. Cycle time's how long one takes from being started to being finished. Lead time's longer. It goes from when somebody asked for it, so it's got all the waiting in it, and it's the one the customer feels.`,
          `They're tied together by a little arithmetic called Little's Law. How long a job takes, on average, is the number you've got in hand divided by how many you finish in a week. Say there are 24 jobs open and you finish 6 a week. Each one's taking about four weeks. You could shout at people to go faster. Or you could have 12 open, and if they're still finishing 6 a week, each one takes two. Nobody's worked any harder.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-little.svg" title="Diagram: Half as much in hand, twice as quick" alt="Two crews that both finish 6 jobs a week. The first has 24 jobs open, so each one takes 24 over 6, about 4 weeks. The second has 12 open, so each one takes 12 over 6, about 2 weeks. Nobody's worked any harder. This is Little's Law: average cycle time is the work in progress divided by the throughput. Below, a line shows a job's life: asked for, started, finished. Lead time runs from asked to finished. Cycle time runs from started to finished." w="640" h="636" say=""></prop>`,
          `When a job's stuck, don't leave it sitting among the others looking busy. Put a red tag on it, with a name and a reason. Then it's visible, and you've got a blocker list anybody can read from across the room. Go through it at the standup, and keep asking. If the same thing's been read out three days running, it's gone past talking about. Somebody goes and sorts it out that morning. If the team can't shift it, that somebody's you.`
        ],
        terms:[
          [`Kanban board`,`Columns for each step of the work, with a card for each job, moved by the people doing it.`],
          [`WIP limit`,`The most jobs allowed in one column at a time. When it's full, help finish something.`],
          [`Pull system`,`People take the next job when they've room for it. Nobody loads it onto them.`],
          [`Throughput`,`How many items are finished in a set time.`],
          [
            `Cycle time and lead time`,
            `Cycle time runs from starting a job to finishing it. Lead time runs from when it was asked for.`
          ],
          [`Little's Law`,`Average cycle time = work in progress / throughput.`],
          [`Blocker list`,`Stuck items where everybody can see them, each with a name and a reason.`]
        ],
        exam:`Lots in progress and nothing finishing means set or respect a WIP limit. A full column means help clear it. Raising the limit, starting something new or adding a column are the distractors.`
      },
      {
        h:`Three lines worth reading`,
        body:[
          `I don't trust a chart I can't read with rain in my eyes. These three pass.`,
          `The burndown chart's the simplest. How much is left? You draw a straight line from everything on the first day down to nothing on the last, and then you put a dot each day for what's really left. It takes about a minute, straight after the standup.`,
          `<prop type="chart" kind="burndown" title="Jobs left on the harbor wall" left="40,36,33,32,27" days="8" unit="jobs" say="A burndown over eight days. It starts at 40 jobs and the plan falls by 5 a day. After day 1 there are 36 left, after day 2, 33, after day 3, 32, and after day 4, 27, when the plan says 20."></prop>`,
          `If your dots are above the line there's more left than there should be, so you're behind. Below it, you're ahead. Here it's the end of day four of eight, half the time's gone, and there ought to be 20 left. There are 27. So they're 7 jobs behind. They've done 13 in four days, so a bit over 3 a day, and 27 at that rate's going to be more than eight days. They've got four. You'd want to know that now.`,
          `A flat bit means nothing got finished. It might be that nobody did anything, but more often it's that everybody's started something and nobody's ended anything. Only count what's done. If you let people knock a bit off for being halfway through, the line comes down beautifully until the last day.`,
          `The trouble with a burndown is it can't tell you why. If the line goes up, did you go backwards, or did somebody add ten jobs? A burnup chart shows you. It's got two lines, one for what's done, climbing, and one for the total, which ought to be flat.`,
          `<prop type="chart" kind="burnup" title="Done against the total" per="Sprint" done="0,14,29,43,58" scope="70,70,85,85,95" days="6" say="A burnup over six sprints, with four finished. Work done climbs from 0 to 14, 29, 43 and 58 points. The total scope steps up from 70 to 85 in sprint 2, and to 95 in sprint 4."></prop>`,
          `That team's steady. About 14 or 15 points every sprint. They'd have been finished in five if it had stayed at 70. It didn't. It went up to 85 and then 95. There are 37 left, so it's nearer seven sprints altogether, and you can take that picture to whoever's been adding things. You don't have to say a word.`,
          `The last one's the cumulative flow diagram. Every step of the work's a colored band, stacked up, week by week.`,
          `<prop type="chart" kind="cfd" title="Repairs by step, weeks 1 to 5" labels="W1,W2,W3,W4,W5" done="3,7,11,14,16" checking="2,3,5,9,14" mending="5,5,5,5,5" waiting="25,20,14,7,0" say="A cumulative flow diagram over five weeks, with 35 repairs in all. The done band grows from 3 to 16, slower each week. The checking band swells from 2 to 14. The mending band stays at 5. The waiting band shrinks from 25 to nothing."></prop>`,
          `You read it two ways. Straight up at any one week, the thickness of a band's how many jobs are sitting in that step. Straight across, from where the work gets started to where it gets done, is roughly how long a job takes. If the bands keep the same thickness, the work's flowing. If one gets fatter, that's where it's piling up, and it's the bottleneck. Here it's checking. The menders are as busy as ever and they're burying the one person who checks. So you wouldn't hire another mender. You'd stop two of them mending and have them help check.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-cfd.svg" title="Diagram: Reading the bands" alt="A cumulative flow diagram with three bands over five weeks: done at the bottom, checking in the middle and mending on top. The mending band stays 3 jobs thick. The checking band grows from 1 to 13, so that's the bottleneck. A line straight up at week 3 measures 10 jobs in hand, from 8 done to 18 started. A line straight across, at the 11th job, runs from when it was started to when it was done, a bit over 2 weeks. So you wouldn't hire another mender. You'd get two of them to help check." w="640" h="740" say=""></prop>`
        ],
        terms:[
          [`Burndown chart`,`Work left, by day or by sprint. Above the plan line means behind.`],
          [`Burnup chart`,`Work done against the total, as two lines. It shows when scope has been added.`],
          [
            `Cumulative flow diagram`,
            `Bands for each step of the work, stacked over time. A band that gets thicker is a bottleneck.`
          ],
          [`Bottleneck`,`The step that's slower than the rest and holds everything up.`]
        ],
        exam:`Burndown: what's left, and above the line is behind. Burnup: what's done, and whether the scope moved. Cumulative flow: a band getting wider is a bottleneck, up and down is work in progress, and straight across is the time an item takes.`
      },
      {
        h:`Looking after the work itself`,
        body:[
          `You can be quick for a week by being messy. Everybody's done it. You leave the coil where it fell and you don't label the valve, and on Thursday it costs somebody a morning.`,
          `That's technical debt. It's the shortcuts you took to be quick, and you pay for them later with interest, because every new job has to climb over the old mess. Now and then it's worth it. If you've got to have something working tonight, then take the shortcut, but put it on the backlog so it gets paid off and nobody pretends it didn't happen. When a team gets slower every sprint and can't tell you why, look there first. Then keep a bit of every sprint for clearing up.`,
          `Software crews have a set of habits for this called Extreme Programming, XP for short. The names come up on the exam. Pairing's two people on one job. One does it, the other watches and thinks, and they swap. You'd think it'd take twice as long, and it doesn't, because the mistakes get caught while they're still cheap, and afterwards there are two people who know how it works. Test driven development means you write the check before you make the thing, so you've decided what right looks like before you're in love with what you've got. Continuous integration means everybody joins their bit to the whole every day, a few times a day, and it gets tested every time. If your bit doesn't fit you find out by suppertime. Refactoring's tidying up the inside of something without changing what it does.`,
          `They're all the same thought, really. Find it early. A bad joint you find in the hour costs you ten minutes. If you find it with the tide in, it costs you whatever's behind it.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-debt.svg" title="Diagram: Find it early" alt="First, technical debt: a shortcut you take today that you pay for later, with interest. Put it on the backlog and keep a bit of every sprint to pay it off. Then four habits from Extreme Programming that find mistakes early. Pairing: two people on one job, and they swap. Test first: write the check, then make the thing. Continuous integration: join your bit to the whole every day, and test it. Refactoring: tidy the inside without changing what it does. At the bottom, a bad joint found in the hour costs ten minutes. With the tide in, it costs whatever's behind it." w="640" h="965" say=""></prop>`,
          `So the checking never gets saved up for the end. Quality reviews go on the whole time, a bit here and a bit there. Somebody who didn't do the job takes a look at it before it's called finished, and that's a peer review. At a parachute club, a pack isn't done till somebody else has been over it. Some things want a real inspection, with a list and a name at the bottom. A sprint review's a check too, since that's when the people who'll use it get hold of it. Write down what you find. If the same joint's leaked three times, leave the joint alone for a minute and go and see how they're being made. If the exam says the faults keep turning up at the end, look sooner and look more often. One great big test on the last day's the wrong answer.`,
          `And go at a pace you can keep up. Tired people make holes. If you run a crew sixteen hours a day you'll get more out of them for about four days, and after that you'll spend your time fixing what they did. If the hours and the mistakes are both going up, bring the hours down and move some of the work. A bonus won't help. Nor will a speech.`
        ],
        terms:[
          [`Peer review`,`Somebody who didn't do the work checks it before it's called finished.`],
          [`Technical debt`,`The cost you pay later for shortcuts taken now.`],
          [
            `Extreme Programming (XP)`,
            `An agile method built on engineering habits such as pairing, writing tests first and joining work up often.`
          ],
          [`Test driven development`,`Writing the test first, then making the thing that passes it.`],
          [`Continuous integration`,`Joining everybody's work together often, with a test every time.`],
          [`Refactoring`,`Cleaning up how something's built without changing what it does.`],
          [`Sustainable pace`,`A speed the team could keep up for as long as it takes.`]
        ],
        exam:`If quality's dropping and every sprint's slower than the last, make the technical debt visible on the backlog and set aside room for it. Long hours with rising errors call for a sustainable pace, not rewards or pressure.`
      },
      {
        h:`One small change at a time`,
        body:[
          `The cafe by the ferry shuts for a quarter of an hour every Friday, and all four of them sit down with a cake each and say what drove them mad that week. It's the best run cafe on this coast.`,
          `The retrospective's got one job, and that's to make the next round a little better than this one. What went well, what didn't, what'll we change? It isn't for finding out whose fault it was. If people think it is, they'll tell you everything's fine, every time, until something isn't. Start with something that worked. Ask what got in their way, and then be quiet for longer than you'd like.`,
          `You'll get a lot of ideas, and you can't do them all. The cafe picks one, or two if they're tiny. One week it was where the milk lives. Put a name on it, and put it in with the rest of the work so it doesn't get lost. Then try it next time around, and at the next retrospective the first question is, did that help? Ten good ideas on a wall that nobody's doing are only decoration.`,
          `It's got a real name, continuous improvement. The Japanese word's Kaizen, and it means lots of small changes made by the people who do the work, all the time, instead of one great big one from the office every five years. There's a loop that goes with it, plan, do, check, act, or PDCA. Plan a small change. Do it, somewhere small. Check whether it did any good. Act on that, which means keep it or drop it. Then around you go. A retrospective every sprint gives you the loop whether you notice it or not.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-pdca.svg" title="Diagram: One small change, then around again" alt="A loop of four steps for one small change at a cafe. Plan: keep the milk by the machine. Do: try it for a week. Check: did it help? Act: keep it or drop it. Then around again with the next one. The retrospective picks the change: one or two, with a name on each, put in with the rest of the work. The first question next time is, did that help? Lots of small changes made by the people who do the work is called Kaizen." w="640" h="744" say=""></prop>`,
          `Lean's where a lot of this started, in car factories. Its big idea's waste, and waste is anything the customer wouldn't pay you for. Waiting. Carrying things twice. Making more than anybody wants. Doing it again because it was wrong. When you're stuck for something to improve, follow one job from the start to the end and count how much of its life it spent waiting for somebody. It's nearly always most of it.`,
          `If what you've learned would help other people, send it on. Put it in the company's standards, or tell the crew next door. A good idea that stays inside one team dies when the team breaks up.`
        ],
        terms:[
          [`Continuous improvement`,`Making the way you work better in small steps, all the time.`],
          [`Kaizen`,`Small, constant improvements made by the people who do the work.`],
          [`PDCA`,`Plan, do, check, act. A loop for trying a change and keeping it only if it helps.`],
          [`Lean`,`Cutting out waste, which is anything the customer wouldn't pay for, such as waiting and rework.`]
        ],
        exam:`A good retrospective ends with one or two changes, with owners, tried in the next sprint and checked at the next retrospective. If it's turned into blame, bring it back to the process. If the lesson helps other teams, put it into the organization's standards.`
      },
      {
        h:`What you're for now`,
        body:[
          `When it's going well there's nothing for you to do, and it's horrible. You'll want to join in. Don't.`,
          `I've talked about servant leadership already. You clear the road and they do the driving. It's harder than it sounds, because clearing the road's dull and the driving looks like fun. So what does it look like on an ordinary day? You ask what's stopping them and you go and deal with it. You see they've got the equipment. You keep people off their backs. When somebody asks you what to do, you say, what do you think? And then you wait, and mostly they knew.`,
          `The library wants its returns sorted by nine, and it doesn't want any lost. If the two who do it would rather sort by color first, that's up to them. You give people the result you need and the limits, and you hand over the rest. That's called empowering people, and it isn't being nice. They're closer to it than you are, so they'll see things you can't.`,
          `There are times you do step in. If somebody could get hurt, you don't ask for views. If they're new and they don't know how, "it's up to you" isn't freedom, it's leaving them to drown. If the team's going around and around and can't settle something, help them settle it. And if it's something outside, money or a supplier or somebody else's boss, that was always yours.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-stepin.svg" title="Diagram: Clear the road, or step in?" alt="Most days you clear the road: ask what's stopping them, get them the equipment, keep people off their backs, and when they ask what to do, say, what do you think? Give them the result and the limits and let them decide how. Then four times you do step in. Somebody could get hurt. They're new and don't know how. They're going around and around and can't settle it. It's outside the team, like money or a supplier. A deadline getting close isn't on the list." w="640" h="826" say=""></prop>`,
          `So there's one question worth asking before you open your mouth. Who's nearest to it? Mostly it isn't you.`
        ],
        terms:[
          [`Servant leadership`,`Leading by asking what's in people's way, clearing it, and leaving the how to them.`],
          [`Empowering the team`,`Giving people the goal, the limits and the right to decide how.`]
        ],
        exam:`For a team that knows its job, pick the answer where the leader clears obstacles and lets the team decide. Step in directly when there's danger, or when people don't have the skill yet. Taking control because a deadline's close is a distractor.`
      },
      {
        h:`What to count`,
        body:[
          `Count the wrong thing and people will get very good at it. I knew a boatyard that counted hours, and by the end nobody in it could finish anything before six.`,
          `A measure you've picked because it tells you if the job's working is called a key performance indicator, a KPI. Pick a few. Write down what exactly it counts, who counts it, how often, and what number would make you do something. If you change how you count it halfway through, March doesn't match April and you can't tell anybody anything.`,
          `Count what's finished and useful. Hours worked, meetings held and slates moved will all go up beautifully on a job that's going nowhere, and people call those vanity metrics. One figure by itself can't tell you which way it's heading, either, so show the trend.`,
          `You need to have settled what winning looks like, though, or you won't know what to count. What would have to be true for people to call this a project success, and who gets to say? Those are your success criteria. They're agreed with the sponsor and the people it's for, early on, and each one gets something you can measure and a figure to reach. Finishing on time might be one. It's hardly ever the only one, because you can be bang on time with a thing nobody wanted. Ours are on the hatch. Nobody hurt, no oil in the sea, and afloat by the thirty first. You could go and look at all three.`,
          `You want one that looks back and one that looks forward. How many we finished last week's a lagging measure. It's true, and it's too late to do anything about. How many are stuck right now, or how fast the pile's growing, is a leading one, and it's a warning.`,
          `<prop type="img" src="courses/salvage/figs/dia-c5-count.svg" title="Diagram: What's worth counting?" alt="Three groups of measures. Worth counting: jobs finished and in use, shown as a trend. That looks back, so it's lagging. Also worth counting: jobs stuck right now, or how fast the pile's growing. That looks forward, so it's leading, and it's a warning. Not worth counting: hours worked, meetings held, slates moved. They go up on a job that's going nowhere, and they're called vanity metrics. Before you count anything, agree what winning looks like: success criteria, each with a measure and a figure to reach. Nobody hurt, no oil in the sea, afloat by the thirty first." w="640" h="831" say=""></prop>`,
          `For the team, put it all where they walk past it. Boards, burndowns, the blocker list. For the bank, or the head office, you pull out the one or two that help them decide something. They can come and look at the board if they like. They hardly ever do.`,
          `Whatever you write down to plan the job, or to keep track of it, is one of its artifacts. A backlog's one. So's a board, a schedule, a risk register, a log of who decided what. You don't need the whole set, and you don't copy the set off the last job. You ask who's going to pick it up, and what they'll do because of it, and you make it that size. That's tailoring the artifacts. My lot need to see who's got what while they're wearing wet gloves, so we've got a task board made out of rope. Greer has to show the government that we're safe, so Greer gets names and dates and signatures. If nobody would miss a form, stop filling it in. If a law or a contract asks for it, you keep it, and you can still keep it short.`
        ],
        terms:[
          [
            `Success criteria`,
            `What has to be true for the project to count as a success, agreed early, each with a measure.`
          ],
          [`Tailoring artifacts`,`Picking the documents and boards this project needs, and how much goes in each.`],
          [
            `KPI`,
            `Key performance indicator. A measure picked in advance because it shows whether the work is on course.`
          ],
          [
            `Leading and lagging measures`,
            `A leading measure warns you what's coming. A lagging one tells you what's happened.`
          ],
          [`Vanity metric`,`A number that goes up whether or not the job's going well.`]
        ],
        exam:`The best status measure counts finished, usable work, is measured the same way each time and comes with a trend. "Tasks started" and "hours worked" are activity. Match the detail to the person: the board for the team, a short trend for the sponsor or regulator.`
      }
    ],
    video:[]
  },
  scenes: [
    { id:`f5s1`, storyQuiet:true, domain:`Process`, task:`R1`, code:`R1.4`, title:`Norway`, q:`Both of my tugs have gone, and the whole plan was built on them. What do I change?`,
      text:(s,all,G)=>[
        `She'll do eleven knots if you're rude to her. I was. I caught the second one off the point, and I came up right in under the back of it, because that's the only place they'd have to look at me.`,
        `There's a propeller in there that's taller than I am. The water comes out in a heap, and it stood the Tilly up on her tail, and then it came in over the front and it got me in the chest. My feet went. I had the wheel in one hand, and my legs were over the side, in my socks.`,
        `<span class="said" data-who="Tamsin" data-tone="Raised, plain.">"Where are you going?"</span> I shouted.`,
        `The skipper leaned out over the rail, and he had the decency to look bad about it. Norway, he shouted. A month's work, and the money was up front.`,
        `<span class="said" data-who="Tamsin" data-tone="Shouted, sharp.">"Who off?"</span> I shouted.`,
        `He didn't know. It was all done on the phone. Somebody nice, he said.`,
        `I let her drop back out of it, and I bailed her out with a biscuit tin, and I watched them get small. And I had a plan on a wall with TUGS on nearly every line.`],
      opts:[
        {t:`Hold the plan as it is, and spend today calling around for another pair of tugs.`, s:0, d:{trust:-1,conf:-2,health:-4},
          after:`I'd called every tug between Bergen and Cork the week before. I called them all again, and they were very sorry again.`,
          why:`Your plan leaned on something that isn't there any more. Waiting for it to come back costs you tides. Ask what the tugs were for, and find another way of getting that done.`},
        {t:`Tell everybody it'll be two small boats now, and work out later on if it can be done.`, s:1, d:{trust:2,conf:1,health:1},
          after:`They were all for it. At lunchtime somebody asked how much a small boat holds, and it went quiet.`,
          why:`It's the right idea, and you've been quick. But you've swapped the way you do it and not looked at whether it still gets you there. Do that sum first. It takes a minute, and people will ask.`},
        {t:`Move the date back a month, since nobody could be expected to do it without tugs.`, s:0, d:{trust:-2,conf:-1,health:-6},
          after:`I tried it out loud, in the boat, to see how it sounded. The rockets start on the first of November.`,
          why:`You can't move that date, and neither can anybody else. When something breaks, start by asking what's fixed. The goal is, and so's the day. The way you get there isn't.`},
        {t:`Keep the job and the date. Swap the tugs for two small boats, in a lot of short trips.`, s:3, best:true, d:{trust:4,conf:6,health:5},
          after:`What did I need two tugs for? To hold one big barge still. So what if there wasn't a big barge? I scratched it on the biscuit tin. There was Murdo's workboat, and there were the two sisters with the crab boat. You could get a rubber tank inside each of those that'd hold twenty tons. That made forty a tide, if nothing went wrong. Forty into two hundred and ten. It was six trips, and we had forty one tides left. I went home and I got them all up, and I showed them the lid of a biscuit tin. <span class="said" data-who="Murdo">"Do we still get the biscuits?"</span> Murdo said.`,
          why:`Some of a plan's fixed and some of it's only how you meant to do it. The goal and the date stay. The method can change halfway through, as long as you've done the sum and told everybody. A good plan says which part's which, so you know what you're allowed to swap.`}
      ]},
    { id:`f5s2`, storyQuiet:true, domain:`Process`, task:`R8`, code:`R8.1`, title:`Pastries`, q:`The schedule's got a line for every day until the thirty first, and it's wrong by breakfast. How do I plan?`,
      text:(s,all,G)=>[
        `There was a gray boat on the wreck when I got back, and Kester was at the wheel of it.`,
        `He'd brought pastries, in a white box, with a ribbon on it.`,
        `<span class="said" data-who="Kester" data-tone="Quiet, polite, even.">"I was told to keep close,"</span> Kester said. You say something to him, and there's a second when nothing comes, as if it's got to go and check with somebody. <span class="said" data-who="Kester">"How is Inês?"</span>`,
        `He'd turned his cuffs back, once, both the same. I looked at his wrists, and then I was mad at both of us.`,
        `<span class="said" data-who="Kester" data-tone="Quiet, polite, even.">"And your brother,"</span> Kester said. <span class="said" data-who="Kester" data-tone="Soft, polite, very even.">"An hour, under that lid. One would lose count."</span>`,
        `It was kindly meant. Everybody on Skarra knew about the hour. I stayed cold till lunch, all the same.`,
        `I went around the back of the deckhouse with the radio and said I wasn't having him near her. The owner gets one boat alongside, Greer said, it's in the rules. And what did we have? We had a mug, and a shackle pin, and four bolts in a bag. We had Inês, who'd heard a door being bolted, and twelve people who said she'd run a ship on to a rock. None of it had Kester's name on. Not yet, Greer said.`,
        `I went back down there. <span class="said" data-who="Tamsin">"You don't set foot on her,"</span> I said. <span class="said" data-who="Tamsin">"And you anchor off. Out there."</span>`,
        `He didn't move. I'd put my hand on his rail, to lean over and say it. He looked at it. Then he took out a handkerchief, an ironed one, and he took hold of my wrist, quite lightly, and he wiped the rust off my fingers. He did them one at a time. I let him do three.`,
        `<span class="said" data-who="Kester" data-tone="Very soft, unhurried, close.">"You check everybody's line,"</span> Kester said. <span class="said" data-who="Kester" data-tone="Very soft, unhurried, close.">"I have watched you do it. Your brother's twice."</span> He folded the handkerchief, with the dirty side in. <span class="said" data-who="Kester" data-tone="Very soft, polite, cold.">"There should be somebody who checks yours."</span>`,
        `I looked down. The clip on my harness was hanging open. The end of my line was lying over his rail, and there was the sea, going by between the two of us. I always do that clip up. I'd have sworn to it.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, shaken, holding firm.">"Anchor off,"</span> I said. It didn't come out very loud.`,
        `<span class="said" data-who="Kester">"Of course,"</span> Kester said, and he went and dropped his anchor, very neatly, just about where I'd pointed.`,
        `I told Zadie I'd forgotten to do my clip. I think I wanted to have.`,
        `He sat there and he watched us. <span class="said" data-who="Tamsin">"What does the schedule say about today?"</span> I said.`,
        `The engineer had all four pages of it. <span class="said" data-who="Zadie">"It says Thursday, pump fuel,"</span> Zadie said, reading over his shoulder. <span class="said" data-who="Zadie">"With the tugs."</span> And the wind had gone around, and there was a sea coming in over the rock that hadn't read any of it.`],
      opts:[
        {t:`Plan the next two tides to the hour, with one rough line for everything past that.`, s:3, best:true, d:{trust:4,conf:5,health:5},
          after:`<span class="said" data-who="Tamsin">"What can we see from here?"</span> I said.<br><br> <span class="said" data-who="Zadie">"Today,"</span> Zadie said. <span class="said" data-who="Zadie">"Tomorrow, if I squint."</span><br><br> So that's what we wrote. This afternoon's tide and tonight's, hour by hour, and who was in the water, and when it'd go slack. You get about forty minutes when it isn't running either way. After that she takes your legs off. Everything past Monday noon got one line. Rest of the fuel out. Stand her up. Float her. And the thirty first at the bottom, on its own.<br><br> It all went on the one page. Zadie put a three in the corner. The engineer asked what he should do with the other three pages. Robbie had one of Kester's pastries in his mouth by then. He just held his hand out for them, for his boots.`,
          why:`Plan the near part in detail and the far part in outline, and fill in the next bit when you get to it. That's called rolling wave planning. The end date's still on the page. You just don't pretend to know what's happening on a Thursday you can't see yet.`},
        {t:`Write out all four pages again with the small boats in, right up to the thirty first.`, s:0, d:{trust:0,conf:-2,health:-4},
          after:`It took Zadie till two. It was beautiful. At ten past two the wind went around again.`,
          why:`That's hours of good work on days you know nothing about. The more detail you put on a far off day, the more of it you'll be crossing out. Spend the time on the next two tides.`},
        {t:`Do without one for now, as everybody up here can see for themselves what needs doing.`, s:0, d:{trust:1,conf:-4,health:-5},
          after:`Everybody could. We had six people see to the pump, and nobody saw to the boat.`,
          why:`A schedule that's wrong is no reason not to have one. There's forty minutes of quiet water, twice today, and somebody's got to be ready for it. Plan close in, where you can see.`},
        {t:`Work out this afternoon's tide, and leave everything after it till we've got there.`, s:1, d:{trust:2,conf:2,health:2},
          after:`The afternoon went well. Then it was dark, and nobody'd charged the lamps for the night.`,
          why:`Planning what you can see is right. But one tide's too short, because tonight's gear has to be got ready this afternoon. And if there's nothing at all past it, people stop knowing where it's going.`}
      ]},
    { id:`f5s3`, storyQuiet:true, domain:`Process`, task:`R9`, code:`R9.4`, title:`Three ropes`, q:`They're all asking Zadie what's next, and she's asking me, and I've got a hose in my arms. What do I do?`,
      text:(s,all,G)=>[
        `It smells like a road being laid, inside your nose.`,
        `I was in the gutter, that's the bottom of the deck, where it goes into the sea. I was up to my waist, with the end of the fuel hose in my arms, and I didn't know which pipe it was going on.`,
        `<span class="said" data-who="Lad" data-tone="Raised, easy.">"What's next?"</span> Robbie shouted, up on the ridge.`,
        `<span class="said" data-who="Zadie" data-tone="Raised, harassed.">"I don't know, I'm asking her!"</span> Zadie shouted. She had five people around her. <span class="said" data-who="Zadie">"Tamsin! What's next?"</span>`,
        `<span class="said" data-who="Tamsin" data-tone="Shouted, sharp.">"What was last?"</span> I shouted.`,
        `They didn't know that either. The sisters had just coupled up the forward pipe. An orange jacket had undone it, thinking it was a mistake. Then somebody opened the valve.`,
        `It came out of there like a black arm. It took me under the chin, and I was on the bottom of the gutter with a steel collar on top of me and my eyes and my mouth shut, thinking, well, that's one ton out.`],
      opts:[
        {t:`Have Zadie read the jobs out every hour, with who's on which, so they've all heard it.`, s:1, d:{trust:2,conf:2,health:1},
          after:`She did it on the hour. It was right for about ten minutes, and there were still fifty minutes to go.`,
          why:`Now everybody's got the same story, and that's worth having. But it goes stale as soon as she's stopped talking, and she's lost ten minutes of sums. Let the people doing the work show where it stands.`},
        {t:`Tell them all to ask me and nobody else, so there's just the one answer going about.`, s:0, d:{trust:-1,conf:-2,health:-4},
          after:`I had oil in both ears. Eleven people asked me things, and I said yes to all of them.`,
          why:`One answer's good, and one person to ask isn't. You're in the sea with a hose. Everybody would be standing waiting for you. Put it where they can see it without asking.`},
        {t:`Hang the jobs where they'll all see them, on three ropes. Whoever has one moves it.`, s:3, best:true, d:{trust:5,conf:5,health:5},
          after:`They got the collar off me, and Peg wiped my eyes with a pastry box. The floating boom had kept it all in there with me, and Greer went the whole way along it to make sure.<br><br> Then I strung three ropes across the hatch, one under another. Waiting, in hand, done. One job to a slate, and Zadie hung them on the top rope with the one she wanted soonest at the front. <span class="said" data-who="Tamsin">"When you take a job, put your name on it and move it down,"</span> I said. <span class="said" data-who="Tamsin">"You do. And when it's done you move it again."</span><br><br> <span class="said" data-who="Lad">"What do I ask, then?"</span> Robbie said.<br><br> <span class="said" data-who="Rigger">"You don't,"</span> Peg said. <span class="said" data-who="Rigger">"You look."</span>`,
          why:`Put the work where everybody can see it, one job to a card, in columns for waiting, doing and done. The person who does it moves it, so it's always true. It's a task board. Nobody has to ask what's next, and two people don't do the same job.`},
        {t:`Give each crew its own list of jobs to get on with, so that they don't have to ask.`, s:0, d:{trust:1,conf:1,health:-3},
          after:`They stopped asking. Two of the lists had the forward pipe on them, and both of those crews were very quick.`,
          why:`They'd have plenty to do, and none of them could see what the others were up to. That's how the pipe got done twice. It wants to be one lot of work, in one place, that everybody can see.`}
      ]},
    { id:`f5s4`, storyQuiet:true, domain:`People`, task:`P3`, code:`P3.1`, title:`Finished`, q:`The crew swore that hose was finished, and it's just had a diver by the throat. How do I stop that?`,
      text:(s,all,G)=>[
        `It went slack at quarter past three, and we started pumping.`,
        `The diver was going down to look at the valve. You can't see anything down there. It's like diving in a coat pocket. But that hose was finished. It said so, on the bottom rope.`,
        `Her line went tight, and then it went mad.`,
        `Dov got hold, and so did I, and we pulled, and she came, and then she stopped. <span class="said" data-who="Dov">"Give,"</span> Dov said, and we gave her a yard, and he counted three, and we pulled again, and up she came with a hose around her neck. She coughed up black. Then she went to look for whoever had tied it.`,
        `It was the man who does the lights at Christmas. He'd tied it, all right, at this end.`,
        `<span class="said" data-who="Diver">"And the other end?"</span> the diver said.`,
        `<span class="said" data-who="Murdo">"He'd have got round to it,"</span> Murdo said, kindly.`,
        `She had a red mark all the way around.`],
      opts:[
        {t:`Have Dov go down and check over every job himself before the slate can be moved to done.`, s:0, d:{trust:1,conf:-1,health:-5},
          after:`Dov had done two of them when the water started running. There were nine more, waiting for Dov.`,
          why:`You'd catch some, and you'd use up the one man you can't spare. They'd still not know what he was looking for. Agree what finished means, and then anybody can check it, before he ever gets there.`},
        {t:`Tell them all that a hose isn't done till both ends are tied, and get back to work.`, s:1, d:{trust:2,conf:2,health:1},
          after:`Every hose had both ends tied after that. The next one had a wrench left inside it.`,
          why:`That's right, for hoses, for today. It'll be something else next time. Do it right once, for every job, and get them to say what goes in it, because they know what gets left out.`},
        {t:`Take that crew off the hoses, and put them on something where nobody's going to get hurt.`, s:0, d:{trust:-5,conf:-1,health:-2},
          after:`They went and coiled ropes. They were the only ones who knew how the pump worked.`,
          why:`He did what he'd been asked, and he thought he'd finished. Nobody ever told him what finished was. If you move him you've still got the same gap, with somebody else standing in it.`},
        {t:`Have them all agree what ready means and what done means. Paint it on the wall.`, s:3, best:true, d:{trust:5,conf:4,health:6},
          after:`<span class="said" data-who="Tamsin">"What would you want to know, then,"</span> I asked her, <span class="said" data-who="Tamsin">"before you went in?"</span><br><br> That somebody had checked the air, she said, and whose hands were on her line, and what the sea was doing. So that was ready. No slate came down till you had all three.<br><br> Then I asked the man who does the lights what done was. He'd gone red.<br><br> <span class="said" data-who="Rigger">"Tied off,"</span> Peg said. <span class="said" data-who="Rigger">"Both ends."</span><br><br> <span class="said" data-who="Dov">"Tested,"</span> Dov said. And pick your tools up, he said, very quietly.<br><br> It went up on the deckhouse in white paint. He hung his slate back on the middle rope himself, and the diver went and held the other end for him.<br><br> Dov did one more while the brush was wet, on the hatch, for the whole job. DONE IS, it said. EVERYBODY OFF. SHE'S STEADY. NO OIL IN THE SEA. Somebody ought to write it down, he said, while we were awake.`,
          why:`Two people can both say done and mean different things. So write down what has to be true before a job's started, and what has to be true before it's finished, and have the people who do the work agree it. Those are the definition of ready and the definition of done.`}
      ]},
    { id:`f5s5`, storyQuiet:true, domain:`People`, task:`P3`, code:`P3.2`, title:`The low part`, q:`Murdo's found a faster way of moving the hoses, and it isn't mine. Do I let him?`,
      text:(s,all,G)=>[
        `I was hanging off the bottom rail by one arm with a hose across my shoulders, doing it my way.`,
        `My way, there were six of you, and you carried it. We had half an hour left, and we'd moved four tons.`,
        `<!--sfx:crane-hoist-->`,
        `Then there was a shadow, and it was the crane. The barge was back, on new chains, with a dent in it, and Murdo had hung a loop of hose off the hook. He let the swell pick the barge up, and the hose went with it, and it swung in over my head like a jump rope and landed across the next pipe, exactly, all by itself. It dripped on me.`,
        `<span class="said" data-who="Murdo" data-tone="Raised, cheerful.">"That's twice as fast,"</span> Murdo shouted down. <span class="said" data-who="Murdo">"I've been wanting to do that all day!"</span>`,
        `<span class="said" data-who="Rigger" data-tone="Low, level, dry.">"She said carry it,"</span> Peg said.`,
        `I had said carry it. I'd seen a hose come down off a hook once, on somebody. He was hauling up the next one.`],
      opts:[
        {t:`Say what can't happen, and leave them the how. Look at how it's gone after a tide.`, s:3, best:true, d:{trust:6,conf:5,health:3},
          after:`<span class="said" data-who="Tamsin" data-tone="Shouted, firm.">"Nobody's ever under it,"</span> I shouted. <span class="said" data-who="Tamsin">"Not one drop in the sea. And if anybody's hand goes on their hat, it stops in the air. The rest is up to you."</span> He tried that one first, with Robbie being the hat, and it stopped so dead that it hummed. They put the smaller sister on the collar, and I'd never have thought of that.<br><br> And he counted them in. <span class="said" data-who="Murdo" data-tone="Raised, singsong, cheerful.">"That's one! That's two!"</span> By quarter to four he'd started singing, and there's a low part, and he pointed at the riggers till they did it. They had us on in the shop, over on Skarra, and the shop did it as well. By four we'd had fourteen tons. My way, it'd have been six. Una's two tides were up, so I called her and gave her the fourteen, and she said she knew, she'd been singing.`,
          why:`Your job's to say what has to be true. How they get there is up to the people with their hands on it, because they can see things you can't. Give them the limits, let them try it for a short time, and look at what happened. That's a team managing its own work.`},
        {t:`Tell him no, and carry on by hand, since I know what one of those does when it drops.`, s:0, d:{trust:-4,conf:-1,health:-2},
          after:`He put it down very gently. We carried it. Nobody sang, and we got six tons.`,
          why:`You've got a good reason to be frightened, so tell them what it is. That's a limit they can work inside. Saying no to the whole of it throws away the one person who'd found a better way.`},
        {t:`Tell him he can do it however he likes, as he's the one who knows what a crane can do.`, s:0, d:{trust:3,conf:1,health:-6},
          after:`He was brilliant. On the fourth one Robbie walked underneath to pick up his glove.`,
          why:`Trusting him's right. But you know something that he doesn't, and you kept it to yourself. Leave them the how, and be very plain about what can't be allowed to happen.`},
        {t:`Let him do it, and stand next to him and tell him when each one's all right to go.`, s:1, d:{trust:1,conf:1,health:3},
          after:`He looked at me before every single one. It was safe, and it was exactly as fast as carrying it.`,
          why:`You let him try it, and you've kept people safe. But they're still waiting for you to say. If you tell them the limits first, they don't need you to say yes to every lift.`}
      ]},
    { id:`f5s6`, storyQuiet:true, domain:`Process`, task:`R8`, code:`R8.3`, title:`Fingers`, q:`Nobody's ever opened a tank like this one. How do I find out how big the job is?`,
      text:(s,all,G)=>[
        `I wrote Selby his note at six, sitting on the hatch. Fourteen tons out. Tonight we'd have a try at the forward tank. The only thing that worried me was the hose reel. It's a big iron drum that keeps the hoses up off the bottom, and if we lost that they'd be lying around under there like spaghetti.`,
        `He always wrote back. Get some sleep, he put.`,
        `At nine I was in the front end of the ship, on my stomach, in a space about as tall as a coffee table, undoing a lid. Dov was behind me, holding on to my belt.`,
        `The last bolt came out and the lid breathed on me, warm and sweet. That's gas, off the oil. It puts you to sleep. I thought I might put my head down.`,
        `<span class="said" data-who="Dov" data-tone="Low, sharp, urgent.">"Out,"</span> Dov said. I heard him from a long way off. Then I was going backward by my belt, with my chin bumping.`,
        `I threw up over the rail for a while. He'd put a glove down in there on a string, and what came up on it wasn't like gravy. It was like taffy. We'd only put air on the list for divers. Dov went and painted TANKS next to it.`,
        `<span class="said" data-who="Zadie">"How long's it going to take?"</span> Zadie said. <span class="said" data-who="Zadie">"Hours, please."</span>`,
        `The engineer said four. The pump hand said it'd be more like twenty. He's a big man, with a beard you could lose a wrench in.`],
      opts:[
        {t:`Ask the engineer to name the hours, as he's the one who's worked on ships' tanks before.`, s:0, d:{trust:0,conf:-3,health:-3},
          after:`He said four again, and then he saw everybody's faces, and he said ten.`,
          why:`He's never opened one of these either, so it's a guess with a clean collar on. You'll do better with everybody's eyes on it. Ask how it compares with something you've all done.`},
        {t:`Size it against this afternoon's tank. All show fingers at once, then the odd ones talk.`, s:3, best:true, d:{trust:5,conf:5,health:4},
          after:`<span class="said" data-who="Tamsin" data-tone="Level, quick.">"Never mind hours,"</span> I said. <span class="said" data-who="Tamsin">"This afternoon's tank, call that one finger. How many of those is it? All together, and don't look at anybody."</span><br><br> It was two, and two, and three, and two. The engineer had one up. And the diver had both hands in the air, with eight.<br><br> She was the only one who'd touched it. It was cold as a stone, she said, and you'd never get that up a hose till somebody had warmed it.<br><br> The engineer went a bit quiet. He could run steam down, he said. We put our hands up again, and it was about three. Zadie wrote a 3 on the corner, and hung it, and I threw up again.`,
          why:`People are bad at guessing hours and good at saying this one's bigger than that one. So size it against a job you've all done. Have everybody show at the same time, so nobody copies. Then ask the highest and the lowest why. That's where the thing nobody knew is. It's called planning poker.`},
        {t:`Leave a size off it, and get it open, since we won't know how long until we're in there.`, s:0, d:{trust:-1,conf:-3,health:-5},
          after:`We got it open. It filled the whole of the night up, and there were nine other slates waiting behind it.`,
          why:`You'll know more once you've begun, that's true. But Zadie's got to choose tonight what goes in front of it. A rough size, off something you've done, is enough for her to choose with.`},
        {t:`Go around and ask each of them for a size, and then take whatever comes out in the middle.`, s:1, d:{trust:2,conf:2,health:1},
          after:`The engineer went first, and he said one. After that everybody said one, or perhaps two. The diver looked at her boots.`,
          why:`Asking all of them's right. But they've heard each other, so they've all moved toward the first one. And the middle would've lost you the diver's eight, and she's the only one who'd touched it.`}
      ]},
    { id:`f5s7`, storyQuiet:true, domain:`Business Environment`, task:`B4`, code:`B4.2`, title:`Third rung`, q:`Four slates haven't moved off the middle rope, and everybody's just working around them. What do I do?`,
      text:(s,all,G)=>[
        `There's a ladder that goes down the deck to the gutter, and the third rung was loose.`,
        `Everybody knew. They all had a sort of hop. I'd seen people doing it all day and I'd thought, they're cheerful. At two on Monday morning I went down there with a coil of rope on each shoulder, and I stepped on it.`,
        `I stopped because I'd hit Peg, and she stopped because she'd hit the rail, and the rail made a noise. There was the sea, about a foot off, going by.`,
        `<span class="said" data-who="Rigger">"You want to hop,"</span> Peg said, when she could.`,
        `<span class="said" data-who="Tamsin">"Is there a slate for that?"</span> I said.`,
        `There was. LADDER. It was on the middle rope, right at the back. A man had started on it and gone to look for a bolt. There were three more behind it. One was a valve key that had gone missing. One was GRAY BOAT'S CHAIN, he'd swung around late in the afternoon, and somebody hadn't liked the look of it. And there was REEL.`,
        `<span class="said" data-who="Lad">"It went at midnight,"</span> Robbie said. <span class="said" data-who="Lad">"There's a pin that stops it running backward. We've just been doing it by hand."</span>`,
        `I took a good look at that pin. It had snapped, this one. It looked as if it had just had enough.`,
        `They'd all been so good about it. They were laying the hoses out on the bottom by hand, and stepping over things.`],
      opts:[
        {t:`Send everybody to fix all four now, and don't let the tide's work begin until they have.`, s:0, d:{trust:1,conf:1,health:-5},
          after:`Twenty of us stood around a ladder. It went slack, and it stopped being slack.`,
          why:`They do matter, and they don't need all of you. Keep people away from any that's dangerous, and then the ladder doesn't have to stop the pump. Two of them only wanted one person to go and ask somebody. Give each one an owner, and let the rest of them get on.`},
        {t:`Hang them back on the waiting rope, as nobody can get on with them at the moment.`, s:0, d:{trust:-2,conf:-1,health:-4},
          after:`It looked a lot better. You'd never have known there was anything the matter with the ladder.`,
          why:`Now you can't see them at all. They're stuck because there's something in the way, and it's still in the way. Turn them so everybody sees, and find out who can shift it.`},
        {t:`Turn them all face out and read them to everybody, so that they know to be careful.`, s:1, d:{trust:2,conf:2,health:1},
          after:`They were very careful. By morning they all had a hop for the chain as well.`,
          why:`They can see them now, and that's a good half of it. But if there's no name on a thing, everybody's sorry about it and nobody does it. Say whose each one is, and ask again next time.`},
        {t:`Turn them face out, worst first, a name on each. Read them out every tide till they've gone.`, s:3, best:true, d:{trust:4,conf:4,health:5},
          after:`I turned the four of them around, worst at the front, so you couldn't not see them. Robbie had the ladder, and he had a bolt in his pocket, it turned out, he'd had it since Saturday, only nobody had said it was his to do. Zadie took the key. The reel was Murdo's. He'd have to find a pin, and that was going to be daylight. And the chain was mine. I called the gray boat. <span class="said" data-who="Tamsin">"You're swinging,"</span> I said. <span class="said" data-who="Tamsin">"Shift your anchor."</span> I waited for it. <span class="said" data-who="Kester">"Of course,"</span> Kester said. <span class="said" data-who="Kester">"When it's light."</span><br><br> It's a perfectly good answer, that. It was forty feet off, we'd measured it, and he hadn't moved for hours. I thought forty feet was plenty. I read all four of them out, standing in the wet, who's got it and what's stopping you, and I could already hear Robbie banging. And I let them go in.`,
          why:`A job that's stuck isn't in hand, it's in the way. Make it look different from the rest, put the worst at the front and give each one a name. Then ask about it every time you meet, till it's gone. If one of them could hurt somebody, keep everybody clear of it till it's shifted. Clearing those is your job more than anybody's.`}
      ]},
    { id:`f5s8`, storyQuiet:true, domain:`People`, task:`P3`, code:`P3.3`, title:`Five`, q:`Dov's caught down there. There are five jobs open under the ship, and nobody knows whose line is whose.`,
      text:(s,all,G)=>[
        `It was three thirty, and as dark as it gets, and I was suited up in the gutter with my legs in the water, because I was next.`,
        `Dov's line gave two and a shake. That's hold it. So the orange jacket on the end of it held it.`,
        `Then it didn't do anything.`,
        `<span class="said" data-who="Tamsin">"How long's he been like that?"</span> I said. A minute, the man said. He pulled, once, gently, and what came back up the rope wasn't Dov. It was heavy, and it had a grind in it.`,
        `The wind had picked up, and Kester's anchor had let go. His boat had come right around us, and his chain had come with it, along the bottom, a yard at a time. Everything we had down there was lying on the bottom, with no reel to keep it up, and now there was a chain on top.`,
        `<span class="said" data-who="Tamsin">"What have we got open?"</span> I said. <span class="said" data-who="Zadie">"Five,"</span> Zadie said. She'd counted it off the rope. <span class="said" data-who="Zadie">"Five jobs."</span> The slates said who had hold of what. The ropes and pipes didn't.`,
        `Which of them was Dov on? The man thought the valve. There were nine ropes and pipes going over that rail into the black, and people hanging on to all of them, and every one of them was pulling.`,
        `He had air for about six minutes.`],
      opts:[
        {t:`Stop all five, get everybody in and get him out, then carry on with the five of them.`, s:1, d:{trust:3,conf:1,health:1},
          after:`We got him. By four o'clock the next night we'd have had to do it again, with somebody else.`,
          why:`You stopped, and that's what saves him. But five jobs open at once is how you came to lose him. If you start all five up again you've learned nothing by it. Agree how many's enough.`},
        {t:`Send all the divers down there to look, since the more there are the sooner we find him.`, s:0, d:{trust:1,conf:-3,health:-8},
          after:`There were four more lines over the rail then. One of them was caught in ten minutes, and it wasn't Dov's.`,
          why:`There's too much down there already. Every diver's another rope, in the dark, with that chain walking around. Clear it out first, and then one person can follow one line.`},
        {t:`Stop every job and get him out. After that, set a limit on how many can be open.`, s:3, best:true, d:{trust:6,conf:4,health:7},
          after:`A stuck man's rope stays tight. Five bangs on the hull. <span class="said" data-who="Tamsin" data-tone="Shouted, sharp.">"Everybody let go!"</span> I shouted. <span class="said" data-who="Tamsin">"If you're holding something, let go of it."</span> They all went slack except one. I got it in my glove and I went in.<br><br> It's not dark. Dark's when there's something to be looking at. I had a rope, and I put one hand in front of the other one. It went down, and under a hose, and then it went under something with links as big as my hand, and it stopped. So I felt around. I got a boot. I went up him. Belt, chest, he had one arm pinned across him with the chain on it. I found his mask. I put my palm on it, flat, and you ought to be able to feel a man breathe, there's a sort of tick. There wasn't one. I thought about how he only says things once. I kept my hand there.<br><br> And it ticked. He'd been making it last.<br><br> So I got my back under the chain and I straightened my legs, and it came up about as much as a door does when you lift it off the hinge, and he slid out. I pushed him up in front of me. On deck he lay on his face for a while. I wiped a place on the hatch and I wrote a 3, and I drew a box around it. Three jobs in the water. No more, whoever's asking.`,
          why:`Get him out first, and nothing else matters till that's done. Then look at why nobody could see him. The more jobs you've got open the longer each one takes, and the easier it is to lose something. Agree a number, and don't start a new one till one's come out. That's a limit on work in progress.`},
        {t:`Keep the other four going while we look for him, as they're nearly at the end of theirs.`, s:0, d:{trust:-7,conf:-2,health:-8},
          after:`Someone on the steam pipe felt something give, and pulled a bit harder. It was the wrong thing to pull.`,
          why:`Every one of those lines is lying across him, and people are hauling on them. Nothing on that rope's worth it. Stop all of it, so the only thing moving down there is whoever's gone for Dov.`}
      ]},
    { id:`f5s9`, storyQuiet:true, domain:`Process`, task:`R7`, code:`R7.7`, title:`The anchor`, q:`We've got ten minutes before the sea comes back, and they've all got an opinion about Dov. What do I ask them?`,
      text:(s,all,G)=>[
        `The first thing I did was go and get that anchor.`,
        `Murdo came with me. We went out in the Tilly, and we got hold of his chain over the front and pulled it up by hand. I had no skin on my palms, and I'd have picked up the boat. We carried it across his rail, the anchor and all the mud, and we put it down in the middle of his nice clean deck.`,
        `He'd come out to watch. He was dressed, at five to four in the morning.`,
        `<span class="said" data-who="Kester" data-tone="Quiet, mild, even.">"Sorry,"</span> Kester said. He had a little oil on one cuff, and he was looking at that, the way you'd look at a bill.`,
        `<span class="said" data-who="Tamsin" data-tone="Low, level, cold.">"A hundred yards,"</span> I said. <span class="said" data-who="Tamsin">"If I can hit you with a wrench you're too close."</span>`,
        `I called Greer about it, and they called the constable. An anchor had dragged, in the dark, and the man had said sorry. You couldn't arrest anybody for that. If he came inside the hundred yards he'd lose the boat.`,
        `When we got back they had Dov sitting up against the deckhouse in a blanket, and it was all going on. It was the man on the rope's fault. It was the key. It was Kester, they should cut his chain up and mail it to him. Down in the gutter a hose had started to stir, all by itself. That was the tide. We had ten minutes.`],
      opts:[
        {t:`Find out who let it go wrong, and get that settled before anybody goes in the water again.`, s:0, d:{trust:-6,conf:-2,health:-3},
          after:`It was the man on the rope, they decided. He gave his gloves to Peg, and he went and sat in the boat.`,
          why:`He did just what the signal told him. Once you're looking for whose fault it was, nobody will tell you what they saw. Ask what slowed them or scared them, and fix that.`},
        {t:`Ask each of them what frightened them or slowed them down. Pick one to change by next tide.`, s:3, best:true, d:{trust:6,conf:5,health:5},
          after:`<span class="said" data-who="Tamsin">"I don't want to know whose fault it is,"</span> I said. <span class="said" data-who="Tamsin">"I want to know what scared you. Quick. One each."</span><br><br> The man on the rope said he hadn't known how long to wait. Peg said she couldn't tell which hose was which. It was them being on the bottom, Robbie said. Hoses, said the diver, and she held up her hand and wriggled her fingers.<br><br> And then it was Dov. He'd not said anything since he came up.<br><br> <span class="said" data-who="Dov" data-tone="Quiet, low, unsteady.">"I was frightened,"</span> Dov said. He said it to his knees. He's got a voice you'd buy a car off, and I'd never heard it do that. <span class="said" data-who="Dov" data-tone="Low, unsteady, halting.">"On my last job I saw a strap with a cut in it, and I kept quiet. It was not my strap. There was a man under it. He was twenty two."</span> He was looking at his hands. <span class="said" data-who="Dov" data-tone="Low, unsteady, halting.">"I thought about him, down there."</span><br><br> It went very quiet. Peg put her hand on top of his head, as you would with a boy.<br><br> <span class="said" data-who="Tamsin">"I saw that chain at two o'clock,"</span> I said. <span class="said" data-who="Tamsin">"I said forty feet was plenty, and I let you go in."</span><br><br> Dov nodded. He'd known that.<br><br> <span class="said" data-who="Tamsin">"So it's the reel,"</span> I said. <span class="said" data-who="Tamsin">"One thing. What have we got that goes around?"</span><br><br> It was the man who does the lights who knew. He had a drum for them, over on Skarra, and it was as tall as he was. It came over on the morning's water with a reindeer on it.`,
          why:`Do it right away, while it's fresh, and ask about the work and not the person. Let everybody say, and then pick one thing you can really change before the next round. That's a retrospective. Ten ideas and no change is only a chat.`},
        {t:`Let them get some rest, and talk it over at the end of the week when they've calmed down.`, s:0, d:{trust:1,conf:-2,health:-6},
          after:`They slept. They went back in on the next tide, with the hoses all over the bottom.`,
          why:`They're tired, so it's a kind thought. But there's another tide this morning, and the thing that caught him's still there. By Friday they'll have forgotten what it was. Ten minutes now.`},
        {t:`Write down every single thing they say, and get all of it put right as soon as we can.`, s:1, d:{trust:2,conf:2,health:1},
          after:`I had fourteen things. By the afternoon we'd done a bit of eleven of them, and the reel wasn't one.`,
          why:`You asked, and you listened, and that's a lot. But you can't change fourteen things in a tide. Find the one that most of them are really talking about, and do that one all the way.`}
      ]},
    { id:`f5s10`, storyQuiet:true, domain:`Process`, task:`R9`, code:`R9.5`, title:`Down the side`, q:`Every slate on that rope's moving, and the gauge says we're behind. How do I show them where we are?`,
      text:(s,all,G)=>[
        `By late Monday afternoon it was the happiest rope you ever saw.`,
        `They had the reindeer going around. Every time a slate went down to the bottom rope somebody rang a bell, I don't know where they'd got a bell from. Eleven, that tide. I thought, we're flying.`,
        `Zadie came and spoiled it. I was on a rope, about halfway down the outside of her, seeing to a clamp, with the sea feeling for my boots.`,
        `<span class="said" data-who="Zadie">"What do you think we've got out?"</span> Zadie said. She had her head over the edge.`,
        `<span class="said" data-who="Tamsin">"Most of it,"</span> I said.`,
        `<span class="said" data-who="Zadie">"It's not half,"</span> Zadie said. She'd been around all the tanks with a stick. We'd painted a rail, she said. We'd sent a boat off half empty, because everybody was so busy.`,
        `The clamp let go. I dropped about a yard and the rope caught me under the arms. I swung in and hit the ship with my face. I hung there, looking at the side of her, with my nose bleeding. It was the biggest blackboard on that coast.`],
      opts:[
        {t:`Ask everybody to go a bit quicker, as we've fallen behind and there's a lot still to do.`, s:0, d:{trust:-4,conf:-2,health:-4},
          after:`They went quicker. We got another rail painted.`,
          why:`They're working as hard as they can. They can't see what it's adding up to, that's all, and you couldn't either. Show them what's left, and they'll choose better without going any faster.`},
        {t:`Tell them at the start of each tide how many tons are out, and how many there are to go.`, s:1, d:{trust:2,conf:2,health:2},
          after:`Ninety, I told them. They nodded. By the time they'd got to the bottom of the ladder half of them thought I'd said nineteen.`,
          why:`That's the right number, and it's good that they've all been told. But they heard it once, in the wind. Put it up where they'll see it every time they look around, and where they can see which way it's going.`},
        {t:`Count what's out and not what's moving. Chalk what's left where they'll all see it drop.`, s:3, best:true, d:{trust:4,conf:6,health:4},
          after:`<span class="said" data-who="Tamsin">"Throw me the chalk,"</span> I said. <span class="said" data-who="Tamsin">"How much is out? Only what's really gone. In a boat, and around the headland."</span><br><br> Fourteen, Zadie said, and then twenty six, and fifty this tide. That's ninety. There were two slack waters in the middle with nothing, what with the steam and Dov.<br><br> So I started up at the top and I put 210, as high as I could reach, and a line. They let me down a bit. 196. A little more. 170. The next one was a long way down, it had me in up to my knees. 120. I drew a line through them, and it went downhill, steeper and steeper. Underneath I put a zero, down in the weed, where it'd be wet till we earned it.<br><br> They'd stopped ringing the bell. <span class="said" data-who="Lad">"What's painting a rail worth, then?"</span> Robbie said.<br><br> <span class="said" data-who="Zadie">"Nothing,"</span> Zadie said.<br><br> He went and hung it back on the top rope, right at the end.`,
          why:`Being busy isn't the same as getting there. Count only what's finished, draw what's left against time, and put it where everybody walks past. If the line's going down fast enough you're all right. It's a burndown chart, and people change what they pick up once they can see it.`},
        {t:`Leave it be, since they're happy and it's going well and there's no sense upsetting them.`, s:0, d:{trust:-2,conf:1,health:-4},
          after:`They were happy until about Thursday.`,
          why:`They'd rather know. You've seen that a lot of what's moving isn't fuel, so they're being cheerful about the wrong thing. It's kinder to show them now, while there's time to do something with it.`}
      ]},
    { id:`f5s11`, storyQuiet:true, domain:`People`, task:`P3`, code:`P3.6`, title:`Give it back`, q:`The crew's running itself, and I keep on grabbing the radio. What am I meant to be doing?`,
      text:(s,all,G)=>[
        `They were loading one more boat, and it wouldn't count till it had gone. I had a tissue up my nose, and nothing to do. I'd like to tell you I enjoyed it.`,
        `I hadn't been asked for anything in an hour. The sisters' boat was in under the crane, and Peg had the radio, and Murdo was swinging the hose, and it was all going along by itself, with the low part. I stood behind her. I thought, that's coming in a little wide. It was, too. Only she knew.`,
        `I took the radio off her. My hand did it.`,
        `<span class="said" data-who="Tamsin">"Hold it there, Murdo,"</span> I said.`,
        `She'd just told him to bring it left. So he held it, halfway through left. The boat came up on a swell, and the hose had nowhere to go. It wrapped itself around their mast, and the collar let go, and it came across that deck at head height like something off a carnival. The smaller sister sat down. It went through where she'd been, and it carried on, and it came for me.`,
        `I got my arm up. It hit the rail first. It took a piece out of that.`,
        `Everybody had stopped singing. Peg was looking at me. She had her hand out.`],
      opts:[
        {t:`Give her the radio and go and clear their road. Step in only if somebody could get hurt.`, s:3, best:true, d:{trust:6,conf:4,health:5},
          after:`<span class="said" data-who="Tamsin" data-tone="Low, level, rueful.">"That was me,"</span> I said. <span class="said" data-who="Tamsin">"Sorry. That was all me."</span> I gave it back to her. <span class="said" data-who="Tamsin">"What's in your way?"</span> I said.<br><br> She'd have liked to say me. <span class="said" data-who="Rigger" data-tone="Low, level, clipped.">"That lamp,"</span> Peg said. <span class="said" data-who="Rigger">"It's in his eyes. And there's no tea."</span><br><br> So I went and I moved the lamp. Then I called the fuel depot in Stornoway, and I shouted at them till they'd opened on a Monday night. And I made twenty two cups of tea. It took me four tries, on that ladder, and by the last one they were singing again.<br><br> Someone took a mug off me and said thanks, love. I don't think he knew who I was. I had to go and stand behind the deckhouse for a minute. It was the wind.<br><br> <span class="said" data-who="Jory">"You've got tea on you,"</span> Jory said. He'd been sitting there the whole time, with the log.<br><br> When I looked around there was a new slate on the end of the rope. ONE VOICE. SAY IT BACK. THEN MOVE. I think it was about me.`,
          why:`They've got it. Your job now is whatever's in their way, the lamp and the depot and the tea, so they can get on. You still watch, and if somebody could get hurt you shout like anybody else would. Otherwise you keep your hands in your pockets. That's called servant leadership.`},
        {t:`Say sorry and give her it back, then stand next to her in case she'd like a hand with it.`, s:1, d:{trust:2,conf:2,health:2},
          after:`She was very nice about it. Every time that hose moved, I breathed in, and she could hear me.`,
          why:`You've given it back, and you said so. But they've still got you standing there, watching, and that slows them up as much as the radio did. There are things in their way that only you can shift. Go and do those.`},
        {t:`Keep the radio till this boat's away, since that very nearly took somebody's head off.`, s:0, d:{trust:-5,conf:-2,health:-3},
          after:`They did all of it, just as I told them to. It took twice as long, and nobody told me the lamp was in his eyes.`,
          why:`It was having two voices that did that, and the second one was yours. She could see the lift and you couldn't. Taking it off her for good means they'll all wait to be told.`},
        {t:`Go and get some sleep, as they don't need anybody getting in the way of it down there.`, s:0, d:{trust:1,conf:-1,health:-3},
          after:`I had an hour. The depot shut at six, and the boat went around there and came back again, full.`,
          why:`You could do with it. But they do need you, only not for that. Somebody's got to clear the way in front of them, and if you go off to bed there's nobody doing it.`}
      ]},
    { id:`f5s12`, storyQuiet:true, domain:`Process`, task:`R9`, code:`R9.6`, title:`One number`, q:`Greer's got one boot in a helicopter and wants one number to take to London. Which one?`,
      text:(s,all,G)=>[
        `<!--sfx:rotor-pass-->`,
        `The helicopter couldn't land, there wasn't a flat bit. So it put one wheel on the ridge and sort of leaned.`,
        `The wind off it had the pastry box and somebody's hat. A sheet of plywood came down the ridge at us, end over end. Greer watched it go by, and they put one boot up on the step, and left the other one with us.`,
        `<span class="said" data-who="Greer" data-tone="Raised, blunt, clear.">"London!"</span> Greer shouted. You couldn't hear. You had to go in till your foreheads touched. <span class="said" data-who="Greer" data-tone="Raised, blunt, clear.">"They want to stop you! They've had somebody on the phone! Very polite! He says you're only playing around out here, with slates!"</span>`,
        `<span class="said" data-who="Tamsin" data-tone="Shouted, sharp.">"Who?"</span> I shouted.`,
        `<span class="said" data-who="Greer" data-tone="Raised, blunt, clear.">"They didn't say! I'm in with them at nine! Give me one number! And I'll be back for it Thursday, and it had better mean the same thing!"</span>`,
        `The wind off those blades was pushing me down the deck. I had one hand through the strap of Greer's life jacket. My boots were going. Zadie had pages of numbers.`,
        `The pilot tapped the glass on his fuel gauge, and he looked at Greer.`],
      opts:[
        {t:`Give them fifty tons, as that's today's, and it's easily the best one we've had so far.`, s:0, d:{trust:1,conf:-1,health:-3},
          after:`Fifty a tide, London wrote down. On Thursday they wanted to know why it wasn't fifty.`,
          why:`It's true, and it's only your best day. The next one could be lower, and they'll think you've gone backward. Give them the total, counted the same way each time, with the last few next to it.`},
        {t:`Tell Greer we've got ninety tons out, and that it's going a lot faster than it was.`, s:1, d:{trust:2,conf:2,health:3},
          after:`How much faster, London said, and Greer had to say that I'd shouted that bit.`,
          why:`Tons is the right thing to count. But "a lot faster" is only you being cheerful. If you put the last three next to it, they can see that for themselves, and they don't need to believe you.`},
        {t:`Tons of fuel out, measured the same way every tide, with the last three next to it.`, s:3, best:true, d:{trust:5,conf:5,health:4},
          after:`<span class="said" data-who="Tamsin" data-tone="Shouted, firm.">"Ninety!"</span> I shouted, in Greer's ear. <span class="said" data-who="Tamsin">"Tons out! Of two hundred and ten! Fourteen, then twenty six, then fifty, and two with nothing, when we'd stopped! Zadie does it with a stick, same stick, every tide!"</span> Greer said it back to me. They wrote it on the inside of their wrist, in pen, all four of them. <span class="said" data-who="Greer" data-tone="Raised, level, clear.">"Fourteen, twenty six, fifty,"</span> Greer shouted, and they looked at that, and I got something I'd never had off them before. It was nearly a smile. <span class="said" data-who="Greer" data-tone="Raised, blunt, pleased.">"That's going the right way!"</span> <span class="said" data-who="Tamsin" data-tone="Shouted, firm.">"Tell them it'll be the same stick on Thursday!"</span> I shouted. The engine went up a note. Greer's other boot went up, and I still had hold of the life jacket. I went about a yard up in the air with it before one of us noticed.`,
          why:`Somebody deciding from a long way off wants one measure that's about the thing they care about, taken the same way every time, with enough of the past next to it to show which way it's going. The slates are for the crew. This one's for London.`},
        {t:`Hand over Zadie's whole book, so London can pick out whatever it is they want to know.`, s:0, d:{trust:0,conf:-2,health:-4},
          after:`It had forty pages in it, and it was in the helicopter, and we were on the ship. Zadie didn't speak to me till Wednesday.`,
          why:`They asked for one because they've only got a minute. If you hand them all of it, you've asked them to do your job, and they'll pick the wrong one. Choose the one that helps them decide.`}
      ]}
  ],
  drills: [
    {
      after:`f5s6`,
      task:`R8`,
      title:`How many more sprints?`,
      setup:[
        `A team has finished 24, 30, 27 and 23 points in its last four sprints. There are 156 points left in the release. Each sprint is two weeks.`,
        `Work out the average velocity, then how many sprints are left, rounded up. Then do it again for the slowest sprint, so you can give a range.`
      ],
      fields:[
        {label:`Average velocity, points`, answer:26, tol:0},
        {label:`Sprints left at the average`, answer:6, tol:0},
        {label:`Weeks left at the average`, answer:12, tol:0},
        {label:`Sprints left at the slowest speed, rounded up`, answer:7, tol:0}
      ],
      solution:[
        `24 plus 30 plus 27 plus 23 is 104. Divided by 4, that's 26.`,
        `156 divided by 26 is 6 sprints, so 12 weeks.`,
        `At the slowest, 156 divided by 23 is 6.8, so 7 sprints.`,
        `What you'd tell the sponsor is six or seven sprints, so 12 to 14 weeks.`
      ]
    },
    {
      after:`f5s10`,
      task:`R9`,
      title:`What the gauge says`,
      setup:[
        `There are 210 tons of fuel in the ship. Three pumping tides have taken off 14, 26 and 50 tons.`,
        `Work out what's out and what's left. Then how many more tides it'll take at the best speed so far, at 40 tons a tide, and at the average of the three.`
      ],
      fields:[
        {label:`Tons out`, answer:90, tol:0},
        {label:`Tons left`, answer:120, tol:0},
        {label:`Tides left at 50 tons, rounded up`, answer:3, tol:0},
        {label:`Tides left at 40 tons`, answer:3, tol:0},
        {label:`Tides left at the average so far`, answer:4, tol:0}
      ],
      solution:[
        `14 plus 26 plus 50 is 90 tons out. 210 less 90 is 120 left.`,
        `120 divided by 50 is 2.4, so 3 tides. 120 divided by 40 is 3 tides.`,
        `The average is 90 divided by 3, which is 30 tons. 120 divided by 30 is 4 tides.`,
        `So it's three or four. The slow first tide pulls the average down, and it still happened, so it goes in the range.`
      ]
    }
  ],
  exercise: {
    after:`f5s9`,
    title:`Whose job, which tool?`,
    intro:`Pick what fits each one.`,
    items:[
      {
        prompt:`A stakeholder wants her feature moved to the top of the list.`,
        choices:[`The product owner decides`,`The Scrum Master decides`,`The developers vote`,`The sponsor decides`],
        answer:0,
        why:`The order of the backlog belongs to the product owner. She has to win them over.`
      },
      {
        prompt:`The work's shown to users and they say what they'd change.`,
        choices:[`Retrospective`,`Sprint review`,`Standup`,`Sprint planning`],
        answer:1,
        why:`The review's about the product, with the people who'll use it.`
      },
      {
        prompt:`A story's been picked up and nobody knew which device it had to run on.`,
        choices:[`Sprint goal`,`Definition of done`,`Definition of ready`,`WIP limit`],
        answer:2,
        why:`It wasn't ready to start. That's what the definition of ready's for.`
      },
      {
        prompt:`The total amount of work has gone up twice, and the sponsor wants to see it.`,
        choices:[`Story map`,`Kanban board`,`Burndown chart`,`Burnup chart`],
        answer:3,
        why:`A burnup has a line for the total, so added scope shows. A burndown mixes it in with slow progress.`
      },
      {
        prompt:`Every sprint's slower than the last because of old shortcuts nobody's fixed.`,
        choices:[`Technical debt`,`Lead time`,`Relative sizing`,`Velocity target`],
        answer:0,
        why:`The shortcuts are being paid for with interest. Put them on the backlog and make room to fix them.`
      },
      {
        prompt:`How long from the customer asking to the customer getting it?`,
        choices:[`Cycle time`,`Lead time`,`Throughput`,`Capacity`],
        answer:1,
        why:`Lead time includes the waiting before anybody starts. Cycle time doesn't.`
      },
      {
        prompt:`Two people work on one job together and swap over every half hour.`,
        choices:[`Refactoring`,`Planning poker`,`Pairing`,`Continuous integration`],
        answer:2,
        why:`It's pairing, one of the XP habits. Mistakes get caught early and two people know the work.`
      },
      {
        prompt:`Try a small change, see if it helped, then keep it or drop it.`,
        choices:[`INVEST`,`WIP limit`,`Release planning`,`PDCA`],
        answer:3,
        why:`Plan, do, check, act. It's the loop under every good retrospective.`
      }
    ]
  },
  cases: [
    {
      id:`f5c1`,
      title:`Case: the flooded archive`,
      text:[
        `A burst pipe has soaked 120 boxes of old town records. A small team has ten working days to dry, scan and shelve them. The town archivist decides the order, and the team shows her finished boxes every second day. The board has four columns: Waiting, Drying, Scanning and Shelved. There's no limit on any of them.`,
        `<prop type="chart" kind="burndown" title="Boxes left to shelve" left="120,110,98,88,84,82" days="10" unit="boxes" say="A burndown of boxes left over a plan of ten days. It starts at 120 and the plan falls by 12 a day. After day 1 there are 110 left, then 98, 88, 84, and 82 after day 5."></prop>`,
        `At the end of day 5 there are 31 boxes in Drying and none in Scanning. One of the two dehumidifiers failed on day 3. Two people have kept busy by moving more wet boxes into the drying room.`
      ]
    }
  ],
  quiz: [
    {
      q:`Three senior stakeholders keep adding high priority requests to a team's product backlog, and the team lead reorders it whenever one of them asks. What should the project manager do?`,
      opts:[
        `Ask the team to vote on the order at each sprint planning`,
        `Establish one product owner with authority over the order`,
        `Order the backlog personally, as the accountable lead`,
        `Rank the requests by the seniority of the requester`
      ],
      a:1,
      why:`A backlog needs one owner who answers for its value and orders it. Stakeholders change the order by convincing that person. Votes, the project manager's own ranking, and seniority all leave the order to whoever pushes hardest.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      kind:`match`,
      q:`A new Scrum team asks who does what. Match each person or group to the part they play.`,
      left:[`Product owner`,`Scrum Master`,`Developers`,`Stakeholders`],
      right:[
        `Give feedback on finished work at the review`,
        `Decide how to do the work and who takes which piece`,
        `Puts the backlog in order and answers for its value`,
        `Helps the team work well and gets obstacles cleared`
      ],
      a:[2,3,1,0],
      why:`Order belongs to the product owner, the how belongs to the developers, and the way of working belongs to the Scrum Master. Stakeholders shape what comes next through feedback. They don't direct the team's day.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`Developers keep starting stories and then stopping, because the test data or the design isn't there yet. What should the team do?`,
      opts:[
        `Agree what a story must have before anybody starts work on it`,
        `Add a column on the board for the stories that are waiting`,
        `Give each developer more stories, so there's a spare one`,
        `Ask the project manager to chase the missing pieces daily`
      ],
      a:0,
      why:`The trouble's at the way in, so the team needs a definition of ready. A waiting column gives the stories somewhere to sit, spare stories add to the pile, and chasing treats each case after it's already stopped somebody.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`Two team leads keep arguing about what "done" means for a shared interface. One wants simulation results, the other wants a test on real hardware, and the argument returns every week. What is the best approach?`,
      opts:[
        `Decide in favor of the lead with more seniority`,
        `Let each lead keep using their own definition of done`,
        `Defer the discussion to the next retrospective`,
        `Facilitate a shared definition that meets both needs`
      ],
      a:3,
      why:`Collaborating on the underlying needs resolves the conflict instead of moving it. Write the agreed definition down as a team ground rule so it holds.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`A warehouse crew that knows its work suggests a different way to pack orders. It meets the safety rules, but it isn't the way the project manager would do it. What should the project manager do?`,
      opts:[
        `Keep the current way until the project is finished`,
        `Ask the crew to write a full comparison of the two`,
        `Try the new way personally before anybody else does`,
        `Let the crew try it for a sprint and look at the results`
      ],
      a:3,
      why:`The crew's close to the work and the limits are kept, so how it's done is theirs to decide. One sprint is a cheap test, and the results settle it better than anybody's opinion would.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      kind:`multi`,
      choose:2,
      q:`An experienced agile team is meeting its goals. Its project manager still joins every technical talk and answers questions meant for the team. Which two changes fit servant leadership?`,
      opts:[
        `Hand questions back and ask the team what it thinks`,
        `Review each technical decision after the team makes it`,
        `Spend the time on obstacles outside the team's reach`,
        `Stop attending anything the team does until it asks`,
        `Assign the harder tasks, so the team can learn faster`
      ],
      a:[0,2],
      why:`A servant leader leaves the how with the people doing it and works on what they can't clear alone. Checking each decision takes the choice back again, and vanishing leaves nobody to clear the way.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`With a deadline close, a team has been working fourteen hour days and the error rate is rising. What should the project manager do?`,
      opts:[
        `Keep the hours, since the deadline is so close`,
        `Offer a bonus for finishing on the deadline`,
        `Restore sustainable hours and move other work`,
        `Ask the team to choose its own hours for now`
      ],
      a:2,
      why:`Fatigue trades schedule for errors right before the work that matters. Protect a sustainable pace and recover time by re-sequencing and adding help.`,
      task:`P3`,
      domain:`People`,
      approach:`agile`
    },
    {
      q:`During planning poker, most of the team shows 3 points for a story, but one developer shows 13. What should happen next?`,
      opts:[
        `Record 3 points, since most of the team agreed`,
        `Have the high and low voters explain, then revote`,
        `Average the cards and record that for the story`,
        `Let the most senior developer decide the size`
      ],
      a:1,
      why:`Planning poker builds a shared, relative estimate. A wide spread means people see the work differently, so the highest and lowest voters explain their thinking and the team votes again. The 13 may know about a hidden risk. Taking the majority or the average throws that knowledge away, and letting one senior person decide ends the team estimate.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A sponsor asks the team to convert its story points to hours so the sponsor can compare the team with another team. What should the project manager explain?`,
      opts:[
        `Points convert to hours at the team's average rate`,
        `Points are relative sizes that differ by team`,
        `Points are hours with a buffer built in for risk`,
        `Points measure value, so a higher total is better`
      ],
      a:1,
      why:`Story points size work relative to other work the same team has done, and they blend effort, complexity, and uncertainty. Each team's scale is its own, so converting to hours or comparing two teams' points misleads. Use each team's velocity for its own forecasts. Points aren't padded hours, and they measure size, not value.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In its last three sprints a team finished 22, 18 and 20 points. The release has 130 points left. The sponsor asks how many more sprints it'll take. What's the best answer?`,
      opts:[
        `About 6 sprints, since the team can speed up near the end`,
        `About 7 sprints, updated as each new sprint finishes`,
        `About 13 sprints, to leave a safe margin for problems`,
        `No answer yet, since agile teams don't forecast dates`
      ],
      a:1,
      why:`Average velocity is 60 / 3 = 20, and 130 / 20 is 6.5, so seven sprints. It's a forecast, and it gets better with each sprint's real number.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A team's Kanban board has a WIP limit of 3 on its testing column, and testing already holds 3 items. A developer finishes another item. What should the developer do?`,
      opts:[
        `Help clear a testing item before pulling more`,
        `Move it into testing anyway, since it's finished`,
        `Raise the testing limit to 4 just for this week`,
        `Start another new item while this one waits`
      ],
      a:0,
      why:`A WIP limit keeps work from piling up where the flow is slowest. When a column is full, nothing new goes in; the team swarms to finish what's there, which is what pull means. Starting more work, or quietly raising the limit, hides the bottleneck. The team changes a limit together, at a review, from the flow data.`,
      task:`R8`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`The chart shows a Kanban team's work over eight weeks. About how long does one item take from being started to being done?`,
      fig:`<prop type="chart" kind="cfd" title="Cumulative flow, items by state, weeks 1 to 8" labels="W1,W2,W3,W4,W5,W6,W7,W8" done="0,4,8,12,16,20,24,28" doing="8,8,8,8,8,8,8,8" waiting="32,28,24,20,16,12,8,4" say="A cumulative flow diagram over eight weeks, 40 items in all. Done grows by 4 a week, from 0 to 28. Doing stays at 8 every week. Waiting falls by 4 a week, from 32 to 4."></prop>`,
      opts:[`About half a week`,`About 1 week`,`About 4 weeks`,`About 2 weeks`],
      a:3,
      why:`Eight items are in progress and four finish each week, so 8 / 4 = 2 weeks. The chart shows the same thing sideways: the line for started work reaches 20 in week 4, and done reaches 20 in week 6.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    },
    {
      kind:`point`,
      q:`The chart shows a team's work over six weeks. Where's the bottleneck?`,
      chart:`<prop type="chart" kind="cfd" title="Cumulative flow, items by state, weeks 1 to 6" labels="W1,W2,W3,W4,W5,W6" done="2,6,10,13,16,18" testing="2,3,5,9,13,18" building="5,5,5,5,5,4" backlog="31,26,20,13,6,0" say="A cumulative flow diagram over six weeks, 40 items in all. Done grows from 2 to 18, slower each week. Testing swells from 2 to 18. Building stays at about 5. Backlog falls from 31 to 0."></prop>`,
      spots:[
        {x:27.3, y:34.8, say:`The backlog band, week 2`},
        {x:44.7, y:52.7, say:`The building band, week 3`},
        {x:79.3, y:43.2, say:`The testing band, week 5`},
        {x:62, y:73.4, say:`The done band, week 4`}
      ],
      a:2,
      why:`Testing gets thicker every week, from 2 items to 18, so work's arriving faster than it's leaving. Building stays even. The backlog's meant to shrink and done's meant to grow.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A story meets all of its acceptance criteria, but the team's definition of done requires a full regression run, which hasn't happened yet. How should the story be treated at the sprint review?`,
      opts:[
        `Shown as done, with a note that the regression run is pending`,
        `Shown as done, since acceptance criteria are what the user needs`,
        `Not shown as done, and returned to the backlog until it's met`,
        `Counted as half done, with half its points claimed this sprint`
      ],
      a:2,
      why:`An item that doesn't meet the definition of done isn't part of the increment and can't be presented as done. It returns to the product backlog. It has to meet both its acceptance criteria and the definition of done, and agile gives no partial credit.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`
    },
    {
      kind:`multi`,
      choose:2,
      q:`A team's last three retrospectives have each produced about ten ideas, and nothing has changed. What should happen at the next one?`,
      opts:[
        `Collect more ideas, so the best one has a chance to appear`,
        `Pick one change, give it an owner and try it next sprint`,
        `Send all the ideas to management to choose between them`,
        `Hold retrospectives every quarter, when there's more to say`,
        `Start by checking what came of the last change they chose`
      ],
      a:[1,4],
      why:`Improvement comes from trying small changes and checking whether they worked. One change with an owner gets done. Ten without owners become a list, and fewer retrospectives would slow the learning down.`,
      task:`R7`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`Halfway through a sprint, the sponsor asks the team to add a new feature in time for a presentation next week. What should happen?`,
      opts:[
        `The team adds it, since the sponsor's request outranks the plan`,
        `The project manager adds it and extends the sprint by a week`,
        `The request goes to the product owner to weigh against the backlog`,
        `The team declines it, since a sprint's scope can never be changed`
      ],
      a:2,
      why:`No changes are made mid sprint that would endanger the sprint goal. The product owner decides where the request goes, usually into the backlog for a later sprint. The team can talk the scope through again with the product owner, but nobody can push it in around them.`,
      task:`R2`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`In the daily standup, two developers say for the third day running that they're waiting on access to a test environment another department owns. What should the project manager do?`,
      opts:[
        `Tell them to switch to other work until access arrives`,
        `Log it and raise it at the next monthly status review`,
        `Take it on: call the owner today and clear the block`,
        `Ask the developers to escalate it to their own managers`
      ],
      a:2,
      why:`Clearing impediments is the project manager's job, and a block that has lasted three days needs action today, not a meeting next month. Own it, work it out with the department that controls the environment, and track it in the issue log until it's gone. Handing it back to the team, or waiting, leaves the work stalled.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      case:`f5c1`,
      q:`In the flooded archive case, how does the work stand at the end of day 5?`,
      opts:[
        `22 boxes ahead of the plan`,
        `On plan, since half the time is left`,
        `22 boxes behind the plan`,
        `38 boxes behind the plan`
      ],
      a:2,
      why:`The plan falls by 12 a day, so there should be 60 boxes left after five days. There are 82, which is 22 more. The 38 is how many boxes are finished.`,
      task:`R9`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      case:`f5c1`,
      q:`In the flooded archive case, what should the team do first on day 6?`,
      opts:[
        `Stop adding wet boxes and get the drying going again`,
        `Bring in two more people to do the scanning`,
        `Move the boxes still waiting into the drying room`,
        `Work late each night until the line meets the plan`
      ],
      a:0,
      why:`Drying's the bottleneck, with 31 boxes in it and one machine broken. Limit what goes in, and put everybody on fixing or replacing the dehumidifier. More scanners would have nothing to scan.`,
      task:`B4`,
      domain:`Business Environment`,
      approach:`agile`
    },
    {
      case:`f5c1`,
      q:`In the flooded archive case, the archivist asks when the boxes will be done if the pace so far doesn't change. What should the project manager tell her?`,
      opts:[
        `In about 5 more days, which is what the plan allows`,
        `In about 11 more days, and here's what we're changing`,
        `In about 7 more days, going by the best days so far`,
        `It can't be said until the drying problem is fixed`
      ],
      a:1,
      why:`The team has finished 38 boxes in 5 days, which is 7.6 a day. 82 / 7.6 is about 11 more days. Give her the forecast from real numbers, and say what's being done to improve it.`,
      task:`R9`,
      domain:`Process`,
      approach:`agile`
    }
  ],
  closing:(s,all,G)=>[
        `Somebody had to go and ask the rocket range what their radar saw, on the night she hit the rock. They had a dish out at the far end of Skarra, on the headland, with a hut under it. I went over on the last of Monday's water, and I borrowed Una's van. I had it out of a ditch by midnight, with a hubcap.`,
        `It was one in the morning when I knocked, and there wasn't any answer.`,
        `<span class="said" data-who="Fraser" data-tone="Low, dry, from above.">"Mind your head,"</span> somebody said.`,
        `He came down off the top of that dish, forty feet of wet ladder in the dark, with a wrench in his belt and no rope on. He dropped the last bit of it, and he landed about a yard from me, and he wasn't even out of breath. He had a broken nose, and a wool sweater with a hole in it, and when I looked at him he didn't look away. Most people do. I still had the tissue up my nose.`,
        `<span class="said" data-who="Fraser">"You'll be the wreck,"</span> Fraser said.`,
        `<span class="said" data-who="Tamsin" data-tone="Dry, tired.">"You'll be Saturn,"</span> I said.`,
        `He looked down at my feet. <span class="said" data-who="Fraser" data-tone="Level, low, deadpan.">"Which boot?"</span> Fraser said.`,
        `<span class="said" data-who="Tamsin" data-tone="Dry, a little cross.">"You called Una three nights running about our lamps."</span>`,
        `<span class="said" data-who="Fraser" data-tone="Dry, unashamed.">"Aye. You can see Saturn fine from the other side of the hut."</span> He held the door for me, and he didn't stand very far back from it. <span class="said" data-who="Fraser" data-tone="Dry, low.">"I've had the binoculars on you for nine nights, hanging off that ship. I thought, if I'm rude enough, she'll come over here and shout at me."</span>`,
        `I had been going to shout at him. I couldn't think what about. He put the kettle on.`,
        `He listened. Then he said he couldn't tell me what was on it. He couldn't tell me if there was anything on it.`,
        `<span class="said" data-who="Tamsin">"So there is,"</span> I said.`,
        `<span class="said" data-who="Fraser">"There's a form,"</span> Fraser said. He found me one, and a pen. <span class="said" data-who="Fraser">"I can't tell you what to put. If it was me I'd ask for the second of October, eight in the evening until ten. I'd ask for everything that moved. Not just the ship."</span> He turned it around and put his finger on a box. <span class="said" data-who="Fraser">"And you send it to her. Not the front desk. She has to answer, by law."</span>`,
        `It was warm in there. My phone lit up on the table. It's got one message on it from two years ago that I've never listened to. It just says Dad. He saw it. He saw me turn it over, and he went to see if there was any milk.`,
        `There was one chair, and he'd given it to me. He sat on the edge of the table, with his sleeves pushed up, and I had to read the first line of that form four times. He was thirty three, and he'd been up there on his own for two winters. I asked him why anybody would.`,
        `<span class="said" data-who="Fraser" data-tone="Level, low, too quick.">"It's quiet,"</span> Fraser said. <span class="said" data-who="Fraser" data-tone="Level, low, too quick.">"Nobody gets hurt."</span> He said it to the milk.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, direct.">"That's not a thing to want,"</span> I said. <span class="said" data-who="Tamsin" data-tone="Quiet, direct.">"What do you want?"</span>`,
        `He took so long about it that I thought I'd been rude. <span class="said" data-who="Fraser" data-tone="Low, bare, honest.">"I want somebody to ask me something I'm allowed to answer,"</span> Fraser said.`,
        `So I told him about the old man on the pier. Fraser had grown up with Gaelic, and he asked me to say my good morning. I said it. He put the milk down.`,
        `<span class="said" data-who="Fraser">"Who taught you that?"</span> Fraser said.`,
        `<span class="said" data-who="Tamsin">"Murdo."</span>`,
        `<span class="said" data-who="Fraser">"How long have you been saying it to him?"</span>`,
        `<span class="said" data-who="Tamsin">"A week. Why? He loves it. He takes his hat off."</span>`,
        `<span class="said" data-who="Fraser" data-tone="Level, low, deadpan.">"You've been telling him he's got beautiful legs,"</span> Fraser said.`,
        `I had to put my head down on the table. I don't know when I'd last laughed like that. When I came up he was laughing as well, without any noise, and then we'd both stopped, and he was still looking at me. He's got very dark eyes.`,
        `I know a bad idea when I see one. I had a ship on her side, and he had the one thing that might help her, and he wasn't allowed to tell me it was there. I owed more money than that headland was worth. I looked at his hands.`,
        `<span class="said" data-who="Fraser">"It's a clear night,"</span> Fraser said. <span class="said" data-who="Fraser">"There's one coming over in four minutes. Do you want to see?"</span> So we stood outside with our backs against the hut, and he pointed, and there it was. It was only a little light, going along, as steady as anything, and neither of us said a word till it had gone. I was cold. He noticed that. He pulled the sweater off over his head, and there was only a T shirt under it, in October, and he put it on me. When my head came out of the top he was a lot nearer.`,
        `<span class="said" data-who="Fraser" data-tone="Quiet, low, amused.">"You've got a tissue up your nose,"</span> Fraser said.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, dry, a little breathless.">"I know. I was trying to look mysterious."</span>`,
        `He took it out for me. He was very careful about it. Then he wasn't laughing any more, and neither was I.`,
        `<span class="said" data-who="Tamsin" data-tone="Low, a little breathless.">"Do you want to kiss me?"</span> I said.`,
        `<span class="said" data-who="Fraser" data-tone="Very low, certain.">"Aye,"</span> Fraser said. <span class="said" data-who="Fraser" data-tone="Very low, certain.">"That one I can answer."</span>`,
        `He didn't, though. He stopped about an inch off, and he waited, and I could feel the heat coming through that shirt. He wasn't going to do it for me. So it was me. I had his shirt in both my hands, with the oil still on them, and I pulled.`,
        `He took his time over it, and then he didn't. My back hit the hut, and the whole wall rang. He had his hands up under his own sweater, on my ribs, and they were cold, and I didn't care, and I pulled him in harder. When I could see again there were two black hands on the front of his shirt, as clear as print. They were mine.`,
        `He looked down at them. Then he took hold of that shirt by the back of the neck, and he pulled it off over his head, on top of a headland, in October, and he stood there and let me look. There's a scar under his collarbone. I put my mouth on it, and I felt him stop breathing.`,
        `<span class="said" data-who="Tamsin" data-tone="Low, breathless.">"I've got to be on the pier by six thirty,"</span> I said, after a while.`,
        `<span class="said" data-who="Fraser" data-tone="Low, soft, sure.">"That's five hours,"</span> Fraser said. <span class="said" data-who="Fraser" data-tone="Low, soft, amused.">"And there's nothing going over till seven."</span>`,
        `He reached behind me for the door. His mouth was against my ear. <span class="said" data-who="Fraser" data-tone="Very low, serious, close.">"Say, if you'd rather go,"</span> he said. <span class="said" data-who="Fraser" data-tone="Very low, serious, close.">"I'll drive you down there myself."</span>`,
        `<span class="said" data-who="Tamsin" data-tone="Low, sure.">"Open the door,"</span> I said.`,
        `He opened it, and I went in backward, and I took him with me by the belt.`,
        `It shut behind us.`,
        `At half past five I was trying to find my other boot without putting a light on.`,
        `<span class="said" data-who="Fraser" data-tone="Sleepy, low, awake.">"Are you away without saying?"</span> Fraser said.`,
        `<span class="said" data-who="Tamsin" data-tone="Whispering, caught out.">"I've got a ship."</span>`,
        `<span class="said" data-who="Fraser" data-tone="Low, steady.">"I know you have. I'll be looking at it."</span> He'd got up on one elbow. He had my hands all over him, in black, and he didn't seem to mind. <span class="said" data-who="Fraser" data-tone="Low, steady, direct.">"Is that a thing we did? Or is it a thing we're doing?"</span>`,
        `I'm used to people being kind to me, or being angry. I'm not used to being asked. <span class="said" data-who="Tamsin" data-tone="Low, honest, frightened.">"I can't have anything nice just now,"</span> I said. <span class="said" data-who="Tamsin" data-tone="Low, honest, frightened.">"I'd drop it."</span>`,
        `<span class="said" data-who="Fraser" data-tone="Low, not letting go.">"That's not what I asked you."</span>`,
        `I'd got as far as the door. I had his sweater on.`,
        `<span class="said" data-who="Fraser" data-tone="Dry, soft.">"That's mine,"</span> Fraser said.`,
        `<span class="said" data-who="Tamsin" data-tone="Soft, daring.">"Then you'd better come and get it,"</span> I said.`,
        `I got as far as the van, and I went back, and that's why I had to run for the pier.`,
        `I was on it at six thirty. The old man was there already, and he took his hat off. It was just above freezing, and he'd come out in shorts.`,
        `<span class="said" data-who="Zadie">"Whose sweater's that?"</span> Zadie said, when I came over the rail. I said it was mine. She put her finger through the hole.`,
        `<!--sfx:phone-ring-->`,
        `Selby phoned on Tuesday afternoon, to say well done. He'd heard about the ninety. He asked how Dov was. <span class="said" data-who="Selby">"And your hose reel?"</span> Selby said. <span class="said" data-who="Selby">"You were worried about that."</span>`,
        `<span class="said" data-who="Tamsin">"It broke,"</span> I said. <span class="said" data-who="Tamsin">"The same night."</span>`,
        `<span class="said" data-who="Selby" data-tone="Low, quick, concerned.">"Oh, no,"</span> Selby said, right away. <span class="said" data-who="Selby">"Was anybody under it?"</span> I said no, and I heard him breathe out. He said that I should get some sleep.`,
        `I thought, he really does read them. And something else came in behind that, something small and cold, about a reel that broke the same night I'd worried about it. I didn't turn around and look at it. I told myself it was an old reel. The truth is that it was two years since anybody had known what I was frightened of, and asked, and I liked it. I hadn't even told Zadie.`,
        `I went to look for a dry shirt. Mine were all oil. Jory folds his. I got his bag out from under the bench and found a clean one, and I had one arm in it when I saw there was a gray folder at the bottom, laid flat. It had a label on the front, typed. PASCOE, TAMSIN.`,
        `There was a photograph of me in there, coming out of the inquiry. I've got my hand up in front of my face. There was what I had in the bank.`,
        `At the bottom somebody had typed, Is she part of it? And underneath, in Jory's writing, it said, I'll find out.`,
        `I read that a few times. Then I looked at the date. It was Sunday, the third of October, six in the morning. He got on to the ship at nine. He'd had this in his bag when he held that rope. He'd had it when he called me graceful.`,
        `It's a good log, he'd said. I did his shirt up. It took me a few tries.`,
        `<span class="said" data-who="Rigger">"Tamsin!"</span> Peg was shouting for me, down the deck. <span class="said" data-who="Rigger" data-tone="Raised, clear.">"Jory's going down to look at the captain's wall! He says his head's fine! It's your turn on his line!"</span>`,
        `He was sitting on the edge, in his gear, with his legs in the water. He'd left his coat on the rail, and he had Una's bathing cap on, over the stitches. He looked around for me, and he held up the end of his line, and I went down there and I took it. I put it around my back and over my shoulder, the way Dad showed us.`,
        `<span class="said" data-who="Jory" data-tone="Low, easy, ordinary.">"Got me?"</span> Jory said.`],
  episode:{src:`audio/full-ch05.mp3`, len:`length to come`},
  next:`The List of Nine`
});
