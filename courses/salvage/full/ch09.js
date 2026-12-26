// Chapter 9, "What It Costs." No Cure, No Pay (PMP). Tamsin Pascoe narrates, first person, past tense.
(((window.HALCYON_DATA=window.HALCYON_DATA||{}).salvage=window.HALCYON_DATA.salvage||{}).full=window.HALCYON_DATA.salvage.full||[]).push({
  num: 9, part: `Part Two: The Tide`, title: `What It Costs`, weeks: `Nine tides`,
  tasks: [`R5`,`P4`,`P2`,`P5`,`B2`],
  cast: [
    [`Una MacAulay`,`Harbormaster on Skarra, and Murdo's mother.`],
    [`Jory Pascoe`,`Tamsin's twin. He tells the truth about everything.`],
    [`Inês Duarte`,`The Halcyon's second officer. She can go anywhere but the ship.`],
    [`Dov`,`Runs the divers. He's always said things once.`],
    [`Greer`,`The government's salvage officer. They never wear a coat.`],
    [`Fraser`,`Works the radar at the rocket range. Good with stars.`],
    [`Peg and Robbie`,`Tamsin's two riggers.`],
    [`Lorne`,`Skipper of the tug Bryony. He reads love stories.`]
  ],
  opening: [
        `I had my arm in the side of an oil tank, up to the shoulder, and Peg said if I pulled it out now I'd be leaving a hand in there.`,
        `<!--sfx:sea-set-->`,
        `It was Wednesday, about seven at night, and the storm had come, an hour before they'd said it would. We were right down in the bottom of her. A seam had opened, as long as my leg. When she leaned one way it was about as wide as my arm. When she leaned back it was about as wide as my wrist. I had hold of a wooden wedge on the other side of it, with a blanket around it, and if I let go there'd be nothing between that oil and the sea.`,
        `Greer had shut us down at two thirty that morning. There was a notice taped to the barge. Nobody was to touch that winch, and nobody had. But somebody had to stay and keep the oil in her, so they said that four of us could. That was me and Peg and Clive, our engineer, and then Greer looked at the three of us, and made themselves the fourth.`,
        `It wasn't a day yet.`,
        `They were lying on my legs, with both fists in the back of my belt. No coat. Peg had a steel bar to go across the split, with a bolt at each end. She could only do it up when the split was shut. And when it was shut, it was shut on me.`,
        `<span class="said" data-who="Tamsin" data-tone="Level, plain.">"How many tries do you need?"</span> I said.`,
        `<span class="said" data-who="Rigger" data-tone="Low, level, tight.">"Three,"</span> Peg said. She looked at my arm. <span class="said" data-who="Rigger">"Sorry, love."</span>`],
  lesson: {
    split: { before: "f9s7", at: 6 }, // two halves with story between (order.js lessonSplit)
    title:`Tamsin's Tide Book: what we have to buy`,
    after:`f9s4`,
    storyAt:4,
    sections:[
      {
        h:`Make it or buy it?`,
        body:[
          `<!--story-->Front of the page: what we can make, and what we've got to buy. Back of the page: I didn't write anything on the back that week.`,
          `So this is the front. It's about buying things from people.`,
          `The first question's always whether to buy at all. That's a make-or-buy decision. You can do it yourself, or you can pay somebody who does it every day. Most people compare the two prices and stop there. Our school wanted new benches and the janitor said he'd do it for the wood. He did, and they were lovely, and for five weeks nobody mended anything. So count what your own people won't be doing while they're at it. Count the tools you'd need and the time to learn. Count the shipping, if you buy, and somebody's time to look after the contract. Then ask if you could do it well enough, and if you'd ever want to know how again.`,
          `If it's the thing you're known for, you probably want to keep it. If it's done better down the road and you'll only ever need one, buy it.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-makebuy.svg" title="Diagram: Make it or buy it?" alt="A pair of scales. On one side, make it: the wood, the tools you'd need, the time to learn, and what your own people won't be doing while they're at it. On the other, buy it: the price, the shipping, and somebody's time to look after the contract. The two prices alone are only the top line on each side. Below: lean towards making it if it's what you're known for, or you'd want to know how again. Lean towards buying if it's done better down the road, you'll only need one, or the skill's scarce." w="640" h="763" say=""></prop>`,
          `What you decide goes in the procurement management plan. What you're buying, how you'll find somebody, what sort of contract, who can sign, and how you'll check on them after. If you're somewhere with a purchasing department, find out on the first day what they need from you and how long they take. It's always longer than you'd think, and they aren't being awkward. A thing that takes twelve weeks to come has to be ordered twelve weeks before you want it, and nobody can talk it into coming sooner.`
        ],
        terms:[
          [
            `Make-or-buy analysis`,
            `Comparing doing the work yourselves with paying somebody, on the whole cost, the skill, the time and the risk.`
          ],
          [
            `Procurement management plan`,
            `How buying will be done here: what's bought, how sellers are found, which contracts, who signs and who checks.`
          ]
        ],
        exam:`Compare the whole cost of each way, with your own people's time in it. The lowest price on its own is hardly ever the answer. If the skill's scarce, or your team's needed somewhere else, that counts for buying.`
      },
      {
        h:`Say what you want`,
        body:[
          `A woman in the village ordered a wedding cake for eighty. It came, it was beautiful, and it fed eighty people a piece about the size of a stamp. Nobody'd said how big a piece.`,
          `You write down what you want before you ask anybody for a price. It's called the procurement statement of work, and it has to be clear enough that somebody who's never met you could price it. What, how many, how good, by when, and how you'll know it's right. On agile work you might not know all of that. Then you say what it's for, what has to be true at the end, and how you're going to work together, and that's called a statement of objectives.`,
          `Then you pick your question. If you don't know who's out there, you send a request for information. If you know exactly what you want, and it's only a matter of money, that's a request for quotation. If you want them to tell you how they'd do it as well as what it'd cost, it's a request for proposal.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-request.svg" title="Diagram: Which question are you asking?" alt="Three letters to sellers. Don't know who's out there? A request for information, RFI. You get back who does it and what's possible. Know exactly what you want? A request for quotation, RFQ. You get back a price. Want them to tell you how they'd do it as well? A request for proposal, RFP. You get back a way of doing it and a price. Before any of them, write the procurement statement of work so a stranger could price it, or a statement of objectives if you can't know it all yet. Set how you'll choose before you open anything." w="640" h="821" say=""></prop>`,
          `Decide how you're going to choose before you open anything. Those are your source selection criteria. Price, skill, time, whether they've done it before, whether they'll still be in business at Easter. Put a weight on each. If you do it afterwards, you'll find you've picked the weights that suit the one you liked. PMI wants them written down and it wants you to stick to them.`,
          `The way you choose should fit what you're buying. For bolts, it's least cost, because one bolt's as good as another so long as it meets the standard. For something that takes skill, score quality and cost together. And sometimes you only ask one seller, and that's single source. It's for when nobody else can do it, like the only firm that makes the part. It isn't a way to pick the one you like. Write down why, because somebody will ask, and you've given up your best way of getting a fair price.`
        ],
        terms:[
          [
            `Procurement statement of work`,
            `A description of what's being bought that's clear enough for a stranger to price.`
          ],
          [
            `Request for proposal`,
            `Asking sellers how they'd do it and what it'd cost. For price only, use a request for quotation, and to learn who's out there, a request for information.`
          ],
          [
            `Source selection criteria`,
            `What you'll judge the offers on and how much each part counts, settled before you read them.`
          ]
        ],
        exam:`Need a solution and a price: request for proposal. Know exactly what you want: request for quotation. Only learning about the market: request for information. The criteria are set before the offers come in.`
      },
      {
        h:`The same answer for everybody`,
        body:[
          `If you've got more than one person after the work, they all get told the same things on the same day.`,
          `One way to do that is a bidder conference. Everybody who might bid comes, or dials in, and asks what they want to ask, and they all hear the answer. Say you're buying a playground and one firm wants to know what's under the grass. It's a good question. So all of them get told what's under the grass. If you'd whispered it to the one who asked, you've spoiled the whole thing, even if you didn't mean anything by it.`,
          `Then the offers come in, and you score them against the weights you wrote down. That's proposal evaluation. It helps to have worked out for yourself what it ought to cost, before you look. It's called an independent estimate. If three of them say about forty thousand and one says nineteen, I wouldn't be pleased. I'd be worried. Either they know something nobody else does, or they haven't understood what they're bidding for, so you call them and go through it.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-bids.svg" title="Diagram: Scoring three bids" alt="A table for a playground. Three things to judge, with weights set beforehand: skill times 5, price times 3, time times 2. Firm A, 40 thousand: skill 4, price 4, time 3, which is 20 plus 12 plus 6, 38. Firm B, 42 thousand: skill 5, price 3, time 4, which is 25 plus 9 plus 8, 42. Firm C, 19 thousand: skill 2, price 5, time 2, which is 10 plus 15 plus 4, 29. Your own estimate was 41 thousand, so C's price is far below everybody. Call them and go through what they think they're bidding for, before you accept it or throw it out." w="640" h="719" say=""></prop>`,
          `And if one of the bidders is your cousin, you say so, and you let somebody else do the scoring.`,
          `You can spread the work around, or give all of it to one firm. One firm's less to manage. It's also one bad week away from nothing at all. Several's more phone calls, and you aren't stuck if one of them shuts. A cafe that gets its bread, its milk and its coffee from three places can still open if the baker's ill. How you'll split it, who you'll ask and what sort of deal you want is the procurement strategy, and it's meant to be a choice. Mostly people just call whoever they called last time.`,
          `There are three parts to it, and you want them settled before you call anybody. There's the delivery method, and that's who does what. Does one firm draw it and build it, or do you split those up, or do you only want to hire some hands? There's the contract payment type, which I'll get to. And there are the procurement phases, the steps you'll go through, with what has to be finished before you start the next one. That week we wanted a wall we could make ourselves, a barge we'd only ever need the once, and a wire that had never been on anything. That's three different ways of getting hold of a thing, and they all had to be there by the Monday.`
        ],
        terms:[
          [
            `Delivery method`,
            `Who does what in a purchase, such as one firm designing and building, or separate firms for each.`
          ],
          [
            `Bidder conference`,
            `A meeting before the offers come in, so every seller hears the same questions and answers.`
          ],
          [`Independent estimate`,`Your own figure for what the work ought to cost, used to check the offers.`],
          [
            `Procurement strategy`,
            `How you'll go to market: how the work's split, how many sellers, which kind of contract and in what order.`
          ]
        ],
        exam:`Every seller gets the same information at the same time, in writing. If one offer's far below the others and your own estimate, ask them about the scope before you accept it or throw it out.`
      },
      {
        h:`Who pays if it goes over?`,
        body:[
          `Every contract's an answer to that. The rest of it's mostly spelling.`,
          `In a fixed price contract, the seller says a number and that's the number. If it costs them more, that's their bad luck. It suits work you can describe exactly, like sixty chairs, that size, that color, by June. The plainest sort is firm fixed price. There's one that lets the price move with something neither of you controls, like the cost of steel over three years, and that's an economic price adjustment. If the work's foggy, a fixed price is a poor idea for both of you. They'll either put a fat lump on top for the fog, or they'll lose money and start cutting corners.`,
          `In a cost reimbursable contract, you pay what it costs them and a fee on top. Now it's your bad luck. You'd do that when nobody could say how much there is to do, like research. The fee's what makes the difference. It can be a set amount, and that's cost plus fixed fee. It can go up if they do well against a target, and that's an incentive fee. Or it can be up to you to judge how pleased you are, and that's an award fee. You'll want to look at their books, so say that at the start. The one to stay away from is a fee that's a percentage of the cost. The more they spend, the more they earn, and you're paying them to be slow.`,
          `Time and materials is in the middle. So much an hour, and whatever the parts come to. It's quick to set up and it's good for something small, or for getting going on Monday when you can't describe the job yet. The trouble is nobody's in any hurry. So you put a ceiling on it, and that's called not to exceed, and you look at what's been done before you pay for more.`,
          `You can mix them. A builder might give you a fixed price for the extension and go by the day for whatever's behind the old plaster. That's sensible. You fix what you both know, and you share what you don't.`,
          `Picking a contract type's really picking who lies awake. Go through it in the same order every time. Could a stranger price it from what we've written down? How likely is it to change? Which of us can do more about the risk, them or us? How soon have they got to start? And have we got anybody to do the checking, because an hourly job needs a lot more watching than a fixed one? A gate's a gate. You can say how high and how wide and what it's made of, so that's a fixed price. Somebody who's coming to find out why your basement floods can't give you a price, not an honest one.`,
          `So who's carrying it? Fixed price, it's the seller. Cost plus, it's the buyer. If you're stuck in the exam, ask that one question and you'll usually get home.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-risk.svg" title="Diagram: Who lies awake?" alt="A bar with the seller at one end and the buyer at the other, showing who carries the risk of it costing more. At the seller's end, fixed price: one number, for work a stranger could price. Sixty chairs by June. In the middle, time and materials: so much an hour, for something small, urgent or open ended. Put a ceiling on it. At the buyer's end, cost reimbursable: what it costs them, and a fee on top, for work nobody can pin down, like research. Then two kinds of fee: an incentive fee follows a formula against a target, an award fee is the buyer's judgment." w="640" h="894" say=""></prop>`
        ],
        terms:[
          [
            `Firm fixed price`,
            `One agreed price for clearly described work. The seller carries the risk of it costing more.`
          ],
          [`Cost reimbursable`,`The buyer pays the seller's allowed costs and a fee. The buyer carries the risk.`],
          [`Time and materials`,`Paying by the hour or day, and for what's used. It needs a ceiling.`],
          [
            `Incentive fee and award fee`,
            `An incentive fee follows a formula against a target. An award fee's the buyer's judgment of how well it went.`
          ]
        ],
        exam:`Clear scope: fixed price. Scope nobody can pin down: cost reimbursable. Small, urgent or open ended: time and materials with a ceiling. Then check who carries the risk of a cost overrun.`
      },
      {
        h:`Sharing the pain`,
        body:[
          `There's one contract that comes with a sum, and the exam likes it, so here it is slowly.`,
          `It's called fixed price incentive fee. You agree what the job ought to cost and what the seller's fee ought to be, and that's the target. You agree how you'll split it if it comes out different. And you agree a ceiling, the most you'll ever pay, whatever happens.`,
          `Say a boat shed. Target cost 200,000. Target fee 20,000. So the target price is 220,000. The split's 60/40, and the buyer's share always comes first. The ceiling's 244,000.`,
          `It comes in at 230,000. That's 30,000 over. The buyer picks up 60 percent of that, which is 18,000, so they pay 238,000. The seller spent 230,000 and got 238,000, so there's 8,000 left out of the 20,000 they were hoping for. It hurts them both, and that's the idea. They both want it to go well.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-fpif.svg" title="Diagram: Thirty thousand over. Who pays?" alt="A boat shed on a fixed price incentive fee contract. Target cost 200 thousand, target fee 20, so the target price is 220. The split's 60/40 with the buyer's share first, and the ceiling's 244. It comes in at 230, which is 30 over. The bar for the 30 is cut into 18 for the buyer and 12 for the seller. The buyer pays 220 plus 18, which is 238. The seller's fee is 20 less 12, which is 8. Check: 238 less 230 is 8." w="640" h="825" say=""></prop>`,
          `But the buyer stops at 244,000. So there's a cost where the ceiling gets hit, and past there every extra pound's the seller's. That's the point of total assumption. Take the target price off the ceiling: 244 less 220 is 24. Divide by the buyer's share, 0.6, and that's 40. Add it to the target cost, and you get 240,000. If the shed costs more than 240,000 to build, the builder's on their own.`,
          `Why would you care, if you're the buyer? Because past it every extra pound comes straight out of what they were going to earn. At 240,000 they've got 4,000 left. At 244,000 they've got nothing, and after that they're losing money. That's when a good firm starts to look for ways to spend less on your shed. So you watch for it coming, and you talk to them before it does.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-pta.svg" title="Diagram: The point of total assumption" alt="A graph for the boat shed. Along the bottom is what it costs to build, from 200 to 260 thousand. Up the side is what the buyer pays. The buyer's line climbs from 220 at a cost of 200 until it reaches the ceiling of 244 at a cost of 240, and then it's flat. The corner is the point of total assumption. A dotted line shows the cost itself. The gap between them is the seller's fee: 20 at a cost of 200, 4 at 240, nothing at 244, and after that they're losing money. The sum: ceiling less target price, 244 less 220, is 24. Over the buyer's share, 0.6, is 40. Plus the target cost, 200, is 240." w="640" h="825" say=""></prop>`
        ],
        terms:[
          [
            `Fixed price incentive fee`,
            `A contract with a target cost, a target fee, an agreed way to share overruns and savings, and a ceiling price.`
          ],
          [
            `Point of total assumption`,
            `The cost past which the seller pays for every bit of overrun. The ceiling price less the target price, divided by the buyer's share, plus the target cost.`
          ]
        ],
        exam:`Use the buyer's share in that sum. Using the seller's gives one of the wrong answers. Above the point of total assumption, every extra dollar comes out of the seller's pocket.`
      },
      {
        h:`Buying it in short turns`,
        body:[
          `How do you write a contract for something when you don't know what it'll be?`,
          `You don't write it for the thing. You write it for the way you'll work. There's a main agreement that hardly ever changes, for the law and the rates and who owns what. Under it there's a small order for each bit of work. If the bit changes, you change the small one, and the big one can stay in the drawer. A museum that wants a new audio guide can order one room. If visitors like it, order another. If they don't, you've bought one room.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-master.svg" title="Diagram: The big one stays in the drawer" alt="At the top is a master agreement: the law, the rates, who owns what. It hardly ever changes. Under it hang small work orders, one for each piece of a museum's audio guide. Room one: done, visitors liked it. Room two: being made now. Room three: not ordered yet, with a dotted outline. If they don't like it, you stop, and you've bought one room. Below are ways to buy agile work: a fixed price for each piece, the team by the month, a ceiling on the lot, a new idea in for one the same size out, and stopping early for a fee you've agreed." w="640" h="863" say=""></prop>`,
          `Agile teams have a few ways to do it. You can pay a fixed price for each increment, or for each story. You can buy the team for a month, and point them at whatever matters most. You can put a not to exceed on the whole lot. You can agree that a new idea can come in free if something the same size goes out. And you can agree that the buyer can stop early, once they've got enough, for a fee both of you settled at the start.`,
          `Whichever it is, the product owner has to turn up. The contract doesn't look at the work, somebody's got to. You go to the reviews and you check each piece against what was agreed, while there's still time to say something. If you wait till the end, it's too late to tell them and it's too late to help.`,
          `If you've never used them, get them to do you a lunch before you give them the wedding. References tell you what they were like for somebody else.`,
          `Bring them inside, too. If half the team's from a supplier, they ought to be at the standup and see the same board. "Them and us" is written into most contracts, and it's a good idea to work around it.`
        ],
        terms:[
          [
            `Master agreement and work orders`,
            `One main contract for the terms that don't change, with small orders under it for each piece of work.`
          ],
          [`Not to exceed`,`A ceiling on what'll be paid under a contract that bills by time or cost.`],
          [
            `Incremental contract`,
            `Buying and paying for the work a piece at a time, with a look at each piece before the next.`
          ]
        ],
        exam:`When the scope's going to change, look for the answer with small pieces, frequent acceptance, and a way to stop or swap work. A big fixed price for the whole of an unknown scope is usually the distractor.`
      },
      {
        h:`The day I bought a van`,
        body:[
          `I'm not good at this. I bought a van once and paid more than he was asking.`,
          `What I'd done wrong was, I needed it. I'd sold the old one that morning. If I'd had a bus pass and a week, I could've gone home. The thing you'll do if you can't agree has a name: best alternative to a negotiated agreement. People say BATNA. You work yours out first, and you make it as good as you can, because that's where all your nerve comes from. Then you know the worst deal that's still better than it, and you don't go past there however nice they are. Have a guess at theirs as well.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-batna.svg" title="Diagram: What if there's no deal?" alt="A price line for buying a van, from 4 to 10 thousand. Your best alternative is a van down the road at 8, so you won't go past 8. That's your limit, and it comes from your BATNA, the best alternative to a negotiated agreement. The seller's got an offer of 6 already, so they won't go under 6. Between 6 and 8 is where a deal can happen. If you'd sold your old van that morning and had nothing to fall back on, there'd be no limit at all, and that's how you pay more than they're asking." w="640" h="877" say=""></prop>`,
          `Then there's what people say they want, and why. The say's a position and the why's an interest. The couple selling the house want ten thousand more. Ask, and it turns out they've got to be out by the first of the month and they've nowhere to put the piano. You've got a garage. Two people can want things that don't clash at all, and spend a whole afternoon fighting over the only thing that does.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-interests.svg" title="Diagram: The say and the why" alt="Two people over a house sale. On top is what they say, their positions. The seller says ten thousand more. The buyer says not a penny more. Those clash. Underneath is why, their interests. The seller's got to be out by the first of the month and has nowhere to put the piano. The buyer has a garage, and doesn't mind when they move. Those fit together, so there's a deal: out by the first, and the piano goes in the garage. Below: list your concessions, and don't hand one over for nothing." w="640" h="907" say=""></prop>`,
          `If you can find a deal that's good for both, that's win-win, and PMI likes it, and not because it's kind. You've got to work with this person afterwards. If you squeeze every penny out of somebody they'll remember it in February, when you need a favor.`,
          `It might not be you who signs. In a big firm there'll be somebody whose job it is, contract negotiation, and you go and sit next to them. You still go. You're the one who knows the date matters more than the color. And there's a lot more on the table than the price. When do they get paid? How long's it guaranteed? What happens if one of you stops? That's all in the terms and conditions, and nobody reads those till it's raining. So take a list of concessions, things you could give away that wouldn't hurt you much. Don't hand one over for nothing. You can have the old one, if you'll fit the new one. That sort of thing.`,
          `Go in with one voice. Settle before you're in the room who can say yes, and up to what. If somebody on your own side starts arguing with you in front of the seller, ask for a break and sort it out in the corridor. And write down what you agreed the same day. Two honest people can remember the same chat two different ways.`
        ],
        terms:[
          [`Concession`,`Something you give up in a negotiation, best traded for something you want back.`],
          [`BATNA`,`Best alternative to a negotiated agreement. What you'll do if there's no deal.`],
          [
            `Positions and interests`,
            `A position's what somebody asks for. An interest is the reason underneath, and that's where the deal is.`
          ],
          [`Win-win`,`An agreement that gives both sides something they need, so they'll still work together after.`]
        ],
        exam:`Prepare first: your alternative, your limit, your interests and theirs. In the room, ask why. Look for the answer that keeps the relationship and still meets the project's need.`
      },
      {
        h:`When what turns up isn't what you ordered`,
        body:[
          `A piece of paper says something about a thing. It isn't the thing.`,
          `A day care ordered two hundred cups once, and there was a leaflet in the box that said they were safe for babies. The leaflet was for the other sort, with the lid. Nobody'd lied. Somebody'd put the wrong leaflet in the box. It took one of the staff to look at the leaflet and look at the cup at the same time.`,
          `If there's a rule that says what a thing has to meet, then somebody has to match the proof to the item, and that's part of quality and part of compliance both. Does this report belong to this? Is it in date? Who did the test? If it doesn't match, the thing's not compliant till somebody shows you it is. Put it to one side, with a label on, so nobody can use it by accident. Find out how many. Tell whoever owns the rule.`,
          `Then you say what'd happen if you used it anyway. Those are the consequences of noncompliance: somebody hurt, a fine, the work stopped, a name nobody trusts. Say them plainly, one at a time. When a thing's just "a bit irregular" it sounds as if you could live with it.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-mismatch.svg" title="Diagram: The leaflet's for the other one" alt="Two hundred cups have come with a leaflet that says they're safe for babies. The leaflet shows a cup with a lid. The cups don't have lids. So the proof doesn't match the item, and that's no proof. Four steps. One, put them to one side with a label on. Two, find out how many. Three, say what'd happen if you used them anyway: somebody hurt, a fine, the work stopped, a name nobody trusts. Four, take it to whoever owns the rule. They can say put it right, send it back or go ahead. You can't let yourself off, and the seller can't either." w="640" h="995" say=""></prop>`,
          `You can ask for it to be put right, or send it back, or take it to the person who owns the rule if you think there's a good case. What you can't do is let yourself off. It isn't your rule.`
        ],
        terms:[
          [`Noncompliance`,`Not meeting a rule you have to meet, whoever told you it'd be fine.`],
          [
            `Consequences of noncompliance`,
            `What it could lead to: harm, fines, stopped work, legal trouble, or lost trust.`
          ]
        ],
        exam:`Proof that doesn't match the item is no proof. Hold the item, measure how far the problem goes, work out the consequences and take it to whoever owns the requirement. The project manager can't waive it, and neither can the seller.`
      },
      {
        h:`Keeping an eye on it`,
        body:[
          `Signing's the start. There's a whole job afterwards that nobody puts in the plan.`,
          `It's called controlling procurements. You check what they've done against the agreement, you check the bills against what they've done, you keep the letters, and you talk to them. Talk to them when it's going well, or they'll only ever hear from you when it isn't. You keep a note of vendor performance as you go: on time or not, right first time or not, and how they were when something broke. If they start slipping, tell them early, with the dates in front of you. Ask what's behind it. It might be you. I've known a buyer complain about a late delivery that was sitting waiting for the buyer's own signature.`,
          `For somebody you'll be using for a while, have a performance review with them every month or so, sat down, with the dates out. Some places keep a supplier scorecard. It's a short list with a mark by each thing: on time, right first time, safe, easy to get hold of, bills that add up. You mark it off your records and not off your mood. Then you show it to them. If somebody's gone from a nine to a six you want to know why before they get to three. If they're doing well, say so. It's free, and most of them have never heard it. And put it where the next person who's buying will find it.`,
          `So half of supplier management's the people, and the other half's paper. Contract administration's the paper. What are you owed, and when? Who can say yes to a change? Which things have to be told in writing, and by what day? And if the work's right, pay them when you said you would. The people half's making sure that what one of them's doing joins on to everybody else's. If you get a kitchen from one firm and the oven from another, neither of them's going to call up and ask if the two fit. That's you. Get them on the phone together, early, and stay on the line. When the exam has a supplier slipping, look at what was agreed, then talk to them. The clauses come after that.`,
          `A lot of suppliers you'll never meet. They're in another town, or another time zone, and leading people you can't see takes more doing. Call them, and have the camera on, and pick an hour that isn't the middle of somebody's night every single time. Send the note around after, since the phone line was bad and half of them were working in their third language. And ask how they are. It's the only way you'll hear that the driver's off sick.`,
          `Contracts change like everything else does, and it goes through change control, in writing, with somebody signing who's allowed to. If you say "oh, just add a porch" over the fence, you've changed the contract, and you'll be paying for a porch.`,
          `Sometimes you can't agree if a thing was extra or not. That's a claim. You look at what the contract says, you look at the records, and you try to talk it out, because that's quickest and it's cheapest. If you can't, there's a ladder. In mediation, somebody neutral helps the two of you find an answer, and they can't make you take it. In arbitration, somebody neutral decides, and mostly you're stuck with it. Court's after that. The contract usually tells you which rung comes first. Dealing with all of that's called claims administration, and it's a lot easier for whoever kept the letters.`,
          `And sometimes you stop altogether. Most contracts say how. If the buyer just doesn't need it any more, that's termination for convenience, and they pay for what's been done up to then. If one side hasn't kept its promises, that's termination for cause, and people say default as well. The other side often gets a written warning first and some days to put it right. Read the clause, call whoever looks after contracts where you work, and put it in writing. It's never your first move.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-claim.svg" title="Diagram: Was it extra or not?" alt="A ladder for a claim, from the bottom up. First, read the contract and the records. Then talk it out, because it's quickest and cheapest. Then mediation: somebody neutral helps you both find an answer, and they can't make you take it. Then arbitration: somebody neutral decides, and mostly you're stuck with it. At the top, court. The contract usually tells you which rung comes first. Below are two ways of stopping a contract. For convenience: the buyer doesn't need it any more, and pays for what's been done. For cause: one side hasn't kept its promises, and there's often a written warning first." w="640" h="896" say=""></prop>`
        ],
        terms:[
          [`Contract administration`,`The paper side of a contract: what's due, notices, changes, bills and records.`],
          [
            `Supplier scorecard`,
            `A short list of marks for how a supplier's doing, taken from records and shared with them.`
          ],
          [
            `Controlling procurements`,
            `Looking after a contract once it's signed: checking work and bills, handling changes and keeping records.`
          ],
          [`Claim`,`A disagreement about whether something was a change, or what it's worth.`],
          [`Mediation and arbitration`,`A mediator helps both sides agree. An arbitrator decides for them.`],
          [
            `Termination for convenience and for cause`,
            `For convenience, the buyer no longer needs the work. For cause, one side has broken the agreement. Both follow the contract and are done in writing.`
          ]
        ],
        exam:`For a dispute, start with the contract and the records, then talk. Mediation comes before arbitration, and both come before court. Changes to a contract are written down and signed by somebody with the authority.`
      },
      {
        h:`Did we get what we bought it for?`,
        body:[
          `The council bought new ticket machines for the parking lot. They came on time, all nine of them, and they worked. They'd been bought so the line would get shorter. The line was the same. It turned out people were stuck because the exit was narrow.`,
          `So there are two questions, and they're different. Did they deliver what the agreement says? And did it do what we wanted it for? Verifying the objectives of the agreement means asking both. You go back to why you bought the thing, you look for the measure you wrote down, and you go and count. If they've kept their side and it still hasn't worked, that isn't the seller's fault, and you don't hold on to their money. But you do need to say so, because somebody's about to order nine more.`,
          `Don't leave it to the end. For anything long, put a point in the agreement where you'll look, and say what you'll look at. On agile work it's every review. Is this piece doing what we hoped? If it isn't, change the next piece.`,
          `Then you close it. Contract closure's its own bit of work. Everything's been accepted, in writing. The claims are settled, the last bill's paid, anything borrowed has gone home. You write up how the seller did, the good and the bad, and put it where the next buyer'll find it. If something's still odd and nobody knows why, that goes in as well. It doesn't mean you can't close. It means the record has to be honest about it.`,
          `<prop type="img" src="courses/salvage/figs/dia-c9-close.svg" title="Diagram: Two questions before you close it" alt="New ticket machines for a parking lot. First question: did they deliver what the agreement says? Yes. Nine machines, on time, and they work. Second: did it do what we bought it for? No. The line's the same, because the exit's narrow. That isn't the seller's fault, so pay them, and say so before somebody orders nine more. Then the closing list: accepted in writing, claims settled, last bill paid, anything borrowed sent home, how the seller did, and it's all filed." w="640" h="855" say=""></prop>`,
          `Somebody from outside the job might do a procurement audit. They go back over the whole of it, from deciding to buy to paying the last bill, and ask what's worth doing again and what isn't. Before they come, get the agreement objectives out and go down them. Put the deliverables accepted on one side and what each of them was for on the other. We wanted a tug so there'd be a barge at the rock by Monday. If I had a lovely tug, on time, signed for, and no barge, then I'd have a finished contract and I wouldn't have what I bought it for.`
        ],
        terms:[
          [`Procurement audit`,`A look back over the whole purchase, from the decision to the last bill, for lessons.`],
          [
            `Verifying the procurement's objectives`,
            `Checking that what was bought did what it was bought to do, as well as matching the agreement.`
          ],
          [
            `Contract closure`,
            `Accepting the work in writing, settling claims and bills, recording how the seller did, and filing it all.`
          ]
        ],
        exam:`A seller can meet the contract and the purchase can still miss its purpose. Check both. Close a contract with written acceptance, settled claims, final payment and a performance record.`
      },
      {
        h:`Getting it here`,
        body:[
          `Something you've bought that's sitting on the wrong side of the water isn't much use to you.`,
          `A delivery solution's how the thing gets from them to working, where you need it. Who carries it, who unloads it, where it goes, who fits it, who teaches people to use it, and what happens if it's broken when it comes out of the box. Think about a new kitchen. The oven comes on Tuesday, and there's no floor yet, so now you've got an oven in the yard with a sheet over it. It was on time. It's still wrong.`,
          `Work it out with the people you're buying from. They've carried a hundred of whatever it is and you've never carried one. So you tell them what's got to be true at the end, and what can't move, and you ask how they'd do it. That's the solution design, and a good seller will tell you your idea's daft while it's still only an idea. If it takes two firms, they can sign a teaming agreement, and that says who leads, who does which bit, and who answers for it. I'm going to ask Lorne before I draw anything.`,
          `Some of it won't move, like the day the gas man can come. Put those in first. The rest goes around them, and it's worth looking at often, because vans break down and people get ill. If one thing's late, what else can we be getting on with? And who's got to be told?`,
          `Agree how you'll take it in, too. Somebody checks it at the door, against the order, before the driver's gone. It's the cheapest check there is.`,
          `I had all that written up very neatly. Then Lorne said he'd do it for nothing, and I had to get another page and start again.`,
          `When somebody does a thing as a favor, everybody's too polite to ask what they've agreed to. So it still wants writing down, only shorter. What am I doing, what are you doing, when would either of us have to stop? It's not that you don't trust them. You'd like to still be friends in the spring. PMI puts it under aligning expectations, and it says to go back to it, because what was fine in week one might not be fine in week six. A band that's doing your wedding for a crate of beer needs to know if you mean two hours or all night.`,
          `One more, and it's short. If the people doing the work say it isn't safe yet, that's the first thing on the list, and everything that costs money can go underneath it. You ask them what'd make it safe. They write it. On an agile team it goes to the top of the backlog like that, and nothing else starts till it's done.`
        ],
        terms:[
          [
            `Teaming agreement`,
            `Two or more firms agreeing to do a job together: who leads, who does what and who answers for it.`
          ],
          [`Delivery solution`,`The plan for getting what you've bought delivered, checked, fitted and into use.`],
          [`Working agreement`,`A short list of what each side has promised, looked at again as things change.`]
        ],
        exam:`On time isn't enough if the place and the people aren't ready for it. Plan shipping, checks, fitting and training together. When a team raises a safety concern, its fixes go to the top of the backlog, in its own words.`
      }
    ],
    video:[]
  },
  scenes: [
    { id:`f9s1`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.1`, title:`I thought it was a sleeve`, q:`I need a whole new way of turning her by Monday. What do we make, and what do we buy?`,
      text:(s,all,G)=>[
        `I shouted, for the first one. For the second one I bit Greer. I thought it was a sleeve.`,
        `She leaned over the other way and it let go of me, and I could feel my fingers again, and I wished I couldn't. Peg spat out a bolt.`,
        `<span class="said" data-who="Greer">"She'll not take another one of those,"</span> Greer said, in my ear. <span class="said" data-who="Greer">"Not with that in her. If she goes, that's every beach on this side."</span> Greer had to stop for the noise. <span class="said" data-who="Greer" data-tone="Low, level, stern.">"So she's got to be stood up. And I'm not giving you that job back. Bring me a different one. No hands on a brake. New wire. Somebody from outside to say so. Monday noon."</span>`,
        `<span class="said" data-who="Tamsin">"What's nobody's hands on a brake?"</span> I said.`,
        `<span class="said" data-who="Greer">"I don't know,"</span> Greer said. <span class="said" data-who="Greer">"A wall in front of him. A brake that holds itself. You tell me."</span>`,
        `There was a man at the yard in Stornoway who locked up at eight, and the woman in Stornoway had put him through to Greer's radio, and that was wedged behind a pipe. He'd been listening to all this. What did we want him to look out for us?`,
        `We had a heap of steel plate up on deck, and two welders who couldn't sleep. We had nothing I'd ask anybody to stand behind. She'd started to lean back again.`],
      opts:[
        {t:`Buy every bit of it in, since after Tuesday nobody should trust us to make it.`, s:0, d:{trust:-4,conf:-1,health:-3},
          after:`<span class="said" data-who="Greer">"You'd wait a month for a wall,"</span> Greer said. <span class="said" data-who="Greer">"And you've got a heap of it up there with your name on."</span>`,
          why:`That's Tuesday talking. What you buy has a cost and a wait, and you've got steel and two good welders standing idle. Look at each thing and ask who can do it well, and in time.`},
        {t:`Price each thing both ways, and then go with whichever one comes out cheaper.`, s:1, d:{trust:2,conf:2,health:1},
          after:`He gave me a price for a wall. It was a very good price. It'd be ready in three weeks.`,
          why:`Going thing by thing is right. But the price is only part of what it costs you. There's the wait, and what your own people could be doing, and if anybody here has ever made one. We've made walls. We've never made a wire.`},
        {t:`Make the wall out of our own plate. Buy in the wire and rent the rest of it.`, s:3, best:true, d:{trust:6,conf:5,health:6},
          after:`<span class="said" data-who="Tamsin">"We can make a wall,"</span> I said. <span class="said" data-who="Tamsin">"I want a wire that's never been on anything. And I'll only ever want one more barge in my life, so that's rented. And somebody with a tug."</span><br><br> <span class="said" data-who="Greer">"Did you get that?"</span> Greer said to the pipe.<br><br> He had. He was sorry for our loss, he said, and he'd ask around about the tug. Then she shut on me, and Peg's wrench was going, and I bit my own sleeve that time.`,
          why:`This is a make or buy decision. Make what you've got the steel, the skill and the time for. Buy what somebody else does better, like a wire. Rent what you'll only want for a week. You decide it one thing at a time, on the whole cost and the wait, and not on the price alone.`},
        {t:`Make all of it ourselves, so that it's only our own work we've got to rely on.`, s:0, d:{trust:-3,conf:1,health:-5},
          after:`<span class="said" data-who="Rigger">"We can't make wire,"</span> Peg said, with a bolt in her teeth. <span class="said" data-who="Rigger">"I'm good. I'm not that good."</span>`,
          why:`It'd feel safer, and it isn't. You'd be learning to make wire by Monday, with people underneath it. When somebody else does it every day and you'd only ever do it once, buy it.`}
      ]},
    { id:`f9s2`, storyQuiet:true, domain:`People`, task:`P4`, code:`P4.6`, title:`Her own doorway`, q:`She's standing in her own doorway, waiting. What have I come up here to say?`,
      text:(s,all,G)=>[
        `My arm came out at twenty to nine. By Thursday I had a page with everything on it that we'd need for Monday, and there wasn't any way to bring it in.`,
        `There's a chain that goes across the harbor mouth, with a padlock on it, and Una's got the key. She'd put it up on Wednesday, for the storm, and it was still up. They hadn't liked to ask her.`,
        `<span class="said" data-who="Zadie" data-tone="Quiet, low, careful.">"Somebody'll have to go up there,"</span> Zadie said. She didn't look at me.`,
        `I walked up the hill. I hadn't slept. There were two nights of sky on my phone, and I hadn't answered them. I'd get to thirty eight, and I'd have to start again. People stopped talking when I went by, and then they said good morning. It's a white house with a blue door. I had my hand up, and the door opened.`,
        `I'd never seen her without the oilskin. She was quite small.`,
        `<span class="said" data-who="Una" data-tone="Quiet, level, worn.">"Miss Pascoe,"</span> Una said.`],
      opts:[
        {t:`I'm not here to ask you for anything. I'll stay for as long as you want me to.`, s:3, best:true, d:{trust:7,conf:2,health:4},
          after:`I'd left the page under a stone on her wall. She looked at my hands. Then she stood to one side, and I went in.`,
          why:`She's lost her son, and you gave the order. Anything you're carrying looks like a trade. You go in person, and you don't hide, and you let her say what happens next. That's how trust gets another chance, and you might not be given it.`},
        {t:`I've brought you his things, and if there's any help you need, you can just ask.`, s:1, d:{trust:2,conf:0,health:1},
          after:`She took the bag, because I was holding it out. She stood there with it. It gave us both something to look at.`,
          why:`You went yourself, and you meant it kindly. But you've filled up the doorway, and you've left her the job of thinking what you could do. His things can come later, when she wants them.`},
        {t:`I want you to know how it happened, so you'll see we'd done every check there was.`, s:0, d:{trust:-5,conf:-1,health:-2},
          after:`<span class="said" data-who="Una">"I heard how it happened,"</span> Una said.`,
          why:`She had the radio on. All of that is true, and it's for you, not for her. If she wants to know about the checks she'll ask you, and then you tell her everything.`},
        {t:`I'm sorry to have to ask it now, since we've only until Monday, but it's the chain.`, s:0, d:{trust:-7,conf:0,health:-4},
          after:`She heard me out. She didn't say yes, and she didn't say no, and I'd have given anything to have it back.`,
          why:`It's her harbor and you do need it. But you've just told her what her son's worth, next to a deadline. Look after the person first. If the chain never comes down, then you'll find another way in.`}
      ]},
    { id:`f9s3`, storyQuiet:true, domain:`People`, task:`P2`, code:`P2.3`, title:`I said it one time`, q:`Dov won't dive, and Greer wants a new job by Monday. What do I do about him?`,
      text:(s,all,G)=>[
        `His jacket was on the back of his chair.`,
        `Inês was up on a stool, drawing the ship on the kitchen wall, every deck of her. She took one look at us, and she put her pencil down and went out in the yard.`,
        `Una didn't tell me to sit, so I stood. The kettle boiled, and she didn't do anything about it.`,
        `<span class="said" data-who="Una" data-tone="Quiet, level, slow.">"Was your brother one of the six?"</span> Una said.`,
        `<span class="said" data-who="Tamsin">"Yes,"</span> I said.`,
        `She nodded. She'd heard him on the radio. There was another question that came after that one, and she'd had it since Tuesday night. I could see it. I had my answer ready, and it was a good one, and I'd have given anything not to say it in that kitchen.`,
        `She looked at me, and she didn't ask. She left it there on the table, in between us, and she got up and saw to the kettle.`,
        `I took it home with me. I've still got it.`,
        `On Friday at six Greer let us back on, to see to the pumps. We made a new stop rule. They all came for a slate, and they all walked around the middle rope to get there. It still said STAND HER UP. Nobody had said his name since Tuesday. You'd hear them get to the place where it went, and go around. Zadie did her sums with the one pencil.`,
        `Dov didn't come. He had his gear in a bag.`,
        `<span class="said" data-who="Dov" data-tone="Low, level, worn.">"I don't dive,"</span> Dov said. <span class="said" data-who="Dov">"It's too soon."</span> Then he said, <span class="said" data-who="Dov">"It's too soon,"</span> and I'd never heard him do that. <span class="said" data-who="Dov" data-tone="Low, slow, halting.">"I wrote THE WIRE. I said it one time. I should have said it two times."</span>`,
        `Nobody had touched that wire. The broken end was still lying over the ridge, behind a line he'd drawn in chalk. The barge lifted, and the wire got up. It came around about as high as your face, and it went over his line by a yard, and by then we were all on our stomachs.`,
        `<span class="said" data-who="Dov">"Too soon,"</span> Dov said, into the deck.`],
      opts:[
        {t:`Tell him the new stop rule's a good one, so there's nothing there to worry about.`, s:0, d:{trust:-5,conf:-1,health:-5},
          after:`<span class="said" data-who="Dov">"There was a good rule on Tuesday,"</span> Dov said. He was quite polite about it.`,
          why:`He's telling you that he's not safe, and you've told him he is. A good diver who says no is the best warning you'll get all week. Find out what he can see.`},
        {t:`Hear him out, then hang his worries on the rope for after she's been stood up.`, s:1, d:{trust:2,conf:2,health:-1},
          after:`He watched me hang them. They went on the end, behind the painting. He picked his bag up.`,
          why:`You listened, and you wrote it down, and that's a good start. But you've put safety at the bottom of the list, and everybody can read the list. If it has to be true before anybody pulls, it goes first.`},
        {t:`Put it to the crew, since he may come around if all the others are for Monday.`, s:0, d:{trust:-4,conf:1,health:-5},
          after:`They were all for Monday. They all looked at their boots while they said it. Dov nodded, and he still didn't pick one up.`,
          why:`That isn't settling it, that's nine people leaning on one. He might even give in, and then you'd have a man under water who thinks he shouldn't be there. Sort out what's worrying him.`},
        {t:`Ask what would make it safe and hang those first. Nobody starts until it's done.`, s:3, best:true, d:{trust:7,conf:3,health:7},
          after:`<span class="said" data-who="Tamsin">"What'd make it safe?"</span> I said. I don't believe he'd ever been asked. We did it lying down. Nobody on the brake, that was one. The wire's new, and he's there when they prove it. Somebody who isn't us says yes. I hung them at the top, in front of everything. <span class="said" data-who="Dov">"And if they aren't done Monday?"</span> Dov said. <span class="said" data-who="Tamsin">"Then nobody starts,"</span> I said. He held his hand out for the chalk.`,
          why:`He's got a reason, so you ask for it, and you work out the answer together. Then his safety work goes at the top of the list, ahead of anything that looks like progress. It's a condition of starting. The date can move and that can't.`}
      ]},
    { id:`f9s4`, storyQuiet:true, domain:`People`, task:`P5`, code:`P5.3`, title:`I've come for Denzil`, q:`He'll tow for nothing, for Dad, and he says we don't need it written down. What do I say?`,
      text:(s,all,G)=>[
        `By Saturday there were four slates of Dov's at the top of that rope, and the last one said ASK ME TWICE. We all did. Do you want a tea, Dov? Do you want a tea, Dov? Zadie nearly smiled.`,
        `What we didn't have was a tug. There wasn't a skipper on that coast who wanted to be the next one on the end of a line from me.`,
        `At seven that morning I was hanging off a ladder at the end of the north pier, tying up our boat, and a tug came around the corner and aimed itself at my legs.`,
        `<span class="said" data-who="Lorne" data-tone="Raised, hoarse, urgent.">"Up!"</span> somebody roared. <span class="said" data-who="Lorne" data-tone="Raised, hoarse, urgent.">"Up, Tamsin, for the love of God!"</span>`,
        `I went up. The BRYONY, it said on the front, and she hit the pier just where my knees had been. There was a big gray beard leaning out of the window.`,
        `It was Lorne. He'd known my dad for forty years, and he taught me to swear. He'd sat behind me every day of the inquiry with a paperback. He climbed up to me one knee at a time, with a carrier bag full of love stories.`,
        `<span class="said" data-who="Lorne">"I hear you want a tug,"</span> Lorne said.`,
        `<span class="said" data-who="Tamsin">"I can't pay you."</span>`,
        `<span class="said" data-who="Lorne">"Did I ask?"</span> He wasn't looking at me. <span class="said" data-who="Lorne" data-tone="Low, rough, tender.">"I've come for Denzil."</span>`,
        `If he left by ten he could have a barge here from Stornoway by Sunday afternoon. After that he'd do whatever I needed. In close, in the dark, anything. We didn't have to write it down, he said. It was only him.`,
        `The last man who'd told me that was Murdo.`],
      opts:[
        {t:`We'll just shake on it, since if I can't trust you then there's nobody left I can.`, s:0, d:{trust:2,conf:-3,health:-5},
          after:`He's got a hand like a shovel. It was lovely. I had no idea what I'd just said he'd do.`,
          why:`You can trust him, that isn't the trouble. He thinks he's said anything, and you don't know where his anything stops. It's friends who never check, and then somebody goes in too close because he thought you wanted him to.`},
        {t:`Let's chalk up what we're each promising, and read it over every time we plan.`, s:3, best:true, d:{trust:6,conf:5,health:6},
          after:`He grumbled, and he held the other end of the slate. LORNE TOWS. LORNE SAYS WHEN HE STANDS CLEAR, AND NOBODY ARGUES.<br><br> <span class="said" data-who="Lorne">"And what do you promise?"</span> Lorne said. It took me a minute. I'LL READ ALL OF IT, I put. He looked at that for a long time, and he said we'd better do two.`,
          why:`He's a friend and he's giving it to you, so it feels rude. That's just when people end up expecting different things. Say what each of you will do, and where it stops, and write it where you can both see it. Then look at it again every time you choose the work. That's a working agreement.`},
        {t:`Thank you, and I'll write you a letter tonight to say what I think we've agreed.`, s:1, d:{trust:3,conf:2,health:2},
          after:`He said that'd be nice. He used it to keep his place in his book.`,
          why:`Writing it down is right. But it's only your half, and you'll have guessed his. Do it with him, while he's standing there, so that he can tell you what he won't do.`},
        {t:`I'll find the money, so that it's a real job and I can tell you what to do.`, s:0, d:{trust:-5,conf:0,health:-2},
          after:`<span class="said" data-who="Lorne">"You'll do no such thing,"</span> Lorne said, and his beard went up like a cat.`,
          why:`He's just told you why he's here and you've offered him wages. Paying him wouldn't make it any clearer, either. What's missing is who's doing what and where it stops, and you can settle that for nothing.`}
      ]},
    { id:`f9s5`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.9`, title:`The end of the north pier`, q:`One yard has everything. Three strangers have one thing each. Who do I buy from?`,
      text:(s,all,G)=>[
        `At eight thirty that Saturday morning I was tied to the light at the end of the north pier, with my brother tied to me, and the sea came over the top and took my feet out.`,
        `It's the only place on Skarra where a phone works, in a west wind. I held mine up out of it. When the water had gone Jory had seaweed on his glasses, and Aberdeen was still talking.`,
        `<span class="said" data-who="Jory" data-tone="Flat, dry, careful.">"Eight minutes till the next one,"</span> Jory said. He said it to the sea. We had four feet of rope between us, and we hadn't looked at each other since Tuesday.`,
        `The first yard I'd called had heard my name and put the phone down. Aberdeen hadn't. He had everything, on one bill, by Monday at ten, but he wanted a yes now.`,
        `Or there were three strangers. There was a man in Stornoway with a barge, and a man on Uist with a wire, and a woman in Mallaig with shackles, who'd had me spell Pascoe and then gone very quiet. Lorne had his engine running, and he had to know whose barge he was fetching.`,
        `A gray boat went by, quite slowly. Kester lifted one hand to us. Then he turned around, and he came by again.`,
        `Did I want it or not, Aberdeen said.`],
      opts:[
        {t:`The one yard, since it's a single bill and there's just the one man to shout at.`, s:0, d:{trust:-2,conf:2,health:-5},
          after:`I said yes. Then I stood there with the phone and I thought about Monday at ten, and what I'd do at five past if his truck had broken down.`,
          why:`It's easier, and that's all it is. If he's late with one thing he's late with everything, and you've got two hours to find another. When you can't afford a no, don't put yourself where one no finishes it.`},
        {t:`The three, and I'll call them all up every evening to hear how they're doing.`, s:1, d:{trust:2,conf:2,health:2},
          after:`They were getting on fine. All three of them told me so. It was the only thing I ever found out from it.`,
          why:`Splitting it's right, and so is keeping in touch. But you've never seen any of them do anything, and people always say that it's going fine. Get something small off each one first, that you can hit.`},
        {t:`The three, all to one spec and one date, with a small sample off each one first.`, s:3, best:true, d:{trust:5,conf:5,health:6},
          after:`<span class="said" data-who="Jory">"What's the matter with Aberdeen?"</span> Jory said.<br><br> <span class="said" data-who="Tamsin">"He says it's all perfect,"</span> I said. <span class="said" data-who="Tamsin">"He hasn't got up to look."</span><br><br> So it was the three of them, and the same words to each, by Monday, and I wanted a bit of it first. One anchor, six feet of wire, and two shackles, on tonight's ferry, to break.`,
          why:`If you've only got one supplier, one bad day can finish you. So split it, hold the spec and the date still, and try each of them on something small before you lean on them. How you share the work out, and why, is your procurement strategy.`},
        {t:`All four, so that whoever turns up with it here first is the one who gets the job.`, s:0, d:{trust:-6,conf:0,health:-4},
          after:`Jory said that I'd just bought two barges. He'd taken his glasses off to say it.`,
          why:`You'd owe somebody for a thing you don't want, and you'd have lied to them to get it. Nobody does you a favor in February after that. If you want a spare, say it's a spare, and pay for it.`}
      ]},
    { id:`f9s6`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.3`, title:`How long does it take to turn a ship?`, q:`He wants one price for the whole job, and neither of us knows how long it'll take. What do I offer?`,
      text:(s,all,G)=>[
        `That left the barge man, and he wanted to know how long it takes to turn a ship.`,
        `It could be one night, I said, or three. The last one had taken an hour.`,
        `<span class="said" data-who="Barge man" data-tone="Low, careful, level.">"Was that the young lad?"</span> he said.`,
        `I said it was. He was quiet for so long that I thought the sea had him. Then he said he'd do me one price for the whole job, however long it took. It was more than the ship.`,
        `I had my mouth open to tell him where to put it. And I heard him swallow. He had four men on that barge, and he'd be the one calling their mothers.`,
        `<span class="said" data-who="Lorne" data-tone="Raised, rough.">"Quarter to ten!"</span> Lorne shouted.`,
        `<span class="said" data-who="Jory">"Two minutes,"</span> Jory said. He was watching the water, and I was watching the gray boat go by again. <span class="said" data-who="Jory">"It's a big one, Tam. I'd wind it up."</span>`],
      opts:[
        {t:`His price, since then it's his bad luck and not mine if it takes us three nights.`, s:0, d:{trust:-1,conf:-2,health:-4},
          after:`I'd have been paying him for three nights if it took one. And if it took five, he'd be standing there at four in the morning, losing money, holding my wire.`,
          why:`A fixed price is good when you can say exactly what the job is. Nobody can say it here. So he puts a big lump on top for what he's scared of, or else he runs short and starts to hurry, and you don't want him hurrying.`},
        {t:`So much an hour for all of it, up to a top figure, so nobody's got to guess.`, s:1, d:{trust:2,conf:3,health:2},
          after:`He said yes to that very fast. Lorne said it was the slowest anybody ever put an anchor down in his life.`,
          why:`By the hour with a ceiling is right for the turn. But bringing it here and rigging it is a job he's done a hundred times, and he could price that in his sleep. Fix what you both know, and only share what you don't.`},
        {t:`Whatever it costs him with a bit over, so that he's got no reason to rush it.`, s:0, d:{trust:1,conf:-3,health:-3},
          after:`He asked me to say it again. Then he put his hand over the phone, and I heard him tell somebody.`,
          why:`He'd have no reason to rush it, and he'd have no reason to finish it, either. You'd be carrying all of the risk with nothing to stop it. Put a ceiling on it, and look at what you got before you buy more.`},
        {t:`A set price to get it here. Then by the hour, one tide at a time, with a ceiling.`, s:3, best:true, d:{trust:5,conf:5,health:6},
          after:`So he got one price for bringing it here, because that was easy. After that I'd buy a tide at a time off him, by the hour, with a top figure, and we'd both look at what we got.<br><br> <span class="said" data-who="Barge man">"And if I don't like what I see?"</span> he said.<br><br> <span class="said" data-who="Tamsin">"Then you can go home,"</span> I said. <span class="said" data-who="Tamsin">"All five of you."</span><br><br> He said all right. He said it very fast. Lorne had his ropes off before I'd hung up, and then the sea came over and hung up for me.`,
          why:`Fix the price where the work's clear. Where it isn't, pay for the time, put a ceiling on it, and buy it in short turns, so you can both look before you go on. A contract can be a mix. The kind you pick decides who's holding the risk.`}
      ]},
    { id:`f9s7`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.4`, title:`Three eight one nine`, q:`The certificate's one number out, and the ramp goes up in ten minutes. What do I do about this wire?`,
      text:(s,all,G)=>[
        `At four o'clock Inês went by the pier in Una's launch, flat out, going the wrong way.`,
        `<span class="said" data-who="Tamsin" data-tone="Shouted, easy.">"Where are you off to?"</span> I shouted.`,
        `<span class="said" data-who="Inês" data-tone="Raised, quick, eager.">"To fetch a man!"</span> Inês shouted. <span class="said" data-who="Inês" data-tone="Raised, quick, eager.">"From the lifeboat! He picked up Kester! He remembers the bag! It was so heavy, he said, what's in there, your mother?"</span>`,
        `He lived on Uist. She'd asked the constable, and she'd be back by eight. I got all of that at the top of her voice, with a gray boat tied up at the outside steps, where she couldn't see it. I could. Kester had been coiling a rope, and he'd stopped. I didn't think about it.`,
        `I was thinking about the ferry. She stops for half an hour, and there isn't another one till Monday. Robbie had broken both the shackles off her already, and they went at just the weight the woman in Mallaig said they would. There was a note in the box. For the lad, it said. No charge.`,
        `The wire was on a truck, on the car deck, on a reel as tall as me, as bright as a new kettle. The seller was a nice man. He'd heard about the boy too, and he'd made it cheap. It had a certificate in a plastic sleeve, from a real testing lab. I lay down under the reel with a flashlight, to find the number on the steel. It said three, eight, one, nine.`,
        `<span class="said" data-who="Jory">"Three, eight, one, six,"</span> Jory said. He had the certificate.`,
        `I wanted it to say six. Nobody could see it but me.`,
        `<span class="said" data-who="Wire seller">"That'll be a slip of the pen,"</span> the seller said. They'd rung the first bell. The lab was shut till Monday, but there was a name at the bottom, and Jory had found it in the phone book.`],
      opts:[
        {t:`Take it off, but lock it up till the testing lab can take a look at it on Monday.`, s:1, d:{trust:2,conf:1,health:2},
          after:`It looked very well in the shed. I'd paid for it. It'd be Monday at nine before anybody told me what I'd paid for.`,
          why:`You wouldn't have used it, and that's the part that matters most. But once it's off that truck it's yours, and you've got three hours on Monday to find another. Find out while he's still standing there.`},
        {t:`Call the man who signed it. It stays on the truck till he's read me the number.`, s:3, best:true, d:{trust:5,conf:4,health:7},
          after:`He was having his supper. You could hear the TV. I read it out to him, and he said hang on, the book was in his car. He had to put his shoes on. They rang the second bell. <span class="said" data-who="Jory">"He's gone for his shoes,"</span> Jory told the lad on the ropes, and the lad held up five fingers and then he looked around and made it four.`,
          why:`Before you accept a thing, you check that it's what you asked for, and that the proof belongs to it. If those two don't match, you don't have any proof. Ask the person who'd know, and don't take delivery until they've answered.`},
        {t:`Take it, since it's plainly the same wire and somebody's hit the wrong key.`, s:0, d:{trust:-4,conf:1,health:-8},
          after:`It probably was a slip of the pen. I'd got as far as thinking that word, probably. Jory was looking at me.`,
          why:`Very likely it is. But you can't see inside a wire, and the paper's the only thing that tells you, and it's telling you about a different one. You signed for the last one because it was probably all right.`},
        {t:`Take it, and hang a pump off it tonight so that we'll see for ourselves.`, s:0, d:{trust:-2,conf:1,health:-6},
          after:`A pump weighs a ton. I couldn't look Dov in the eye and tell him that was a test.`,
          why:`You'd find out that it can hold a pump. A real test loads it to a figure, on a machine, and somebody signs to say so. Anything short of that only makes you feel better.`}
      ]},
    { id:`f9s8`, storyQuiet:true, domain:`Business Environment`, task:`B2`, code:`B2.3`, title:`A third off`, q:`It's the last wire till Monday, and he'll take a third off it. What do I tell him?`,
      text:(s,all,G)=>[
        `It wasn't a slip of the pen. We had the man who'd signed it on the phone, with his mouth full. Three, eight, one, six had gone to a quarry in March. He'd never heard of mine.`,
        `The certificate was real. It was for somebody else's wire.`,
        `<span class="said" data-who="Wire seller">"They all sail with paper like that,"</span> the seller said, kindly. <span class="said" data-who="Wire seller">"It's good wire. I'll take a third off."</span> He held his hand out. <span class="said" data-who="Wire seller" data-tone="Low, soft, kindly.">"For the lad."</span>`,
        `They'd rung the last bell. The ramp had started to go up, and I was standing at the wrong end of it.`,
        `<span class="said" data-who="Jory" data-tone="Raised, urgent.">"Tam!"</span> Jory shouted. He was on the pier with both his arms out, and there was a gap.`,
        `It'd very likely have held. Monday noon, and there it was, all shiny, and I only had to shake his hand.`],
      opts:[
        {t:`Yes, so long as he'll write down that he's the one to blame if it ever breaks.`, s:0, d:{trust:-4,conf:0,health:-8},
          after:`He had his pen out. He'd have signed anything. I thought about who'd be reading it, and what for.`,
          why:`You can't sell that on to somebody. If it goes, it goes on your deck, and his name on a piece of paper won't be under it. The rule's yours to keep, whoever sold you the wire.`},
        {t:`No, not without the right paper. If it turns up, he can call me and I'll have it.`, s:1, d:{trust:2,conf:1,health:3},
          after:`He said fair enough, and he put the sleeve back over it. There was a trawler tied up behind me. I saw him look at it.`,
          why:`You've turned it down, and that's right. But he's still got it, and it's still got a certificate on it that belongs to a quarry. The next person might not lie down under the reel. Tell somebody.`},
        {t:`Yes, but we'll just use it on the light pulls, since it's the big ones that break it.`, s:0, d:{trust:-4,conf:1,health:-7},
          after:`And who'd be standing there at midnight, saying which was a light one? I'd have to be. I'd done that.`,
          why:`Once it's on the job it gets used. Somebody'll be short of a wire one night and there it'll be. If it doesn't meet the rule, then it doesn't come aboard for anything.`},
        {t:`No. That isn't its paper, and there'd be somebody under it. I'll report the number.`, s:3, best:true, d:{trust:6,conf:2,health:8},
          after:`<span class="said" data-who="Tamsin" data-tone="Low, level, steady.">"There were six people under the last one,"</span> I said. <span class="said" data-who="Tamsin">"And that one had the right paper."</span> He put his hand away. I don't think he was a bad man. I think he'd never had it said to him out loud. I read the number over the phone to Greer. The ramp was up past my knees by then.`,
          why:`Paper that belongs to something else is a threat to every rule you're meant to be keeping. Say what it breaks, and say what happens if it does: somebody hurt, the job stopped, and nobody ever believing you again. Then turn it down, and tell whoever looks after the rule, because he's got more of it. You can't let yourself off a safety rule for a third off.`}
      ]},
    { id:`f9s9`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.7`, title:`The uncle's ladder`, q:`He knows how badly I want it. What have I got to have settled before I get to the top?`,
      text:(s,all,G)=>[
        `I jumped, with nothing, and I landed on Jory. We'd have had to look at each other, so he got very busy with his glasses.`,
        `That was the last wire on the last boat till Monday.`,
        `The gray boat had gone from the steps. There was only a little oil on the water. I thought, oh, good, he's gone home.`,
        `<span class="said" data-who="Ferry lad">"My uncle's got a new one,"</span> somebody said. It was the lad who does the ropes for the ferry. <span class="said" data-who="Ferry lad">"He's laid up off Uist. He can't afford to use it."</span>`,
        `An hour later I was hanging off the uncle's ladder in the dark.`,
        `Robbie had run us over there, eight miles, in a big sea. It was an old tug with one lamp on. One second I was level with his deck. The next one she'd rolled, and I was in the weed on her bottom.`,
        `<span class="said" data-who="Inês" data-tone="Raised, quick, amused.">"I'm late!"</span> my hood said. It was Inês, on the open channel, telling everybody. <span class="said" data-who="Inês" data-tone="Raised, quick, amused.">"He won't come without his teeth! We've gone back for his teeth!"</span>`,
        `<span class="said" data-who="Tug skipper" data-tone="Raised, hoarse, eager.">"The lad rang me!"</span> somebody shouted from the top. <span class="said" data-who="Tug skipper" data-tone="Raised, hoarse, eager.">"He says you've got till Monday! He says there isn't another one!"</span>`,
        `<span class="said" data-who="Jory">"I'll kill that lad,"</span> Jory said. He was underneath me, hanging off the side of the boat, up to his waist in the sea, holding the bottom of it still. <span class="said" data-who="Jory">"Tam. Before you go up."</span>`],
      opts:[
        {t:`The most I'll pay. Then I've only got to keep my face straight when he says his.`, s:1, d:{trust:1,conf:3,health:2},
          after:`Ninety, I told Jory. And then it dropped, and I thought, and what if he says ninety one?`,
          why:`You need that number, and it's good that you've got it before you go up. But a number's no use if there's nothing behind it. If you don't know what you'd do without him, you'll go past it, a little at a time.`},
        {t:`A really low first offer, so that wherever we end up he'll think that he's won.`, s:0, d:{trust:-3,conf:1,health:-2},
          after:`Forty, I thought. Then I thought about who I'd be asking to come out in the dark with it, after.`,
          why:`It's only a trick for the first minute. You'll be needing this man on Monday. You haven't worked out where you'd stop, and that's the part that looks after you.`},
        {t:`The most I'll pay, and what I'll do on Monday if I go home with nothing at all.`, s:3, best:true, d:{trust:4,conf:5,health:5},
          after:`<span class="said" data-who="Tamsin">"Ninety,"</span> I said. That was what the lenders would stand. <span class="said" data-who="Tamsin">"And if it isn't ninety, there's the yard in Aberdeen. He's shut now till Monday, so it'd be Wednesday before it got here. We'd lose the calm, and Greer might not have it."</span> It was a rotten plan. But I could feel it under my feet, a bit. <span class="said" data-who="Jory">"You'd really go home?"</span> Jory said. <span class="said" data-who="Tamsin">"You watch me,"</span> I said, and the sea came up and I missed a step.`,
          why:`Before you negotiate, know what you'll do if you can't agree. People call it the best alternative to a negotiated agreement, or BATNA. It tells you the worst deal that's still worth having, and then you can say no and mean it.`},
        {t:`Nothing, since he's looking right at me on his ladder and I'll pay what he says.`, s:0, d:{trust:-2,conf:-5,health:-4},
          after:`<span class="said" data-who="Jory">"Then I'm not letting go of this ladder,"</span> Jory said, <span class="said" data-who="Jory">"because you're not going up it."</span>`,
          why:`He does know that you want it. He doesn't know what you'd do without it, and if you don't either, then there isn't any bottom to this. Work it out before you get up there. It only takes a minute.`}
      ]},
    { id:`f9s10`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.6`, title:`Since August`, q:`He wants double what it's worth. What do I say to him?`,
      text:(s,all,G)=>[
        `<span class="said" data-who="Tug skipper">"A hundred and twenty thousand,"</span> the uncle said, and he gave the wire a pat. New, it had cost him sixty.`,
        `It was a tug's towing wire, on a drum the size of a car, and this time the number on the steel was the number on the paper.`,
        `I had a word ready for him. It was one of Lorne's. But she rolled, and the drum went over its wedge. Jory got his back on it, and so did I, and so did the uncle, in his slippers, and there we were, three in a row with our heels against the rail, holding it.`,
        `You lean on it, and it leans on you. I'd got to nine before I knew I was counting out loud.`,
        `<span class="said" data-who="Jory" data-tone="Low, tight, strained.">"Don't,"</span> Jory said.`,
        `<span class="said" data-who="Tug skipper">"It does that,"</span> the uncle said, through his teeth. <span class="said" data-who="Tug skipper">"It's been doing it since August."</span>`,
        `<span class="said" data-who="Jory">"Why haven't you had it fixed?"</span> Jory said.`,
        `<span class="said" data-who="Tug skipper">"With what? I've not been paid since August."</span> He'd sent his crew home. He'd done a long tow for a man, and the man called up every week to say how sorry he was. <span class="said" data-who="Tug skipper" data-tone="Level, dry.">"Lovely fellow. Selby."</span>`,
        `Jory and I looked at each other. We had our faces about a foot apart. It was the first time since Tuesday, and neither of us could let go.`,
        `I could see past him, out over the rail. It was after eight. There was a little light going home to Skarra. That'd be Inês, and an old man with his teeth in, talking. And there was another light, coming along behind it. I blinked. There was only the one.`,
        `She started to roll back. You could feel the weight come off, and then you could feel it think about it.`],
      opts:[
        {t:`What is it that you need, and when by? I can have the money in your bank tonight.`, s:3, best:true, d:{trust:6,conf:4,health:5},
          after:`He didn't say anything till we had the wedge back in. I don't think anybody had asked him. The bank was going to have the boat on Friday, he said. He owed them seventy four. And he'd like to pay his lads what they were owed, and that was six.`,
          why:`A hundred and twenty is what he's asking for. Why he's asking is another thing, and you can only get at that by asking him. He's short of time, and money tonight is worth more to him than a bigger number later. Look for the thing that suits you both.`},
        {t:`Sixty's what it cost you new. I'll go up to ninety, and I can't go any higher.`, s:1, d:{trust:1,conf:2,health:2},
          after:`He said a hundred and ten. I said ninety. He said a hundred and five. We could have kept that up till August.`,
          why:`It's fair, and it's honest. But now you're both only pulling on the one rope. He's told you that he hasn't been paid, and you've gone straight past it. That's where the deal is.`},
        {t:`Sixty or I'm off home, since you can't use it and the bank's after your boat.`, s:0, d:{trust:-7,conf:1,health:-3},
          after:`He looked at me. <span class="said" data-who="Tug skipper">"You sound like the bank,"</span> he said.`,
          why:`He might even take it, because he's desperate. Then on Monday night you'll be hanging a ship off a wire that you squeezed out of somebody. You want him on your side after this.`},
        {t:`A hundred and twenty, then, since I haven't the time to stand here and argue.`, s:0, d:{trust:1,conf:-5,health:-3},
          after:`Jory made a noise. We didn't have a hundred and twenty.`,
          why:`You'd be promising what you don't have, to somebody who's been promised things since August. And you never found out that he'd have been glad of less, so long as it came tonight.`}
      ]},
    { id:`f9s11`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.8`, title:`Gone out`, q:`I've got the pen in my hand, and Inês's light's gone out. What do I do about the deal?`,
      text:(s,all,G)=>[
        `It was Jory who got him down to eighty, and he did it by telling him the truth about everything. He told him what the wire was worth. He told him what we had in the bank. He told him ninety, which was all I had, and I kicked him. You don't tell people your top number.`,
        `<span class="said" data-who="Jory">"So you can say ninety,"</span> Jory said, <span class="said" data-who="Jory">"and she'll have to ask the lenders, and that'll be Tuesday. Or it's eighty, and you've got it tonight."</span>`,
        `<span class="said" data-who="Tug skipper">"Is he always like this?"</span> the uncle said.`,
        `<span class="said" data-who="Tamsin">"It's a medical thing,"</span> I said, and he laughed, and he went to look for a pen.`,
        `At ten to nine we were in his cabin, all holding on to the table. She'd be in by now, I thought. She'd have the kettle on. He'd written it out on one page. I had the pen on the paper.`,
        `<!--sfx:radio-squelch-->`,
        `<span class="said" data-who="Fraser">"Tamsin,"</span> the radio said.`,
        `It was Fraser. He never uses the radio.`,
        `<span class="said" data-who="Fraser" data-tone="Low, quick, level.">"I'm not at work,"</span> Fraser said. <span class="said" data-who="Fraser" data-tone="Low, quick, level.">"I'm outside, with the binoculars. I was watching Inês come over. Her light's gone out."</span>`,
        `<span class="said" data-who="Tamsin">"Has she gone behind something?"</span>`,
        `<span class="said" data-who="Fraser">"There's nothing out there to go behind,"</span> Fraser said.`,
        `She was about four miles off us. The lifeboat was forty minutes away, and it was a man short, because she had him.`,
        `The uncle had his hand flat on the page. He had somebody in Oban who'd have that wire off him tomorrow for a hundred, he said. He wasn't being nasty, he was only telling me.`],
      opts:[
        {t:`I sign it now and send him his money, since it's only going to take a minute.`, s:0, d:{trust:-6,conf:2,health:-8},
          after:`My hand had already started. I'd done the T. Jory took the pen off me.`,
          why:`There's a bank to call, and he'll want to see it go in, so it won't be a minute. She's in the sea, or she might be. There's no wire that's worth it. A life comes before the deal, every time.`},
        {t:`I just go, now, and explain it to him whenever I'm next anywhere near a phone.`, s:1, d:{trust:1,conf:-3,health:4},
          after:`I was halfway down the ladder and I could hear him up there, asking us what he'd said wrong.`,
          why:`You've got the big thing right. But it takes you five seconds to say why, and it costs him a night of thinking he's been let down by somebody else. Tell him, and tell him when he'll hear.`},
        {t:`I call the coastguard first, so they can look for her while we get it signed.`, s:0, d:{trust:-4,conf:1,health:-6},
          after:`<span class="said" data-who="Coastguard">"You're the nearest, love,"</span> the woman in Stornoway said. <span class="said" data-who="Coastguard">"I've got nobody else."</span>`,
          why:`Call them, yes, and do it on the move. You're four miles off and they're forty minutes. If you're the closest, then it's you.`},
        {t:`We go now. I tell him why, and that he'll hear from me about it by six.`, s:3, best:true, d:{trust:6,conf:1,health:7},
          after:`<span class="said" data-who="Tamsin">"My friend's in the water,"</span> I said. <span class="said" data-who="Tamsin">"I want it, and I want it at eighty. You'll hear from me by six."</span> I put the pen down on the page, on the line. <span class="said" data-who="Tug skipper">"Go on, then!"</span> the uncle said. He'd got to the ladder before me, in his slippers, and he was holding the lamp for us.`,
          why:`Go, and be straight with him while you're going. He knows why, he knows when he'll hear, and the price is written down, so there's something to come back to. If you lose the deal then you lose it. Look after somebody's life first, and look after the agreement as well as you can.`}
      ]},
    { id:`f9s12`, storyQuiet:true, domain:`Process`, task:`R5`, code:`R5.10`, title:`One tide`, q:`There's only one tide to get it all over the lip. How do we choose what goes first?`,
      text:(s,all,G)=>[
        `There wasn't a moon. Robbie had the wheel, and I was lying on the front with a lamp, and Jory had hold of my feet, and I'd called the coastguard with my chin.`,
        `<span class="said" data-who="Fraser" data-tone="Low, slow, steady.">"There's a red star,"</span> Fraser said, in my ear, <span class="said" data-who="Fraser" data-tone="Low, slow, steady.">"just come up, over Uist. She was right under it when she went. I'm looking at your light now. Come north. Come north a bit more. That's it. You're under it. You're on her line."</span>`,
        `<span class="said" data-who="Tamsin" data-tone="Level, low.">"How far along?"</span>`,
        `<span class="said" data-who="Fraser">"I can't give you far,"</span> Fraser said. <span class="said" data-who="Fraser">"I can only tell you which side."</span> He had nothing out there but his own two eyes, so there wasn't anything he wasn't allowed to say. <span class="said" data-who="Fraser">"And it's climbing. They don't keep still. I've got you for ten minutes, maybe."</span>`,
        `We went along it slowly, up one side of those swells and down the other. I kept seeing her. It'd be a little foam.`,
        `<span class="said" data-who="Fraser">"Tamsin,"</span> Fraser said. <span class="said" data-who="Fraser" data-tone="Low, tight, level.">"Your light's gone out."</span>`,
        `I looked around at it. It was up on its pole over Robbie's head. It was nice and bright.`,
        `<span class="said" data-who="Fraser">"It's come back on,"</span> Fraser said.`,
        `So something had just gone across in between him and us.`,
        `<!--sfx:engine-stop-->`,
        `Robbie shut the engine off. I hadn't told him to. You could hear the sea slapping on the front of our boat, and then you could hear it slapping on the front of somebody else's. There was a warm smell, diesel. It was about as far off as the other side of a road, and it didn't have a light on, and it didn't have its engine on, and somebody was steering it. I said, who's that? I said it again. It went right by. I never saw anything. There was only a piece where there weren't any stars.`,
        `<span class="said" data-who="Lad" data-tone="Whispered, tight.">"He's listening,"</span> Robbie whispered.`,
        `What was he listening for? I had my mouth open to shout her name, and I shut it. If she'd heard me, then she'd heard an engine stop. She wouldn't have answered that. I wouldn't. I waited till I couldn't smell him any more. I thought, what would I say, that nobody else would?`,
        `<span class="said" data-who="Tamsin" data-tone="Shouted, clear.">"Which one of you is late?"</span> I shouted.`,
        `There was a cough.`,
        `<span class="said" data-who="Inês" data-tone="Hoarse, weak, wry.">"You are,"</span> Inês said. <span class="said" data-who="Inês">"You're late."</span>`,
        `The launch was upside down. There was about as much of it out of the water as you'd get off a kitchen table. She was lying across that with her bad leg hooked over, and she had the lifeboat man by the back of his belt, and he wasn't holding on to anything by then. We couldn't go in close. The sea would have put our boat down on top of them. I went in, with a line around me. It's so cold that you forget what you came for. I got a rope under his arms. He told me he was sorry to be a trouble, and Jory pulled him out. Then I went back for her.`,
        `<span class="said" data-who="Inês" data-tone="Low, slow, shivering.">"He had no lights,"</span> Inês said. She couldn't make her mouth go. <span class="said" data-who="Inês" data-tone="Low, slow, shivering.">"He hit us in the middle. Then he turned round, and he stopped his engine, and he waited. I put my hand on this one's mouth."</span> She'd kept it there for half an hour.`,
        `Fraser was on the slip, in the sea, up to his knees. He'd run all the way down from the headland. He got her out first, and then the old man, and then he got hold of both my hands and started rubbing the blood back into them.`,
        `<span class="said" data-who="Tamsin" data-tone="Low, shaking, cold.">"You've known since the second of October,"</span> I said. <span class="said" data-who="Tamsin" data-tone="Low, shaking, cold.">"There's something on that radar, and it'd clear her. You've known for three weeks."</span>`,
        `<span class="said" data-who="Fraser" data-tone="Low, tight, level.">"I told you there was a form,"</span> Fraser said. <span class="said" data-who="Fraser" data-tone="Low, tight, level.">"I found you the pen."</span>`,
        `<span class="said" data-who="Tamsin" data-tone="Raised, raw.">"She nearly died!"</span>`,
        `<span class="said" data-who="Fraser" data-tone="Low, rough, unsteady.">"I know. I was watching."</span> He still had my hands. <span class="said" data-who="Fraser" data-tone="Low, rough, unsteady.">"I had two of you out there, Tamsin, in the dark, and all I could tell you was which side."</span>`,
        `<span class="said" data-who="Tamsin" data-tone="Shouted, raw.">"You could have guessed!"</span>`,
        `<span class="said" data-who="Fraser" data-tone="Shouted, raw, sudden.">"I guessed once!"</span> I'd never heard him shout. <span class="said" data-who="Fraser" data-tone="Low, rough, shaking.">"At my last place. A man asked me how far, and I wanted to be kind, so I told him. I was two hundred yards out. They never found his boy."</span> He'd stopped rubbing. <span class="said" data-who="Fraser" data-tone="Low, rough, ashamed.">"So now I do the form. She's been three weeks in that kitchen, and I had a form."</span>`,
        `He put my knuckles up against his mouth, to warm them. It's what you do, for cold hands. You don't do it for that long.`,
        `Jory had taken the other two up the slip. There was only us, and the sea going in and out around our knees, and both of us shaking. I could feel him breathing on my fingers.`,
        `<span class="said" data-who="Tamsin" data-tone="Low, shaking, still angry.">"I'm not finished being angry,"</span> I said.`,
        `<span class="said" data-who="Fraser" data-tone="Low, hoarse.">"No,"</span> Fraser said, into my hand. <span class="said" data-who="Fraser" data-tone="Low, hoarse.">"Nor am I."</span>`,
        `He didn't let go, and I didn't make him.`,
        `Kester's boat was back at those steps. It had been washed. He was standing next to it in a dry jacket, and he put his hand out to help me up.`,
        `<span class="said" data-who="Kester" data-tone="Quiet, polite, even.">"You're cold,"</span> Kester said.`,
        `<span class="said" data-who="Tamsin" data-tone="Low, level, cold.">"There's a scrape on your boat,"</span> I said.`,
        `<span class="said" data-who="Kester" data-tone="Quiet, polite, even.">"A log,"</span> Kester said, after a while. He still had his hand out. I went up by myself.`,
        `Inês hadn't seen a face, or a name. The constable had the boat off him there and then, and he put a chain on it. He couldn't have the man, not for a scrape. He'd sent for somebody to come and match the paint, and that'd be Tuesday.`,
        `The lifeboat man wouldn't lie down till he'd told the constable about the bag, all of it, with his teeth going. It was as heavy as an anchor, and Kester wouldn't let anybody else lift it. The constable wrote it down. Inês held the flashlight for him. <span class="said" data-who="Inês">"That bag is the ship's recorder,"</span> Inês said. <span class="said" data-who="Inês">"There's always another. One outside, so it floats. One inside, so it stays. It's in the store, by the captain's door, against the rock. It has the captain's voice in it. I told the inspector in the first week. She can't get to it. And he can't."</span> She switched the flashlight off. <span class="said" data-who="Inês" data-tone="Low, level, cold.">"So he needs her to sink."</span>`,
        `I thought Selby had sent him. I'd have sworn to it. He hadn't. I've checked, and so have the police. Kester did that one by himself. When somebody told Selby about it, in the shop, he went out and sat in his car, and when Fraser drove by an hour later he was still sitting there.`,
        `<!--scene-->`,
        `Una never locks her van. It was at the top of the pier, and it was dry, so at five in the morning Jory and I were sitting in it with the engine off. He was trying to wipe his glasses on his sleeve, and his sleeve was wet.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, low, halting.">"I left one out,"</span> I said. <span class="said" data-who="Tamsin" data-tone="Quiet, low, halting.">"Under the fire. All of it, I said, and I left one out."</span>`,
        `He waited.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, low, halting.">"He called me. Dad. That night, after I'd signed it. It was ten past four. He asked me if I was happy with it."</span>`,
        `<span class="said" data-who="Jory" data-tone="Quiet, low, level.">"What did you say?"</span> Jory said.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, level.">"I said yes."</span>`,
        `He didn't say anything. He went on with his glasses. The windows had all steamed up, and I thought, he'll get out now. I'd have got out.`,
        `He put them on. They were worse. Then he leaned across me and got hold of my seat belt, and he did it up. We weren't going anywhere.`,
        `<span class="said" data-who="Jory" data-tone="Quiet, low, level.">"Was it because it was me?"</span> Jory said.`,
        `I didn't have to ask what. He'd been the last one up that ladder.`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, low, level.">"It was six people,"</span> I said.`,
        `<span class="said" data-who="Jory" data-tone="Quiet, low, level.">"I know it was six people."</span>`,
        `<span class="said" data-who="Tamsin" data-tone="Quiet, low, level.">"I've checked,"</span> I said. <span class="said" data-who="Tamsin" data-tone="Quiet, low, level.">"I keep checking."</span>`,
        `He still had his hand on the buckle.`,
        `<!--scene-->`,
        `The uncle found us at six. He banged on the roof, and I think we both screamed. It was raining, and he had boots on this time.`,
        `<span class="said" data-who="Tug skipper">"I had the radio on,"</span> he said. <span class="said" data-who="Tug skipper">"All night. I heard you get them."</span> He jerked his thumb. His old tug was on the end of the pier with her one lamp lit and that drum on the back. <span class="said" data-who="Tug skipper">"Eighty, you said. I've brought it myself."</span>`,
        `So that was the wire. The barge was coming, behind Lorne. The steel for the wall was on the pier with two welders sitting on it. There'd be one tide on Sunday to get it all over the lip, from about twelve thirty. Monday noon was Greer. And Monday night was flat calm, and Una said we'd not see another one like it.`],
      opts:[
        {t:`Send whatever's ready, since it's all got to end up out there one way or other.`, s:0, d:{trust:-1,conf:-2,health:-4},
          after:`Two boats got to the lip together, with a wire and a wall on them, and there wasn't anywhere to put either.`,
          why:`It looks busy. But the wall gets welded to the barge, and until there's a barge there you've only got a heap of steel going up and down in the sea. Ask what everything else is waiting for.`},
        {t:`Work back from the calm night, write out the order, and hold everybody to it.`, s:1, d:{trust:2,conf:3,health:2},
          after:`It was a good order. It lasted till nine o'clock, when Lorne called to say he'd be late.`,
          why:`Working back from the date is right, and so is having an order. But there's a tug and a sea in this. Something's going to be late. Look at it again each morning, while you can still swap things around.`},
        {t:`Work back from the calm night, barge first. We do the list again every morning.`, s:3, best:true, d:{trust:4,conf:6,health:6},
          after:`The steel was for a wall across that barge, with the winch in front of it and the man behind, so he'd have an inch of steel between him and the wire. You can't build that till you've got a barge. So the barge was first, and then the steel, and then the uncle with his drum.<br><br> At nine Lorne called and said that he'd be an hour late, so we did the list again. The welders went out ahead, and they cut all their plate on the ridge while they were waiting. They had it up by midnight.`,
          why:`The calm night can't move, so you start there and count back. What everything else waits for goes first. The rest you can shuffle, and you should, every morning, because boats are late. Getting a thing from the seller to where it works is your delivery solution, and it needs a plan like anything else.`},
        {t:`Send the wire first, since it's what we had the most trouble getting hold of.`, s:0, d:{trust:0,conf:-2,health:-4},
          after:`The uncle was very pleased. He sat out there on the wrong side of the lip for five hours with nothing to put it on.`,
          why:`It's precious, so it feels like it ought to be first. But nothing's waiting for the wire. Everything's waiting for the barge. Go by what it holds up, and not by what it cost you.`}
      ]}
  ],
  drills: [
    {
      after:`f9s5`,
      task:`R5`,
      title:`The janitor's benches`,
      setup:[
        `A school needs benches. If its own janitor makes them, it takes 40 hours at $30 an hour, and $700 of wood. While he's doing it, the school has to pay $900 for somebody else to do the repairs.`,
        `A joiner will make them for $2,500, and delivery is $150.`
      ],
      fields:[
        {label:`Whole cost of making them, in dollars`, answer:2800, tol:0},
        {label:`Whole cost of buying them, in dollars`, answer:2650, tol:0},
        {label:`What the cheaper way saves, in dollars`, answer:150, tol:0}
      ],
      solution:[
        `Making them: 40 times $30 is $1,200. Add $700 of wood and $900 for the repairs, and it's $2,800.`,
        `Buying them: $2,500 plus $150 is $2,650.`,
        `Buying saves $150. If you'd left the repairs out, making them would have looked $750 cheaper.`
      ]
    },
    {
      after:`f9s6`,
      task:`R5`,
      title:`Where does the ceiling bite?`,
      setup:[
        `A fixed price incentive contract has a target cost of $300,000 and a target fee of $30,000. The ceiling price is $370,000. Overruns are shared 80/20, with the buyer's share first.`,
        `The work ends up costing $340,000.`
      ],
      fields:[
        {label:`Target price, in dollars`, answer:330000, tol:0},
        {label:`Point of total assumption, in dollars`, answer:350000, tol:0},
        {label:`What the buyer pays, in dollars`, answer:362000, tol:0},
        {label:`What the seller has left, in dollars`, answer:22000, tol:0}
      ],
      solution:[
        `The target price is $300,000 plus $30,000, so $330,000.`,
        `The ceiling less the target price is $40,000. Divide by 0.80 and it's $50,000. Add the target cost and it's $350,000.`,
        `The overrun's $40,000. The buyer's share is 80 percent, $32,000, so they pay $330,000 plus $32,000. That's $362,000, and it's under the ceiling.`,
        `The seller was paid $362,000 and spent $340,000, so there's $22,000 left. They'd hoped for $30,000.`
      ]
    }
  ],
  exercise: {
    after:`f9s9`,
    title:`Which bit of buying is that?`,
    intro:`Pick the word that fits.`,
    items:[
      {
        prompt:`"Tell us how you'd build it, and what you'd charge."`,
        choices:[`Request for proposal`,`Request for quotation`,`Request for information`,`Independent estimate`],
        answer:0,
        why:`They want an answer and a price, so it's a proposal.`
      },
      {
        prompt:`"Two hundred chairs, this model, blue, by June 1. How much?"`,
        choices:[`Request for information`,`Request for quotation`,`Bidder conference`,`Request for proposal`],
        answer:1,
        why:`There's nothing left to decide but the money. That's a quotation.`
      },
      {
        prompt:`All the firms who might bid come to one meeting and hear the same answers.`,
        choices:[`Mediation`,`Source selection`,`Bidder conference`,`Contract closure`],
        answer:2,
        why:`It keeps things fair, because nobody gets told more than anybody else.`
      },
      {
        prompt:`Price counts 40 percent, skill 40 and delivery 20, settled before any offer is opened.`,
        choices:[`Statement of work`,`Procurement audit`,`Point of total assumption`,`Source selection criteria`],
        answer:3,
        why:`They're what you'll judge the offers on, with a weight for each.`
      },
      {
        prompt:`"If we can't agree, we'll rent the machine for a year."`,
        choices:[`BATNA`,`A position`,`An award fee`,`A claim`],
        answer:0,
        why:`It's what they'll do if there's no deal. The better it is, the easier it is to walk away.`
      },
      {
        prompt:`The seller says the fence was extra. The buyer says it was in the price.`,
        choices:[`A risk response`,`A claim`,`An interest`,`A change log`],
        answer:1,
        why:`They disagree about whether it was a change. That's a claim, and you start with the contract.`
      },
      {
        prompt:`A neutral person helps both sides find their own answer.`,
        choices:[`Arbitration`,`Litigation`,`Mediation`,`Termination`],
        answer:2,
        why:`A mediator can't decide for them. An arbitrator can.`
      },
      {
        prompt:`One main contract for the rates and the law, and a small order for each piece of work.`,
        choices:[`Firm fixed price`,`Sole source`,`Letter of intent`,`Master agreement`],
        answer:3,
        why:`The small orders can change without opening up the big contract again.`
      }
    ]
  },
  cases: [
    {
      id:`f9c1`,
      title:`Case: the fire doors`,
      text:[
        `A housing association is fitting 60 new fire doors in an apartment building. The law says each type of door must have a test report from an approved laboratory. Residents are living in the building while the work goes on, and a building control officer has to sign it off by the end of the month.`,
        `The supplier has delivered 40 doors at a fixed price of $900 each. When the site lead checks the paperwork, the test report is for a door 54 millimeters thick. The doors on the van are 44 millimeters thick. The supplier says the two are nearly the same, and the last three customers didn't mind.`,
        `Twelve of the doors are already up. The contract says goods that don't meet the specification can be rejected within 14 days, and that disputes go to mediation before anything else.`
      ]
    }
  ],
  quiz: [
    {
      kind:`match`,
      q:`Match each situation to the contract that suits it best.`,
      left:[
        `A hundred desks to a standard drawing, delivered in May`,
        `Early research where nobody can say how much work there is`,
        `A plumber needed today for a leak nobody has traced yet`,
        `Two years of fuel supply, while fuel prices jump about`
      ],
      right:[
        `Cost plus fixed fee`,
        `Fixed price with economic price adjustment`,
        `Firm fixed price`,
        `Time and materials with a ceiling`
      ],
      a:[2,0,3,1],
      why:`Clear work suits a firm fixed price. Research can't be priced, so the buyer pays the costs and a fee. A small, urgent job nobody can describe goes by the hour, with a ceiling. A long supply deal lets the price follow the market.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`The team can build a telemetry test rig in house or buy one. Building costs less, but the team's two rig engineers are also needed on the critical path. What should drive the make or buy decision?`,
      opts:[
        `The in house price, which is lower than the supplier's`,
        `The supplier's record for delivering on time`,
        `The rig engineers' wish to build it themselves`,
        `Each option's total cost, counting the engineers' time`
      ],
      a:3,
      why:`A make or buy analysis compares the options on total cost, not just price, along with capacity, skills, risk, and schedule. Building the rig here would pull two engineers off the critical path, a cost that never shows up in the in house price. The supplier's delivery record matters as one factor, and the engineers' preference counts, but neither one decides it.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`The procurement management plan says two people must score every bid against set criteria. The deadline is close, and the project manager likes one bidder's work from a past project. What should the project manager do?`,
      opts:[
        `Sign with that bidder and score the others later`,
        `Raise the weight for past work, so the scores agree`,
        `Have the two people score all the bids as planned`,
        `Ask the bidder to lower its price before it signs`
      ],
      a:2,
      why:`Carrying out the plan means using it when it's inconvenient. Good past work can count, if the criteria already give it a weight. Changing the weights after the bids are open bends the result.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`An FPIF contract has a target cost of $1,000,000, a target fee of $100,000, a ceiling price of $1,200,000, and a 75/25 share ratio (buyer/seller). What is the point of total assumption?`,
      opts:[`$1,100,000`,`$1,200,000`,`$1,133,333`,`$1,400,000`],
      a:2,
      why:`PTA = (ceiling price minus target price) / buyer's share + target cost = (1,200,000 minus 1,100,000) / 0.75 + 1,000,000 = 133,333 + 1,000,000 = 1,133,333. Dividing by the seller's share gives the 1,400,000 distractor.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`An agile team relies on a design firm. The procurement plan says each design is reviewed at the end of a sprint before the next is ordered. The firm suggests ordering six at once to get a discount. What should the product owner consider first?`,
      opts:[
        `Whether six designs would still be right after the first review`,
        `Whether the discount is bigger than the cost of one sprint`,
        `Whether another firm would match the discount on offer`,
        `Whether the team can store the designs until it needs them`
      ],
      a:0,
      why:`The plan orders one at a time so that each review can change the next. Six at once swaps that for a discount, and some of the six may be wrong. The saving only matters once that's been weighed.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`After a bidder conference, one firm's manager calls the project manager privately with a follow up question about the test conditions. What should the project manager do?`,
      opts:[
        `Answer in writing and send it to every bidder`,
        `Answer on the call, since the question is technical`,
        `Refuse to answer until the contract is awarded`,
        `Tell the caller to wait for the next conference`
      ],
      a:0,
      why:`Every bidder must get the same information. Answer in writing and share the question and the answer with all bidders, which is the reason for a bidder conference in the first place. A private answer gives one firm an edge. Refusing, or making them wait, leaves bids built on guesses about a condition the buyer could have cleared up.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      kind:`multi`,
      choose:2,
      q:`A company wants an outside team to build an app. The features will change as users try it. The buyer worries about cost, and the seller worries about endless changes. Which two terms suit them best?`,
      opts:[
        `A fixed price for the full app, set before any work starts`,
        `Small work orders, each accepted before the next is placed`,
        `One acceptance test for the whole app on the final day`,
        `New features may come in if others of equal size go out`,
        `A penalty each time the buyer asks for a different feature`
      ],
      a:[1,3],
      why:`Small orders limit what the buyer can lose and let both learn. Swapping like for like lets the scope move without the bill growing. A price for the whole app, or a test on the last day, treats changing work as if it were settled.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A company is about to negotiate a lease on a workshop. The owner is asking for more than the company planned. What should the project manager settle before the meeting?`,
      opts:[
        `How to show the owner that the price asked is unfair`,
        `What the company will do if the two sides can't agree`,
        `The lowest offer that the owner might feel able to take`,
        `Which other tenants the owner has turned away this year`
      ],
      a:1,
      why:`That's the BATNA. It tells you which offers are worth taking and when to leave. A low opening figure, or an argument about fairness, is weak if you've got nothing else to turn to.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A vendor builds software for the project in two week sprints under a time and materials contract. What's the best way to evaluate the vendor's performance during the contract?`,
      opts:[
        `Count the hours billed against the hours planned`,
        `Wait for the final release and rate it as a whole`,
        `Ask the vendor for a monthly self assessment`,
        `Review each increment against acceptance criteria`
      ],
      a:3,
      why:`In an agile contract, the working increment is the best evidence. Reviewing each one against its acceptance criteria, along with agreed measures like escaped defects and predictability, shows performance as it happens and lets both sides correct course. Hours billed measure effort, not value. A self assessment isn't independent, and waiting for the final release removes any chance to fix problems.`,
      task:`R5`,
      domain:`Process`,
      approach:`agile`
    },
    {
      q:`A supplier has fitted 30 heat pumps on time and to the specification. They were bought to cut the building's energy use by a quarter, and three months later it's down by 5 percent. What should the project manager do first?`,
      opts:[
        `Hold back the supplier's final payment until use falls`,
        `Compare the result with the purpose, and find what's missing`,
        `Record the contract as met, and close it with no comment`,
        `Order more heat pumps, since the first 30 have helped`
      ],
      a:1,
      why:`The supplier met the agreement, but the purchase hasn't met its objective. Find out why before spending more. Holding back money that's owed punishes somebody who did what was asked, and closing without comment hides the gap.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`Talks on a supplier's claim have stalled. Both sides want a neutral person to help them reach their own agreement, without anyone imposing a decision. What should they use?`,
      opts:[`Binding arbitration`,`Litigation in court`,`Contract termination`,`Nonbinding mediation`],
      a:3,
      why:`A mediator facilitates the parties' own agreement and can't impose one. An arbitrator decides. Litigation and termination are further up the ladder, and far more expensive.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`New X-ray machines will reach a clinic on June 3. The room's floor will be ready on June 20, and staff training is booked for August. The supplier is on schedule. What should the project manager do?`,
      opts:[
        `Accept delivery on June 3, since the contract date is met`,
        `Reject the machines, since the clinic can't use them yet`,
        `Work out one plan for the room, the delivery and the training`,
        `Ask the supplier to store them until the training is done`
      ],
      a:2,
      why:`The machines only help once they're in a finished room with trained people. Treat it as one delivery, and line the dates up with the supplier. Storing them until August fixes one date and leaves the clinic waiting.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`A supplier's contract is ending. Its parts were good, but it delivered late three times and fixed each problem quickly. What should the project manager do with this before closing the contract?`,
      opts:[
        `Leave it out, since the parts met their requirements`,
        `Mention it to the next project's manager informally`,
        `Keep it in the team's own notes, since it's sensitive`,
        `Record a performance evaluation for the buyer's files`
      ],
      a:3,
      why:`At procurement closure, document the seller's performance, good and bad, against the contract's measures, and put it in the organization's records so future buyers can use it in source selection. An informal word reaches one person, private notes reach nobody, and leaving it out because the parts were good loses the delivery record.`,
      task:`R5`,
      domain:`Process`,
      approach:`hybrid`
    },
    {
      q:`Only one firm makes the control valve that a plant's safety system needs. The company's rules ask for three bids on anything over $20,000, and the valve costs $45,000. What should the project manager do?`,
      opts:[
        `Get two more bids for some other valve, so that the file has three`,
        `Order the valve today, since nobody else could have bid for it`,
        `Redesign the safety system around a valve that several firms make`,
        `Write down why there's only one source, and have that approved`
      ],
      a:3,
      why:`Single source is allowed when there's a real reason, and somebody has to write the reason down and agree to it. Two bids for a valve that won't fit are only there to fill the file. Ordering it today gets the right valve and breaks the rule.`,
      task:`R5`,
      domain:`Process`,
      approach:`predictive`
    },
    {
      q:`In a negotiation with a key supplier, the company's CEO joins by phone and contradicts the project manager's offer in front of the supplier. What should the project manager do?`,
      opts:[
        `Correct the CEO on the call, so the supplier hears that the original offer still stands`,
        `Accept the CEO's position and continue on the CEO's terms`,
        `Call a short recess, then resolve it with the CEO privately before returning`,
        `End the meeting and reschedule it for another month`
      ],
      a:2,
      why:`Take your own side's conflict out of the room. Approach the person directly and in private, settle who has authority, and return with one voice.`,
      task:`P2`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      kind:`multi`,
      choose:2,
      q:`A retired architect, a friend of the sponsor, offers to help a project for free. Nobody has said what she'll do or for how long. Which two steps best keep everybody's expectations in line?`,
      opts:[
        `Leave it informal, so that she doesn't feel managed`,
        `Agree in writing what she'll do, and what she won't`,
        `Ask the sponsor to deal with her whenever a question comes up`,
        `Give her the same contract that the paid architects signed`,
        `Go over what's been agreed with her at regular points`
      ],
      a:[1,4],
      why:`Goodwill still needs a clear, short agreement, and one that's looked at again as the project changes. A full commercial contract doesn't fit a gift of time, and leaving it vague is how friends fall out.`,
      task:`P5`,
      domain:`People`,
      approach:`hybrid`
    },
    {
      q:`An agile team says a testing rig isn't safe to use. The product owner wants a release this sprint and has ranked the rig's repair tenth. What should the project manager do?`,
      opts:[
        `Get the team and product owner to put the repair first`,
        `Let the ranking stand, since the product owner decides it`,
        `Have the team work around the rig until the release is out`,
        `Ask for volunteers who don't mind using the rig as it is`
      ],
      a:0,
      why:`The product owner orders the backlog, but nobody should be asked to use unsafe equipment for a date. Bring the team's concern to the product owner so that the safety work leads. Volunteers don't make the rig safe.`,
      task:`P2`,
      domain:`People`,
      approach:`agile`
    },
    {
      case:`f9c1`,
      q:`In the fire doors case, what should the project manager do first?`,
      opts:[
        `Stop fitting the doors, and check which ones the report covers`,
        `Carry on, and ask the lab for a new report in the meantime`,
        `Ask the supplier for a letter saying that the doors are safe`,
        `Fit the other 28 doors, then report all 40 of them together`
      ],
      a:0,
      why:`The report is for a different door, so none of these is shown to meet the rule. Stop adding to the problem and find its size. The supplier can't stand in for the lab, and fitting more puts more residents behind doors nobody has proved.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      case:`f9c1`,
      q:`In the fire doors case, the supplier offers a refund of $200 a door if the association keeps them. What should decide the answer?`,
      opts:[
        `Whether $8,000 would cover the cost of a new test`,
        `What could follow from using doors that break the rule`,
        `Whether the last three customers have had any trouble`,
        `How many days are left before the officer's inspection`
      ],
      a:1,
      why:`The rule isn't the association's to sell. If the doors fail in a fire, residents could be hurt, and the building could be closed or fined. A refund, a quiet record elsewhere or a tight date doesn't change any of that.`,
      task:`B2`,
      domain:`Business Environment`,
      approach:`predictive`
    },
    {
      case:`f9c1`,
      q:`In the fire doors case, residents ask the site lead whether the 12 doors already fitted are safe. What should they be told?`,
      opts:[
        `That the doors are nearly the same as the ones tested`,
        `That questions about the doors go to the supplier`,
        `That the proof doesn't match, and what's being done now`,
        `That an answer will come once the officer has visited`
      ],
      a:2,
      why:`They live behind those doors, so they're owed the truth now: what's known, what isn't, what protects them meanwhile and when they'll hear more. "Nearly the same" repeats the supplier's line, and silence until the inspection leaves them with the risk.`,
      task:`P4`,
      domain:`People`,
      approach:`hybrid`
    }
  ],
  closing:(s,all,G)=>[
        `Jory handed his in on Monday at six in the morning, on the pier, before the boats went.`,
        `The police had asked for the insurer's file, the gray one, the one that's on me. They'd asked on Friday, and his boss in London had told him to lose it. He gave the constable every page. He gave him all his own notes, as well, and he'd numbered them.`,
        `She called at nine. We were out on the ship by then, so he had to do it in front of everybody. <span class="said" data-who="Jory">"Yes,"</span> he said. <span class="said" data-who="Jory" data-tone="Level, plain, steady.">"Yes, I did."</span> He listened for a while. He looked down at himself. <span class="said" data-who="Jory">"No, that's mine,"</span> Jory said. <span class="said" data-who="Jory">"I'd like to keep the coat."</span>`,
        `He put the phone away. He'd been good at it.`,
        `<span class="said" data-who="Jory">"Well,"</span> he said, to nobody. He went and got hold of the other end of what Peg was carrying.`,
        `Una was there. She'd come out on the six o'clock boat, and she hadn't said why. She'd sat down on the hatch cover in her oilskin, by the ropes, and she hadn't said a word all morning. From there you can see around the back. You can see that barge, with the tape on it. The crew all went around her, the same as they went around the slate.`,
        `At ten to twelve Greer read it standing up.`,
        `It was a different job. There was a new barge, and a wall on it, an inch thick, with the winch in front and a man's place behind. There was a brake that nobody has to hold. You let go of it, and it's on. There was a wire with the right number. Six feet of it had been cut off the end, and the barge man had pulled it till it broke, with Dov standing there, and it broke where the paper said it would. The one with the square of carpet had called me up, and he couldn't speak. So a stranger from Peterhead had gone over every bit of it with a hammer. He'd come out behind Lorne, he'd been sick the whole way, and he didn't like any of us, and he'd signed it. He'd be looking at those welds again, he said, before anybody pulled. Three of Dov's slates had gone down to the bottom rope. We were keeping the other one.`,
        `They'd asked Selby about that night on the hull. His lawyer said he'd been talking about the weather.`,
        `Greer got to the end, and turned it over.`,
        `<span class="said" data-who="Tamsin">"There's nothing on the back,"</span> I said.`,
        `<span class="said" data-who="Greer">"I know,"</span> Greer said. <span class="said" data-who="Greer">"I look, though."</span> There was a pen. <span class="said" data-who="Greer">"She can't be out here for another storm. That's the reason, and there isn't a second one. I don't know if this is soon. I know it's Monday."</span>`,
        `Greer signed it. Nobody cheered.`,
        `And Una got up. She put something down on the hatch, where she'd been sitting, right by the middle rope, and she took her hand away.`,
        `It was a key, on a piece of orange string. It was for the chain. You could go in and out of that harbor all night, if you had that.`,
        `I looked at it. I couldn't look at her. She wasn't looking at me, though. She was reading his slate. STAND HER UP.`,
        `<span class="said" data-who="Una" data-tone="Quiet, level, slow.">"He'd started the job,"</span> Una said.`],
  episode:{src:`audio/full-ch09.mp3`, len:`length to come`},
  next:`Upright`
});
