// Chapter 7, "Run." Exception Noted, rebuilt (bible v2, 2026-12-20): Nico Vaughn narrates, first person, past tense.
// Replaces the old Henry Ashby chapter 7, "The Restore" (git keeps it). Written 2026-12-21.
// Exam sources, CARRIED from the old chapter 8 and chapter 12 headers with the lesson sections they back (read 2026-10-16 and
//   2026-10-17, not re-read today; the exam checker re-verifies):
// ISACA Certification Exam Candidate Guide, version 1.26 (2026), Appendix A, CISA Examination Content Outline (effective August
//   2024): topics 1A1 IS audit standards, guidelines, functions, and codes of ethics; 1B3 audit evidence collection techniques;
//   2A1 laws, regulations, and industry standards; 4A1 IT components; 4A2 IT asset management; 4A9 operational log management;
//   5A3 identity and access management; 5A9 mobile, wireless, and internet of things devices; 5B6 evidence collection and
//   forensics:
//   https://www.isaca.org/-/media/files/isacadp/project/isaca/certification/exam-candidate-guides/2026/exam-candidate-guide.pdf
//   https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline
// ISACA Code of Professional Ethics (confidentiality unless disclosure is required by legal authority):
//   https://www.isaca.org/code-of-professional-ethics . ITAF standards are named by topic, never by number, per the bible.
// NIST SP 800-92, Guide to Computer Security Log Management (log preservation of records that would normally be discarded
//   because they matter to an investigation; keep originals unaltered; message digests for integrity):
//   https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-92.pdf
// IT asset management (inventory, owners, life cycle from acquisition through disposal): https://en.wikipedia.org/wiki/Data_center_management ;
//   end of life: https://en.wikipedia.org/wiki/Product_lifecycle ; legal hold (suspending routine disposal of records relevant to
//   litigation or investigation): https://en.wikipedia.org/wiki/Legal_hold
// Confidential supervisory information (non-public agency information may not be disclosed by anyone holding it without the
//   agency's approval; OCC example, 12 CFR 4.37(b)): https://www.ecfr.gov/current/title-12/chapter-I/part-4/subpart-C/section-4.37 ;
//   offices of inspector general: https://en.wikipedia.org/wiki/Office_of_inspector_general_(United_States)
// Chain of custody: https://en.wikipedia.org/wiki/Chain_of_custody ; RFC 3227, Guidelines for Evidence Collection and Archiving
//   (BCP 55, order of volatility, keep evidence unaltered): https://www.rfc-editor.org/rfc/rfc3227.txt ; mobile device forensics
//   (isolate the handset from networks, for example in a Faraday bag, so it can't be wiped or changed remotely; powering off can
//   lose data and re-lock encryption): https://en.wikipedia.org/wiki/Mobile_device_forensics ; mobile device management (remote
//   wipe, containerization): https://en.wikipedia.org/wiki/Mobile_device_management
// Lesson sections moved whole (bible v2, Lessons table): "What it's made of" from old chapter 8; "The law" and "Evidence that lasts"
//   from old chapter 12. Teaching prose word for word; one persona line changed ("Lime Street" becomes "Memo seven, Vaughn").
// Quiz (17, word for word): old chapter 12 items 12 and 13 (1A1), 6 and 7 (2A1), 10 and 11 (5B6), 17 (3B2, spaced review of
//   chapter 6); old chapter 8 items 1 to 4 (4A1, 4A2); old chapter 10 items 9 and 18 (5A9) and 20 (1B5, review of chapter 3);
//   old chapter 7 item 20 (5B6, order of volatility); old chapter 11 item 3 (5B5, review of chapter 1; item 1, the phase order, waits for chapter 11's lesson); old chapter 9 item 19
//   (3A4, spaced review). Old chapter 7 items 9 (RPO) and 16 (3A4 preparer/approver) stay reserved for chapter 10.
// Drill: old chapter 11's "Read it backward" formulas (hours from first sign to declaration, percent of the window), reskinned onto
//   Harper's night. Exercise: old chapter 11's "Which phase?" items; the intro reskins.
// Dates computed 2026-12-21: Monday, March 22, and Tuesday, March 23, 2027; Thursday, March 11, and Friday, March 12. Denver is on
//   Mountain Daylight Time from March 14, two hours behind New York: wheels up 2:03 PM Mountain is 4:03 PM Eastern; Teterboro at
//   7:34 PM Eastern after about three and a half hours.
// Figures (drill): Do Not Disturb on 11:02 PM, text 11:31 PM, stair door 11:44 PM, voicemail 11:48 PM, found 3:40 AM.
//   11:02 to 11:31 = 29 minutes; 11:31 to 11:44 = 13 minutes; 11:02 to 3:40 = 4 h 38 m = 278 minutes = 4.63 hours; 11:02 to 11:48
//   = 46 minutes; 46 / 278 = 16.5 percent. Prepaid phone and card $64. Brown Palace room $389 (ch6).
// Story facts set here: Nico woke 6:16 on Sienna's couch; her note "Covering a day shift"; fourteen missed calls; key two gone from
//   his jacket; Lou on the first ring; door log 23:44:12, key 2 of 2, booking VAUGHN, N.; Harper collected the 1A envelope at 11:21;
//   no bag or keys on her, her phone in her coat; stair camera shows a man in a cap from above; Lou asked for preservation of the
//   whole Brown Palace door system; Nico's phone (a Meridian phone) imaged on consent, bag sealed 8:41, located from another device
//   at 8:52, shielded pouch, Meridian's scheduled erase at 6 PM suspended under legal hold; the colo filed a trespass complaint with
//   Aurora police and Meridian won't stand in front of it (the general counsel's "a matter we will return to"); prepaid number given
//   to Nkechi and Lou, and Lou gave it to Conrad; Harper's spare key to locker 13 on his ring since October; locker note; notebook
//   sealed 10:55 in her shoe bag, 41 pages photographed; the man from the stairs at the desk at 10:56 ("My wife's"); the Tahoe's
//   mirror on Brighton Boulevard, ribs; Inspector General written at 11:40; Conrad 12:12; proffer email 12:58 for Thursday 10 AM;
//   Centennial 1:40, wheels up 2:03; Nkechi told whose plane, not about the notebook; examiner's first pass by text at 2:47;
//   manifest entered 6:10 AM Mountain; Clare at the Teterboro door.
// Story level only (bible, Content approach): nothing on how anyone took the key, used the passcode, or what was in the drink.
(((window.HALCYON_DATA=window.HALCYON_DATA||{}).cisa=window.HALCYON_DATA.cisa||{}).full=window.HALCYON_DATA.cisa.full||[]).push({
  num: 7, part: `Part Two: One Night Off`, title: `Run`, weeks: `Tuesday, March 23`,
  tasks: [`1A1`,`1B3`,`2A1`,`4A2`,`4A9`,`5A3`,`5A9`,`5B6`],
  cast: [],
  opening: [
    `The stove clock said 6:16.`,
    `I was on Sienna's couch under a blanket I didn't remember, still in the tie. My mouth tasted like I'd been sucking on pennies. My head was full of wet sand. When I sat up, the sand moved a second after I did.`,
    `The loft was empty. On the counter by the coffee maker, a note in her round hand. <b>Covering a day shift. You were out cold. Coffee's on. S.</b>`,
    `Out cold. I'd meant to close my eyes for ten minutes.`,
    `My phone was face down on the rug. I turned it over. A little moon sat in the corner of the screen, and under it, fourteen missed calls.`,
    `Harper, 11:48 PM. A number I didn't know at 3:58, and three more times after. Denver Police at 4:20 and 4:41. The Brown Palace, twice. Nkechi Obi, twice. Then Lou Mancuso, and Lou, and Lou.`,
    `My hand went to my jacket before I knew why. It hung over the arm of the couch where I'd left it. Inside pocket. Under the tape. Nothing.`,
    `I called Harper. It rang until it didn't.`,
    `I called Lou. He picked up on the first ring. In two weeks he'd never once picked up before the fifth.`,
    `<span class="said" data-who="Lou">"Mr. Vaughn. Harper Delaney was found at 3:40 this morning in a boiler room under the Brown Palace. You're her emergency contact. I'm sorry."</span> Then, in the same flat voice, because it was the only one he had: <span class="said" data-who="Lou">"Where are you?"</span>`,
    `I told him. I don't remember telling him. He said police headquarters, Cherokee Street, eight o'clock, voluntary. I said yes to all of it.`,
    `Then I sat on her bathroom floor with the door shut and played the voicemail.`,
    `A stairwell. Her breath in it, quick. Her voice low and very steady, the voice she used in a start gate when she was scared and didn't want the starter to know.`,
    `<span class="said" data-who="Harper">"Nico, I'm on the stairs. Someone's here. Bring"</span>`,
    `Then nothing. Not a click. Just nothing.`,
    `I played it four times. Every time I waited for the rest of the word, like the fifth time it might come.`,
    `When I stood up, the floor tilted and I held the sink. One drink doesn't put me under fourteen calls. I knew that, standing there. Her good glasses sat on the rack by the sink, washed, upside down. I looked at them. Then I made myself stop looking at them.`,
    `I took off the tie and put it in my pocket. I walked to Cherokee Street, forty minutes in the cold, because my car was on four flat tires and I didn't trust my hands with anyone else's.`,
    `I didn't mean to go past it. My feet went down 17th anyway. Two patrol cars nose to nose on Tremont. Yellow tape across a door I'd walked out of at a quarter past five, looking for a gray Tahoe in the shop glass. A news van with its mast going up. A doorman in a long coat, smoking where guests couldn't see him, crying without doing anything about it.`,
    `I stood across the street and counted the windows up to the one with two chairs in it. Then a cop looked at me the way cops look at a man standing still, and I kept walking.`
  ],
  lesson: {
    title: `Harper's Memos: evidence that lasts`,
    after: `f7s6`, // Full: the memos play after Nkechi's car, before the locker
    // Story only: no memo beat. Her two lines play in f7s1's best path (a log proves a card) and in f7s7's text (custody)
    sections: [
      {h:`What it's made of`, body:[`Memo seven, Vaughn. Before you audit a system, find out what it's made of. Every application sits on a pile of other things: hardware, or the virtual machines that pretend to be hardware; an operating system; a database; middleware that carries files and messages between programs; the network that joins it all; and these days, as often as not, somebody else's data center. Each layer can fail, and each needs its own controls. A perfect application on an operating system nobody patches is a perfect application with the door off.`,`The network deserves a word of its own. A local area network joins the machines in one building. A wide area network joins sites across distance, usually over lines somebody else owns. People describe a network in layers, and the OSI model has seven, from the cable at the bottom to the application at the top. You needn't recite them. Just know that every control works at a layer, and a firewall that reads addresses can't see what's inside a file. Data that matters, moving between two systems, has to be protected on the way, so that nobody on the path can read it or change it unnoticed. The usual tool is TLS, which encrypts the traffic and lets the client check the server's certificate, and with mutual TLS the server checks the client's too. It isn't the only one. An encrypted tunnel between sites, SSH, or encrypting the message itself can do the same job, depending on the design. So don't ask whether it's TLS. Ask what protects this data on this route, and whether that protection is strong and current.`,`Every component has a life. The maker supports it for a while, with fixes for the faults people find in it, and then announces a date after which there won't be any more. Past that date, every new weakness found in it stays open for good. Companies run unsupported software for reasons. The upgrade's dear, the vendor's application only runs on the old version, nobody wants to touch a thing that works. Sometimes that's a fair risk, if management takes it knowingly, in writing, and puts something round the old system to make up for it. When I find it with no decision on file, nobody took the risk. It just happened to them.`,`You can't look after what you don't know you have, so asset management starts with the asset inventory, which some companies call the asset register. It lists hardware and software: what each thing is, where it lives, who owns it, which version it runs, what license covers it, and when it's due to be replaced. Every asset needs a named owner, a person and not a department, because a department never answers the phone. The inventory follows each asset from the purchase order to disposal, and disposal means the data is wiped or the disk destroyed, with a certificate to prove it.`,`Then test the list against the world. Pick from the inventory and go and find the thing. Then go the other way: take what's actually on the network, or on the floor, and look for it in the list. Shared machines that belong to everyone and nobody are where I'd start. Nobody notices when one is used at an odd hour, because nobody thinks of it as theirs.`], terms:[[`IT components`,`The layers a system depends on: hardware or virtual machines, operating system, database, middleware, network, and any hosting provider.`],[`End of support`,`The date after which a vendor stops issuing fixes for a product. Weaknesses found later stay unpatched.`],[`Asset inventory`,`A record of hardware and software assets: what, where, version, license, owner, and life cycle status.`],[`Asset owner`,`The named person accountable for an asset and its protection.`],[`LAN and WAN`,`A local area network joins devices in one place. A wide area network joins sites over distance.`],[`TLS (Transport Layer Security)`,`The protocol that encrypts data in transit between two systems and lets the server, or with mutual TLS both ends, prove identity with a certificate.`]], exam:`Unsupported software can't be patched, so its risk must be formally accepted or reduced with compensating controls. A complete, accurate asset inventory with named owners underpins security, licensing, monitoring, and disposal. Test completeness by tracing from what exists back to the inventory. Data moving between systems should be protected in transit by an appropriate protocol or design, such as TLS, a VPN tunnel, or message encryption, chosen for the risk.`},
      {h:`The law`, body:[`You don't need to be a lawyer. You need to know which laws touch the thing you're auditing, ask the company how it knows it complies, and test that. Compliance is management's job. Checking it is yours. When you aren't sure whether a rule applies, ask counsel before you write a word.`,`Read the actual rule, and find the one for the company's role. In banking, a company that provides services to banks has a duty of its own: when an incident has materially disrupted what it provides, or is reasonably likely to, for four hours or more, it tells each bank affected as soon as possible. The banks have a different clock for their own regulator. Mixing up the clocks is a reliable way to look punctual and be late. And when a rule's clock starts at a determination, test when the facts made it plain, not just the date management wrote down. Whether that's late is for counsel. The gap is yours to report.`,`Some information has rules of its own. What a bank regulator learns in an examination belongs to the regulator, not the bank, and not you if it comes your way. People who hold it can't pass it on without the agency's leave. If you end up with some, your report says it exists and where it went, and the paper goes back where it belongs.`,`Privacy law, record retention, notice terms in contracts: the same habit does for all of them. Find the rule, find what sets it off, and test against both.`,`A few names you should know by their shape. Sarbanes Oxley, SOX, makes the leaders of public companies in the United States answer for the controls over financial reporting, which is why IT general controls get tested every year at listed companies. GDPR covers personal data about people in the European Union, and it can reach a company outside Europe that sells to them. HIPAA covers health information held by health plans, clearinghouses, providers, and the companies that work for them. PCI DSS isn't a law at all. It's the card industry's security standard, written by the card brands, not by any government. ISO 27001 is a standard a company chooses to certify against. Work one. A clinic group moves its patient records to a hosted service and starts taking card payments online. Before you test a single control, check that management has worked out which laws and regulations apply, HIPAA for the records and PCI DSS for the cards, written down what each requires, and named somebody to own each one. If nobody has, that's the first finding, and every test after it is guessing.`,`The common error is treating a promise as optional because no statute names it. Say a software company signs a data protection addendum with every customer, promising encryption and breach notice within three days. No law wrote those terms. The contracts did, so they bind, and they belong in the compliance scope. The opposite error is treating a certificate as proof. An ISO 27001 certificate says an auditor found a management system working, over a stated scope, when they looked. Read the scope. It may cover one data center and not the one you care about. The variation is the rule that moves. Regulatory requirements change, and a company keeps up by giving each one an owner who watches for changes and gets them into policy and systems. Where two countries disagree, about how long to keep payroll records, say, management gets legal advice and writes down which rule it follows and why. Your job is to check that it did. Deciding is theirs.`], terms:[[`Regulatory compliance`,`Meeting the laws and regulations that apply to an organization, which management owns and the auditor tests.`],[`Notification requirement`,`A legal duty to tell a regulator, customer, or other party about an incident within a set time after a trigger.`],[`Confidential supervisory information`,`Non-public information a regulator holds from its supervision, which others may not disclose without its approval.`]], exam:`Management is responsible for compliance with laws and regulations. The auditor identifies applicable requirements and their triggers, tests compliance, and reports exceptions, with legal advice where needed. Restricted information is referred, not reproduced. Contractual standards such as PCI DSS bind by contract and belong in the compliance scope, and a certificate holds only for its stated scope.`},
      {h:`Evidence that lasts`, body:[`Anything you hand to people who'll take it to court should arrive the way it reached you. Keep the original untouched. Take a hash when it comes in, so anyone can check later that it's the same. Work on copies. Write down every time it changes hands: who, when, why, and where it's kept. That record is the chain of custody, and a gap in it is the first thing the other side looks for.`,`Keep your analysis apart from the evidence. Your notes and your theory about who did it go in a separate document with your name on it. Written on the evidence, they become part of it, and every guess has to be explained before the record can be. Send it all through the agreed channel, with an index of what's there.`,`Physical things count as well: a folder, an envelope, the bag it came in. An empty one can tell you where something used to be.`], terms:[[`Chain of custody`,`The documented record of who held evidence, when, and what was done with it, from collection to court.`],[`Hash value`,`A fingerprint of data taken at collection so its integrity can be verified later.`],[`Working copy`,`A verified copy used for analysis so the original stays unaltered.`]], exam:`Preserve originals, verify integrity with hash values, analyze verified copies, and keep a complete chain of custody. Keep analysis separate from evidence, and transfer evidence through formal channels with documentation.`}
    ]
  },
  scenes: [
    { id:`f7s1`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A3`, title:`Key card at 11:44`, q:`Lou's page puts key two at the stair door at 11:44. What does that show?`,
      text:(s,all,G)=>[`Lou's room on the third floor had a table bolted to the floor and a box of tissues nobody had opened. He had a paper cup of coffee he didn't drink. He turned a printed page around and slid it across to me with one finger.`,
        `<prop type="doc" title="Brown Palace door system">Stair door, Tremont side. 23:44:12. Key 2 of 2. Booking: VAUGHN, N.</prop>`,
        `<span class="said" data-who="Lou">"You booked the room at 5:02 on your own card. Two keys,"</span> Lou said. <span class="said" data-who="Lou">"The desk says Ms. Delaney picked up an envelope marked 1A at 11:21. That's key one. No bag on her. No keys. Her phone was in her coat."</span> He let that sit. <span class="said" data-who="Lou">"Your key card opened that stair at 11:44. A key card isn't a hand. My DA wants a hand by Friday."</span>`,
        ...((s.flags.keptcopies||G.keptcopies)?[`He turned a page in his notebook. <span class="said" data-who="Lou">"Meridian's lawyers rang me at seven. They wanted me to know you copied their files to a drive of your own, the day you locked yourself out."</span> I didn't say anything. There wasn't anything to say that would help.`]:[]),
        `<span class="said" data-who="Lou">"So tell me about last night."</span>`,
        `<span class="said" data-who="Nico">"I was at a friend's. From about nine. I fell asleep."</span>`,
        `<span class="said" data-who="Lou">"Friend got a name?"</span>`,
        `I looked at the tissues. If I gave him her name, I'd have to give him her glass. The glass was washed. Upside down on a rack in RiNo. And she'd sewn my hand shut. Twice. <span class="said" data-who="Nico">"Not yet,"</span> I said.`,
        `<span class="said" data-who="Lou">"A friend with no name is a hand with no glove,"</span> Lou said, and wrote it down like weather.`,
        `My mouth still tasted of pennies. I kept that too.`],
      opts:[
        {t:`That I was on the Tremont stairs at 11:44.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`That was what Lou wanted me to say, and I heard it in my own head and stopped. <span class="said" data-who="Nico">"No. It says my card was."</span> Lou wrote that down.`,
          why:`A log entry identifies the credential used, not the person holding it. Treating the two as the same skips the corroboration that attribution needs.`},
        {t:`That a card from my booking opened that door.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"It proves a card,"</span> I said. <span class="said" data-who="Nico">"Not a hand. You said it yourself."</span> Lou wrote that down. I hadn't expected him to. Harper had a memo about it. I heard it in her voice, in that room, plain as the table. <span class="said" data-who="Harper">"A log proves a card, Vaughn, not a person. Make it prove the person, or say it doesn't."</span>`,
          why:`Identification and authentication show which credential was used. Linking that use to a person needs independent corroboration, such as camera footage or proof of who held the credential. Report what the log shows and no more.`},
        {t:`Nothing, until the hotel shows it wasn't copied.`, s:1, d:{trust:0,conf:0,health:1},
          after:`<span class="said" data-who="Lou">"It shows something,"</span> Lou said. He was right. It showed a card from my booking. Not whose hand.`,
          why:`Doubting a log is healthy, but it does show which credential was used. The open question is who held it.`},
        {t:`That someone got into the hotel's door system.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`<span class="said" data-who="Lou">"Who?"</span> Lou said. I didn't have a who. I had a card. That was what the page showed.`,
          why:`Nothing on the page suggests the system was compromised. State what the record shows before reaching for an explanation.`}
      ]},
    { id:`f7s2`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A9`, title:`By Friday`, q:`Lou has one printed line, and the hotel keeps its door records seven days. What do I ask him for?`,
      text:(s,all,G)=>[`<span class="said" data-who="Lou">"Hotel keeps its door records seven days,"</span> Lou said. <span class="said" data-who="Lou">"Cameras, three. The stair camera's got a man in a cap, from above. Six foot, give or take. You're six one."</span> He tapped the page. One line.`],
      opts:[
        {t:`A copy of his page, so I have it in writing.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`He gave me a copy. It was one line. Every other door those keys had touched was still in a hotel server, counting down. I asked him for all of it.`,
          why:`A copy of an extract isn't preservation of the source. Ask for the complete record to be kept, through the investigator, before it's deleted.`},
        {t:`The stair camera's footage, before it rolls off.`, s:1, d:{trust:0,conf:0,health:1},
          after:`<span class="said" data-who="Lou">"Got it already,"</span> he said. The camera was the small thing. The door records were the big one, and they had seven days. I asked him for all of it.`,
          why:`Cameras matter and roll fastest. The door system's full records are evidence too, and they need preserving before they roll.`},
        {t:`The full system, preserved with hashes today.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"Get the hotel to keep all of it,"</span> I said. <span class="said" data-who="Nico">"Every door both keys opened. Today. Hashed."</span> Lou picked up his phone and asked for a preservation letter. <span class="said" data-who="Lou">"Friday,"</span> he said. <span class="said" data-who="Lou">"Your Friday comes before their Monday."</span>`,
          why:`When records may become evidence, check their retention and ask in writing for the full record to be preserved, with integrity controls such as hashes, before routine deletion. One printed line isn't the record.`},
        {t:`Nothing yet. The DA can ask for it by Friday.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Seven days from last night was Monday. Whatever the DA asked for on Friday, somebody would have to find it first. I asked him for all of it.`,
          why:`Waiting on another party's timetable risks routine deletion. Request preservation now, in writing.`}
      ]},
    { id:`f7s3`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A9`, title:`Do Not Disturb`, q:`There's a moon on my lock screen, and I never use it. What do I do with my phone right here?`,
      text:(s,all,G)=>[`Lou took out his own phone and turned it to face me. A photograph of another screen. Hers, in an evidence bag, lit.`,
        `<prop type="text" from="Nico" time="11:31 PM">Running late. Stairs side, 11:45.</prop>`,
        `<span class="said" data-who="Nico">"I didn't send her anything after nine,"</span> I said.`,
        `<span class="said" data-who="Lou">"Your phone did,"</span> Lou said.`,
        `I took it out of my jacket. I didn't unlock it. The moon was still in the corner. Under the time it said Do Not Disturb was on. I had never once turned on the moon. I didn't know where the switch was.`,
        `Lou watched my hands. So did I.`],
      opts:[
        {t:`Unlock it and show Lou the thread, to prove it.`, s:1, d:{trust:0,conf:0,health:1},
          after:`My thumb was on the glass when Lou said, <span class="said" data-who="Lou">"Don't."</span> Every tap would be mine now, on the record. I put it on the table, locked, and took my hands away.`,
          why:`Showing the thread feels like cooperation, but every action on the device alters its records. Leave it as found and let it be examined properly.`},
        {t:`Leave it locked, and tell Lou what it shows.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I put it face up on the table between us and took my hands away. <span class="said" data-who="Nico">"Do Not Disturb is on,"</span> I said. <span class="said" data-who="Nico">"I didn't turn it on. I'm not touching it again."</span> Lou looked at the little moon for a long time. It was the first thing all morning that made him look at me any differently.`,
          why:`A phone that may hold evidence should stay in the state it was found. Describe what's visible and let it be preserved, rather than operating it, which changes its records.`},
        {t:`Screenshot the thread and send it to Nkechi first.`, s:0, flag:`editedmessage`, d:{trust:-3,conf:0,health:-4},
          after:`I did it before I'd thought. Screenshot, send, done, four seconds, and every one of them a new record on the phone with my thumb on it. Lou watched me do it. <span class="said" data-who="Lou">"Okay,"</span> he said, and wrote something down. I put the phone on the table and took my hands away.`,
          why:`Screenshots and forwards create new records on the device and copies stripped of context. Evidence on a phone should be preserved as found and examined by someone else.`},
        {t:`Turn the moon off and see what else I missed.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`I reached for it. Then I saw what I'd be doing: changing the one setting that said something was wrong. I left the moon on and put the phone down.`,
          why:`Changing a device's settings destroys the state that shows what happened. Leave it as found.`}
      ]},
    { id:`f7s4`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5B6`, title:`Image it first`, q:`Lou wants ten minutes with my phone. Nkechi has an evidence bag. What do I tell them?`,
      text:(s,all,G)=>[`The door opened without a knock. Nkechi Obi, in her navy parka, with a clear evidence bag already in her hand. She'd been behind the glass the whole time. Of course.`,
        `<span class="said" data-who="Lou">"I'll go through it now,"</span> Lou said, to her, not me. <span class="said" data-who="Lou">"Ten minutes."</span>`,
        `<span class="said" data-who="Nkechi">"It's a federal question too,"</span> Nkechi said. She looked at me. <span class="said" data-who="Nkechi">"It's your phone, Mr. Vaughn. You can say no."</span>`],
      opts:[
        {t:`Let Lou go through it now, with me sitting here.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Lou reached for it. Nkechi didn't move. <span class="said" data-who="Nkechi">"Then it's his ten minutes in the evidence,"</span> she said. Lou took his hand back. I signed her consent form, and she bagged it.`,
          why:`Browsing a device changes it and puts the investigator's actions into the evidence. Preserve it first with a forensic image, then examine the copy.`},
        {t:`Keep it until I've spoken to a lawyer tonight.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`<span class="said" data-who="Lou">"Then it's yours till tonight,"</span> Lou said, and wrote down the time. Every hour it sat in my pocket was an hour I'd have to explain. I signed her consent form, and she bagged it.`,
          why:`Taking legal advice is sensible, but holding evidence that's already in question leaves a gap in its custody. Have it preserved now.`},
        {t:`Turn it off, then hand it over with the code.`, s:1, d:{trust:0,conf:0,health:1},
          after:`<span class="said" data-who="Nkechi">"Leave it on,"</span> Nkechi said. <span class="said" data-who="Nkechi">"Off, it locks harder and forgets things."</span> I signed her consent form, and she bagged it as it was.`,
          why:`Handing it over is right. Powering it down can lose volatile data and lock its encryption. Preserve it as it is.`},
        {t:`Have it imaged before anyone opens it, me included.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"Image it first,"</span> I said. <span class="said" data-who="Nico">"Before anybody opens it. Me too."</span> I signed her consent form with a pen that skipped. She sealed the bag, wrote the time across the seal, 8:41, with her initials, and had me initial beside them. Lou watched the bag the way you'd watch somebody walk off with your dog. Then he shrugged one big shoulder. <span class="said" data-who="Lou">"Friday,"</span> he said.`,
          why:`Digital evidence is preserved before it's analyzed: a forensic image made by a qualified examiner and verified with a hash, the original kept unaltered, and every handover logged. Nobody, the owner included, works on the original.`}
      ]},
    { id:`f7s5`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A9`, title:`Find my`, q:`Somebody just located my phone from another device, and Nkechi says turn it off. What do I do?`,
      text:(s,all,G)=>[`In the corridor she said it without slowing down. <span class="said" data-who="Nkechi">"You're not under arrest. Nobody's stopping you leaving. I'd leave this way."</span>`,
        `This way was a fire door by evidence intake and a lot full of cars with no markings. <span class="said" data-who="Nkechi">"There's a gray Tahoe on Cherokee Street,"</span> she said. <span class="said" data-who="Nkechi">"It's been there since ten to eight."</span>`,
        `Her car smelled of cold coffee. The bag sat on the console between us. At 8:52 my phone lit up inside the plastic, and two notices stacked on the lock screen. I could read the top one.`,
        `<prop type="doc" title="Lock screen, 8:52 AM">This phone was located from another device.</prop>`,
        `My account. Not my device. At the end of the lane a gray Tahoe rolled across the gap between two buildings, slow, and went out of sight.`,
        `<span class="said" data-who="Nkechi">"Turn it off,"</span> Nkechi said.`],
      opts:[
        {t:`Switch it off now, the way she says.`, s:1, d:{trust:0,conf:0,health:1},
          after:`I reached for the bag. Then I stopped. Off, it would lock and forget. <span class="said" data-who="Nico">"Have you got a pouch?"</span> I said. She had one in the trunk, and the fabric took the glow.`,
          why:`Powering off stops the tracking, but a device that's evidence can lose volatile data and lock harder. Cut it off from every network and keep it on.`},
        {t:`Turn off location sharing in its settings.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Through an evidence bag, with my passcode, in front of an FBI agent? Every tap would be one more thing changed. I asked her for a pouch. She had one in the trunk.`,
          why:`Changing settings alters the device and its records, and anyone with the passcode can change them back. Isolate it instead.`},
        {t:`Seal it in a signal blocking pouch, still on.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"Have you got a pouch?"</span> I said. <span class="said" data-who="Nico">"The kind nothing gets through."</span> She looked at me. Then she got out and came back from her trunk with a gray fabric sleeve. The screen glowed through the plastic a second longer, and then the fabric took it. Whoever was looking for me had just lost me. <span class="said" data-who="Nkechi">"Lou said you'd argue,"</span> she said. The Tahoe didn't come back around.`,
          why:`A mobile device that's evidence should be cut off from every network, in a shielded pouch, so nobody can track, change, or wipe it remotely, and kept powered so its state isn't lost. Changing its settings alters the evidence.`},
        {t:`Erase it from my account before they find me again.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`<span class="said" data-who="Nkechi">"And everything on it,"</span> Nkechi said. The text included. I asked her for a pouch. She had one in the trunk.`,
          why:`A remote wipe destroys the evidence along with the risk. Isolate the device and preserve it.`}
      ]},
    { id:`f7s6`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A2`, title:`Company phone`, q:`It's Meridian's phone, and Meridian's system erases it at six tonight. What do I do?`,
      text:(s,all,G)=>[`She didn't start the car. She took a little notebook out of her parka. She didn't have to look for the page.`,
        `<span class="said" data-who="Nkechi">"Friday, March 12, 7:31 AM,"</span> she read. <span class="said" data-who="Nkechi">"Have you seen Ms. Delaney since the ninth. No."</span> She turned back a page. <span class="said" data-who="Nkechi">"Thursday, March 11, ten o'clock. Ms. Delaney told me she'd met you at a bar on Larimer the night before. I hadn't asked."</span>`,
        `She closed it. I'd known she knew. I hadn't known she'd known while I was saying it.`,
        `<span class="said" data-who="Nkechi">"She came in with a lawyer who told her not to,"</span> Nkechi said. <span class="said" data-who="Nkechi">"She answered everything. I liked her."</span> She looked down the lane where the Tahoe had been. <span class="said" data-who="Nkechi">"Why a room, Mr. Vaughn? Not my office. A room."</span>`,
        `I opened my mouth. The true answer was right there. I'd hoped. A table by a window. Two chairs. One bed I hadn't looked at for long. I'd hoped, and she'd walked into a stairwell because of it.`,
        `I closed my mouth. She waited. She was good at it. A bus went by on 14th and the whole car hummed with it.`,
        `<span class="said" data-who="Nico">"She broke her nose in a race when she was fifteen,"</span> I said. It was all that would come out. <span class="said" data-who="Nico">"She finished the run. They had to cut her goggles off at the bottom."</span>`,
        `Nkechi didn't write that down. That was the only kind thing anyone did for me that day, and I don't think she meant it as one.`,
        `<span class="said" data-who="Nkechi">"That's the DA's question,"</span> she said. <span class="said" data-who="Nkechi">"Have a better answer by Friday."</span> Then she nodded at the pouch. <span class="said" data-who="Nkechi">"The other notice."</span>`,
        `<prop type="doc" title="Lock screen, 8:52 AM">Meridian device management: this device will be erased at 6:00 PM today.</prop>`,
        `It was Meridian's phone. I'd never bought one of my own. Meridian paid the bill, and I'd put my whole life on it. Seven days after a suspension, their policy took the phone back to a blank box, and nobody had told the policy about Harper.`],
      opts:[
        {t:`Put it under a hold through Meridian's counsel.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I used her phone, with her listening. Meridian's general counsel picked up on the second ring, and I said it the way you'd write it. The device. Its number. The erase set for six. A legal hold, in writing by ten, and that the FBI had it, imaged on my consent, sealed at 8:41. <span class="said" data-who="woman">"We'll suspend it,"</span> she said.`,
          why:`A company device that may hold evidence is the company's asset and the company's record. Its owner, through counsel, suspends routine disposal such as a scheduled wipe under a legal hold. That keeps the device and the records about it, not just the handset.`},
        {t:`Trust the pouch to keep the erase from reaching it.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The pouch would stop the order reaching the phone. It wouldn't stop Meridian's own system closing the phone's record at six. I called Meridian's general counsel on Nkechi's phone, and she agreed to suspend it.`,
          why:`Isolation protects the handset, but the owner's systems still hold records about the device and would close them at six. A legal hold through the owner's counsel covers both.`},
        {t:`Ask Meridian's help desk to cancel the erase.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`The help desk would open a ticket and close it at six. Holds go through counsel. I called Meridian's general counsel on Nkechi's phone, and she agreed to suspend it.`,
          why:`A help desk request isn't a legal hold. Preserving a company's records goes through counsel, in writing, so it binds every system that holds them.`},
        {t:`Pull its SIM card so the order can't arrive.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`<span class="said" data-who="Nkechi">"And open the bag?"</span> Nkechi said. I'd be changing the evidence to save it. I called Meridian's general counsel on her phone instead, and she agreed to suspend it.`,
          why:`Altering a device to stop a wipe changes the evidence. Ask the owner to suspend the wipe under a legal hold.`}
      ]},
    { id:`f7s7`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5B6`, title:`Locker 13`, q:`Her notebook's on the shelf, and whoever has her keys is on the way. How do I take it?`,
      text:(s,all,G)=>[`Before she hung up, the general counsel said one more thing. <span class="said" data-who="woman">"I said we'd return to Thursday, Mr. Vaughn. The colo has filed a trespass complaint with Aurora police. Meridian won't be standing in front of it."</span> Nkechi took her phone back and looked at me like she was adding a line to a column.`,
        `She let me out at Colfax and Broadway at 9:30 with a receipt for my phone and nothing else. At a Walgreens I bought a prepaid phone and a card for it. Sixty four dollars. I noticed. I gave the number to Nkechi and to Lou, and then I stood on the corner with my keys in my fist, because I didn't know what else to hold.`,
        `Her key was on the ring. Small and brass, with a red plastic tag that said 13. She'd put it on my ring herself in October, in a bar, laughing. <span class="said" data-who="Harper">"If I fall off something, bring this. Before my father gets my stuff."</span>`,
        `Bring.`,
        `No bag on her. No keys. Whoever had her keys had locker 13.`,
        `I took the first cab on Broadway. At 10:52 I was at the front desk of her climbing gym on Brighton Boulevard, and the kid behind it found her account on his screen. The lockers were behind a turnstile the desk had to buzz you through, members and guests only. <span class="said" data-who="man">"You're on her guest list,"</span> he said. <span class="said" data-who="man">"Since October. She said you'd never come."</span>`,
        `Since October. I'd meant to. I'd had a reason every week not to, and every one of them had been about me.`,
        `Locker 13 was at the end of the row. Her shoes in a clear zip bag. Her chalk bag. A hoodie that smelled like her. Taped inside the door, a note in her blocky capitals. <b>IF YOU'RE READING THIS I FELL OFF SOMETHING. DON'T TOUCH MY SHOES.</b>`,
        `I laughed. Out loud, alone in a locker room, one bark, and then I couldn't stop, and then I could.`,
        `Under the hoodie was a black notebook with a rubber band around it. Harper had a memo for this, and I heard it with her chalk on my fingers. <span class="said" data-who="Harper">"Keep the original untouched, Vaughn. Work on copies, and write down every hand it passes through."</span>`],
      opts:[
        {t:`Take it and read it through somewhere safe.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Read it where, and in whose hands? Every page I turned on the original would be one more thing to explain. I put it back on the shelf, photographed it where it lay, and sealed it.`,
          why:`Working on an original risks changing it. Photograph it in place, seal and log it, and work from copies.`},
        {t:`Photograph it in place, then seal it with the time.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I photographed the locker as it was, door open, note and all. Then the notebook on the shelf. Then I opened it and shot every page with writing on it, forty one of them, fast, the prepaid's little shutter clicking in the empty room. Copies to read. The original went into the clear bag her shoes had been in. I pressed the seal and wrote across it with a marker from her chalk bag. <b>H. Delaney notebook, locker 13, 10:55, N. Vaughn.</b>`,
          why:`Evidence should be documented where it's found, then sealed, labeled, and logged with the time and the holder, so its chain of custody starts at the shelf. Work from copies, and keep the original intact. Then get it to the investigators as soon as you can. Sealing evidence doesn't make it yours to keep, and every hour you hold it is a gap you'll have to explain.`},
        {t:`Tear out the pages that matter, and leave the rest.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`And decide, standing in a locker room, which of her pages mattered? A notebook with pages missing is a notebook somebody edited. I photographed it where it lay and sealed it whole.`,
          why:`Removing parts of evidence alters it and invites the question of what was taken. Preserve it whole.`},
        {t:`Leave it here and call Lou to come and collect it.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Lou was twenty minutes away, and whoever had her keys was closer. A shelf in an unlocked room isn't custody. I photographed it where it lay and sealed it.`,
          why:`Leaving collection to investigators is often right. When the evidence is at risk of being taken, document it, seal it, and log who holds it.`}
      ]},
    { id:`f7s8`, storyQuiet:true, domain:`Governance and Management of IT`, task:`2A1`, title:`Her notebook`, q:`Half her notebook is her agency's examination work. What do I do with those pages?`,
      text:(s,all,G)=>[`Out at the desk, a man's voice. Flat. Front Range. <span class="said" data-who="Wade">"Locker thirteen,"</span> he said. <span class="said" data-who="Wade">"My wife's. She lost her key."</span>`,
        `I knew that voice from two words in a dark stairwell.`,
        `<span class="said" data-who="man">"Let me check,"</span> the kid said. I went the other way, past the bouldering cave, through a fire door that screamed, into the alley at 10:56. Four minutes. I'd beaten him by four minutes.`,
        `I was a block down Brighton, walking fast, when an engine changed gear behind me. The Tahoe came out of the gym's lot with no lights, across two lanes. I went for the gap between a parked van and a delivery truck. The mirror caught me under the right arm. I heard the mirror break, and I heard something in me make the same sound. Then the van was against my face and I was sitting in the gutter, and the Tahoe was gone down Brighton, and a woman with a dog was asking if I was okay, over and over.`,
        `I couldn't get a whole breath. Half of one. I put my hand inside my jacket. The bag was there. The seal was there.`,
        `<span class="said" data-who="woman">"I'm calling 911,"</span> the woman said. The dog was licking my wrist.`,
        `<span class="said" data-who="Nico">"Don't,"</span> I said. <span class="said" data-who="Nico">"Please. I'm okay."</span> An ambulance meant a report. A report meant Lou. Lou meant a pat down, her notebook in his property room by one, and her meeting nobody's. I got up the way you get up after a bad fall on ice, in pieces, the hands first. She watched me go with her phone still in her hand.`,
        `I sat on the loading dock behind a brewery that wasn't open yet, my back against the roll door, and read her pages off the prepaid's little screen. My ribs ground every time I scrolled.`,
        `Trail code, pages of it. Two first names, Leah and Mireille, with dates in February. One line circled twice: <b>L., Fulton St, Wed 8:15, if I can't.</b> Folded into the back, a crooked photocopy of a Lattice Clearing page from 1994, its bottom cut off by the copier glass, one name blacked out so hard the pen had gone through. Under it, in her hand: <b>Found in Dad's study. Somebody got here first.</b>`,
        `An empty folder at Granite had said C.D. I didn't think it. I made a point of not thinking it.`,
        `The rest was her agency's work. Meridian and Pellridge in her examiner's shorthand, page after page, everything she'd never been allowed to tell me.`],
      opts:[
        {t:`Post the photos where nobody can bury them.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`I had the page open to do it. Then I thought about whose they were. Not mine. Not even hers. Her agency's. I wrote to her agency's Inspector General instead.`,
          why:`Confidential supervisory information belongs to the agency and can't be disclosed without its approval. Refer it to the proper authority rather than publishing it.`},
        {t:`Black out her agency's pages, and use the rest.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Blacking them out would still be me deciding what of hers the world saw. I wrote to her agency's Inspector General.`,
          why:`Redacting it yourself still means handling and judging restricted material. Refer it to the agency and let the agency decide.`},
        {t:`Tell her agency's Inspector General, and hold it.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`At 11:40 I wrote to her agency's Inspector General from the prepaid, one thumb, because my right arm wouldn't lift. That I held a sealed notebook of Harper Delaney's with her agency's examination work in it. That I'd photographed it to keep it safe and wouldn't read those pages again. That I'd give the original to whoever they named, and that my photographs of those pages were on one phone, shared with no one, theirs to have destroyed. Her work. Her agency. Her name on it. Then I sat against the roll door and breathed in halves.`,
          why:`An auditor who comes to hold a regulator's confidential supervisory information tells the proper authority it exists and where it is, without reproducing it. The agency decides what happens to its information. Where the material also points to possible wrongdoing at the agency, its Inspector General is a proper channel. The agency's pages go back on the agency's terms. The notebook itself is evidence in a death, and the people investigating it need to know you have it.`},
        {t:`Give her agency's pages to Henry for the claim.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Henry would know what they meant and couldn't lawfully use a word of them. They weren't mine to give. I wrote to her agency's Inspector General.`,
          why:`Passing restricted supervisory material to a third party is still disclosure, whatever the purpose. Refer it to the agency.`}
      ]},
    { id:`f7s9`, storyQuiet:true, domain:`Governance and Management of IT`, task:`2A1`, title:`Proffer`, q:`The prosecutor's letter wants any Meridian documents I hold. What do I bring on Thursday?`,
      text:(s,all,G)=>[`At 12:12 the prepaid rang. Two people had the number.`,
        `<span class="said" data-who="Conrad">"Lou Mancuso gave me this,"</span> Conrad said. <span class="said" data-who="Conrad">"I asked him to."</span> Lou had given my number to the dead woman's father. Rich men ask, and people find they've already said yes.`,
        `He sounded like a man who'd been awake since four and told the same thing over and over by people paid to say it gently. Three weeks ago I'd heard him out of breath on top of Aspen Mountain, happy about it. This was the same voice with the floor gone.`,
        `<span class="said" data-who="Conrad">"They called you first,"</span> he said. <span class="said" data-who="Conrad">"She had you down. Not me. I found that out from a detective at five in the morning."</span> I didn't say anything. There wasn't anything in me that wouldn't have been a lie or worse.`,
        `<span class="said" data-who="Conrad">"I'm going to bury her, son,"</span> he said. <span class="said" data-who="Conrad">"Let me do one thing for you first. She'd want you safe. The plane's at Centennial."</span>`,
        `Her meeting was tomorrow at 8:15 in New York, and nobody alive knew to keep it but me. The man with her keys had my address and my face. A commercial flight puts your name on a list, and every list I'd been on that month, somebody had read. I knew all that. I also knew I'd never once said no to that house, and I knew it while I was saying yes.`,
        `In the cab to Centennial, at 12:58, an email came to my own address from an Assistant United States Attorney I'd never heard of.`,
        `<prop type="email" from="Assistant US Attorney, District of Colorado" subject="Proffer" time="12:58 PM">Thursday, 10 AM. Please bring any documents relating to Meridian Clearing in your possession.</prop>`,
        `A gray SUV sat behind us on I-25 for six miles. It wasn't a Tahoe. It was a Highlander with a kid's bike on the back. I watched it until it was gone anyway, holding my side.`],
      opts:[
        {t:`My own account. Meridian's records by subpoena.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I wrote back from the cab with one thumb. I'd come on Thursday with my own account of what I'd seen and done, with a lawyer beside me, once I had one. Meridian's records were Meridian's, and the way to them was a subpoena to its counsel, who'd put them under hold already. I sent it at 1:04. The driver looked at me in the mirror, holding my side like that, and turned the radio down.`,
          why:`Client records are disclosed under legal process through the proper channel, not from an auditor's own copies. Give fully what's yours to give, your own account, and route the organization's records through its counsel.`},
        {t:`Whatever Meridian files I still have on me.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`They weren't mine. They were Meridian's, and the way to them was a subpoena to Meridian's counsel. I wrote back that I'd bring my own account.`,
          why:`An auditor's copies of client records aren't the auditor's to hand over. Records go under legal process through the client's counsel.`},
        {t:`Meridian's files, if they'll drop the warrant talk.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`I typed it and looked at it. A trade, with somebody else's records. I cleared it and wrote that I'd bring my own account.`,
          why:`Bargaining with confidential client information is a breach of the trust it was given in, and offering it to prosecutors as a trade is worse.`},
        {t:`Nothing at all until they serve me a subpoena.`, s:1, d:{trust:0,conf:0,health:1},
          after:`My own account was mine to give. Holding that back would only slow down the people trying to find out who'd killed her. I wrote that I'd bring it.`,
          why:`Protecting client records is right. Refusing to give your own account, which is yours to share, isn't required.`}
      ]},
    { id:`f7s10`, storyQuiet:true, domain:`Auditing Process`, task:`1A1`, title:`The jet`, q:`I'm about to board Conrad Delaney's jet. What do I tell Nkechi before I go up the stairs?`,
      text:(s,all,G)=>[`Centennial at 1:40. The private side was a low building with leather chairs and a bowl of green apples nobody ate. I took one and didn't eat it either. I couldn't remember the last thing I'd eaten.`,
        `The jet sat on the apron with its stairs down, white with a thin blue line, and I knew it. I'd flown on it once, at sixteen, to a race in Utah. I'd worked out the cost of the fuel on a napkin and felt sick.`,
        `The pilot came down the stairs. <span class="said" data-who="man">"Mr. Vaughn? Mr. Delaney's guest. Wheels up at two."</span>`,
        `Conrad wasn't on board. His plane, his pilot, his apples. That was how it had always worked. He was never in the room when he paid for something. He just paid.`,
        `Twenty minutes. I stood on the apron with the prepaid in my good hand and the wind coming off the plains, and I thought about who else ought to know whose stairs these were.`],
      opts:[
        {t:`That I'm going east today, and nothing about how.`, s:1, d:{trust:0,conf:0,health:1},
          after:`I started to say it that way. Then I said the rest: whose plane, and what he'd paid for, all my life.`,
          why:`Telling her you're traveling is a start. The tie itself, who's paying and what he's paid for before, is what she needs to weigh it.`},
        {t:`Nothing until I land and can say it to her face.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`From New York it would read as running. I called her from the apron and told her whose plane, and what he'd paid for.`,
          why:`A disclosure comes before the act it concerns, while it can still be weighed.`},
        {t:`That Conrad offered, and he can tell her the rest.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Conrad wasn't the one with the conflict. I was. I called her and told her myself.`,
          why:`The person with the relationship discloses it. Leaving it to someone else hides who's accountable.`},
        {t:`Whose plane it is, and what he's paid for.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I called her. <span class="said" data-who="Nico">"I'm flying to New York at two on Conrad Delaney's plane,"</span> I said. <span class="said" data-who="Nico">"Harper's father. He paid my race fees from when I was nine. He wrote my college letter. He paid my last year. You should know whose plane I'm on."</span> I'd never said the last part out loud to anyone. Not to my mother. A long pause. <span class="said" data-who="Nkechi">"Thank you, Mr. Vaughn,"</span> Nkechi said. Then: <span class="said" data-who="Nkechi">"Friday."</span>`,
          why:`When a relationship could impair objectivity, in fact or in appearance, disclose it promptly to the people who need to know and let them weigh it. Here that's the investigator, before the trip, with the facts of the tie.`}
      ]},
    { id:`f7s11`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5A3`, title:`Two keys, one name`, q:`Both keys on my booking carry my name. What would show who held key two at 11:44?`,
      text:(s,all,G)=>[`Wheels up at 2:03. Cream leather. A cut glass tumbler sat empty in the cupholder by my knee, and I turned it upside down so I wouldn't have to look into it.`,
        `I hadn't told Nkechi about the notebook. It was in my jacket, sealed, against my ribs. A dead woman's notebook, out of a murder case, on its way to New York with the man whose key opened her stair. I knew what a prosecutor would call that. Evidence, withheld. I hadn't said a word about it.`,
        `Somewhere over eastern Colorado the plane's wifi woke the prepaid.`,
        `<prop type="text" from="Nkechi" time="2:47 PM">Examiner's first pass. Unlocked with your passcode 11:02 PM and 11:30 PM. Do Not Disturb on 11:02. Message sent 11:31.</prop>`,
        `I read it until the words came apart. Then I tried to hear the voicemail without the phone. I had the words. I couldn't get her breath right, the quick part before my name, and that scared me more than the text did.`,
        `So I did what I do. I made a list.`],
      opts:[
        {t:`The booking itself. My name, my card, my room.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`The booking showed I'd paid. It didn't put my hand on the door. I made a list of where key two had been, hour by hour.`,
          why:`A booking or account shows who owns a credential, not who used it at a given moment.`},
        {t:`The desk's record of when key two was cut.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The encoder would say when it was cut. Not who carried it after. I made a list of where key two had been, hour by hour.`,
          why:`The cut record dates the credential, but attribution needs evidence of who held it when it was used.`},
        {t:`Something that puts a person with key two then.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`Key two. In my jacket at five, inside pocket, under the tape. The jacket over Sienna's chair from nine. Me on her couch from 10:14 with my eyes shut, and a man in a cap on the stair camera at 11:44. Somebody had my key between 10:14 and 11:44. Somebody had my passcode at 11:02. One other person had been in that loft at 11:02. I put the list down on the leather. I picked it back up. It said the same thing. She'd knotted my tie. She hadn't asked where downtown. She'd washed the glasses. <span class="said" data-who="Sienna">"I like you more than I was supposed to,"</span> she'd said on Sunday, into my shoulder, and I'd asked supposed to by who, and she'd said by me. I'd carried it around all Monday like something warm in my pocket. I sat with a list in my lap and heard it again, and it was a different sentence.`,
          why:`A credential log names the account or booking, not the hand. Attributing its use to a person needs independent evidence: who held the credential and when, and anything, like a camera, that puts a person with it at the moment it was used.`},
        {t:`My word, and Sienna's, that I was asleep there.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`My word was what Lou already had. Hers I hadn't given him. I made a list of where key two had been, hour by hour.`,
          why:`Statements from interested parties are the weakest evidence of who used a credential. Look for independent records.`}
      ]},
    { id:`f7s12`, storyQuiet:true, domain:`Auditing Process`, task:`1B3`, title:`His own sent message`, q:`My statement for Thursday has to cover the 11:31 text. How do I put it in?`,
      text:(s,all,G)=>[`Over Nebraska the pilot came back with a satellite phone. <span class="said" data-who="man">"Mr. Delaney, for you."</span>`,
        `I took it. <span class="said" data-who="Conrad">"Are you all right, son?"</span> Conrad said. The voice with the floor gone. <span class="said" data-who="Conrad">"The police have her things. They won't say when I get them."</span> A breath. <span class="said" data-who="Conrad">"Did she leave anything with you? Anything of hers. I'd like something of hers."</span>`,
        `The notebook was against my ribs, sealed, with her name on it in my handwriting. <span class="said" data-who="Nico">"No,"</span> I said. <span class="said" data-who="Nico">"I'm sorry."</span> It came out easy. It always did.`,
        `I gave the pilot back his phone and put my forehead on the window. The ground was brown squares going on forever.`,
        `By Friday it would be out of me, whatever it was. A tox screen meant a needle in Lou's building and a name for the glass. I hadn't said the name. I hadn't asked for the needle. Four days. Less.`,
        `3:12 on March 5, Harper's login on my floor, an hour before a man in a Pellridge fleece walked away from a console signed in to an account six people shared. 3:12 on March 15, my badge at the cage. 3:12 this morning. Six names on that account. One hand, all three times.`,
        `Why a room. Thirty thousand feet up, with nobody to hear it, I let myself answer. Because I'd hoped. Because I'd stood in that room at five o'clock and looked at the bed for exactly as long as I could stand to, and then gone down and walked around the block twice so I wouldn't have to know what I'd been hoping. That was the answer. It wasn't one I could give the DA. It wasn't one I could give anybody.`,
        `Then the statement. The prosecutor wanted Thursday. I had a legal pad from the galley and a pen, and the text had to go in it.`],
      opts:[
        {t:`Name Sienna as the sender, then quote the text.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Her name as the sender would be a guess wearing a fact's coat. I knew she'd been there at 11:02. I didn't know whose thumb it was. I wrote the text as it was, and kept the guess on its own page.`,
          why:`Naming a sender you didn't see states an inference as a fact and accuses someone on a guess. Quote what was found and label conclusions as conclusions.`},
        {t:`Word for word with its times, guesses kept apart.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I wrote it the way it was. <b>At 11:31 PM a text was sent from my phone to Harper Delaney. Running late. Stairs side, 11:45.</b> Then the times, all of them. Where I'd been, and whose loft. My hand stopped on her name for a long time, and then it wrote it, as a place, like a time. On a separate page, under its own heading, what I didn't know and what I thought, labeled as that. The first page damned me. It was supposed to. I said it to myself eleven times, running late, stairs side, and my hand wrote it the same way every time.`,
          why:`Evidence goes in as found, complete and unaltered, even when it hurts the person presenting it. Observations are stated as observations, and inferences are labeled and kept apart.`},
        {t:`Leave it out until the examiner's report is final.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Leave out the one thing in it that mattered? I wrote it the way it was, word for word.`,
          why:`Leaving out known, relevant evidence because it's unfavorable misleads. Include it as found.`},
        {t:`Describe it as a message that I didn't write.`, s:1, d:{trust:0,conf:0,health:1},
          after:`A message I didn't write, put that way, was a story about a text. The words were the evidence. I wrote them the way they were.`,
          why:`Saying you didn't write it is honest, but a paraphrase replaces the evidence with a description. Quote it exactly, with its times.`}
      ]}
  ],
  drills:[
    {after:`f7s12`, title:`Read it backward`, setup:[`Harper's night, from the records I had on the plane, all Mountain Daylight Time. Do Not Disturb went on on my phone at 11:02 PM on Monday, March 22. The text went at 11:31. The stair door opened on key two at 11:44. She called me at 11:48. She was found at 3:40 AM on Tuesday. I did the sums because there was nothing else my hands could do.`], fields:[{label:`Minutes from Do Not Disturb to the text`, answer:29, tol:0},{label:`Minutes from the text to the stair door`, answer:13, tol:0},{label:`Hours from Do Not Disturb to when she was found (one decimal)`, answer:4.6, tol:0.05},{label:`Percent of that window gone before her call (one decimal)`, answer:16.5, tol:0.05}], solution:[`11:02 to 11:31 is 29 minutes. That's how long the phone sat silent before anyone used it.`,`11:31 to 11:44 is 13 minutes. The text named 11:45, and the door opened a minute early.`,`11:02 PM to 3:02 AM is 4 hours. 3:02 to 3:40 is 38 minutes more, so 4 hours 38 minutes, which is 278 minutes. 278 ÷ 60 = 4.63, so 4.6 hours.`,`11:02 to 11:48 is 46 minutes. 46 ÷ 278 = 0.1655, so 16.5 percent. Read it backward like an incident: the first sign is where the window starts, not the first call for help.`]}
  ],
  exercise: { after:`f7s8`, title:`Which phase?`, intro:`<span class="said" data-who="Harper">"Four phases, Vaughn,"</span> Harper said on the memo. <span class="said" data-who="Harper">"Know which one you're standing in, or you'll do the right thing at the wrong time."</span> Put each action in its incident response phase.`,
    items:[
      {prompt:`Write the plan, name the team, and agree who rings the bank at four in the morning.`, choices:[`Preparation`,`Detection and analysis`,`Containment, eradication and recovery`,`Post-incident activity`], answer:0, why:`Everything done before an incident, so the team is ready. Preparation.`},
      {prompt:`An approver reports a file showing an approval they never gave. Decide whether it's an incident, and how serious.`, choices:[`Preparation`,`Detection and analysis`,`Containment, eradication and recovery`,`Post-incident activity`], answer:1, why:`Noticing an event and triaging it. Detection and analysis.`},
      {prompt:`Take the encrypted replica off the network so it can't reach anything else.`, choices:[`Preparation`,`Detection and analysis`,`Containment, eradication and recovery`,`Post-incident activity`], answer:2, why:`Limiting the spread is containment.`},
      {prompt:`Bring settlement back from a clean source and watch it closely for a week.`, choices:[`Preparation`,`Detection and analysis`,`Containment, eradication and recovery`,`Post-incident activity`], answer:2, why:`Restoring operations from clean sources, with monitoring, is recovery.`},
      {prompt:`Meet within days of closing it, write down what went wrong, and change the plan's definition of an incident.`, choices:[`Preparation`,`Detection and analysis`,`Containment, eradication and recovery`,`Post-incident activity`], answer:3, why:`The lessons learned review and plan update. Post-incident activity.`},
      {prompt:`Run a tabletop exercise on a ransomware scenario every year.`, choices:[`Preparation`,`Detection and analysis`,`Containment, eradication and recovery`,`Post-incident activity`], answer:0, why:`Testing the plan before anything happens keeps the team ready. Preparation.`}
    ]},
  quiz: [
    {q:`An IS auditor finds evidence of a possible illegal act by a department manager. To whom should it FIRST be reported?`, opts:[`The manager involved`,`The external regulator`,`Management above them`,`The manager's own staff`], a:2, why:`Report to an appropriate level above those involved, in a timely manner, without alerting the people implicated.`, task:`1A1`, domain:`Auditing Process`},
    {q:`An auditor suspects that all levels of management are involved in an irregularity. Who should receive the report?`, opts:[`Those charged with governance`,`The chief executive`,`The chief financial officer`,`The company's external auditor`], a:0, why:`If management at every level may be involved, report confidentially to those charged with governance, such as the board or audit committee, subject to applicable law.`, task:`1A1`, domain:`Auditing Process`},
    {q:`After full testing, the evidence neither confirms nor rules out a significant matter. How should the auditor report it?`, opts:[`Leave it out until it's resolved`,`Report it as established`,`Not established, with what remains`,`Give the most likely explanation`], a:2, why:`Report what the evidence supports, say the matter isn't established, and name the evidence that could resolve it. Omitting or overstating it misleads. Review of chapter 3.`, task:`1B5`, domain:`Auditing Process`},
    {q:`Who is PRIMARILY responsible for an organization's compliance with laws and regulations?`, opts:[`Management`,`The IS auditor`,`The regulator`,`The external auditor`], a:0, why:`Management is responsible for compliance. The auditor identifies applicable requirements and tests and reports on compliance.`, task:`2A1`, domain:`Governance and Management of IT`},
    {q:`An auditor comes into possession of a regulator's confidential examination workpaper. What is the BEST action?`, opts:[`Quote it in the audit report`,`Give it to the auditee's counsel`,`Destroy it without telling anyone`,`Refer it to the proper authority`], a:3, why:`Confidential supervisory information belongs to the regulator and can't be disclosed without its approval. Refer it through counsel rather than reproducing it.`, task:`2A1`, domain:`Governance and Management of IT`},
    {q:`Who should move tested code into production?`, opts:[`The developer who wrote it`,`The business user who asked`,`A separate release function`,`The vendor's test team`], a:2, why:`Segregating release from development means no one can write and install a change alone. Review of chapter 6.`, task:`3B2`, domain:`Acquisition and Implementation`},
    {q:`A fraud scoring model will be retrained every month on new data. Which control is MOST important to design in?`, opts:[`Retraining by the data scientist alone`,`A bigger training set every month`,`Test and approve each version first`,`Faster servers for the model`], a:2, why:`A retrained model is a changed program. Each version should be tested against known results and approved before use, with its version recorded against the decisions it makes. More data doesn't make a version correct. Review of chapter 8.`, task:`3A4`, domain:`Acquisition and Implementation`},
    {q:`An application runs on an operating system whose vendor support ended last year. What is the IS auditor's PRIMARY concern?`, opts:[`The license may need to be renewed`,`New weaknesses won't be patched`,`The system may begin to run slowly`,`Staff may need retraining on it`], a:1, why:`Once support ends, the vendor stops issuing fixes, so weaknesses found afterward stay open. That risk has to be formally accepted or reduced with compensating controls.`, task:`4A1`, domain:`Operations and Resilience`},
    {q:`Management keeps an unsupported server because its application can't be moved. What should the IS auditor expect to find?`, opts:[`A note about it in the server's change log`,`An extended warranty on all the hardware`,`A signed risk acceptance and mitigations`,`A plan to retrain the server's main users`], a:2, why:`Running unsupported technology can be a fair business decision, but it should be a documented risk acceptance by management, with compensating controls such as isolation and extra monitoring.`, task:`4A1`, domain:`Operations and Resilience`},
    {q:`Which is the MOST important foundation for IT asset management?`, opts:[`A barcode tag on every laptop`,`A discovery tool on the network`,`A fixed replacement cycle`,`A full inventory with named owners`], a:3, why:`Everything else, from licensing and patching to monitoring and disposal, depends on knowing what assets exist and who is accountable for each.`, task:`4A2`, domain:`Operations and Resilience`},
    {q:`An IS auditor wants to test whether the asset inventory is complete. Which approach is BEST?`, opts:[`Trace devices on the network to the list`,`Trace items on the inventory to the floor`,`Check the date the inventory was approved`,`Ask each owner to confirm their own items`], a:0, why:`Starting from what actually exists and looking for it in the inventory finds assets that are missing from it. Tracing from the list only confirms that listed items exist.`, task:`4A2`, domain:`Operations and Resilience`},
    {q:`What does recording a hash value when digital evidence is received allow?`, opts:[`Proof it hasn't changed since`,`Faster analysis of the data`,`Encryption of the evidence`,`Smaller evidence files`], a:0, why:`Recomputing the hash later and getting the same value shows the evidence is unchanged since collection.`, task:`5B6`, domain:`Protection of Information Assets`},
    {q:`Which is the BEST practice when analyzing digital evidence?`, opts:[`Work on the original files`,`Work on a printed copy`,`Work on the auditee's system`,`Work on a verified copy`], a:3, why:`Analysis is done on a verified copy so the original stays unaltered and its integrity can be shown.`, task:`5B6`, domain:`Protection of Information Assets`},
    {q:`Before a compromised server is rebuilt, investigators want evidence from it. Which should they collect FIRST?`, opts:[`An image of the system disk`,`The live contents of its memory`,`Last week's backup tapes`,`Paper printouts of the system logs`], a:1, why:`Collect in order of volatility, the most fleeting first. Memory, running processes, and network connections are gone once the machine is shut down or rebuilt, while the disk and the backups will still be there. Chapter 11 covers the full order.`, task:`5B6`, domain:`Protection of Information Assets`},
    {q:`Staff on a floor connected to the payment network share one WPA2 passphrase that hasn't changed in years. Which control BEST fixes this?`, opts:[`A longer, stronger shared passphrase`,`Hiding the network's name`,`Individual sign in (802.1X)`,`Changing it every January`], a:2, why:`WPA2 or WPA3 Enterprise signs each user in with their own credentials through 802.1X, so access is individual, logged, and ends when a person leaves. A longer or more often changed passphrase is still shared, and hiding the network's name doesn't stop anyone who knows it.`, task:`5A9`, domain:`Protection of Information Assets`},
    {q:`Which control BEST protects company data on an employee's personal phone if it's lost?`, opts:[`A longer password for the account`,`A written rule about losing phones`,`A managed work container it can wipe`,`Turning off the phone's camera app`], a:2, why:`Containerization under device management keeps company data in an encrypted space that can be locked or wiped remotely without touching personal data.`, task:`5A9`, domain:`Protection of Information Assets`},
    {q:`The first sign of an incident was a help desk ticket closed as a display fault three days before the incident was declared. What is the MOST likely underlying weakness?`, opts:[`Criteria that miss such reports`,`A slow help desk ticket system`,`Too few help desk staff`,`Weak passwords on the ticket tool`], a:0, why:`If the plan's definition and triage criteria don't treat such reports as possible incidents, they're closed as faults and never reach the response team.`, task:`5B5`, domain:`Protection of Information Assets`}
  ],
  closing:(s,all,G)=>[
    `We came down into Teterboro at 7:34, Eastern, in the dark, with New Jersey lit orange under the wing.`,
    `The private terminal was warm and smelled of coffee somebody else had paid for. The man at the desk had a clipboard. <span class="said" data-who="man">"Just need your signature on the manifest, Mr. Vaughn,"</span> he said, and turned it around.`,
    `<prop type="doc" title="Passenger manifest">Passenger: VAUGHN, NICO. Entered 6:10 AM Mountain.</prop>`,
    `6:10. At 6:10 I'd been asleep on Sienna's couch with the moon on. I hadn't heard about her yet. Conrad had offered at 12:12.`,
    `My name had gone onto his plane six hours before he asked me, typed by somebody who already knew I'd say yes.`,
    `I signed it. My hand did it. I couldn't think what else to do with my hand.`,
    `My ribs knocked on the way down. One sharp, one dull. Like somebody on the inside of a door. I stood at the desk and let them knock.`,
    `By the door a woman in a navy coat stood drinking tea from a paper cup. Short dark hair. The only one in the room not on a phone. She'd been waiting the way you wait for a bus you know is coming.`,
    `<span class="said" data-who="Clare">"Clare Ashdown,"</span> she said. <span class="said" data-who="Clare">"The Annex. We've known this aircraft for years."</span>`
  ],
  episode:{src:`audio/full-ch07.mp3`, len:`about 70 minutes`},
  next:`Correspondent`
});
