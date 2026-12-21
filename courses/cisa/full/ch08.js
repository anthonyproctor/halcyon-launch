// Chapter 8, "Correspondent." Exception Noted, rebuilt (bible v2, 2026-12-20): Nico Vaughn narrates, first person, past tense.
// Replaces the old Henry Ashby chapter 8, "Night Shift" (git keeps it). Written 2026-12-21.
// Exam sources, CARRIED from the old chapter 8 and chapter 10 headers with the lesson sections they back (read 2026-10-16, not
//   re-read today; the exam checker re-verifies):
// ISACA Certification Exam Candidate Guide, version 1.26 (2026), Appendix A, CISA Examination Content Outline (effective August
//   2024): topics 1B4 audit data analytics (and the outline's audit algorithms and automation wording); 2A1 laws, regulations, and
//   industry standards; 2A5 enterprise risk management; 4A4 system interfaces; 4A5 shadow IT and end user computing; 4A6 systems
//   availability and capacity management; 4A7 problem and incident management; 4A9 operational log management; 4A10 IT service
//   level management; 5A5 data loss prevention:
//   https://www.isaca.org/-/media/files/isacadp/project/isaca/certification/exam-candidate-guides/2026/exam-candidate-guide.pdf
//   https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline
// NIST SP 800-92, Guide to Computer Security Log Management (retention against preservation of logs that matter to an
//   investigation; convert logged times to one time zone; keep clocks synchronized):
//   https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-92.pdf
// ITIL practices (incident, problem, capacity, service level management): https://en.wikipedia.org/wiki/ITIL ; incident management
//   and root cause analysis: https://en.wikipedia.org/wiki/Incident_management ; shadow IT: https://en.wikipedia.org/wiki/Shadow_IT ;
//   end user computing: https://en.wikipedia.org/wiki/End-user_computing ; capacity management:
//   https://en.wikipedia.org/wiki/Capacity_management ; service level agreement: https://en.wikipedia.org/wiki/Service-level_agreement
// Data loss prevention (data in motion, at rest, in use; relies on classification; monitor and block modes):
//   https://en.wikipedia.org/wiki/Data_loss_prevention_software
// Correspondent banking due diligence (US anti money laundering rules require due diligence on correspondent accounts kept for
//   foreign financial institutions, and for some foreign banks the identity of owners), 31 CFR 1010.610:
//   https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-F/section-1010.610
// ISO 20022 payment messages (pacs.008 customer credit transfer; pacs.009 COV, the cover payment between banks that carries the
//   underlying customer transfer's details): https://en.wikipedia.org/wiki/ISO_20022 . Bible: Fedwire moved to ISO 20022 in July
//   2025 and Swift's cross border coexistence ended November 2025 (read by the bible 2026-12-20; neither date is on the page).
// Places (bible, read 2026-12-20): the southbound 2 runs Fulton Street, Wall Street, the Clark Street Tunnel, Clark Street; Clark
//   Street is about 80 feet deep, its only exit is three elevators to the ground floor of the old Hotel St. George, plus a narrow
//   emergency stair between elevators 1 and 2: https://en.wikipedia.org/wiki/Clark_Street_station ; Clark Street ends at the
//   Brooklyn Heights Promenade: https://en.wikipedia.org/wiki/Brooklyn_Heights_Promenade ; 33 Liberty Street, the New York Fed,
//   seen only from outside, its gold vault about 80 feet below the street on bedrock:
//   https://en.wikipedia.org/wiki/Federal_Reserve_Bank_of_New_York_Building
// Lesson sections moved whole (bible v2, Lessons table): "Where two systems meet", "The spreadsheet in the drawer", "Enough room, and
//   promises about it", "Tests that run inside the system" and "When the machine decides" from old chapter 8; "Leaks" from old
//   chapter 10. Teaching prose word for word; one persona line added ("Memo eight, Vaughn." opens the first section, as in ch4 to ch7).
// Quiz (18, word for word; zero-based index in the old chapter's quiz): old chapter 8 idx 4, 5 (4A4), 6, 7 (4A5), 8, 9 (4A6),
//   12 (4A9), 14 (4A10), 16 to 19 (1B4, the closing two sections); old chapter 10 idx 13, 14 (5A5, "Leaks") and 18 (2B2, review of
//   chapter 4); old chapter 11 idx 14, 15 (2A5) and 17 (4A1, data in transit, taught in chapter 7; its why now ends "Review of
//   chapter 7." per the exam check). Old ch8 idx 0 to 3 went to
//   chapter 7, idx 10, 11, 13 to chapters 1 and 3, idx 15 to chapter 6. Old ch11 idx 0 stays reserved for chapter 11, and old
//   ch7 idx 8 and 15 for chapter 10.
// Drill: new, "One night's flows" (bible: old chapter 8's time formulas). Exercise: old chapter 8's "What kind of ticket?"; intro
//   reskinned to Harper; item 5 reworded from Meridian's old tickets to the bank desk's eleven.
// Dates computed 2026-12-21: Wednesday, March 24, 2027; Thursday, March 4 and Friday, March 5, 2027; Thursday, March 25 (the
//   proffer, 10 AM Mountain, chapter 7). US daylight time began Sunday, March 14, so today New York is UTC minus 4 and Denver UTC
//   minus 6; on March 4 and 5 both were on standard time, Eastern UTC minus 5 and Mountain UTC minus 7.
// Figures (drill and scenes): first payment to Calypso accepted 01:11:50 UTC March 5 (8:11 PM Eastern, March 4); last 10:41:50
//   UTC (5:41 AM Eastern, 3:41 AM Mountain); 9 h 30 m = 9.5 hours. Harper's examiner login signed out 10:41:55 UTC (chapter 1,
//   page 388): 5 seconds. 1,016 payments, 961 between $9,000 and $9,999: 961 / 1,016 = 0.9459, 94.6 percent. Covers 1,013 (three
//   payments with none). Bank summary 212 payments, raw 1,016: 804 never reviewed. Room $129 on a card with $147 ($600 less $389
//   less $64, chapters 6 and 7), $18 left. Screening 3.2 times licensed volume on March 4, alerts held to 9:00 AM.
// Story facts set here: Clare offered a paid room and he refused; her number on a cup sleeve ("It isn't a favor."); Water Street
//   room; slept sitting up in the jacket; Harper's notebook line "Gold sleeps under thirty three"; Lou's 6:00 AM text; 33 Liberty
//   from outside; Leah Soto at Fulton Street 8:15 (Wardell payments operations, eleven tickets closed no fault found, her boss's
//   boss signed a risk acceptance in 2024, the exception queue for risk accepted customers purges at quarter close March 31,
//   envelope of eleven pages printed from her own workbook CALYPSO_NIGHTS on her laptop, DLP reads email only); she rides one
//   stop and gets off at Wall Street; the man from his stairs on the train, watching her first; the photos go to Nkechi at Wall
//   Street (best path); train held in the Clark Street Tunnel; Calypso's account at Wardell ends 33; Clark Street passage, the
//   man shot twice by a man in a gray quarter zip (Ivo, unnamed on the page); "Keep running, Mr. Vaughn. He likes you."; "She
//   never even liked you."; emergency stair; Nico gave the station agent his name; Ivo walked past on the Promenade; Clare on the
//   bench with two teas, asks "Did she leave anything with you?" and he says nothing; Wardell's due diligence file names Elias
//   Varga, Zug, as 100 percent owner (from that file only; the 1994 photocopy shows nothing new, per the reveal levels); he walked
//   away from the body without waiting for police and let Clare hide his cuff from a patrol officer; Sienna's passport scanned in
//   Malta mid morning New York time; he won't make the Thursday 10 AM proffer, and the NYPD will have his name off the booth clerk.
// Story level only (bible, Content approach): no method for building, moving or hiding payments; the volume, the missing covers and
//   the screening backlog are findings, never a how.
(((window.HALCYON_DATA=window.HALCYON_DATA||{}).cisa=window.HALCYON_DATA.cisa||{}).full=window.HALCYON_DATA.cisa.full||[]).push({
  num: 8, part: `Part Three: Correspondent`, title: `Correspondent`, weeks: `Wednesday, March 24`,
  tasks: [`2A1`,`2A5`,`4A4`,`4A5`,`4A6`,`4A7`,`4A9`,`4A10`,`5A5`],
  cast: [],
  opening: [
    `I didn't ask her what the Annex was. I didn't have room left in me to ask anybody anything.`,
    `She looked at the way I was standing before she looked at my face. <span class="said" data-who="Clare">"I'm not police,"</span> she said. <span class="said" data-who="Clare">"I'm not here to stop you doing whatever you came to do. I'd like to know where you're sleeping."</span>`,
    `<span class="said" data-who="Nico">"Why?"</span> I said.`,
    `<span class="said" data-who="Clare">"So that somebody does. There's a room by the river. It's paid for."</span>`,
    `<span class="said" data-who="Nico">"By who?"</span>`,
    `<span class="said" data-who="Clare">"By us,"</span> Clare said.`,
    `<span class="said" data-who="Nico">"Then no,"</span> I said. I'd made one rule at seventeen, the week my mother lost the Red Mountain job. Nobody buys me. I'd just let Conrad's plane carry me halfway across the country, so the rule was lying in pieces on his apron. I held on to the pieces anyway.`,
    `She didn't argue. She wrote a number on the sleeve of her cup, slid the sleeve off, and held it out. <span class="said" data-who="Clare">"It's a number,"</span> she said. <span class="said" data-who="Clare">"It isn't a favor."</span>`,
    `I put the sleeve in my jacket, behind the notebook, and walked out past her into the cold. She didn't follow me. I looked at the cab rank, and again on the turnpike, and once more going under the river. Nobody I could see. That isn't the same as nobody.`,
    `The driver had the radio on low in a language I didn't know, and he didn't talk, and I loved him for it.`,
    `The room I paid for myself was on Water Street. A hundred and twenty nine dollars for a bed and a window onto an air shaft. My card had a hundred and forty seven on it. I noticed. I always notice.`,
    `In the bathroom mirror the Tahoe had left its own shape on me, under the right arm, a dark square going green at the edges. I looked at it like a photograph of somebody else. Then I ate a bag of pretzels from the machine in the hall, because I couldn't remember eating. I couldn't taste them either.`,
    `Somewhere after two I caught myself writing her a text in my head about the pretzels. Hotel dinner, a dollar seventy five, worth every cent. I got as far as her name.`,
    `I couldn't lie flat. I slept sitting up against the headboard in the jacket, because her notebook was in it, sealed in my own handwriting. A dead woman's evidence, out of a death in Denver, in a hotel in New York, in my pocket. Every hour it stayed there was an hour somebody with a badge would ask me about. I knew that at midnight. I knew it at three. I kept my hand on it.`,
    `At five I read her pages off the prepaid. The photographs, not the book. Her trail code, which I still read faster than English. A page about L.: <b>Wardell. Payments ops. Brave about the wrong things.</b> And one line on its own, circled twice: <b>Gold sleeps under thirty three.</b>`,
    `I didn't get it. She'd written it for somebody who'd stand somewhere and see it.`,
    `At six the prepaid buzzed on the blanket.`,
    `<prop type="text" from="Lou" time="6:00 AM">No tox, no drink. Still Friday.</prop>`,
    `Four in the morning, his time. No blood test, so as far as anyone who mattered could prove, there'd been no drink. Whatever had been in that glass was leaving me by the hour. By Friday it'd be gone, and the hand would still be mine. Lou hadn't written that part. Lou never writes the second half of anything. A man who wakes up next to a glass nobody tested is a man who drank it.`,
    `I walked to Fulton Street the long way, up Liberty, because her line wouldn't leave me alone. Thirty three Liberty Street is the Federal Reserve, a stone fortress with two cops at the door holding rifles the way you'd hold a baby. On the corner a guide was telling a tour group the gold sat eighty feet down, on the bedrock. Thirty three. Gold. I stood there like a tourist and didn't get it.`,
    `A cab went by with a plate that started with a 9. My hand went for my pocket to tell her. Five dollars.`,
    `I took my hand out of my pocket. It was 8:10. Her meeting was at 8:15.`
  ],
  lesson: {
    title: `Harper's Memos: the night shift`,
    after: `f8s2`, // Full: the memos play on the platform, after the envelope and before the train (exam check A1)
    storyAt: 2, // Story: no memo beat paragraphs; Harper's two lines play inline in f8s2's and f8s3's best paths
    sections: [
      {h:`Where two systems meet`, body:[`Memo eight, Vaughn. An interface is where one system hands data to another: a file dropped in a folder at night, a message on a queue, one program calling another. Most of the trouble I've seen in payments lives there, because each side assumes the other side is checking.`,`So each interface should be written down: what goes across, how often, in what format, who owns each end, and what happens when something goes wrong. Then the controls. Control totals travel with each file, a record count and an amount, and get checked on arrival, so nothing is lost or added on the way. Sequence numbers make a missing file or a duplicate stand out. And a limit on each file is no limit on the night. Where value matters, the receiver limits the total as well, or volume walks in a piece at a time. Rejected records go to a queue somebody owns, and they're fixed and resubmitted, not quietly dropped. Data in transit is encrypted, over connections where each end proves who it is. And now and again somebody reconciles the whole chain, from the first system to the last.`,`Keep an inventory of interfaces as you would of assets, and look for the ones that aren't on it. A feed somebody set up for a project and never switched off. A copy of every file going to a vendor because it was convenient in 2019. An undocumented interface is data leaving by a door nobody's watching, and nobody's counting what goes out.`,`Here's a system interface going wrong, and how you'd catch it. The card platform sends the ledger a file every night, and the ledger loads whatever arrives. One night the transfer drops partway, and the ledger loads the first nine thousand rows of a file that should have held twelve thousand. It looks like a quiet day. The control that was missing is validation on arrival: check the header and trailer, the layout, the record count and the control total before a single row goes in, and reject the whole file if any of them is off. Then the other half. Say a message queue hands the ledger the same payment again after the ledger restarts before it confirms the first one, and the ledger posts both. Each file and message needs a unique ID, and the receiver should refuse one it has already processed. File transfers, message queues, middleware, point to point links, and APIs: each one owes you the same three answers. Did all of it arrive? Did it arrive once? Is it what was sent?`,`The common error is testing from the sending side. A sender's report that twelve thousand rows went out says nothing about what came in, so reconcile from the receiving end back. The other error is trusting an API because it's new. It's an interface like any file drop, with its own soft spot: the key one system uses to call another. That key is a password for a program. It belongs in a secrets vault, not written into the code where every developer can read it. It's changed on a schedule, and on the day anyone who knew it leaves, and each calling system has its own, so the log can say which one called. The variation is a trading partner. With electronic data interchange, EDI, the same controls hold, plus a written agreement on what each side checks, what format it sends, and who fixes a bad file.`], terms:[[`System interface`,`A point where data passes from one system to another, by file, message, or direct call.`],[`Interface control totals`,`Record counts and amounts sent with the data and checked on arrival to show it came across complete and unchanged.`],[`Interface inventory`,`The list of interfaces with their owners, data, frequency, and controls.`]], exam:`Interface controls show data passed completely and accurately between systems: record counts, control totals, sequence checks, error handling with resubmission, and periodic reconciliation. An undocumented interface carrying sensitive data is a risk to integrity and confidentiality. Validate each file before loading it, reject duplicates by ID, and keep API keys out of program code.`},
      {h:`The spreadsheet in the drawer`, body:[`Shadow IT is any system a department runs without IT knowing about it or approving it: a cloud service bought on a company card, a database somebody built on a weekend, a sharing site full of customer files. End user computing is its quieter cousin, the spreadsheets, macros, and little databases people build to get their own work done. I've no quarrel with any of it in principle. People build these things because the official systems don't do what they need.`,`The trouble is what happens next. The spreadsheet starts carrying a control. Then it's carrying money. And it's still a spreadsheet: no real access control, no record of who changed what, no testing, no backup but luck, and one person who understands it. When that person leaves, nobody does.`,`What the company should have is an inventory of the ones that matter, rated by what would happen if each one were wrong, with controls in proportion. For a spreadsheet behind a key control that means locked cells, access only for the people who need it, versions kept, changes tested and approved, inputs checked, a backup, and a second person who knows how it works. For cloud services, a rule about who may buy them, a review before anyone puts company data in one, and some way of finding the ones nobody mentioned.`,`When you audit, ask the people who do the work what they actually use, and compare it with what IT thinks they use. And whenever a sign off is a name typed into a cell, remember that anyone who can open the file can type.`], terms:[[`Shadow IT`,`Technology used or bought by a business unit without IT's knowledge or approval.`],[`End user computing (EUC)`,`Applications built and run by users themselves, such as spreadsheets, macros, and desktop databases.`],[`EUC inventory`,`A risk rated list of the user built tools that support important processes, so controls can be applied in proportion.`]], exam:`The main risk of end user computing is that important data and controls sit outside IT's general controls: access, change and version control, testing, and backup. The first step in managing it is a risk rated inventory.`},
      {h:`Enough room, and promises about it`, body:[`Availability is whether a system is there when the business needs it. Capacity is whether it has room to do the work: processing power, memory, storage, network bandwidth, and licenses, which people forget are capacity too. Capacity management watches how much of each is used, follows the trend, sets thresholds that warn well before the limit, and plans from the business's own forecasts, so the company buys what it needs before it runs out. A system run at its limit every night doesn't usually break. It starts quietly doing less: queuing, delaying, dropping things.`,`When the work goes to a vendor, the promises go into a service level agreement. A good one says what's measured, how, by whom, how often it's reported, and what happens when a target's missed, which usually means service credits, money off the bill. The targets come from what the business needs, not from what the vendor finds easy, so service level management starts there: levels defined and agreed with the business, then measured, reported and reviewed. Inside IT, operational level agreements between teams hold the promise up. An SLA the business relies on is only as good as the internal agreements behind it with the teams that do the work.`,`Then read the definitions, because that's where the cleverness hides. A cutoff with no time zone isn't a cutoff. Two parties can each be on time by their own clock and late by the other's. If resolved means the vendor closed the ticket, a vendor can resolve anything in four minutes. If availability is measured by the vendor's own tool, from the vendor's side, it measures what the vendor chooses to see. The customer should get the data underneath, measure something itself now and then, and review the reports with somebody who'll ask questions. A report that's hit every target for three years is describing either an excellent vendor or a soft measure. Find out which.`], terms:[[`Capacity management`,`Monitoring use of IT resources, forecasting demand from business plans, and planning so resources stay sufficient.`],[`Service level agreement (SLA)`,`An agreement between a provider and its customer on measurable service targets, how they're measured and reported, and remedies.`],[`Operational level agreement (OLA)`,`An internal agreement between teams that supports the service levels promised to the customer.`]], exam:`Capacity planning uses utilization trends and business forecasts to anticipate needs. Service levels should be defined from business requirements and measured with data the customer can verify. A provider's self reported results alone are weak evidence.`},
      {h:`Tests that run inside the system`, body:[`Most of the analytics I've shown you happen after the fact. You take the data out and look at it. Some audit techniques live inside the system instead, and the exam wants them by name.`,`An integrated test facility sets up a dummy entity in live production, a branch or a merchant that doesn't exist, and runs test transactions through it alongside the real ones. Then you compare what came out with what should have. It tests the real programs as they actually run. The danger is the dummy's numbers ending up in real totals, so every test entry is marked and reversed out under control.`,`Parallel simulation goes the other way round. You get a program of your own that does what the application is meant to do, run real production data through it, and compare your answers with the system's. Real data, your program. Test data is the reverse: your transactions, their program.`,`The rest watch transactions as they pass. An embedded audit module sits in the application and writes every transaction that meets your criteria to a file of its own. The older books call it SCARF, the systems control audit review file. A snapshot takes a picture of a transaction at chosen points in its processing, so you can follow it step by step. Audit hooks flag chosen transactions so somebody looks at once. That's continuous auditing. It has to be built in with the owner's agreement, protected from change, and tested like any other control.`], terms:[[`Integrated test facility (ITF)`,`A dummy entity set up in live production so the auditor's test transactions run through the real programs alongside live ones.`],[`Parallel simulation`,`Reprocessing real production data with the auditor's own program and comparing the results with the system's output.`],[`Embedded audit module (SCARF)`,`Code in an application that writes transactions meeting the auditor's criteria to an audit file as they're processed.`],[`Snapshot`,`A technique that records a transaction's state at chosen points as it moves through processing.`],[`Audit hook`,`A flag built into an application that alerts the auditor when a chosen transaction passes.`]], exam:`An integrated test facility runs test data through a dummy entity in live production, and its entries must be reversed out of live results. Parallel simulation runs real data through the auditor's own program. Test data runs the auditor's transactions through the real program. Embedded audit modules, snapshots, and audit hooks support continuous auditing.`},
      {h:`When the machine decides`, body:[`More and more of what a clerk used to decide, a program decides now. A rule approves any payment under a threshold. A model scores a customer, or picks which alerts a person ever sees. These are automated decision systems. When the program learned its rules from past data instead of having them written down, people call it AI. Audit it like any system. Then ask more.`,`Who owns it? Somebody in the business has to answer for what it decides, and it can't be the vendor. What did it learn from, and is that data complete, accurate, and fair to the people it judges? A model trained on last year's mistakes repeats them faster. Is each new version tested and approved before it goes live, like any change? Is every decision logged with its inputs and the version that made it, so it can be explained and challenged? Does anybody watch its results for drift and bias? Can a person override it? A model nobody can explain, retrained by nobody in particular, is a control you can't test.`,`Now turn it round. You'll use analytics and AI yourself, and you should. An audit algorithm can read every record where you'd have sampled thirty. But a tool isn't an auditor. Know what it does. Test it on data where you already know the answers. Keep what it produced in the workpapers like any other evidence. What it flags is a lead, not a finding. And mind where the client's data goes, because a public AI service is somebody else's computer. The conclusion is still yours to sign. "The tool said so" isn't evidence.`], terms:[[`Automated decision system`,`A system that makes or recommends decisions without a person deciding each one, by fixed rules or by a model trained on data.`],[`Model governance`,`Ownership, change control, monitoring, and documentation of the models that make or support decisions.`],[`Audit algorithm`,`An automated routine the auditor uses to test data, such as a full population analysis or an AI based anomaly search.`],[`Model drift`,`A fall in a model's accuracy as real conditions move away from the data it learned from.`]], exam:`Automated decision systems and AI models need a business owner, tested and approved changes, checked training data, logged and explainable decisions, monitoring for drift and bias, and a way for people to override them. When auditors use analytics or AI, they validate the tool, keep its output as evidence, follow up what it flags, and stay responsible for the conclusion.`},
      {h:`Leaks`, body:[`Data loss prevention is software that looks for sensitive data going where it shouldn't. It works in three places: in motion, on the network and in email; at rest, by scanning wherever data is stored; and in use, on the machine itself, where somebody's copying to a stick or printing. It finds what it's told to look for, card numbers and account numbers and documents carrying a label.`,`Which is why it's only ever as good as the classification behind it. If the company labeled its most sensitive data as ordinary, the tool will wave it through with a smile. It only sees the channels it's been put on, too. A nightly feed that goes round it might as well be on the moon.`,`A new tool runs in monitor mode for a while, raising alerts without blocking anything, so somebody can tune out the false alarms. Then it's switched to block. Monitor mode that never ended, with alerts nobody reads, is a diary.`], terms:[[`Data loss prevention (DLP)`,`Tools and rules that detect and stop unauthorized movement or disclosure of sensitive data.`],[`Data in motion, at rest, in use`,`Data crossing networks, stored on media, and being handled on endpoints: the three places DLP works.`],[`Monitor and block modes`,`Alerting only, used while rules are tuned, versus actively stopping matching data.`]], exam:`DLP depends first on accurate data classification. It must cover the channels sensitive data actually uses, be tuned, move from monitoring to blocking, and have its alerts reviewed.`}
    ]
  },
  scenes: [
    { id:`f8s1`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A7`, title:`No fault found`, q:`Her desk closed the same Calypso flag eleven times as no fault found. What should those tickets have been?`,
      text:(s,all,G)=>[`Fulton Street at rush hour is four subway lines and a mall stacked on top of each other, and every one of them was late for something. The downtown platform was ten deep. I put my back to a pillar and counted the stairs. Four. Then I tried to count faces, which was stupid. There were a thousand.`,
        `She found me. Small, in a dark coat, with a lanyard tucked inside it so only the clip showed, and a thumbnail bitten down to nothing. She stood beside me and looked at the tracks like we'd never met, which we hadn't.`,
        `<span class="said" data-who="Leah">"You're not her,"</span> she said.`,
        `<span class="said" data-who="Nico">"No,"</span> I said.`,
        `She didn't ask why. I watched her decide not to. Then she talked fast and low, to the tracks, four sentences she'd said to a bathroom mirror more than once.`,
        `<span class="said" data-who="Leah">"I run payments operations at Wardell National Bank, and for six months I've watched one customer's money go through every night like nobody's looking, because nobody is,"</span> Leah said. <span class="said" data-who="Leah">"When my desk flags it, the ticket gets closed as no fault found, eleven times now, the same flag, and when I wrote that up my boss's boss signed a paper that says we accept the risk. There's a subpoena coming, everybody upstairs knows it, and by the time it gets here that night'll be gone. So I'm going to lose my job for this whether you use it or not, and I've never broken a rule in my life, I return library books early."</span>`,
        `I laughed. It got out before I could stop it, and it hurt all the way down my right side, and she looked at me like I'd stepped on her foot.`,
        `<span class="said" data-who="Leah">"Early,"</span> she said.`,
        `What she was doing wasn't protected by anything. No law I knew of covered a woman handing her bank's records to a stranger on a train platform. It was her risk. She'd already done the sum.`],
      opts:[
        {t:`Eleven incidents, each closed when the desk found nothing.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`<span class="said" data-who="Leah">"That's what they were,"</span> she said. <span class="said" data-who="Leah">"Eleven times."</span> Eleven fires put out, and nobody asking where the matches came from. It should have been one problem with somebody's name on it.`,
          why:`An incident is closed when service is confirmed restored, not when the desk finds nothing. And the same flag eleven times calls for problem management.`},
        {t:`One problem, with an owner looking for its cause.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"One problem,"</span> I said. <span class="said" data-who="Nico">"Not eleven tickets. Somebody owns it and goes looking for why."</span> <span class="said" data-who="Leah">"Somebody should,"</span> Leah said. <span class="said" data-who="Leah">"Nobody's paid to."</span>`,
          why:`Repeated incidents with the same symptom should be raised as a problem, with an owner and root cause analysis. Closing each repeat as "no fault found" treats a problem as a string of unrelated incidents, and nobody ever finds out why.`},
        {t:`Eleven incidents, each closed once the customer agreed.`, s:1, d:{trust:0,conf:0,health:1},
          after:`That's how you close one. Not eleven of the same. Eleven was a problem, and somebody should have owned it and gone looking for why.`,
          why:`Closing an incident on the user's confirmation is right. But the same flag eleven times is a problem, and its cause has to be found.`},
        {t:`A change to switch that flag off until it's fixed.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`<span class="said" data-who="Leah">"That's what they'll do next,"</span> she said. Switch off the smoke alarm and call it quiet. It should have been one problem, with somebody's name on it.`,
          why:`Switching off a flag that keeps firing hides the symptom. The cause has to be found first, through problem management.`}
      ]},
    { id:`f8s2`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A9`, title:`The record of the night`, q:`Her bank purges that queue on the thirty first. What do I do about the bank's own records of the night?`,
      text:(s,all,G)=>[`The board said the next 2 was a minute out. I'd run my hand around the lining of my jacket twice that morning, feeling for a lump the size of a coin. Nothing. I did it again anyway.`,
        `<span class="said" data-who="Leah">"The raw messages stay online ninety days,"</span> Leah said. <span class="said" data-who="Leah">"The exception queue doesn't. When the quarter closes on the thirty first, the queue for every customer marked risk accepted gets purged. Everything my desk ever flagged on them."</span>`,
        `She took a brown envelope out of her coat and held it out, and didn't quite let go of it. <span class="said" data-who="Leah">"That's the night of March 4. Eleven pages. What happens to the real ones?"</span>`,
        `The thirty first. Seven days, and then nothing.`],
      opts:[
        {t:`Treat her eleven pages as the record from now on.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Eleven pages were what she'd printed. The night itself was in her bank's system, counting down to the thirty first. I told her the FBI would ask her bank to keep it, in writing, today. She shut her eyes, and let go of the envelope.`,
          why:`A copy isn't preservation of the record. When records may become evidence and routine purging is close, ask for the source to be preserved.`},
        {t:`Ask her to export the whole queue before the thirty first.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`<span class="said" data-who="Leah">"I'd be gone by noon,"</span> Leah said, <span class="said" data-who="Leah">"and it'd still only be my copy."</span> She was right. I told her the FBI would ask her bank to keep it, in writing, today. She let go of the envelope.`,
          why:`More copies made by an insider aren't preservation, and they widen the leak. The record's owner has to be asked to keep the original.`},
        {t:`Let the subpoena make the bank keep them when it comes.`, s:1, d:{trust:0,conf:0,health:1},
          after:`<span class="said" data-who="Leah">"It'll come after the thirty first,"</span> Leah said. <span class="said" data-who="Leah">"They'll make sure of it."</span> I told her the FBI would ask her bank to keep it, in writing, today. She let go of the envelope.`,
          why:`Legal process will reach the records in time, but only if they still exist. Ask for preservation now, before the routine purge.`},
        {t:`Have Nkechi ask the bank in writing to keep them.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"The FBI asks your bank to keep it,"</span> I said. <span class="said" data-who="Nico">"In writing. Today."</span> She shut her eyes. <span class="said" data-who="Leah">"Then they'll know by lunch that somebody talked."</span> <span class="said" data-who="Nico">"They'll know when the subpoena lands either way. This way the night's still there when it does."</span> She let go of the envelope. Eleven pages, one night, two banks. Harper had a memo for exactly that, and I heard it on the platform with the train's wind in my face. <span class="said" data-who="Harper">"Every interface owes you three answers, Vaughn. Did all of it arrive? Did it arrive once? Is it what was sent?"</span>`,
          why:`When records may become evidence and routine purging or deletion is close, the investigators ask the record's owner in writing to preserve them, now. A copy isn't the record, and legal process that arrives after the purge preserves nothing. And once an organization expects legal process, its routine purge should stop on its own.`}
      ]},
    { id:`f8s3`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A5`, title:`Her own copy`, q:`Her pages came out of a workbook she built on her own laptop. How far do I trust them?`,
      text:(s,all,G)=>[`The 2 came in hot and full. We got on the same car and got pressed in by the doors, her shoulder against my bad side. I didn't move it.`,
        `Wall Street was one stop. Her bank was two blocks from it.`,
        `Every page had the same small line along the bottom.`,
        `<prop type="doc" title="Footer, every page">CALYPSO_NIGHTS, L. Soto laptop.</prop>`,
        `<span class="said" data-who="Leah">"The system won't print a whole night,"</span> Leah said. <span class="said" data-who="Leah">"So I export it into my workbook and print that. I built it in January. It's got macros."</span> She said macros like a confession. Then she pushed the clip of her lanyard deeper into her coat with one finger, like it might bite.`],
      opts:[
        {t:`All the way. She runs the desk that sends them.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`She did run it. That made her the one person whose typing nobody checked. Her pages were a lead until her bank's own system said the same thing.`,
          why:`Who built a spreadsheet doesn't make it reliable. A user built tool has no access, change, or version control, so its output needs confirming against the system of record.`},
        {t:`Once her counts and totals add up, page by page.`, s:1, d:{trust:0,conf:0,health:1},
          after:`A workbook can add up perfectly and still be wrong in every row. Footing it only showed it agreed with itself. Her pages were a lead until her bank's own system backed them.`,
          why:`Internal consistency is worth checking, but a user built tool has no controls over what goes in. Confirm it against the system of record.`},
        {t:`As a lead, until her bank's own system backs them up.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"They're a lead,"</span> I said. <span class="said" data-who="Nico">"Till your bank's own system says the same thing."</span> <span class="said" data-who="Leah">"It will. I didn't change a cell."</span> <span class="said" data-who="Nico">"I believe you. A jury won't have to."</span> Harper said it on a memo I used to play walking to work in the snow. <span class="said" data-who="Harper">"Anyone who can open the file can type, Vaughn."</span>`,
          why:`A user built workbook sits outside IT's general controls: no access control, no change history, no testing. What it shows is a lead to be confirmed against the system of record, not proof on its own.`},
        {t:`Not at all. A workbook isn't evidence of anything.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`It was evidence of where to look. That was worth eleven pages on a train. Her pages were a lead until her bank's own system backed them.`,
          why:`Output from an end user tool isn't worthless. It's a lead that has to be confirmed against controlled records.`}
      ]},
    { id:`f8s4`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A5`, title:`Walking out`, q:`Her bank's DLP reads email and never looked at paper. Now the only copy's in my hand. What do I do with it?`,
      text:(s,all,G)=>[`The car leaned into the curve and everybody leaned with it, and through the window in the end door, two cars back, I saw a shaved head over everyone else's.`,
        `He wasn't looking at me. He was looking at her.`,
        `I'd brought him. Or she had, and I'd stood next to her for four minutes, and it came to the same thing. Either way she was in it now.`,
        `<span class="said" data-who="Nico">"How did this get out?"</span> I said, low. <span class="said" data-who="Nico">"Out of your bank."</span>`,
        `<span class="said" data-who="Leah">"In my bag,"</span> she said. <span class="said" data-who="Leah">"Our DLP reads email. Nobody ever thought about paper."</span> She'd seen my face. She didn't turn around. <span class="said" data-who="Leah">"Wall Street's in forty seconds. Harper said she'd give it to the right people."</span>`],
      opts:[
        {t:`Keep it sealed in my jacket until I'm above ground.`, s:0, flag:`kepttrain`, d:{trust:-2,conf:0,health:-4},
          after:`I kept it on me, in the jacket with her notebook, the only copy of her night, and him two cars back. At Wall Street the doors opened, and Leah stepped off and didn't look back. I photographed the pages later, in the tunnel, with no bars to send them anywhere.`,
          why:`Carrying the only copy of leaked data through danger risks losing it. Data that has already escaped its controls should go promptly to the people with authority to act on it, so no single copy decides its fate.`},
        {t:`Send Nkechi a photograph of every single page.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`Eleven pages, eleven pictures, the prepaid shaking in my good hand, her watching me do it. At Wall Street the doors opened and the bars came back, and I sent them to Nkechi with three lines. <b>Wardell National Bank, Calypso messages, night of March 4. From an employee, her own copy, given to me at 8:15. Not mine to keep. Ask the bank to preserve the night.</b> Leah stepped off. She looked back once. So did the shaved head, two cars down, and then it turned toward me. I let him watch me fold the envelope into my jacket.`,
          why:`Her bank's data loss prevention watched email and missed printing, data in use, so the leak was never caught where it started. Data that's already out should go to the people with authority to act on it, investigators here, with a note of where it came from, and no one person should hold the only copy.`},
        {t:`Give it back to her for her bank's counsel.`, s:1, d:{trust:0,conf:0,health:1},
          after:`<span class="said" data-who="Leah">"No,"</span> she said, and pushed it back at me. <span class="said" data-who="Leah">"They'll bury it. And he's looking at me."</span> I photographed every page and sent them to Nkechi at Wall Street, with where they came from. She stepped off.`,
          why:`Returning data to its owner's counsel can be right. Here the owner is the party she fears will bury it, and it's evidence, so it goes to investigators with a note of its source.`},
        {t:`Photograph it for Henry, who can use it on the claim.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Henry would know what it was worth to the claim, and that was the trouble. It was her bank's data, not the insurer's. I sent the pictures to Nkechi at Wall Street, with where they came from.`,
          why:`Passing leaked bank data to a third party for its own use spreads the disclosure. Route it to the investigators with authority to act.`}
      ]},
    { id:`f8s5`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A4`, title:`One flow`, q:`Page one is a single payment crossing three banks. What do I test the whole night for first?`,
      text:(s,all,G)=>[`Leah went up the stairs at Wall Street without running, which took more nerve than anything I'd seen all week. He didn't follow her. He'd made his choice, and it was the paper.`,
        `So I stepped off with the crowd and walked fast up the platform against everybody, one car, two, three, and got back on as the doors bumped shut on my shoulder. My ribs told me about it all the way down. Through the glass he was getting off, then getting back on. Two cars behind me again.`,
        `Then we were under the river. The tunnel to Clark Street is the longest dark run downtown. Halfway through, the train slowed, and stopped, and a man's voice said we were being held by the train dispatcher and would be moving shortly. Then it said it again, in the same words, like it had been recorded the day the tunnel opened.`,
        `Held. In a tube under the East River, with nowhere to go but the end doors. Back down the train a door banged open. Somebody coming through between cars, which you're not allowed to do. He'd never once cared what anybody was allowed to do.`,
        `I opened the envelope, because it was the only thing in that car I could do anything about.`,
        `<prop type="doc" title="Page 1">One payment: Cordillera National Bank, Denver, to Wardell National Bank, New York, to Calypso Payments Ltd, Valletta.</prop>`],
      opts:[
        {t:`That what reached Calypso ties back to what left Denver.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I started at the far end, Valletta, and worked back. Wardell's outbound to Calypso, then Wardell's inbound from Cordillera, my finger going down the columns. 1,016 left Denver for Calypso that night. 1,016 landed. Every one arrived, and every one arrived once. Then a second door banged, closer.`,
          why:`Interface controls answer three questions: did all of it arrive, did it arrive once, and is it what was sent. Reconcile counts and amounts from the receiving end back to the sender. One traced payment shows the path, not that the whole night is complete.`},
        {t:`That Cordillera's own report says the whole night went out.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`A sender's report says what went out. It says nothing about what came in. I started at the far end, Valletta, and worked back. 1,016 left Denver. 1,016 landed.`,
          why:`Testing from the sending side doesn't show what arrived. Reconcile from the receiving end back.`},
        {t:`That this one payment looks the same, bank by bank.`, s:1, d:{trust:0,conf:0,health:1},
          after:`One payment would show me the road. It wouldn't tell me whether the whole night took it. I started at the far end and counted back. 1,016 left Denver. 1,016 landed.`,
          why:`Tracing one transaction is a fair walkthrough, but completeness needs counts and totals reconciled across the whole population.`},
        {t:`That every message is in the right standard format.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`A perfect format on a missing payment is still a missing payment. I started at the far end and counted back. 1,016 left Denver. 1,016 landed.`,
          why:`Format validation is one control. It doesn't show that everything sent was received, once.`}
      ]},
    { id:`f8s6`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A4`, title:`Cover`, q:`Page four is the cover payments, bank to bank. What do I check them for against the 1,016?`,
      text:(s,all,G)=>[...((s.flags.kepttrain||G.kepttrain)?[`I photographed every page while I had the light, eleven clicks, no bars, nowhere to send them.`]:[]),
        `He was one car back now. I could see him through two panes of scratched glass, wedged behind a stroller and a man with a cello, and the stroller wasn't moving for anybody.`,
        `It got hot fast with the train stopped. Somebody's coffee, somebody's perfume, forty people breathing the same air under a river. A girl in a school blazer was staring at the tape on my left hand. I'd have stared too.`,
        `Page four was the other half.`,
        `<prop type="doc" title="Page 4">Cover payments, Wardell to Calypso, night of March 4: 1,013.</prop>`,
        `A payment going overseas this way travels as two messages. One to the customer's bank, saying who gets paid. One bank to bank, carrying the money underneath it. The cover.`],
      opts:[
        {t:`That the money matches, in total, for the night.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Totals can agree with an item missing and another counted twice. I matched them one to one instead.`,
          why:`Totals are a useful check, but they can hide offsetting errors. Matching each cover to its customer payment shows completeness item by item.`},
        {t:`That each one is in the right message format.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Format told me nothing about which payment it covered. I matched them one to one instead.`,
          why:`Format validation doesn't show that every payment had its cover. Match them item by item.`},
        {t:`One cover for every payment, matched by its reference.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I matched them by reference, page against page, with the hotel pen. Three payments had no cover at all. Three payments with nothing under them that Wardell's pages could see. And every cover that did exist went into one account at Wardell, Calypso's own. Its last two digits were 33. Gold sleeps under thirty three. Not the Fed. Not the vault on the bedrock. An account two blocks from it, where Calypso's money slept, and she'd made me stand on Liberty Street and look at the wrong building first so I'd get it down here. I had it before the doors opened. I wanted to tell her so badly my hand went for the phone. It was a prepaid with four numbers in it. None of them was hers.`,
          why:`Each customer payment sent by the cover method has a matching bank to bank cover payment. Matching them one to one, by reference and amount, shows the interface passed everything once. Totals alone can hide a missing item behind an extra one.`},
        {t:`That each one went before the bank's daily cutoff.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`On time and missing are different problems. I matched them one to one instead.`,
          why:`Timeliness matters, but the first question at an interface is completeness: one cover for every payment.`}
      ]},
    { id:`f8s7`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A9`, title:`Eastern, not Mountain`, q:`The bank's pages mix UTC and Eastern, and everything of Meridian's is Mountain. How do I line them up?`,
      text:(s,all,G)=>[`Nobody was moving. The dispatcher was still holding us. The man from my stairs had got past the stroller. He stood at the end door of my car with his palm flat on the glass, and between us were forty people who all wanted to get to work. He took his gum out, looked at it, and put it back. He wasn't in any hurry. The train wasn't going anywhere, and neither was I.`,
        `Page nine had the bank's own summary, in Eastern time. The messages were in UTC. Everything of Meridian's I knew by heart was Mountain.`,
        `<prop type="doc" title="Page 9">Last payment to Calypso accepted: 10:41:50 UTC.</prop>`],
      opts:[
        {t:`Read each page in its own zone, side by side.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Three clocks side by side is three stories. I put them all on one. UTC.`,
          why:`Records in different time zones can't be compared directly. Convert them to one zone first.`},
        {t:`Turn it all into Mountain, since Meridian's is.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Mountain had moved an hour on the fourteenth. I'd trip on it. I put them all on UTC.`,
          why:`One zone is the right idea, but local time shifts with daylight saving. UTC doesn't, which is why logs are compared on it.`},
        {t:`Trust the bank's summary times. They're its own.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`A summary's clock is whatever its author set it to. I put everything on UTC.`,
          why:`Summary times aren't source records. Compare source timestamps, converted to one zone.`},
        {t:`Put every time on UTC, then compare.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`UTC. I did it in the margin with the hotel pen. The bank's 5:41 Eastern was 10:41 UTC. Meridian's Mountain had been seven hours behind back then, before the clocks changed. Wardell accepted the last payment to Calypso at 10:41:50 UTC. Page 388 of Kade's claim had Harper's examiner login signing out at 10:41:55. Five seconds. It didn't prove anything. It was two clocks agreeing. I wrote it down as that, two clocks, five seconds, and drew a box around it so I'd never mistake it for more.`,
          why:`Records from different systems can only be compared on one clock, and UTC avoids daylight saving traps. Check each system's time source too, since correlating logs needs synchronized clocks. A match in time is a lead, not proof of a link.`}
      ]},
    { id:`f8s8`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A6`, title:`Room`, q:`That night her bank's screening ran at three times its licensed volume. What do I make of it?`,
      text:(s,all,G)=>[`The end door opened. He came into my car.`,
        `The train jerked, all at once, and forty people fell a step toward the front, and he fell with them. A woman swore at him. He didn't look at her. He was looking at my jacket.`,
        `Page six was a month of her bank's screening system, one bar for every night.`,
        `<prop type="doc" title="Page 6">Screening, March 4: 3.2 times licensed volume. Alerts held until 9:00 AM.</prop>`],
      opts:[
        {t:`Set that night against its limit for the quarter.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I put my finger on the bars. Every other night that quarter sat under the line. One night went three times over it, and its alerts sat in a queue until nine in the morning. That was a weakness whatever else it was. Whether it was more, one bar couldn't say. The lights of Clark Street came up in the windows.`,
          why:`Capacity management tracks use against limits and plans ahead. A monitoring system run past its capacity, with alerts held until morning, is a weakness in itself. Whether it explains a given night takes that night's data beside the others.`},
        {t:`That it was swamped, so it missed what came through.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`That was a story. The page was a bar. I put my finger on the others. Every other night that quarter sat under the line. The lights of Clark Street came up in the windows.`,
          why:`Test an explanation against the evidence before adopting it. Compare the night with its limits and with the other nights.`},
        {t:`That her bank needs to buy a bigger license.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Buying is management's call. Mine was to read what the bars said. Every other night that quarter sat under the line. The lights of Clark Street came up in the windows.`,
          why:`Fixing capacity is management's decision. The auditor reports the condition and its effect.`},
        {t:`Ask Leah later why nobody planned for it.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Worth asking, some day. The bars were in my hand now. Every other night that quarter sat under the line. The lights of Clark Street came up in the windows.`,
          why:`The reason is worth knowing, but the evidence in hand shows the condition first: one night far over capacity with alerts held.`}
      ]},
    { id:`f8s9`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A4`, title:`What it held`, q:`The bank's own summary says 212 payments that night, and the raw messages say 1,016. Which do I rely on?`,
      text:(s,all,G)=>[`The doors opened. Somebody behind me went down hard. A woman yelled. I didn't look back to see who he'd moved.`,
        `Clark Street is eighty feet down. One way out: three elevators up to the lobby of an old hotel. I was first off the train, and I ran. Running with cracked ribs is mostly deciding to keep doing it.`,
        `Elevator three was shutting on a full car. Missed it. The numbers over one and two were lit, both climbing.`,
        `He came down the tiled passage at a walk. Tile doubles a footstep. I heard every one.`,
        `A hand in my collar. The wall. My ribs went off like a dropped tray. Gum on his breath, a wedding ring by my throat. His free hand went inside my jacket, hunting for paper. It found her notebook. It stopped.`,
        `I put my heel in his shin. My elbow went where his ribs would be if he were me. An inch, maybe. He pulled me off the wall and put me back. White edges. I knew that white from ski racing, the half second before you go out.`,
        ...((s.flags.kepttrain||G.kepttrain)?[`The envelope came out with his hand and slid across the tile.`]:[]),
        `Elevator one opened.`,
        `A man stepped out. Rimless glasses. Gray quarter zip. A face you'd forget while you were still looking at it.`,
        `He shot the man from my stairs twice.`,
        `Eighty feet down, in tile, a gun isn't a sound. It's the ceiling coming in. The hand at my throat let go. The man from my stairs sat down against the wall, slow, like it was his idea. His gum fell out.`,
        `His glasses found me. Interested. Like I was a dog that had done something clever.`,
        `<span class="said" data-who="Ivo">"Keep running, Mr. Vaughn,"</span> he said. <span class="said" data-who="Ivo">"He likes you."</span>`,
        ...((s.flags.kepttrain||G.kepttrain)?[`He bent, picked the envelope up off the tile, and tucked it inside his quarter zip without looking at it.`]:[]),
        `He stepped back in. Doors shut. The number started to climb.`,
        `I heard it as a threat. Eighty feet down with my ears ringing, there was no other way to hear it.`,
        `The man from my stairs was looking at me. His lips moved. I got down close. I couldn't not.`,
        `<span class="said" data-who="Wade">"She never even liked you,"</span> he said.`,
        `That was all. His ring hand lay on the tile, palm up. I didn't know which she he meant.`,
        `The man on the hotel's stair camera had worn a cap and stood about six foot, seen from above. I didn't know it was him. I'd wanted it to be him since Tuesday morning, so I'd have somewhere to put my hands. Now he was on the floor with gum on his shirt, and there was nowhere to put anything.`,
        `The emergency stair is between elevators one and two, a door you'd never notice, with a stair behind it about three feet wide going up and up. I took it with one hand on the rail and the other on her notebook. I counted flights the way I'd counted them on March 5, going down. Going up, the numbers didn't help.`,
        `Somewhere above me an elevator stopped. So did I. I stood on that stair with my hand on her notebook and listened for a door, for steps coming down. Nothing. The building humming, and my breath going in halves. If he was waiting at the top, he was waiting. I went up.`,
        `The door at the top had a bar on it and a sign that said an alarm would sound. It did. Nobody came.`,
        `Past it, a woman in the station booth was already on the phone. I told her a man had been shot by the elevators. She asked my name. I gave it. Auditors sign things. Then I did the thing I'd have written up in anyone else. I didn't wait for the police. A witness who walks away from a body is a question somebody will ask, and I knew it, and I kept walking.`,
        `I walked to the end of Clark Street and kept going until there was a railing and the whole of Manhattan on the other side of the water, and I sat on a bench because my legs had stopped asking. There was blood on my cuff. Not mine.`,
        `The only man alive who could have been Lou's hand was lying in a passage eighty feet under Brooklyn, and somebody had made sure of it in front of me.`,
        `A man came along the Promenade from the bridge end, walking slow, with a coffee. Gray quarter zip. Rimless glasses. He looked at the water, then at me, and nodded, the small nod you'd give a neighbor, and went on past toward the far stairs without hurrying, and was gone.`,
        `My hands did something on their own. I sat on them until they stopped.`,
        (s.flags.kepttrain||G.kepttrain)?`So I did what I do. I opened the photographs. Page ten was the bank's own monthly summary of Calypso.`:`So I did what I do. I took out the pages. Page ten was the bank's own monthly summary of Calypso.`,
        `<prop type="doc" title="Page 10">Calypso, March 4: 212 payments. No exceptions.</prop>`],
      opts:[
        {t:`The summary. It's the bank's official report.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Official meant somebody had chosen what went into it. I read its footnote. The raw messages were the record.`,
          why:`A report is only as good as the data and filters behind it. Test it against the underlying records before relying on it.`},
        {t:`Neither, until her bank explains the gap.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The raw messages were what the report was made from. I could ask the bank about the gap. I didn't have to wait to see it. I read the footnote.`,
          why:`The gap needs explaining, but the underlying records are the stronger evidence. Rely on them and find out why the report differs.`},
        {t:`The raw messages, then find out why the two differ.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`Two hundred and twelve reviewed. Eight hundred and four never were, so the summary never counted them. I held the page flat with my thumb to stop it shaking.`,
          why:`A report is only as good as the data and filters behind it. Test it against the underlying records, rely on the records, and find out why they differ. A summary built only from reviewed items can't show what was never reviewed.`},
        {t:`The summary, since the raw pages came from her workbook.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Her workbook was a lead. So was the summary, and it was a thinner one. The raw messages were the record. I read the footnote.`,
          why:`Both need confirming, but a filtered summary can't stand in for the underlying records. Confirm against the source.`}
      ]},
    { id:`f8s10`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A10`, title:`Cutoff`, q:`Wardell's report to Cordillera says every payment met its cutoff, every month. What do I want to know?`,
      text:(s,all,G)=>[`Then I thought of Leah. He'd watched her first. All I had was her bank and the name on her footer, so I wrote Nkechi again, one thumb. <b>The woman who gave me those pages is Leah Soto, Wardell, Wall Street. A man who followed her onto the train was shot at Clark Street at 8:31. Please get to her today.</b> Nkechi answered inside a minute. <b>On it. Are you hurt?</b> I didn't answer that one.`,
        `Page seven was Wardell's service report to Cordillera.`,
        `<prop type="doc" title="Page 7">Payments processed within cutoff: 100 percent. Every month since 2024.</prop>`],
      opts:[
        {t:`Nothing more. A hundred percent, every month, is clean.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Three years without one miss is either an excellent bank or a soft measure. I looked at who measured it.`,
          why:`A provider's own report, built on its own definitions, isn't independent evidence of performance.`},
        {t:`Whether Cordillera ever checked a sample itself.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Worth knowing. The first thing was on the page already. I looked at who measured it.`,
          why:`Customer testing is worthwhile, but start with how the measure is defined and who supplies the data.`},
        {t:`Who does the measuring, and by whose clock.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`A hundred percent on time, every month, measured from when Wardell let go of a payment, not when it got there. A soft clock.`,
          why:`Service level results are only as good as the definitions and data behind them. When the provider defines, measures and reports its own performance, the customer should check the definitions and be able to verify the data.`},
        {t:`Whether the bank paid credits for the misses.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`There weren't any misses. That was the point. I looked at who measured it.`,
          why:`Remedies matter only once performance is measured fairly. Check the definitions and the data first.`}
      ]},
    { id:`f8s11`, storyQuiet:true, domain:`Governance and Management of IT`, task:`2A5`, title:`Risk accepted`, q:`Her bank accepted the risk of Calypso once, in 2024. What does that signature still cover?`,
      text:(s,all,G)=>[`Somebody sat down at the other end of the bench. Navy coat. Two paper cups. She set one down between us and didn't push it at me.`,
        `<span class="said" data-who="Clare">"Tea,"</span> Clare said. <span class="said" data-who="Clare">"You don't have to drink it."</span>`,
        `A ferry went under the bridge. Behind us, up the hill, the sirens had stopped moving and started staying.`,
        `A patrol cop came along the railing from the Clark Street end, slow, looking at faces. Mine. My cuff. Clare moved her coat on the bench so a fold of it lay over my wrist, and went on drinking her tea, and he looked at her instead, and kept walking. I let her. I'd given a woman in a booth my name, and I'd let a stranger in a navy coat decide that was all the New York police were getting from me.`,
        `<span class="said" data-who="Clare">"You've stopped making jokes,"</span> she said. <span class="said" data-who="Clare">"Agent Obi said you'd make jokes."</span>`,
        `<span class="said" data-who="Nico">"When did you talk to Agent Obi?"</span> I said. She drank her tea.`,
        `I picked mine up, because my hands needed a job. It was too sweet. Somebody had put sugar in it without asking, the way somebody had once brought me coffee exactly right without asking, and I put it down.`,
        `<span class="said" data-who="Nico">"She always called nines,"</span> I said. I don't know why that was what came out. <span class="said" data-who="Nico">"On license plates. Five dollars a nine. She won every winter."</span>`,
        `Clare didn't ask who. She looked at the water like somebody had already told her.`,
        `<span class="said" data-who="Nico">"I booked the room,"</span> I said. Then I stopped. The rest of it was right there. I'd booked it because I'd hoped. It got as far as my teeth.`,
        `Clare waited. She was nearly as good at it as Nkechi.`,
        `<span class="said" data-who="Nico">"Never mind,"</span> I said.`,
        `<span class="said" data-who="Clare">"Did she leave anything with you?"</span> she said.`,
        `Her father had asked me that over Nebraska, and I'd said no, and it had come out easy. This time nothing came out at all. Her notebook was against my ribs, sealed in my handwriting, a dead woman's evidence in the wrong state and the wrong pocket, and every hour I kept it was a gap a defense lawyer could drive a truck through. I knew that. I kept it anyway.`,
        `<span class="said" data-who="Clare">"All right,"</span> Clare said, like she'd written something down without a pen.`,
        `Page eight had a signature on it.`,
        `<prop type="doc" title="Page 8">Calypso Payments: risk accepted, 2024. Next review: none.</prop>`],
      opts:[
        {t:`Everything about Calypso, until someone revokes it.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`That was how her bank was reading it. A signature from 2024 covering eleven tickets it had never seen. It covered 2024, and nothing since.`,
          why:`Risk acceptance isn't permanent. It covers the risk as understood when accepted and must be reviewed when the risk changes.`},
        {t:`Whatever the signer had authority to accept then.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Authority mattered, and I'd check it. But even the right signer only signed for what was known that day. It covered 2024, and nothing since.`,
          why:`Acceptance at the right level matters. It still covers only the risk as it stood, and needs review when conditions change.`},
        {t:`The risk as it stood in 2024, and nothing after.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"It covered 2024,"</span> I said. Nobody heard me but Clare and a pigeon. Eleven tickets since, closed as nothing, and the paper still sat in a drawer saying accepted, like a door somebody propped open once and nobody came back to shut.`,
          why:`Risk acceptance is a decision about a known risk at a point in time, by someone with the authority the risk appetite requires. It needs an owner and a review date, and it should be revisited when the risk changes. Eleven repeated alerts are a change.`},
        {t:`Nothing. A risk can't be accepted, only fixed.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Banks accept risks every day, and they're allowed to. They're supposed to look again when it changes. It covered 2024, and nothing since.`,
          why:`Acceptance is a legitimate risk response when it's within appetite and approved at the right level. The failure here is that it was never revisited.`}
      ]},
    { id:`f8s12`, storyQuiet:true, domain:`Governance and Management of IT`, task:`2A1`, title:`The file that names him`, q:`The messages name Calypso and nobody behind it. Where would its owners be written down?`,
      text:(s,all,G)=>[`The last page wasn't a message. It was a form, the kind a bank keeps on the banks it lets in its door.`,
        `Every message in that envelope named Calypso. Its account, its city, its customers' accounts under it. Not one of them named a person who owned it.`,
        `Clare finished her tea and didn't get up. Down the hill an ambulance went quiet, which is the worst sound they make.`],
      opts:[
        {t:`In Wardell's due diligence file on Calypso.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`In the bank's own file on its customer. Leah had put it last. Of course she had. I turned it over.`,
          why:`Payment messages identify the institutions and accounts in a transfer, not who owns them. Anti money laundering rules require banks that keep correspondent accounts for foreign financial institutions to perform due diligence on them, and the bank's file on that customer is where ownership is recorded.`},
        {t:`In the messages' beneficiary fields, if I read closer.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`I could read them till dark. A payment says who gets paid, not who owns the bank in the middle. Leah's last page was the bank's own file on its customer. I turned it over.`,
          why:`Payment messages carry parties and accounts, not beneficial ownership. Ownership sits in the correspondent's due diligence records.`},
        {t:`In Malta's public register of companies.`, s:1, d:{trust:0,conf:0,health:1},
          after:`A register shows whose name is on the shares, and that can be a nominee. The bank had to know more than that. Leah's last page was its file on its customer. I turned it over.`,
          why:`A public register shows owners of record, who may be nominees. The correspondent's due diligence file is where beneficial ownership is recorded.`},
        {t:`On Calypso's own website, under its board.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`A board isn't an owner, and a website says what a company wants said. Leah's last page was the bank's own file on its customer. I turned it over.`,
          why:`What a company publishes about itself isn't evidence of beneficial ownership. Use the correspondent's due diligence records.`}
      ]}
  ],
  drills:[
    {after:`f8s7`, title:`One night's flows`, setup:[`Leah's pages, the night of Thursday, March 4, in UTC. The first payment to Calypso was accepted at 01:11:50 UTC on March 5, and the last at 10:41:50. Of the night's 1,016 payments, 961 sat between $9,000 and $9,999, just under the line where Meridian needs a second approver. Page 388 of Kade's claim has Harper's examiner login signing out at 10:41:55 UTC. In early March, New York and Denver were both still on standard time: Eastern was UTC minus 5, and Mountain was UTC minus 7.`], fields:[{label:`Hours from the first payment to the last (one decimal)`, answer:9.5, tol:0.05},{label:`Percent of the night's payments just under the line (one decimal)`, answer:94.6, tol:0.05},{label:`Hour the last payment was accepted, Denver time, on a 24 hour clock`, answer:3, tol:0},{label:`Seconds from the last payment to the sign out`, answer:5, tol:0}], solution:[`01:11:50 to 10:41:50 is 9 hours 30 minutes, which is 9.5 hours.`,`961 ÷ 1,016 = 0.9459, so 94.6 percent. Nineteen of every twenty payments that night sat just under the line.`,`10:41:50 UTC minus 7 hours is 3:41:50 AM Mountain, so the hour is 3. In Eastern it's 5:41:50 AM, which is how the bank's own summary showed it.`,`10:41:55 minus 10:41:50 is 5 seconds. Two clocks agreeing is a lead, not proof. Put every record on UTC first, or you'll find a five second match that isn't there, or miss one that is.`]}
  ],
  exercise: { after:`f8s1`, title:`What kind of ticket?`, intro:`<span class="said" data-who="Harper">"Fix it, or find out why?"</span> Harper said on the memo. <span class="said" data-who="Harper">"Every ticket is one or the other, Vaughn, and most desks only know the first."</span> Sort each of these.`,
    items:[
      {prompt:`An approver can't open the release screen at 8 AM. The desk restarts the service and it works again.`, choices:[`Incident`,`Problem`,`Known error`,`Change`], answer:0, why:`Service interrupted, service restored. An incident.`},
      {prompt:`The same release screen fault has been logged eleven times this month, and a team is assigned to find out why.`, choices:[`Incident`,`Problem`,`Known error`,`Change`], answer:1, why:`The unknown cause behind repeated incidents. A problem.`},
      {prompt:`The cause has been found and a workaround written up for the desk, but the permanent fix isn't ready.`, choices:[`Incident`,`Problem`,`Known error`,`Change`], answer:2, why:`Root cause known, workaround documented, fix pending. A known error.`},
      {prompt:`The permanent fix goes to the change board for approval before it's deployed.`, choices:[`Incident`,`Problem`,`Known error`,`Change`], answer:3, why:`Fixing the cause changes production, so it goes through change management.`},
      {prompt:`A bank desk's eleven tickets for the same flag on one customer, each closed as no fault found, looked at together.`, choices:[`Incident`,`Problem`,`Known error`,`Change`], answer:1, why:`Eleven repeats of one flag, cause unknown. They should have been a problem record.`},
      {prompt:`A disk in a server fails overnight and the engineer swaps it under the maintenance contract.`, choices:[`Incident`,`Problem`,`Known error`,`Change`], answer:0, why:`A single failure, fixed. An incident, unless it keeps happening.`}
    ]},
  quiz: [
    {q:`A residual risk exceeds the level a manager is authorized to accept under the risk appetite. Who should accept it?`, opts:[`Whoever the appetite names`,`The manager who owns it`,`The vendor running the control`,`The external auditor`], a:0, why:`Acceptance must be made at the level the risk appetite statement requires, often the board or a board committee.`, task:`2A5`, domain:`Governance and Management of IT`},
    {q:`A company buys cyber insurance against the cost of a breach. Which risk response is this?`, opts:[`Avoidance`,`Acceptance`,`Transfer`,`Mitigation`], a:2, why:`Insurance transfers the financial impact to the insurer. It doesn't reduce the likelihood, and accountability stays with the company.`, task:`2A5`, domain:`Governance and Management of IT`},
    {q:`A key IT vendor may be owned by one of the company's directors. Who should approve the contract?`, opts:[`The director concerned`,`The vendor's own counsel`,`The vendor's largest customer`,`Directors with no interest in it`], a:3, why:`Related party transactions should be disclosed and approved by people with no interest in them. Review of chapter 4.`, task:`2B2`, domain:`Governance and Management of IT`},
    {q:`An auditor uses an integrated test facility in a live payments system. Which control is MOST important?`, opts:[`Running the tests only at month end`,`Reversing test entries from live totals`,`Giving the auditor administrator access`,`Using a copy of the production database`], a:1, why:`An integrated test facility runs test transactions through a dummy entity in live production. The risk is test amounts landing in real balances and reports, so every test entry is identified and reversed out under control. Using a copy of production would make it a different technique.`, task:`1B4`, domain:`Auditing Process`},
    {q:`An auditor rebuilds a system's interest calculation in the audit team's own program and runs a month of real account data through it. What is this technique?`, opts:[`Snapshot`,`Audit hooks`,`Integrated test facility`,`Parallel simulation`], a:3, why:`Parallel simulation reprocesses real production data with the auditor's own program and compares the results with the system's. Test data and an integrated test facility do the opposite: the auditor's transactions go through the real program.`, task:`1B4`, domain:`Auditing Process`},
    {q:`An auditor wants the application to write every payment over a set amount to a separate audit file as it is processed. Which technique does this?`, opts:[`An embedded audit module`,`Parallel simulation`,`The snapshot technique`,`Test data`], a:0, why:`An embedded audit module, also called SCARF, sits inside the application and records transactions that meet the auditor's criteria as they're processed, which supports continuous auditing. A snapshot records a transaction's state at chosen points as it moves through processing.`, task:`1B4`, domain:`Auditing Process`},
    {q:`An auditor's AI tool flags 40 of a year's payments as unusual. How should the auditor treat the 40?`, opts:[`As confirmed exceptions to report`,`As leads to follow up and test`,`As proof the control has failed`,`As the full set of problem items`], a:1, why:`What analytics or AI flags is a lead, not a finding. The auditor follows each item up with evidence and stays responsible for the conclusion. Payments the tool didn't flag aren't proven clean either.`, task:`1B4`, domain:`Auditing Process`},
    {q:`Two of a company's systems exchange payment files over its internal network. Which control BEST protects the files from being read or changed in transit?`, opts:[`Encrypting the disks they sit on`,`A firewall rule between the two`,`Encrypting the session with TLS`,`Daily backups of both systems`], a:2, why:`TLS encrypts data as it crosses a network and checks the server's certificate, and both ends' with mutual TLS, which protects confidentiality and integrity in transit. Disk encryption protects data at rest, and a firewall decides what may connect, not whether the traffic can be read. Review of chapter 7.`, task:`4A1`, domain:`Operations and Resilience`},
    {q:`Which control BEST shows that every record in a file sent from one system arrived at the next?`, opts:[`Encrypting the file in transit`,`A nightly backup of both systems`,`Record counts and control totals`,`A log of who sent the file`], a:2, why:`Counts and totals sent with the file and checked on arrival show nothing was lost or added. Encryption protects confidentiality, not completeness.`, task:`4A4`, domain:`Operations and Resilience`},
    {q:`An auditor finds a nightly feed of payment files to a vendor that isn't in the interface inventory. What is the MAIN risk?`, opts:[`The vendor may raise its storage fees`,`The feed may slow the nightly batch`,`The inventory's format is out of date`,`Data leaves with no owner or controls`], a:3, why:`An undocumented interface has no owner, no completeness checks, and no oversight, so data can leave or be altered without anyone noticing.`, task:`4A4`, domain:`Operations and Resilience`},
    {q:`What is the PRIMARY risk when a key control depends on a spreadsheet its users built?`, opts:[`It lacks access and change controls`,`It can't hold enough rows of data`,`Users may dislike its layout`,`Each user needs a license for it`], a:0, why:`User built tools usually sit outside IT's general controls: no restricted access, change or version control, testing, or reliable backup, so errors and unauthorized changes go unnoticed.`, task:`4A5`, domain:`Operations and Resilience`},
    {q:`What should an organization do FIRST to manage end user computing risk?`, opts:[`Ban user built spreadsheets`,`Move them all into the cloud`,`Inventory and risk rate them`,`Train users in formulas`], a:2, why:`You can't control what you don't know about. A risk rated inventory shows which tools matter most, so controls can be applied in proportion.`, task:`4A5`, domain:`Operations and Resilience`},
    {q:`Which information is MOST useful for planning IT capacity?`, opts:[`The vendor's published rated maximum`,`Use trends and business forecasts`,`Last year's total hardware budget`,`The number of calls to the help desk`], a:1, why:`Capacity planning projects future demand from how resources are used now and how the business expects to grow.`, task:`4A6`, domain:`Operations and Resilience`},
    {q:`A monitoring platform often exceeds its licensed daily volume and delays processing on those days. What is the IS auditor's MAIN concern?`, opts:[`The license fee may go up next year`,`Storage costs will increase`,`Alerts may be late or missed`,`The vendor may end support`], a:2, why:`When monitoring falls behind, alerts arrive late or not at all, so events can go unnoticed when it matters most.`, task:`4A6`, domain:`Operations and Resilience`},
    {q:`Why should all systems set their clocks from a common synchronized source?`, opts:[`To make the log files a little smaller`,`So events can be ordered correctly`,`To make logs easier to encrypt`,`So old logs are deleted on schedule`], a:1, why:`Investigations depend on putting events from different systems in order. Unsynchronized clocks make that unreliable.`, task:`4A9`, domain:`Operations and Resilience`},
    {q:`Which is the BEST evidence that an outsourced service met its SLA?`, opts:[`The vendor's monthly summary`,`A letter from the vendor`,`No user complaints this year`,`Data the customer can verify`], a:3, why:`Performance should be measured with data the customer can check, against agreed definitions. A vendor's own summary is the weakest of these.`, task:`4A10`, domain:`Operations and Resilience`},
    {q:`A DLP tool's effectiveness depends MOST on which of these?`, opts:[`The number of alerts it raises`,`The speed of the mail gateway`,`How many users it covers`,`Accurate data classification`], a:3, why:`DLP rules look for data by type and label. If sensitive data is misclassified, the tool can't recognize it.`, task:`5A5`, domain:`Protection of Information Assets`},
    {q:`A DLP system has run in monitor only mode for years, and nobody reviews its alerts. What is the MAIN concern?`, opts:[`Leaks go unstopped and unseen`,`Its license may cost too much`,`It may slow down email`,`Its rules may be too strict`], a:0, why:`Monitor mode doesn't block, and unread alerts mean nobody responds. The control neither prevents nor detects in any useful sense.`, task:`5A5`, domain:`Protection of Information Assets`}
  ],
  closing:(s,all,G)=>[
    `<prop type="doc" title="Wardell National Bank, customer due diligence">Calypso Payments Ltd, Valletta. Beneficial owner, 100 percent: Elias Varga, Zug.</prop>`,
    `Elias Varga.`,
    `I said it out loud on the bench, quietly, the way you'd test a step. Then I heard it in the other voice, soft and polite, at two in the morning two weeks before. You run stairs very well, Mr. Vaughn.`,
    `The voice had a name.`,
    `I opened Harper's pages on the prepaid and found the photocopy from her father's study. The black was so hard the pen had gone through. A copier in a rich man's study. I sat there with Manhattan across the water and the morning going on without anybody's permission, and I didn't let myself think the next thing.`,
    `Clare's phone buzzed in her coat. She read it. Then she did something she didn't have to do, and turned it so I could see.`,
    `<span class="said" data-who="Clare">"Sienna Brandt's passport,"</span> she said. <span class="said" data-who="Clare">"Malta. Twenty minutes ago."</span>`,
    `She put the phone away. She didn't ask what I meant to do about it. She'd known about the aircraft. She'd known about this.`,
    `Calypso Payments, Valletta, said the page in my lap.`,
    `By noon the New York police would have my name off a token booth clerk's notepad, next to a man with two holes in him. Tomorrow at ten, in Denver, an Assistant United States Attorney had a table and a legal pad and a chair with my name on it. I'd written that I'd come with my own account. A man who misses his proffer doesn't get the same one twice, and Lou's DA would hear about the empty chair before lunch.`,
    `I was already counting flights, and none of them went to Denver.`
  ],
  episode:{src:`audio/full-ch08.mp3`, len:`about 70 minutes`},
  next:`Valletta`
});
