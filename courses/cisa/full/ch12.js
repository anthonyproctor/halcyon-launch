// Chapter 12, "Exception Noted." Exception Noted, rebuilt (bible v2, 2026-12-20): Nico Vaughn narrates, first person, past tense.
// Replaces the old Henry Ashby chapter 12, "Opinion" (git keeps it). Written 2026-12-21. The last chapter of book one.
// Exam sources, CARRIED from the old chapter 12, 7 and 8 headers with the lesson sections and teaching points they back (verified
//   there 2026-10-16 and 2026-10-17, not re-read today; the exam checker re-verifies):
// ISACA Certification Exam Candidate Guide, version 1.26 (2026), Appendix A, CISA Examination Content Outline (effective August
//   2024): topics 1A1 IS audit standards, guidelines, functions, and codes of ethics; 1A4 types of controls and considerations;
//   1B5 audit data analytics and reporting (reporting and communication techniques); 1B6 quality assurance and improvement of audit
//   process; 4A7 problem and incident management; 4A10 IT service level management; 4B3 data backup, storage, and restoration;
//   4B5 disaster recovery plans; 5B3 security testing tools and techniques; 5B6 evidence collection and forensics:
//   https://www.isaca.org/-/media/files/isacadp/project/isaca/certification/exam-candidate-guides/2026/exam-candidate-guide.pdf
//   https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline
// ITAF, 5th edition (ISACA, February 2026), standards named by topic only: reporting, follow-up activities, irregularities and
//   illegal acts, supervision and quality: https://www.isaca.org/resources/itaf
// Internal audit quality programs (internal and external assessments; an external assessment at least once every five years under
//   the IIA's standards): https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/
// Compensating controls (address the same risk, shown to operate): https://en.wikipedia.org/wiki/Compensating_control ; problem
//   management versus incident management (ITIL): https://en.wikipedia.org/wiki/Problem_management ; chain of custody and hash
//   values: https://en.wikipedia.org/wiki/Chain_of_custody , https://en.wikipedia.org/wiki/Digital_forensics
// Places: Red Butte Cemetery, Aspen (bible, Places; the cemetery's own pages, read 2026-12-21); Interstate 70 over Vail Pass and
//   Glenwood Canyon, then Colorado State Highway 82 up the Roaring Fork Valley through Basalt to Aspen (the winter route; Independence
//   Pass is closed to cars in winter): https://en.wikipedia.org/wiki/Colorado_State_Highway_82 ,
//   https://en.wikipedia.org/wiki/Vail_Pass ; Frankfurt to Denver nonstop (about ten and a half hours westbound). Columbines don't
//   bloom wild in the Aspen high country until early summer (bible realism checklist), so every columbine here was grown.
// Voicemail menus: many US carriers use 7 to delete and 9 to save a message after it plays (checked against carrier help pages,
//   2026-12-21; story color only).
// Dates computed 2026-12-21: Thursday, April 1, 2027; Friday, April 2; Saturday, April 3. Bern is UTC plus 2 and Denver UTC minus 6
//   from March 28, so 2:10 PM in Bern is 6:10 AM in Denver and Lou's judge at 9 AM Denver is 5 PM in Bern; 9 AM in Frankfurt is
//   1 AM in Denver. March 5 was before Denver's clocks changed: 10:41:51 UTC is 3:41:51 AM Mountain Standard Time.
// Lesson sections moved whole (bible v2, Lessons table): "Opinion", "Their side", "Who reads it", "Afterward", "Worse than a
//   weakness", "Kinds of controls", "Checking the checker" from old chapter 12. Teaching paragraphs word for word; persona lines only:
//   "Memo twelve, Vaughn." opens "Opinion" in place of "Lime Street", and the old Story only workpaper margin line (Dot's) is cut from
//   "Checking the checker". Section indexes (for review.js): 0 reporting, 1 management responses and subsequent events, 2 who gets
//   the report, 3 follow-up and risk acceptance, 4 irregularities, 5 kinds of controls and compensating controls, 6 quality review
//   and the QAIP, including the external quality assessment (mock form 2, question 26).
// Lesson placement: lesson.after f12s1. Scene 1 (4A7) was taught in chapters 1 and 8; every reporting, control and review idea the
//   later scenes use is in this chapter's memos. storyAt 1: no memo beat paragraphs; Harper's two Story memo lines play inline, on
//   evidence that lasts (f12s6 best path, at the airport) and on reporting to the right person (f12s11 best path, on the bench).
// Scene order follows the clock; task codes and counts match the bible's ch12 row (D1 5, D2 0, D3 0, D4 4, D5 3). Order: 4A7 problem,
//   not incident (Frankfurt), 1B5 after the period, 4B3 rate it, 4A10 excluded, 4B5 the form (all on the plane), 5B6 as received
//   (the airport), 1A4 instead, 1B5 her own words, 5B3 in April, 1B6 second reader (Meridian's ninth floor), 1A1 her name (the bench
//   on Main Street), 5B6 the original (Carmen's kitchen).
// Quiz (17, word for word, zero based index in the old chapter's quiz): old chapter 12 idx 0 to 4, 7, 8, 13, 14, 15, 17, 18; old
//   chapter 9 idx 0, 1, 2, 9, 11 (the last free items). D2 (old ch12 idx 7) and D3 (old ch12 idx 17) carry the spaced review, since
//   chapter 12 has no D2 or D3 scenes. One why changes its review pointer only: old ch12 idx 18 (DDoS) now says "Review of chapter 9."
//   because "How they get in" moved to chapter 9.
// Drill: old chapter 12's "What the claim leans on", carried word for word (its dates and numbers already match this book).
// Exercise: old chapter 12's "Who gets it?"; intro reskinned to Harper. Items keep their choices, answers and teaching; four prompts
//   get word swaps so they fit this book (items 1, 4 and 6, and item 1's why).
// Flags read: hesitated (f12s1 text: Marisa's statement mentions a delay of some seconds), editedmessage (f12s6 text: the DA's one
//   question, in Lou's text), softened (f12s8 text: Gretchen's response quotes his softer words back). No new flags.
// Story facts set here: Bern Thursday: pins in the right hand, the nerve unknown until summer, two fingers may not come back; an armed
//   officer at his door; the first statement he signs, left handed, reports the Zug account before he's asked; frozen in his name;
//   Marisa's statement is two pages and doesn't use his name; Clare's one call from the bedside phone: frozen for years, and a
//   photograph on Ivo Lasch's phone of Nico's left boot by a kitchen door on Gozo, Sunday 9:41 PM, Mireille's phone in it, sent to
//   nobody; she doesn't ask who made Monday's call, and he doesn't say. Friday: phone bought in Frankfurt from HOUSE; Pellridge closed
//   March 5 as "external threat actor, now in custody"; Meridian dark again since 11:29 Wednesday (no trusted key; new witness needs
//   the board in writing and ten business days); counsel says a new key was generated at Aurora on April 1; the report is due to the
//   audit committee chair by 5 PM Friday; Silverking solved over Hudson Bay (the notebook line "Same partner on all fourteen. Ask the
//   road nobody plows."), the Silverking Foundation's 2016 list: Pueblo, S. Brandt; Henry's text: Vellacott declined business
//   interruption, Nico is in paragraph one as a witness; Meridian's February renewal form answered yes on a tested recovery plan,
//   signed G. Wynn; Lou's text: the Tahoe in a Lakewood garage, address off Lasch's phone, the Brown Palace key in the console, the DA
//   dropped him at noon, the warrant never went in; Nkechi signs for the notebook at 1:52 PM at the airport, seal checked against his
//   boarding pass note; his notes go on their own page; Lasch's phone sent one word, "Letzte", at 10:41:51 UTC on March 5 to a number
//   tied to Corrigan, four seconds before Harper's login signed out; Wardell's records put the three uncovered payments into Calypso's
//   1723...12 account, the account that paid him; the four million is evidence; "We'll talk about March twelfth another day."; the
//   wall on nine red again, an engineer's "You did that."; Gretchen's response at 4:10; Pellridge's April 1 test; the other senior's
//   seven notes; signed 4:58, sent 4:59; Leonard takes the badge: the committee approved his charter that morning. Friday night: the
//   HOUSE letter still folded on the sill, unread (its number is from before Malta and is never stated); three envelopes (an NYPD
//   detective's card about Clark Street, an Aurora summons on the colo's trespass complaint for May, a grand jury subpoena from the
//   AUSA whose proffer he missed); the memos restored, one dated March 15 never played; a dark green wagon with a ski box idles across
//   Pennsylvania Street at 1 AM. Saturday: Vail Pass in snow, a spin one handed; the old Meridian voicemail, press seven to delete, he
//   presses nine; the bench on Main Street where he waited at seventeen and Conrad bought him a lemonade; Harper's finding sent to
//   Nkechi for her Inspector General at 9:41 under her name; the funeral at ten; Lou with the staff; Conrad's question and Nico's
//   first true answer to it; the bible's grave lines; the jacket folded on Conrad's chair; the green wagon at the gate and at the end
//   of Carmen's road; the columbines; green chile, "Too much"; the tin holds the 1994 page with Conrad Delaney's name and Conrad's
//   front door key on a red string ("He never changed the locks."); photographed where it lies, Nkechi called, an agent an hour out;
//   Conrad's text; the rule he made at seventeen on that bench.
// Story level only (bible, Content approach): no method for the theft, the account, the key or the payments; the three uncovered
//   payments are named only by where Wardell's records say they went. Nobody on the other side admires him. He never says he made the
//   call from Mireille's phone (Heart line, as the chapter 11 flag proposes). HOUSE's balance is never stated.
(((window.HALCYON_DATA=window.HALCYON_DATA||{}).cisa=window.HALCYON_DATA.cisa||{}).full=window.HALCYON_DATA.cisa.full||[]).push({
  num: 12, part: `Part Four: Exception Noted`, title: `Exception Noted`, weeks: `Thursday, April 1, to Saturday, April 3`,
  tasks: [`1A1`,`1A4`,`1B5`,`1B6`,`4A7`,`4A10`,`4B3`,`4B5`,`5B3`,`5B6`],
  cast: [],
  opening: [
    `I woke up in Bern at ten past two on Thursday afternoon with my right hand in a splint the size of a loaf of bread, propped on a pillow like it belonged to somebody else. The first thing I did was work out the time in Denver. Ten past six in the morning. Lou's judge sat at nine.`,
    `If the warrant went in, I'd find out when somebody met my plane.`,
    `The surgeon was a tall woman with a gray braid and cold hands. She'd put the bones back with pins, she said. The nerve was another matter.`,
    `<span class="said" data-who="woman">"Two fingers may come back,"</span> she said. <span class="said" data-who="woman">"Or not. We'll know by summer."</span>`,
    `<span class="said" data-who="Nico">"Which two?"</span>`,
    `<span class="said" data-who="woman">"The ones you sign with."</span>`,
    `Somebody had emptied my pockets onto the tray table. The Zug card. The boarding pass from Malta, gone soft as cloth. My keys, with Harper's locker key still on the ring. And a black pen with a chewed cap that wasn't mine. I didn't remember taking it out of her hair. I put it in the drawer and shut the drawer.`,
    `There was a police officer outside my door with a rifle across his chest. I asked the nurse whether he was there to keep people out or to keep me in. She thought about it. <span class="said" data-who="woman">"Yes,"</span> she said. I laughed, and my ribs stopped me.`,
    `At three a woman from the Swiss federal prosecutor's office came in with an interpreter and a laptop, and before she'd sat down I asked to report something first.`,
    `<span class="said" data-who="Nico">"There's an account at a private bank in Zug in my name,"</span> I said. <span class="said" data-who="Nico">"Four million US dollars, from Calypso Treasury, on Tuesday morning. Mr. Varga gave me the card. I said yes to it in Valletta. The card's on that tray."</span>`,
    `She didn't write any faster. The interpreter found the card and put it in a bag. When the statement came off the printer I signed it with my left hand, and it looked like a kid had signed somebody's cast.`,
    `<span class="said" data-who="woman">"It's frozen,"</span> she said. <span class="said" data-who="woman">"In your name."</span> At the door she turned around. <span class="said" data-who="woman">"Ms. Torres gave a statement this morning. Two pages. She doesn't use your name."</span>`,
    `I looked at the hand on the pillow for a while after she'd gone.`,
    `At four the phone by the bed rang. Nobody had that number. Clare had it.`,
    `<span class="said" data-who="Clare">"The account stays frozen,"</span> she said. <span class="said" data-who="Clare">"Years, probably. Whoever wants a hold on you has one. I thought you should hear that from somebody who isn't pretending otherwise."</span> Then: <span class="said" data-who="Clare">"There's a photograph on Ivo Lasch's phone. Your left boot, by a kitchen door on Gozo, Sunday at 9:41 at night. Her phone's in it. He sent it to nobody."</span>`,
    `I didn't say anything. Down the hall a trolley went by with one wheel squeaking.`,
    `<span class="said" data-who="Clare">"I'm not going to ask you who made the call on Monday,"</span> she said, and waited. I didn't fill it. I knew what not answering was. I'd seen it in other people's files. After a while she said goodbye, as if I had.`,
    `At five o'clock I watched the light go off the roofs of Bern and counted. Nine in Denver. Nobody came through the door except the man with the rifle, to ask if I wanted the window shut.`
  ],
  lesson: {
    title: `Harper's Memos: opinion`,
    after: `f12s1`, // Full: the memos play after Frankfurt; every reporting, control and review idea the later scenes use comes after
    storyAt: 1, // Story: no memo beat paragraphs; Harper's two lines play inline in f12s6's and f12s11's best paths
    sections: [
      {h:`Opinion`, body:[`Memo twelve, Vaughn. Everything you do comes down to a document somebody else reads, usually in a hurry and usually with a reason to dislike it. Write it for that reader.`,`A report says what you set out to look at, over what period, what you did, and what you couldn't do. Then the findings. Each one has the same parts. What you found is the condition. What should have been true is the criteria. Why it happened is the cause. What it cost, or could, is the effect. Then what you recommend. Every finding rests on evidence you could put on the table if somebody asked, and if you couldn't, it isn't a finding yet. If an expert did part of the work, an engineer or an actuary, the conclusion is still yours. Check they know their trade and have no stake in the answer, then read what they did until you're sure it holds up what you say.`,`Rate them, so the reader knows what to fix first, and rate them on the evidence for the period you examined. Then give your conclusion in plain words. If you couldn't test something that matters, say so beside the conclusion it limits, not on page forty.`,`Write about what was, in the past tense, and keep your adjectives for letters home.`], terms:[[`Condition, criteria, cause, effect`,`The parts of a finding: what was found, what should be, why the gap exists, and what it means.`],[`Scope limitation`,`Something the auditor couldn't examine or test, stated where it affects a conclusion.`],[`Finding rating`,`A judgment of a finding's significance, based on the evidence for the period examined, that sets priority for action.`]], exam:`A report states objectives, scope, period, work done, findings, conclusions, recommendations, limitations, and management responses. Findings must be supported by sufficient and appropriate evidence. Rate findings by risk, and state limitations where they affect conclusions.`},
      {h:`Their side`, body:[`Before it's final, the draft goes to the people it's about. You sit down with them, which is the exit meeting, and go through it. Sometimes they show you something you missed, and then you change the report and say thank you. Sometimes they just don't like it, and then you don't change it.`,`Their answer is the management response: what they'll do, who'll do it, and by when. It goes in the report in their own words, beside the finding. Don't tidy it and don't summarize it. If they disagree with you, put down both views and the reasons, and let the reader judge. A response can teach you something about cause. It can't make a condition stop having happened.`,`If they fix something while you're still writing, good. Report the finding as it was, and record the fix as their action. A weakness mended in April was there in March, and March is what you examined. The same goes for anything important that happens between your testing and the day the report goes out. Those are subsequent events. Nobody expects you to go hunting for them, but if one comes to your attention and could change a conclusion, it goes in. Before it goes out, get management to confirm in writing that nothing else has happened you should know about.`], terms:[[`Exit meeting`,`The discussion of draft findings with management before the report is finalized.`],[`Management response`,`Management's written reply to a finding: agreement or disagreement, the planned action, the owner, and the date.`],[`Subsequent event`,`A significant event after testing but before the report is issued that may change a conclusion and may need disclosure.`]], exam:`Discuss draft findings with management and include their responses, with actions, owners, and dates. Where views differ, state both. Report weaknesses fixed during the audit and note the corrective action. Disclose significant subsequent events. Obtain management's written representation on subsequent events.`},
      {h:`Who reads it`, body:[`Send it to people who can act on it and who aren't the problem. Significant weaknesses go in writing to the people charged with governance, the board or its audit committee, and the report says that's been done. Smaller ones go to management, and the committee is told they've been passed on.`,`Be careful when the weaknesses sit under one senior officer. If every check in a company reports to the same person, a report addressed to that person has been sent to the subject. Address it to the committee, by name. Copy management for its responses. Use the agreed channel, and name the reader anyway.`], terms:[[`Those charged with governance`,`The people who oversee the organization's direction and accountability, such as the board or audit committee.`],[`Report distribution`,`The decision of who receives a report, in what form, and through what channel.`]], exam:`Communicate significant deficiencies in writing to those charged with governance, independent of the management responsible, and record in the report that this was done.`},
      {h:`Afterward`, body:[`A report nobody follows up is a newspaper. Keep a list of every finding with its owner and its date. When the date comes, test the fix yourself, because done in an email is a claim. Tell the committee how it's going, regularly.`,`A test somebody runs after the event tells you how things stood the day it ran. That's useful for follow-up. It's no use for last month.`,`If management decides to live with a risk bigger than the board said it would take, that decision goes to senior management, and the acceptance goes to the committee or the board, in writing. They're allowed to accept it. They aren't allowed not to know.`], terms:[[`Follow-up`,`Monitoring and verifying management's actions on findings, and reporting status to governance.`],[`Risk acceptance`,`A decision to retain a risk, which must be made at the level the risk appetite requires and reported if it exceeds appetite.`]], exam:`Follow up on management's actions, verify remediation by testing, and report status to governance. Risk accepted above appetite must be raised with senior management and the board.`},
      {h:`Worse than a weakness`, body:[`Sometimes what you find isn't a weakness. It's somebody breaking a rule or a law: fraud, records altered, a finding suppressed, information handed somewhere it shouldn't go. The standard on irregularities and illegal acts asks two things of you. Keep the possibility in mind the whole way through. And when you find one, write it down and report it to the appropriate party, in good time.`,`The appropriate party has the authority to act and sits above whoever's involved. If you think management's in it, go to the board. Inside a government agency there's usually an inspector general, independent of the people doing the work. If the law says who must be told, the law decides. Talk to counsel before you send anything, because some reports are restricted.`,`Report it on its own, apart from the rest of your findings, so it travels only as far as it should. Don't tell anyone who might be involved. People who've been warned tend to tidy. And don't investigate past your remit. You aren't the police. Hand them the evidence in a state they can use.`,`An oral comment is a finding you've decided nobody has to answer. Ring someone first if it's urgent, but it goes on paper too, the year you find it, to the right person. Then it's theirs.`], terms:[[`Irregularity`,`A violation of policy or regulation. It covers deliberate acts like fraud, suppression of transactions, or alteration of records, and also gross negligence and unintentional illegal acts.`],[`Appropriate party`,`A person or body with authority to act on a matter, independent of and above those involved.`],[`Inspector general`,`An independent oversight office attached to a government agency that audits and investigates misconduct within it.`]], exam:`Consider the risk of irregularities throughout an engagement. Document any you find and communicate them in a timely manner, orally or in writing, to an appropriate party above those involved, with legal advice where reporting may be restricted. Report them separately, don't alert those implicated, and don't exceed your mandate.`},
      {h:`Kinds of controls`, body:[`Controls come in kinds, and the exam likes the names. Preventive controls stop something before it happens: a second approval, a locked door, a field that won't take letters. Detective controls notice afterward: a reconciliation, an alarm, somebody reading a log. Corrective controls put it right: a restore, a reversal. Deterrent ones make people think twice, like a sign about cameras.`,`A compensating control is the one somebody offers you when the real one failed. It has to answer the same risk by another route, well enough, and you have to see it work. A check that finds things afterward can stand in for one meant to stop them, but only if it finds them in time to act, and what's left of the risk is small enough for management to live with. A daily review that catches a bad payment before the bank lets it go might do. One that finds it a month after the money's gone won't. And a check on totals can't stand in for a check on who approved, because it isn't looking at that risk at all. Ask what risk it covers first, then whether it ran. Most of them fall at the first question.`,`Automated controls do the same thing every time, which is wonderful until someone changes the setting. Manual ones depend on a person having a good day. Test each accordingly.`], terms:[[`Preventive, detective, corrective`,`Controls that stop an event, identify it after it occurs, or restore and fix its effects.`],[`Compensating control`,`An alternative control that reduces the same risk when the intended control is missing or weak, shown to operate effectively.`],[`Deterrent control`,`A control that discourages violations, such as warning notices.`]], exam:`Preventive controls stop events, detective controls identify them, and corrective controls fix them. A compensating control must address the same risk as the deficient control and be shown to work. A detective control can compensate for a weak preventive one if it catches the problem in time to limit the harm and leaves residual risk management accepts.`},
      {h:`Checking the checker`, body:[`Every piece of work you sign should have been read by somebody else first. A reviewer checks that the evidence supports what you say, that you've said all of it, and that you could defend it in a courtroom. Their notes aren't insults. Each one gets an answer in writing, what you changed or why you didn't, and the reviewer clears it before the report goes. Then they sign.`,`If you have a connection to the subject, somebody without one reads anything that touches it, and their signature is the control. Don't go round it, however much you'd like to.`,`An audit function checks itself too: a quality program with internal reviews of its own files, and an outside assessment every few years, by qualified people who don't work for it. That outside one is what an audit committee can lean on, because no function can vouch for itself. Nobody enjoys it.`,`Here's the whole of it, since the exam asks from both ends. A quality assurance and improvement program, QAIP in the standards' shorthand, has two halves. Inside the function, supervisory review on every engagement, and periodic internal assessments, where somebody who wasn't on the job pulls finished files and checks them against the methodology. Outside, an external quality assessment by qualified people independent of the function, at least once every five years under the internal audit standards most functions follow. The results go to the audit committee with a plan for whatever was found. Work one. The internal assessments find, two years running, tickmarks on the workpapers with no legend saying what each mark means. Adding a legend to each file is the wrong answer, because next year's files will have the same hole. It's a cause. Put the legend in the template, train the people, and check next year that it took.`,`The common error is treating peer review as something you schedule once the report is out. A post audit review has its place, it's how lessons get learned, but it can't stop an unsupported conclusion reaching a reader. Review comes before issue. The other error is measuring quality by how many audits got finished. Count what changed instead: findings agreed, actions closed on time, the same finding not coming back. And the variation. If the function's own programs go stale, say it still tests ink signatures on paper approvals after the company moved every approval to electronic signature, the quality program is what should notice, and the fix is the programs and the people both. A function that's gone more than five years without an outside assessment can't say it meets the standards. It can only say it hopes so.`], terms:[[`Supervision and review`,`Checking audit work for support, completeness, and adherence to standards before conclusions are issued.`],[`Review notes`,`A reviewer's written queries on audit work, each resolved and documented before issue.`],[`Quality assurance program`,`An audit function's ongoing internal reviews and periodic external assessments of its own work.`]], exam:`Audit work is supervised and reviewed, and review notes are resolved and documented before issue. A quality assurance program includes ongoing internal review and periodic external assessment. Reviewers set for a conflict can't be bypassed. A QAIP pairs ongoing supervisory review and periodic internal assessment with an external quality assessment, and it fixes causes, not just files.`}
    ]
  },
  scenes: [
    { id:`f12s1`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A7`, title:`Problem, not incident`, q:`Pellridge has closed March 5, with the people arrested as its cause. The committee wants internal audit to agree. What do I say?`,
      text:(s,all,G)=>[...((s.flags.hesitated||G.hesitated)?[`I hadn't let myself think about the last thing the prosecutor told me until Frankfurt. Ms. Torres's two pages mentioned a delay of some seconds before the code. Nothing else about me. Just the seconds.`]:[]),
        `The first flight home went through Frankfurt. At a shop by the gate at nine in the morning I bought a phone with my left hand, and HOUSE paid for it. HOUSE had paid for most of that week. I didn't look at what was left.`,
        `It woke up with a week of email in it. At the top was one from the audit committee chair, sent at midnight Denver time.`,
        `<prop type="doc" title="Audit committee chair, 12:04 AM">Pellridge closed the March 5 incident tonight. We'd like internal audit's concurrence, and your report, by 5 PM Friday, Mountain.</prop>`,
        `<prop type="doc" title="Pellridge incident record, March 5">Status: CLOSED, March 31, 11:52 PM. Root cause: external threat actor, now in custody. No further action.</prop>`,
        `Five o'clock. I'd land at one, if nobody met the plane.`],
      opts:[
        {t:`Concur. Its cause is in custody in Switzerland.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`The men were in custody. What let them in wasn't. Backups nobody had restored, a shared account, a hold in nobody's name. That stayed open as a problem. They called my flight.`,
          why:`An arrest ends one incident. It doesn't remove the weaknesses that let it happen, and finding and fixing those is problem management.`},
        {t:`Concur, and ask for a lessons learned review.`, s:1, d:{trust:0,conf:0,health:1},
          after:`A review would help, and it would end in a meeting. The causes needed an owner and a record that stayed open until they were fixed. That stayed open as a problem. They called my flight.`,
          why:`A post incident review is useful. Root causes still need a problem record with an owner, kept open until they're removed.`},
        {t:`Let it close, and open a problem record for why.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I wrote back with my thumb. <span class="said" data-who="Nico">"The incident can close. An arrest isn't a root cause. Backups nobody restored, an account six people share, a hold with nobody's name on it. That stays open as a problem, and it's in my report."</span> They called my flight. I got on it holding my hand up against my chest, like I was swearing to something.`,
          why:`Incident management restores service and closes the incident. Problem management finds the underlying causes and keeps a record open, with an owner, until they're removed. Who did it is a question for the police; why it worked is the auditor's.`},
        {t:`Keep it open until Pellridge proves the cause.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`The incident was over. Service had come back on the fourteenth. What wasn't over was why. That stayed open as a problem. They called my flight.`,
          why:`An incident closes when service is restored. The cause belongs in a separate problem record, so the two don't hold each other hostage.`}
      ]},
    { id:`f12s2`, storyQuiet:true, domain:`Auditing Process`, task:`1B5`, title:`After the period`, q:`Meridian made a new key on April 1. Counsel wants the custody finding rated as fixed. What goes in the report?`,
      text:(s,all,G)=>[`Over the North Sea I started the report on a legal pad from the Frankfurt shop. Left handed, in capitals, one finding to a page. It looked like a ransom note.`,
        `Meridian was dark again. Cordillera had pulled the certificate at 11:29 on Wednesday, and it wouldn't trust another until Meridian's board named a new witness in writing and ten business days went by. Forty eight thousand merchants, again. That one was mine.`,
        `The general counsel had written at six that morning.`,
        `<prop type="doc" title="Meridian general counsel, 6:15 AM">A new signing key was generated at Aurora on April 1 under a new ceremony. Please reflect that the custody finding is remediated, and rate it accordingly.</prop>`],
      opts:[
        {t:`Rate it lower, now that the key's been replaced.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`The key had been in Varga's box on Wednesday. That was the period. March as it stood, then a dated line about April 1.`,
          why:`A finding is rated on the condition during the period examined. A fix afterward is recorded as management's action, not used to lower the rating.`},
        {t:`Leave April to Meridian's own response column.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Their response could claim the fix. A new key after the period was a fact a reader needed from me. March as it stood, then a dated line about April 1.`,
          why:`Management's response records its own action. A significant subsequent event that bears on a conclusion is disclosed by the auditor.`},
        {t:`Hold the finding until the new key's been tested.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`The committee wanted it by five. A supported finding doesn't wait for the fix. March as it stood, then a dated line about April 1.`,
          why:`Don't delay or withhold a supported finding pending remediation. Report it, record management's action, and verify the fix in follow-up.`},
        {t:`March as it stood, plus a dated note on April.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`March as it stood: Meridian's key in a box Meridian couldn't reach, on the night of March 31. Then one line, dated. On April 1 Meridian generated a new key under a new ceremony, not yet tested by internal audit. It went right under the finding, where a reader couldn't miss it.`,
          why:`Report findings as they existed during the period examined. A subsequent event that comes to the auditor's attention before issue and may affect a conclusion is disclosed, and remediation is recorded as management's action for follow-up, not as a reason to remove or downgrade the finding.`}
      ]},
    { id:`f12s3`, storyQuiet:true, domain:`Operations and Resilience`, task:`4B3`, title:`Rate it`, q:`Sixty of sixty failed, against a test I signed as passed. How do I rate my own finding?`,
      text:(s,all,G)=>[`Then the page I'd been putting off since Bern.`,
        `<prop type="doc" title="Finding 1, draft">January backup test: PASS, initials N.V. Restores performed: none. March 21, sixty sampled backups restored under counsel's protocol: sixty failed.</prop>`,
        `The woman in the next seat watched me write HIGH, cross it out and write it again, because my left hand had made it say HIGN. She offered me her pen. It was a better pen. I used it.`],
      opts:[
        {t:`Moderate. The tool reported the pass, not me.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`The tool stamped PASS the minute each job ended. I signed it. Nothing came back. HIGH, and my initials in the cause line.`,
          why:`Relying on a completion flag is the cause, not a mitigation. The rating follows the condition and its effect.`},
        {t:`High, with the backup tool named as the cause.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The tool did what tools do. The cause was that nobody restored anything, and the nobody was me. HIGH, and my initials in the cause line.`,
          why:`The rating is right. The cause is the missing restore test and the reliance on a status field, which belongs to the people who accepted it.`},
        {t:`High, as a finding against my own test.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`HIGH. Condition: no restore performed, and none of sixty would restore. Cause: I'd believed the tool's PASS. My initials went in the cause line, because they were the cause. Under it, a line: Prepared by N. Vaughn, whose test this was. Rating confirmed by the second reviewer.`,
          why:`A backup is proven only by restoring it. A job that completes isn't evidence the data can come back. Rate the finding on its condition and effect whoever ran the test, and state the cause plainly, even when it's your own reliance on a tool. Because it's your own work, say so on the face of the finding, and have someone independent confirm the rating.`},
        {t:`Leave it out. I disclosed it in writing in March.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Disclosing an impairment isn't reporting a finding. The committee needed both. HIGH, and my initials in the cause line.`,
          why:`Disclosure of an impairment and reporting of a finding are separate duties. A significant finding goes in the report whoever it reflects on.`}
      ]},
    { id:`f12s4`, storyQuiet:true, domain:`Operations and Resilience`, task:`4A10`, title:`Excluded`, q:`Nine days dark, and Pellridge reports a perfect March. What does my report say about that number?`,
      text:(s,all,G)=>[`Over Greenland the cabin went dark around me, and I kept the reading light on Pellridge's report for March.`,
        `<prop type="doc" title="Pellridge, monthly service report, March">Settlement hosting availability: 100.0 percent. Excluded from measurement: events caused by security incidents. Service credits due: none.</prop>`,
        `Nine days, and not one of them counted. The woman with the pen was asleep against the window.`],
      opts:[
        {t:`Ask counsel for Pellridge's raw outage records.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The records would show nine days. The contract would still say they didn't count. The weakness was the clause.`,
          why:`Data the customer can verify is right to ask for, but here the weakness is in how the service level is defined.`},
        {t:`The contract cuts the outage out of the number.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`A measure that drops the worst nine days of the year can't tell anybody anything. I wrote the clause into the finding word for word, and under it what the hundred percent left out.`,
          why:`Service levels should be defined in business terms, with measurable targets, narrow and justified exclusions, and remedies. An exclusion that removes major incidents defeats the measure, and monitoring against it reports full service during a disaster.`},
        {t:`Pellridge met its availability target for March.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`It met a target that couldn't be missed. The weakness was the clause.`,
          why:`Service level reports must be read against the contract's definitions and exclusions. A measure that excludes the major outage says nothing useful about it.`},
        {t:`Ask Pellridge to restate March without the exclusion.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`It wasn't mine to ask a vendor to rewrite its records. The weakness was the clause.`,
          why:`Don't direct the auditee's vendor to alter its records. Report the weakness in the contract.`}
      ]},
    { id:`f12s5`, storyQuiet:true, domain:`Operations and Resilience`, task:`4B5`, title:`The form`, q:`Gretchen signed yes to a tested recovery plan. The test was a meeting with slides. What do I do with it?`,
      text:(s,all,G)=>[`Somewhere over Hudson Bay I stopped trying, and the last riddle did itself.`,
        `There'd been a line near the end of her notebook I'd read so many times on Conrad's jet I could still see her pen. <b>Same partner on all fourteen. Ask the road nobody plows.</b>`,
        `Silverking. The old mine road above town, closed every winter since before either of us was born. Her father had named his trust after it. Fourteen processors, and on the licensed side of every one, the same name.`,
        `The plane had wifi. I looked up the Silverking Foundation's scholarships for 2016, the summer my mother lost the job. A list of names and towns in a newsletter nobody reads. Pueblo. S. Brandt.`,
        `Who paid for you, Nico? Nobody. The same man had paid for both of us. She'd never known whose name was at the top. I'd known mine my whole life, and said nobody.`,
        `The phone buzzed on the tray table. Henry.`,
        `<prop type="text" from="Henry" time="9:12 AM"><span class="said" data-who="Henry">Vellacott has declined business interruption. You've moved to paragraph one, as a witness. It's a better paragraph. Page 3 of Meridian's February renewal attached.</span></prop>`,
        `<prop type="doc" title="Cyber renewal application, February 2027, page 3">Has the disaster recovery plan been tested in the last 12 months? Yes. Signed: G. Wynn, Chief Financial Officer.</prop>`,
        `Meridian's recovery test that year had been a room on twelve with slides. Nobody had failed over anything. I knew, because my initials were on the backup half of it.`],
      opts:[
        {t:`Leave the form to Vellacott as a coverage matter.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`What it meant for cover was Vellacott's. What the evidence said was mine, and the committee needed it. Each answer, and the evidence beside it.`,
          why:`Leaving out a significant fact the decision makers need distorts the report. Report it, and let them decide what it means.`},
        {t:`Tell Henry the form gives Vellacott grounds to refuse.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`That was a lawyer's sentence, not mine. Each answer, and the evidence beside it, for the committee.`,
          why:`The auditor reports facts and findings. Whether a misstatement affects cover is a legal and underwriting decision for the people who own it.`},
        {t:`Set each answer beside the evidence for the committee.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`Three answers, three pieces of evidence. Plan tested: a meeting with slides, nothing recovered. Offline copies: none that survived March 5. Backups verified: my initials. The committee could decide what her signature meant. I wrote back to Henry. <span class="said" data-who="Nico">"Better how?"</span> He didn't answer. He was probably writing it down.`,
          why:`Recovery capability is shown only by tests that actually recover systems against their objectives. When evidence contradicts what management represented, report the facts completely and promptly to the appropriate party, and leave decisions outside your remit to them.`},
        {t:`Ask Gretchen to explain each answer in writing first.`, s:1, d:{trust:0,conf:0,health:1},
          after:`She'd have her response column. The facts went to the committee first. Each answer, and the evidence beside it.`,
          why:`Management's explanation has its place, in its response. The facts go to the appropriate party first.`}
      ]},
    { id:`f12s6`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5B6`, title:`As received`, q:`Nkechi wants everything I carried out of Switzerland. How does it go to her?`,
      text:(s,all,G)=>[`We came down over the plains at twenty to one, and the mountains were white to the foothills. My phone found a signal on the taxiway. Lou.`,
        `<prop type="text" from="Lou" time="12:41 PM"><span class="said" data-who="Lou">Tahoe was in a garage in Lakewood. Swiss got the address off Lasch's phone. Your Brown Palace key in the console. DA dropped you at noon. The warrant never went in.</span></prop>`,
        ...((G.editedmessage)?[`<prop type="text" from="Lou" time="12:42 PM"><span class="said" data-who="Lou">She had one question first. Why you screenshot your own text.</span></prop>`,`I didn't have an answer she'd have liked.`]:[]),
        `No sorry. I hadn't expected one. I put my forehead on the seat in front of me until the man beside me asked if I was all right.`,
        `Nkechi Obi was at the end of the jet bridge in a gray coat. Beside her a man from the British consulate held a sealed evidence bag in both hands, like a cake. In a small room off the concourse she held the bag up to the light. My initials across the tape. 9:20, Easter Sunday. I had the boarding pass from Malta in my shirt pocket, with the time and Clare's name on the back in my writing, and she read it twice.`,
        `<span class="said" data-who="Nkechi">"Seal intact,"</span> she said, and at 1:52 PM on Friday, April 2, she signed for Harper's notebook. I signed under her, left handed. Before my father gets my stuff, Harper had said. He hadn't.`,
        `Then she held out her hand for whatever else I had. A visitor sticker from the mountain. Two pages of hospital notes in Bern. The boarding pass.`],
      opts:[
        {t:`Into her hand, against a receipt she signs.`, s:1, d:{trust:0,conf:0,health:1},
          after:`A receipt was a start. She wanted a list, with where each thing had been, and my thinking kept off it. I wrote both.`,
          why:`A receipt is necessary but not enough. Evidence goes with an index and its custody record, and analysis stays separate.`},
        {t:`With my own notes written in beside each item.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`<span class="said" data-who="Nkechi">"Not on them,"</span> she said. Notes written on evidence become evidence. I put mine on their own page.`,
          why:`Keep evidence as received. Analysis is separate and labeled, and never written onto the evidence.`},
        {t:`To Clare first, since the Swiss case is really hers.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`The Swiss had their own police. Nkechi was the one in front of me with the authority. A list, and my notes on their own page.`,
          why:`Evidence goes to the authority investigating, through the agreed channel, with its custody recorded. Detours add gaps.`},
        {t:`As I got it, with my notes kept on their own page.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`A list, each thing with the time I got it and where it had been since. Then a separate page headed MY NOTES, with my name on it. Harper had a memo about that, recorded on a ski lift with the wind in it. <span class="said" data-who="Harper">"Hand it over the way it came to you, Vaughn. Your theories go on their own page, with your name at the top."</span>`,
          why:`Evidence for investigators goes as received, with an index and a complete chain of custody. Keep analysis separate from evidence and label it as yours, so every item can be shown to be what it was when collected.`}
      ]},
    { id:`f12s7`, storyQuiet:true, domain:`Auditing Process`, task:`1A4`, title:`Instead`, q:`Gretchen says the daily reconciliation stands in for the second approver that never looked. What do I tell her?`,
      text:(s,all,G)=>[`She drove me into town, the way she'd driven me out the back of police headquarters on the twenty third. Same car. On my notes page I'd written the five seconds the way I'd boxed them in the tunnel: two clocks agreeing, and nothing more.`,
        `<span class="said" data-who="Nkechi">"Sign that before I tell you anything,"</span> she said at a red light. I signed. <span class="said" data-who="Nkechi">"There's a message on Lasch's phone at 10:41:51 UTC on March 5. One word, to a number we've tied to Corrigan. Letzte."</span>`,
        `Last one. Four seconds later somebody at a console on my floor had signed Harper out.`,
        `<span class="said" data-who="Nkechi">"Your three payments with no cover,"</span> she said. <span class="said" data-who="Nkechi">"Wardell's records put them in an account at Calypso that starts 1723 and ends 12."</span>`,
        `A dead knight and a gun. The account that paid me four million dollars on Tuesday. What sat in Zug with my name on it was the merchants' money, and now it was evidence.`,
        `She let me out on 17th Street. <span class="said" data-who="Nkechi">"We'll talk about March twelfth another day,"</span> she said, and drove off before I could say anything easy.`,
        `On nine the wall was red again. Not all of it. The bottom left tile, the settlement release service, and the row above it. A man at the incident desk I'd bought coffee for twice stood up as I came past. <span class="said" data-who="man">"We were back,"</span> he said. <span class="said" data-who="man">"Seventeen days. You did that."</span> I said I had. He sat down. Somebody I didn't know was at Sienna's desk. I didn't look at the chair.`,
        `Gretchen Wynn caught me at the elevators at 3:20 with a printout of my dual authorization finding and a pen through the rating.`,
        `<span class="said" data-who="Gretchen">"RECON-DAILY matches every payout to what the card networks funded,"</span> she said. <span class="said" data-who="Gretchen">"Every day. That's your compensating control. Rate it Moderate."</span>`,
        `I'd watched RECON-DAILY on Henry's bench. Any difference under ten thousand dollars, it carried forward to the next day, with no limit on how many days.`],
      opts:[
        {t:`Accept it. It runs every day without fail.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Running isn't the test. What it looks at is. It checked totals, after the money left, and rolled the small ones forward forever. <span class="said" data-who="Gretchen">"Then I'll answer it in writing,"</span> she said.`,
          why:`A compensating control must reduce the same risk. Check what it detects, and when, before whether it ran.`},
        {t:`Note that it carried the differences forward.`, s:1, d:{trust:0,conf:0,health:1},
          after:`It had, and that went in. The first question was simpler. It wasn't looking at who approved. <span class="said" data-who="Gretchen">"Then I'll answer it in writing,"</span> she said.`,
          why:`Whether a control operated matters, but first ask whether it addresses the risk at all.`},
        {t:`Rate it Moderate, and put her view in a note.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Her view had a place, and it wasn't my rating. The rating stayed. <span class="said" data-who="Gretchen">"Then I'll answer it in writing,"</span> she said.`,
          why:`The auditor sets ratings from the evidence. Management's view belongs in its response.`},
        {t:`Decline it, and keep the rating where it is.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`<span class="said" data-who="Nico">"It finds the money after it's gone,"</span> I said. <span class="said" data-who="Nico">"It checks totals, not who approved. And it rolled everything under ten thousand forward forever, which is where the 2,906 lived."</span> She took the pen off the rating and put it in her pocket. <span class="said" data-who="Gretchen">"Then I'll answer it in writing,"</span> she said.`,
          why:`A compensating control has to address the same risk as the missing one and be shown to operate. A detective check can stand in for a preventive one only if it catches the problem in time to act. This one found losses after the money left, checked something else, and carried the exceptions forward unworked.`}
      ]},
    { id:`f12s8`, storyQuiet:true, domain:`Auditing Process`, task:`1B5`, title:`Her own words`, q:`Gretchen disagrees, in writing, and gives an action, an owner and a date. Where does it go?`,
      text:(s,all,G)=>[`I wrote the rest at my old desk, with a visitor badge on a lanyard, next to a drawer that still had a square of gum foil in it. At 4:10 her answer came.`,
        `<prop type="doc" title="Management response, finding 3, G. Wynn, 4:10 PM">Management disagrees. The daily reconciliation is an effective compensating control, and the rating overstates the risk. Action: monthly review of the approver list from May 1. Owner: Chief Financial Officer.${(G.softened)?` As the auditor himself wrote on March 12, these are opportunities to strengthen governance.`:``}</prop>`,
        ...((G.softened)?[`My words. From March, at the elevator on twelve. She'd kept them for a day like this.`]:[]),
        `Forty minutes to five.`],
      opts:[
        {t:`Hold the finding until she agrees with it.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`She'd never agree, and she didn't have to. Her words went in beside it, and mine stayed above.`,
          why:`Disagreement doesn't hold a report. Where views differ, state both and the reasons.`},
        {t:`In a fair summary of what she means, beside it.`, s:1, d:{trust:0,conf:0,health:1},
          after:`A summary was me deciding what she meant. Her words went in as written, beside mine.`,
          why:`Responses belong to management, in its own words. A summary, however fair, puts the auditor's words in their mouth.`},
        {t:`Beside the finding in her own words, with mine.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`All of it, in the response column, with her name and May 1. My finding above it, unchanged. Two views, the reasons for each, and a reader who could judge.`,
          why:`Include management's response in its own words, with its action, owner and date. Where auditor and management disagree, the report states both positions and the reasons, and the finding rests on the evidence.`},
        {t:`Nowhere. A response can't change a finding.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`It couldn't change the finding. It still went in. Her words beside it, as written.`,
          why:`A response doesn't erase a supported finding, but it belongs in the report, beside it.`}
      ]},
    { id:`f12s9`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5B3`, title:`In April`, q:`A test run on April 1 found nothing critical. Counsel wants it to show March was sound. How do I use it?`,
      text:(s,all,G)=>[`At 4:22 counsel forwarded something else.`,
        `<prop type="doc" title="Security testing summary, settlement network, tested April 1">No critical findings. Two medium. Please reflect in the report that the environment is sound.</prop>`],
      opts:[
        {t:`As proof the network is sound, as of now.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`A test shows what it tried, the day it tried it. Not sound. April 1, and nothing before.`,
          why:`Test results describe the systems tested, within scope, at the time of testing. They don't certify security.`},
        {t:`As proof of what was weak back in March.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`A test in April can't speak for March, either way. April 1, and nothing before.`,
          why:`A test run later shows conditions at that time. Earlier conditions need evidence from that time.`},
        {t:`As evidence of April 1 and the scope it ran on.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`April 1, the scope it named, and nothing before. March had its own evidence. Sixty failed restores of it.`,
          why:`Security test results apply to the scope tested and the time of testing. Use them for current status and follow-up, not as evidence of earlier conditions.`},
        {t:`Ask for the full report before citing any of it.`, s:1, d:{trust:0,conf:0,health:1},
          after:`The full report would help, and the answer would be the same. April 1, and nothing before.`,
          why:`More detail helps, but the key judgment is which period a test speaks to.`}
      ]},
    { id:`f12s10`, storyQuiet:true, domain:`Auditing Process`, task:`1B6`, title:`Second reader`, q:`Twenty eight minutes to five, and seven notes in the margin. What happens before it goes?`,
      text:(s,all,G)=>[`At 4:30 I took it to the other senior on Leonard's team, the one who'd reviewed my sampling in March. She read it standing up with a pencil and gave it back with seven notes in the margin.`,
        `Finding 1: <b>Whose test? Say it.</b> Finding 4: <b>Nobody isn't a person.</b> Finding 6 was about Leonard's own charter, and Leonard was in his office with the door open, watching the clock with me.`,
        `Twenty eight minutes.`],
      opts:[
        {t:`I take her changes and send it straight on.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Taking them wasn't the same as answering them. I wrote each answer down, and she cleared them one by one.`,
          why:`Resolving review notes needs a record: each note, the response, and who cleared it.`},
        {t:`It goes as written. The notes are only wording.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`<b>Whose test</b> wasn't wording. I wrote each answer down, and she cleared them one by one.`,
          why:`Notes on support and completeness must be resolved before issue. Dismissing them defeats the review.`},
        {t:`Leonard signs it off instead. He's quicker.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Finding 6 was his. He couldn't review a report about himself. I wrote each answer down, and she cleared them one by one.`,
          why:`A reviewer with a stake in a finding can't clear it. Substituting a conflicted reviewer bypasses the control.`},
        {t:`Each note gets an answer she clears.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`Seven answers on a page of their own, left handed: what I'd changed and why, and the one place I hadn't. She initialed each and signed the review box at 4:56.`,
          why:`A second reader checks that conclusions are supported and complete. Each review note is answered in writing and cleared by the reviewer before issue, and the reviewer signs only after that.`}
      ]},
    { id:`f12s11`, storyQuiet:true, domain:`Auditing Process`, task:`1A1`, title:`Her name`, q:`Her agency's Inspector General gets her finding at noon. Whose name goes at the top, and what does the letter say?`,
      text:(s,all,G)=>[`At 4:58 I picked up the pen with my right hand. The surgeon had said the two fingers I sign with, by summer, or not. I worked the pen in under the splint and held it with what was left, and wrote my name. It shook so badly it looked like somebody else's, and it was mine. It went to the committee chair at 4:59. Then the hand shook for twenty minutes on its own, and I let it.`,
        `Leonard took my badge at the elevators at 5:05. He held it a second longer than he needed to. <span class="said" data-who="Leonard">"The committee approved my charter this morning,"</span> he said. <span class="said" data-who="Leonard">"Eight quarters late. It took a robbery."</span>`,
        `HOUSE bought four tires that night from a place on Colfax that sent a truck and stayed open till nine. I didn't look at what was left. Somebody had put new bulbs in my stairwell. On my windowsill the letter from the bank was where it had been since the Sunday the roof door shut, folded small and square, HOUSE across the top. The number inside was from before Malta. I didn't unfold it. I knew it was wrong, and which way.`,
        `Under my door were three envelopes, and I opened them at the kitchen table with my teeth. A New York detective's card, asking me to call about a man shot at Clark Street and a witness who walked away. A summons from Aurora on the colo's trespass complaint, for a court date in May. And a subpoena to a grand jury from the Assistant United States Attorney whose proffer chair I'd left empty. A man who misses his proffer gets a subpoena instead. The warrant was gone. Nothing else was.`,
        `I called my mother. She said she wouldn't come to the funeral. <span class="said" data-who="Carmen">"I said goodbye to her in February,"</span> she said, and wouldn't say what she meant.`,
        `At nine Nkechi wrote. <prop type="text" from="Nkechi" time="9:02 PM"><span class="said" data-who="Nkechi">Her agency's Inspector General asked for her finding. You're the one who can write the cover. Noon tomorrow. It goes through us.</span></prop>`,
        `The memos came back onto the new phone from wherever phones keep things, one at a time, every one of them. At the bottom was one I'd never played, dated March 15. It wasn't a lesson. She'd recorded it for herself, and sent it to me anyway. I didn't play it.`,
        `At one in the morning a dark green wagon with a ski box idled across Pennsylvania Street with its lights off. When I lifted the blind it pulled away. Wade was dead. I wrote down the time anyway.`,
        `I left at five for a funeral at ten. The snow started at the tunnel. On Vail Pass it came sideways, and the signs said chains, and I was driving a nine year old Subaru with one hand and the heel of a splint. Below the summit a truck ahead of me let its trailer swing across both lanes. I braked. The back of the car came around slowly, and I watched the guardrail walk toward my window and stop a foot from it. I sat there with the wipers going, pointed back at Denver. Then I turned it around.`,
        `Past Glenwood I called the voicemail at my Meridian number, which HR would close on Monday. One saved message. <span class="said" data-who="Harper">"Nico, I'm on the stairs. Someone's here. Bring"</span> The voice said press seven to delete it. I pressed nine.`,
        `At 9:20 I parked on Main Street in Aspen and sat on a bench in front of a red brick building with a law firm's name in gold on the door. Saturday. Closed. I'd sat on this bench at seventeen, the week my mother stopped working on Red Mountain, while a man I called sir signed something inside. He'd come out and bought me a lemonade and told me it was time, son, and I'd believed him for eleven years. The cover sheet Clare unfolded on the helicopter had come out of this door, the morning after Harper died.`,
        `A dark green wagon with a ski box went by slowly toward the west end of town. I let it.`,
        `I finished the cover letter on the bench with my left thumb. Forty one pages in a code she'd made up on a bus, about a case she'd built against her own father on her own time, outside her authority. It needed a name at the top.`],
      opts:[
        {t:`Mine. I'm the one who can stand behind it now.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`It was her work. Putting my name on it was taking it. Hers at the top, and every fact under it, the ones she wouldn't have liked too.`,
          why:`Report the facts accurately and fully, including who did the work. Taking credit for another's finding misstates its source.`},
        {t:`Hers, sent to her agency's supervision office.`, s:1, d:{trust:0,conf:0,health:1},
          after:`Her supervisors were the line her work went around. Her Inspector General sat above them. Hers at the top, and every fact under it, the ones she wouldn't have liked too.`,
          why:`Report to a level above those whose conduct or process is in question. Inside an agency, its inspector general is independent of the examination line.`},
        {t:`Hers, with every fact including how she got it.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`Finding of Harper Delaney, examiner. Then the facts, including the ones she wouldn't have liked: that she'd worked it on her own time, outside her authority, with two people she'd recruited herself. It went to Nkechi at 9:41 for her Inspector General. Harper had a memo on that, recorded at a red light. <span class="said" data-who="Harper">"Up and around, Vaughn. To somebody who can act and isn't in it. Never down, and never to the person you're writing about."</span>`,
          why:`Irregularities are documented and communicated in a timely way to an appropriate party with authority to act, independent of those involved. Inside a government agency that's its inspector general. Report the facts fully, including uncomfortable ones, through the agreed channel.`},
        {t:`Hers, leaving out that she worked off the books.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Leaving it out would make the rest a lie. Hers at the top, and every fact under it, the ones she wouldn't have liked too.`,
          why:`Leaving out a material fact misleads. Report the significant facts the evidence supports, even when they reflect on the person you'd protect.`}
      ]},
    { id:`f12s12`, storyQuiet:true, domain:`Protection of Information Assets`, task:`5B6`, title:`The original`, q:`The 1994 page is on her oilcloth, and a car is idling at the end of her road. What do I do with the page?`,
      text:(s,all,G)=>[`Red Butte Cemetery sits on a shelf of land at the west end of town, with Aspen Mountain white across the valley. There were columbines everywhere. On the casket, in tubs along the path, in the hands of girls from her old ski club. Columbines don't bloom on the mine road until July. These had come on a plane. On an easel by the grave there was a photograph of her at fifteen in a race suit, with white tape across her broken nose, grinning at whoever had the camera. I'd had the camera.`,
        `Conrad stood at the head of the grave in a dark coat, with a spring tan, the way he always had one in April, his big hands folded. Everyone with money stood on his side. The caterers stood on the other, and the woman who'd run his kitchen after my mother, and a ski patroller Harper had dated at nineteen, and at the end of that row, in a raincoat too big for him, Lou. I stood with them. Lou didn't look at me and didn't say anything, and he stood there the whole time.`,
        `Afterward Conrad came around the grave to me and put one of those hands on my shoulder, on his own old jacket.`,
        `<span class="said" data-who="Conrad">"Did she leave anything with you, son?"</span> he said.`,
        `Over Nebraska he'd asked me the same thing, and I'd said no, and it had come out easy.`,
        `<span class="said" data-who="Nico">"Her notebook,"</span> I said. <span class="said" data-who="Nico">"The FBI signed for it yesterday at 1:52."</span>`,
        `He nodded slowly. <span class="said" data-who="Conrad">"She always said you'd find everything in my house."</span> Then, quieter: <span class="said" data-who="Conrad">"I told him not to touch her."</span>`,
        `I couldn't find one word.`,
        `<span class="said" data-who="Conrad">"I gave Simon your name in December,"</span> he said. <span class="said" data-who="Conrad">"I told him the help signs what he's told."</span> His hand stayed where it was. <span class="said" data-who="Conrad">"I was nearly sure I was lying."</span> And then, the way you'd mention the weather: <span class="said" data-who="Conrad">"The Swiss were at the gate from five. I'm sorry they waited."</span>`,
        `December. He'd put me in that chair three months before anything started, sold me to Varga as the help who signs, and let Ivo hold a gun to my ear until it was far enough along to be a crime. I'd given Varga Marisa's name for two reasons and never picked one. I heard both of them in his voice. And four million dollars, in Zug, with my name on it.`,
        `He'd skied the Bell Cord last May with a guide. She'd asked me to ski it with her, and I'd said yes.`,
        `I took off his jacket. It took a while with one hand, and he watched me do it. I folded it the way my mother folds a towel and laid it on his chair in the front row, with the 2011 lift ticket wicket still on the zipper, and walked to my car in my shirt, in the snow. At the cemetery gate a dark green wagon with a ski box sat with its engine running. I saw it. I put it with everything else I'd get to later.`,
        `I drove straight to Basalt. I didn't look in the mirror once. For the first time in a month I didn't count anything.`,
        `My mother's half of the duplex is at the end of a dead end road above the river. The back step rocked when I stood on it. She opened the door before I knocked, looked at my hand and my shirt, and put me in a chair. There were columbines in a glass on her windowsill. The same ones.`,
        `<span class="said" data-who="Carmen">"A man left them last week,"</span> she said. <span class="said" data-who="Carmen">"I kept them. They were pretty."</span>`,
        `She put a bowl of green chile in front of me and a spoon in my left hand and watched me get it wrong. <span class="said" data-who="Carmen">"Too much?"</span> she said. Every text I'd ever sent her about her green chile said too much.`,
        `<span class="said" data-who="Nico">"Too much,"</span> I said. She laughed. So did I. Then she reached across and took my left hand, spoon and all. She held it. She didn't ask anything.`,
        `I told her about the four million then. All of it, the yes too. She listened the way she listens to the radio, with her hands busy. <span class="said" data-who="Nico">"It was for a house,"</span> I said. <span class="said" data-who="Nico">"For you."</span>`,
        `<span class="said" data-who="Carmen">"I've got a house,"</span> she said. <span class="said" data-who="Carmen">"Half of one. The step rocks."</span>`,
        `When I'd finished she took the recipe tin down from over the stove. Dented lid. It had been in every kitchen she'd ever had. Under the cards for posole and biscochitos was a page folded in four that wasn't a recipe, and a brass key on a red string. She unfolded the page on the oilcloth between us. Lattice Clearing Corporation, 1994. Two signatures. E. Varga. And the one that was black on every other copy. Conrad Delaney.`,
        `<span class="said" data-who="Carmen">"He fired me because of you and that girl in the pool house,"</span> she said. <span class="said" data-who="Carmen">"I took this so he'd leave you alone."</span> She looked at it for a while. <span class="said" data-who="Carmen">"He did leave you alone."</span>`,
        `<span class="said" data-who="Carmen">"Harper found the copy,"</span> she said. <span class="said" data-who="Carmen">"She came to see me in February. She sat where you're sitting."</span>`,
        `I asked her then, finally, about the braces.`,
        `<span class="said" data-who="Carmen">"I wanted one thing on your face he didn't pay for."</span> She touched the key with one finger. <span class="said" data-who="Carmen">"That's his front door. I never gave it back. He never changed the locks."</span>`,
        `Through the window over the sink I could see down her road to the highway. A dark green wagon with a ski box sat at the end of it with its engine running. The exhaust went straight up in the cold.`],
      opts:[
        {t:`Put it in my shirt and drive it to Denver myself.`, s:1, d:{trust:0,conf:0,health:1},
          after:`My shirt wasn't a chain of custody, and the road to Denver ran past that car. I photographed it where it lay instead, and called Nkechi.`,
          why:`Moving evidence yourself breaks its custody record. Document it where it is and hand it to the investigating authority.`},
        {t:`Take it up to Red Mountain and put it in his hand myself.`, s:0, d:{trust:-2,conf:0,health:-4},
          after:`Handing it to the man whose name was on it was the one thing it was kept from. I photographed it where it lay, and called Nkechi.`,
          why:`Never give evidence to someone it implicates. It goes to the investigating authority, with its custody recorded.`},
        {t:`Copy it and send the copies to Clare and Henry.`, s:0, d:{trust:-2,conf:0,health:-3},
          after:`Copies in two inboxes were two more ways to lose it. I photographed it where it lay, touched nothing, and called Nkechi.`,
          why:`Copies aren't custody, and spreading them through informal channels risks the evidence. Secure the original with the investigating authority.`},
        {t:`Photograph it where it lies, touch nothing, call Nkechi.`, s:3, best:true, d:{trust:3,conf:0,health:5},
          after:`I photographed it where it lay, with the tin and the key beside it and the time in the corner, and touched neither. I called Nkechi. She answered on the first ring. <span class="said" data-who="Nkechi">"Don't move it,"</span> she said. <span class="said" data-who="Nkechi">"Don't let her move it. There's an agent on the western slope. An hour."</span> An hour. The car at the end of the road hadn't moved.`,
          why:`Document original evidence in place before anyone handles it, keep it untouched, and call the authority investigating so it's collected with a chain of custody from the first moment. An original outranks every copy.`}
      ]}
  ],
  drills:[
    {after:`f12s4`, title:`What the claim leans on`, setup:[`Meridian declared its incident at 4:40 AM on Friday, March 5, and gave Vellacott notice of the loss under the policy at 11:30 AM on Monday, March 8, both Mountain Standard Time. It claims $182 million of business interruption for the nine days settlement was down, March 5 to 14. Its own business impact analysis, approved in May 2024, put the loss at $6.8 million a day. Of the 12,400 settlements it claims as fraudulent, 2,906 fall between $9,000 and $9,999, just under the second approver line.`], fields:[{label:`Hours from the declaration to notice under the policy (one decimal)`, answer:78.8, tol:0.05},{label:`Percent of the claimed fraudulent settlements just under the line (one decimal)`, answer:23.4, tol:0.05},{label:`Claimed business interruption the BIA doesn't support, in $ millions (one decimal)`, answer:120.8, tol:0.05},{label:`Percent of the claim the BIA's rate supports (one decimal)`, answer:33.6, tol:0.05}], solution:[`Friday 4:40 AM to Monday 4:40 AM is three days, 3 × 24 = 72 hours. From 4:40 AM to 11:30 AM is another 6 hours 50 minutes. 72 + 6 + 50 ÷ 60 = 78.83, so 78.8 hours.`,`2,906 ÷ 12,400 = 0.2344, so 23.4 percent. Nearly a quarter of the rows sit in the thousand dollars below the line where a second person was supposed to look.`,`At the BIA's rate, nine days is 9 × $6.8 million = $61.2 million. $182 million minus $61.2 million = $120.8 million that rests on something other than Meridian's own analysis.`,`61.2 ÷ 182 = 0.3363, so 33.6 percent. A third of the figure is supported by the company's own number. The report states the gap and the source of each figure, and the decision on what's paid is Vellacott's.`]}
  ],
  exercise: { after:`f12s11`, title:`Who gets it?`, intro:`<span class="said" data-who="Harper">"To whom, Vaughn? Ask that before you write a word,"</span> Harper said on the memo. For each matter, pick the party it should be reported to.`,
    items:[
      {prompt:`Someone used a federal examiner's login at 3:12 AM from inside the company, while she was asleep across town.`, choices:[`The bureau`,`The agency's Inspector General`,`Meridian's audit committee`,`Vellacott compliance`], answer:0, why:`Who used the login is a possible crime, so it goes to law enforcement, through counsel, with the evidence preserved. A regulator's login that works from the company's own floor is a separate control finding for the audit committee.`},
      {prompt:`A 1994 examination finding was kept out of the regulator's report on the examiner in charge's say so.`, choices:[`The bureau`,`The agency's Inspector General`,`Meridian's audit committee`,`Vellacott compliance`], answer:1, why:`A matter inside a government agency's own examination process goes to its independent inspector general, above the line involved.`},
      {prompt:`The key that signs every settlement file answered to one card in one person's keeping.`, choices:[`The bureau`,`The agency's Inspector General`,`Meridian's audit committee`,`Vellacott compliance`], answer:2, why:`A significant control deficiency goes to those charged with governance at the company.`},
      {prompt:`The insurer's investigator turns out to hold shares in the vendor whose controls failed.`, choices:[`The bureau`,`The agency's Inspector General`,`Meridian's audit committee`,`Vellacott compliance`], answer:3, why:`A possible impairment of the investigator's independence is disclosed to his own organization, which decides how he continues.`},
      {prompt:`Internal audit's charter was approved by the CFO alone, and it never met the audit committee.`, choices:[`The bureau`,`The agency's Inspector General`,`Meridian's audit committee`,`Vellacott compliance`], answer:2, why:`Governance weaknesses in the company's own oversight go to its audit committee.`},
      {prompt:`An examiner kept supervisory pages in a gym locker, outside her agency's systems.`, choices:[`The bureau`,`The agency's Inspector General`,`Meridian's audit committee`,`Vellacott compliance`], answer:1, why:`Mishandling an agency's confidential supervisory records is the agency's matter, for its inspector general.`}
    ]},
  quiz: [
    {q:`A weakness found during the audit is fixed before the report is issued. What should the auditor do?`, opts:[`Leave it out of the report`,`Report it, noting the fix`,`Report it as still open`,`Delay the report to retest it`], a:1, why:`Report the finding as it existed during the period examined and record management's corrective action. Verify the fix in follow-up.`, task:`1B5`, domain:`Auditing Process`},
    {q:`Who should approve an organization's information security policy?`, opts:[`The IT security manager`,`Senior management or the board`,`The internal audit director`,`Each department head separately`], a:1, why:`Policy sets direction for the whole organization, so it needs approval at the top. IT drafts and maintains it, and audit evaluates it.`, task:`5A1`, domain:`Protection of Information Assets`},
    {q:`Which BEST describes a compensating control?`, opts:[`A control that deters attempts`,`Another way to cut the same risk`,`A control that corrects errors`,`A control that runs automatically`], a:1, why:`A compensating control reduces the same risk when the intended control is missing or weak, and must be shown to operate.`, task:`1A4`, domain:`Auditing Process`},
    {q:`What is the PRIMARY purpose of having a second person review audit work before issue?`, opts:[`To lower the cost of the audit`,`To check the conclusions hold`,`To get the audit finished faster`,`To train the reviewer on the job`], a:1, why:`Review confirms that conclusions are supported by evidence, complete, and consistent with standards.`, task:`1B6`, domain:`Auditing Process`},
    {q:`Management disagrees with a finding that the evidence supports. What should the report do?`, opts:[`State both positions`,`Remove the finding`,`Soften the wording`,`Hold the report back`], a:0, why:`Where auditor and auditee disagree, the report can state both positions and the reasons, and include management's written comments.`, task:`1B5`, domain:`Auditing Process`},
    {q:`Internal audit reports only to the CFO and has never met the audit committee. What is the GREATEST concern?`, opts:[`Audit fees will be higher`,`Findings may be filtered`,`Audits will take longer`,`Auditors will need training`], a:1, why:`Internal audit's independence depends on a functional reporting line to the board or audit committee. Reporting only to an executive lets that executive decide what governance hears.`, task:`2A2`, domain:`Governance and Management of IT`},
    {q:`Which combination of duties should MOST clearly be held by different people?`, opts:[`Setting up payees and approving payments`,`Reading reports and printing reports`,`Approving leave and approving training`,`Logging tickets and updating tickets`], a:0, why:`Someone who can create a payee and approve payments can pay anyone and authorize it themselves. Separating them is a core segregation of duties control.`, task:`5A3`, domain:`Protection of Information Assets`},
    {q:`What should a management response to an audit finding include?`, opts:[`The auditor's rating of the risk`,`A restatement of the audit criteria`,`Planned action, owner, and date`,`The control owner's reporting line`], a:2, why:`A useful response states what management will do, who is responsible, and when, so follow-up can verify it.`, task:`1B5`, domain:`Auditing Process`},
    {q:`A vendor's SLA excludes outages caused by security incidents from availability. What is the MAIN risk?`, opts:[`Service credits will be too high`,`Monthly reports will arrive late`,`Major outages go unmeasured`,`The vendor's costs will rise`], a:2, why:`If the largest outages are excluded, the measure can report full availability during a severe disruption, and remedies never apply.`, task:`4A10`, domain:`Operations and Resilience`},
    {q:`A reviewer leaves notes on a draft audit report. What should happen before it is issued?`, opts:[`Minor notes can be ignored safely`,`The notes go to the auditee`,`The reviewer edits the report`,`Each is resolved and documented`], a:3, why:`Every review note is answered, the resolution is recorded, and the reviewer clears it before the report goes out.`, task:`1B6`, domain:`Auditing Process`},
    {q:`An exception to a security standard was approved three years ago with no expiry or compensating control. What is the IS auditor's MAIN concern?`, opts:[`It was approved by the wrong form`,`It isn't published on the intranet`,`Its risk is never reassessed`,`It used an outdated template`], a:2, why:`An open ended exception means nobody revisits whether the risk is still acceptable, and with no compensating control the risk sits unmanaged.`, task:`5A1`, domain:`Protection of Information Assets`},
    {q:`After testing ends but before the report is issued, an event occurs that could change a conclusion. What is it called?`, opts:[`A scope limitation`,`A compensating control`,`A management assertion`,`A subsequent event`], a:3, why:`Subsequent events occur between testing and issue and may need disclosure if they affect conclusions.`, task:`1B5`, domain:`Auditing Process`},
    {q:`A penetration test is run a month after an incident. What do its results show?`, opts:[`Systems at the time of the incident`,`Systems as they were when tested`,`Every weakness that could arise`,`The incident's root cause`], a:1, why:`Test results describe the systems in scope at the time of testing. Earlier conditions need evidence from that time.`, task:`5B3`, domain:`Protection of Information Assets`},
    {q:`When is a post-implementation review BEST performed?`, opts:[`Before the system goes live`,`During user acceptance testing`,`Once results can be measured`,`Only if the project failed`], a:2, why:`A PIR is done after the system has run long enough for benefits and controls to be measured against the business case. Review of chapter 6.`, task:`3B4`, domain:`Acquisition and Implementation`},
    {q:`In a small department one clerk must both record and reconcile payments. What is the BEST compensating control?`, opts:[`Rotating the clerk to new tasks every few years`,`A supervisor's review of the clerk's work`,`Asking the clerk to sign a code of conduct`,`Requiring stronger passwords for the clerk`], a:1, why:`Where duties can't be separated, an independent review of the person's transactions, from records they can't alter, compensates for the conflict.`, task:`5A3`, domain:`Protection of Information Assets`},
    {q:`Thousands of hijacked devices send traffic to a company's website at once until it stops answering. What is this attack?`, opts:[`A spoofing attack`,`War driving`,`A DDoS attack`,`Phishing`], a:2, why:`A distributed denial of service floods a target from many machines, often a botnet, until it can't serve real users. Spoofing fakes an address or identity, and war driving looks for wireless networks to get onto. Review of chapter 9.`, task:`5B2`, domain:`Protection of Information Assets`},
    {q:`Which provides the BEST evidence that a security policy is operating?`, opts:[`Testing what actually happens`,`The policy's approval signature`,`An ISO 27001 certificate`,`Staff acknowledgment forms`], a:0, why:`Documents show intent and awareness. Testing actual practice against the policy shows whether it operates. A certificate also depends on its scope.`, task:`5A1`, domain:`Protection of Information Assets`}
  ],
  closing:(s,all,G)=>[
    `My phone lit up on the oilcloth beside the page.`,
    `<prop type="text" from="Conrad" time="1:14 PM"><span class="said" data-who="Conrad">Come up to the house, Nico. Your mother still has a key.</span></prop>`,
    `My mother read it upside down. She didn't say anything. She held her hand over the brass key, an inch above it, the way you keep your hand over a pan to feel if it's hot.`,
    `He'd known about the key since the week she left. He'd let her keep it, the way he'd let Harper keep digging and let Ivo keep the gun at my ear, because it was worth more later.`,
    `I'd led them to her. I'd brought Harper to a room, and Varga to Marisa's name, and Ivo to a phone in Mireille's name in my left boot. And I'd driven to my mother's door at noon with that car behind me, and never once looked back.`,
    `I'd made my rule that week, at seventeen. Nobody buys me. I made it on that bench on Main Street, with the lemonade he'd bought me in my hand.`,
    `At the end of her road, the engine was still running.`
  ],
  episode:{src:`audio/full-ch12.mp3`, len:`about 70 minutes`}
});
